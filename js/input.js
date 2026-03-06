// ─── Keyboard state ───────────────────────────────────────────────────────────
const K = {};

document.addEventListener('keydown', e => {
  K[e.code] = true;
  // Prevent page scrolling with arrow/space keys
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
    e.preventDefault();
  }
  // Any non-playing screen: Space/Enter starts or restarts
  if ((e.code === 'Space' || e.code === 'Enter') && gameState !== 'playing') {
    startGame();
  }
});

document.addEventListener('keyup', e => { K[e.code] = false; });
