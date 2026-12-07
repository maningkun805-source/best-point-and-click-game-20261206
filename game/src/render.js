// Render: one frame of the game — the painted scene, the gull, Mira, and the
// hotspot markers that make the clickable things look usable: a soft pulsing
// ring and a small name tag over each one, brighter for the keyboard focus.
import { paintScene } from './scene.js';
import { drawMira } from './character.js';
import { drawGull } from './npc.js';
import { hotspots } from './hotspots.js';

export function renderFrame(ctx, state, t) {
  paintScene(ctx, state, t);
  drawGull(ctx, state, t);
  drawMira(ctx, state.mira, t);
  drawHotspotMarkers(ctx, state, t);
}

function drawHotspotMarkers(ctx, state, t) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = '600 13px Georgia, serif';
  for (const h of hotspots(state)) {
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    const hovered = state.hoveredHotspot === h.id;
    const focused = state.focusedHotspot === h.id;
    const pulse = 0.55 + 0.35 * Math.sin(t * 0.003 + cx);
    const alpha = hovered || focused ? 0.95 : 0.45 + pulse * 0.25;

    // Pulsing ring at the hotspot's centre.
    ctx.strokeStyle = `rgba(255, 214, 140, ${alpha})`;
    ctx.lineWidth = hovered || focused ? 3 : 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 12 + Math.sin(t * 0.003 + cx) * 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(255, 214, 140, ${alpha})`;
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Name tag above the hotspot — or below it, for shelf items that sit
    // close together and would otherwise cover each other's tags.
    const label = h.name;
    const w = ctx.measureText(label).width + 16;
    const ly = h.labelBelow ? h.y + h.h + 6 : h.y - 26;
    ctx.fillStyle = 'rgba(24, 16, 36, 0.78)';
    roundRectPath(ctx, cx - w / 2, ly, w, 20, 9);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 214, 140, 0.6)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#ffe9c4';
    ctx.fillText(label, cx, ly + 14);
  }
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
