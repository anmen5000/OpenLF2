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
  commands.send('keys', 'f3,r3,c3');
  commands.send('name', 'gem\nini');
  assert.equal(published.at(-1), 'ui 1 click Network Game\nui 2 keys f3,r3,c3\nui 3 name gem ini');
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

test('the action queue: moves, keys, walks, runs and waits as key steps; > and < left to the game', () => {
  const steps = (text) => {
    const parsed = agent.parseQueue(text);
    assert.equal(parsed.error, undefined, parsed.error);
    return parsed.steps;
  };
  assert.equal(steps('D>A'), 'f3,>3,c3');
  assert.equal(steps('d<j'), 'f3,<3,b3');
  assert.equal(steps('D^J, DvA, DVA'), 'f3,u3,b3,f3,d3,c3,f3,d3,c3');
  assert.equal(steps('D→A, D←J, D↑A, D↓J'), 'f3,r3,c3,f3,l3,b3,f3,u3,c3,f3,d3,b3');
  assert.equal(steps('DJA'), 'f3,b3,c3');
  assert.equal(steps('attack 3'), 'c3,_3,c3,_3,c3,_3');
  assert.equal(steps('A x2'), 'c3,_3,c3,_3');
  assert.equal(steps('a*2'), 'c3,_3,c3,_3');
  assert.equal(steps('A'), 'c3,_3');
  assert.equal(steps('jump'), 'b3,_23');
  assert.equal(steps('D'), 'f3');
  assert.equal(steps('defend 500'), 'f15');
  assert.equal(steps('walk_left 500'), 'l15');
  assert.equal(steps('walk left 1000'), 'l30');
  assert.equal(steps('right'), 'r15');
  assert.equal(steps('walk_forward 300; walk_back 300'), '>9,<9');
  assert.equal(steps('wait 600'), '_18');
  assert.equal(steps('walk_up 30, wait 0'), 'u3,_3', 'shorter than the game can see: 3 frames');
  assert.equal(steps('wait 4000'), '_90,_30');
  assert.equal(steps('run_right'), 'r3,_3,r3');
  assert.equal(steps('run_left 600'), 'l3,_3,l3,_18,r3');
  assert.equal(steps('run_forward 300'), '>3,_3,>3,_9,<3');
  assert.equal(steps('dash_right'), 'r3,_3,r3,_5,b3');
  assert.equal(steps('run_attack_left'), 'l3,_3,l3,_7,c3');
  assert.equal(steps('jump_attack, jump attack'), 'b3,_5,c3,b3,_5,c3');
  assert.equal(steps('face_left, turn_right'), 'l3,r3');
  // The user's example.
  assert.equal(steps('D^J, wait 600, D>J, walk_left 500, D>A'),
    'f3,u3,b3,_18,f3,>3,b3,l15,f3,>3,c3');
  const parsed = agent.parseQueue('walk_right 400,\n attack 3; D>A');
  assert.deepEqual(parsed.actions.map((a) => a.text), ['walk_right 400', 'attack 3', 'D>A']);
  assert.equal(parsed.frames, 12 + 18 + 9);
});

test('presses and gaps last 3 frames, so that a match reading keys every other frame sees them; runs in time', () => {
  const lists = agent.KEYS.flat().map(([label, , steps]) => [label, steps]);
  for (const text of ['D>A', 'DJA', 'attack 3', 'jump 2', 'jump_attack', 'run_left', 'dash_right', 'run_attack_back',
    'face_left', 'run_right 400', 'D', 'defend 300', 'walk_up 100']) lists.push([text, agent.parseQueue(text).steps]);
  for (const [label, text] of lists) {
    for (const step of text.split(',')) assert.ok(Number(/\d+$/.exec(step)[0]) >= 3, `${label}: ${step}`);
    // A run (a direction, none, the same direction): its second press within 10 frames of the first.
    const steps = text.split(',');
    for (let index = 0; index + 2 < steps.length; index += 1) {
      const [first, gap, second] = steps.slice(index, index + 3);
      if (/^[lr<>]\d+$/.test(first) && /^_\d+$/.test(gap) && first[0] === second[0]) {
        assert.ok(Number(first.slice(1)) + Number(gap.slice(1)) <= 7, `${label}: ${first},${gap},${second}`);
      }
    }
  }
});

test('the action queue: what it does not know, and too long a one, are not run', () => {
  assert.match(agent.parseQueue('').error, /empty/);
  assert.match(agent.parseQueue('walk_left 500, fly 3').error, /Action 2, "fly 3"/);
  assert.match(agent.parseQueue('D>>A').error, /Action 1/);
  assert.match(agent.parseQueue('wait 31000').error, /Too long/);
  assert.match(agent.parseQueue(Array(130).fill('A').join(',')).error, /Too long: .* 260 key steps/);
  assert.equal(agent.parseQueue(Array(60).fill('A').join(',')).error, undefined);
  // Every step a letter the game knows (u d l r c b f, _, > <) and 1 to 90 frames.
  for (const text of ['D>A', 'run_back 200', 'wait 9000', 'defend 2000', 'walk_up 100']) {
    const parsed = agent.parseQueue(text);
    for (const step of parsed.steps.split(',')) {
      assert.match(step, /^[udlrcbf_<>]+\d+$/, `${text}: ${step}`);
      const frames = Number(/\d+$/.exec(step)[0]);
      assert.ok(frames >= 1 && frames <= 90, `${text}: ${step}`);
    }
  }
});

test('the view says which command the game has taken, and the frames still to press', () => {
  const view = agent.parseView('view 1\nscreen match\ntitle VS mode match\npressing 7 64\ndone 12');
  assert.equal(view.pressing, 7);
  assert.equal(view.pressingFrames, 64);
  assert.equal(view.done, 12);
});
