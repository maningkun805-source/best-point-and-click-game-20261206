// The gull of Gullrock: the game's NPC. She sits on her nest, watches Mira,
// and remembers whether the trade has happened — her posture and her words change.
export function drawGull(ctx, state, t) {
  const x = 205, y = 508;
  const ruffled = !state.traded && state.metGull; // wings half spread while she bargains
  const hop = state.traded ? Math.sin(t * 0.002) * 2 : 0;
  ctx.save();
  ctx.translate(x, y + hop);

  // Tail feathers.
  ctx.fillStyle = '#5a5a6a';
  ctx.beginPath();
  ctx.moveTo(-12, -8); ctx.lineTo(-26, 2); ctx.lineTo(-12, 4);
  ctx.closePath(); ctx.fill();

  // Body: white breast, grey back.
  ctx.fillStyle = '#8a8a9a';
  ctx.beginPath(); ctx.ellipse(0, -8, 16, 12, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f3f0e6';
  ctx.beginPath(); ctx.ellipse(4, -4, 12, 9, -0.2, 0, Math.PI * 2); ctx.fill();

  // Wing: folded, or half spread while she bargains.
  ctx.fillStyle = '#6a6a7a';
  ctx.beginPath();
  if (ruffled) {
    ctx.moveTo(-4, -14); ctx.lineTo(-24, -26); ctx.lineTo(-18, -8);
  } else {
    ctx.moveTo(-2, -16); ctx.lineTo(10, -12); ctx.lineTo(2, -2);
  }
  ctx.closePath(); ctx.fill();

  // Head and beak, turning to watch Mira.
  ctx.fillStyle = '#f3f0e6';
  ctx.beginPath(); ctx.arc(13, -20, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(19, -22); ctx.lineTo(30, -19); ctx.lineTo(19, -16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c1c26';
  ctx.beginPath(); ctx.arc(15, -22, 1.8, 0, Math.PI * 2); ctx.fill();

  // Legs tucked on the nest rim.
  ctx.strokeStyle = '#e8a13a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, 2); ctx.lineTo(-2, 6);
  ctx.moveTo(6, 2); ctx.lineTo(6, 6);
  ctx.stroke();
  ctx.restore();
}
