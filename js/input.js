// ─── Keyboard state ───────────────────────────────────────────────────────────
const K = {};

document.addEventListener('keydown', e => {
  K[e.code] = true;
  // Prevent page scrolling with arrow/space keys
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyS'].includes(e.code)) {
    e.preventDefault();
  }
  // Any non-playing screen: Space/Enter starts or restarts
  if ((e.code === 'Space' || e.code === 'Enter') && gameState !== 'playing' && gameState !== 'levelSplash') {
    startGame(gameState === 'gameover' ? currentLevel : 1);
  }
});

document.addEventListener('keyup', e => { K[e.code] = false; });
