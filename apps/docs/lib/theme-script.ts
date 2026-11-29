// A string, not a module, because it must run as a blocking inline script in
// <head> before paint or the wrong theme flashes.
export const themeScript = `(function(){
  try {
    var stored = localStorage.getItem("fr-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();`;

export const THEME_STORAGE_KEY = "fr-theme";

// Applied before paint for the same reason as the theme, so the first paint
// already shows the stored flavor.
export const flavorScript = `(function(){
  try {
    var stored = localStorage.getItem("fr-flavor");
    if (stored === "css-modules" || stored === "tailwind" || stored === "stylex") {
      document.documentElement.setAttribute("data-flavor", stored);
    }
  } catch (e) {}
})();`;
