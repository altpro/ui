import { presets, presetStyles, presetMigrations } from "./presets.js";

// Lucide icons (lucide.dev, ISC). Paths only; the svg wrapper is shared.
const icons = {
  house: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  blocks: '<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-3"/>',
  rectangle: '<rect width="20" height="12" x="2" y="6" rx="2"/>',
  columns: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',
  tile: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
  confirm: '<path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  segmented: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  dropdown: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m8 10 4 4 4-4"/>',
  field: '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  check: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
  bubble: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  card: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>',
  path: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
  window: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
  collapse: '<path d="m3 10 2.5-2.5L3 5"/><path d="m3 19 2.5-2.5L3 14"/><path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/>',
  sheet: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 9v12"/><path d="M15 9v12"/>',
  table: '<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  alert: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  tabs: '<path d="M3 9a2 2 0 0 1 2-2h3l2-2h4l2 2h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  steps: '<path d="M10 12h11"/><path d="M10 18h11"/><path d="M10 6h11"/><path d="M4 10h2"/><path d="M4 6h1v4"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
  timeline: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><circle cx="4" cy="6" r="1.5"/><circle cx="4" cy="12" r="1.5"/><circle cx="4" cy="18" r="1.5"/>',
  trend: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  tree: '<path d="M21 12h-8"/><path d="M21 6H8"/><path d="M21 18h-8"/><path d="M3 6v4c0 1.1.9 2 2 2h3"/><path d="M3 10v6c0 1.1.9 2 2 2h3"/>',
  ellipsis: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  rows: '<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>',
  list: '<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
  upload: '<path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  expand: '<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="m7.5 4.27 9 5.15"/>',
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  speaker: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M12 6h.01"/><circle cx="12" cy="14" r="4"/><path d="M12 14h.01"/>',
  disc: '<circle cx="12" cy="12" r="10"/><path d="M6 12c0-1.7.7-3.2 1.8-4.2"/><circle cx="12" cy="12" r="2"/><path d="M18 12c0 1.7-.7 3.2-1.8 4.2"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
};
export const icon = (name) =>
  `<svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

// pages with a Vue component in resources/js/ get a JS badge
const js = '<span class="badge outlined sm ms-auto">JS</span>';
export const components = [
  ["accordion.html", "Accordion", "collapse"],
  ["alert.html", "Alert", "alert"],
  ["avatar.html", "Avatar", "user", js],
  ["badge.html", "Badge", "tag"],
  ["breadcrumb.html", "Breadcrumb", "path"],
  ["button.html", "Button", "rectangle"],
  ["card.html", "Card", "card"],
  ["check.html", "Check", "check"],
  ["combobox.html", "Combobox", "search", js],
  ["confirm.html", "Confirm dialog", "confirm", js],
  ["copy.html", "Copy button", "copy", js],
  ["datalist.html", "DataList", "rows", js],
  ["datatable.html", "DataTable", "sheet", js],
  ["datatimeline.html", "DataTimeline", "timeline", js],
  ["dl.html", "Description list", "list"],
  ["dialog.html", "Dialog", "window"],
  ["dropdown.html", "Dropdown", "dropdown"],
  ["field.html", "Field", "field", js],
  ["file.html", "File input", "upload", js],
  ["join.html", "Join", "columns"],
  ["link.html", "Link", "link"],
  ["loading.html", "Loading", "loader"],
  ["local-date.html", "Local date", "timeline", js],
  ["nav.html", "Nav", "panel"],
  ["heading.html", "Page heading", "rectangle", js],
  ["pagination.html", "Pagination", "ellipsis"],
  ["progress.html", "Progress", "gauge"],
  ["range.html", "Range", "sliders"],
  ["repeater.html", "Repeater", "rows", js],
  ["save-bar.html", "Save bar", "save"],
  ["segmented.html", "Segmented", "segmented"],
  ["stat.html", "Stat", "trend", js],
  ["steps.html", "Steps", "steps"],
  ["table.html", "Table", "table"],
  ["tabs.html", "Tabs", "tabs"],
  ["tile.html", "Tile", "tile"],
  ["timeline.html", "Timeline", "timeline"],
  ["toast.html", "Toast", "bell"],
  ["tooltip.html", "Tooltip", "bubble"],
  ["tree.html", "Tree", "tree"],
];
/* Every href is relative to demo/; `root` fixes them up from app/.
   Menu items: a string is a heading, [href, label, icon?, extra?] a link,
   [label, icon, items] a collapsible group. */
const menu = [
  ["index.html", "Getting started", "house"],
  ["Components", "blocks", components],
  ["theme.html", "Theme", "palette"],
  ["Application", "monitor", [
    ["app/dashboard.html", "Overview", "gauge"],
    ["app/products.html", "Products", "package"],
    ["app/activity.html", "Activity", "timeline"],
  ]],
  ["Recipes", "path", [
    ["app/recipe-products.html", "List page", "sheet"],
    ["app/recipe-product.html", "Edit page", "field"],
    ["app/recipe-media.html", "Tags and uploads", "upload"],
    ["app/recipe-settings.html", "Delete account", "x"],
    ["app/shell.html", "App shell", "panel"],
  ]],
];

const inApp = location.pathname.includes("/app/");
const root = inApp ? "../" : "";
const here = (inApp ? "app/" : "") + (location.pathname.split("/").pop() || "index.html");
const html = document.documentElement;

const crumbs = ["altpro/ui"];
// a product belongs to the list: Products stays current and the breadcrumb goes on to the product, whose name Workspace.vue fills in
const record = here === "app/product.html";
const link = ([href, label, ic, extra = ""], group) => {
  const current = href === (record ? "app/products.html" : here);
  if (current) crumbs.push(...(group ? [group] : []), label, ...(record ? ["Product"] : []));
  return `<a href="${href.startsWith("#") ? href : root + href}"${current ? ' aria-current="page"' : ""}>${ic ? icon(ic) + " " : ""}${label}${extra}</a>`;
};
const item = (it) =>
  typeof it === "string" ? `<h2>${it}</h2>`
  : Array.isArray(it[2]) ? `<details${it[0] === "Application" || !inApp || it[2].some((c) => c[0] === here) ? " open" : ""}><summary>${icon(it[1])} ${it[0]}</summary>${it[2].map((c) => link(c, it[0])).join("")}</details>`
  : link(it);
const nav = menu.map(item).join("");

const aside = document.querySelector("aside");
aside.id = "sidebar";
aside.className = "demo-sidebar";
document.body.classList.add("demo-shell");
aside.innerHTML = `
  <a class="demo-brand" href="${root}index.html">
    <span class="demo-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="4.5"/><path d="M16 1v6M16 25v6M1 16h6M25 16h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></span>
    <span>altpro/ui<span class="demo-brand-caption demo-sidebar-description">Tailwind v4 components</span></span>
  </a>
  <div class="demo-sidebar-filter">
    <label class="input sm">${icon("search")}<input type="search" id="demo-nav-filter" placeholder="Filter menu…" aria-label="Filter navigation" autocomplete="off"></label>
  </div>
  <nav class="nav demo-navigation" aria-label="Main">${nav}<p class="demo-nav-empty" hidden>No matching pages</p></nav>`;

const navEl = aside.querySelector("nav");
const navEmpty = navEl.querySelector(".demo-nav-empty");
const navFilter = aside.querySelector("#demo-nav-filter");
const initialOpen = new Map([...navEl.querySelectorAll("details")].map((d) => [d, d.open]));
navFilter.addEventListener("input", () => {
  const q = navFilter.value.trim().toLowerCase();
  let shown = 0;
  for (const a of navEl.querySelectorAll("a")) {
    const match = !q || a.textContent.toLowerCase().includes(q);
    a.hidden = !match;
    if (match) shown++;
  }
  for (const d of navEl.querySelectorAll("details")) {
    const has = [...d.querySelectorAll("a")].some((a) => !a.hidden);
    d.hidden = !has;
    d.open = q ? has : initialOpen.get(d);
  }
  navEmpty.hidden = shown > 0;
});

// a page can put its own controls inside <header>; they keep their place before the scheme switcher and theme button
const header = document.querySelector("header");
const extras = header.innerHTML;
header.className = "demo-header";
header.innerHTML = `
  <label class="btn ghost sm px-2"><input type="checkbox" id="menu" aria-label="Toggle sidebar">${icon("panel")}</label>
  <nav class="breadcrumb" aria-label="Breadcrumb">
    ${crumbs.map((c, i) => (i < crumbs.length - 1 ? `<a href="${root + ({ Application: "app/dashboard.html", Products: `app/products.html${sessionStorage.getItem("demo-list-search") ?? ""}` }[c] ?? "index.html")}">${c}</a>` : `<span aria-current="page">${c}</span>`)).join("")}
  </nav>
  <div class="ml-auto flex items-center gap-2 text-sm">
    ${extras}
    <div class="join" role="group" aria-label="Theme">
      ${[["", "System", "monitor"], ["light", "Light", "sun"], ["dark", "Dark", "moon"]]
        .map(([v, l, ic]) => `<button class="btn outlined sm px-2" data-value="${v}" title="${l}" aria-label="${l}">${icon(ic)}</button>`)
        .join("")}
    </div>
    <button class="btn outlined sm px-2" command="show-modal" commandfor="theme" title="Theme" aria-label="Theme">${icon("palette")}</button>
  </div>`;
// app pages are full-width screens, docs pages a readable column
document.querySelector("main").className = inApp ? "demo-main" : "demo-docs w-full max-w-5xl space-y-10 p-gap";

const themeBtns = document.querySelectorAll("header [data-value]");
const setTheme = (v, animate = false) => {
  if (!animate) {
    html.classList.add("demo-no-transitions");
    void html.offsetHeight;
  }
  localStorage.theme = v;
  if (v) html.dataset.theme = v;
  else delete html.dataset.theme;
  themeBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.value === v));
  if (!animate) requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove("demo-no-transitions")));
};
themeBtns.forEach((b) => (b.onclick = () => setTheme(b.dataset.value)));
setTheme(localStorage.theme || "", true);

const presetStyle = document.createElement("style");
presetStyle.textContent = presetStyles;
document.head.appendChild(presetStyle);
let activePreset = Object.hasOwn(presets, localStorage.preset) ? localStorage.preset : "default";
for (const [property, previous] of Object.entries(presetMigrations[activePreset] || {})) {
  if (html.style.getPropertyValue(property).trim() === previous) {
    html.style.setProperty(property, presets[activePreset].values[property]);
    localStorage.tokens = html.style.cssText;
  }
}

// theme drawer: every colour token as a light and a dark picker, plus the radius and the buttons' radius; overrides live in <html style> and localStorage.tokens
export const tokens = {
  Base: ["background", "foreground", "card", "card-foreground", "muted", "muted-foreground", "border", "input", "ring"],
  Intent: ["primary", "primary-foreground", "secondary", "secondary-foreground", "info", "info-foreground",
    "success", "success-foreground", "warning", "warning-foreground", "danger", "danger-foreground"],
};
document.body.insertAdjacentHTML("beforeend", `
  <dialog id="theme" class="dialog drawer divided" closedby="any" aria-labelledby="theme-title">
    <header>
      <h3 id="theme-title">Theme</h3>
      <button class="btn ghost sm" command="close" commandfor="theme" aria-label="Close">${icon("x")}</button>
    </header>
    <div class="field">
      <label for="theme-preset">Preset</label>
      <select id="theme-preset" class="input" aria-describedby="preset-description">
        ${Object.entries(presets).map(([value, preset]) => `<option value="${value}">${preset.name}</option>`).join("")}
      </select>
      <p class="hint" id="preset-description"></p>
    </div>
    <div class="space-y-2">
      <p id="radius-label" class="text-sm font-medium">Radius</p>
      <div class="join" role="radiogroup" aria-labelledby="radius-label">
        ${[["0", "Square"], ["", "Preset radius"], ["9999px", "Pill"]]
          .map(([v, l]) => `<label class="btn outlined sm"><input type="radio" name="radius" value="${v}"> ${l}</label>`).join("")}
      </div>
    </div>
    <div class="space-y-2">
      <p id="button-radius-label" class="text-sm font-medium">Buttons</p>
      <div class="join" role="radiogroup" aria-labelledby="button-radius-label">
        ${[["", "Same as radius"], ["9999px", "Pill"], ["0", "Square"]]
          .map(([v, l]) => `<label class="btn outlined sm"><input type="radio" name="button-radius" value="${v}"> ${l}</label>`).join("")}
      </div>
    </div>
    ${Object.entries(tokens).map(([group, names]) => `
    <div class="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 gap-y-1 text-sm">
      <p class="font-medium">${group}</p><p class="text-xs muted">Light</p><p class="text-xs muted">Dark</p>
      ${names.map((t) => `<code>${t}</code>` + ["light", "dark"].map((s) =>
        `<input type="color" data-token="${t}" aria-label="${t}, ${s}" class="h-7 w-10 cursor-pointer rounded-[min(var(--radius),0.375rem)] border border-border bg-transparent p-0.5">`).join("")).join("")}
    </div>`).join("")}
    <footer class="justify-end">
      <button class="btn ghost" id="theme-reset">Reset</button>
      <button class="btn primary" id="theme-copy">Copy CSS</button>
    </footer>
  </dialog>`);

const drawer = document.getElementById("theme");
// resolve a token in one scheme, then read it back through a canvas to get the hex a colour input needs
// ponytail: canvas clamps to sRGB, so a wide-gamut oklch default comes back slightly duller once its pair is edited
const probe = document.body.appendChild(document.createElement("i"));
probe.hidden = true;
const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
const read = (token, scheme) => {
  probe.style.colorScheme = scheme;
  probe.style.color = `var(--color-${token})`;
  ctx.fillStyle = getComputedStyle(probe).color;
  ctx.fillRect(0, 0, 1, 1);
  return "#" + [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((n) => n.toString(16).padStart(2, "0")).join("");
};
const sync = () => {
  drawer.querySelector("#theme-preset").value = activePreset;
  drawer.querySelector("#preset-description").textContent = presets[activePreset].description;
  drawer.querySelectorAll("[data-token]").forEach((c, i) => (c.value = read(c.dataset.token, i % 2 ? "dark" : "light")));
  drawer.querySelectorAll("[name=radius]").forEach((r) => (r.checked = r.value === (["0", "9999px"].includes(html.style.getPropertyValue("--radius")) ? html.style.getPropertyValue("--radius") : "")));
  drawer.querySelectorAll("[name=button-radius]").forEach((r) => (r.checked = r.value === html.style.getPropertyValue("--button-radius")));
};
drawer.oninput = ({ target: t }) => {
  if (t.id === "theme-preset") {
    activePreset = t.value;
    localStorage.preset = activePreset;
    html.removeAttribute("style");
    Object.entries(presets[activePreset].values).forEach(([key, value]) => html.style.setProperty(key, value));
    sync();
  }
  else if (t.name === "radius") html.style.setProperty("--radius", t.value || presets[activePreset].values["--radius"] || null);
  else if (t.name === "button-radius") html.style.setProperty("--button-radius", t.value || null);
  else if (t.dataset.token) {
    const [light, dark] = drawer.querySelectorAll(`[data-token="${t.dataset.token}"]`);
    html.style.setProperty(`--color-${t.dataset.token}`, `light-dark(${light.value}, ${dark.value})`);
  }
  localStorage.tokens = html.style.cssText;
};
document.getElementById("theme-reset").onclick = () => {
  activePreset = "default";
  localStorage.removeItem("preset");
  html.removeAttribute("style");
  localStorage.removeItem("tokens");
  sync();
};
// colours go in @theme, radius on :root (see theme.css); only what was changed is copied
document.getElementById("theme-copy").onclick = async ({ currentTarget: b }) => {
  const decl = (p) => `  ${p}: ${html.style.getPropertyValue(p)};\n`;
  const props = [...html.style];
  const colors = props.filter((p) => p.startsWith("--color-")).map(decl).join("");
  const other = props.filter((p) => !p.startsWith("--color-")).map(decl).join("");
  const css = (colors && `@theme {\n${colors}}\n`) + (other ? `:root {\n${other}}\n` : "")
    + (activePreset !== "default" ? `\n${presetStyles}\n` : "");
  await navigator.clipboard.writeText(css || "/* no changes from the defaults */\n");
  b.textContent = "Copied";
  setTimeout(() => (b.textContent = "Copy CSS"), 1500);
};
document.querySelectorAll('[command="show-modal"][commandfor="theme"]').forEach((btn) => {
  btn.onclick = (event) => { event.preventDefault(); sync(); drawer.showModal(); };
});
drawer.querySelector('[command="close"]').onclick = (event) => { event.preventDefault(); drawer.close(); };
const menuToggle = document.getElementById('menu');
const scrim = document.createElement('button');
scrim.className = 'demo-menu-scrim'; scrim.setAttribute('aria-label', 'Close sidebar');
scrim.onclick = () => { menuToggle.checked = false; menuToggle.focus(); };
document.body.append(scrim);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.checked && matchMedia('(width < 64rem)').matches) { menuToggle.checked = false; menuToggle.focus(); }
});

document.querySelectorAll("main pre:not([tabindex])").forEach((el) => el.setAttribute("tabindex", "0"));

sync();
