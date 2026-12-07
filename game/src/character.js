// Mira, the letter-carrier: a red-cloaked figure who reads by silhouette.
// She walks to where the player clicks, bobbing a step at a time, and turns to face
// the direction she walks. Drawn with plain canvas paths — no image files.
export function drawMira(ctx, mira, t) {
  const { x, y, facing, step, moving } = mira;
  const bob = moving ? Math.sin(step * 10) * 2.5 : Math.sin(t * 0.001) * 0.8;
  const legSwing = moving ? Math.sin(step * 10) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob * 0.4);
  ctx.scale(facing, 1);

  // Soft shadow on the ground.
  ctx.fillStyle = 'rgba(10, 6, 8, 0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2 - bob * 0.4, 16, 4, 0, 0, Math.PI * 2); ctx.fill();

  // Legs: dark boots stepping.
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -26); ctx.lineTo(-5 + legSwing, 0);
  ctx.moveTo(0, -26); ctx.lineTo(5 - legSwing, 0);
  ctx.stroke();

  // The red cloak, flaring as she walks.
  const flare = moving ? 3 : 1.5;
  ctx.fillStyle = '#b8302a';
  ctx.beginPath();
  ctx.moveTo(-3, -62);
  ctx.quadraticCurveTo(-13 - flare, -34, -11 - flare, -24);
  ctx.lineTo(11 + flare, -24);
  ctx.quadraticCurveTo(13 + flare, -34, 3, -62);
  ctx.closePath(); ctx.fill();
  // Cloak shading and clasp.
  ctx.fillStyle = '#8e231f';
  ctx.beginPath();
  ctx.moveTo(-3, -62); ctx.quadraticCurveTo(-13 - flare, -34, -11 - flare, -24);
  ctx.lineTo(-2, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd68c';
  ctx.beginPath(); ctx.arc(0, -56, 2.5, 0, Math.PI * 2); ctx.fill();

  // The satchel at her hip, where the letter rides.
  ctx.fillStyle = '#6b4a2a';
  ctx.fillRect(6, -40, 12, 10);
  ctx.fillStyle = '#8a6a3f';
  ctx.fillRect(6, -40, 12, 3);
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, -56); ctx.lineTo(10, -36); ctx.stroke();

  // Head, hair and the wide-brimmed hat.
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath(); ctx.arc(2, -70, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2418';
  ctx.beginPath(); ctx.arc(0, -72, 9, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.fillStyle = '#7a4a22';
  ctx.beginPath(); ctx.ellipse(1, -76, 15, 4.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1, -78, 7, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#b8302a';
  ctx.fillRect(-6, -80, 14, 2.5);

  // An arm, swinging with the walk.
  ctx.strokeStyle = '#b8302a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(2, -54);
  ctx.lineTo(8 - legSwing * 0.5, -38);
  ctx.stroke();
  ctx.restore();
}

// Move Mira toward her target; returns true while she is still walking.
export function stepMira(mira, dt) {
  const dx = mira.targetX - mira.x;
  const dy = mira.targetY - mira.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 3) {
    mira.x = mira.targetX;
    mira.y = mira.targetY;
    mira.moving = false;
    return false;
  }
  const speed = 150; // stage units per second — brisk, never a wait.
  const nx = (dx / dist) * speed * dt;
  const ny = (dy / dist) * speed * dt;
  mira.x += Math.abs(nx) > Math.abs(dx) ? dx : nx;
  mira.y += Math.abs(ny) > Math.abs(dy) ? dy : ny;
  mira.facing = dx >= 0 ? 1 : -1;
  mira.step += dt;
  mira.moving = true;
  return true;
}
