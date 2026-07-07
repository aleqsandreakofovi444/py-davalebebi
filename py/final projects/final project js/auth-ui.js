function getSession() {
  return window.AuthState?.getSession ? window.AuthState.getSession() : null;
}

function updateAuthVisibility() {
  const hasSession = Boolean(getSession()?.email);

  document.querySelectorAll('[data-auth="guest"]').forEach((node) => {
    node.classList.toggle("hidden", hasSession);
  });

  document.querySelectorAll('[data-auth="user"]').forEach((node) => {
    node.classList.toggle("hidden", !hasSession);
  });
}

function bindLogout() {
  document.querySelectorAll('[data-action="logout"]').forEach((node) => {
    node.addEventListener("click", (event) => {
      event.preventDefault();
      if (window.AuthState?.clearSession) {
        window.AuthState.clearSession();
      }
      updateAuthVisibility();
      window.location.href = "index.html";
    });
  });
}

function initAuthUi() {
  updateAuthVisibility();
  bindLogout();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAuthUi);
} else {
  initAuthUi();
}
