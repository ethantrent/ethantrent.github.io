export const themeStorageKey = "ethan-portfolio-theme";

// Set the initial palette before paint. Without storage, follow the system.
export const themeBootScript = `(() => {
  let choice;
  try { choice = localStorage.getItem("${themeStorageKey}") } catch {}
  document.documentElement.dataset.theme = choice === "light" || choice === "dark"
    ? choice : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
})();`;
