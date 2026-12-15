// SPDX-License-Identifier: MIT
//
// The text controls (dist/pages/agent.js, package 113): the game's words read (scripts/base/ui/page_view.lua's
// messages), the page's commands numbered and kept, the page's text for the game shared with the Gemini panel's
// orders, and keys named as player 1's.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

const repository = path.join(__dirname, '..', '..', '..');
const agent = require(path.join(repository, 'dist', 'pages', 'agent.js'));

test('the game\'s words: screen, lines, buttons, keys, the fighters to choose', () => {
  const view = agent.parseView([
    'view 1', 'screen characters', 'title Character selection, VS mode',
    'line Slot 5 (you): gemini, choosing a fighter: Davis.', 'line Your slot: Left and Right choose a fighter.',
    'button OK', 'button Cancel (leave the room)', 'keys 104 98 100 102 101 96 107', 'ask name', 'ask fighter 24',
    'fighters 0:Random|3:Deep|24:Davis', 'pressing 4', 'note Choosing Davis: 1 presses.',
  ].join('\n'));
  assert.equal(view.screen, 'characters');
  assert.equal(view.title, 'Character selection, VS mode');
  assert.deepEqual(view.lines, ['Slot 5 (you): gemini, choosing a fighter: Davis.', 'Your slot: Left and Right choose a fighter.']);
  assert.deepEqual(view.buttons, ['OK', 'Cancel (leave the room)']);
  assert.deepEqual(view.keys, [104, 98, 100, 102, 101, 96, 107]);
  assert.equal(view.askName, true);
  assert.equal(view.askRoom, false);
  assert.equal(view.fighter, 24);
  assert.deepEqual(view.fighters, [{ position: 0, name: 'Random' }, { position: 3, name: 'Deep' }, { position: 24, name: 'Davis' }]);
  assert.equal(view.pressing, 4);
  assert.equal(view.note, 'Choosing Davis: 1 presses.');
  assert.equal(agent.parseView('frame 12 width 1600\nf 0 1 1 0 500 500 200 300 400 0 R standing 0 4 Davis'), null,
    'Gemini\'s report is not this panel\'s');
  assert.equal(agent.parseView(null), null);
});

test('commands: numbered, one a line, the last twelve kept', () => {
  const published = [];
  const commands = new agent.Commands((text) => published.push(text));
  assert.equal(commands.send('click', 'Network Game'), 1);
  assert.equal(published.at(-1), 'ui 1 click Network Game');
  commands.send('keys', 'f2,_2,r2,_2,c2');
  commands.send('name', 'gem\nini');
  assert.equal(published.at(-1), 'ui 1 click Network Game\nui 2 keys f2,_2,r2,_2,c2\nui 3 name gem ini');
  for (let index = 0; index < 20; index += 1) commands.send('stop');
  const lines = published.at(-1).split('\n');
  assert.equal(lines.length, 12);
  assert.equal(lines[0], 'ui 12 stop');
  assert.equal(lines.at(-1), 'ui 23 stop');
});

test('the page\'s text for the game: the Gemini orders and the commands side by side, its number moving', () => {
  const page = {};
  const plan = agent.pagePlan(page);
  assert.equal(agent.pagePlan(page), plan, 'one for the page');
  assert.equal(page.OpenLF2AiPlan, '');
  assert.equal(page.OpenLF2AiPlanSeq, 0);
  plan.set('ui', 'ui 1 click START');
  assert.equal(page.OpenLF2AiPlan, 'ui 1 click START');
  assert.equal(page.OpenLF2AiPlanSeq, 1);
  plan.set('orders', 'order 10 11 attack 0');
  assert.equal(page.OpenLF2AiPlan, 'order 10 11 attack 0\nui 1 click START');
  plan.set('orders', 'order 10 11 attack 0');
  assert.equal(page.OpenLF2AiPlanSeq, 2, 'the same text: no new number');
  plan.set('orders', '');
  assert.equal(page.OpenLF2AiPlan, 'ui 1 click START');
  assert.equal(page.OpenLF2AiPlanSeq, 3);
});

test('keys named by their place on the keyboard, as player 1\'s when they are', () => {
  const keys = [104, 98, 100, 102, 101, 96, 107];
  // The number pad with Num Lock off: the key says Clear, the place is still Numpad5 (player 1's Attack).
  assert.equal(agent.keyCode({ code: 'Numpad5', key: 'Clear', keyCode: 12 }), 101);
  assert.equal(agent.keyName({ code: 'Numpad5', key: 'Clear', keyCode: 12 }, keys), "Numpad5 (player 1's Attack)");
  assert.equal(agent.keyName({ code: 'NumpadAdd', key: '+', keyCode: 107 }, keys), "+ (player 1's Defend)");
  assert.equal(agent.keyName({ code: 'KeyJ', key: 'j', keyCode: 74 }, keys), 'J');
  assert.equal(agent.keyName({ code: 'KeyJ', key: 'j', keyCode: 74 }, [87, 83, 65, 68, 74, 76, 75]), "J (player 1's Attack)");
  assert.equal(agent.keyCode({ code: 'ArrowUp', key: 'ArrowUp' }), 38);
  assert.equal(agent.keyCode({ code: 'F4', key: 'F4' }), 115);
  assert.equal(agent.keyName({ code: 'Space', key: ' ', keyCode: 32 }, null), 'Space');
});

test('the key buttons hold player 1\'s letters, a frame count each', () => {
  for (const row of agent.KEYS) {
    for (const [label, words, steps] of row) {
      assert.ok(label && words, label);
      assert.match(steps, /^([udlrcbf_]+\d{1,2})(,[udlrcbf_]+\d{1,2})*$/, label);
    }
  }
});
