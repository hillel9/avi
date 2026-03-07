// ─── User selection overlay ───────────────────────────────────────────────────
// Nickname = one saved game. Existing users: click to continue. New game: enter nickname.
(function() {
  const overlay = document.getElementById('user-overlay');
  const input = document.getElementById('nickname-input');
  const btnStart = document.getElementById('btn-start');
  const userList = document.getElementById('user-list');
  const userListSection = document.getElementById('user-list-section');
  const newGameSection = document.getElementById('new-game-section');
  const userDivider = document.getElementById('user-divider');
  const btnReset = document.getElementById('btn-reset');

  function refreshUI() {
    const users = getAllUsers();
    const names = Object.keys(users);

    userList.innerHTML = '';
    if (names.length > 0) {
      userListSection.style.display = 'block';
      if (userDivider) userDivider.style.display = 'block';
      names.forEach(nick => {
        const u = users[nick];
        const btn = document.createElement('button');
        btn.textContent = `${nick} — Lv${u.level} · ${u.score} pts · ${u.lives} lives`;
        btn.className = 'btn-user';
        btn.onclick = () => selectUser(nick);
        userList.appendChild(btn);
      });
    } else {
      userListSection.style.display = 'none';
      if (userDivider) userDivider.style.display = 'none';
    }
    btnReset.style.display = names.length > 0 ? 'block' : 'none';
    newGameSection.style.display = 'block';
    input.value = '';
    input.placeholder = 'Enter nickname';
  }

  function selectUser(nickname) {
    const data = loadUserProgress(nickname);
    if (!data) return;
    currentUser = nickname;
    overlay.classList.add('hidden');
    startGame(data.level, { score: data.score, lives: data.lives });
  }

  function startNewUser() {
    const nick = (input.value || '').trim();
    if (!nick) {
      input.focus();
      input.placeholder = 'Please enter a nickname!';
      return;
    }
    if (nick.length > 8) {
      input.placeholder = 'Max 8 characters';
      return;
    }
    const existing = loadUserProgress(nick);
    if (existing && !confirm(`"${nick}" already has a saved game. Overwrite and start fresh?`)) {
      return;
    }
    currentUser = nick;
    overlay.classList.add('hidden');
    startGame(1, null);
  }

  btnStart.onclick = startNewUser;
  btnReset.onclick = function() {
    if (confirm('Reset all saved progress? This cannot be undone.')) {
      resetAll();
      currentUser = null;
      refreshUI();
    }
  };

  input.onkeydown = function(e) {
    if (e.code === 'Enter') startNewUser();
  };

  document.getElementById('btn-new-game').onclick = function() {
    document.getElementById('start-screen').classList.add('hidden');
    showUserSelect();
  };

  // Canvas click: start screen → start; menu button during game → menu
  document.getElementById('c').addEventListener('click', function(e) {
    if (gameState === 'start') { showUserSelect(); return; }
    if (['playing', 'levelSplash', 'gameover', 'win'].includes(gameState)) {
      const canvas = document.getElementById('c');
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (800 / rect.width);
      const y = (e.clientY - rect.top) * (500 / rect.height);
      if (x >= MENU_BTN.x && x <= MENU_BTN.x + MENU_BTN.w &&
          y >= MENU_BTN.y && y <= MENU_BTN.y + MENU_BTN.h) {
        showUserSelect();
      }
    }
  });

  document.getElementById('btn-switch-user').onclick = function() {
    gameState = 'userSelect';
    currentUser = null;
    document.getElementById('switch-user-wrap').classList.add('hidden');
    overlay.classList.remove('hidden');
    refreshUI();
  };

  window.showUserSelect = function() {
    gameState = 'userSelect';
    overlay.classList.remove('hidden');
    refreshUI();
  };
})();
