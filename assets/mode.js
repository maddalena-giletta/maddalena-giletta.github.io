// Dark background by default; the visitor's choice is remembered in their browser.
(() => {
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem("mode"); } catch { return null; } };
  const save = v => { try { localStorage.setItem("mode", v); } catch {} };
  if (read() === "light") root.dataset.mode = "light";
  addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("mode");
    const label = () => { button.textContent = root.dataset.mode === "light" ? "Use dark background" : "Use light background"; };
    button.hidden = false;
    label();
    button.addEventListener("click", () => {
      if (root.dataset.mode === "light") delete root.dataset.mode; else root.dataset.mode = "light";
      save(root.dataset.mode || "dark");
      label();
    });
  });
})();
