// Input: mouse and keyboard, and the cursor that says what answers back.
// Clicking a hotspot sends Mira walking there; the action fires the moment she
// arrives, so walking and using answer at once. Tab cycles hotspots, Enter uses
// the focused one, arrows walk, 1-5 pick up an inventory item, Esc steps back.
import { hotspotAt, hotspotLabel, hotspots } from './hotspots.js';
import { isTalking, advanceDialogue } from './dialogue.js';
import { selectSlot } from './inventory.js';
import { sfx, toggleMute } from './audio.js';

export function attachInput(canvas, state, hooks) {
  const tooltip = document.getElementById('tooltip');
  let pending = null; // { hotspot } waiting for Mira to arrive

  function toStage(ev) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((ev.clientX - rect.left) / rect.width) * 1280,
      y: ((ev.clientY - rect.top) / rect.height) * 720,
    };
  }

  function walkTo(x, y) {
    state.mira.targetX = Math.max(40, Math.min(1240, x));
    state.mira.targetY = Math.max(520, Math.min(700, y));
  }

  canvas.addEventListener('click', (ev) => {
    if (isTalking()) { advanceDialogue(); return; }
    const p = toStage(ev);
    const h = hotspotAt(state, p.x, p.y);
    if (h) {
      pending = { hotspot: h };
      walkTo(h.standX, h.standY);
      sfx.click();
      return;
    }
    pending = null;
    walkTo(p.x, p.y);
    sfx.step();
  });

  canvas.addEventListener('mousemove', (ev) => {
    const p = toStage(ev);
    const h = hotspotAt(state, p.x, p.y);
    if (h && !isTalking()) {
      canvas.style.cursor = 'pointer';
      tooltip.hidden = false;
      tooltip.textContent = hotspotLabel(state, h);
      tooltip.style.left = `${ev.clientX}px`;
      tooltip.style.top = `${ev.clientY}px`;
      state.hoveredHotspot = h.id;
    } else {
      canvas.style.cursor = 'default';
      tooltip.hidden = true;
      state.hoveredHotspot = null;
    }
  });
  canvas.addEventListener('mouseleave', () => {
    tooltip.hidden = true;
    state.hoveredHotspot = null;
  });

  document.getElementById('dialogue').addEventListener('click', () => advanceDialogue());

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      if (isTalking()) { advanceDialogue(); return; }
      state.selectedItem = null;
      hooks.renderInventory();
      pending = null;
      return;
    }
    if (ev.key === 'm' || ev.key === 'M') { toggleMute(); return; }
    if (isTalking()) {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); advanceDialogue(); }
      return;
    }
    if (ev.key === 'Tab') {
      ev.preventDefault();
      const list = hotspots(state);
      const i = list.findIndex((h) => h.id === state.focusedHotspot);
      state.focusedHotspot = list[(i + 1) % list.length].id;
      return;
    }
    if (ev.key === 'Enter' && state.focusedHotspot) {
      const h = hotspots(state).find((x) => x.id === state.focusedHotspot);
      if (h) { pending = { hotspot: h }; walkTo(h.standX, h.standY); }
      return;
    }
    if (ev.key >= '1' && ev.key <= '5') { selectSlot(state, Number(ev.key) - 1); return; }
    const step = 46;
    const m = state.mira;
    if (ev.key === 'ArrowLeft' || ev.key === 'a') { pending = null; walkTo(m.targetX - step, m.targetY); ev.preventDefault(); }
    if (ev.key === 'ArrowRight' || ev.key === 'd') { pending = null; walkTo(m.targetX + step, m.targetY); ev.preventDefault(); }
    if (ev.key === 'ArrowUp' || ev.key === 'w') { pending = null; walkTo(m.targetX, m.targetY - step); ev.preventDefault(); }
    if (ev.key === 'ArrowDown' || ev.key === 's') { pending = null; walkTo(m.targetX, m.targetY + step); ev.preventDefault(); }
  });

  // The main loop calls this after each step: when Mira arrives, use the hotspot.
  return {
    takePending() {
      const p = pending;
      pending = null;
      return p;
    },
  };
}
