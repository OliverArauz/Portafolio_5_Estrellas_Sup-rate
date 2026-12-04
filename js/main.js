// =========================================================
// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer
// =========================================================

// 1. Mobile menu
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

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

// 2. Current year in the footer
document.getElementById("anio").textContent = new Date().getFullYear();

// =========================================================
// 3. DEV PANEL: progress while you build the portfolio.
// DELETE this whole block before submitting
// (and the "DEV PANEL" block at the end of styles.css).
// =========================================================
const DEV_PANEL = true;

if (DEV_PANEL) {
  // Creates an element with text and adds it to a parent
  const make = (tag, text, parent) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.appendChild(node);
    return node;
  };

  // What is still missing in a section
  const missing = (section) => {
    const list = [];
    if (/Alex|Rivera/.test(section.textContent)) list.push("nombre de ejemplo");
    if (/your-username|example\.com/.test(section.innerHTML)) list.push("enlaces de ejemplo");
    if (section.querySelector('a[href="#"]')) list.push("enlace vacío (#)");
    if (section.querySelector(".captura.vacia, div.insignia")) list.push("imagen pendiente");
    const gaps = section.querySelectorAll(".falta").length;
    if (gaps) list.push(`${gaps} texto(s) por completar`);
    if (section.dataset.listo !== "si") list.push('sin confirmar (agrega data-listo="si")');
    return list;
  };

  const entries = [];

  // Page title, description and footer
  const headPending = [];
  const description = document.querySelector('meta[name="description"]').content;
  if (/Alex|Rivera/.test(document.title + description)) headPending.push("título o descripción");
  if (/Alex|Rivera/.test(document.querySelector(".logo").textContent)) headPending.push("logo del menú");
  if (/Alex|Rivera/.test(document.querySelector("footer").textContent)) headPending.push("pie de página");
  entries.push({ name: "Título, menú y pie", pending: headPending });

  // One entry per section
  document.querySelectorAll("main section").forEach((section) => {
    const label = section.querySelector(".etiqueta");
    entries.push({ name: label ? label.textContent : section.id, pending: missing(section) });
  });

  const done = entries.filter((e) => e.pending.length === 0).length;
  const percent = Math.round((done / entries.length) * 100);

  // Build the panel
  const panel = document.createElement("aside");
  panel.id = "dev-panel";
  panel.setAttribute("aria-label", "Progreso del portafolio");
  const details = document.createElement("details");
  panel.appendChild(details);
  make("summary", `Avance: ${done} de ${entries.length} · ${percent}%`, details);
  const bar = document.createElement("progress");
  bar.max = entries.length;
  bar.value = done;
  details.appendChild(bar);
  const ul = document.createElement("ul");
  details.appendChild(ul);
  entries.forEach((e) => {
    const li = make("li", "", ul);
    const ok = e.pending.length === 0;
    make("span", ok ? "✓ " : "○ ", li).className = ok ? "ok" : "no";
    li.appendChild(document.createTextNode(ok ? e.name : `${e.name}: falta ${e.pending.join(", ")}`));
  });
  document.body.appendChild(panel);
}
