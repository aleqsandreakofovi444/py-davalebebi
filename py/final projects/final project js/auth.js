const authStatus = document.getElementById("authStatus");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const EVEREST_AUTH_BASE = "https://api.everrest.educata.dev/auth";

function tr(key) {
  return window.I18N?.t ? window.I18N.t(key) : key;
}

function showAuthStatus(message, ok = true) {
  if (!authStatus) return;
  authStatus.textContent = message;
  authStatus.classList.add("show");
  authStatus.classList.toggle("ok", ok);
  setTimeout(() => authStatus.classList.remove("show"), 2000);
}

function splitName(fullName) {
  const clean = String(fullName || "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] || "Guest",
    lastName: parts.slice(1).join(" ") || "User"
  };
}

function buildEverrestRegisterPayload(data) {
  const { firstName, lastName } = splitName(data.name);
  const avatarSeed = encodeURIComponent(`${firstName}-${lastName}`);

  return {
    firstName,
    lastName,
    age: 21,
    email: String(data.email || "").trim().toLowerCase(),
    password: String(data.password || ""),
    address: "Unknown",
    phone: "+995555000000",
    zipcode: "0100",
    avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${avatarSeed}`,
    gender: "OTHER"
  };
}

async function parseJsonSafe(response) {
  try {
    return await response.json();
  } catch (error) {
    return null;
  }
}

async function everrestSignIn(data) {
  try {
    const response = await fetch(`${EVEREST_AUTH_BASE}/sign_in`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: String(data.email || "").trim().toLowerCase(),
        password: String(data.password || "")
      })
    });

    const payload = await parseJsonSafe(response);
    if (!response.ok) {
      return { ok: false, error: payload?.message || tr("auth_invalid_credentials") };
    }

    return {
      ok: true,
      payload: {
        accessToken: payload?.access_token || "",
        refreshToken: payload?.refresh_token || ""
      }
    };
  } catch (error) {
    return { ok: false, networkError: true };
  }
}

async function everrestSignUp(data) {
  try {
    const response = await fetch(`${EVEREST_AUTH_BASE}/sign_up`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildEverrestRegisterPayload(data))
    });

    const payload = await parseJsonSafe(response);
    if (!response.ok) {
      return { ok: false, error: payload?.message || tr("auth_register_failed") };
    }

    return { ok: true, payload };
  } catch (error) {
    return { ok: false, networkError: true };
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(loginForm).entries());

    const apiResult = await everrestSignIn(data);
    if (apiResult.ok) {
      const sessionUser = {
        name: data.email || "User",
        email: String(data.email || "").trim().toLowerCase(),
        accessToken: apiResult.payload?.accessToken || "",
        refreshToken: apiResult.payload?.refreshToken || ""
      };
      if (window.AuthState?.setSession) {
        window.AuthState.setSession(sessionUser);
      }
      showAuthStatus(tr("auth_login_success"));
      setTimeout(() => {
        window.location.href = "index.html";
      }, 600);
      return;
    }

    const localResult = apiResult.networkError ? window.AuthState?.loginUser(data) : null;
    if (!localResult?.ok) {
      showAuthStatus(localResult?.error || apiResult.error || tr("auth_login_failed"), false);
      return;
    }
    showAuthStatus(tr("auth_login_success"));
    setTimeout(() => {
      window.location.href = "index.html";
    }, 600);
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(registerForm).entries());

    const apiResult = await everrestSignUp(data);
    if (apiResult.ok) {
      if (window.AuthState?.setSession) {
        window.AuthState.setSession({
          id: apiResult.payload?._id,
          name: `${apiResult.payload?.firstName || ""} ${apiResult.payload?.lastName || ""}`.trim() || data.name || "User",
          email: String(data.email || "").trim().toLowerCase(),
          avatar: apiResult.payload?.avatar,
          verified: apiResult.payload?.verified
        });
      }
      showAuthStatus(tr("auth_register_success"));
      setTimeout(() => {
        window.location.href = "index.html";
      }, 600);
      return;
    }

    const localResult = apiResult.networkError ? window.AuthState?.registerUser(data) : null;
    if (!localResult?.ok) {
      showAuthStatus(localResult?.error || apiResult.error || tr("auth_register_failed"), false);
      return;
    }
    showAuthStatus(tr("auth_register_success"));
    setTimeout(() => {
      window.location.href = "index.html";
    }, 600);
  });
}
