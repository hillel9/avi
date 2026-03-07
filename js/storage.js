// ─── localStorage for user progress ────────────────────────────────────────────
const STORAGE_KEY = 'avi_the_jumper';

function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { users: {}, lastUser: null };
    const data = JSON.parse(raw);
    return { users: data.users || {}, lastUser: data.lastUser || null };
  } catch (e) {
    return { users: {}, lastUser: null };
  }
}

function saveStorage(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function saveUserProgress(nickname, level, score, lives) {
  const data = loadStorage();
  data.users[nickname] = { level, score, lives };
  data.lastUser = nickname;
  saveStorage(data);
}

function loadUserProgress(nickname) {
  const data = loadStorage();
  const u = data.users[nickname];
  return u ? { level: u.level, score: u.score, lives: u.lives } : null;
}

function getAllUsers() {
  return loadStorage().users;
}

function getLastUser() {
  return loadStorage().lastUser;
}

function resetUser(nickname) {
  const data = loadStorage();
  delete data.users[nickname];
  if (data.lastUser === nickname) data.lastUser = null;
  saveStorage(data);
}

function resetAll() {
  saveStorage({ users: {}, lastUser: null });
}
