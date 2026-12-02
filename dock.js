/* The Orchard: the dock.
   Navigation lives in a dock at the bottom of the screen, like the one on an
   iPhone. It stays tucked away until you click the opener: a thin line (the
   default) or a small round button (Settings → Dock). Hovering an icon shows
   its name. Subjects and Revision are folders that open above the dock; drag
   inside a folder to put its pages in your own order.
   Search opens as a panel in the middle of the screen.
   Reads the app's TABS and NAV_ICONS; the old sidebar (#drawer) stays in the
   page, hidden, because other scripts still read it. */
(function () {
  "use strict";
  if (typeof TABS === "undefined" || !document.querySelector(".topbar")) return;
  const root = document.documentElement, body = document.body;
  const esc = OrchardUtil.esc;
  const ICONS = typeof NAV_ICONS !== "undefined" ? NAV_ICONS : {};
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d || '<circle cx="12" cy="12" r="3"/>'}</svg>`;
  const reduce = () => root.classList.contains("reduce-motion");
  const FOLDERS = ["Subjects", "Revision"];
  const MAIN = TABS.filter(t => !t.group && t.id !== "settings");
  // Each folder's order, as you arranged it (saved on this device)
  const ORDER_KEY = "orchard-folder-order";
  const readOrder = () => { try { return JSON.parse(localStorage.getItem(ORDER_KEY) || "{}") || {}; } catch (e) { return {}; } };
  const inFolder = g => {
    const all = TABS.filter(t => t.group === g), saved = readOrder()[g] || [];
    const pos = id => { const i = saved.indexOf(id); return i < 0 ? 1e3 + all.findIndex(t => t.id === id) : i; };
    return all.slice().sort((a, b) => pos(a.id) - pos(b.id));
  };
  function saveOrder(g, ids) {
    const o = readOrder(); o[g] = ids;
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch (e) {}
    const tileIcon = dock.querySelector(`[data-folder="${g}"] .o-dock-folder`);
    if (tileIcon) tileIcon.innerHTML = inFolder(g).slice(0, 9).map(t => svg(ICONS[t.id])).join("");
  }
  const currentId = () => (location.hash || "#home").slice(1).split("/")[0] || "home";

  /* ---------- Build ---------- */
  const wrap = document.createElement("div");
  wrap.className = "o-dock-wrap";
  const tile = t => `<a class="o-dock-item" href="#${t.id}" data-tab="${t.id}" aria-label="${esc(t.label)}">
      <span class="o-dock-icon">${svg(ICONS[t.id])}</span><span class="o-dock-tip" aria-hidden="true">${esc(t.label)}</span></a>`;
  const folderTile = g => `<button type="button" class="o-dock-item" data-folder="${g}" aria-label="${g}" aria-haspopup="true" aria-expanded="false" aria-controls="o-folder">
      <span class="o-dock-icon o-dock-folder">${inFolder(g).slice(0, 9).map(t => svg(ICONS[t.id])).join("")}</span><span class="o-dock-tip" aria-hidden="true">${g}</span></button>`;
  wrap.innerHTML = `
    <button type="button" class="o-dock-open" aria-label="Open the dock" aria-expanded="false" aria-controls="o-dock">
      <i class="o-dock-line" aria-hidden="true"></i>
      <span class="o-dock-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="1.6"/><circle cx="12" cy="7" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="7" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="17" cy="12" r="1.6"/><circle cx="7" cy="17" r="1.6"/><circle cx="12" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg></span>
      <span class="o-dock-tip" aria-hidden="true">Menu</span>
    </button>
    <div class="o-folder" id="o-folder" role="dialog" aria-modal="false" aria-labelledby="o-folder-t" hidden>
      <div class="o-folder-head"><p class="o-folder-t" id="o-folder-t"></p><span class="o-folder-hint"><span class="o-fh-mouse">Drag to rearrange</span><span class="o-fh-touch">Hold and drag to rearrange</span></span></div>
      <div class="o-folder-grid"></div>
    </div>
    <nav class="o-dock" id="o-dock" aria-label="Main" inert>
      ${MAIN.map(tile).join("")}
      <span class="o-dock-sep" aria-hidden="true"></span>
      ${FOLDERS.map(folderTile).join("")}
      <span class="o-dock-sep" aria-hidden="true"></span>
      ${tile(TABS.find(t => t.id === "settings"))}
    </nav>`;
  body.appendChild(wrap);
  const opener = wrap.querySelector(".o-dock-open"), dock = wrap.querySelector(".o-dock");
  const folder = wrap.querySelector(".o-folder"), fGrid = folder.querySelector(".o-folder-grid"), fTitle = folder.querySelector(".o-folder-t");

  /* ---------- Open and close ---------- */
  let lastFocus = null;
  const isOpen = () => wrap.classList.contains("open");
  function setDock(open, focus) {
    if (open === isOpen()) return;
    if (!open) closeFolder(false);
    wrap.classList.toggle("open", open);
    body.classList.toggle("o-dock-open", open);
    opener.setAttribute("aria-expanded", String(open));
    opener.setAttribute("aria-label", open ? "Close the dock" : "Open the dock");
    dock.inert = !open;
    if (open) {
      lastFocus = document.activeElement;
      if (focus) setTimeout(() => (dock.querySelector('[aria-current="page"]') || dock.querySelector(".o-dock-item"))?.focus({ preventScroll: true }), reduce() ? 0 : 120);
    } else if (focus && dock.contains(document.activeElement)) {
      opener.focus({ preventScroll: true });
    }
  }
  window.orchardDock = { open: () => setDock(true, true), close: () => setDock(false), toggle: () => setDock(!isOpen(), true) };
  opener.addEventListener("click", e => setDock(!isOpen(), e.detail === 0));

  /* ---------- Folders ---------- */
  let openFolder = null;
  function showFolder(g) {
    if (openFolder === g) { closeFolder(true); return; }
    openFolder = g;
    const cur = currentId();
    fTitle.textContent = g;
    fGrid.innerHTML = inFolder(g).map(t => `<a class="o-folder-item" href="#${t.id}" data-tab="${t.id}" draggable="false" title="${esc(t.label)}. Drag to move, or Alt and the arrow keys"${t.id === cur ? ' aria-current="page"' : ""}>
        <span class="o-dock-icon">${svg(ICONS[t.id])}</span><span class="o-folder-name">${esc(t.label)}</span></a>`).join("");
    dock.querySelectorAll("[data-folder]").forEach(b => b.setAttribute("aria-expanded", String(b.dataset.folder === g)));
    const btn = dock.querySelector(`[data-folder="${g}"]`);
    folder.hidden = false;
    // Grow out of the folder's own icon
    const r = btn.getBoundingClientRect(), fr = folder.getBoundingClientRect();
    folder.style.transformOrigin = `${Math.round(r.left + r.width / 2 - fr.left)}px 100%`;
    folder.classList.remove("in"); void folder.offsetWidth; folder.classList.add("in");
    setTimeout(() => fGrid.querySelector("a")?.focus({ preventScroll: true }), reduce() ? 0 : 60);
  }
  function closeFolder(focusBack) {
    if (!openFolder) return;
    const btn = dock.querySelector(`[data-folder="${openFolder}"]`);
    openFolder = null;
    folder.hidden = true; folder.classList.remove("in");
    dock.querySelectorAll("[data-folder]").forEach(b => b.setAttribute("aria-expanded", "false"));
    if (focusBack && btn) btn.focus({ preventScroll: true });
  }

  /* ---------- Drag to rearrange a folder ---------- */
  // Mouse: press and move. Touch: press and hold, then move. Keyboard: Alt + arrow keys.
  (function folderDrag() {
    let d = null, suppress = false;
    const items = () => [...fGrid.querySelectorAll(".o-folder-item")];
    const flip = move => {
      const others = items().filter(x => x !== d.el), before = new Map(others.map(x => [x, x.getBoundingClientRect()]));
      move();
      if (reduce()) return;
      others.forEach(x => {
        const a = before.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) x.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
    };
    // Keep the dragged icon under the pointer, wherever it now sits in the grid
    const follow = e => {
      d.el.style.transform = "none";
      const r = d.el.getBoundingClientRect();
      d.el.style.transform = `translate(${e.clientX - d.gx - r.left}px, ${e.clientY - d.gy - r.top}px) scale(1.08)`;
    };
    function begin(e) {
      d.on = true; folder.classList.add("o-folder-drag"); d.el.classList.add("dragging");
      try { d.el.setPointerCapture(e.pointerId); } catch (err) {}
      if (navigator.vibrate) try { navigator.vibrate(8); } catch (err) {}
    }
    function place(e) {
      follow(e);
      // The icon under the pointer (ignoring the one being dragged)
      const over = items().find(x => { if (x === d.el) return false; const r = x.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      if (!over) return;
      const list = items(), after = list.indexOf(over) > list.indexOf(d.el);
      flip(() => fGrid.insertBefore(d.el, after ? over.nextSibling : over));
      follow(e);
    }
    function end() {
      if (!d) return;
      clearTimeout(d.timer);
      if (d.on) {
        d.el.classList.remove("dragging"); d.el.style.transform = ""; folder.classList.remove("o-folder-drag");
        saveOrder(openFolder, items().map(x => x.dataset.tab));
        suppress = true; setTimeout(() => { suppress = false; }, 60);
      }
      d = null;
    }
    fGrid.addEventListener("pointerdown", e => {
      const el = e.target.closest(".o-folder-item"); if (!el || e.button > 0) return;
      const r = el.getBoundingClientRect();
      d = { el, x0: e.clientX, y0: e.clientY, gx: e.clientX - r.left, gy: e.clientY - r.top, on: false, touch: e.pointerType !== "mouse", timer: 0 };
      if (d.touch) d.timer = setTimeout(() => { if (d && !d.on) begin(e); }, 300);
    });
    fGrid.addEventListener("pointermove", e => {
      if (!d) return;
      const moved = Math.hypot(e.clientX - d.x0, e.clientY - d.y0);
      if (!d.on) {
        if (d.touch) { if (moved > 8) { clearTimeout(d.timer); d = null; } return; }
        if (moved < 6) return;
        begin(e);
      }
      e.preventDefault();
      place(e);
    });
    fGrid.addEventListener("pointerup", end);
    fGrid.addEventListener("pointercancel", end);
    fGrid.addEventListener("touchmove", e => { if (d && d.on) e.preventDefault(); }, { passive: false });
    fGrid.addEventListener("contextmenu", e => { if (d) e.preventDefault(); });
    fGrid.addEventListener("dragstart", e => e.preventDefault());
    fGrid.addEventListener("click", e => { if (suppress) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    // Keyboard: Alt + arrow keys move the focused page
    fGrid.addEventListener("keydown", e => {
      const el = e.target.closest(".o-folder-item");
      if (!el || !e.altKey || !/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
      e.preventDefault(); e.stopPropagation();
      const back = e.key === "ArrowLeft" || e.key === "ArrowUp", sib = back ? el.previousElementSibling : el.nextElementSibling;
      if (!sib) return;
      fGrid.insertBefore(el, back ? sib : sib.nextSibling);
      el.focus();
      saveOrder(openFolder, items().map(x => x.dataset.tab));
    });
  })();

  wrap.addEventListener("click", e => {
    const f = e.target.closest("[data-folder]");
    if (f) { showFolder(f.dataset.folder); return; }
    const a = e.target.closest("a[data-tab]");
    if (!a) return;
    // Picking the page you're on just puts the dock away
    if (a.getAttribute("href") === "#" + currentId()) { e.preventDefault(); scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" }); }
    setDock(false);
  });
  // Click anywhere else to put it away
  document.addEventListener("pointerdown", e => { if (isOpen() && !wrap.contains(e.target)) setDock(false); }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && isOpen()) {
      if (openFolder) closeFolder(true); else setDock(false, true);
      e.stopPropagation();
      return;
    }
    // ⌘\ or Ctrl+\ opens and closes the dock (it used to toggle the sidebar)
    if ((e.metaKey || e.ctrlKey) && e.key === "\\") { e.preventDefault(); setDock(!isOpen(), true); return; }
    // Arrow keys move along the dock
    if (isOpen() && (e.key === "ArrowLeft" || e.key === "ArrowRight") && dock.contains(document.activeElement)) {
      const items = [...dock.querySelectorAll(".o-dock-item")], i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length].focus();
      e.preventDefault();
    }
  }, true);

  /* ---------- Which page you're on ---------- */
  function mark() {
    const id = currentId(), t = TABS.find(x => x.id === id);
    dock.querySelectorAll("a[data-tab]").forEach(a => a.dataset.tab === id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    dock.querySelectorAll("[data-folder]").forEach(b => b.classList.toggle("here", !!t && t.group === b.dataset.folder));
  }
  addEventListener("hashchange", () => { mark(); setDock(false); });
  mark();

  /* ---------- The old sidebar: never opens now ---------- */
  // Some scripts still ask for it (e.g. search on small screens); the dock answers instead.
  new MutationObserver(() => {
    if (!body.classList.contains("menu-open")) return;
    body.classList.remove("menu-open");
    document.getElementById("menu-btn")?.setAttribute("aria-expanded", "false");
  }).observe(body, { attributes: true, attributeFilter: ["class"] });

  /* ---------- Search: a panel in the middle of the screen ---------- */
  const searchBox = document.querySelector(".nav-search"), results = document.getElementById("nav-results"), q = document.getElementById("nav-q");
  if (searchBox && results && q) {
    const spot = document.createElement("div");
    spot.className = "o-spot";
    spot.innerHTML = `<div class="o-spot-scrim"></div><div class="o-spot-box" role="dialog" aria-label="Search"></div>`;
    body.appendChild(spot);
    spot.lastElementChild.append(searchBox, results);
    q.placeholder = "Search topics, quotes and terms";
    const close = () => { body.classList.remove("o-spot-open"); };
    q.addEventListener("focus", () => { setDock(false); body.classList.add("o-spot-open"); });
    spot.querySelector(".o-spot-scrim").addEventListener("click", () => { q.value = ""; q.dispatchEvent(new Event("input")); q.blur(); close(); });
    spot.addEventListener("focusout", () => setTimeout(() => { if (!spot.contains(document.activeElement)) close(); }, 0));
    addEventListener("hashchange", () => { if (body.classList.contains("o-spot-open")) { q.blur(); close(); } });
  }
})();
