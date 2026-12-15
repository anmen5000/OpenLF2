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
// land.
(function (root) {
  'use strict';

  const STORAGE = 'openlf2-agent-open';
  const KEEP = 12; // commands kept in the page's text (the game reads it every frame)
  const ACTIONS = ['Up', 'Down', 'Left', 'Right', 'Attack', 'Jump', 'Defend'];
  // The key buttons: label, what a screen reader or an agent is told, and the key steps (letters u d l r c b f, _ for
  // none, each with the frames it is held; a frame is 1/30 s).
  const KEYS = [
    [['Up', 'Up', 'u3'], ['Down', 'Down', 'd3'], ['Left', 'Left', 'l3'], ['Right', 'Right', 'r3'],
      ['Attack', 'Attack', 'c3'], ['Jump', 'Jump', 'b3'], ['Defend', 'Defend', 'f3']],
    [['Walk left', 'Walk left for half a second', 'l15'], ['Walk right', 'Walk right for half a second', 'r15'],
      ['Walk up', 'Walk up (into the screen) for half a second', 'u15'],
      ['Walk down', 'Walk down (out of the screen) for half a second', 'd15'],
      ['Run left', 'Run left (Left twice)', 'l2,_2,l2'], ['Run right', 'Run right (Right twice)', 'r2,_2,r2']],
    [['Attack ×3', 'Attack three times', 'c2,_4,c2,_4,c2'],
      ['Jump attack', 'Jump, then Attack in the air', 'b2,_6,c2'],
      ['Defend ½ s', 'Defend for half a second', 'f15']],
    [['D→A', 'Special move: Defend, Right, Attack', 'f2,_2,r2,_2,c2'],
      ['D←A', 'Special move: Defend, Left, Attack', 'f2,_2,l2,_2,c2'],
      ['D↑A', 'Special move: Defend, Up, Attack', 'f2,_2,u2,_2,c2'],
      ['D↓A', 'Special move: Defend, Down, Attack', 'f2,_2,d2,_2,c2'],
      ['D→J', 'Special move: Defend, Right, Jump', 'f2,_2,r2,_2,b2'],
      ['D←J', 'Special move: Defend, Left, Jump', 'f2,_2,l2,_2,b2'],
      ['D↑J', 'Special move: Defend, Up, Jump', 'f2,_2,u2,_2,b2'],
      ['D↓J', 'Special move: Defend, Down, Jump', 'f2,_2,d2,_2,b2']],
  ];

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
      pressing: 0, fighter: null, fighters: [] };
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
      else if (kind === 'pressing') view.pressing = Number(rest) || 0;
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

  const api = { parseView, pagePlan, Commands, keyName, keyCode, KEYS };
  if (typeof module === 'object' && module.exports) {
    module.exports = api; // tests
    return;
  }

  const commands = new Commands((text) => pagePlan(root).set('ui', text));
  let view = null; // the game's last message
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

  // Text set only when it changes: the panel moves when the game does, not on every message.
  function setText(element, text) {
    if (element.textContent !== text) element.textContent = text;
  }

  function render() {
    if (!panel || !view) return;
    const $ = (id) => panel.querySelector('#' + id);
    if (!shown.running) {
      shown.running = true;
      for (const button of panel.querySelectorAll('.agent-keys button')) button.disabled = false;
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
    setText($('agent-pressing'), view.pressing ? `Keys still to press: ${view.pressing} steps.` : '');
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
    for (const button of panel.querySelectorAll('[data-keys]')) {
      button.addEventListener('click', () => {
        commands.send('keys', button.dataset.keys);
        status(`Pressed ${button.getAttribute('aria-label')}.`);
      });
    }
    $('agent-stop').addEventListener('click', () => {
      commands.send('stop');
      status('Stopped the keys still to press.');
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
