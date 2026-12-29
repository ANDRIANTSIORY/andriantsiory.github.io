const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav-links");
const panels = [...document.querySelectorAll("main > section[id]")];
const links = [...nav.querySelectorAll('a[href^="#"]')];
const panelMap = new Map(panels.map(panel => [panel.id, panel]));

function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}

function showPanel(id, {focus = false, scroll = false} = {}) {
  const selected = panelMap.get(id) || panelMap.get("home");
  panels.forEach(panel => { panel.hidden = panel !== selected; });
  links.forEach(link => {
    const active = link.hash === "#" + selected.id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  closeMenu();
  if (scroll) window.scrollTo(0, 0);
  if (focus) {
    const heading = selected.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({preventScroll: true});
    }
  }
}

document.documentElement.classList.add("js");
showPanel(location.hash.slice(1));
document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !panelMap.has(link.hash.slice(1)) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  const id = link.hash.slice(1);
  if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  showPanel(id, {focus: true, scroll: true});
});
window.addEventListener("popstate", () => showPanel(location.hash.slice(1), {scroll: true}));
window.addEventListener("hashchange", () => {
  const id = location.hash.slice(1);
  if (panelMap.has(id) || !id) showPanel(id, {scroll: true});
});
menu.addEventListener("click", () => {
  if (menu.getAttribute("aria-expanded") === "true") closeMenu();
  else { menu.setAttribute("aria-expanded", "true"); nav.classList.add("open"); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); }
});
const filter = document.querySelector("#publication-year");
document.querySelector(".publication-filter").hidden = false;
filter.addEventListener("change", () => {
  let count = 0;
  document.querySelectorAll(".publication").forEach(publication => {
    publication.hidden = filter.value !== "all" && filter.value !== publication.dataset.year;
    if (!publication.hidden) count++;
  });
  document.querySelector("#filter-status").textContent = count + " publications shown.";
});
document.getElementById("copyright-year").textContent = new Date().getFullYear();
