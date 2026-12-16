# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

LF2 Online, Xôi's build of OpenLF2 (<https://anmen5000.github.io/OpenLF2/>). The INSANE! computer
player's own version numbers (shown in the game as "INSANE! vN" and on the site's INSANE! page) are
`smart.version` in `scripts/base/game/smart_ai.lua`.

### Added
- INSANE!, a fifth computer-player level above CRAZY! (`scripts/base/game/smart_ai.lua`): learns every fighter's
  moves from the game's or mod's data in a private copy of the match before it starts, then fights by prediction;
  selectable in the character selection, Tournament and Battle mode; fighters whose mod ships a substantial AI
  script keep that script (v14)
- INSANE!: stances and charging moves, defend keys that are moves, moves that start from walking, get-up
  invulnerability, running, obstacles, no guarding into a guard break (v15)
- INSANE!: the whole kit — jumping in and dashing in with air moves, slow specials while the target is held,
  MP charging, striking out of the guard, leaving stances in time, flipping up or staying down by the blows on
  their way (v16)
- INSANE!: an opponent model counted from the match state — guard rate, how pressing the opponent is, whether it
  flips up — that changes the choice of moves, the spacing and the timing; the busy and the weak are preferred
  among several enemies (v19)
- INSANE!: weapons (walks onto a lying knife, stick, stone or drink when nothing presses, learns the fighter's
  moves with it in hand and swings, throws or drinks accordingly), moves that teleport to the enemy aimed from
  where they land, the second fighter of a pair going round to the other side, passive opponents walked up to and
  struck; the level's version is shown in the match and on the site (v20)
- INSANE!: forms of a mod's own making — a move that leaves an item in the fighter's hand (Gear Second, Diable
  Jambe, a Rasengan formed) is learned as a form with its own moves, runs, MP burn and worth, entered when worth it
  and safe, fought in and let run out away from the enemy; a fallen or just-risen, invulnerable opponent is kept
  outside arm's reach until a blow can land again (v21)
- INSANE!: approaches an opponent whose long blows cover the line between them beside that line, in depth; knows
  an opponent held by a trap (an object's hold) to be held and hittable, strikes it or charges MP for a strong move
  first while the hold lasts; weapons worth fewer steps when MP is full (v22)
- INSANE!: keeps out of a fallen or just-risen opponent's wake-up blows — its quick moves, however far they
  reach — until its blink ends, leaving in depth or back out of reach and waiting off its line; no charging,
  drinking or weapon pick-up in that zone; the opponent's quickest counter weighed along a rush's or a jump-in's
  own path; an opponent in a charge stance known to be free as soon as it can leave it; the frame a move's spawn
  appears counted as a threat; a blow landing as the own blink ends answered; trades struck first only when
  clearly heavier (v23)
- INSANE!: a blow the opponent's quicker answer could beat on its way is weighed, not forbidden — what it brings
  against the answer's damage times how often this opponent has struck such a blow first in the match so far,
  counted in the match from a hopeful start; Rock Lee no longer stands off Neji in Naruto: The Setting Dawn (v24)
- INSANE!: out of the way with a move of its own when no step gets there — a teleport, a rush or a leap whose path
  no blow on its way meets (Kuma of One Piece GrandWorld vanishes behind the enemy; keys a mod's jump takes are
  learned as moves) — against a blow the guard cannot hold, a heavy one with MP to spare, or when it strikes back;
  teleports reckoned to land where the game puts them, behind the enemy when the move turns the fighter round (v25)
- XOI, a sixth computer-player level after INSANE! (experimental): INSANE! with notes of training shipped in the
  mod's ZIP file (`xoi/notes.txt`) — each move weighed by what it brought against this opponent in many games —
  written by `tools/ai-bench`'s new `learn` job; `tools/ai-bench/windows/xoi-hoc.bat` trains on every processor of
  a Windows machine and packs the notes into a copy of the mod's ZIP file; `dau-nhieu.bat` runs duels the same way,
  by default every fighter against every other with each brain on each side, and prints each fighter's win rate
  (both use the installed game with the package's scripts, so it need not be reinstalled); `duel` takes `ids`
  (`"all"`), `part`/`parts`, and leaves out a game that fails; the bench's `xoi` brain, `smart.on_start` with the
  attack's expected landing and score (v25)
- INSANE!/XOI: steady footwork — a turn round is a step too, so no more turning left and right on the spot at
  the edge of a distance, of an enemy's quick blows or of a fallen enemy's wake-up blows (worst for fast walkers,
  most seen at low MP); a way out once chosen is kept and walking turns the fighter round at most once every few
  frames. A wave sent along the ground across the stage (Neji's air palm in Naruto 2.4) is reckoned all the way
  out: its line is walked beside even while the opponent charges MP or is busy for a moment, and a run is not
  steered back onto it while a wave flies along it (v26)
- INSANE!/XOI: untouchable forms — a body kept only on a far layer (1000 and more off the visible one, a mod's own
  interactions) is out of reach of every blow but those aimed at that layer, reckoned for each opponent: a form whose
  frames are all out there (Drake's T-rex, Magellan's Venom Demon in One Piece GrandWorld) is worth entering for that
  alone and is fought in up close, its own run or creeping walk steered onto the opponent's line and stopped with its
  own key; a form entered from the guard no longer loses its key at the guard's first frame (Magellan never got in);
  a move that restores HP (Marco's phoenix, state 1700) is measured with HP missing and used when much lost HP can
  come back and nothing reaches the fighter meanwhile; the roll out of a run is learned with what follows it (Marco's
  phoenix flight) and a flight that steers in depth is flown onto the target's line. A grab is worth what follows it
  (measured) and is no blow to guard; a trap is never set again on an opponent already held — Yamato's wood prison,
  cast on and on from afar in Naruto 2.4, kept both fighters standing for the rest of a match — and the held opponent
  is walked up to and struck; short of MP with a charge of its own, the fighter backs off far enough to charge rather
  than waiting at the edge of the opponent's reach (v27)
- XOI: notes by situation — what the opponent was doing, how far it was, whether the fighter's own HP had run low
  (`XOI C` lines) — and by spot, where the fighter stood with both fighters free and what the 45 frames after brought
  (`XOI P` lines); used within narrow bounds (measured as strong as the moves' weights alone, 158–153 over 320 games);
  notes made before have neither and play as before; the bench's `xoi:m`, `xoi:c` and `xoi:p` brains play with the
  moves' weights alone, with the situations, with the spots (v27)
- INSANE!: the 31 numbers its judgement rests on — what a hit is worth against what it costs, the score a move
  needs, how bold a standoff makes it, how far to keep from longer arms or from a fallen enemy, when to charge MP —
  gathered in `smart.tune_ranges` (with the range a tuning may try; `smart.set_tune` lays a tuned set over them; the
  values are unchanged and play is the same frame for frame), and tuning them by play: the bench's `spsa` job (SPSA,
  as chess engines tune their numbers: two versions with every number nudged opposite ways fight, and the numbers
  move toward the better one; chains averaged between rounds; tuned numbers against the AI's own) and the kit's
  `spsa.bat`, which runs it on every thread of a PC over the mods beside it, round after round, resumable; it says
  how long each round took and about how long the rest will take (also kept in `spsa\thoi-gian.txt`), gives the
  check's result for each mod as well as in all, and runs fewer processes than CPU threads on a PC short of memory
  (about 0.6 GB a process at most, 4 GB kept for Windows); a process still running at twice the time half of them
  took (and at least 5 minutes more) is taken as stuck and stopped, the round going on without it. Its rounds are
  minutes long (`VONG` rounds of `PHUT_VONG` minutes, the check `PHUT_KIEM_TRA` minutes), the chains stopping
  together by the engine's clock instead of after a fixed number of game pairs — which had left the chains on a fast
  mod idle while those on a slow one finished — and merged by their mean step per pair, every mod weighing the same;
  a round stopped half way keeps what its chains had reported when started again; the processes run at below-normal
  priority (`UU_TIEN`), so the PC stays usable
- AI bench: a game of the `spsa` and `learn` jobs in which nobody loses HP for a minute (`stall`, 1800 frames) ends
  there, scored as at the time limit — a mod's training dummy that only stands (One Piece GrandWorld's Dummy, OPLoS's
  TrainingBot) kept every game of its pairs to the limit, so the XOI training window with those pairs finished long
  after the others; other games are untouched (Naruto 2.4 training and tuning frame for frame the same)
- INSANE!/XOI v29: the 31 numbers of its judgement tuned by play (SPSA, `spsa.bat`): 40 rounds on the project
  owner's 99 threads over the original LF2, Naruto 2.4 and One Piece GrandWorld, about 850,000 pairs of games. A
  little bolder — a strike out of the opponent's guard, a counter while still busy and a frame left open after a blow
  reckoned cheaper (guard_counter 0.5 to 0.35, counter_price 0.7 to 0.57, open_cost 0.2 to 0.12), trades taken sooner
  (trade_factor 1.3 to 1.14) — and surer: a hit on a target long free to act trusted less (sure_decay 0.04 to 0.052),
  MP held dearer (mp_cost 0.06 to 0.073), waiting a little nearer (keep_out_base 30 to 26). Against v28: 52.0% of the
  76,286 games of the tuning's own check won by either (±0.4%; the original LF2 52.8%, Naruto 51.2%, One Piece
  51.2%); 297–311 over the standard 8 pairs of Naruto 2.4 and One Piece GrandWorld (640 games, too few to tell 2% either
  way); against CRAZY! 150–9 over the four mods' benchmark, v28 153–6 on the same games (within chance)
- INSANE!/XOI v31: the numbers tuned by play are XOI's alone, so that the last level is plainly stronger than the
  one before it (the project owner's wish). INSANE! plays with its 31 numbers set by hand again, as up to v28;
  XOI with v29's tuned set (`smart.xoi_tune`), and in a mod with numbers of its own (`xoi/tune.txt`, `spsa.bat`'s)
  with those laid over it — INSANE! no longer reads a mod's numbers, and the match shows *mod tuned* beside XOI
  only. Each computer player decides with its level's numbers, also two levels in one bench match. `spsa.bat` and
  `spsa.lua` tune XOI's numbers: they start from XOI's own and check against them. The site's front page, INSANE!
  page (a table of the two levels with what each part was measured to add) and XOI page say so
- INSANE!/XOI v32: a move whose objects strike a moment after the fighter is free is known by what they do (the
  project owner's question: Crimson of mode Convergence never used D^J, "scatter", 400 MP). The copy in which a
  move is learned stopped following it three quiet ticks after the fighter was free again; D^J's five shadows fly
  out, turn and slash back from tick 29, Crimson free from 25: the move was learned as doing nothing for 400 MP, and
  never chosen. A move none of whose objects has struck yet is now followed on while one of them, by its own frames,
  comes to a blow of 10 HP and more within the time a move is followed (`strikes_later`): D^J is learned as 150
  damage from tick 29 around Crimson, and so are the few other moves learned as nothing for the same reason —
  Stancher's D^J and DvJ, Darius's D>J (Convergence), Pein's D^A and D^J, Sai's D^A, Ten Ten's and Yamato's
  (Naruto 2.4), Nami's D^J and Robin's D>J (One Piece newest), Rudolf's DvJ (KT-LF2), Firzen's D^A (Hell, KT-LF2).
  (A move whose objects have struck is not followed further: a wave that goes on striking further and later,
  Jinbei's in One Piece GrandWorld, was weighed worse with its late blows counted, 13 to 27 in 40 games; nor are
  a mod's 1-HP markers and grabs.) Both fighters pressed against the same wall at the same x (the stage's edge
  holds them there) no longer stand for good: one of the two (by slot) takes the other to be on the wall's side,
  so its step back for room leads into the stage (two Crimsons stood so 5,000 ticks). DvJ ("copy", 75 MP: a
  shadow stays where Crimson stood and slashes with her when she next does D>A, D^A or DvA, for two seconds) is
  still not used: by itself it does nothing, and its worth is the next move's, which the AI does not plan ahead.
  Against v31 on those fighters and their opponents (Convergence, Naruto 2.4, One Piece GrandWorld and newest,
  KT-LF2, Hell; 10 games a pair, three seeds): 636–657 over 1,293 decided games, as even as that many can tell
  (Crimson's mirror 14–4, Pein's 27–3; against the old version the new one also steers clear of moves the old one
  never uses); against CRAZY! 166–10, v31 163–14 on the same games
- INSANE!/XOI v33: set-ups (the project owner's question again: Crimson of mode Convergence never laid her
  shadows). DvJ ("copy", 75 MP; 225 with J pressed once, 375 twice) leaves one, three or five shadows that copy her
  D>A, D^A or DvA from where they stand — a body of hers far above the stage tells them which — and stand again where
  the slash ends, for two seconds more; weighed one move at a time, DvJ did nothing for its MP. A move that strikes
  nothing itself but leaves objects of the fighter's making standing is now played in the copy with each of the
  fighter's D-moves after it, and once without: what a standing object strikes only after the D-move, having left
  its own frames, is its answer to that D-move, from where it stood (`setup_kit` in `smart_ai.lua`). In a match a
  D-move is weighed with the blows of the objects standing then (as sure as its own blow while that one holds the
  target, a quarter of that otherwise, half in all when only theirs land) and taken at half the usual score while
  they stand; the set-up is laid when none of its objects stands, the target is within 420 and nothing can reach the
  fighter first — the one that adds most where the D-move lands (DvJ with J once: 50 HP on the mean, measured on a
  dummy in the copy), or DvJ alone when MP or time is short. Crimson lays one about three times a game; the shadows
  strike about 45 HP a game. No other fighter of seven mods has such a move (an object that strikes by itself, or what
  the D-move throws itself, is no answer), and every other fighter plays exactly as before (the same games, frame by
  frame). Crimson against the 20 other fighters of the mod won 580 of 1,196 decided games, v32's Crimson 551 (48.5%
  against 46.1%); as XOI with the mod's own numbers 313 of 587, v32's 303 of 588 (53.3% against 51.5%). The bench's
  `"xoi@<module>"` brain plays another version of the AI as XOI
- INSANE!/XOI v34: a blow seen coming a frame sooner, and lessons from the blows taken in the match (the project
  owner's question: does the AI learn within a match — hit again and again by the same move, does it learn to dodge
  it, guard it or answer it otherwise, rather than let one move be spammed from start to end?). The forecast of a
  move under way took the step just taken for one still to come: its blow was foreseen a frame late, a slide's 12
  pixels short (Brad's slip kick in mode Convergence), a step ending at the edge of its depth was taken for safe and
  Crimson walked back into the kick; things flying were seen against where the fighter stood a frame before
  (`move_hits`, `earliest_threat`). Each blow taken now counts against what dealt it — the enemy's move by its family
  (how it starts), or the kind of thing thrown — and against the answer given to it just before (`lesson_kit` in
  `smart_ai.lua`): a move that keeps landing while the fighter was free to act is foreseen 3 pixels wider in every
  direction for each such blow after the first (up to 9), an answer that has failed against it twice and in half the
  times it was given (a step aside, a jump, a step back, the guard, striking first, a move out of the way) is no
  longer given to it while the others still are, and a heavy blow whose ways out have all failed is guarded. The
  lessons are the fighter's own and last the match; they follow from the match alone, so replays and network play
  stay in step (the same frame for frame under LuaJIT and Lua 5.2). Against version 33 over five mods (Convergence,
  Naruto 2.4, One Piece GrandWorld, KT-LF2, Hell; 8 fighters each, every pair both ways, 4 games, two seeds): the
  forecast alone 1,307–897 (59.3%; every mod better, Convergence 314–130); the lessons on top of it 451–428 against
  the same without them (51.3%, as even as that many games can tell: computer players do not change their habits),
  and as even against a player made to spam the moves it started most and one that steers its moves in depth after
  its opponent. Against Sauce's AI on the ten original fighters, each against every other both ways (360 games):
  68 won (the forecast alone 57), version 33 27; as XOI 75. INSANE! against CRAZY! on the four mods'
  benchmark: 153–7 (One Piece GrandWorld 40–0, Naruto 40–0, KT-LF2 34–6, Sx2 39–1)
- Naruto: The Setting Dawn 2.6 plays (the version its team shared for the site; its newest they keep to themselves).
  Its program is packed, with LF2's pictures inside where nothing can read them, so the pack needs LF2 2.0a's
  `lf2.exe` beside it (as Sauce's pack does), and OpenLF2 now takes what else the mod's own program allowed: a
  background of more than 30 layers (Sand Country has 37; the limit is 200 now, nothing depends on it), a `stage.dat`
  that only lists the stages (`<stage_information> id: name: file:`), each file holding that stage's own `<stage>`
  blocks — loaded at the listed level (0-4 the stages 1-5, 5 the survival level), the level's name shown in the
  options in place of its number — a stage entry's `team:` (an ally sent in on the players' side), and a phase without
  `bound:` keeping the last one given (the original gives every phase one). The stage objects of the mod's own engine
  (its cut-scenes and events) are beyond OpenLF2, so its story stages may not run through; the fighters, backgrounds
  and VS play do. Its PNG pictures of 1, 2 and 4 bits were re-saved as 8-bit palettes in the pack, the same pixels
- spsa.bat: the progress line while a round runs says how long it really has been (by the clock, with the time of
  day): with many processes one pass over the results takes longer than the five seconds between passes, so the
  count of passes ran slow — "waited 4 minutes" at the end of a 10-minute round on 83 threads
- XOI version 41: a brain — a small network (58 inputs: distances, heights, facing, HP, MP, speeds, weapons, ten state
  slots each for the fighter and the target, the target's wait and blink, frames since the last blow, positions, the
  move's hit time and hand-made score, its damage, MP, reach, length and kinds; 48 hidden units) that predicts what a
  move will bring, HP dealt minus HP taken over the 45 frames after its start, learned from XOI's own games as chess
  engines' NNUE networks are learned from theirs; XOI moves its hand-made score of a move halfway to the prediction
  (`tune.brain_weight` 0.5). A mod carries its brain as `xoi/brain.txt` beside its data (the match shows "brain"
  beside XOI; INSANE! plays without one). On Sauce's pack, 55,000 records of 2,000 games gave predictions that go with
  the outcome at 0.455 where the hand-made score goes at 0.197, and the ten originals won 368 of 720 games against
  Sauce's AI (version 40 alone 321), 216 to 134 against XOI without it; a second round recorded with that brain
  (87,000 records) 377 of 720. The same brain did nothing for other mods (208 to 231 over four): a brain is for one pack.
  Besides: thrown things whose burst differs between throws are measured over six throws and worth their mean (Nya's die
  in Sauce's pack 35 HP, where one throw said 10); a summon of a move still alive with frames to come is waited for
  while the move is followed, whatever frames it reaches by way of hits (Nya's coin that becomes a vortex); a jump of
  position no step accounts for is a teleport; a stream of thrown things (a ball coming behind the one due, or a move
  that throws several) is met as a heavy blow is — ways out before the guard, a move out of their way worth its MP,
  the jump toward the thrower (XOI's Julian against Sauce's Julian 32 to 48 of 80 games, 29 to 51 before: a fighter
  got up in a corner under Sauce's Julian's steered skull blasts still has no step out of them, which is left to do).
  Against Sauce's AI on the ten originals 160 of 360 games (version 40: 164 on the same seeds); the five
  mods against version 40, 1,088 to 1,082 of 2,240 — as even as they can tell
- `windows/hoc-sau.bat` (English kit: `brain.bat`), and the bench jobs `record` and `train` behind it
  (`tools/ai-bench/record.lua`, `train.lua`): XOI's brain made on a PC — rounds of recording on every CPU thread
  (XOI against the pack's own AI scripts where it has them, else a copy of itself), the records gathered into a small
  training pack, one network trained per mod inside the game (LuaJIT, about 150,000 samples a second), the next round
  recorded with the brain just learned, then a check of XOI with and without it against the same opponent
  (`hoc-sau\ket-qua.txt`); each mod's brain in `xoi-<mod>\brain.txt` and `<mod>-xoi.zip`. Settings file
  `hoc-sau-cai-dat.bat` (`brain-settings.bat`); raising VONG and running again learns on. `spsa.bat`, `xoi-hoc.bat` and
  `xuat-ban.bat` (and their English twins) pack `xoi/brain.txt` too when `xoi-<mod>\brain.txt` exists; `duel`'s and
  `record`'s `brain = {module, on}` option sets one for a side
- XOI version 40: its numbers halfway between version 37's and the project owner's second SPSA run against Sauce's
  AI (60 rounds of 15 minutes on 83 threads over the ten original fighters, about 580,000 pairs of games). That run's
  set alone plays the originals better — against Sauce's AI 343 of 720 games to version 37's 308, against version
  37's numbers 186 to 166 — but lost a little on five mods without numbers of their own (2,128 to 2,249 of 4,480
  over four seeds; the boldness it learned, attack_threshold 2.1 to 1.5, punished by the mods' heavier moves). XOI
  being one player for every mod, the mean of the two sets is taken: the mods even (1,083 to 1,101 of 2,240), Sauce's
  AI 321 of 720, the originals 178 to 166 against version 37's. A pack carrying the run's own numbers
  (`xoi/tune.txt`) has the whole gain; a run over Sauce's pack and the mods together (below) is the way to one set
  with it all
- INSANE!/XOI version 39: foresees an enemy's move steered onto its line. A move's frames that take the up and
  down keys (a frame's dvz, `base/game/control`: 1 to a few pixels a frame in depth) let the one playing it bend the
  move toward the opponent as it goes — what this player does with its own moves since version 35 (steer_keys), and
  what Sauce's AI and a person do. The forecast of an enemy's move under way (earliest_threat) took it for going
  straight: FreezeRV of mode Convergence dashes and grabs (D>J, a catch that takes a standing fighter, six frames of
  dash at dvz 1), and Freeze played by XOI steered it onto Firen's line while Firen, 20 pixels off that line and the
  grab 15 wide, saw it passing him by, stood still and was caught, then struck through the hold for most of the
  damage he took (the project owner's observation: Firen could hardly hurt Freeze). The blow is now foreseen bent
  toward the fighter by as much as the move's frames from now to the blow can steer, at worst (`move.steer_z`,
  `move_hits`' `worst`), and answered as any other. FirenRV against FreezeRV, both XOI with the mod's numbers, 4 of 40
  games won up to version 38, now 27 (Sauce's AI plays the pair 6 to 14; the versions 37 and 38 play it frame for
  frame alike, so the change the owner saw between his two clips was the stage, the numbers and chance). Against
  Sauce's AI on the ten original fighters 158 of 360 games (version 38 163), the ten against version 38 itself 176 to
  170 of 360; five mods against version 38 (8 fighters each, every pair both ways, 4 games, seeds 12345 and 777)
  1,113 to 1,054, and 1,094 to 1,081 on fresh seeds (4242 and 999): 2,207 to 2,135 over 4,480 games, as even as they
  can tell (Convergence 440 to 421)
- INSANE!/XOI version 38: kiting with the shooters. A fighter whose plain attack is a shot — a cheap move from its
  feet that sends something off 150 pixels and farther, too slow to be fired point-blank (8 frames and more to its
  first blow; Henry's arrow, Rudolf's star — none of the other eight original fighters has one: Davis's and Deep's
  blasts, Firen's, Freeze's and John's cost 40 to 100 MP; Neji's air palm in Naruto 2.4 comes in 6 frames and is fired
  at arm's length as any blow) — fought a rusher at arm's length up to version 37, where its own arms are the shorter,
  or walked backward from it at its own walking pace facing away, and lost: against Sauce's ten (each against every
  other both ways, four seeds, 72 games each) Henry won 3, Rudolf 7. Now, with the enemy at arm's length (within 110
  pixels), on its feet and free, no blow of its on its way and room behind (260 pixels), it takes two steps away and
  jumps out of the run with the key toward the enemy, which turns the dash round in the air (frame 214) so that it
  flies away facing the enemy, and shoots out of the dash when its data lets it (Henry's frame 214 takes attack into
  his jump attack, an arrow sent forward and down; that frame takes the key again, pressed fresh, for a second while he
  is still 25 pixels up: the two come down on an enemy close behind or following) — what a person does with Henry,
  and what Sauce's own Henry does (28 back dashes and 38 air arrows in a two-game match, the dashes started from 0 to
  100 pixels). Down again 180 pixels off, it shoots from its feet as before and kites again once the enemy is
  adjacent. Tried and left out: the distance that starts it at 60, 80 and 140 (110 best), three air arrows instead of
  two (the same), kiting out of the enemy's own moves too (worse: its recovery is the time to shoot it from the
  feet), a shot from the feet at range whatever the enemy could answer (the same). Against Sauce's AI: Henry 18 of 72
  games (version 37 3), Rudolf 15 (7); the ten original fighters 163 of 360 (version 37 150), the other eight playing
  frame for frame as before; INSANE!'s Henry 5 of 36 (3), Rudolf 8 (5). Over the five mods of the usual check against
  version 37 (2,240 games): 1,070 to 1,093, as even as that many games can tell — of their 40 fighters only Deapis of
  Convergence has such a shot (Neji of Naruto 2.4 kited before the 8-frame rule and did no better for it: 36 games won
  to the old Neji's 41 over 224). Four of the kite's numbers join those SPSA tunes (`smart.tune_ranges`, 81 now; a
  mod's `xoi/tune.txt` without them keeps the defaults): `kite_far` (the distance that starts it, 110), `kite_room`
  (the room behind, 260), `kite_height` (the second air shot's height, 25) and `kite_shots` (2); the rest are set by
  hand in `positioning.kite`
- XOI version 37: its numbers tuned against Sauce's AI. The project owner ran spsa.bat with `DOI_THU=classic` on
  Sauce's "lf2-AI VS and Stage Challenge" (the community's computer player for the ten original fighters): 50 rounds
  on 83 threads over those fighters, about 377,000 pairs of games, each pair the two nudged sets against that AI and
  the numbers moved toward the set that did better; the tuning's own check, about 77,000 games a set, 42.8% won
  against it (version 29's set 39.9%). The set is XOI's default now (`smart.xoi_tune`), all 77 numbers named (version
  29's named 31; the rest were INSANE!'s hand-set values): bolder in close and about being countered (counter_price
  0.57 to 0.22, guard_counter 0.35 to 0.20, danger_sure 0.65 to 0.80), a hit on a target long free to act trusted
  less for longer (sure_decay 0.052 to 0.097), spots within slow or guard-breaking blows a quarter as dangerous,
  knocking down worth little of itself (fall_bonus 12 to 1.5), MP held dearer, weapons worth more steps, waiting
  further out of quick blows but closer to a fallen enemy, fewer flips within reach, a later guard. Checked here
  against XOI with its old numbers (every pair of 8 fighters both ways, 4 games, two seeds): the ten original
  fighters 196 to 156, Convergence 243 to 200, KT-LF2 253 to 182, Hell 263 to 180, DBS 217 to 162, One Piece
  GrandWorld 230 to 217, Naruto: The Setting Dawn 2.6 221 to 227, Naruto 2.4 411 to 471 over four seeds; against
  Sauce's AI on the ten original fighters 150 of 360 games won, the old numbers 115; against INSANE! 109 to 67 on
  the ten (the old numbers 92 to 83). A mod's own numbers (`xoi/tune.txt`, spsa.bat's) stand over the default as
  before, so a mod tuned by its owner plays as it did. INSANE! is unchanged (version 36's play, its numbers set by
  hand); the "default" column of spsa.bat's results is the new set, and a further round continues from it.
- INSANE!/XOI version 36: reversals — the keys a mod gives a fighter that has been hit (hit_a, hit_d, hit_j in the
  injured, falling, guard-broken, dizzy, lying or frozen frames; the original's fighters have none) are learned as
  moves from the frame that takes them, with the keys the move's own frames take as its chains (a continuation from a
  frame reached turned round is read the way the fighter faces then), and used: hit, with a blow on its way, the
  reversal whose blow lands first, else one that takes the fighter out of the blow's way when it strikes back, the blow
  is heavy or MP stays for a strong move; with none coming, the reversal whose blow lands before the opponent can hit
  back, when it is worth its MP. The opponent's reversal out of the frame it is in counts among its answers; a falling
  frame that takes jump into such a move is not flipped out of with jump. Kizaru of One Piece GrandWorld (struck,
  defend puts him behind the enemy, attack kicks it away from there — the project owner's report: INSANE! fired the
  teleport by a guard pressed too late and stood where it put him), the substitution of every fighter of Naruto: The
  Setting Dawn 2.6, Hell's wake-up moves out of lying. Against version 35 on the eight One Piece fighters with such keys
  233 to 205; the usual five mods 1,120 to 1,089
- A mod's own screen: a mod whose program draws its matches on a picture other than LF2's 794x550 says so in its
  `openlf2.txt` (`screen = 1330x730`: Naruto: The Setting Dawn 2.6, whose stages are 1330 wide and 730 deep, their
  backgrounds 735 tall — OpenLF2 drew its top left corner, the fighters at the bottom edge). The match is drawn on
  that picture (`constants.view`, set when the game's files are open: the camera's width, the backgrounds, the
  stage's shutters, the order markers and labels, the scoreboard, PAUSE and DEMO in its middle, the mode line,
  recording and FPS lines at its bottom; the status panels stay at the top left), a looped background layer on a
  stage exactly as wide as the screen is drawn once (the original divides by zero there), the window opens with
  it (a window remembered smaller than it in both directions opens at it), and the web page's canvas takes its
  shape (the engine tells it: `OpenLF2Screen`). Menus keep the classic screen, letterboxed. The publishing scripts
  keep a mod's own `openlf2.txt` lines (they were dropped: only the lock's were written)
- A mod's pictures in its `sprite/ui/` folder (Naruto: The Setting Dawn 2.6 keeps LF2's there: WORDS, MENU_CLIP, the
  status frame, the scoreboard) come before an executable's, as `UI/` does (Sauce's), so a packed program played
  with an lf2.exe beside it shows the mod's own title and menus, not LF2's; a menu background it lacks shows its
  first (`sprite/menu/1.png`); a `bars` picture not laid out like LF2's (the status panels read its rows) is left to
  the executable's. The site's Game list is a picker: a search box (accents and case do not matter), the games by
  name in groups (the original, the relay's mods, Hero Fighter, a file of this computer) with their size and
  "saved" (in this browser: starts without a download) or "playing", arrows and Enter choose; the status line says
  what Start game will do with a choice made before any game runs. `OPENLF2_FRAME_DUMP=<prefix>:<frames>` saves
  the window's frames as BMP (SDL's offscreen driver: a look at the game where no display is)
- INSANE!/XOI v35: follows a knock-up into the air, rolls out of a run, grabs a dizzy opponent and steers its moves
  in depth — what the project owner saw Sauce's AI do and asked for, worked out in a form that holds for every mod.
  An opponent knocked into the air is foreseen along its flight (`falling_path`: the blow's impulse once its hit lag
  has passed, gravity, the falling frame by its speed, the landing and the lying after it) and only blows that touch
  a falling fighter count (fall 41 and more, whirlwinds), so a knock-up is followed into the air — Woody's D^A then
  D>J, the owner's example: the D-sequences a move's frames take are learned as chains of that move (where they lead
  elsewhere than the standing frame's), and the fighter's own D-moves are started out of a move's recovery when they
  land before the opponent could answer; a blow landing once the opponent may flip up (frame 182/188 on) is worth
  less by how often this one flips. Up to v34 a knocked-up opponent was taken for about to strike back and walked
  away from: knock-ups followed 0 of 26 times in Woody's games against Sauce's Davis, now about 4 in 10. The roll
  (defend out of a run, and out of the landing crouch, frame 215) is a way out of a blow that no step clears. A dizzy
  opponent is grabbed (`grab_kit`): walked into with the direction key held so that the walking frames' catch takes
  it, when the hold is worth more than the best blow at it (the hold's worth from the fighter's data: the punch's
  injury and what a punch costs the hold's 300-frame timer, the throw's injury), there is time and nothing else
  reaches us on the way; held, it is punched while the timer has room for a punch and the throw (a punch's real cost
  measured on the first) and thrown then, toward the nearer wall. In 60 games against Sauce's AI the opponent went
  dizzy 17 times: 11 grabs (v34 none), each hold about 55 HP. A direction key steers in depth: in a frame a key
  steers (its `dvz`) the fighter bends onto the opponent's line, and a ball, a thrown thing or a missile leaves with
  the depth the key gives it (base/game/objects), so a move whose object would miss straight and land steered is
  chosen and steered (the forecast knows the bend, `move_hits`' `steer`). The forecast also learned the attacker's
  speed in depth (a dash kick flown onto the line from off it), a running enemy's dash kick from the dash's first
  frame on (its depth steered toward us at worst), that an opponent which hardly attacks but punishes — lands a blow
  on us in a move of our own — is not passive (Sauce's AI was taken for passive after a while and its counters no
  longer expected), and a step as the game walks it (`positioning.walk_plan`). Against v34 over five mods (8 fighters
  each, every pair both ways, 4 games, two seeds): 1,197–1,005 (54.4%; Hell 264–181, KT-LF2 249–180, Naruto 231–210, Convergence 227–216, One Piece GrandWorld 226–218). Against Sauce's AI on the ten original fighters (360
  games): 117 won (v34 68, v33 27); as XOI 122 (v34 75). The bench's tuner (`tools/ai-bench/spsa.lua`) takes an
  `opponent` ("classic", or a fixed version of the AI): both nudged sets then play that opponent instead of each
  other, and the check plays the tuned numbers and the base against it in turn (`SPSA_CHECK`, `SPSA_CHECK_BASE`)
- The XOI kit in English (`xoi-kit-en.zip`, on the XOI page and in the release beside `xoi-kit.zip`), for players
  abroad: the same tools under English names — `play.bat`, `train.bat`, `measure.bat`, `spsa.bat`, `watch.bat`,
  `publish.bat` (with `publish.ps1`, `publish-README.txt`), `check.bat` — their settings (`ROUNDS`, `ROUND_MINUTES`,
  `FIGHTER1`, `BRAIN1`, `RENDERER`…), messages and README in English, their logic the Vietnamese files' line for line
  (`tools/ai-bench/windows/en`, `dist/make-xoi-kit.sh --en`); results in `results.txt`, the earlier notes as
  `<mod>-xoi-previous.zip`, the check's report `check.txt`. The site thanks Sauce for his open AI
- A mod published for its players with INSANE! and XOI built in: they unpack one folder and double-click the mod's
  name — no OpenLF2 to install, no XOI kit, no original LF2 (the project owner's wish: the kit and the installer are
  for whoever trains). OpenLF2 plays a `game.zip` beside its program as with `--pack` when started with neither
  `--pack` nor `--installer`. The XOI kit's `xuat-ban.bat` (its work in `xuat-ban.ps1`) makes that folder from the
  installed game — the program as `<mod>.exe`, its libraries, its scripts (the kit's when newer, the computer players
  trained with) and its licences — with the mod as `game.zip`, XOI's notes and numbers inside (`<mod>-xoi.zip` as it
  is, a mod's ZIP or folder with those of `xoi-<mod>\`), a `README.txt` for the players in Vietnamese and English
  from `xuat-ban-README.txt`; it starts the folder's program once without a window, zips the folder only when the
  game found `game.zip` by itself (and says so when the installed OpenLF2 is too old for it), and takes away what it
  made when anything fails. The XOI page has a section on it (English and Vietnamese)
- A seat for watching: whoever picks the Template (the game's blank fighter, `data/template.dat`, first in the
  character selection) is out of the match from its first frame — gone, not lying dead in the way — so that a
  person can watch computer players fight without a fighter of their own (the project owner's wish: two INSANE!
  or XOI players against each other, in a network room too). Known by its file or name (some mods put a fighter of
  their own at id 0). A match of the Template and one other fighter ends at once; with the Template on its own team,
  two or more others fight it out
- Network play in the browser: a switch in the Online panel, **Prefer direct links between the players' computers**,
  on unless turned off (remembered in the browser): the host's page keeps the beat whenever every player reaches it
  directly and no player's direct link is slower than his way through the relay by more than 150 ms, so players far
  from the relay (another country) play among themselves with the relay only setting the room up. Off, the earlier
  rule holds: direct only when it is no slower than the relay for everyone (10 ms) and quicker on the whole. The
  network report says which is set
- Network play in the browser: the corner of the game also shows how busy each computer is (`busy`: the longest
  the page stalled in the last 5 seconds; `host busy` / `player busy` for the other side, which tells it every
  2 seconds), and the Online panel has **Copy network report**: the network's last minute as text (ping, jitter,
  busy, the beat's lateness, each link's round trips and version, the frames' lateness per second, the page's
  stalls), for a bug report. Hero Fighter's bottom line shows `busy` and `other busy` too
- Hero Fighter: a computer too slow for its fight (a Battle with many soldiers) slows the room down much less. The
  games of a room run every frame together, so the slowest sets everyone's pace; now, when its game is more than
  100 ms behind and its own frames take longer than 33 ms (the game's timings of its last frame and last
  drawing), it draws every other frame until it catches up — the fight itself still runs every frame, the same on
  every computer. It is the game's own frame skip, which its author left switched off (both branches of the
  frame loop set `skipI` to 0); `dist/pages/hero-fighter.js` changes those bytes of the loop to "behind and slow:
  draw every other frame" in as many bytes. A computer that is only behind because it waits for a slower one
  draws every frame, as before. Two Chromium pages too slow for their Battles (four kingdoms, Crazy): 5.0 frames a
  second this way against 2.5–2.9 drawing every frame, the pages swapped as well; a page that never drew and one
  drawing every other frame stayed in step for 1,880 frames of a Battle (the same count of random numbers every
  20 frames, 87,319 at the end). `hfskip=0` in the page's address leaves the game as it was
- The game page: a note under the status when the browser draws without the graphics card (WebGL by SwiftShader,
  llvmpipe or Windows' Basic Render Driver, or no WebGL at all — hardware acceleration off, or a graphics card the
  browser does not use): both games run slowly and Hero Fighter's battles most, as Ruffle waits for every picture
  its game reads back; the note says how to turn hardware acceleration on (in English and Vietnamese). The
  renderer is also in Diagnostic output and in the network report
- Network play in the browser: the network in a corner of the game while in a room — the ping to whoever keeps the
  beat (the relay, or the host's page: on the host's page its slowest player's), which way the frames come (`direct`
  or `relay`), how unevenly the frames of the last 5 seconds came (`jitter`, ms between the earliest and the latest,
  beat for beat; orange from 100 ms) and, when it is more than half a second, how far behind the newest frame the
  game runs (`behind`); for Hero Fighter the ping and the way, at the bottom in the middle (its own panels take
  the corners). The relay is timed in every room now, also without direct connections
- Hero Fighter rooms: direct links between the players' pages (`dist/pages/hf-direct.js`). The game's socket is the
  page's own object: it talks to the relay as before (the relay stays the room's server and passes every frame on)
  and besides passes the game's frames straight to the other pages of the fight over WebRTC, the game taking each
  other game's frame once and in order from whichever way brings it first, and never one of another fight (the relay
  numbers the fights, `{"t":"fight"}`, and announces who is in the room, `{"t":"peers"}`). On one LAN a frame takes
  a millisecond or two instead of the way to the relay and back. A link that never opens or breaks only means the
  frames come the usual way. The page shows the links under the game (`Network: direct links: …`, and after a fight
  how many frames came directly); the room's journal has the links of each fight and those counts.
  `?hfdirect=0` plays through the relay only
- Network play in the browser: direct connections. The game pages of a room also connect to the host's page
  directly (WebRTC data channels, set up through the relay; public STUN servers for players on different
  networks) and time both ways; when every player reaches the host directly, none more than 10 ms later than
  through the relay, and the round trips add up to less, the host's page keeps the beat itself from START by the
  relay's rules (in a worker, so a hidden tab does not slow it): players on one LAN play with a few milliseconds
  between them instead of the way to the relay and back. Otherwise (a proxy, a network that allows no direct
  connection, an older page) the relay keeps the beat as before; the Online panel shows which, with the times.
  Rooms of up to 8 players as before. The relay passes the set-ups on (`{"t":"signal"}`), answers pings, and leaves
  the beat to the host's page when told (installer version 11); the game itself is unchanged
- INSANE!/XOI v30: no endless loops. A standoff with no blow between the two fighters for 300 frames free to act
  (`loop_calm`, ten seconds and more) is taken for a loop, and then: a move tried again and again since the last
  blow, all to no avail, is worth less with every try beyond three (`loop_free`, `loop_factor`, at least `loop_floor`
  of its worth; its tries count with those of its family — how it starts and from where, whatever it continues into —
  and one is forgotten every five seconds it is not tried, `loop_forget`), so something else gets its turn; no spot
  is left for the enemy's blows any more, so one of the two comes in; and a thrower that has kept the fighter dodging
  four times (`loop_dodges`) is jumped toward over its throws, when that jump clears them and lands outside its arms.
  Before that, play is as in v29. Itachi's fireballs met Sai's ink birds for good in Naruto: The Setting Dawn (a game
  played to its five-minute limit, 8,458 frames without a blow), and Gaara jumped Itachi's kunai on the spot for good.
  A heavy item in hand (a stone, a log) is thrown, landing or not, once the target comes within its quick reach and
  `heavy_room` (40) more: holding it the fighter can neither guard, jump nor strike, and Kakashi with a stone and Gaara
  with a log stood face to face at a wall for good. And a fighter too close to its target at a wall no longer steps
  back to the wall and turns round again every few frames (once walled, walled on that side for a second).
  Against v29 on the standard 8 pairs of Naruto 2.4 and One Piece GrandWorld (two seeds, 640 games): 299–308
  (Naruto 152–161, One Piece 147–147), as even as that many games can tell (±4%); over Itachi's 48 games against
  every fighter of Naruto 2.4, the frames spent in standoffs beyond ten seconds fell from 8,890 to 2,058 and no game
  ran out of time (one had). A first try that weighed the tries from the start of a match, without waiting for a
  standoff, lost 209–233 on the same pairs: loops are rare, and play changes only once one is sure
- INSANE!: 46 more numbers open to tuning by play, 77 in all — the 39 written into the code by hand until then
  (how a free target's guard is expected, what knocking down, breaking a guard, freezing or burning add to a blow,
  how far ahead blows on their way are answered and when the guard is raised, the margins of dodges, when an
  opponent counts as passive, how dangerous a spot within an enemy's blows is, the distance kept, when a run starts
  and stops, flips, charging, weapons, forms) keep their values, the same play frame for frame on Naruto 2.4, One
  Piece GrandWorld, OPLoS and KT; and the seven of the loops and heavy items above
- INSANE!/XOI: a mod's own numbers — `xoi/tune.txt` beside its data ("name = value", as `spsa.bat` writes them),
  laid over the AI's own in every match of that mod, the same on every machine of a network room; a mod without it
  plays with the AI's own; the match shows "mod tuned" beside the level. The bench's tuning keeps the numbers its
  own (`smart.tune_fixed`)
- XOI kit: `spsa.bat` writes each mod's tuned numbers to `xoi-<mod>\tune.txt` and packs `<mod>-xoi.zip`, the mod with
  `xoi/tune.txt` (and XOI's notes, if trained) inside, the one before kept as `<mod>-xoi-truoc.zip`; with one mod
  beside it, a run starts from that mod's numbers, and its check plays the tuned numbers against the numbers it
  started from (the bench's `spsa` check: `base`); `xoi-hoc.bat` keeps a mod's tuned numbers in the packages it makes
- INSANE!/XOI: keeps its distance from a fallen enemy, on shallow stages too — the room to step off the enemy's line
  is counted from that line (counted from the fighter, it shrank with every step, and on a stage 60 deep the side
  flipped every few steps: Rock Lee walked to and fro on a fallen Neji's line on Hot Springs until he got up), the
  frames to get there count crossing the line, and the step in depth the enemy can take once up is reckoned while it
  is still down (reckoned only once it was up, a fighter just off its line was inside its blows again as it rose;
  with no room for that depth, the fighter now backs out of reach); blows taken from enemies just up again on three
  shallow stages of Naruto 2.4: 2,485 damage instead of 3,511; against v27, 160–148 in Naruto 2.4 and 152–145 in
  One Piece GrandWorld; waiting out of the enemy's plain arms at any depth was tried and dropped (fewer such blows,
  but 136–168 against v27 in Naruto) (v28)
- INSANE! and XOI on a PC (a mod's own `.exe` is the original LF2 and stops at CRAZY!): `tools/ai-bench/windows/choi.bat`
  plays a mod on the installed Windows game — the mod's ZIP, its folder (zipped once) or its `.exe` dragged onto it,
  with a notes file packed into `<mod>-xoi.zip` — laying the kit's newer scripts over the installed game's; the
  XOI kit (`xoi-kit.zip`: the three `.bat` files, `scripts`, `tools/ai-bench`, built by `dist/make-xoi-kit.sh`) and
  its step-by-step guide in English and Vietnamese (`dist/pages/xoi.html`: files, setup, playing, training,
  measuring, sharing, troubleshooting) are published with the site; "Upload to latest release" can make the release
  first (`tag`) and attaches the kit beside the Windows installers
- `xoi-hoc.bat` and `dau-nhieu.bat` find the installed game and the mod's ZIP beside them by themselves and take a
  ZIP dragged onto them; dragging `xoi-<mod>` onto `xoi-hoc.bat` merges and packs that mod again (the trained ZIP's
  path is kept in `xoi-<mod>\ban-mod.txt`)
- `tools/ai-bench/windows/dau-nhieu.bat`: each fighter's win rate when played by the first brain and when played
  by the second, and the difference (the first alone mixed the fighter's strength into the AI's)
- `tools/ai-bench`: each computer player of a `duel` keeps its own context (they shared one, which skewed matches
  between versions that read the fighters' moves differently); versions before 20 are named so instead of `vnil`
- `tools/ai-bench`: `duel` with `audit = true` counts, per computer player, blows started, landed and
  interrupted (by a foe that was free, or one already in a move), hits taken from a just-risen opponent or at a
  wall, trades, what the fighter was doing when hit, and the moves set aside because a threat or counter met
  their path
- `tools/ai-bench`: two computer players against each other (`brains = {"smart", "smart@ai_alt"}`), `ai_template.lua`
  as the shape of a player of one's own, the `still` job (a fighter that cannot answer, a trap placed by hand)
- The relay keeps a journal of each Hero Fighter room (joins with build and address, fights started, pauses,
  leaves, timeouts, and every out-of-step check with the frames and keys around it), readable from the admin page
  (`GET /admin/api/hf-journal`), to find the cause of a desync reported by players
- `tools/ai-bench/`: a mod package that runs INSANE! against the original computer player in bulk (`duel`), lists
  what it learned (`moves`), checks determinism (`replaytest`) and weapon handling (`weapontest`), and more
- The site (`dist/pages/`): the start page with the mod library and network rooms, the INSANE! page
  (`insane.html`, with the AI's version and history read from the build), the Windows emulator page for mods
  OpenLF2 cannot run (`windows.html`, `dist/boxedwine/`), the Hero Fighter page; built and published by the
  WebAssembly workflow on every push to `main`
- The relay server for network rooms and the mod library (`tools/relay/`), with a one-command installer for a
  Linux server
- Sx2's interface pictures; game packs up to 256 MiB
- A published mod can keep its hidden fighters locked (the project owner's wish: many mods' hidden fighters are
  out of balance): `xuat-ban.bat` asks (or `KHOA_AN`), and on yes writes `openlf2.txt` beside the mod's data
  folder with `hidden_characters = locked` and `options = hidden`. A pack's `openlf2.txt` (key = value lines,
  `#` notes; `base/game/mod_settings.lua`) is read once from its files, so every computer playing it agrees:
  locked, the option to unlock is gone and does nothing and LF2.NET typed at the title marks nothing (the
  saved option stays as it was, for an installed OpenLF2 sharing the settings file); hidden, the title screen
  has no options entry (drawn or reached with the keys). Without the file nothing changes. CRAZY!, INSANE! and
  XOI, which come with the unlock as CRAZY! does in the original, can still be chosen in such a mod
  (`unlock.hard_levels`): the first locked KT-LF2 published stopped at Difficult, without its computer players
- Hero Fighter: the relay's owner can open the premium characters (Leo, Eason, Iczzy, Heater, Raye, Livermore) to
  chosen accounts on the relay's `/admin` page ("Quân limit trong Hero Fighter": every account, found by name or
  e-mail address, with a switch; `GET /admin/api/hf-accounts`, `POST /admin/api/hf-accounts/<id>?premium=1|0`
  with the admin key), for the project owner, who wants to play them at times while they stay locked for everyone
  else. From its next login such an account is a premium one for the game (its login answer carries the premium
  sum the game checks, `id % 13 + id % 61 + id % 107`) with those characters at level 16, also in network rooms;
  Yaga stays locked (the game lets nobody play him). Not by the account's name (one starting with "admin", say):
  any new e-mail address makes an account, so anyone could. The relay's installer is version 13
- A published mod is the mod's own folder as its author shares it (bg, bgm, data, sprite, recording..., its own
  .exe too) with OpenLF2 put in it, instead of OpenLF2 with the mod as `game.zip` (the project owner's wish).
  OpenLF2 plays the game folder its program lies in (`data/data.txt` beside it) when started with neither
  `--pack` nor `--installer`, and `--pack` takes a folder too (`PackFolder`: the folder holding `data/data.txt`
  nearest the top, paths matched as in a pack; its program is the `.exe` with LF2's pictures, lf2.exe first then
  the largest, so OpenLF2's own beside it is passed over); a `game.zip` beside the program, as published before,
  still plays. `xuat-ban.bat` copies the mod's folder, or the one in its ZIP file (names Windows cannot take, or
  leading outside the folder, left out), adds the program as `<mod> - INSANE XOI.exe` (beside the mod's own
  program: the original LF2, up to CRAZY!), its libraries, scripts and licences, XOI's notes and numbers in `xoi\`
  and `README - INSANE XOI.txt` beside the mod's own readme, keeps empty folders, and needs an installed OpenLF2
  from package 50 (it says so of an older one)
- Hero Fighter remote play ("chơi nhờ", `dist/pages/hf-remote.js`): a computer too slow for a crowded fight plays
  through a faster one, for the project owner, whose rooms lag in Battles with many soldiers however good the
  network: every computer of a room runs the whole fight and the slowest sets the pace. On the faster computer,
  **Let another computer play** shows a 6-digit code (and copies a link, `?game=hf&remote=<code>`); on the slow
  one, **Play through another computer** takes it. The faster computer runs the game as always and sends its
  picture (its canvas, at most about 960 pixels wide, 30 frames a second, H.264 first, from 2 Mbit/s: Chrome starts
  a call at a slow network's bitrate, which left the picture at 320x180) and its sound (Ruffle's Web Audio, also
  connected to a stream) over WebRTC; the slow one shows them and sends its keys (the arrows or any
  player's default keys), clicks and taps back, which play player 1, 2 or 3 of the faster computer (its choice,
  player 3 at first) on that player's default keys, and click where they are on its game. A room then sees one
  computer, the faster one. The pages find each other through the relay's two-player rooms (the relay does not
  change); the picture goes directly between them (STUN only: some networks cannot), shown as soon as it comes.
  The slow computer's choice is remembered: its page waits for a code next time instead of starting the game
  (Start game still plays it there)
- Hero Fighter: a switch for the direct links in the Online panel ("Direct links between the players' computers"),
  remembered, for comparing the two ways with a friend on another network (the project owner's wish): off, every frame
  goes through the relay (which passes every frame anyway) and the ping at the bottom of the game is the relay's; it
  counts at once, in a fight too (`HfDirect.refresh()`: the links close, or open again). A page switched off answers
  another page's offer with `{off: true}` and one switched on again asks the page that offers to do so
  (`{again: true}`), the pages' own signals, which the relay passes on as any (it does not change)
- Hero Fighter without its ads, with a chat that folds, and with a minimap that never makes the page wait for the
  graphics card (`TIDY`, `tidyGame` in `dist/pages/hero-fighter.js`; `hftidy=0` in the page's address leaves them
  out): byte patches of the game's ActionScript, each a method's header and code found once in the movie (another
  version keeps that group as it is), none of which changes a fight, so that they come after the room's build is
  reckoned, as the drawing ones do. The banners (title screen, main menu, the one sliding in during a fight), the
  premium ad and the 300x250 "click away" ad are gone. The chat's speech bubble, and its arrow with nothing typed,
  fold the chat to the bubble alone and open it again (it covered the character menu's first row, whose clicks it
  took: the project owner's wish). World.Run drew the minimap's camera frame every 10 frames as a vector Shape into
  the minimap's BitmapData, which Ruffle draws on the GPU; the minimap's next operation on the CPU then waited for
  the GPU to finish everything it had been given and copied the pixels back, a stall of the whole page about 3 times
  a second in a fight: four fillRects draw the same frame on the CPU now
- `windows/xem.bat`, to watch two computer players fight in the game's window and record a clip (the project owner's
  wish): fighters named as the game shows them (`QUAN1=Crimson`; capitals or not, the first letters are enough, or
  an id), brains (`xoi`, `smart`, `classic`), games, background by name or number, a limit after which a game is a
  draw (9000 ticks), the seed (the same seed plays the same games again); with a fighter left out it lists the
  mod's fighters and backgrounds into `danh-sach.txt`. The bench's jobs take names: `show` and `duel` (`ids`,
  `pairs`) resolve a fighter by id, by the name of its `.dat` file or its `name:` line, or by the start of one of
  them (`tools/ai-bench/names.lua`), `show` takes `background` and `limit` too, and names a fighter or background
  that matches nothing in the window, with the mod's list; `{command = "list"}` prints the fighters and backgrounds;
  F4 in a `show` ends the game under way (the F-keys count as held when the next begins) and closes the window
  after the last; `dau-nhieu.bat` takes names in `IDS`
- Hero Fighter: how fast it runs, in Diagnostic output: every 30 s in which Ruffle's frames took 25 ms or more on
  average, a line with the frames a second, the milliseconds a frame, the part of it spent waiting for the
  graphics card (WebGL's getBufferSubData, readPixels, clientWaitSync, finish) and the slowest frame (`hfspeed=0`
  in the page's address leaves it out). Measured in a crowded Battle (4 Kingdoms, Crazy, ten commanders) drawn by
  the CPU: 8.5 frames a second, 14-15 without drawing the fight, of which 60% went to reading pictures back
  (about two a second, the minimap: slow only when the CPU draws), 26% to the game's ActionScript and 7% to the
  rest of Ruffle; with a graphics card, the game's ActionScript decides, which only a faster computer shortens
- Mods' AI scripts: the AngelScript of Sauce's "lf2-AI VS and Stage Challenge" (a community AI for every original
  fighter, the minions, bosses and five fighters of its own, 28 scripts for the AI script engine's `ai.dll`; the
  project owner's wish: to pit it against INSANE!) compiles and runs — `#include "file"` (beside the including
  file, each once, as the script builder does), classes of fields with their initial values, arrays and instances
  copied where AngelScript copies them (a declaration, an assignment, an argument by value, an array's insert or a
  global's return; a handle `@` shares), `sort` with an anonymous comparison (an insertion sort: equal elements keep
  their order), `sortAsc`/`sortDesc`, a script function overloading one of the API's (Sauce's `print` of five
  arrays), `game.objects[i].vrest`, and `array<array<int>>` no longer moves the places of the functions after it
  (the `>>` was split into a token of its own); a script's size, which decides whether INSANE! leaves the fighter
  to it, counts what it includes. The AI scripts of Dragon Ball Super Edition, KT-LF2 and One Piece newest compile
  to exactly the same Lua as before. A mod whose program has none of LF2's pictures, moved to the pack's `UI/`
  folder (the community's reworked lf2.exe, Sauce's among them), plays, its pictures read from there (OpenLF2
  built from this package on; with an older one, an lf2.exe of LF2 2.0a beside it does). `dau-nhieu.bat` and
  `xem.bat` pit INSANE!/XOI against it with `NAO2=classic` and `MUC=-1` (the kit's README, item 9). Sauce's AI is
  far stronger than CRAZY!: on the ten original fighters, each against every other both ways, INSANE! v33 won 27 of
  360 games against it (only its Deep holds its own)
- SPSA's `opponent = "classic"` (`DOI_THU=classic`) now means the original player only where the pack has AI
  scripts of its own (Sauce's AI); in a pack without them the two nudged sets play each other as without an opponent,
  since the CRAZY! player is too weak to tune against — so Sauce's pack and the mods can go into one run, each tuned
  against the strongest player it has, for one set of numbers (`spsa.lua` says so in the chain's log; `spsa.bat`'s
  per-mod check lines say which mods played themselves). The owner's November 2026 run, Sauce's pack alone, found
  numbers that beat Sauce's AI more (343 of 720 games on the ten originals, XOI's own 308) but lost a little on the
  mods (2,128 to 2,249 of 4,480 against XOI's own): one set over all of them is the way to both
- `windows/spsa.bat` (and the English `en/spsa.bat`) call a settings file beside them, `spsa-cai-dat.bat`
  (`spsa-settings.bat`), after their own defaults: a user's settings (VONG, PHUT_VONG, DOI_THU=classic…) kept there
  survive a new kit's `spsa.bat` copied over the old one — the November 2026 run lost its DOI_THU=classic for the
  last five rounds that way. The kit guide and READMEs say so
- XOI v42: momentum, left to the tuning. The HP the fighter dealt its target lately less the HP it took (each fading
  by half every 60 frames, over 60 HP) can make it bolder ahead — `momentum_aggression` on the boldness,
  `momentum_threshold_up` and `momentum_counter_up` off the score a move needs and the price of the target's counter —
  or warier behind (`momentum_threshold_down`, `momentum_counter_down`, and `momentum_keep_down` on the danger kept away
  from): six numbers that SPSA tunes with the others (88 now), all 0 by default, so the fighter plays frame for frame
  as v41 (Sauce's pack, the ten originals both ways, and KT-LF2: the same results game for game; replays the same under
  LuaJIT and Lua 5.2). Tried by hand first, nothing beat the fighter without it, some fighters' gains lost by others':
  each mod's own tuning can find what it wants, either way. A tuning already under way keeps the scripts it started
  with (`spsa.bat` copies them once): the six join a new run, or the rounds after `spsa\scripts` is deleted
- `hoc-sau.bat` takes `DOI_THU=xoi` (`brain.bat`: `OPPONENT=xoi`; `record.lua`'s `opponent = "xoi"`): XOI records, and
  is checked, against itself in a pack with AI scripts of its own too — those of most mods are far weaker than XOI
  (Dragon Ball Super's loses most of its games to it), and a brain learned against them only learns to beat them; left
  empty, Sauce's pack keeps Sauce's AI. Any other value stops with a message. The run's line in `ket-qua.txt` names it.
  The owner's first full run of `hoc-sau.bat` on Sauce's pack (10 rounds of 20 minutes on 80 threads, 29 million
  moves): XOI with the brain won 57.4% of its games against Sauce's AI, without it 45.8%. And a `hoc-sau` folder
  belongs to one set of mods (`hoc-sau\ban-mod.txt`, `brain\mods.txt`: the mods' names, a `-xoi` zip the same mod as
  its original): run with other mods beside the .bat file, it stops and says to rename the folder, where it went on
  before — mod 1's data, of another mod, trained into the new mod 1's brain and the rounds done taken for its own. A
  folder of an earlier kit is checked against its `thoi-gian.txt` (`timing.txt`)
- spsa.bat's pause timer: `GIO_CHAY` (`RUN_HOURS` in the English kit), the hours to run — `8`, or `7,5` / `7.5` (to a
  tenth of an hour) — counted by the clock from the start, past midnight too. When the time is up, the processes under
  way are stopped, keeping what they played (a report every ten game pairs), the time is written to `thoi-gian.txt`
  (`timing.txt`), and spsa.bat ends; run again, it goes on from there, the round under way included. Left empty, it
  runs to the end as before
- `hoc-sau.bat` (`brain.bat`): how far the brain looks (package 81) — `NHIN_XA` (`LOOK_AHEAD`), the seconds after a
  move whose outcome it predicts: 1,5 (the default, as before), 3 or 5; or `tu` (`auto`): one recording at 45, 90 and
  150 frames (the bench's `record` job's `windows`: the REC line holds the first, an `RW` line after it the others),
  three brains trained from the same moves at once (`train`'s `target`), and a check in groups of four processes, the
  same mod and seed — XOI with each brain and XOI without one —, each mod keeping the brain that won the greatest
  share (`kiem-tra\chon-<p>.txt`, `check\choice-<p>.txt`; the results show all three). The check's processes are
  rounded up to whole groups, one group a mod at least. A folder records with one setting (`nhin-xa.txt`,
  `look-ahead.txt`; a folder without it is 45): changed half way, the run stops and asks for the folder to be renamed.
  Measured on mode Convergence (one exploring round, 211,600 moves, the same 2,000 games): 4.1, 6.1 and 5.1 games in
  100 more than XOI without a brain at 1.5, 3 and 5 seconds, within chance of each other — the choice is left to the
  check of each mod, worth it on many threads. Tried under Wine: the default (as package 80), auto (one round, then a
  second added), a fixed 3, two mods at once, the setting changed on a folder, the English kit
- XOI's brain of the second kind (package 82, INSANE! version 46): the project owner's runs on mode Convergence
  (99 threads) had the brain's predictions at 0.46 from 2 to 10 million moves, and looking 3 or 5 seconds ahead did
  worse (0.41, 0.37) — what the brain saw was the limit. The bench's `record` job now writes 88 numbers a move: the 58,
  then `smart_ai.lua`'s `brain_kit.extra_names` — 28 numbers the rules work out themselves (from `attack_score`, for
  the move: how sure the blow is, the chance of a guard, a guard already up, its worth, whether the target can strike
  back before the fighter is free, that blow's damage, the frames left open, what novelty, repeats, loops and the
  notes did to the score; from `best_attack`, for the situation: the target's counter time and quickest blow, the
  boldness, the answer chance, the time without a blow, the target's lock, stagger and blink, its flip risk, the
  earliest blow on the fighter, the target's guard rate, the room to the stage's edges in depth and to its right end,
  things flying about, and whether these are this frame's) and the two fighters' ids. `train` makes a brain of the
  second kind from such records (`XOI_BRAIN inputs N hidden H extra 28`, `XOI_BRAIN ids ...`): the 86 plain numbers
  standardized, each fighter of the mod an input for the fighter and one for the target (two weights a hidden unit
  to add; the one that is counts 1 over its spread, as standardizing would make it), about 750 bytes a record
  (`max_records` 4,000,000 for them). Records of 58 numbers make a brain of the first kind as before, bit for bit;
  such a brain plays as before, game for game. Measured on 603,502 moves of XOI against itself with the owner's
  numbers (2 threads, 90 minutes, exploring): test correlation 0.436 with the 58 numbers, 0.453 with the 28 more,
  0.505 with the fighters alone, 0.518 with all of it, 0.538 with 96 hidden units; over the same 2,000 games against
  XOI without a brain, 5.7, 9.8 and 11.5 games in 100 more (± 2.3) for the first kind, the second, and the second
  with 96 — so `AN` (`HIDDEN`) is 96 from this package. `hoc-sau.bat` (`brain.bat`): the check plays the brain there
  was before the run too (`xoi-<mod>\brain.txt`, or the zip's own; copied at the run's start to
  `hoc-sau\nao-dau-<p>.txt`, `brain\start-brain-<p>.txt`) — one more process a group, the same seeds — and keeps it
  when the best new brain does not win a greater share (`chon-<p>.txt` `cu`, `choice-<p>.txt` `old`: nothing is
  packed, nothing changes); the results show it beside the new one. A brain folder of an earlier package (58-number
  data: a `luot-1`/`round-1` folder without `ban-ghi.txt`/`records.txt`) stops the run with a message to rename it.
  Tried under Wine: the brain there was kept, a new one chosen over a bad one and packed (the English kit), auto with
  five processes a group, no brain before, two mods with one brain before, the old folder stopped (both kits)
- `spsa.bat`: then the brain (package 80) — `TIEP_HOC_SAU=1` (`THEN_BRAIN=1` in the English kit): once the tuning is
  done (all rounds, the check, the numbers packed), `spsa.bat` runs `hoc-sau.bat` (`brain.bat`) beside it by itself,
  so that XOI's brain learns on top of the numbers just tuned: the same mods (a mod dragged on or named by PACK alone,
  else hoc-sau.bat's own choice of the mods beside it) with hoc-sau.bat's own settings — `endlocal` drops every
  variable of spsa.bat before it is called. The numbers packed carry a mark (`da-goi.txt`, `packed.txt`: the date and
  time of the packing), copied into the brain folder (`tu-spsa.txt`, `from-spsa.txt`): a brain folder with another
  mark or none (an earlier run, other numbers) is renamed `hoc-sau-truoc` (`brain-previous`; then `-2`, `-3`…) and the
  brain starts from scratch; with the same mark (a brain run left half way, or done) it goes on where it was. Tried
  under Wine: a run, the same run again (the brain run going on, nothing renamed), the run extended by a round (the
  old brain folder set aside, a new brain), the English kit, a mod dragged onto spsa.bat
- `hoc-sau.bat` (`brain.bat`): XOI tries other moves while it records (package 79) — `THU_DON` (`EXPLORE`), 4 by
  default, 0 off; the bench's `record` job's `explore`. Each move XOI finds worth starting gets a shift of its score
  drawn for the frame and the move (Gumbel noise of that scale, less its mean), so that moves scoring close to the
  best one are sometimes started instead and moves far below it almost never: the brain then learns what the moves XOI
  would not have chosen bring too, not only those it picks every time — the records of a player that always takes its
  best move hold nothing of the others. The opponent never explores, nor does anyone in the check. Mode Convergence,
  XOI against itself, one round of 25 minutes on 2 threads each way, the brains checked over the same 2,000 games: the
  brain learned exploring won 6.5 games in 100 more than XOI without a brain (± 2.3, 35 HP a game), the brain learned
  without 2.9 (± 2.2): 3.6 (± 2.2) between them. Against Sauce's AI on Sauce's pack (one round of 20 minutes on 1
  thread each way, the brains checked over the same 1,400 games) it made no difference: 8.5 games in 100 more than XOI
  without a brain exploring, 8.0 without (± 3) — an opponent that answers otherwise than XOI expects already shows the
  brain enough. Weighing the brain more (`brain_weight` 0.75 or 1 instead of 0.5) made no difference that 800 games
  can tell (−1.1 and +0.2 games in 100, ± 3.5). In a game nothing changes: `smart.explore` is set by the recording
  alone (the same 300 games with the hook and without, with a brain and without). A second round, recorded exploring
  with the first round's brain (528,000 moves in all), and a network of 96 hidden units on the same records did no
  better: 5.9 and 6.3 games in 100 more than XOI without a brain (± 2.3), against 6.5 — in self-play, at this size,
  the brain stops about there. Looking further ahead did no better either (one exploring round, 211,600 moves, four
  brains on the same moves, the same 2,000 games): the window of 45 frames +4.1 games in 100, 90 frames +6.1, 150
  frames +5.1, 150 frames with the second 45 at half and the rest at a quarter +3.5 (± 2.3; 90 against 45 +1.9 ± 2.1)
  — the outcome's spread grows (46, 63, 78 HP) and the network's test correlation falls (0.40, 0.35, 0.33): the later
  frames hold more of other moves than of the one judged. The window stays 45
- The guide pages (xoi.html, insane.html) keep a bar on top while scrolling: back to the game (Play), INSANE!, XOI
  (package 78). The balance runners: `VONG` / `ROUNDS` left empty splits the run for you (rounds of 10 minutes to an
  hour: two hours make 10, twenty make 20; 10 rounds with a total of games); `NAO` / `BRAIN` left empty is XOI, which
  needs no file of the XOI kit (a mod without XOI's numbers or brain is played with its default numbers)
- Fighter balance, for the people who make mods (package 77): `can-bang.bat` in the XOI kit, `balance.bat` in its
  English edition and on its own as `balance-kit.zip` (xoi.html#balance), on the bench's new `balance` job. One
  computer player (XOI by default; INSANE! or the original player with the mod's own AI scripts) plays both sides of
  every pair of fighters, each pair on both sides from the same point of the random sequence, on every CPU thread;
  the report — one HTML page, English or Vietnamese at a click, and a text summary — ranks the fighters by win rate
  with a 95% margin, draws the matchup chart, and gives each fighter's moves: how often each is used, lands, is
  guarded, the HP it takes off (the balls, traps, clones and thrown things it makes included) and how often its user
  is hit in it, marking those worth a look. The numbers, not a verdict. The runner's settings: `VONG` (`ROUNDS`) and
  `TONG_VAN` (`TOTAL_GAMES`) or `TONG_GIO` (`TOTAL_HOURS`); the report is updated after every round, a round cut
  short (the window closed, `GIO_CHAY`) goes on where it was, a total raised later adds rounds, and each round says
  the games played an hour. Each blow is credited by the game's own count of damage (`battle.on_damage`, which only
  this job sets: play is unchanged — 16 replay tests and duels over three mods the same, game for game). On mode
  Convergence, 40 minutes on two threads: 12,284 games, margins of 2 to 3%, 99.8% of the HP dealt credited to a move
- XOI v45: standoffs that someone has to end, the weapon in hand, and the same on every computer of a room (the
  project owner's clip from Sauce's pack: XOI's Nya and XOI's Felix face to face, Felix jabbing into her guard,
  then both standing for good). In a standoff long enough to be a loop the target's quickest answer rules a slower
  blow out no more (her punch lands in 4 frames, his in 3: she had nothing she might start), and its chance fades
  to nothing at twice `loop_calm`; past that the score a move needs comes down with every frame until the best move
  that lands is started, in frames of the fighter's own (one in eight by its slot: two of XOI's else start in the
  same frame every time, and where their punches carry them through each other both miss, every time — Stancher and
  Crimson in mode Convergence); a standoff is timed by the clock (`memory.quiet`), not by the frames a fighter was
  free to decide in; steps in depth that move nothing go round the obstacle along x. The weapon in hand strikes
  again: from v21 to v44 the learning left it out altogether — no swing and no throw was learned to do anything, in
  any game, and a fighter that had picked a stick up was left with its D-moves alone (two of them, short of MP,
  stood face to face for good: Deep and John in KT-LF2). What is learned of a frame during play (a fighter on
  fire) no longer depends on the matches played before: two computers of a network room that had not played the same
  matches could decide differently, which ends the room's game with "Network HP synchronization mismatch". Game by
  game from the same points of the random sequence — Nya against Felix, 40 games of XOI against itself: 17 stood to
  the bench's three minutes with the owner's numbers for the pack and 6 with the default ones, none now; all 210
  pairs of the pack's fighters twice: 17 and 16 of 420 at three minutes, 2 and 4 now, fights with blows to the end;
  six other mods, 672 games: 13 at three minutes and 5 of them standing, 6 now and none standing. Against Sauce's AI
  over the same games: Nya 418 of 1,200 with v44 and 436 now (with the owner's numbers and brain 435 and 470), XOI's
  fighters against Sauce's Nya 801 of 1,120 and 823, all 210 pairs 212 of 420 and 210. Five
  other mods against v44: 1,139 to 1,087 of 2,240 games, 14 drawn (56 with v43 against v42); six mods game by game
  against v44, 672 games: 342 won and 319 lost where v44 itself wins 330 and loses 325. A game played alone and the
  same game after others: the same, 112 of 112
- XOI v44: what the draws of a random move leave, known for what it is (the project owner's follow-up on Nya's
  cards in Sauce's pack). Her spade leaves her changed, and D+J+A then changes her back with a burst: learned as the
  move of a fighter that has changed (`analysis.back_move`) — v43 drew the spade and never let it off (0 bursts in
  1,200 games; 143 now, 67 HP each). Her crystal is learned as a shield by putting two balls far from the fighter
  in the learning's copy, both broken at once (`smart.shield_kit`): while a shield of a fighter's side stands, plain balls land nowhere on it —
  those flying are no threat, the enemy's ball moves no danger, and a fighter facing an enemy's shield throws none. The
  hidden copy of Nya that the crystal holds (a character without a body, HP 500) is no target any more, and with
  nothing else left to fight its holder is struck until it breaks: Nya beaten and her crystal standing, the round went
  on for good (7 of 1,120 games ran to the bench's three minutes so; none now). The heart's heal was collected already
  (110 HP a game with a heart); weighing a draw by what its kinds are worth was no better than v43's plain rule (411
  wins to 415 over the same games) and is left out. A brain's expectation (45 frames ahead) is no longer weighed into
  what comes later (a draw, a late blow): 435 wins to 423 with the project owner's brain. Game by game over the same
  1,200 games, XOI's Nya against Sauce's AI: 406 with v43, 418 now (with the owner's numbers and brain 409 and
  435); XOI's fighters against Sauce's Nya 798 of 1,120 and 801; seven other mods play as with v43, game for
  game (824 games of XOI against itself). The bench's `moves` job prints `shield`, a `back:` line and the shields
  learned
- spsa.bat and hoc-sau.bat (brain.bat): going on from a finished run. Run again with `VONG` (`ROUNDS`) raised after
  the run has finished, the added rounds start from the last round's numbers (the brain so far), the steps go on
  shrinking, and they use the kit's present scripts — the new AI after an update; a run under way keeps the scripts
  it began with — with a new check and new packages at the end. Before, the copy of the scripts made when the run
  began stayed for good (`spsa\scripts`), so a run taken up after an update tuned the old AI, and spsa.bat neither
  checked nor packed again
- XOI v43: long-term value — what a move brings later, or leaves standing, and not only what its blows do at once
  (the project owner's look at Nya in Sauce's pack). A move that shows nothing on the learning's untouchable dummy is
  tried again on one it can touch, at four distances and six points of the random sequence: Nya's swap of places
  (D>J) is learned as a teleport reaching 450 pixels, her coin (D^J) and cards (D+J+A) as moves of random draws (the
  share that strikes, 0.33 and 0.17; which frames only the striking draws go through; whether the others leave things
  standing). A late blow about the fighter that knocks down (the coin bursts by her 40 frames on, she is free at 19)
  is weighed as the space it holds when it does not land on the enemy's way (`zone_sure`); only a mine within 150
  pixels (`mine_reach`) that knocks down — Kakashi's Uj and Shino's insects in Naruto: The Setting Dawn lost games
  weighed so. With a swap at hand the coin's burst is brought onto the enemy (the swap once the bursting coin is out
  and the enemy within reach); the swap is a way out of a thing flying at her with its thrower within reach (who is
  put in its way: Dennis's own ball struck him in a test), and out of reach only its untouchable frames. Her cards,
  never used, are drawn with the target beyond 250 pixels, twice a match at most, as Sauce's AI does. The threat
  forecast follows a thing's `next: 999` to its frame 0, as the game does (Kaktena's trap, quiet until then, was not
  foreseen). XOI's Nya against Sauce's AI: 293 of 1,200 games with v42, 355 now (Stancher of mode Convergence, whose Dj is such a burst, 109 of 256 against v42,
  75 before); the five mods against v42 1,096 to 1,088 of 2,240.
  The bench's `moves` job prints `share`, `lasting`, `branch` and a swap's `reach`

- A trial of reinforcement learning (package 85, the kit's `hoc-tang-cuong.bat`, the bench's `rl` job): for one
  fighter, a small network (two layers of 64) learns when to set XOI's keys aside. Every frame XOI decides as always;
  where a key can change anything the network sees the situation and the keys XOI chose, and either lets them through
  or plays one of 22 moves of its own (A, J or D; jumps; walks; runs; the seven D-moves; a short wait), at first 1 frame
  in 100. The fighter plays XOI without a brain on every fighter of the mod, rewarded by HP dealt minus HP taken and
  the game's outcome; PPO, each process (one per CPU thread) learning from its own games and the rounds averaging the
  processes' changes, as SPSA's chains are; every 25 rounds each game is played twice from the same start, by the
  network and by XOI alone. In the lab (2 processes, 2,400 games) the network learned to keep out of XOI's way and
  played as XOI (-0.5 +- 1.7 points per 100 games); the trial is whether a PC's hundred threads find better. The game
  does not use these networks yet. Several fighters at once (package 86): `NHAN_VAT` with their names or ids apart by
  spaces or commas (`2 19 55`), each fighter in a window of its own, the CPU threads shared out evenly - as the
  project owner tried first.
- Learned brains in the game (package 88, INSANE! version 50): a mod may give a fighter a network of reinforcement
  learning, `xoi/rl-<id>.txt` (a `bo-nao-<round>.txt` of `hoc-tang-cuong.bat`), and XOI playing that fighter plays it
  (`smart.rl_kit`): where a key can change something the network sees the situation and XOI's keys, and lets them
  through or plays one of its 22 moves instead - its likeliest action, as the trial's "greedy" check plays. The
  project owner's first run (300,000 games a fighter on 30 threads a fighter, against XOI without a brain), checked
  in the lab against XOI alone, each game twice from the same start, version 49 and the owner's brain on both sides:
  Keny 200-0 where XOI alone went 95-102 (his network calls up his unseen heavy weapon - D, A, then A to pick it up -
  whose A is a guard-breaking punch ending in a grab, and walks in; as he learned it, against XOI v48 without brains:
  200-0 against 46-154); Khaoslong 64.3% where XOI alone won 56.0%, +8.3 +- 3.4 points per 100 games over 1,000
  games (+10.1 +- 3.6 as he learned it), mostly by waiting where XOI would act; Ryozaki -6.0 +- 5.8 (left out). The
  game's layer plays exactly the games of the learning job's own check (60 Khaoslong and 30 Keny games the same, one
  by one); its tanh is made of + - * / alone, so that every machine of a room plays the same keys, and replays stay in
  step. Without such files XOI plays as version 49 (the same games). The kit's new `dua-bo-nao-vao-mod.bat` puts each
  fighter's network into the mod's `<name>-xoi.zip` - only those whose check beats XOI alone - and `hoc-tang-cuong.bat`
  now keeps the network of the best check so far (`bo-nao-tot-nhat.txt`, `tot-nhat.txt`; the bench's `rl` step `sum`
  prints `RLB` lines for it) and checks on 12 games a process instead of 6.
- Reinforcement learning on many machines (package 90, relay installer version 14): the relay shares out a job of
  fighters among the machines that ask and keeps the small files they send back; it learns nothing. Its page `/hoc`
  (ADMIN_KEY) sets the mod (one of its packs, which each machine downloads once and checks by SHA-256, or each
  machine's own copy), the settings (`VONG`, `TRAN`, `KIEM_TRA_MOI`, `TRAN_KIEM_TRA`, `TRAN_XAC_NHAN`, and `MOI_NV`,
  the processes a fighter gets) and the fighters, shows each one's state (waiting; learning on which machine, with
  its last check; done, with the round chosen and its score on new games; failed, with the end of its account),
  hands one out again or takes it off, and gives out `may-con-cai-dat.bat` with the relay's address and the
  machines' own key (`X-Hoc-Key`; a new one shuts the old one out). The kit's new `may-con.bat` splits a machine's
  threads into slots, each learning one fighter at a time with `hoc-tang-cuong.bat` (the job's settings, no pause,
  each check reported) and sending back `tom-tat.txt`, `xac-nhan.txt`, `tot-nhat.txt` and the networks chosen; a
  slot started again gets its fighter back and goes on from the rounds done. `dua-bo-nao-vao-mod.bat` fetches the
  machines' results first when `may-con-cai-dat.bat` is beside it (a fighter learned on the machine itself keeps its
  own). The relay's job is `HOC_DIR` (default `<PACKS_DIR>/hoc`); its requests answer in `KEY=value` lines that a
  `.bat` file reads with `for /f` (tools/relay/hoc.js, tests in test/hoc.test.js).
- LF2 Online as an app (package 95): the site can be installed from the browser ("Install the app" on the page, the
  browser's own Install, or Add to Home Screen on an iPhone or iPad) and then opens from its own icon, in its own
  window, with no network. A service worker (`dist/pages/sw.js`) keeps the site's "core" files - the pages, the
  game's program (`openlf2.js`, `.wasm`, `.data`), the small scripts and the icons, 12.4 MB - when a version
  installs, all of them or none, each checked against the SHA-256 that `dist/pages/make-pwa.py` writes into it when
  the "pages" job puts the site together, so a page and the program it runs always come from one version; Hero
  Fighter's Ruffle and the licences are kept the first time they are used; the relay, the XOI kits and the Windows
  emulator come from the network as before (the LF2 installer and the mods were already kept by the page). Files are
  kept by their SHA-256, so an update downloads only what changed. A new version reloads a page nobody has touched
  yet, and waits for "Update now" while a game is running (`window.OpenLF2Busy`, `dist/pages/pwa.js`). The manifest
  (`dist/pages/manifest.webmanifest`) takes 192 and 512 px icons and a full-bleed one that `tools/icons/make_icons.py`
  renders from the project's SVG.
- A new job in one click on the relay's page `/hoc` (package 94, relay installer version 16): "Bat dau viec moi"
  (`POST /hoc/api/viec-moi`) takes every fighter off with its results, keeping the machines' key, the mod and the
  settings. The page shows the size of the results kept (a fighter's are under 0.3 MB: its account, its confirmation
  and one or two networks of about 125 KB) and, when fighters are added, which ones the job had already and so are not
  added again.
- Gemini plays along (package 96, relay installer version 17): Google's Gemini can command the computer players of a
  match in the web build. The game tells the page what the match looks like about once a second (each fighter's slot,
  team, HP, MP, place and state, and what was learned of its moves before the match: a cheap ranged shot, the least MP
  of a far-reaching move and of a special; `smart.page_kit.report` in `scripts/base/game/smart_ai.lua`, through
  `engine.page_post`); the page's panel **Gemini chơi cùng** (`dist/pages/gemini.js`, above the game) sends it every
  few seconds (4 by default) with an instruction to the relay, which asks Gemini with its owner's API key, and makes
  orders of the answer for the fighters it commands: whom to go for, a mode (attack, balanced, defend, kite, retreat:
  the bar a move's score must clear, the distance kept, how much of a free enemy's reach is left alone, each times
  XOI's own) and how much MP to keep. The game reads them a few times a second (`engine.page_plan`; the EM_JS bridge
  in `src/adapters/luajit/runtime.cpp`) and XOI plays every frame by them, without its learned network for a fighter
  under orders (the network would undo them); orders not renewed lapse, a new match drops them, and they never apply
  in a network game or a replay, where every computer must play alike (the game sends no report there either; a
  recording of a match Gemini commanded replays without its orders, so it plays out otherwise). The
  panel chooses whom Gemini commands (every XOI computer, the players' allies or their opponents, or one team: Gemini's
  team against plain XOI's shows what it adds), shows what Gemini says of its plan and the orders in force, and keeps a
  tally of the matches won and lost by the side it commanded. The relay's page `/gemini` (`ADMIN_KEY`;
  `tools/relay/gemini.js`) keeps the API key, write-only, in a file only the relay reads (`<PACKS_DIR>/gemini`, mode
  0600), the model (default `gemini-3.5-flash-lite`; it lists the ones the key may use), the thinking level (default
  `minimal`), the limits (15 calls a minute, 1000 a day by default; one call at a time and 1.5 s between two from one
  address) and the players' access code, with a test call. With no order, a fighter plays exactly as before: the
  bench's duels are the same frame for frame; with fixed orders, eight duels against INSANE! went 5-3 for XOI as it
  is, 6-2 attacking, 6-2 defending, 2-6 kiting (INSANE! version 51).
- Reinforcement learning stops early (package 97, relay installer version 18): a fighter whose checks have not got
  better for `DUNG_SOM` rounds (400) - the "greedy" score averaged over two checks in a row, beating the best such
  average by 0.5 point in 100 games; three checks at least, two after the best, never on the last round - stops
  learning and goes to the confirmation as after its last round (`hoc-tang-cuong.bat`: a DUNG SOM line and a closing
  KET THUC line in `tom-tat.txt`, `dung-som.txt` so that a run again only confirms; `DUNG_SOM=0`, or deleting
  `dung-som.txt`, learns on), while one still getting better learns on to `VONG`, then the most rounds a fighter gets.
  On the relay's job (`/hoc`) it is a setting like the others; the page says where a fighter stopped, and the slot
  takes the next fighter at once. On made-up learning curves with the checks' measured luck, `VONG` 1500 and
  `DUNG_SOM` 400: a fighter that stops getting better early stops at 750-950 rounds, one that never beats XOI at about
  700, the network chosen within 0.6 point of the one 1500 rounds give (1.3 for one still gaining slowly at 1000).
- SPSA stops early (package 100), and the brain follows: after every round `spsa.bat` plays the numbers being tuned
  against the starting ones for `PHUT_KIEM_VONG` minutes (a fifth of `PHUT_VONG` when empty; the same pairs every
  time, the same seeds; with an opponent, the tuned numbers alone against it: `tuned_only` in the bench's check), a
  line "Kiem tra sau vong N" in `ket-qua.txt`. When the mean win share of the last `DUNG_SOM` checks (10) is not above
  that of the `DUNG_SOM` before by 0.25 points, even granted one standard error of luck, the numbers have hit their
  ceiling: the remaining rounds are skipped, the check and the packing are done as after the last round, and
  `hoc-sau.bat` follows with `TIEP_HOC_SAU=1` (a DUNG SOM line in `ket-qua.txt`, `dung-som.txt` so that a run again only
  checks and packs; `DUNG_SOM=0`, or deleting `dung-som.txt`, tunes on). Only when `VONG` is at least `2 x DUNG_SOM + 1`,
  so the default 12 rounds lose no time; a check left half way is made again, a run begun before stays unchecked.
  On made-up learning curves with the checks' luck (60 rounds, 0.5 to 4.5 points of luck a check): a run that has
  stopped rising stops at 21-30 rounds, one that rises fast at first at 29-37 within 0.1 point of 60 rounds' numbers,
  one still rising slowly at 36-55 within 0.3 to 1.3 points
- INSANE! and XOI learn the fighters chosen on the selection screen while it is still on (package 102): a match with
  those players began by learning every fighter's moves at once, 15 to 45 seconds for eight fighters in a browser,
  the picture standing still and, in a network room, the others' frames piling up meanwhile. The learning runs in
  pieces (one play in the copy each) in the time the selection's frames leave over (and in a room while it waits for
  its next frame), 12 ms of a frame at most besides, and the match finds them learned (`smart.learn_ahead`). Between
  two pieces the game runs as before: the copy's random numbers and a mod's AI script context are put back as the
  game had them, and the match, or anything else that needs the moves, first finishes what was begun. What is learned
  depends on the fighter's data alone, so it is the same learned ahead or not: eight fighters learned ahead in 0.3-0.5 ms
  pieces with the game's random numbers drawn between them, and only partly then the match, played the same matches
  frame for frame as the match learning them itself (NTSD 2.6 with LuaJIT and Lua 5.2, Sauce's pack with its AI
  scripts, One Piece GrandWorld with its forms). Scripts get the `coroutine` library for it
- In a room played direct, the host thinks for INSANE!'s and XOI's computer players (package 103, the project owner's
  question: can the weak computers use the strong one's thinking?). Every computer of a room worked out the whole game,
  those players' decisions too - with many of them most of a frame's time, which a weak computer has not - and learned
  their fighters as the match began. When the host's page keeps the beat (direct play, `dist/web/online.js`), the host's
  game works out their keys for the next frame after each frame (`smart.remote_keys`: every such player decides as it
  would then, and the match is put back as it was) and sends them to its page (`BOTS`, `base/game/room`), which puts the
  newest after the players' inputs of every frame; every computer, the host's too, plays them as they come
  (`base/game/match`), so all stay in step whoever works them out. The others learn no fighters and decide nothing. The
  host says so in its first input (events bit 3); keys from before a match are left alone; a player whose keys did not
  come in time holds them, and after half a second without lets go and waits; while the host runs a quarter of a second
  behind and more it decides nothing and catches up sooner. The host should be the strongest computer, its game kept in
  front. Such matches are not recorded there (a replay would have the players decide anew); through the relay's beat every
  computer decides as before, and the relay is not changed. Two pages of one computer in a direct room, two humans and six
  XOI players, the joining page slowed down twice: it began the match at once (2 ms, against 38 s through the relay's
  beat) and stayed 0.0-0.2 s behind, the same match as the host's frame for frame
- What a fighter can become or bring in is learned ahead too (package 103): after the fighters chosen on the selection
  screen, the characters their frames change them into (states 8000-8999, 4000-4999 where the mod's program has them,
  Louis's 9995) or bring in (an opoint of a character), and theirs (`smart.ahead_kit.brings`). The match learned them as
  they first came, the game standing still meanwhile: in NTSD 2.6 Deidara's bird took 1.7 s in Lua 5.2 on a fast
  computer, more in a browser; the room test's eight fighters bring Naruto's Kyuubi, four tails and clone, Sasuke's curse
  seal, Hidan's and Pain (Deva)'s others, 4.6 s of learning besides their own 7.2. Learned ahead in 0.2-0.5 ms pieces with
  the game's random numbers drawn between them, the match is the same frame for frame as one learning them as they come
  (Lua 5.2 and LuaJIT)
- What INSANE! and XOI learn of a mod's fighters, learned once and shipped with the mod (package 104, the project
  owner's idea: "compute it once on my machine, export it and have the game read it, like the tune and brain files").
  A match learned every fighter's moves as it began, or the selection screen did: 0.2 to 2 seconds a fighter in Lua 5.2
  on a fast computer, 15 to 45 for a match of eight in a browser, on every computer of a room. The kit's
  `hoc-chieu.bat` (`learn-moves.bat`) learns every fighter of the mod once - their forms too - with the bench's job
  `learned`, and puts the files into the mod's `-xoi.zip` (`xoi/learned-<id>.txt`, its other files kept); a match reads
  them instead of learning (`smart.learned_kit`, from `analyze`; in learning ahead in pieces too). What is learned is a
  web of tables, written by `base/game/learned` as a line a table, in the order a walk from the root finds them,
  shared tables one again, numbers to 17 digits, records and objects' data by name, nothing in it run: read back and
  written again it gives the same text. A file is taken only for this way of learning (`version`, raised whenever the
  learning or the rules change what is learned) and for the mod's data as it is (every object's and background's,
  `recording.data_checksum`), the fighter's id and path; otherwise the fighter is learned as before, a line in the log.
  NTSD 2.6: 77 fighters, 21 MB of text, 1.7 MB zipped, 13 s with LuaJIT; the same files with Lua 5.2. A match of eight
  learned in 7.4 s in Lua 5.2 reads them in 0.75 s (the data checksum half of it) and plays the same match frame for
  frame; in a browser, two pages of one computer, two humans and six XOI players, the joining page slowed down twice:
  the match began at once on both, through the relay's beat too (38 s before), every check the same on both
- INSANE! and XOI set traps and spring them (package 106, the project owner's questions: "the AI seems to have no
  notion of trap moves"). In NTSD 2.6 Minato's D^J scatters ten kunai and his DvA leaves one, and attack, then jump in
  the punch, turns every kunai on the stage into a copy of him striking where it lies (55 HP); Deidara's clay (his
  birds, the waiting spiders, the DvA bomb) bursts on "katsu", the same keys. Neither key strikes anything itself, so
  the computer players never pressed it, and Minato's D^J, which strikes nothing either, they never used. Now every
  move that leaves things is played in the copy before each move whose things can strike the fighter's own side - a
  blow in a frame of state 18, fire, spares no one, and both keys throw one over the whole stage, below it where only
  the traps' hidden bodies are -, and what stood, then left its way and struck is that kind's answer to the move
  (`smart.trap_kit`, `setup_kit.learn_traps`). A match weighs it with the answers of the things standing then, as a
  set-up's (`best_attack`), when the enemy is near enough to one of them and the fire would strike neither the fighter
  nor its side; a trap that strikes nothing itself is laid as a set-up when it is safe and pays for its MP (Minato's
  D^J, Deidara's D^A and DvA), and Kankuro's puppet answers his D^A the same way. A jump that lands where it does
  wherever the enemy stands is now learned as the fighter's own course, not a teleport onto the enemy (`explore`):
  Minato's D>A then jump, taken for one, was thrown at enemies anywhere for 250 MP. XOI against package 105's on
  NTSD 2.6 (15 opponents, 14 for Tobi, who is one of them; two seeds; both with the hits of the Fixed entry below):
  Minato won 105 games of 180 to 84, Deidara 59 of 120 to 47 (111 of 180 to 62 before those hits were played), Tobi
  79 of 112 to 71; Sasori 65 to 66 and Kankuro 44 to 45 of 120. The learned files of packages 104 and 105 are left
  aside (`smart.learned_kit` version 2) and `hoc-chieu.bat` learns them again: NTSD 2.6's 77 fighters in 21 s with
  LuaJIT (13 before), the same files with Lua 5.2
- Reinforcement learning against the mod's own AI (package 112; the project owner wants Sauce's mod learned against
  Sauce's AI): `hoc-tang-cuong.bat` has `DOI_THU` - empty, the fighter learns against XOI without a network as before;
  `classic`, each opponent that has an AI script of the mod's own (`ai\<id>.as`, Sauce's AI in his mod,
  `ai_scripts.has`) plays the original computer player with that script, CRAZY! (the opponent `spsa.bat`'s
  `DOI_THU=classic` plays), in the checks and the confirmation too, an opponent without one still XOI
  (`tools/ai-bench/rl.lua`: `opponent = "classic"`). A fighter learns its whole run against one opponent:
  `tom-tat.txt`'s "Bat dau luc" line carries `[doi-thu classic]`, and a fighter folder learned against the other is
  renamed `<folder>.cu-<n>` (nothing deleted) before the fighter learns from the start, as for another mod (package
  94); `dua-bo-nao-vao-mod.bat` tells such results on the relay from a machine's own the same way. On many machines
  the relay's `/hoc` has the setting ("Doi thu"; `DOI_THU` 0 or 1, relay installer version 19) and `may-con.bat` hands
  it on; with a relay older than that each machine goes by its own `DOI_THU`. And the Template is out of the opponents
  whoever they are: the match leaves his seat empty, and in the original's fighters (Sauce's mod) a game in 11 failed
  ("attempt to index a nil value"). The learning job without `DOI_THU` plays as before (NTSD 2.6: a round's learning
  and a check line for line the same). Sauce's mod, XOI alone (no notes, no tuned numbers) against Sauce's AI, 30
  games each: Deep 28-2, Davis 22-8, Firen and Woody 20-10, Dennis 17-13, Rudolf 14-16, Henry 13-17, Louis and Freeze
  8-22, John 7-23; a round is no slower against Sauce's AI (Davis, 20 games: 10.5 s, 14.4 against XOI). Not tried on
  Windows: Wine's `cmd` ran the settings, the relay's setting and the three jobs' lines, PowerShell 7 the folder
  checks
- Text controls on the game page (package 113; the project owner sent Gemini, in the Nanobrowser extension, to play a
  room's match: it could not click the menus drawn in the canvas, its browser offering no clicks by position, and
  stopped after three key presses that changed nothing on the page, Nanobrowser's rule): a panel under the game,
  "Text controls" (`dist/pages/agent.js`; open with `agent=1` in the address, which the Online play panel's new
  "Copy invite link for an AI" puts in a room's link), shows the game in words and works it with HTML
  buttons. The game tells it every few frames, in English, which screen is up and what is on it
  (`scripts/base/ui/page_view.lua`, through the page bridge the Gemini panel uses): the menu and player 1's keys,
  Control Settings, the network pages and the room's players, the mode menu, the character selection's slots (whose are
  this computer's, what each is choosing, the countdown, the computer players, the options), the match's fighters
  (yours first: HP, MP, place, facing, state; the nearest enemy and which way to it) and its end. Its buttons: the
  screen's own where a click works (Game Start, Network Game, Control Settings; Host a room, Join a room, OK, START,
  Cancel; the quit question's), each a click at the centre the keyboard navigation already knows (`page_buttons` in
  `launch.lua`, `network.lua`, `quit_dialog.lua`); player 1's keys - the seven, half a second's walk, runs, Attack
  three times, a jump attack, a held Defend, the eight Defend-direction-Attack/Jump moves - held for some frames and
  merged into the first player's keys as the on-screen gamepad's are (in a network room, this computer's first slot),
  counted in the frames that run; player 1's name; a room code to join; and a fighter by name (the presses that bring
  your slot's choice there). Its status line changes with every button and every key pressed on the page, at once.
  The page's text for the game is shared with the Gemini panel's orders (`OpenLF2PagePlan`). Only in the web build;
  elsewhere nothing changes. Tried with the v112 engine and these scripts in Chromium, two pages in a room on a local
  relay, by the panel alone: main menu, name, Control Settings, Host, Join, START, VS mode, the selection (Davis
  chosen by name), Fight!, walking, running, attacks, D→A and D↓A thrown (Davis's D↑A wants 225 MP: nothing, as with
  the keys), the quit question, leaving the room; every one of the 28 actions changed the page's live text as
  Nanobrowser reads it
- An action queue in the Text controls (package 114; the project owner asked for it: Gemini, playing by the panel,
  threw one move and then stood still four seconds while it thought of the next): a field and "Run the queue" (or
  Enter) take a line of actions separated by commas - `D>A`, `D<J`, `D^A`, `DvJ` and the rest, `DJA` (`>` forward and
  `<` back as the fighter faces when the action begins; the arrows as on screen), `attack [times]`, `jump [times]`,
  `defend [ms]`, `walk_left`/`walk_right`/`walk_up`/`walk_down`/`walk_forward`/`walk_back [ms]`,
  `run_left`/`run_right`/`run_forward`/`run_back [ms: then stopped]`, `dash_left`/`dash_right`, `jump_attack`,
  `run_attack_left`/`run_attack_right`, `face_left`/`face_right`, `wait ms` - up to 30 s and 240 key steps, sent to
  the game once and pressed one after another while the agent thinks (`queue` in `scripts/base/ui/page_view.lua`, in
  place of the keys still to come). The panel says which action is on and the time left, then "Action queue done";
  one it does not know, or too long a one, is not run, and the status line says why. And the panel carries a guide
  for an AI player ("Guide for an AI player (read this first) - Hướng dẫn cho AI"): work by the panel and its status
  line only, join the room, choose a fighter, fight with the queue, stop at "The match is over" - so that what an
  agent is told can be short. Besides, the keys a page presses are seen now: a match reads the keys every other
  frame, as LF2 does, and the panel's presses and gaps of 2 frames, counted in the frames that ran, met a room's
  frames as they came (late ones catch up two to a display refresh, and the relay merges what reaches it within one
  beat): two games in one browser in a room on a local relay, Right twice made a run 7 times in 12. Presses and gaps
  are 3 frames (a run's second Right 6 frames after the first, within the game's 10; counted so, 11 runs in 12),
  Defend, a direction and Attack/Jump follow each other without a gap, and in a room a step lasts its frames by the
  clock, as the beat does. The same two games: 48 of 48 (runs both ways, dashes, D→A, Attack three times, twelve
  times each), and a game alone 16 of 16.
  The match's lines name LF2's state 15 ("busy": stopping, landing, picking up or throwing), and the character
  selection's "How many computer players" no longer shows -100 for a moment
### Changed
- The game, and INSANE! and XOI's thinking in it, run in half the time, the play the same (package 109, the project
  owner's question once `hoc-chieu.bat` had made his training quicker: could XOI think faster too, for the training to
  come?). A match's 400 item slots, a few of them filled, were kept in the hash part of their table, and a frame goes
  through all of them some dozens of times — each computer player's thinking has 28 such loops, the frame's steps more
  —, every empty slot a search of the table: they are now its array part, made so with the match (`match.create`).
  LuaJIT had room for 8192 traces of compiled code and 16 MB (the host's settings), which XOI against XOI filled within
  its first 16 games of NTSD 2.6, every trace then thrown away and the code compiled anew, again and again in a long
  run: the scripts' own runtime (`scripts/runtime/bootstrap.lua`, which the kit brings with its scripts) gives it 65535
  and 64 MB, and compiles less of the players' many branches (a side trace once its exit has been taken 80 times, 10
  before; a loop or a function once it has run 112 times, 56). And two of the game's steps went through every slot for
  nothing: a hold's keys (`grab.update_holds`, where a function made inside the loop kept LuaJIT from compiling it at
  all) and the pairs' cooldowns (`combat`, the active items' alone now, not the 400 each item has room for). NTSD 2.6,
  XOI against XOI with the mod's learned files (16 games of 8 pairs, the median of 6 to 8 processes): 2.8 s instead of
  5.5 in a process just started, 5.9 instead of 12.3 for two such rounds once a process has played one, and 15.1 instead
  of 33.6 for two rounds of 60 games of random pairs once one has been played; learning the 77 fighters
  (`hoc-chieu.bat`) 12.3 s instead of 15.3; in Lua 5.2 (the browser), with no compiler to tune, 14.6 s instead of 17.0
  for the 16 games. Memory a little less (a process of 32 games 366 MB at most, 388 before). Every number of every item,
  every frame, and the random numbers, the same as before in 72 games of eight mods (NTSD 2.6 with its learned files and
  without, NTSD 2.4, One Piece GrandWorld, Dragon Ball Super Edition, KT-LF2, Sx2, mode Convergence, Sauce's pack;
  versus, two against two, stage), in LuaJIT and in Lua 5.2 alike; the learned files the same, so `hoc-chieu.bat` need
  not be run again, and numbers, notes and brains trained before play as they did. Tried and left out: smaller changes
  to the AI's own reckoning (where a victim stands, the drift of a speed of 0, the target's place worked out once for
  every move) gave the same play but no quicker games: what LuaJIT compiled of the AI changed with them, for the worse
  as often as not
- Learning by reinforcement (`hoc-tang-cuong.bat`) takes about a third less time a round, and learns the same (package
  110, the project owner's report that his run went on at 16 to 17 seconds a round with package 109 as before it).
  Package 109 made XOI's games quicker, but a round of learning spends much of its time elsewhere: in the network's own
  arithmetic, its learning (PPO) and its look at every frame — and in the kit's wait, which looked whether the round's
  processes were done once every 5 seconds, so that a round's 10 to 15 seconds lost up to a third of their time there
  and the quicker games did not show. The network's first layer (`tools/ai-bench/rl.lua`, and the game's
  `smart.rl_kit.decide` for a mod's learned networks) added only the inputs that are not 0, but asked each of the 105
  again for every one of the 64 hidden units: it lists them once now, the same sums in the same order; and the kit looks
  every second. A process of 20 games of NTSD 2.6: 9.1 s instead of 16.1 before package 109 (12.4 with 109 alone). A
  fighter already learning keeps the scripts it began with (`hoc-tang-cuong\<fighter>\scripts`): 11.7 s with this
  package, and 9.1 once that folder is deleted, which is safe as the scripts have changed only in quickness since
  package 106. The same numbers: every line of the learning job's play and check steps the same as before (two fighters,
  a new network and a learned one), games with a mod's networks the same frame by frame
### Fixed
- The results of one mod could be taken for another's. A fighter's results are kept by the name it is asked by,
  mostly its id, and two mods mostly share ids: once a mod was done, the relay's job kept its fighters (adding the
  next mod's same ids did nothing), a machine that had learned id 16 of the old mod took the new mod's 16 for learned
  and sent the old results back, and `dua-bo-nao-vao-mod.bat` put every network in `hoc-tang-cuong\` into whichever
  mod it packed. From package 94 `hoc-tang-cuong.bat` writes the mod's code into `tom-tat.txt` (`[ma-mod <code>]`:
  the first 12 hex digits of the SHA-256 of the mod's `data/data.txt`, the same for every zip of one mod) and, when a
  fighter's folder holds another fighter's results (another name or id, or the same fighter on a mod of another
  code), renames the folder `<folder>.cu-<n>` (nothing is deleted) and learns from the start; `may-con.bat` sends
  nothing back when `hoc-tang-cuong.bat` failed; `dua-bo-nao-vao-mod.bat` leaves out networks learned on another mod,
  old folders moved aside whose mod is not known, and a second network for one id, and renames a local folder aside
  when the relay's results for its id are another fighter's or another mod's. Results from before package 94 carry
  no code: they go in as before, with a note.
- The Windows game closed at once, without a message, on a Windows whose Visual C++ runtime was older than the
  compiler the game is built with: the project owner's server had `MSVCP140.dll` 14.24 (2019), and the game crashed
  in it as it started (0xC0000005, every renderer, with or without a window). A program needs a runtime at least as
  new as its compiler, and from MSVC 14.40 an older `MSVCP140.dll` fails as soon as a `std::mutex` is locked. The
  installer now carries the runtime beside `openlf2.exe`, where Windows looks before System32: `dist/build-windows.ps1`
  copies the `Microsoft.VC143.CRT` DLLs of the Visual Studio that built the game, checked to be no older than its
  compiler (package 93). `kiem-tra.bat` (`check.bat`) names the runtime the game uses and, when it is too old, says
  what to install.
- A run of `hoc-tang-cuong.bat` cut short by a power cut could not go on when the last round's network had not
  reached the disk yet: a file that began right but lacked numbers passed for a finished round, and the next round
  stopped at once ("Khong tien trinh nao hoc xong", each process's network check failing) every time it was run again.
  On starting, it now checks the networks of the two latest rounds (as many numbers as their `RLW_HEAD` line says) and
  learns a damaged one's round again, its check and confirmation with it (package 92).
- `may-con.bat` took no mod zip dragged onto it and passed over `<name>-xoi.zip` beside it, so on a job with each
  machine's own mod `hoc-tang-cuong.bat` stopped at once ("Khong thay file zip ban mod") and every slot marked its
  fighter failed — the project owner's first run left 14 fighters so (package 90). It now takes the zip dragged onto
  it, else `PACK`, else the `PACK` of `hoc-tang-cuong-cai-dat.bat`, else `<name>-xoi.zip` beside it, else another mod
  zip there, and stops before taking any fighter when there is none. A slot whose machine cannot learn
  (`hoc-tang-cuong.bat` stopped before its `tom-tat.txt`: no game, no scripts) gives its fighter back to the queue for
  another machine (relay installer version 15: `POST /hoc/api/tra/<fighter>`); a fighter the mod does not have is
  reported failed with that message (`hoc-tang-cuong.bat` writes `loi.txt`); the page `/hoc` hands every failed
  fighter out again with one button (package 91).
- `dua-bo-nao-vao-mod.bat`'s `BO_RA` (fighters to leave out of the mod) took a fighter's network out and put it back
  in at once when that fighter had a network that beat XOI (package 88); it leaves it out now. Its closing line
  printed "INSANE" for "INSANE!" (package 90).
- The learned network `dua-bo-nao-vao-mod.bat` put into a mod was the one of `hoc-tang-cuong.bat`'s best check
  (package 88), and the best of twenty checks is mostly the luckiest: every check plays the same games, and each is
  off by several points either way. The project owner's Ryozaki, whose last network did worse than XOI alone
  (-6.0 +- 5.8 points per 100 games over 1,000 games), had a check of +2.5 at round 450 among checks of about -5, and
  package 88 would have put that network in. From package 89 a run ends with a confirmation: the last round's network
  and the best check's play `TRAN_XAC_NHAN` games (720 by default, shared out among the processes; the network's
  likeliest moves, as in a match) that no check or round has played, and the better of the two on those games is the
  run's choice (`xac-nhan.txt`: its round and score in tenths of a point per 100 games; `xac-nhan-<round>.txt` for
  each network played; `XAC NHAN` lines in `tom-tat.txt`). `dua-bo-nao-vao-mod.bat` puts that network in when its
  score on the new games is positive, and without a confirmation (a run stopped early, or begun with an older kit and
  not run again) the latest check's network, whose check was not picked from many. A finished run run again with the
  new kit only plays its confirmation. The checks themselves only measure: no round's learning reads them, and a
  round's network is the same with or without them (a check costs about two rounds; every 25 rounds, about 7% of
  the time) - the settings say so now.
- A guard that holds for good is no longer kept until the fighter dies in it (package 87, INSANE! version 49). The
  project owner's clip: XOI's Khaoslong of mode Convergence guarded Keny's balls one after another until he died, his
  MP full. Keny throws them for nothing (40 HP, no MP, no defence points), one every 29 frames, each striking twice as
  it passes: the guard frame (110, 12 frames) was struck again just as it would end, so only a D-move could leave it,
  and the guard was the cheapest answer to every ball — the in-match lessons counted blows of 5 HP and more, and a
  guard lets a tenth through, 4 HP. Nor did XOI see anything to strike: it foresaw Keny back in his standing frames
  after his D>J, frames no blow touches, where he goes on into its second half with attack and from its end straight
  into it again. Guarded blows are counted now, by attacker (a thrown thing's thrower): six or more no more than 30
  frames apart, while the attacker's MP has not gone down by 60, are a lock (`lesson_kit.locked`), and in a gap
  between them the fighter strikes out of the guard with the blow of its own that lands on the attacker soonest, the
  attacker taken to go on as it is, not into a blow on its way (`lesson_kit.strike_out`). The clip's game rebuilt in
  the lab (the owner's numbers and brain on both sides): the lock of 146 blows ends at the sixth, Khaoslong's D+J+A
  on Keny, and he wins that game; over 30 games against Keny Khaoslong guarded 187 blows (498 before), his longest run
  61 (152), Winnie 520 (1,257), her longest 27 (298) — both still lose to him. A lock no blow of the fighter's reaches
  out of is kept (Keny's D>A strikes 18 pixels off in depth and pulls, so the guard holds whichever way Khaoslong
  faces: once in those 30 games). The 2,000 games of the regular roster against version 48: 1,996 the same, -0.1 +-
  0.1 points per 100 games.
- `windows/hoc-tang-cuong.bat` (reinforcement learning, a trial) stopped at the first merge with many processes
  (package 87): "Khong gop duoc vong 1", the step's out.txt saying "file size exceeds limit: ...\gop\rl_deltas.lua".
  The processes' changes went to step `avg` as one bench module, and a module may not exceed 1 MiB (all of them
  together 8): the change of one process is some 125-150 KB, so ten processes were too many — the project owner ran
  30 a fighter. Each process's change now goes as a file of its own, an asset of the step's bench package
  (`rl.lua`'s `parts`: `mods/bench/rl_part_<k>.txt`, read one at a time; 16 MiB a file, 1,024 files). Tested with
  40 of them (5 MB): the same network as from the module, to the sixth digit.
- A fighter flipping back onto its feet was never struck as it landed (package 84, INSANE! version 48). The project
  owner's question: Khaoslong of mode Convergence grabs and kicks with D^J, the last kick knocking the opponent up;
  one that flips up out of it lands within reach of his D>J (its last frame stays out 50 ticks), one that does not is
  struck by D^A — and XOI did neither. After 310 such flips XOI's Khaoslong (the owner's numbers and brain) started
  nothing 101 times, 15 HP of follow-up on average: from the roll's frames on, where nothing can hit it, the opponent
  was taken to stay in that frame for good, and to be free to act at once. A fighter flipping already (a rowing frame
  in the air) now has its roll followed as the game plays it — the roll's frame that goes on to frame 0 held until the
  landing (`base/game/animation`), the crouch it lands in, frame 215 (`base/game/physics`), then standing — and is held
  until that crouch is over (`target_lock_of`); the flip foreseen from the frame of descent (182 or 188) is played so
  too (before, it stood in the air from its roll's end, hittable, and landed in frame 219). After 206 flips XOI's
  Khaoslong started nothing 3 times, 47.9 HP of follow-up on average (D+J+A 62, D>A 49, D>J 33), and won 52 games to
  20 against the same opponents on the same seeds (37 to 35 before). The D^A on an opponent that stays down: started as
  soon as he is free it brings 86 HP (98 times in 155 against opponents that never flip), but it has to be started
  before the opponent's choice shows — a frame later it no longer reaches — so against one that flips as a rule it is
  not thrown. A grab's own follow-ups (the keys its holding frames take: Khaoslong's D^A out of the last kick) are not
  learned yet. Over 2,000 games against version 47, both with the owner's brain: 1.2 games in 100 more than version 47
  against itself (± 1.3), HP margin +8.6 a game, Khaoslong's 12.9 more; without a brain 0.3 more (± 1.2),
  Khaoslong's 11.3. INSANE! has it as well
- XOI's brain called every attack off where the fighter took blows whatever it did (package 83, INSANE! version 47).
  The project owner's clips of his pack (his numbers and brain): XOI's Tiger lost to INSANE!'s Stancher — `xem.bat`
  plays the same five games for one `HAT_GIONG`, and those were lost, lost, won, won, won; over 200 games XOI's Tiger
  beats INSANE!'s Stancher 149 to 51 (126 to 71 without the brain) — and XOI's Tiger beat XOI's Stancher with ease.
  Stancher was the one the brain failed: with it, against XOI's Tiger without one, he won 1 game of 30 (14 without the
  brain), 3 of 30 against Crimson, and both with the brain Tiger won 99 to 1. What a brain expects of a move is HP dealt
  minus taken over the 45 frames after its start; with Tiger in his face and quicker (his punch lands in 4 to 6 frames)
  every move of Stancher's looked bad, the brain called them all off — 40 times a game where the rules would have
  struck — and stepping back instead he was punched, made dizzy, held and punched again: starting nothing was worse,
  which no record of a move tells. Now, with the target able to land a blow within 8 frames if it struck now
  (`brain_kit.threat`), when the rules would start a move and none clears the bar with the brain, `best_attack` starts
  the brain's favourite of those the rules would start, at the rules' score; elsewhere, and whenever a move clears the
  bar with the brain, as before. Stancher with the brain 12 of 30 against Tiger, 9 against Crimson; both with the brain
  68 to 31; Tiger against INSANE!'s Stancher 140 to 59; over the same 2,000 games against XOI without a brain, 12.4
  games in 100 more (12.9 before; 0.4 between the two, ± 1.7). Tried and left: the brain only picking among the rules'
  moves, everywhere (5.0 in 100 more), under any threat within `counter_horizon` (8.9), within 8 frames (11.8), within
  4 (Stancher 2 of 30 again); passes among the records so that the brain learns what starting nothing brings (300,000
  of them with 860,000 moves: 3 of 30); what passing brought in the match standing in for that (1 of 30); no notice
  taken of an opponent seen as passive (0 of 30). Brains and records are as before: no new brain is needed
- XOI's brain learned against XOI itself — `hoc-sau.bat` (`brain.bat`) in a mod without AI scripts of its own, or
  with `DOI_THU=xoi` (`OPPONENT=xoi`) — was checked against itself, from package 67 to 78. The opponent is a copy of
  XOI meant to play without the brain, but the bench's `record` job never set up the routing that hands a
  `xoi@<copy>` fighter to that copy (`duel` does it, through `bench/brains`): the match handed it to XOI itself, the
  brain with it. The final check set the brain against itself and no brain against no brain — about even whatever
  the brain was worth: the project owner saw no gain from a brain learned against XOI and a clear one from a brain
  learned against Sauce's AI, which no copy plays — and the rounds from the second recorded the brain against itself.
  `record` loads its players through `bench/brains` now (package 79). Measured again on mode Convergence: one round of
  25 minutes on 2 threads (7,591 games, 250,000 moves), then 2,000 games played twice from the same points of the
  random sequence, XOI with the brain and XOI without it, each against XOI without it: 52.0% won against 49.1%, 2.9
  games in 100 more (± 2.2), 27 HP a game. A brain learned before is sound; to see what it is worth, delete
  `hoc-sau\kiem-tra` (`brain\check`) and run the new kit's `hoc-sau.bat` (`brain.bat`) again: only the check runs
- Closing the kit's windows (spsa.bat's, hoc-sau.bat's and brain.bat's, with their minimized process windows) left
  their games running in the background to the end of the round, since package 69: a game whose output goes to a file
  no longer attached to its window's console, and a process not attached to a console does not end with its window.
  The game attaches again, keeping its redirected output (Windows), so it ends with its window; and spsa.bat,
  hoc-sau.bat and brain.bat start a hidden PowerShell that waits for their main window to close — its X in the middle
  of a round included — and then stops every game of their folder (with the game of packages 69 to 72 too): closing
  the main window is enough. Their normal end (all rounds, the timer, an error) tells it to stop watching
  (`canh-xong.txt`, `watch-done.txt`)
- A run of spsa.bat or hoc-sau.bat begun with a kit older than package 70 stopped at once under a newer kit: every
  process and the merge `bench/flow.lua:7: attempt to call field 'set_executable_patches' (a nil value)` — such a run
  keeps the scripts it began with (`spsa\scripts`), the kit's bench of the day laid over them, and the bench's flow now
  leaves that call out where the scripts have no such function (deleting `spsa\scripts` instead takes the kit's
  scripts and numbers, the round under way merged with what it played before)
- spsa.bat on Windows could not merge a round — `[LOI] Khong gop duoc vong 1` (`Could not merge round 1`), the merge's
  out.txt `bench/spsa_chains.lua:7: '<eof>' expected near '='` — with the game of packages 69 to 71. Since 69 the game
  writes its own messages straight into a batch file's `> out.txt 2>&1`, while what Lua prints waits in the C runtime's
  4 KB buffer until it fills or the game ends; so the game's last message, "screen must declare a viewport", landed at
  the last 4096-byte boundary — often in the middle of a process's last numbers line (`--SPSA_END`, 2,100 bytes), cut
  in two (35 of the 65 lines of the project owner's first round), and the second piece no longer Lua. Now the runtime
  writes each line out at once (`runtime/bootstrap.lua`, which the kit carries: no reinstall needed), the game writes
  what Lua left in that buffer before its own messages (Windows), and spsa.bat merges only whole numbers lines (a cut
  last line: that process's latest report, ten game pairs at most before it), counts a process finished by either of
  its two last lines, and lays the kit's `runtime/bootstrap.lua` over an older run's scripts (hoc-sau.bat and brain.bat
  too, whose check results — the RECORD line — could be cut the same way). Run again over the failed round, spsa.bat
  merges it from what its processes played, without playing it again
- Sauce's own fighter in "lf2-AI VS and Stage Challenge": D+J+A always left a new shadow where he stood instead of
  going into the one he had left (and the older shadow stayed beside the new one). The pack's lf2.exe, reworked for
  it, makes itr kind 8 — the original's healing, which touches fighters only — a detector, and his shadows are found
  that way: the itr's `bdefend` says what kind of object it touches (0 to 6 that kind, 0 the fighters as in the
  original; 7 weapons and drinks; 8 anything), its `respond` whom (1 its own team, 2 the other teams, 3 its team with
  the same owner, 4 its owner); an injury of 0 heals nothing, `dvx: 999` keeps the frame, and `dvy` says where the
  toucher goes (-1 nowhere, 1 to the height and depth of what it touched, 2 to its place, height and depth, otherwise
  its place and depth as in the original); a heavy weapon touched keeps the itr's dvx and dvy whole. OpenLF2 reads
  these changes from the mod's own program (`read_executable_patches`, as it reads Dragon Ball Super Edition's
  armor) and plays them, so D+J+A finds the shadow of each of his moves and goes into it (the dual shot's shadow
  fires the dual shot again from there), and a newer shadow ends the older one. No other mod's program has the
  change; the rest play as before (the same results game for game). A pack that holds LF2 2.0a's `lf2.exe` beside the
  mod's own program plays by that one, the original's rules
- A picture named with two separators in a row in a mod's data (`sprite\\Felix\f.bmp`: Felix of "lf2-AI VS and Stage
  Challenge", whom the original opens as Windows reads such a path) stopped the game — "unsafe virtual path" — the moment
  it was to be drawn: scrolling to him in the character selection, or playing him, on Windows and the web alike. Separators
  in a row are now one (`virtual_path`), and a picture, sound or music whose name the pack cannot hold is left out of the
  frame with one "Frame: a sprite is left out: ..." line instead of ending the game (`decode_frame`); the bench's
  headless matches draw nothing and never met it
- Pictures saved as 4-bit run-length BMP files (BI_RLE4: Felix's blood sheets) read, as 8-bit run-length ones did; a
  run-length picture cut short (the Hell mod's `sprite/sys/ad0.bmp` holds a third of its rows) shows what it holds
  instead of being left out, as Windows shows it. Every one of Sauce's 675 pictures now reads
- `hoc-sau.bat`/`brain.bat` failed at the first training on Sauce's pack — "[LOI] Huan luyen ban mod 1 khong xong" with an
  empty `out.txt`: the training pack held only `data/data.txt`, the mod's executables and the records, and Sauce's
  `lf2-AI VS and Stage Challenge.exe` is a 320 KB program without LF2's pictures (the mod keeps them in `UI\`), so the
  game refused the pack as "packed or protected" the moment it opened. The pack now carries the mod's `UI\` (and
  `sprite\UI\`) folder too, a few MB. The message itself was lost because of the next item
- Windows: a run whose output a batch file redirected (`> out.txt 2>&1`, as the XOI kit does) lost everything the program
  wrote through its own C++ streams — "Game pack …", every error message — because it attached to the parent console
  first, which replaced the redirected handles with the console's; Lua's `print` (the C runtime's stdout) still reached
  the file, which is why the records did. Usable handles are kept now, and the parent console is attached only for
  handles the process was not given (a double-click from Explorer, a terminal)
- `train` thins a record set over six million (`max_records`) to every k-th record when told how many the files hold
  (`records`, which `hoc-sau.bat` now passes from its count), so many rounds on many threads train in a few GB of memory
- `hoc-sau.bat`/`brain.bat`: the original zip or the `<mod>-xoi.zip` that `spsa.bat`/`xoi-hoc.bat` made both do — the name
  less `-xoi` is the mod's, so the brain lands in the same `xoi-<mod>\brain.txt`, a `-xoi.zip` given is updated itself
  (the earlier one kept as `-xoi-truoc.zip`), and a `-xoi.zip` beside its original is skipped when the folder is scanned.
  The recording and check processes play a working copy of the zip with `xoi-<mod>\`'s numbers and notes laid in and the
  zip's own brain taken out (brains come in through the job's config), so the brain learns the XOI that actually plays the
  mod — before, a run on the original zip recorded with XOI's default numbers while the published `-xoi.zip` carried the
  tuned ones, and a brain inside the zip would have played on the check's "without the brain" side (`record` now clears
  the brain of every side not named in `on`, the player itself included); a brain inside the zip with no `xoi-<mod>\brain.txt`
  is the starting brain
- INSANE! and XOI did not play in a pack whose fighters have AI scripts of their own: since INSANE!'s version 14 a fighter
  with a substantial script kept it at those levels (made when INSANE! was young and the mod's author knew the
  fighter better), so in Sauce's "lf2-AI VS and Stage Challenge", whose every fighter has one, the levels named INSANE! and
  XOI were Sauce's AI — the project owner recognized its spacing by dashes after a knock-down. INSANE! and XOI now
  play at their levels whatever scripts the pack has; the scripts play at CRAZY! and below, where the mod's own AI
  belongs (`smart.enabled`)
- SPSA (`tools/ai-bench/spsa.lua`) drew the Template among the fighters (id 0, not hidden), whom the match seats
  nobody for (as the original: choosing him is watching), so a sixth of its draws played no game — four "SPSA game
  failed: ... (a nil value)" lines an iteration in a chain's log, the chain's time-bound round the shorter for them
  and the tuned numbers otherwise unharmed. Each fighter is now seated once before the chain, and those the match
  seats nobody for, or whose data it cannot load, are left out ("SPSA pool leaves out Template (id 0)")
- `windows/spsa.bat` (and the English `en/spsa.bat`): a PC cut off while a round's numbers were being written
  (`spsa\vong-<n>\start-sau.lua`, which Windows then leaves full of zeros) stopped every later round at once,
  "BENCH ERROR: ... bench/spsa_start.lua:1: unexpected symbol" in each process's out.txt and "[LOI] Khong tien
  trinh nao danh duoc cap nao". The file is now checked when a run goes on (the `--SPSA_START` line), a broken one
  dropped and its round merged again from the processes that played it, without playing it again; `k-sau.txt` is
  read only when it still holds a whole number (the estimate otherwise), and `ket-qua.txt` takes only the readable
  lines of `thoi-gian.txt`
- The web build (`dist/build-web.sh`) fetches each library's source from the first of several servers that serves
  it with the right digest: a GitHub release download or download.savannah.gnu.org answering 504 failed four web
  builds in a row (the site's and the kit's) on November 8; SDL and SDL_ttf now fall back to libsdl.org, FreeType to
  SourceForge and GitHub
- `--no-jit` used the JIT all the same: opening LuaJIT's libraries switches the compiler on whatever mode was set
  before (lib_jit.c's `jit_init`), so the mode is set again after them. Found chasing a crash of the native test
  build (LuaJIT's rolling branch at 8ca76297, 2026-10-29): in compiled code, a store through a tagged value, within
  20,000 frames of a watched match in 2 to 5 of 6 to 8 runs; with the interpreter, or the releases' LuaJIT
  (c6ffc141, 2026-09-08, `conan/luajit`), none in 8 — the pin is not to move without such a run
- A published mod zipped up (`xuat-ban.bat`'s folder in a ZIP file) plays as a pack: with several programs beside
  `data/data.txt` and no `lf2.exe`, the pack takes the largest with LF2's pictures, as a game folder does, not the
  largest — OpenLF2's own program, larger than the game, gave "has none of LF2's pictures: it is packed or protected"
- The site page: Normal view, Fullscreen and the other buttons that wait for a game no longer show before it runs
  (the buttons' style won over `hidden`), and the Game list fits a phone's width (the page scrolled sideways)
- The site page since package 57: choosing another game did nothing lasting — the choice was not remembered and,
  with a game running, the page did not reload into it (the same mod came back; a private window was the way to
  another). The Online panel's direct-links row brought a second `.help` element, which the page took for the
  panel's help paragraph and failed on (`insertBefore`), before the choice was saved. The choice is saved first now,
  the paragraph has an id, and a panel glitch is reported in the diagnostic output instead of stopping the choice
- Music on a PC: the desktop builds' FFmpeg decoded only WMA version 2, so the music of mods in WMA Pro (Naruto: The
  Setting Dawn 2.4's and One Piece GrandWorld's main.wma among others) or MP3 (One Piece GrandWorld) was silent
  ("music: no audio stream: Decoder not found"); it now has the web build's decoders (WMA 1 and 2, WMA Pro, MP3).
  A run without a window also leaves out a sound or piece of music it cannot read (missing, too short, no decoder),
  as the window does, and `xuat-ban.bat` publishes such a mod with a note — Sx2's missing `bgm/main.wma`,
  Convergence's 8 KB tracks and Naruto's and One Piece's WMA Pro stopped it, with the installed OpenLF2 too
- KT-LF2 v3.0's menu pictures: its program keeps them (MENU_BACK1-13, MENU_CLIP, MENU_WAIT: the backgrounds of the
  menus and the loading screen) as bitmaps with the old 12-byte BITMAPCOREHEADER of OS/2 and Windows 2 (16-bit width
  and height, three-byte colours), which Windows reads: they were left out, and now show (made BITMAPINFOHEADER
  bitmaps; all 15 checked pixel for pixel against their colour tables). A run without a window now leaves out a
  picture it cannot read, as the window does ("Picture ...; left out", counted on the last line), instead of
  stopping: `xuat-ban.bat` stopped on KT ("pe/MENU_BACK2: only BITMAPINFOHEADER bitmaps...") though `choi.bat` played
  it. `xuat-ban.bat` publishes such a mod with a note of the pictures left out, also with an installed OpenLF2 from
  before this change (which stops at the first such picture: its last line says which)
- Little Fighter Convergence (v0.3, by Leviaiz) played: the screen went black on entering the character selection
  (on the web as on a PC). Its `data.txt` lists the hero Brad as `id: -1`, which the original reads as any other
  whole number, and the object catalog took only digits (`invalid object catalog record: id: -1`); an id may now be
  below zero (Brad below 30: not hidden; XOI's notes count such pairs too). Six of its pictures (Keny's, Caesar's,
  Pronto's and Stancher's faces, Beltor's small face, the hoe's mirrored sheet) have the larger BITMAPV5HEADER that
  GIMP and Photoshop write and Windows reads, and were left out: the bitmap reader takes the V2-V5 headers now (their
  first 40 bytes are BITMAPINFOHEADER's; the palette follows the whole header; 32-bit pixels with plain blue-green-
  red masks), writing the same 40-byte header as before, so every other picture comes out byte for byte as it did.
  All 27 fighters against each other both ways (702 games) and Stage mode ran without an error
- Network play in the browser, direct (the host keeping the beat): the players' games no longer stutter while
  the host's plays smoothly. The beat ran on the host's page's main thread, after whatever the page was busy
  with (the game's own frame, the computer players' thinking, a garbage collection): every stall of the host's
  page came to the players as a late frame, then a burst (seen as `jitter` rising on the player's corner while
  the ping stayed at 1 ms). Now, in browsers that hand WebRTC data channels to a worker (Chrome, Edge), the
  host's page gives each player's channels to a worker that keeps the beat, answers pings and takes inputs
  there, unaffected by the page; the page only signals the links and mirrors their state. And every game's
  pacing (`room.lua`) follows the latest frame of the last ten seconds instead of the 90th percentile of the last
  three, so a rare late frame no longer shows as a hitch (with a host whose beat ran 40–80 ms late once in 25:
  20 hitches in 500 frames before, 0 now), with the page noting each frame's arrival for it (`KIND.stamp`,
  so the game's own frame time no longer blurs the measurement). Pings go over the datagram channel, where a
  lost packet cannot hold them up, and both sides ping, so the host's corner shows a real ping
- Mods: a spawned object sent to a frame its file does not have no longer stays for the rest of the match
  (invisible and inert, holding one of the 400 object slots). One Piece GrandWorld's Enel, lying, spawns
  enel_ball frame 112, which does not exist: in a long Survival stage that filled every slot in four minutes
  (308 of them), after which no move could spawn anything — Ace's and Marco's attacks lost their effects and
  did no damage. The original keeps such objects; here they are removed
 between the pages (as on
  Wi-Fi) no longer holds the other players' game up. A lost packet on WebRTC's reliable channel held up everything
  after it until it was sent again, a quarter of a second or more (longer on Wi-Fi), then the frames came at once: the
  players saw the host's moves late, then fast. Version 2 links (both pages say so on the link) number the game's
  messages and send each also on a second channel that never sends again what was lost, with the 7 before it, so
  a lost one comes with the next, 33 ms later. With 3% of packets lost (two Chromium pages): the longest wait for a
  frame 268 ms before, 67 ms now; 99% of frames within 110 ms of their time before, 10 ms now
- Hero Fighter rooms: a fight in Battle mode no longer goes out of step when a player who plays as player 2 (no
  player 1 on that computer, as with the W A S D keys) hires a hero: the game reads player 2's hire number from
  `<n1>` (a slip in its Console.receiveData), so every other game hired the first hero on the list instead of the
  one chosen; the relay (and the pages, for direct frames) put that number in `<n1>` too. And a game's frames go on
  to the others as its packet comes, up to 10 ms sooner than the original's 10 ms rounds
 (and every screen with the character list) no longer stop at a black screen on a
  `data/data.txt` that the original reads although its object list is untidy — the list is read as the original reads
  it, word by word, each `id:` with the five words after it whatever the two keywords say, any other word passed
  over (the One Piece mod OPLoS 2.1X, `OPLoS2.1X.exe`, has `fileb:` for `file:` in one record and lines holding a
  lone `%`, `$`, `&` or `*`); and 16-bit pictures (5-5-5, or BI_BITFIELDS masks such as 5-6-5) are drawn, read as 24-bit ones — the
  same mod has two among a stage's layers (`bg/sys/kf/land3.bmp`, `land4.bmp`)
- Windows: a game window that stayed the menu's blue with no picture or text (SDL's GPU renderer, the first one tried,
  opened without an error on the project owner's PC and drew only fills): on Windows the game now tries a renderer
  once as it opens it — a red test picture, opaque and colour-keyed, drawn into the window, into a frame texture and
  through xBRZ, each read back — and passes over one whose pictures do not show (then OpenGL, SDL's default and at
  last the software renderer), or leaves out an xBRZ upscaler that shows nothing; a read SDL cannot make counts as
  shown. `choi.bat` draws with OpenGL unless its `VE` line names a renderer, and starts the game again with its
  usual renderer when OpenGL does not open
- Windows x86 (32-bit) build: the game closed at once, before its window showed (Windows logged 0xc0000409, its
  stack check), wherever it drew with OpenGL — `choi.bat`'s renderer, and the next one tried after a GPU renderer
  that shows nothing: the xBRZ upscaler called OpenGL through plain function pointers, while OpenGL's functions on
  32-bit Windows use the stdcall convention, so each call left the stack off by its arguments. The pointers now
  carry the convention (`OPENLF2_GL_CALL` in `src/adapters/sdl/gl_upscaler.cpp`); x64, arm64 and the other
  platforms have only one
- XOI kit: `spsa.bat` started its processes as `start "…" "spsa.bat" chay1 "<folder>" …`, a line Windows hands to
  `cmd /k`, which drops its first and last quote when it holds more than one pair — so no process ran (in the
  project owner's `D:\…\AI arena` as anywhere) and the tuning stopped at its first round. `spsa.bat`, and to be
  safe in folders with brackets `xoi-hoc.bat` and `dau-nhieu.bat`, now start them as
  `cmd /c call "<the .bat>" <words without quotes>`. `choi.bat` takes any exit code but 0 for a failure — a crash's
  is negative, which `if errorlevel 1` missed, so its window closed without a word — and the kit gains
  `kiem-tra.bat`, which writes why the game does not open on a PC into `kiem-tra.txt` (the game file's build, the
  graphics card, a run without a window, a window with each renderer, Windows' own record of the game's crashes)
- Builds: `dist/collect-licenses.py` tries a dropped or stalled download of a license source again (after 15, 30,
  60 and 120 seconds) instead of failing the build — GitHub's Windows arm64 runner lost ffmpeg.org's archive in the
  last three Windows runs, which marked them failed although x86 and x64 had built
- A mod whose program is made from LF2 1.9 stopped on a black screen ("resource RVA outside backed PE sections",
  package 98): the source release of Naruto: The Setting Dawn, whose `NTSD.exe` is LF2 1.9c's (its files, data and
  pictures outside it). The game read LF2 2.0a's recording key and version from the program, data that LF2 1.9 does
  not have, as it has no recordings: a game pack's program without them now plays, its recordings OpenLF2's own (no
  key, version 0) and so its network games, among players of the same pack. Its menus are LF2 1.9's pictures, laid
  out otherwise in places, so they are drawn as LF2 1.9's program draws them (positions read from its code):
  MENU_CLIP's main menu of three entries, the mode menu's seven entries without "Playback Recording", lower in
  MENU_CLIP3 and higher on the screen, the network page 15 pixels lower, the "Now Loading" box instead of
  MENU_WAIT, no link bar under the control settings or keys line under a replay, on black with the logo whole (the
  mod's own version in it). `base/game/mod_settings.classic_menus` tells them apart by MENU_CLIP5, which only LF2
  2.0a has; a mod's `openlf2.txt` may say `menus = 1.9` or `menus = 2.0`. A mod made from LF2 2.0a plays exactly
  as before (the bench's duels and the menus' traces the same)
- The same mod's moves that change a fighter played otherwise than in its own program (package 99): Sasori's D^J
  left him in his broken puppet instead of coming out of it, Kisame's D^J raised two Shinos instead of his water
  clones, and so for Naruto's fox, Sasuke's curse seal, Deidara and his bird, Hidan and Kakuzu. Its NTSD.exe was
  changed with its team's code tool, whose routines past the end of the code the game now finds there (by their
  code, read statically: `read_executable_patches`) and plays as they do: a frame state 4000-4999 changes the object
  into the record with id state - 4000 in the same frame number, picture offset 0, before the original's test of
  8000-8999 (record state - 8000 at frame 0, offset 140), which it then skips (`frame_rules`); where the hit code
  tests the freezing effects, itr effect 5000-5999 takes effect - 5000 MP from the object hit (Kisame's sword, Shino's
  bugs, Neji) and 6000-6999 puts it in frame effect - 6000 (`combat`). Only a program with those routines plays so:
  any other mod, LF2 and the 2.0a program of Naruto: The Setting Dawn 2.4 (which has neither) as before
- Naruto: The Setting Dawn 2.6 without an `openlf2.txt` (as its team gives it out, package 100) played on LF2's
  794x550, its stages made for its program's 1330x730: Wharf lost the lower part of its ground, where the fighters
  walked out of sight, Akatsuki Cave most of it, on Windows and on the web. A mod's screen is now read off its stages
  when its `openlf2.txt` gives none: when more than half of the stages in `data.txt` reach below the classic screen
  (`zboundary` past 550; the original's deepest, Lion Forest, ends at 517), the screen is as wide as the narrowest of
  those and as deep as the deepest stage (NTSD 2.6: every stage 1330 wide, reaching 540 to 730: 1330x730) — the host
  for the window and the web page's canvas (`stage_screen_size`), the scripts for the match (`mod_settings.screen`).
  Every other mod (Dragon Ball Super, whose one deep stage is a template, One Piece, KT, Hell, Convergence, Sauce's,
  NTSD 2.4 and the source release) keeps the classic screen. Lee On Road on such a screen has its railing's posts
  across it, not to x = 792 only; the bench's status line in `show` (`xem.bat`) is at the bottom of the match
- The same mod's Pain (Deva) charged no MP (package 101, the project owner's clip; since package 58): his chakra
  charge (D+J+A), like every fighter's there, holds an invisible drink and drinks MP from it, but his holds it in
  frame 75, which the drink's file does not have, and OpenLF2 removed an object in a frame its file lacks (a rule of
  its own against objects stuck there for good, One Piece GrandWorld's Enel), so the drink was gone the next tick and
  only the usual MP came back. An item held is kept now: its holder's wpoint sets its frame every tick, and it works
  on in the hand as in the original - Pain (Deva) fills his MP, and Jirobo's absorbing (frame 10) works too. Every
  other mod plays as before (the bench's duels on nine mods the same)
- A network room left a computer seconds behind for good (package 102, the project owner's report: "behind 4.8 s"
  with many XOI players, on a weak computer as on a Xeon that plays alone without a hitch). Alone, a computer that
  manages 27 frames a second instead of 30 plays a little slower, which nobody sees; in a room the frames keep their
  beat, and what it lacks adds up, its own keys acting as late. Two causes: (1) every frame was drawn, and the picture
  costs as much as the frame or more (in a browser without a graphics card far more), so a computer that fell behind
  - a match beginning, its INSANE! players learning their fighters - could never catch up; (2) the room's pacing took
  the frames that came while the computer was busy for late frames from the network, and set the pace that much later,
  sinking back at 7.5 ms a second: the computer ran its frames on time by its own pace, seconds behind the others.
  Now a frame that runs while the next one is due already is not drawn (a picture every 100 ms all the same, 500 ms
  when a second behind and more; `"unshown"` frames, whose sounds still play unless far behind), in a match and on the
  selection screen; a frame read with ten or more waiting before it, or a second past the pace, does not set the pace
  (`room.lua`); the page lets the browser in every 50 ms however busy (it shows the last picture, takes keys and the
  network's messages); "Show FPS" counts the pictures shown. Two pages of one computer in a room, two humans and six
  XOI players on Wharf: behind 20 s as the match began and 43 s after 40 s before, 0.0-0.3 s from the fifth second
  now; with the selection's learning ahead (above), the match begins in time
- A room's host thought for every computer player each frame, however many (package 105, the project owner's room:
  Sasori spamming his puppets in NTSD 2.6's stage 2, the host choppy while the joining computer, which only plays the
  keys, was smooth): every puppet is an INSANE! or XOI player, and thinking for 30 players takes 12.6 ms a frame in
  Lua 5.2 on a fast computer (28 at the longest), two to three times that in a browser, where the host drew fewer
  pictures to keep up. Now the players of the match's slots think every frame and the characters that came into it
  (puppets, a stage's enemies: items 50 and on) take turns, from the one after the last that thought, within 16 ms a
  frame (6 while the host runs 0.1 s late; one at least): those left out hold their keys a frame more on every
  computer, as when keys come late (`smart.remote_keys`, `base/ui/flow`). In a browser, two pages of one computer, six
  XOI players and 24 puppets kept standing: the host's thinking 24.7-28.9 ms a frame before (99 at the longest), 13-16
  now; the same match on both pages frame for frame. (Letting the joining computers think for some players instead
  was weighed: their keys would come a network trip later, freeze with a computer that falls behind or leaves, and
  have them learn the fighters again.)
- NTSD 2.6's Deidara was gone once his D^J had put him on his bird (package 104, the project owner's report), and stayed
  gone when he got off it; Kimimaro in his D^A form too (his second report), 29 of the mod's 39 changes of record. Such
  a change (states 8000-8999) sets the picture offset to 140 (the second colour set of the original's soldiers), as the
  original does, but the bird's pictures go to 34 and Deidara's to 119: the original draws nothing then, or other
  pictures of the record (Rock Lee changed into Might Guy: 31 frames of Guy's other pictures, nothing in the rest), and
  so did OpenLF2. The mod has the sheets of its other changes declared again from 140 (Sasuke's curse seal, the Sound
  Four's) or a second set there (Itachi's, who changes into himself to show it). Now a record shows its pictures at the
  offset only when most of its frames have one there, and a frame without one shows its own (`object_data.picture`);
  what is drawn only, the game plays as before
- NTSD 2.6's hits that find things did nothing (package 106, the project owner's reports): Tobi's second D^J never let
  go of the enemy his first had taken in, who came out only when the time ran out; Sasori's six D-moves with the
  black puppet in hand (D^J, D>J, DvJ, D^A, D>A, DvA) did nothing, and D+J+A left the puppet standing stuck for good;
  Minato's punch near his kunai did not take him onto it. The mod's NTSD.exe plays hits of kinds 800-899 that the
  original lf2.exe has not. As the mod's data uses them (NTSD.exe itself was not opened), a hit of kind 8TM touches the
  records of kind T (0 fighters, 3 attacks) - M 0 any of them, and the toucher then stands on it, M 1 its own team's,
  M 6 its own owner's - and takes the toucher to its frame dvx, harming no one and looking past blinking
  (`combat.detector`, `base/game/combat`). The mod has 1,223 such hits in 84 records, 38 of them characters
  (kinds 801, 806, 830 and 836; NTSD 2.4 has none). Now Tobi's second D^J lets go of the enemy with 60 HP; Sasori's
  puppet moves are the puppet's (D>A its iron sand; D+J+A the charge the mod has for it, the puppet held on guard,
  its MP seemingly from a hit of effect 6030, one of NTSD.exe's own effects, which OpenLF2 does not play: MP comes
  back there only as fast as ever); Minato goes onto his kunai and strikes
- The bench's tools counted a fighter gone from the stage as still standing (package 107, the project owner's report:
  `can-bang.bat` scored the games of NTSD 2.6's Hiruzen(Clone) and Kisame(Clone), clones that go up in smoke when
  struck, as draws). The game takes a character removed for one down and ends the round (`versus_counter`), but
  `balance`, `spsa` and `learn` read the HP of the fighter a game began with, which a removed fighter keeps. Now a side
  is down as the game takes it, in every tool that scores games (`tools/ai-bench/outcome.lua`: no character of its team
  on the stage with HP left), so a fighter down while a character it made fights on (Naruto's clones) is not down yet
  either; the HP a side ends with is its fighter's while on the stage, else what its team stands with. (The rule is the
  bench's own, not the game's: a measure keeps the game's scripts it began with.) Naruto against either clone, 8
  games: 8 draws before, 8 wins now; the two clones, 4 draws, now 2 wins each; the games themselves are the same
- `spsa.bat` given a `<mod>-xoi.zip` kept its numbers apart from the mod's other XOI files (package 108, the project
  owner's report: `spsa.bat` on NTSD2.6-xoi.zip, then `hoc-sau.bat` after it, left the tuned numbers in
  NTSD2.6-xoi-xoi.zip and the brain in NTSD2.6-xoi.zip, no package with both). `spsa.bat` and `xoi-hoc.bat` named a mod
  after its zip file, so a `-xoi.zip` got the folder `xoi-<mod>-xoi` and the package `<mod>-xoi-xoi.zip`, while
  `hoc-sau.bat` drops the `-xoi`: the brain it learned next (`TIEP_HOC_SAU=1`, "on the numbers just tuned") was learned
  without them and packed without them. Now the three share `xoi-<mod>` and update a `<mod>-xoi.zip` given in place
  (the one before kept as `<mod>-xoi-truoc.zip`); a `<mod>-xoi.zip` is passed over only when `<mod>.zip` is there too;
  a folder `xoi-<mod>-xoi` left gives `xoi-<mod>` the files it lacks, so the next run of any of them puts the mod's
  numbers, notes and brain in one package. `xoi-hoc.bat` with a folder `xoi-<mod>` dragged onto it (merge and pack only)
  packs into `<mod>-xoi.zip` when the original zip is gone, and with no training round to merge keeps the notes it has
  (it emptied them, then stopped). The English kit the same (`spsa.bat`, `train.bat`, `brain.bat`); untried on Windows
  here: the scripts follow `hoc-sau.bat`'s own handling of a `-xoi.zip`, line for line where they can
- Two computer players with learned networks could stand off for good (package 111, INSANE! version 53; the project
  owner's clips after his reinforcement learning of NTSD 2.6's 58 fighters): XOI against XOI, Hashirama punched the
  air from standing again and again, a step nearer each time, while Rock Lee walked into the stage's bottom edge. A
  network learns against XOI without one, which comes in sooner or later, and some learned to wait for that:
  Hashirama's punch from standing (his network's A, 0.8 to 0.99 likely, whatever the distance) waits for the enemy to
  walk into it, and Lee's walk down (0.87) kept him at the edge. Against a fighter that does not come - another
  network, a player standing still - nothing ended it: Hashirama against a Lee that never moves played both games to
  the bench's limit. Now when no blow has passed between a fighter and its target for 189 frames, about 6 seconds, the
  network stands aside and XOI alone decides until the next blow (`smart.rl_kit.standoff`); the blows are watched
  every frame (`smart.rl_kit.watch`: the two losing more than 8 HP between frames), as XOI's own count stands still in
  the frames its decision leaves early - Konan as the angel kept trying to leave her stance by the stage's edge for a
  minute while her network's keys kept her in it. `tools/ai-bench/rl.lua` does the same, so that the learning job's
  checks still play the game's games (the same 24 games of Hashirama and of Lee, one by one). His 58 networks, XOI
  against XOI: Hashirama against seven fighters, the frames 10 seconds and more after a blow 26,173 of 53,118 and 3
  games of 14 to the limit before, 391 of 29,510 and none now; six other pairs 9,177 of 25,396 (one game to the
  limit), none now; Hashirama beats the Lee that never moves in both games. Against XOI without a network the networks
  keep most of their gain: the learning job's check, the same 30 games for each of the 58, 14.5 points in 100 games
  more than XOI alone and 65 games of 1,740 to the limit before, 12.6 and 7 now (XOI alone 5); eight fighters in the
  game, 78 games each against XOI without a network: 431 won and 189 lost before, 399 and 224 now, 316 and 304 without
  networks. A network learned before this package needs no new learning; a fighter learning still keeps the rule of
  the scripts it began with (`hoc-tang-cuong\<fighter>\scripts`) until that folder is deleted
- A heavy item in hand with the target less than 6 pixels to either side was held for good (package 111, found with
  the entry above): the throw waits for the fighter to face its target, and a turn toward a target so close is left
  alone (a pixel either side would turn it round every frame) - Yamato and Hashirama, a log each, stood back to back 5
  pixels apart for 7,700 frames. It is thrown at once now. Without networks the game plays as package 110 but for
  that: six mods the same frame by frame, Convergence's second game changed by it

## [1.1.2] - 2026-10-26

### Changed
- The web version can be played directly: the original game is downloaded when you press play, no manual download needed

### Fixed
- Fusion: a fighter merges with at most one partner per frame, as in the original game
- Stage change: followers that have already left still count toward the limit of two per group, as in the original game

## [1.1.1] - 2026-10-18

### Added
- A fast-forward button in the top left corner of the on-screen gamepad, like the pause button on the right (it is F5)
- Escape or the back button during a fight asks "Leave the fight?" (a dialog like the exit question) and leaves like F4 on confirmation

### Changed
- Fast-forward always overlaps the simulation with rendering, whatever the draw time

### Fixed
- Typing into text fields (names, recording info, network address) on Android and iOS: Backspace and Enter taps of the soft keyboard are no longer lost, and typed characters keep their case
- Android: coming back to the app no longer leaves a black screen: the renderer is opened anew once the window surface is back (also after a lost graphics device on other platforms)

## [1.1.0] - 2026-10-17

### Added
- Windows installer (Inno Setup, English, German, Chinese) replaces the zip: optional download of the original game installer, `.lfr` file type registration, Start menu entry and uninstaller
- Language option (default, english, chinese, german): translated text is drawn with bundled TrueType fonts through SDL3_ttf, rendered once per text and cached; the default language keeps the bitmap font
- Font antialiasing option, shown when a translated language is selected
- Translation system for scripts (`i18n.tr`, one module per language) and a text draw command for the host
- Translated languages also replace the text baked into the original's menu bitmaps; `english` shows only the English part of the original's bilingual strings
- The open-file dialog for recordings, the desktop entry, the AppStream metadata and the MIME type description are translated (German, Traditional Chinese)
- Alt+Enter switches between fullscreen and window at any time (also in the setup dialogs), without any other action

### Changed
- The summary screen ends with a fresh attack or jump press of any player or a controller's south button, like the demo, so it also works in replays
- A window that leaves the maximized or fullscreen state returns to the original resolution instead of its previous size
- Without `--renderer`, xBRZ upscaling is looked for in the SDL_GPU renderer, then in OpenGL, before settling for the system's default renderer, so it is offered on Windows machines whose GPU renderer cannot run it
- Automatically overlap live simulation with rendering when the frame budget is exceeded, returning to current-frame rendering when there is enough headroom; fall back to synchronous execution when threads are unavailable
- Reduced Lua/C++ frame overhead by sending drawing, audio and control commands in one typed opcode batch
- Reduced sound scaling work with a bounded cache of volume/pan variants and faster sample rounding

## [1.0.0] - 2026-10-17

### Added
- Drag and drop `.lfr` recordings onto the launch or title menu to play them
- Open `.lfr` recordings directly from the command line or Linux file managers, with file type registration; F4 or leaving the result screen closes the application when opened this way
- Support for the alternative `lf2_v20a_Setup.exe` installer in native and browser builds, with SHA-256 verification and automatic discovery in the configuration directory
- Exit confirmation on Escape or Android's back button, controllable with keyboard, gamepad, mouse and touch
- Links to the original authors' sites in the launch menu credits
- HP bar flash while healing and remaining-lives labels above enemies, as in the original
- Demo can be ended at any time with attack from any controller or the on-screen controls

### Changed
- Reduced simulation work in crowded fights by skipping impossible collision pairs while preserving hit order and cooldown timing
- Reduced sound playback processing by reusing scaled audio buffers and bypassing scaling when no volume or pan adjustment is needed
- The expanded battlefield scrolls a window of the full screen width across the stage or the open stage section, so the stage edge is the screen edge; backgrounds continue past their pictures without scaling
- Web build uses SDL 3.4 and follows the screen size when entering fullscreen or rotating a phone
- Credits are shown on four lines
- Text colours of the scoreboard, stage and battle status lines, recording and volume messages, battle setup and control settings match the original; battle strategy lines use the team fonts

### Fixed
- Letterbox bars painted black over the picture's colours and the on-screen controls on the web
- Team order markers drawn away from the player in the expanded battlefield
- Status and text under bosses and the Stage mode scoreboard result

## [0.9.4] - 2026-10-12

### Added
- Subtle version and Git revision label on the launch menu

### Changed
- Reduced CPU work and allocations in battle simulation, collision detection, AI and rendering snapshots

### Fixed
- Weapon targeting after its holder is removed, preserving original replay behavior
- Julian and Firzen MP regeneration when HP is negative
- Stage reserve lives for recruited allies when all players are defeated
- Projectiles and effects drawing outside the battlefield

## [0.9.3] - 2026-10-11

### Added
- Optional expanded battlefield layout with support for parallax backgrounds
- Desktop window size, position and maximized state are saved and restored before showing the window; Wayland controls positioning

### Changed
- Semi-transparent on-screen controls, with no overlapping diagonal highlights on the digipad
- Options menu adjusts its layout to the available settings
- High-density rendering enabled across platforms
- Updated credits, website links and development notice
- TLS certificate verification disabled for installer downloads; installer SHA-256 verification remains enabled

### Fixed
- Keyboard and gamepad access to website links and the recording folder
- Recording help and special move links
- iOS pause button in widescreen, info bar and application exit
- Template background loading with incomplete BMP palettes
- Compiler signedness warnings; compiler warnings are now treated as errors

## [0.9.2] - 2026-10-10

### Fixed
- Black sprites with the OpenGL ES renderer
- On-screen gamepad is now also hidden when mouse force mode is active
- Launch script for ROCKNIX

## [0.9.1] - 2026-10-02

### Added
- On-screen gamepad (digipad): configurable, drawn as an overlay (also in the letterboxed area), enabled by default and larger
- On-screen special buttons and a pause button
- Touch tolerance for on-screen controls
- Support for multiple screen orientations
- Flatpak packaging
- Portmaster build

### Changed
- Linear filter is now the default (and fixed)
- All options are now shown in the config

## [0.9.0] - 2026-09-28

- Initial release
