const THEME_KEY = "tastelab_theme_v1";
const THEMES = ["dark", "glass"];

function getTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  return THEMES.includes(saved) ? saved : "dark";
}

function applyTheme(theme) {
  const normalized = THEMES.includes(theme) ? theme : "dark";
  document.documentElement.setAttribute("data-theme", normalized);
  localStorage.setItem(THEME_KEY, normalized);

  document.querySelectorAll(".theme-switch__btn").forEach((btn) => {
    const code = btn.getAttribute("data-theme");
    btn.classList.toggle("is-active", code === normalized);
  });
}

function initThemeSwitch() {
  applyTheme(getTheme());

  document.querySelectorAll(".theme-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme"));
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initThemeSwitch);
} else {
  initThemeSwitch();
}
