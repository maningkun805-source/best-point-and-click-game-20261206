// The Last Light of Gullrock — bootstrap and game loop.
// Mira, a letter-carrier, reaches Gullrock Lighthouse at dusk to find the keeper
// gone and the lamp dark. Talk to the gull, trade for the key, open the door,
// take the oil and the matches, and light the lamp before the ship reaches the rocks.
import { freshState, objectiveLine } from './state.js';
import { renderFrame } from './render.js';
import { stepMira } from './character.js';
import { attachInput } from './input.js';
import { renderInventory } from './inventory.js';
import { useHotspot, useItemAlone } from './puzzles.js';
import { tickDialogue, isTalking, say } from './dialogue.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const objectiveEl = document.getElementById('objective');
const endingEl = document.getElementById('ending');
const endingTextEl = document.getElementById('ending-text');

let state = freshState();

function showEnding() {
  endingTextEl.textContent =
    'The beam sweeps the fog, the ship turns for safe water, and somewhere below, ' +
    'the gull settles on her nest with a brass button that catches the light. ' +
    'Mira tucks the delivered letter into her satchel. The light is kept.';
  endingEl.hidden = false;
  objectiveEl.textContent = objectiveLine(state);
}

function resetGame() {
  // Mutate in place: attachInput closes over this same object.
  Object.assign(state, freshState());
  endingEl.hidden = true;
  objectiveEl.textContent = objectiveLine(state);
  renderInventory(state);
  say([
    { speaker: 'Mira', text: 'Gullrock Lighthouse, at dusk. The lamp is dark, the keeper is gone, and a ship is coming through the fog. I carry the letter — and the job, it seems.' },
  ]);
}

const input = attachInput(canvas, state, { renderInventory: () => renderInventory(state) });

document.getElementById('again').addEventListener('click', () => {
  sfx.click();
  resetGame();
});

// Clicking an inventory slot while another item is held does nothing extra;
// double-clicking the stage with an item selected uses it on the ground.
canvas.addEventListener('dblclick', () => {
  if (state.selectedItem && !isTalking()) useItemAlone(state, state.selectedItem);
});

// The loop: walk Mira, fire the pending hotspot use on arrival, tick the
// typewriter, sweep the beam, and paint one frame. dt is clamped so a slow
// frame never teleports her.
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const wasMoving = state.mira.moving;
  stepMira(state.mira, dt);
  if (wasMoving && state.mira.moving && Math.floor(state.mira.step * 10) !== Math.floor((state.mira.step - dt) * 10)) {
    // A soft footstep on every other stride.
    if (Math.floor(state.mira.step * 5) % 2 === 0) sfx.step();
  }
  // Fire the pending hotspot use whenever Mira is standing still with one
  // waiting — including when she was already at the stand point and never
  // had to walk, so the action cannot be lost.
  if (!state.mira.moving) {
    const pending = input.takePending();
    if (pending) useHotspot(state, pending.hotspot, showEnding);
  }
  tickDialogue();
  if (state.lampLit) {
    state.beamTime += dt;
    state.beamAngle = -0.9 + 0.55 * Math.sin(state.beamTime * 0.5);
  }
  objectiveEl.textContent = objectiveLine(state);
  renderFrame(ctx, state, now);
  requestAnimationFrame(loop);
}

// Opening line: the game starts talking as soon as it loads.
renderInventory(state);
say([
  { speaker: 'Mira', text: 'Gullrock Lighthouse, at dusk. The lamp is dark, the keeper is gone, and a ship is coming through the fog. I carry the letter — and the job, it seems.' },
]);

// A small handle for play-testing in the browser console; harmless in play.
window.__game = {
  get state() { return state; },
  reset: resetGame,
};

requestAnimationFrame(loop);
