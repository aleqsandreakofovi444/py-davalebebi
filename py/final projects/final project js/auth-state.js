const AUTH_USERS_KEY = "tastelab_users_v1";
const AUTH_SESSION_KEY = "tastelab_session_v1";

function tr(key) {
  return window.I18N?.t ? window.I18N.t(key) : key;
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function getUsers() {
  const users = readJson(AUTH_USERS_KEY, []);
  return Array.isArray(users) ? users : [];
}

function saveUsers(users) {
  writeJson(AUTH_USERS_KEY, users);
}

function getSession() {
  return readJson(AUTH_SESSION_KEY, null);
}

function setSession(user) {
  if (!user) {
    clearSession();
    return;
  }

  const session = {
    name: user.name,
    email: user.email
  };

  if (user.id != null) session.id = user.id;
  if (user.accessToken) session.accessToken = user.accessToken;
  if (user.refreshToken) session.refreshToken = user.refreshToken;
  if (user.avatar) session.avatar = user.avatar;
  if (user.verified != null) session.verified = Boolean(user.verified);

  writeJson(AUTH_SESSION_KEY, session);
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function registerUser({ name, email, password }) {
  const cleanName = String(name || "").trim();
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = String(password || "");

  if (cleanName.length < 2) return { ok: false, error: tr("auth_name_short") };
  if (!cleanEmail.includes("@")) return { ok: false, error: tr("auth_email_invalid") };
  if (cleanPassword.length < 6) return { ok: false, error: tr("auth_password_short") };

  const users = getUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    return { ok: false, error: tr("auth_email_exists") };
  }

  const user = {
    id: Date.now(),
    name: cleanName,
    email: cleanEmail,
    password: cleanPassword
  };
  users.push(user);
  saveUsers(users);
  setSession(user);
  return { ok: true, user };
}

function loginUser({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = String(password || "");
  const user = getUsers().find((u) => u.email === cleanEmail && u.password === cleanPassword);
  if (!user) return { ok: false, error: tr("auth_invalid_credentials") };
  setSession(user);
  return { ok: true, user };
}

window.AuthState = {
  registerUser,
  loginUser,
  setSession,
  getSession,
  clearSession
};
