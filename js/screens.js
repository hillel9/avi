// ─── Start Screen ─────────────────────────────────────────────────────────────
function drawStart() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#8B2500'); g.addColorStop(0.5, '#C94B10'); g.addColorStop(1, '#FFD4A0');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Desert scene
  ctx.fillStyle = '#C4861A';
  pyrm(50, H, 170, 135); pyrm(290, H, 130, 100); pyrm(570, H, 155, 118); pyrm(720, H, 100, 80);
  ctx.fillStyle = '#E8A838'; ctx.fillRect(0, H - 75, W, 75);
  ctx.fillStyle = '#B87A10'; ctx.fillRect(0, H - 78, W, 5);
  [140, 390, 610].forEach(cx => drawCactus(cx, H - 75));

  // Sun
  ctx.fillStyle = '#FFF9C4'; ctx.beginPath(); ctx.arc(670, 70, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFF59D'; ctx.beginPath(); ctx.arc(670, 70, 32, 0, Math.PI * 2); ctx.fill();

  // Title panel
  ctx.fillStyle = 'rgba(0,0,0,0.78)'; rrect(W / 2 - 300, 42, 600, 110, 14); ctx.fill();
  ctx.strokeStyle = '#FFD700'; ctx.lineWidth = 3; rrect(W / 2 - 300, 42, 600, 110, 14); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 52px monospace';
  ctx.fillText('AVI THE JUMPER', W / 2, 100);
  ctx.font = 'bold 15px monospace'; ctx.fillStyle = '#FFF59D';
  ctx.fillText('- AN ISRAELI AC TECHNICIAN ADVENTURE -', W / 2, 130);

  // Story panel
  ctx.fillStyle = 'rgba(0,0,0,0.68)'; rrect(W / 2 - 260, 162, 520, 108, 10); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.font = '14px monospace';
  ctx.fillText("Desert bandits have STOLEN Avi's precious FALAFEL!", W / 2, 187);
  ctx.fillText('Help Avi jump through the blazing Negev desert,', W / 2, 207);
  ctx.fillText('stomp scorpions and reclaim his holy falafel!', W / 2, 227);
  ctx.fillStyle = '#FFB347'; ctx.font = 'bold 13px monospace';
  ctx.fillText('Collect mini-falafels  *  Stomp scorpions  *  Reach BIG FALAFEL!', W / 2, 253);

  // Controls panel
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; rrect(W / 2 - 230, 275, 460, 40, 8); ctx.fill();
  ctx.fillStyle = '#FFD700'; ctx.font = '13px monospace';
  ctx.fillText('ARROWS / WASD: Move    UP / SPACE: Jump    DOWN / S: Squat', W / 2, 300);

  // Blinking prompt
  if (Math.floor(frame / 28) % 2 === 0) {
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 20px monospace';
    ctx.fillText('PRESS SPACE OR CLICK NEW GAME', W / 2, 352);
  }

  // Avi & scorpion face-off on the sides, below the text panels
  drawAvi(110, H - 165, 1, Math.floor(frame / 10) % 4, 0);
  drawScorpion(W - 180, H - 150, -1, Math.floor(frame / 12) % 2);

  ctx.textAlign = 'left';
}

// ─── Game Over Screen ─────────────────────────────────────────────────────────
function drawGameOver() {
  ctx.fillStyle = 'rgba(8,0,0,0.83)'; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';

  ctx.fillStyle = '#FF4444'; ctx.font = 'bold 62px monospace';
  ctx.fillText('GAME OVER', W / 2, 195);

  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 26px monospace';
  ctx.fillText('SCORE: ' + score, W / 2, 255);

  ctx.fillStyle = '#EEE'; ctx.font = '17px monospace';
  ctx.fillText('The falafel remains stolen... for now.', W / 2, 305);

  ctx.fillStyle = '#FFCC80'; ctx.font = '14px monospace';
  ctx.fillText('Avi will avenge his falafel!', W / 2, 335);

  if (Math.floor(frame / 28) % 2 === 0) {
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 18px monospace';
    ctx.fillText('PRESS SPACE OR ENTER TO TRY AGAIN', W / 2, 395);
  }

  ctx.textAlign = 'left';
}

// ─── Win Screen ───────────────────────────────────────────────────────────────
function drawWin() {
  ctx.fillStyle = 'rgba(0,8,30,0.88)'; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';

  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 56px monospace';
  ctx.fillText('YOU WIN!', W / 2, 120);

  ctx.fillStyle = '#FFFFFF'; ctx.font = '22px monospace';
  ctx.fillText('Avi got his Falafel back!', W / 2, 170);
  ctx.font = '16px monospace'; ctx.fillStyle = '#B0BEC5';
  ctx.fillText('(All levels complete — desert, night shift & cave!)', W / 2, 195);

  ctx.fillStyle = '#FFD700'; ctx.font = 'bold 26px monospace';
  ctx.fillText('FINAL SCORE: ' + score, W / 2, 220);

  const taken = coins.filter(c => c.taken).length;
  ctx.fillStyle = '#A5D6A7'; ctx.font = '16px monospace';
  ctx.fillText('Mini-falafels: ' + taken + ' / ' + coins.length, W / 2, 258);

  // Giant pita falafel (pulsing)
  const pulse = 1 + Math.sin(frame * 0.08) * 0.06;
  drawGiantPitaFalafel(W / 2, 355, pulse * 1.15);

  if (Math.floor(frame / 28) % 2 === 0) {
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 18px monospace';
    ctx.fillText('PRESS SPACE OR ENTER TO PLAY AGAIN', W / 2, 455);
  }

  ctx.textAlign = 'left';
}
