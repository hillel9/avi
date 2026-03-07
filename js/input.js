// ─── Keyboard state ───────────────────────────────────────────────────────────
const K = {};

document.addEventListener('keydown', e => {
  K[e.code] = true;
  // Prevent page scrolling with arrow/space keys
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyS'].includes(e.code)) {
    e.preventDefault();
  }
  // Space/Enter: start screen → show user select; gameover/win → retry/play again
  if ((e.code === 'Space' || e.code === 'Enter') && gameState !== 'playing' && gameState !== 'levelSplash') {
    if (gameState === 'userSelect') return;
    if (gameState === 'start') {
      document.getElementById('start-screen').classList.add('hidden');
      showUserSelect();
    } else {
      let level = 1, saved = null;
      if (gameState === 'gameover') {
        if (currentLevel === 1) {
          level = 1;
          saved = { score: 0, lives: 3 };  // restart level 1 fresh
        } else {
          saved = currentUser ? loadUserProgress(currentUser) : null;
          level = saved ? saved.level : currentLevel;
          if (!saved) saved = { score: 0, lives: 3 };
        }
      } else if (gameState === 'win') {
        level = 1;
        saved = null;
      } else if (currentUser) {
        saved = loadUserProgress(currentUser);
        level = saved ? saved.level : 1;
      }
      startGame(level, saved);
    }
  }
});

document.addEventListener('keyup', e => { K[e.code] = false; });
