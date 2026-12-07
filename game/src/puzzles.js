// Puzzles: what happens when Mira arrives at a hotspot, with or without an
// inventory item in hand. The chain is story-driven, not combine-everything:
// the gull trades the key for something shiny, the key opens the door, the
// keeper's stores fill and light the lamp. One ending: the light is lit.
import { say, gullLines, doorLines, lampLines, boatLines, letterLines } from './dialogue.js';
import { renderInventory } from './inventory.js';
import { sfx } from './audio.js';

export function useHotspot(state, hotspot, onWin) {
  const item = state.selectedItem;
  switch (hotspot.id) {
    case 'nest': return useNest(state, item);
    case 'door': return useDoor(state, item);
    case 'lamp': return useLamp(state, item, onWin);
    case 'boat': say(boatLines()); return;
    case 'oilcan': return takeOil(state);
    case 'matches': return takeMatches(state);
    default: return;
  }
}

function useNest(state, item) {
  if (state.traded) { say(gullLines(state)); return; }
  if (item === 'button') {
    state.inventory = state.inventory.filter((id) => id !== 'button');
    state.inventory.push('key');
    state.selectedItem = 'key';
    state.traded = true;
    renderInventory(state);
    sfx.caw();
    sfx.jingle();
    say([
      { speaker: 'Gull', text: 'The gull snatches the brass button, turns it in the sun, and — satisfied — hops aside. There it is: the rusty key, in the nest.' },
      { speaker: 'Mira', text: 'Got it. The Rusty Key. Now the lighthouse door.' },
    ]);
    return;
  }
  if (item) {
    say([{ speaker: 'Mira', text: 'The gull glances at it and looks away. Not shiny enough, apparently.' }]);
    return;
  }
  say(gullLines(state));
}

function useDoor(state, item) {
  if (state.doorOpen) { say(doorLines(state)); return; }
  if (item === 'key') {
    state.doorUnlocked = true;
    state.doorOpen = true;
    sfx.creak();
    say([
      { speaker: 'Mira', text: 'The key turns with a rusty groan — and the door swings open. The keeper\u2019s shelf is right there: lamp oil and matches.' },
      { speaker: 'Mira', text: 'Take them both. The lamp needs oil first, then a flame.' },
    ]);
    return;
  }
  if (item === 'letter') {
    say([{ speaker: 'Mira', text: 'I slide the letter under the door. Nothing. No one is home — Tam is gone, and the lamp is my job now.' }]);
    return;
  }
  if (item) {
    say([{ speaker: 'Mira', text: 'That won\u2019t open a locked door.' }]);
    return;
  }
  sfx.locked();
  say(doorLines(state));
}

function useLamp(state, item, onWin) {
  if (state.lampLit) { say(lampLines(state)); return; }
  if (item === 'oil' && !state.lampOiled) {
    state.lampOiled = true;
    state.inventory = state.inventory.filter((id) => id !== 'oil');
    state.selectedItem = null;
    renderInventory(state);
    sfx.pour();
    say([
      { speaker: 'Mira', text: 'Glug, glug. The lamp drinks the oil until it is full. Now — a flame.' },
    ]);
    return;
  }
  if (item === 'matches' && state.lampOiled) {
    state.lampLit = true;
    state.won = true;
    state.inventory = state.inventory.filter((id) => id !== 'matches');
    state.selectedItem = null;
    renderInventory(state);
    sfx.ignite();
    sfx.horn();
    sfx.win();
    say([
      { speaker: 'Mira', text: 'The wick catches — and the great lamp wakes. Light pours out over the fog, and far at sea, the ship answers with its horn.' },
    ], () => { if (onWin) onWin(); });
    return;
  }
  if (item === 'matches' && !state.lampOiled) {
    say([{ speaker: 'Mira', text: 'A match would only burn a dry wick. The lamp needs oil first — the keeper\u2019s can, inside the lighthouse.' }]);
    return;
  }
  if (item) {
    say([{ speaker: 'Mira', text: 'That won\u2019t help the lamp.' }]);
    return;
  }
  say(lampLines(state));
}

function takeOil(state) {
  state.hasOil = true;
  state.inventory.push('oil');
  renderInventory(state);
  sfx.jingle();
  say([
    { speaker: 'Mira', text: 'A can of whale oil, still full. Tam kept his stores in order, wherever he went.' },
    { speaker: 'Mira', text: 'The lamp takes oil first. Then it will want a flame.' },
  ]);
}

function takeMatches(state) {
  state.hasMatches = true;
  state.inventory.push('matches');
  renderInventory(state);
  sfx.jingle();
  say([
    { speaker: 'Mira', text: 'A box of matches, dry as a bone. Good — a damp box would have ended this story.' },
  ]);
}

// Using an inventory item on itself, or on empty ground: Mira reads the letter,
// otherwise a gentle nudge. The letter is the story's heart, so it gets lines.
export function useItemAlone(state, itemId) {
  if (itemId === 'letter') { say(letterLines()); return; }
  const names = { button: 'the brass button', key: 'the rusty key', oil: 'the lamp oil', matches: 'the matches' };
  say([{ speaker: 'Mira', text: `Just ${names[itemId] || 'that'}. It wants to be used on something, not waved about.` }]);
}
