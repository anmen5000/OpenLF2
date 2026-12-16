-- SPDX-License-Identifier: MIT
-- Copyright (c) 2026 OpenLF2 contributors

-- The game in words, for the web page's text controls (package 113, dist/pages/agent.js): for a browser AI that
-- works with a page's text and buttons and never sees the game's picture (the project owner's Gemini in Nanobrowser
-- could not click the menus drawn in the canvas, and stopped after three key presses that changed nothing on the
-- page), and for a screen reader. Every few frames the page is told, in English lines, which screen is up and what
-- is on it - the menu, the room and its players, the character selection's slots, the match's fighters - and the
-- buttons of the screens a click works on (the launch screen's pages, the network pages, the quit question); the
-- page shows them as its own buttons and sends back what was pressed: a button by its name (a click at its centre),
-- player 1's keys for some frames (merged into the first player's keys as the on-screen gamepad's are: in a network
-- room, this computer's first slot), player 1's name, a room code to join. Only where the engine has the page
-- (engine.page_plan and engine.page_post, the web build): elsewhere nothing here runs. Nothing here is part of a
-- match's state, a room's frames or a recording, but for the keys it presses.
--
-- The page's text (globalThis.OpenLF2AiPlan, shared with the Gemini panel's orders) carries the commands as lines
-- "ui <number> <verb> <rest>", the number growing with each: click <label> (a button of the screen now up), keys
-- <steps> (letters of u d l r c b f, or _ for none, or > and < for forward and back, and the frames each is held:
-- "c3,_3,c3"; after the keys still to come), queue <steps> (the same in their place: the page's action queue, package
-- 114), stop (the keys still to come dropped), name <text> (player 1's, on the main menu), room <digits> (typed into
-- the room field of the join page), fighter <position> (the presses that bring your slot's choice there, on the
-- character selection). What the page asked before the game ran is not done.
local constants = require("base/game/constants")
local controls = require("base/ui/controls")
local network = require("base/game/network")
local mod_settings = require("base/game/mod_settings")

local page_view = {}

local slot_phases = constants.character_slot_phases
local menus = constants.character_menus
local option_rows = constants.match_option_rows
local record_kinds = constants.record_kinds
local look_every = 3 -- frames between looks at what the page is told (it is sent only when it changed)
local most_steps = 240 -- key steps waiting at most (an action queue of the page's is up to 30 s of them)
local frame_ms = 1000 / 30 -- a room's beat: the time a step's frame lasts there (see page_view.before)
local key_rows = {"Up", "Down", "Left", "Right", "Attack", "Jump", "Defend"}
local mode_names = {[constants.modes.versus] = "VS mode", [constants.modes.stage] = "Stage mode",
    [constants.modes.championship] = "1 on 1 Championship",
    [constants.modes.team_championship] = "2 on 2 Championship",
    [constants.modes.battle] = "Battle mode", [constants.modes.demo] = "Demo"}
local title_names = {versus = "VS mode", stage = "Stage mode", championship = "1 on 1 Championship",
    team_championship = "2 on 2 Championship", battle = "Battle mode", demo = "Demo", replay = "Playback Recording",
    quit = "Quit"}
-- The title menu's entries, as base/ui/title lists them (LF2 1.9's menu, a mod made from it, has no Playback
-- Recording).
local title_entries = {
    [false] = {"versus", "stage", "championship", "team_championship", "battle", "demo", "replay", "quit"},
    [true] = {"versus", "stage", "championship", "team_championship", "battle", "demo", "quit"},
}
local difficulty_names = {[constants.difficulties.easy] = "Easy", [constants.difficulties.normal] = "Normal",
    [constants.difficulties.difficult] = "Difficult", [constants.difficulties.crazy] = "CRAZY!",
    [constants.difficulties.insane] = "INSANE!", [constants.difficulties.xoi] = "XOI"}
local option_names = {[option_rows.start] = "Fight!", [option_rows.reselect] = "Reset All",
    [option_rows.reroll] = "Reset Random", [option_rows.background] = "Background",
    [option_rows.difficulty] = "Difficulty", [option_rows.exit] = "Exit"}
local other_screens = {battle = "Battle mode setup", championship = "Championship",
    backgrounds = "Background preview", ending = "Ending"}

-- The page's view (base/ui/flow keeps it), or nil without the page.
function page_view.create()
    if not (engine.page_plan and engine.page_post) then return nil end
    return {plan_seq = -1, done = nil, queue = {}, click = nil, calls = 0, sent = nil, note = nil, note_calls = 0,
        backgrounds = {}}
end

-- ---- What the page asks ---------------------------------------------------------------------------------------

local function commands(text)
    local list = {}
    for line in (text or ""):gmatch("[^\n]+") do
        local number, verb, rest = line:match("^ui (%d+) (%a+) ?(.*)$")
        if number then list[#list + 1] = {number = tonumber(number), verb = verb, rest = rest} end
    end
    table.sort(list, function(a, b) return a.number < b.number end)
    return list
end

-- Key steps "c3,_3,c3": a step's letters and the frames they are held (1 to 90). Besides the seven keys' letters
-- (u d l r c b f) and _ (none), > and < are forward and back: right or left as player 1's fighter faces when the step
-- begins (an action queue's "D>A" after a walk to the left throws to the left). A match reads the players' keys every
-- other frame, as LF2 does (base/game/match read_input), so a press or a gap of 1 frame may never be seen there: the
-- page's are 3 frames, which a room's frames hold for 2 at least (page_view.before).
local function key_steps(text)
    local steps = {}
    for letters, frames in text:gmatch("([udlrcbf_<>]+)(%d+)") do
        frames = tonumber(frames)
        if frames >= 1 and frames <= 90 then steps[#steps + 1] = {letters = letters:gsub("_", ""), frames = frames} end
    end
    return steps
end

-- A name as the game keeps one: printable, no '_' (a room cuts a name there), at most the original's bytes.
local function clean_name(text)
    local name = (text or ""):gsub("[^%w%-%.%+!%?#%*%(%) ]", ""):gsub("^%s+", ""):gsub("%s+$", "")
    return name:sub(1, constants.text_limits.player_name_bytes)
end

local function note(view, text)
    view.note, view.note_calls = text, 0
end

local function buttons_of(owner)
    local active = owner.active
    if owner.quit_dialog then return require("base/ui/quit_dialog").page_buttons(owner.quit_dialog) end
    if active == "launch" then return require("base/ui/launch").page_buttons(owner.launch) end
    if active == "network" and owner.network then return require("base/ui/network").page_buttons(owner.network) end
    return {}
end

-- This computer's slots (0-7): the first and how many. Without a room, the four key sets' slots.
local function own_slots(owner)
    local session = owner.session
    if not session then return 0, 4 end
    if session.relay then
        local me = session.order and session.own and session.order[session.own]
        if me then return me.offset, me.count end
        return -1, 0
    end
    return session.host and 0 or 4, 4
end

-- Whether player 1's fighter faces right now (in a match; else right), for the key steps' forward and back.
local function facing_right(owner)
    local current = owner.active == "match" and owner.match and owner.match.match
    local first = own_slots(owner)
    local value = current and first >= 0 and current.items[first]
    if value and value.record.kind == record_kinds.character and value.owner == first then
        return value.facing == constants.facings.right
    end
    return true
end

-- Your slot while it is choosing a fighter, with the selection.
local function choosing(owner)
    local select = owner.active == "characters" and owner.characters
    local first = own_slots(owner)
    local slot = select and first >= 0 and select.slots[first]
    if not slot or slot.phase ~= slot_phases.choosing_fighter or select.menu ~= menus.human_slots then return nil end
    return select, slot
end

local function run(view, owner, command)
    local verb, rest = command.verb, command.rest
    if verb == "click" then
        for _, button in ipairs(buttons_of(owner)) do
            if button.label == rest then
                view.click = {x = button.x, y = button.y, frames = 0}
                note(view, "Clicked " .. rest .. ".")
                return
            end
        end
        note(view, "No button " .. rest .. " on this screen now.")
    elseif verb == "keys" or verb == "queue" then
        -- An action queue (queue) takes the place of the keys still to come; a key button (keys) goes after them.
        if verb == "queue" then view.queue = {} end
        for _, step in ipairs(key_steps(rest)) do
            if #view.queue < most_steps then view.queue[#view.queue + 1] = step end
        end
    elseif verb == "stop" then
        view.queue = {}
    elseif verb == "name" then
        if owner.active ~= "launch" or owner.launch.page ~= "menu" or owner.session then
            note(view, "Player 1's name can be set on the main menu only.")
            return
        end
        local name = clean_name(rest)
        if name == "" then
            note(view, "That name has no letters the game keeps.")
            return
        end
        local settings = controls.copy(controls.current())
        settings.names[1] = name
        local saved, problem = controls.save(settings)
        note(view, saved and ("Player 1 is now " .. name .. ".") or ("Name not saved: " .. tostring(problem)))
    elseif verb == "room" then
        local digits = rest:match("^(%d*)$")
        local net = owner.network
        if owner.active ~= "network" or not net or net.page ~= "join" or not digits then
            note(view, "A room code is typed on the join page (Network Game, then Join a room).")
            return
        end
        net.address = digits:sub(1, 12)
        note(view, digits == "" and "Room code cleared: the room of your invite link."
            or ("Room code " .. digits .. " typed."))
    elseif verb == "fighter" then
        -- Right or Left as many times as the selection steps from the fighter now to that one (each press let go
        -- before the next, as the selection wants), the shorter way; Up for Random.
        local select, slot = choosing(owner)
        local position = tonumber(rest)
        if not select then
            note(view, "A fighter is chosen while your slot is choosing one (on the character selection,"
                .. " Attack joins).")
            return
        end
        local catalog = require("base/game/catalog")
        local entry = position and select.fighters[position]
        if position ~= 0 and not (entry and catalog.selectable(entry)) then
            note(view, "No such fighter to choose.")
            return
        end
        local best
        if position == 0 then best = {letter = "u", presses = 1} end
        for _, way in ipairs({{"r", 1}, {"l", -1}}) do
            local at, presses = slot.fighter, 0
            while at ~= position and presses <= #select.fighters do
                at = catalog.step(select.fighters, at, way[2])
                presses = presses + 1
            end
            if at == position and (not best or presses < best.presses) then
                best = {letter = way[1], presses = presses}
            end
        end
        if not best then
            note(view, "That fighter cannot be reached.")
            return
        end
        view.queue = {}
        for _ = 1, best.presses do
            view.queue[#view.queue + 1] = {letters = best.letter, frames = 2}
            view.queue[#view.queue + 1] = {letters = "", frames = 2}
        end
        note(view, "Choosing " .. (entry and entry.name or "Random") .. ": " .. best.presses .. " presses.")
    end
end

local function poll(view, owner)
    local seq, text = engine.page_plan(view.plan_seq)
    if seq == view.plan_seq then return end
    view.plan_seq = seq
    local list = commands(text)
    if view.done == nil then
        view.done = #list > 0 and list[#list].number or 0
        return
    end
    for _, command in ipairs(list) do
        if command.number > view.done then
            view.done = command.number
            run(view, owner, command)
        end
    end
end

-- ---- What the page is told ------------------------------------------------------------------------------------

local function add(lines, text) lines[#lines + 1] = text end

local function key_line(set)
    if set.device ~= constants.input_devices.keyboard then
        return "a controller (number " .. (set.device - constants.input_devices.controller_one + 1) .. ")"
    end
    local parts = {}
    for row = 1, 7 do parts[row] = key_rows[row] .. " [" .. (controls.key_label(set.keys[row])) .. "]" end
    return table.concat(parts, ", ")
end

local function launch_view(owner, out)
    local launch = owner.launch
    local page = launch.page
    local settings = controls.current()
    if page == "menu" then
        out.screen, out.title = "menu", "Main menu"
        add(out.lines, "Player 1 is " .. tostring(settings.names[1]) .. ": " .. key_line(settings.sets[1]) .. ".")
        add(out.lines, "Network Game plays online in a room: the Online play panel above the game shows this page's"
            .. " room code and copies the invite link.")
        out.name = true
    elseif page == "controls" then
        out.screen, out.title = "controls", "Control Settings"
        local editing = launch.editing or settings
        for player = 1, 4 do
            add(out.lines, "Player " .. player .. " " .. tostring(editing.names[player]) .. ": "
                .. key_line(editing.sets[player]) .. ".")
        end
        if launch.capture then
            add(out.lines, "Waiting for the key of Player " .. launch.capture.player .. "'s "
                .. key_rows[launch.capture.row] .. ".")
        end
        if (launch.name_player or 0) > 0 then add(out.lines, "Typing Player " .. launch.name_player .. "'s name.") end
        add(out.lines, "OK keeps the changes, Cancel leaves them.")
    elseif page == "recording" then
        out.screen, out.title = "recording", "Recording settings"
    elseif page == "recorded" then
        out.screen, out.title = "recorded", "Recording"
    elseif page == "options" then
        out.screen, out.title = "options", "Options"
    else
        out.screen, out.title = "starting", "Starting the game"
    end
end

local function network_view(owner, out)
    local net = owner.network
    local page, session = net.page, net.session
    if page == "waiting" and session.relay then
        local lobby = network.lobby(session) or {players = {}}
        out.screen = "lobby"
        out.title = lobby.code and ("Room " .. lobby.code) or "Online room"
        if lobby.joined then
            local names = {}
            for index, player in ipairs(lobby.players) do
                names[index] = index .. ". " .. player.name .. (player.host and " (host)" or "")
            end
            add(out.lines, #lobby.players .. " of " .. (lobby.most or 8) .. " players: " .. table.concat(names, ", ")
                .. ".")
        end
        if not lobby.joined then add(out.lines, "Connecting to the relay.")
        elseif lobby.host and #lobby.players < 2 then
            add(out.lines, "Waiting for friends to join (send them the invite link).")
        elseif lobby.host then add(out.lines, "Press START when everyone is in.")
        else add(out.lines, "You are in the room. Wait for the host to start the game; do nothing until then.") end
    elseif page == "waiting" then
        out.screen, out.title = "connecting", "Network Game"
        add(out.lines, "Waiting for the other computer.")
    elseif page == "join" then
        out.screen, out.title = "join", "Join a room"
        if net.address == "" then add(out.lines, "Room code: empty, which joins the room of your invite link.")
        else add(out.lines, "Room code typed: " .. net.address .. ".") end
        add(out.lines, "OK joins the room.")
        out.room = true
    else
        out.screen, out.title = "network", "Network Game"
        if session.relay then add(out.lines, "Online: up to 8 players per room.") end
        add(out.lines, "Host a room opens this page's room (its code is in the Online play panel). Join a room joins"
            .. " the room of your invite link, or a room code you type.")
    end
    if net.message then add(out.lines, "Message: " .. net.message) end
end

local function title_view(owner, out)
    local entries = title_entries[mod_settings.classic_menus() == true]
    local names = {}
    for index, destination in ipairs(entries) do names[index] = title_names[destination] end
    out.screen, out.title = "modes", "Game mode menu"
    local selected = names[(owner.title.selection or 0) + 1] or names[1]
    add(out.lines, "Selected: " .. selected .. ". Up and Down move the selection, Attack chooses it.")
    add(out.lines, "Entries: " .. table.concat(names, ", ") .. ".")
    if owner.session then
        add(out.lines, "In a network room everyone's keys move this menu: leave it to the host unless asked.")
    end
end

local function team_name(team)
    if team == constants.teams.independent then return "Independent" end
    return "Team " .. team
end

local function background_name(view, select, row)
    if row == constants.background_rows.random then return "Random" end
    if row == constants.background_rows.lee_on_road then return "Lee On Road" end
    if view.backgrounds[row] then return view.backgrounds[row] end
    local entry = select.backgrounds and select.backgrounds[row + 1]
    local name = ""
    if entry then
        local ok, data = pcall(require("base/game/background").load, entry.path)
        name = ok and data and data.name or ""
    end
    view.backgrounds[row] = name
    return name
end

local function characters_view(view, owner, out)
    local select = owner.characters
    local first, count = own_slots(owner)
    out.screen = "characters"
    out.title = "Character selection, " .. (mode_names[select.mode] or "game")
    local function fighter(slot)
        local entry = select.fighters[slot.fighter]
        return entry and entry.name or "Random"
    end
    local you
    for index = 0, 7 do
        local slot = select.slots[index]
        local own = index >= first and index < first + count
        local label = "Slot " .. (index + 1)
        if own and index == first then label = label .. " (you)"
        elseif own then label = label .. " (this computer's player " .. (index - first + 1) .. ")" end
        local phase, text = slot.phase
        if phase == slot_phases.empty then
            text = select.menu == menus.human_slots and "empty (Join?)" or "empty"
        elseif phase == slot_phases.choosing_fighter then
            text = controls.name(index) .. ", choosing a fighter: " .. fighter(slot)
        elseif phase == slot_phases.choosing_team then
            text = controls.name(index) .. ", " .. fighter(slot) .. ", choosing a team: " .. team_name(slot.team)
        elseif phase == slot_phases.ready then
            text = controls.name(index) .. ", ready: " .. fighter(slot) .. ", " .. team_name(slot.team)
        elseif phase == slot_phases.computer_fighter then
            text = "computer, choosing a fighter: " .. fighter(slot)
        elseif phase == slot_phases.computer_team then
            text = "computer, " .. fighter(slot) .. ", choosing a team: " .. team_name(slot.team)
        else
            text = "computer: " .. fighter(slot) .. ", " .. team_name(slot.team)
        end
        add(out.lines, label .. ": " .. text .. ".")
        if own and index == first then you = slot end
    end
    if select.menu == menus.human_slots then
        if select.countdown >= 0 and select.countdown < 150 then
            add(out.lines, "Everyone who joined is ready: the selection closes in "
                .. (math.floor(select.countdown / 30) + 1) .. " s (an empty slot can still join with Attack).")
        end
        if you and you.phase == slot_phases.empty then
            add(out.lines, "Your slot " .. (first + 1) .. ": press Attack to join.")
        elseif you and you.phase == slot_phases.choosing_fighter then
            add(out.lines, "Your slot: Left and Right choose a fighter, Up picks Random, Attack confirms, Jump leaves."
                .. " (Or choose one by name below, then Attack.)")
            -- The fighters it can choose, for the page's list (the catalog's positions; 0 is Random).
            local catalog = require("base/game/catalog")
            local list = {"0:Random"}
            for position, entry in ipairs(select.fighters) do
                if catalog.selectable(entry) then list[#list + 1] = position .. ":" .. entry.name:gsub("[|:]", " ") end
            end
            out.fighters, out.fighter = table.concat(list, "|"), you.fighter
        elseif you and you.phase == slot_phases.choosing_team then
            add(out.lines, "Your slot: Left and Right choose a team (Independent fights everyone), Attack confirms,"
                .. " Jump goes back.")
        elseif you and you.phase == slot_phases.ready then
            add(out.lines, "You are ready: wait for the others (Jump goes back).")
        end
    elseif select.menu == menus.computer_count then
        -- (-100 until the menu's first frame has set it.)
        add(out.lines, "How many computer players: " .. (select.computers >= 0 and tostring(select.computers) or "...")
            .. " (a ready player: Left and Right change it, Attack confirms).")
    elseif select.menu == menus.computer_slots then
        local position = (select.cursor or 0) + 1
        local index = select.order and select.order[position]
        add(out.lines, "Choosing computer player " .. position .. " of " .. tostring(select.computers)
            .. (index and (" (slot " .. (index + 1) .. ")") or "")
            .. ": Left and Right change, Up picks Random, Attack confirms, Jump goes back.")
    elseif select.menu == menus.options then
        local options = select.options
        local rows = {}
        for row = option_rows.start, option_rows.exit do
            local name = option_names[row]
            if row == option_rows.background then
                name = select.mode == constants.modes.stage and "Stage"
                    or (name .. ": " .. background_name(view, select, options.background))
            elseif row == option_rows.difficulty then
                name = name .. ": " .. (difficulty_names[options.difficulty] or tostring(options.difficulty))
            end
            if row == options.row then name = "[" .. name .. "]" end
            rows[#rows + 1] = name
        end
        add(out.lines, "Options, the selected one in brackets: " .. table.concat(rows, ", ") .. ".")
        add(out.lines, "Up and Down move, Left and Right change the background or the difficulty, Attack chooses."
            .. (owner.session and " Everyone's keys move this menu: leave it to the host unless asked." or ""))
    end
end

local function round(value) return math.floor((value or 0) + 0.5) end

local function match_view(view, owner, out)
    local current = owner.match and owner.match.match
    if not current then return end
    out.screen = "match"
    out.title = (mode_names[current.mode] or "Game") .. " match" .. (current.paused and " (paused)" or "")
    if not view.state_names then
        view.state_names = {}
        for name, value in pairs(constants.frame_states) do view.state_names[value] = name:gsub("_", " ") end
        -- (LF2's state 15 has no name of its own: Davis's frames of it are stop_running, crouch, the weapons' throws,
        -- picking up, ice, tired and jumphit.)
        view.state_names[15] = view.state_names[15] or "busy (stopping, landing, picking up or throwing)"
        view.names = {}
        local ok, fighters = pcall(require("base/game/catalog").load)
        if ok and type(fighters) == "table" then
            for _, entry in ipairs(fighters) do view.names[entry.id] = entry.name end
        end
    end
    local first, count = own_slots(owner)
    local me, fighters = nil, {}
    for index = 0, constants.item_slots - 1 do
        local value = current.items[index]
        if value and value.record.kind == record_kinds.character and value.owner == index then
            fighters[#fighters + 1] = {index = index, value = value}
            if not me and index >= first and index < first + count then me = value end
        end
    end
    local function describe(entry)
        local index, value = entry.index, entry.value
        local who
        if index < 10 then who = "Slot " .. (index + 1) .. " " .. controls.name(index)
        elseif index < 20 then who = "Computer (slot " .. (index - 9) .. ")"
        else who = "Stage character" end
        if value == me then who = "You (slot " .. (index + 1) .. ")" end
        local state = value.record.frame(value.frame).state
        local text = string.format("%s: %s, HP %d/%d, MP %d, x %d, z %d%s, facing %s, %s", who,
            view.names[value.record.id] or ("id " .. value.record.id), value.hp, value.max_hp or constants.points.full,
            value.mp, round(value.x_int), round(value.z_int),
            (value.y_int or 0) < 0 and (", " .. -value.y_int .. " up") or "",
            value.facing == constants.facings.right and "right" or "left",
            view.state_names[state] or ("state " .. state))
        if me and value ~= me then
            text = text .. (value.team == me.team and value.team < 5 and value.team > 0 and ", your team" or ", enemy")
        end
        return text .. "."
    end
    local shown = 0
    for _, entry in ipairs(fighters) do
        if entry.value == me then add(out.lines, describe(entry)) end
    end
    for _, entry in ipairs(fighters) do
        if entry.value ~= me and shown < 11 then
            shown = shown + 1
            add(out.lines, describe(entry))
        end
    end
    local others = #fighters - shown - (me and 1 or 0)
    if others > 0 then add(out.lines, "And " .. others .. " more characters.") end
    if me then
        -- The nearest enemy standing, and which way to it.
        local best, distance
        for _, entry in ipairs(fighters) do
            local value = entry.value
            if value ~= me and value.hp > 0 and not (value.team == me.team and value.team > 0 and value.team < 5) then
                local d = math.abs(value.x_int - me.x_int) + math.abs(value.z_int - me.z_int)
                if not distance or d < distance then best, distance = entry, d end
            end
        end
        if best then
            local dx, dz = best.value.x_int - me.x_int, best.value.z_int - me.z_int
            local name = view.names[best.value.record.id] or "enemy"
            add(out.lines, string.format("Nearest enemy: %s, %d px to your %s and %d px %s (Up and Down move in depth;"
                .. " blows land within about 15 px of depth).", name, math.abs(round(dx)),
                dx >= 0 and "right" or "left",
                math.abs(round(dz)), dz >= 0 and "lower on the screen" or "higher on the screen"))
        end
    else
        add(out.lines, "You have no fighter in this match (watching).")
    end
    local counter = current.round_counter or 0
    if counter >= 101 and counter < constants.round_counters.finished then
        local winner = current.winner or -1
        add(out.lines, "The match is over" .. (winner >= 0 and (": team " .. winner .. " won") or "")
            .. ". Attack goes on" .. (owner.session and " (anyone's Attack in a room)." or "."))
    end
end

local function describe(view, owner)
    local out = {screen = owner.active, title = owner.active, lines = {}}
    local active = owner.active
    if active == "launch" then launch_view(owner, out)
    elseif active == "network" and owner.network then network_view(owner, out)
    elseif active == "title" then title_view(owner, out)
    elseif active == "characters" and owner.characters then characters_view(view, owner, out)
    elseif active == "match" then match_view(view, owner, out)
    else
        out.title = other_screens[active] or active
        add(out.lines, "The players' keys drive this screen: Up, Down, Left and Right move, Attack chooses,"
            .. " Jump goes back.")
    end
    if owner.quit_dialog then
        add(out.lines, "A question is open over the screen: answer it with its buttons (or Escape to stay).")
    end
    if owner.session and active ~= "network" then
        local first, count = own_slots(owner)
        if count > 0 then
            add(out.lines, "Network room: this computer plays slot" .. (count > 1 and "s " or " ") .. (first + 1)
                .. (count > 1 and ("-" .. (first + count)) or "") .. "; its player 1 (the key buttons) is slot "
                .. (first + 1) .. ".")
        end
    end
    out.buttons = buttons_of(owner)
    return out
end

local function message(view, owner)
    local out = describe(view, owner)
    local lines = {"view 1", "screen " .. out.screen, "title " .. out.title}
    for _, line in ipairs(out.lines) do lines[#lines + 1] = "line " .. line end
    for _, button in ipairs(out.buttons or {}) do lines[#lines + 1] = "button " .. button.label end
    if out.name then lines[#lines + 1] = "ask name" end
    if out.room then lines[#lines + 1] = "ask room" end
    if out.fighters then
        lines[#lines + 1] = "ask fighter " .. out.fighter
        lines[#lines + 1] = "fighters " .. out.fighters
    end
    local set = controls.current().sets[1]
    if set.device == constants.input_devices.keyboard then
        lines[#lines + 1] = "keys " .. table.concat(set.keys, " ")
    end
    if #view.queue > 0 then
        local frames = 0
        for index, step in ipairs(view.queue) do
            local left = step.frames
            if index == 1 and step.ends then
                left = math.max(0, math.ceil((step.ends - engine.network_time()) / frame_ms))
            end
            frames = frames + left
        end
        lines[#lines + 1] = "pressing " .. #view.queue .. " " .. frames
    end
    if view.note then lines[#lines + 1] = "note " .. view.note end
    -- The page's last command the game has taken (an action queue shows as starting until then).
    lines[#lines + 1] = "done " .. (view.done or 0)
    return table.concat(lines, "\n")
end

-- ---- Each frame ------------------------------------------------------------------------------------------------

-- At the start of flow.update, on the frame's input: tells the page what changed, takes its commands, and puts a
-- click or player 1's keys into the input.
function page_view.before(view, owner, input)
    view.calls = view.calls + 1
    if view.note then
        view.note_calls = view.note_calls + 1
        if view.note_calls > 150 then view.note = nil end
    end
    poll(view, owner)
    local click = view.click
    if click then
        input.pointer_x, input.pointer_y = click.x, click.y
        input.button = click.frames == 0
        click.frames = click.frames + 1
        if click.frames >= 2 then view.click = nil end
    end
    -- In a network room the frames run as the relay's beat brings them, a moment after this computer's keys went out,
    -- and not always one per 1/30 s here (late ones catch up two to a display refresh): counted by them, a step could
    -- reach the relay in fewer beats than its frames, and a gap between two presses vanish in the beat's merge. There
    -- a step lasts its frames by the clock, as the beat does. (Two games in one browser, a room of a relay on the same
    -- computer, Right twice for a run: steps of 2 frames counted by the frames run, a run 7 times in 12; of 3 frames,
    -- 11 in 12; of 3 by the clock, 24 in 24.)
    view.paced = owner.session ~= nil and network.paced(owner.session)
    local step = view.queue[1]
    if view.paced then
        local now = engine.network_time()
        if step and step.ends and now >= step.ends then
            table.remove(view.queue, 1)
            step = view.queue[1]
        end
        if step and not step.ends then step.ends = now + step.frames * frame_ms end
    end
    if step and not step.resolved then
        step.resolved = true
        if step.letters:find("[<>]") then
            local right = facing_right(owner)
            step.letters = step.letters:gsub(">", right and "r" or "l"):gsub("<", right and "l" or "r")
        end
    end
    if step then
        for letter in step.letters:gmatch("%a") do
            if not input[0]:find(letter, 1, true) then input[0] = input[0] .. letter end
        end
    end
    if view.calls % look_every == 0 then
        local text = message(view, owner)
        if text ~= view.sent then
            view.sent = text
            engine.page_post(text)
        end
    end
end

-- When the frame runs (in a room, the clock counts instead: page_view.before), the held keys count it.
function page_view.ran(view)
    local step = view.queue[1]
    if not step or view.paced then return end
    step.frames = step.frames - 1
    if step.frames <= 0 then table.remove(view.queue, 1) end
end

return page_view
