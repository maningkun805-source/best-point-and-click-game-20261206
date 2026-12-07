// The painted scene: dusk over Gullrock, drawn fresh every frame on canvas.
// Sky, sinking sun, foggy sea, the cliff, the lighthouse, the nest rock and the rowboat.
// A seeded speckle pass gives the flat shapes a painted, grainy feel.
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const speckle = mulberry(20261206);

const SPECKS = [];
for (let i = 0; i < 900; i++) {
  SPECKS.push({ x: speckle() * 1280, y: speckle() * 720, r: 0.6 + speckle() * 1.6, a: 0.04 + speckle() * 0.08 });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintScene(ctx, state, t) {
  const W = 1280, H = 720;

  // --- Sky: dusk gradient, deep violet up top to ember orange at the horizon.
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#2b1d4e');
  sky.addColorStop(0.45, '#6d3a63');
  sky.addColorStop(0.75, '#c65f3c');
  sky.addColorStop(1, '#f2a35e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 330);

  // Early stars, faint, high up.
  ctx.fillStyle = '#fff8e0';
  for (let i = 0; i < 40; i++) {
    const sx = (i * 173.3) % 1280, sy = (i * 97.7) % 150;
    ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(t * 0.0006 + i));
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;

  // Sinking sun, half-drowned in haze.
  const sun = ctx.createRadialGradient(330, 268, 8, 330, 268, 120);
  sun.addColorStop(0, 'rgba(255, 236, 170, 0.95)');
  sun.addColorStop(0.35, 'rgba(255, 190, 110, 0.55)');
  sun.addColorStop(1, 'rgba(255, 170, 90, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(190, 128, 280, 280);
  ctx.fillStyle = '#ffdf9a';
  ctx.beginPath(); ctx.arc(330, 272, 34, 0, Math.PI * 2); ctx.fill();

  // --- Sea: dark bands with slow travelling wave highlights.
  const sea = ctx.createLinearGradient(0, 330, 0, 480);
  sea.addColorStop(0, '#e08a52');
  sea.addColorStop(0.25, '#7d4a5e');
  sea.addColorStop(1, '#2e2a55');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 330, W, 150);
  ctx.strokeStyle = 'rgba(255, 220, 160, 0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const y = 352 + row * 24;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const yy = y + Math.sin(x * 0.02 + t * 0.0012 + row * 1.7) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // The supply ship, a dark shape in the fog, drifting slowly closer.
  const shipX = 180 + Math.sin(t * 0.00005) * 12;
  ctx.fillStyle = 'rgba(24, 18, 40, 0.85)';
  ctx.beginPath();
  ctx.moveTo(shipX, 372); ctx.lineTo(shipX + 86, 372); ctx.lineTo(shipX + 74, 388); ctx.lineTo(shipX + 12, 388);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(shipX + 34, 350, 8, 24);
  ctx.fillRect(shipX + 56, 358, 6, 16);
  ctx.fillStyle = 'rgba(255, 220, 140, 0.8)';
  ctx.fillRect(shipX + 20, 378, 4, 4);
  ctx.fillRect(shipX + 46, 378, 4, 4);

  // Fog bank over the water.
  ctx.fillStyle = 'rgba(240, 200, 170, 0.16)';
  for (let i = 0; i < 4; i++) {
    const fx = ((t * 0.008 + i * 340) % 1500) - 120;
    ctx.beginPath(); ctx.ellipse(fx, 430 + i * 10, 260, 16, 0, 0, Math.PI * 2); ctx.fill();
  }

  // --- Cliff and beach: the foreground the characters walk on.
  const cliff = ctx.createLinearGradient(0, 460, 0, 720);
  cliff.addColorStop(0, '#6b4a3a');
  cliff.addColorStop(0.4, '#4a3227');
  cliff.addColorStop(1, '#2c1e18');
  ctx.fillStyle = cliff;
  ctx.beginPath();
  ctx.moveTo(0, 500);
  ctx.bezierCurveTo(220, 452, 420, 486, 640, 470);
  ctx.bezierCurveTo(860, 456, 1060, 490, 1280, 468);
  ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
  ctx.closePath(); ctx.fill();
  // Cliff-face cracks and tufts of sea grass.
  ctx.strokeStyle = 'rgba(20, 12, 10, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const cx = 60 + i * 140 + (i % 3) * 22;
    ctx.beginPath(); ctx.moveTo(cx, 520 + (i % 4) * 8); ctx.lineTo(cx + 18, 560 + (i % 3) * 14); ctx.stroke();
  }
  ctx.strokeStyle = '#7d9b52';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const gx = (i * 97.3) % 1240 + 20, gy = 560 + ((i * 53) % 130);
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx - 4, gy - 14);
    ctx.moveTo(gx + 4, gy); ctx.lineTo(gx + 6, gy - 12);
    ctx.moveTo(gx + 8, gy); ctx.lineTo(gx + 12, gy - 10);
    ctx.stroke();
  }
  // The worn footpath Mira walks.
  ctx.strokeStyle = 'rgba(214, 178, 128, 0.5)';
  ctx.lineWidth = 26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(60, 660);
  ctx.bezierCurveTo(320, 620, 560, 668, 800, 636);
  ctx.bezierCurveTo(980, 616, 1080, 648, 1240, 622);
  ctx.stroke();
  ctx.lineCap = 'butt';

  // --- The gull's nest rock, left of the path.
  ctx.fillStyle = '#5a4034';
  ctx.beginPath();
  ctx.ellipse(205, 545, 92, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a5a44';
  ctx.beginPath();
  ctx.ellipse(205, 532, 78, 24, 0, Math.PI, 0);
  ctx.fill();
  // The nest: woven twigs.
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.ellipse(205, 512, 44 - i, 12 - i * 0.5, 0, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  if (!state.traded) {
    // The rusty key glints in the nest until the trade is made.
    const glint = 0.5 + 0.5 * Math.sin(t * 0.004);
    ctx.fillStyle = `rgba(255, 225, 130, ${0.5 + glint * 0.5})`;
    ctx.beginPath(); ctx.arc(222, 500, 4 + glint * 2, 0, Math.PI * 2); ctx.fill();
  }

  // --- The rowboat, beached below the cliff edge.
  ctx.save();
  ctx.translate(330, 648);
  ctx.rotate(-0.06);
  ctx.fillStyle = '#8a5a34';
  ctx.beginPath();
  ctx.moveTo(-58, 0); ctx.quadraticCurveTo(0, 26, 58, 0);
  ctx.lineTo(48, -14); ctx.quadraticCurveTo(0, 4, -48, -14);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(-40, -12, 80, 5);
  ctx.fillRect(-24, -10, 6, 12);
  ctx.fillRect(18, -10, 6, 12);
  ctx.strokeStyle = '#6b4423';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-30, -16); ctx.lineTo(-72, -34); ctx.moveTo(28, -16); ctx.lineTo(66, -36); ctx.stroke();
  ctx.restore();

  // --- The lighthouse, the scene's focal point, right of centre.
  paintLighthouse(ctx, state, t);

  // --- Painted grain over everything.
  ctx.fillStyle = '#000';
  for (const s of SPECKS) {
    ctx.globalAlpha = s.a;
    ctx.fillRect(s.x, s.y, s.r, s.r);
  }
  ctx.globalAlpha = 1;
}

// The lighthouse tower, its lamp room, and the open doorway with the keeper's shelf.
function paintLighthouse(ctx, state, t) {
  const x = 905, w = 96, baseY = 640, topY = 168;
  // Tower body with red stripes, slightly tapered.
  ctx.fillStyle = '#f3ead2';
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(x + 10, topY);
  ctx.lineTo(x + w - 10, topY);
  ctx.lineTo(x + w, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b8433a';
  for (const [sy, sh] of [[250, 46], [360, 46], [470, 46]]) {
    const taper = (sy - topY) / (baseY - topY);
    const wx = x + 10 * taper + 2, ww = w - 20 * taper - 4;
    ctx.fillRect(wx, sy, ww, sh);
  }
  // Stone base.
  ctx.fillStyle = '#6e5a48';
  ctx.fillRect(x - 14, baseY - 26, w + 28, 26);
  ctx.fillStyle = '#57463a';
  for (let i = 0; i < 5; i++) ctx.fillRect(x - 10 + i * 24, baseY - 22, 2, 18);

  // Lamp room: gallery, glass, dome.
  ctx.fillStyle = '#3a2f28';
  ctx.fillRect(x - 8, topY - 14, w + 16, 10);
  const lampOn = state.lampLit;
  const glass = ctx.createLinearGradient(x, topY - 66, x, topY - 14);
  if (lampOn) { glass.addColorStop(0, '#fff3b0'); glass.addColorStop(1, '#ffb347'); }
  else { glass.addColorStop(0, '#2c3550'); glass.addColorStop(1, '#1c2238'); }
  ctx.fillStyle = glass;
  roundRect(ctx, x + 8, topY - 66, w - 16, 52, 6);
  ctx.fill();
  ctx.strokeStyle = '#2a211a';
  ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    const gx = x + 8 + ((w - 16) * i) / 4;
    ctx.beginPath(); ctx.moveTo(gx, topY - 66); ctx.lineTo(gx, topY - 14); ctx.stroke();
  }
  ctx.fillStyle = '#b8433a';
  ctx.beginPath();
  ctx.moveTo(x + 2, topY - 66);
  ctx.quadraticCurveTo(x + w / 2, topY - 104, x + w - 2, topY - 66);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd68c';
  ctx.fillRect(x + w / 2 - 3, topY - 112, 6, 10);

  // The lamp's glow and sweeping beam once lit.
  if (lampOn) {
    const glow = ctx.createRadialGradient(953, topY - 40, 6, 953, topY - 40, 150);
    glow.addColorStop(0, 'rgba(255, 230, 140, 0.85)');
    glow.addColorStop(1, 'rgba(255, 210, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(803, topY - 190, 300, 300);
    const cx = 953, cy = topY - 40;
    const a = state.beamAngle;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(255, 236, 160, 0.28)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.09) * 1280, cy + Math.sin(a - 0.09) * 1280);
    ctx.lineTo(cx + Math.cos(a + 0.09) * 1280, cy + Math.sin(a + 0.09) * 1280);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // The door: shut and locked, or open onto the keeper's shelf.
  if (state.doorOpen) {
    ctx.fillStyle = '#120c08';
    roundRect(ctx, x + 30, baseY - 118, 40, 92, 6);
    ctx.fill();
    // Shelf inside, holding the oil can and the matches until taken.
    ctx.fillStyle = '#5a4030';
    ctx.fillRect(x + 32, baseY - 62, 36, 5);
    if (!state.hasOil) {
      ctx.fillStyle = '#c8a24a';
      ctx.fillRect(x + 36, baseY - 84, 12, 22);
      ctx.fillStyle = '#8a6a2a';
      ctx.fillRect(x + 40, baseY - 90, 4, 6);
    }
    if (!state.hasMatches) {
      ctx.fillStyle = '#b8433a';
      ctx.fillRect(x + 54, baseY - 76, 12, 14);
      ctx.fillStyle = '#f3ead2';
      ctx.fillRect(x + 54, baseY - 76, 12, 4);
    }
    // The open door panel, swung out.
    ctx.fillStyle = '#5a3a22';
    ctx.save();
    ctx.translate(x + 30, baseY - 118);
    ctx.transform(1, 0, -0.55, 1, 0, 0);
    ctx.fillRect(0, 0, 26, 92);
    ctx.restore();
  } else {
    ctx.fillStyle = '#4a2f1c';
    roundRect(ctx, x + 30, baseY - 118, 40, 92, 6);
    ctx.fill();
    ctx.strokeStyle = '#2c1a0e';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 30, baseY - 118, 40, 92);
    ctx.beginPath(); ctx.moveTo(x + 30, baseY - 72); ctx.lineTo(x + 70, baseY - 72); ctx.stroke();
    // Brass handle and keyhole.
    ctx.fillStyle = '#e8b96a';
    ctx.beginPath(); ctx.arc(x + 62, baseY - 72, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c120a';
    ctx.fillRect(x + 62, baseY - 58, 3, 8);
    // The keeper's note, pinned beside the door.
    ctx.fillStyle = '#f3ead2';
    ctx.save();
    ctx.translate(x + 12, baseY - 96);
    ctx.rotate(-0.08);
    ctx.fillRect(0, 0, 14, 18);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(3, 4, 8, 1.5); ctx.fillRect(3, 8, 8, 1.5); ctx.fillRect(3, 12, 5, 1.5);
    ctx.restore();
  }
}
