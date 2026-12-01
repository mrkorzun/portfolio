const STORAGE_KEY = "theme";
const root = document.documentElement;
const toggles = document.querySelectorAll(".theme-switch-input");

function applyTheme(theme) {
  root.dataset.theme = theme;
  toggles.forEach((t) => (t.checked = theme === "dark"));
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {}
}

let saved = null;
try {
  saved = localStorage.getItem(STORAGE_KEY);
} catch {}
applyTheme(saved === "dark" ? "dark" : "light");

toggles.forEach((toggle) => {
  toggle.addEventListener("change", () => {
    const theme = toggle.checked ? "dark" : "light";
    applyTheme(theme);
    saveTheme(theme);
  });
});
