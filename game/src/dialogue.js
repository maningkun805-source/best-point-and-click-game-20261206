// Dialogue: a queue of {speaker, text} lines shown one at a time in the
// bottom bar, with a typewriter reveal the player can click to finish.
// The gull's lines change with what the player has already done — she remembers.
import { sfx } from './audio.js';

let queue = [];
let current = null;
let shown = 0;
let typing = false;
let onDone = null;

const bar = () => document.getElementById('dialogue');
const speakerEl = () => document.getElementById('speaker');
const lineEl = () => document.getElementById('line');
const statusEl = () => document.getElementById('status');

export function say(lines, done) {
  queue = lines.slice();
  onDone = done || null;
  nextLine();
}

export function isTalking() { return current !== null || queue.length > 0; }

// Advance: finish the typewriter, or move to the next line.
export function advanceDialogue() {
  if (!current) return;
  if (typing) { shown = current.text.length; renderLine(); typing = false; return; }
  nextLine();
}

function nextLine() {
  if (queue.length === 0) {
    current = null;
    bar().hidden = true;
    const done = onDone;
    onDone = null;
    if (done) done();
    return;
  }
  current = queue.shift();
  shown = 0;
  typing = true;
  bar().hidden = false;
  speakerEl().textContent = current.speaker;
  statusEl().textContent = `${current.speaker}: ${current.text}`;
  renderLine();
}

function renderLine() {
  lineEl().textContent = current.text.slice(0, shown);
}

// Called every animation frame: reveals the line a few characters at a time.
export function tickDialogue() {
  if (current && typing) {
    shown += 1;
    if (shown >= current.text.length) { shown = current.text.length; typing = false; }
    renderLine();
  }
}

// --- The scripted lines. Every line is original to this game. ---

export function gullLines(state) {
  if (state.traded) {
    return [
      { speaker: 'Gull', text: 'The gull puffs her chest out proudly. She has a brass button now, and you have the key. A fair trade, she seems to say.' },
    ];
  }
  if (!state.metGull) {
    state.metGull = true;
    sfx.caw();
    return [
      { speaker: 'Gull', text: 'KRAA! The gull hops between you and her nest, wings half spread. Something glints in the twigs — a rusty key.' },
      { speaker: 'Mira', text: 'Easy, friend. I only want the key. The lamp is dark and a ship is coming. What would you take for it?' },
      { speaker: 'Gull', text: 'She pecks at your coat pocket, right where the brass button sits. Gulls love shiny things.' },
    ];
  }
  return [
    { speaker: 'Gull', text: 'The gull eyes your pockets. She wants something shiny for the key — something that catches the last of the sun.' },
  ];
}

export function doorLines(state) {
  if (state.doorOpen) {
    return [{ speaker: 'Mira', text: 'The door stands open. Inside, on the keeper\u2019s shelf: a can of lamp oil and a box of matches.' }];
  }
  if (state.doorUnlocked) {
    return [{ speaker: 'Mira', text: 'Unlocked. The door just needs a push.' }];
  }
  return [
    { speaker: 'Mira', text: 'Locked tight. A note is pinned to the door, in the keeper\u2019s hand: \u201cKey\u2019s with the gull. She likes shiny things. \u2014 Tam.\u201d' },
    { speaker: 'Mira', text: 'Tam is gone, then. And the lamp is dark. I\u2019d better do what the note says.' },
  ];
}

export function lampLines(state) {
  if (state.lampLit) return [{ speaker: 'Mira', text: 'The lamp burns bright. The beam sweeps the fog, and out at sea, a horn answers.' }];
  if (state.lampOiled) return [{ speaker: 'Mira', text: 'The lamp is full of oil. It only needs a flame now — the matches from the keeper\u2019s shelf.' }];
  return [{ speaker: 'Mira', text: 'The great lamp is dark and dry as bone. No oil, no flame — and a ship out there in the fog.' }];
}

export function boatLines() {
  return [
    { speaker: 'Mira', text: 'Tam\u2019s rowboat, pulled up above the tide line. He must have left in a hurry — his oars are still shipped.' },
    { speaker: 'Mira', text: 'Out past the breakers, a shape moves in the fog. The supply ship. It cannot see the rocks without the light.' },
  ];
}

export function letterLines() {
  return [
    { speaker: 'Mira', text: 'The letter I carried all the way from the mainland: \u201cTo Tam, keeper of Gullrock. The winter stores sail with the tide. Keep the light.\u201d' },
    { speaker: 'Mira', text: 'Keep the light. That is the whole job, really.' },
  ];
}
