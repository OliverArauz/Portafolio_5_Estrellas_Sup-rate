// =========================================================
// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer
// =========================================================

// 1. Mobile menu
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// 2. Color theme
const themeButton = document.getElementById("theme-btn");
const themeIcon = themeButton.querySelector(".theme-icon path");
const moonIcon = "M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.8 8.8 0 1 0 20.2 15.1Z";
const sunIcon = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2m0 16v2m10-10h-2M4 12H2m17.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m14.14 0-1.42-1.42M6.35 6.35 4.93 4.93";

const applyTheme = (isDark) => {
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeIcon.setAttribute("d", isDark ? sunIcon : moonIcon);
  themeButton.setAttribute("aria-label", `Cambiar a modo ${isDark ? "claro" : "oscuro"}`);
  themeButton.setAttribute("title", `Cambiar a modo ${isDark ? "claro" : "oscuro"}`);
  themeButton.setAttribute("aria-pressed", isDark);
};

applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme !== "dark");
});

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a section is selected
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 3. Current year in the footer
document.getElementById("anio").textContent = new Date().getFullYear();
