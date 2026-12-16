// SPDX-License-Identifier: MIT
// Copyright (c) 2026 OpenLF2 contributors
//
// Text controls (package 113): the game in words and buttons, for a browser AI that reads a page's text and clicks
// its buttons but never sees the game's picture (Nanobrowser and the like: the project owner's Gemini could not
// click the menus drawn in the canvas, and stopped after three key presses that changed nothing on the page), and for
// screen readers.
//
// The game tells the page what it shows a few times a second (scripts/base/ui/page_view.lua, through
// globalThis.OpenLF2AiState, which gemini.js also listens on: these messages begin "view 1"): the screen, a few lines
// on it, the buttons a click works on there. The panel shows them, with buttons of its own for those and for player
// 1's keys, which go to the game as lines "ui <number> <verb> <rest>" of globalThis.OpenLF2AiPlan, beside the Gemini
// panel's orders (OpenLF2PagePlan keeps both). Its status line changes with every key pressed on the page and every
// button pressed in it: a browser agent that stops after a few actions that change nothing on the page sees each one
// land. Its action queue (package 114) takes a line of actions - "walk_left 500, D>A, wait 300, attack 3" - and
// presses them one after another while the agent thinks of its next turn.
(function (root) {
  'use strict';

  const STORAGE = 'openlf2-agent-open';
  const KEEP = 12; // commands kept in the page's text (the game reads it every frame)
  const ACTIONS = ['Up', 'Down', 'Left', 'Right', 'Attack', 'Jump', 'Defend'];
  // The key buttons: label, what a screen reader or an agent is told, and the key steps (letters u d l r c b f, _ for
  // none, each with the frames it is held; a frame is 1/30 s). A match reads the keys every other frame, as LF2 does:
  // presses and gaps of 3 frames are seen there (in a network room too, scripts/base/ui/page_view.lua), and a run's
  // second Right comes 6 frames after the first, within the 10 the game allows.
  const KEYS = [
    [['Up', 'Up', 'u3'], ['Down', 'Down', 'd3'], ['Left', 'Left', 'l3'], ['Right', 'Right', 'r3'],
      ['Attack', 'Attack', 'c3'], ['Jump', 'Jump', 'b3'], ['Defend', 'Defend', 'f3']],
    [['Walk left', 'Walk left for half a second', 'l15'], ['Walk right', 'Walk right for half a second', 'r15'],
      ['Walk up', 'Walk up (into the screen) for half a second', 'u15'],
      ['Walk down', 'Walk down (out of the screen) for half a second', 'd15'],
      ['Run left', 'Run left (Left twice)', 'l3,_3,l3'], ['Run right', 'Run right (Right twice)', 'r3,_3,r3']],
    [['Attack ×3', 'Attack three times', 'c3,_3,c3,_3,c3'],
      ['Jump attack', 'Jump, then Attack in the air', 'b3,_5,c3'],
      ['Defend ½ s', 'Defend for half a second', 'f15']],
    [['D→A', 'Special move: Defend, Right, Attack', 'f3,r3,c3'],
      ['D←A', 'Special move: Defend, Left, Attack', 'f3,l3,c3'],
      ['D↑A', 'Special move: Defend, Up, Attack', 'f3,u3,c3'],
      ['D↓A', 'Special move: Defend, Down, Attack', 'f3,d3,c3'],
      ['D→J', 'Special move: Defend, Right, Jump', 'f3,r3,b3'],
      ['D←J', 'Special move: Defend, Left, Jump', 'f3,l3,b3'],
      ['D↑J', 'Special move: Defend, Up, Jump', 'f3,u3,b3'],
      ['D↓J', 'Special move: Defend, Down, Jump', 'f3,d3,b3']],
  ];

  // ---- The action queue (package 114) ----
  // Actions separated by commas, semicolons or new lines, each made of the key steps above; times in milliseconds (a
  // frame is 1/30 s), 30 s of them at most. > and < are forward and back, as the fighter faces when the step begins.
  const FRAME_MS = 1000 / 30;
  const MOST_FRAMES = 900;
  const MOST_STEPS = 240; // as scripts/base/ui/page_view.lua keeps
  const QUEUE_HELP = 'D>A D<A D^A DvA D>J D<J D^J DvJ DJA (> forward, < back, ^ up, v down; → ← ↑ ↓ the screen\'s '
    + 'directions) · attack [times] · jump [times] · defend [ms] · walk_left / walk_right / walk_up / walk_down / '
    + 'walk_forward / walk_back [ms, 500 if none] · run_left / run_right / run_forward / run_back [ms: then stop] · '
    + 'dash_left / dash_right · jump_attack · run_attack_left / run_attack_right · face_left / face_right · wait ms';
  // (3 frames at least: the game reads the keys every other frame, and a shorter press or wait may go unseen.)
  const frameCount = (ms) => Math.max(3, Math.round(ms / FRAME_MS));
  // So many frames of one key (or none), cut into steps of at most 90 frames (the game's longest step).
  function hold(letter, count) {
    const out = [];
    for (let left = count; left > 0; left -= 90) out.push(`${letter}${Math.min(90, left)}`);
    return out;
  }
  const COMBO_WAYS = { '>': '>', '<': '<', '^': 'u', v: 'd', '→': 'r', '←': 'l', '↑': 'u', '↓': 'd' };
  const WAYS = { left: 'l', right: 'r', up: 'u', down: 'd', forward: '>', back: '<' };
  const OPPOSITE = { l: 'r', r: 'l', u: 'd', d: 'u', '>': '<', '<': '>' };

  // One action of a queue as key steps, or null when it is not one.
  function queueAction(text) {
    const token = String(text).trim().replace(/\s+/g, ' ');
    let found = /^d ?([<>^v→←↑↓]) ?([aj])$/i.exec(token);
    if (found) {
      const way = COMBO_WAYS[found[1] === 'V' ? 'v' : found[1]];
      return ['f3', `${way}3`, /a/i.test(found[2]) ? 'c3' : 'b3'];
    }
    if (/^d ?j ?a$/i.test(token)) return ['f3', 'b3', 'c3'];
    found = /^(.+?) ?(?:[x×*] ?)?(\d+)$/i.exec(token);
    const name = (found ? found[1] : token).toLowerCase().replace(/[ -]+/g, '_');
    const number = found ? Number(found[2]) : null;
    const ms = (fallback) => frameCount(number === null ? fallback : number);
    const times = (most) => Math.min(most, Math.max(1, number === null ? 1 : number));
    let match;
    if (['a', 'attack', 'hit', 'punch'].includes(name)) {
      return Array.from({ length: times(10) }, () => ['c3', '_3']).flat();
    }
    if (['j', 'jump'].includes(name)) return Array.from({ length: times(5) }, () => ['b3', '_23']).flat();
    if (['d', 'defend', 'block', 'guard'].includes(name)) return number === null ? ['f3'] : hold('f', ms(0));
    if (['wait', 'pause', 'idle', 'sleep'].includes(name)) return hold('_', ms(500));
    if (name === 'jump_attack') return ['b3', '_5', 'c3'];
    if ((match = /^(?:walk_)?(left|right|up|down|forward|back)$/.exec(name))) return hold(WAYS[match[1]], ms(500));
    if ((match = /^(?:face|turn)_(left|right|forward|back)$/.exec(name))) return [`${WAYS[match[1]]}3`];
    if ((match = /^(run|dash|run_attack)_(left|right|forward|back)$/.exec(name))) {
      const way = WAYS[match[2]];
      const steps = [`${way}3`, '_3', `${way}3`];
      if (match[1] === 'dash') return steps.concat(['_5', 'b3']);
      if (match[1] === 'run_attack') return steps.concat(['_7', 'c3']);
      // A run goes on by itself; with a time, the opposite way stops it then.
      return number === null ? steps : steps.concat(hold('_', ms(0)), [`${OPPOSITE[way]}3`]);
    }
    return null;
  }

  // A queue's text: its actions (each with its steps), all the steps, and their frames; or what is wrong with it.
  function parseQueue(text) {
    const actions = [];
    const tokens = String(text || '').split(/[,;\n]+/).map((token) => token.trim()).filter(Boolean);
    if (!tokens.length) return { error: 'The queue is empty.' };
    for (const [index, token] of tokens.entries()) {
      const steps = queueAction(token);
      if (!steps) return { error: `Action ${index + 1}, "${token}", is not one this queue knows.` };
      actions.push({ text: token, steps });
    }
    const steps = actions.flatMap((action) => action.steps);
    const frames = steps.reduce((sum, step) => sum + Number(/\d+$/.exec(step)[0]), 0);
    if (frames > MOST_FRAMES || steps.length > MOST_STEPS) {
      return { error: `Too long: ${(frames / 30).toFixed(1)} s in ${steps.length} key steps (30 s and ${MOST_STEPS} at most).` };
    }
    return { actions, steps: steps.join(','), frames };
  }

  // The page's text for the game (src/adapters/luajit/runtime.cpp reads globalThis.OpenLF2AiPlan when
  // OpenLF2AiPlanSeq changes): each owner's part (gemini.js's orders, this panel's commands), joined.
  function pagePlan(owner) {
    if (!owner.OpenLF2PagePlan) {
      const parts = {};
      if (typeof owner.OpenLF2AiPlan !== 'string') owner.OpenLF2AiPlan = '';
      if (typeof owner.OpenLF2AiPlanSeq !== 'number') owner.OpenLF2AiPlanSeq = 0;
      owner.OpenLF2PagePlan = {
        set(name, text) {
          if ((parts[name] || '') === text) return;
          parts[name] = text;
          owner.OpenLF2AiPlan = Object.keys(parts).sort().map((key) => parts[key]).filter(Boolean).join('\n');
          owner.OpenLF2AiPlanSeq = (owner.OpenLF2AiPlanSeq + 1) % 1000000000;
        },
      };
    }
    return owner.OpenLF2PagePlan;
  }

  // A message of the game (page_view): null when it is another (Gemini's report).
  function parseView(text) {
    if (typeof text !== 'string') return null;
    const lines = text.split('\n');
    if (lines[0] !== 'view 1') return null;
    const view = { screen: '', title: '', lines: [], buttons: [], keys: null, askName: false, askRoom: false, note: '',
      pressing: 0, pressingFrames: 0, fighter: null, fighters: [], done: 0 };
    for (const line of lines.slice(1)) {
      const space = line.indexOf(' ');
      const kind = space < 0 ? line : line.slice(0, space);
      const rest = space < 0 ? '' : line.slice(space + 1);
      if (kind === 'screen') view.screen = rest;
      else if (kind === 'title') view.title = rest;
      else if (kind === 'line') view.lines.push(rest);
      else if (kind === 'button') view.buttons.push(rest);
      else if (kind === 'keys') view.keys = rest.split(' ').map(Number);
      else if (kind === 'ask' && rest === 'name') view.askName = true;
      else if (kind === 'ask' && rest === 'room') view.askRoom = true;
      else if (kind === 'ask' && rest.startsWith('fighter ')) view.fighter = Number(rest.slice(8));
      else if (kind === 'fighters') {
        view.fighters = rest.split('|').map((entry) => {
          const colon = entry.indexOf(':');
          return { position: Number(entry.slice(0, colon)), name: entry.slice(colon + 1) };
        });
      }
      else if (kind === 'note') view.note = rest;
      else if (kind === 'done') view.done = Number(rest) || 0;
      else if (kind === 'pressing') {
        const [steps, frames] = rest.split(' ').map(Number);
        view.pressing = steps || 0;
        view.pressingFrames = frames || 0;
      }
    }
    return view;
  }

  // The commands sent so far, as the page's part of the game's text: the last few, each with its number.
  class Commands {
    constructor(publish) {
      this.publish = publish;
      this.number = 0;
      this.lines = [];
    }

    send(verb, rest) {
      this.number += 1;
      const clean = String(rest || '').replace(/[\r\n]+/g, ' ').trim();
      this.lines.push(`ui ${this.number} ${verb}${clean ? ` ${clean}` : ''}`);
      while (this.lines.length > KEEP) this.lines.shift();
      this.publish(this.lines.join('\n'));
      return this.number;
    }
  }

  // The Windows key code of a key, from its place on the keyboard (event.code: the number pad's keys keep theirs with
  // Num Lock off), else what the browser says.
  const CODES = {
    Space: 32, Enter: 13, NumpadEnter: 13, Tab: 9, Escape: 27, Backspace: 8, ShiftLeft: 16, ShiftRight: 16,
    ControlLeft: 17, ControlRight: 17, AltLeft: 18, AltRight: 18, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39,
    ArrowDown: 40, Insert: 45, Delete: 46, Home: 36, End: 35, PageUp: 33, PageDown: 34, NumpadMultiply: 106,
    NumpadAdd: 107, NumpadSubtract: 109, NumpadDecimal: 110, NumpadDivide: 111, Semicolon: 186, Equal: 187,
    Comma: 188, Minus: 189, Period: 190, Slash: 191, Backquote: 192, BracketLeft: 219, Backslash: 220,
    BracketRight: 221, Quote: 222,
  };
  function keyCode(event) {
    const code = event.code || '';
    let found = /^Key([A-Z])$/.exec(code);
    if (found) return found[1].charCodeAt(0);
    if ((found = /^Digit(\d)$/.exec(code))) return 48 + Number(found[1]);
    if ((found = /^Numpad(\d)$/.exec(code))) return 96 + Number(found[1]);
    if ((found = /^F(\d{1,2})$/.exec(code))) return 111 + Number(found[1]);
    return CODES[code] || event.keyCode || 0;
  }

  // A key's name as the page reads it, and what it does for player 1 (its keys from the view, Windows key codes).
  function keyName(event, keys) {
    const printable = event.key && event.key.length === 1 && event.key !== ' ';
    const name = printable ? event.key.toUpperCase() : (event.code || event.key || 'a key');
    const action = keys ? keys.indexOf(keyCode(event)) : -1;
    return action >= 0 ? `${name} (player 1's ${ACTIONS[action]})` : name;
  }

  const api = { parseView, pagePlan, Commands, keyName, keyCode, parseQueue, queueAction, KEYS, QUEUE_HELP };
  if (typeof module === 'object' && module.exports) {
    module.exports = api; // tests
    return;
  }

  const commands = new Commands((text) => pagePlan(root).set('ui', text));
  let view = null; // the game's last message
  let queue = null; // the action queue running: its actions and how many key steps it had
  let count = 0;
  let panel = null;
  const shown = {
    screen: null, title: null, buttons: '', note: '', name: false, room: false, running: false, fighters: '',
  };

  const storage = {
    get() { try { return root.localStorage.getItem(STORAGE); } catch (error) { return null; } },
    set(value) { try { root.localStorage.setItem(STORAGE, value); } catch (error) { /* private mode */ } },
  };

  function status(text) {
    if (!panel) return;
    count += 1;
    panel.querySelector('#agent-status').textContent = `#${count} ${text}`;
  }

  function summary(current) {
    const first = current.lines[0] ? ` ${current.lines[0]}` : '';
    return `${current.title}.${first}`;
  }

  // What is still to press: the action queue's action now and the time left, or the key steps left.
  function pressingText() {
    if (queue && view && view.done < queue.number) return 'Action queue: starting...';
    if (!view || !view.pressing) {
      if (queue && !queue.said) {
        queue.said = true;
        status(`Action queue done (${queue.actions.length} action${queue.actions.length === 1 ? '' : 's'}).`);
      }
      return queue ? 'Action queue done.' : '';
    }
    const seconds = (view.pressingFrames / 30).toFixed(1);
    if (queue && view.pressing <= queue.steps) {
      let done = queue.steps - view.pressing;
      let index = 0;
      while (index < queue.actions.length - 1 && done >= queue.actions[index].steps.length) {
        done -= queue.actions[index].steps.length;
        index += 1;
      }
      return `Action queue: ${index + 1} of ${queue.actions.length}, "${queue.actions[index].text}"; ${seconds} s left.`;
    }
    return `Keys still to press: ${view.pressing} steps, ${seconds} s.`;
  }

  // Text set only when it changes: the panel moves when the game does, not on every message.
  function setText(element, text) {
    if (element.textContent !== text) element.textContent = text;
  }

  function render() {
    if (!panel || !view) return;
    const $ = (id) => panel.querySelector('#' + id);
    if (!shown.running) {
      shown.running = true;
      for (const control of panel.querySelectorAll('.agent-keys button, .agent-keys input')) control.disabled = false;
    }
    setText($('agent-title'), view.title);
    const list = $('agent-lines');
    while (list.children.length > view.lines.length) list.lastChild.remove();
    view.lines.forEach((line, index) => {
      let item = list.children[index];
      if (!item) {
        item = root.document.createElement('li');
        list.appendChild(item);
      }
      setText(item, line);
    });
    // The screen's buttons, made again only when they change (an agent's reference to a button stays good).
    const labels = view.buttons.join('\n');
    if (labels !== shown.buttons) {
      shown.buttons = labels;
      const row = $('agent-buttons');
      row.textContent = '';
      for (const label of view.buttons) {
        const button = root.document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.addEventListener('click', () => {
          commands.send('click', label);
          status(`Pressed ${label}.`);
        });
        row.appendChild(button);
      }
      $('agent-buttons-none').hidden = view.buttons.length > 0;
    }
    if (view.askName !== shown.name) {
      shown.name = view.askName;
      $('agent-name-row').hidden = !shown.name;
    }
    if (view.askRoom !== shown.room) {
      shown.room = view.askRoom;
      $('agent-room-row').hidden = !shown.room;
    }
    // The fighters your slot can choose, while it chooses one (the list made again only when it changes).
    const fighters = view.fighter === null ? '' : view.fighters.map((f) => `${f.position}:${f.name}`).join('|');
    if (fighters !== shown.fighters) {
      shown.fighters = fighters;
      $('agent-fighter-row').hidden = !fighters;
      const select = $('agent-fighter');
      select.textContent = '';
      for (const fighter of view.fighters) {
        const option = root.document.createElement('option');
        option.value = String(fighter.position);
        option.textContent = fighter.name;
        select.appendChild(option);
      }
      if (fighters) select.value = String(view.fighter);
    }
    setText($('agent-pressing'), pressingText());
    if (view.screen !== shown.screen || view.title !== shown.title) {
      shown.screen = view.screen;
      shown.title = view.title;
      status(`Now: ${summary(view)}`);
    } else if (view.note && view.note !== shown.note) {
      status(view.note);
    }
    shown.note = view.note;
  }

  function onView(text) {
    const next = parseView(text);
    if (!next) return false;
    view = next;
    render();
    return true;
  }

  // The game's messages: this panel's, and the others' (Gemini's reports) as before.
  const previous = root.OpenLF2AiState;
  root.OpenLF2AiState = (text) => {
    if (onView(text)) return;
    if (typeof previous === 'function') previous(text);
  };
  root.OpenLF2Agent = { send: (verb, rest) => commands.send(verb, rest), view: () => view };

  function build() {
    const document = root.document;
    const stage = document.getElementById('stage') || document.getElementById('canvas');
    if (!stage || !stage.parentNode || document.getElementById('agent')) return;
    panel = document.createElement('details');
    panel.id = 'agent';
    const keyButton = ([label, words, steps]) =>
      `<button type="button" data-keys="${steps}" aria-label="${words}" title="${words}" disabled>${label}</button>`;
    const keyRows = KEYS.map((row) => `<div class="row">${row.map(keyButton).join('')}</div>`).join('');
    panel.innerHTML = `
      <style>
        #agent { box-sizing: border-box; margin: .75rem 0; padding: .55rem .8rem; border: 1px solid rgba(127, 127, 127, .4);
          border-radius: 8px; font-size: .9rem; }
        #agent[hidden], #agent [hidden] { display: none !important; }
        #agent summary { cursor: pointer; font-weight: 600; color: inherit; font-size: .95rem; }
        #agent .row { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .5rem; margin: .4rem 0; }
        #agent label { display: flex; align-items: center; gap: .4rem; min-width: 0; }
        #agent select { font: inherit; padding: .25rem .35rem; max-width: 14rem; }
        #agent input { font: inherit; padding: .3rem .45rem; min-width: 0; box-sizing: border-box; width: 9rem; }
        #agent input.wide { width: min(100%, 34rem); }
        #agent ol { margin: .2rem 0 .4rem; padding-left: 1.3rem; }
        #agent ol li { margin: .15rem 0; }
        #agent button { padding: .35rem .65rem; cursor: pointer; }
        #agent button:disabled { cursor: default; opacity: .55; }
        #agent h3 { font-size: 1rem; margin: .6rem 0 .2rem; }
        #agent ul { margin: .2rem 0 .4rem; padding-left: 1.2rem; }
        #agent li { margin: .1rem 0; }
        #agent .label { margin: .6rem 0 .1rem; font-weight: 600; }
        #agent .help { margin: .45rem 0 0; opacity: .8; font-size: .85rem; }
        #agent-status { margin: .5rem 0 .2rem; font-weight: 600; }
      </style>
      <summary>Text controls: the game in words and buttons, for AI browsers and screen readers (Điều khiển bằng chữ cho AI)</summary>
      <p id="agent-status" role="status" aria-live="polite">#0 The game is not running yet: press Start game above.</p>
      <div id="agent-guide">
        <p class="label">Guide for an AI player (read this first) — Hướng dẫn cho AI</p>
        <ol>
          <li>Work only with this panel. The game's picture is a canvas you cannot read; this panel says what it shows,
            and its buttons act in it. The line starting with "#" changes after every button you press: that is how
            you know an action reached the game. After each action, read the title and the lines below it again.</li>
          <li>Never press Escape or F1 to F9. Do not change the Room, Relay or Game fields above, or press New room.
            Keep this tab in front. In a network room the game mode menu, the computer players' count and the Options
            menu ("Fight!"...) are shared by everyone: leave them to the host.</li>
          <li>To join the room of your invite link: on "Main menu", set Player 1's name, then press Network Game, Join a
            room (Connect to Opponent), OK (join the room); an empty room code joins the invite link's room. In the
            room, press nothing until the title becomes "Character selection".</li>
          <li>On "Character selection", find the line "Slot N (you)". Press Attack once to join; choose a fighter in
            "Fighter" and press "Choose this fighter"; press Attack to confirm the fighter and Attack again for the team
            (Independent). "ready" means done: wait for the match.</li>
          <li>In the match, the line "You (slot N): ..." is your fighter (HP, MP, place x and z, facing); "Nearest
            enemy: ..." says which way to go. Blows land within about 15 px of depth (Walk up or down to line up). Best:
            write several actions in the Action queue and press Run the queue (or Enter); they run one after another
            while you think, and a new queue replaces what is left of the old. Example: "walk_right 400, attack 3, D>A,
            wait 300, defend 500". Special moves need MP (the blue bar). Keep sending queues: the match does not wait.</li>
          <li>When a line says "The match is over", stop and report what happened.</li>
        </ol>
      </div>
      <h3 id="agent-title">Game not started</h3>
      <ul id="agent-lines"><li>Press Start game above; the game data downloads first.</li></ul>
      <p class="label">Buttons of this screen</p>
      <div class="row" id="agent-buttons"></div>
      <p class="help" id="agent-buttons-none">None here: this screen goes by player 1's keys below.</p>
      <div class="row" id="agent-name-row" hidden>
        <label>Player 1's name <input id="agent-name" maxlength="10" autocomplete="off" spellcheck="false"></label>
        <button type="button" id="agent-name-set">Set the name</button>
      </div>
      <div class="row" id="agent-room-row" hidden>
        <label>Room code <input id="agent-room" inputmode="numeric" maxlength="12" autocomplete="off"></label>
        <button type="button" id="agent-room-set">Type the room code</button>
      </div>
      <div class="row" id="agent-fighter-row" hidden>
        <label>Fighter <select id="agent-fighter"></select></label>
        <button type="button" id="agent-fighter-set">Choose this fighter</button>
        <span class="help" style="margin:0">then Attack confirms it</span>
      </div>
      <div class="agent-keys">
        <p class="label">Action queue: actions one after another, pressed while you think (a new queue takes the place of
          what is left of the old)</p>
        <div class="row">
          <input id="agent-queue" class="wide" autocomplete="off" spellcheck="false" disabled
            placeholder="walk_right 400, attack 3, D>A, wait 300, defend 500" aria-label="Action queue">
          <button type="button" id="agent-queue-run" disabled>Run the queue</button>
        </div>
        <p class="help" id="agent-queue-help"></p>
        <p class="label">Player 1's keys (in a network room: this computer's first player)</p>
        ${keyRows}
        <div class="row"><button type="button" id="agent-stop" disabled>Stop the keys</button>
          <span id="agent-pressing" class="help" style="margin:0"></span></div>
      </div>
      <p class="help">Each button acts in the game (a menu button clicks it; a key button presses player 1's keys for a
        moment) and the line at the top changes with every button and every key pressed on this page. A run goes on
        until the opposite direction. D→A is Defend, Right, Attack: a special move when the fighter has one and enough
        MP (the blue bar), else nothing happens. In a network room everyone's keys move the shared menus (game mode,
        options): leave those to the host. — Mỗi nút đều tác động vào game, và dòng trên cùng đổi sau mỗi lần bấm.</p>`;
    stage.parentNode.insertBefore(panel, stage.nextSibling);
    // Typing in these fields stays out of the game (SDL listens for keys on the window).
    for (const type of ['keydown', 'keyup', 'keypress']) {
      panel.addEventListener(type, (event) => event.stopPropagation());
    }
    const $ = (id) => panel.querySelector('#' + id);
    // The line of what is still to press, at once (not with the game's next message: the queue just run is not
    // "done" because the last one was).
    const pressingNow = () => { if (view) setText($('agent-pressing'), pressingText()); };
    for (const button of panel.querySelectorAll('[data-keys]')) {
      button.addEventListener('click', () => {
        commands.send('keys', button.dataset.keys);
        queue = null;
        pressingNow();
        status(`Pressed ${button.getAttribute('aria-label')}.`);
      });
    }
    $('agent-stop').addEventListener('click', () => {
      commands.send('stop');
      queue = null;
      pressingNow();
      status('Stopped the keys still to press.');
    });
    // The action queue: run from its button or with Enter in its field.
    $('agent-queue-help').textContent = `Actions, separated by commas: ${QUEUE_HELP}. Times in milliseconds; 30 s at most.`;
    const runQueue = () => {
      const parsed = parseQueue($('agent-queue').value);
      if (parsed.error) {
        status(`Action queue not run: ${parsed.error}`);
        return;
      }
      const number = commands.send('queue', parsed.steps);
      queue = { actions: parsed.actions, steps: parsed.steps.split(',').length, said: false, number };
      pressingNow();
      status(`Running the action queue: ${parsed.actions.length} action${parsed.actions.length === 1 ? '' : 's'}, `
        + `${(parsed.frames / 30).toFixed(1)} s.`);
    };
    $('agent-queue-run').addEventListener('click', runQueue);
    $('agent-queue').addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        runQueue();
      }
    });
    $('agent-fighter-set').addEventListener('click', () => {
      const select = $('agent-fighter');
      commands.send('fighter', select.value);
      status(`Choosing ${select.selectedOptions[0] ? select.selectedOptions[0].textContent : 'a fighter'}.`);
    });
    $('agent-name-set').addEventListener('click', () => {
      commands.send('name', $('agent-name').value);
      status(`Asked the game to name player 1 "${$('agent-name').value}".`);
    });
    $('agent-room-set').addEventListener('click', () => {
      const digits = $('agent-room').value.replace(/\D/g, '').slice(0, 12);
      $('agent-room').value = digits;
      commands.send('room', digits);
      status(digits ? `Typed room code ${digits}.` : 'Cleared the room code.');
    });
    // Hero Fighter (the stage's class "hf", index.html) is another game: the panel is LF2's.
    const hero = () => { panel.hidden = stage.classList.contains('hf'); };
    hero();
    if (root.MutationObserver) {
      new root.MutationObserver(hero).observe(stage, { attributes: true, attributeFilter: ['class'] });
    }
    // Open with agent=1 in the address: its query, or after the invite link's #play too (pasted at the end of one).
    const params = new URLSearchParams(root.location.search);
    const asked = params.get('agent') === '1' || /[#&]agent=1(&|$)/.test(root.location.hash);
    if (asked || storage.get() === '1') panel.open = true;
    panel.addEventListener('toggle', () => storage.set(panel.open ? '1' : '0'));
    // Keys pressed on the page (the game's own or any other), said at once while the panel is open: each lands on the
    // page. (Closed, nothing is said: a screen reader user playing with the keyboard is not told every key.)
    root.addEventListener('keydown', (event) => {
      if (!panel.open) return;
      const target = event.target;
      const tag = target && target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable)) return;
      if (event.repeat) return;
      status(`Key ${keyName(event, view && view.keys)} pressed${view ? '' : ' (the game is not running yet)'}.`);
    }, true);
    render();
  }

  if (root.document) {
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', build);
    else build();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
