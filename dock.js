/* Orbit: the dock.
   Navigation lives in a dock at the bottom of the screen, like the one on an
   iPhone. It stays tucked away until you click the opener: a thin line (the
   default) or a small round button (Settings → Dock), unless Settings → Dock →
   Show the dock is set to Always. Hovering an icon shows
   its name. Subjects and Revision are folders that open above the dock. Drag
   the dock's icons, or a folder's, to put them in your own order, and hide the
   ones you don't use (Settings → Dock → Dock icons; saved on this device).
   Search opens as a panel in the middle of the screen.
   Reads the app's TABS and NAV_ICONS; the old sidebar (#drawer) stays in the
   page, hidden, because other scripts still read it. */
(function () {
  "use strict";
  if (typeof TABS === "undefined" || !document.querySelector(".topbar")) return;
  const root = document.documentElement, body = document.body;
  const esc = OrbitUtil.esc;
  const ICONS = typeof NAV_ICONS !== "undefined" ? NAV_ICONS : {};
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d || '<circle cx="12" cy="12" r="3"/>'}</svg>`;
  const reduce = () => root.classList.contains("reduce-motion");
  const FOLDERS = ["Subjects", "Revision"];
  // Past papers and the Vault are one Vault page (two tabs), so one icon
  const MAIN = TABS.filter(t => !t.group && t.id !== "settings" && t.id !== "past-papers");
  // Each folder's order, as you arranged it (saved on this device)
  const ORDER_KEY = "orbit-folder-order";
  const readOrder = () => { try { return JSON.parse(localStorage.getItem(ORDER_KEY) || "{}") || {}; } catch (e) { return {}; } };
  // Icons you've hidden (Settings → Dock → Dock icons), on this device. Settings can't be hidden.
  const HIDE_KEY = "orbit-dock-hidden";
  let hidden = new Set();
  try { hidden = new Set(JSON.parse(localStorage.getItem(HIDE_KEY) || "[]")); } catch (e) {}
  const shown = id => id === "settings" || !hidden.has(id);
  const inFolder = g => {
    const all = TABS.filter(t => t.group === g && !t.noDock), saved = readOrder()[g] || [];
    const pos = id => { const i = saved.indexOf(id); return i < 0 ? 1e3 + all.findIndex(t => t.id === id) : i; };
    return all.slice().sort((a, b) => pos(a.id) - pos(b.id));
  };
  const visibleIn = g => inFolder(g).filter(t => shown(t.id));
  function saveOrder(g, ids) {
    const o = readOrder(), prev = o[g] || [];
    o[g] = ids.concat(prev.filter(x => !ids.includes(x))); // hidden icons keep their place at the end
    try { localStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch (e) {}
    if (g === "_dock") return;
    const tileIcon = dock.querySelector(`[data-folder="${g}"] .o-dock-folder`);
    if (tileIcon) tileIcon.innerHTML = visibleIn(g).slice(0, 9).map(t => svg(ICONS[t.id])).join("");
  }
  // The dock's own order: page ids and "folder:Name", as you arranged them
  const DOCK_DEFAULT = [...MAIN.map(t => t.id), ...FOLDERS.map(g => "folder:" + g), "settings"];
  const dockOrder = () => {
    const saved = (readOrder()._dock || []).filter(x => DOCK_DEFAULT.includes(x));
    DOCK_DEFAULT.forEach((x, i) => { if (!saved.includes(x)) saved.splice(Math.min(i, saved.length), 0, x); });
    return saved;
  };
  const currentId = () => (location.hash || "#home").slice(1).split("/")[0] || "home";

  /* ---------- Build ---------- */
  const wrap = document.createElement("div");
  wrap.className = "o-dock-wrap";
  const tile = t => `<a class="o-dock-item" href="#${t.id}" data-tab="${t.id}" aria-label="${esc(t.label)}">
      <span class="o-dock-icon">${svg(ICONS[t.id])}</span><span class="o-dock-tip" aria-hidden="true">${esc(t.label)}</span></a>`;
  const folderTile = g => `<button type="button" class="o-dock-item" data-folder="${g}" aria-label="${g}" aria-haspopup="true" aria-expanded="false" aria-controls="o-folder">
      <span class="o-dock-icon o-dock-folder">${visibleIn(g).slice(0, 9).map(t => svg(ICONS[t.id])).join("")}</span><span class="o-dock-tip" aria-hidden="true">${g}</span></button>`;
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
    </nav>`;
  body.appendChild(wrap);
  const opener = wrap.querySelector(".o-dock-open"), dock = wrap.querySelector(".o-dock");
  const folder = wrap.querySelector(".o-folder"), fGrid = folder.querySelector(".o-folder-grid"), fTitle = folder.querySelector(".o-folder-t");
  // The icons along the dock: hidden ones left out, and a folder with nothing showing in it
  const dockItems = () => dockOrder().filter(x => x.startsWith("folder:") ? shown(x) && visibleIn(x.slice(7)).length : shown(x));
  function drawDock() {
    dock.innerHTML = dockItems().map(x => x.startsWith("folder:") ? folderTile(x.slice(7)) : tile(TABS.find(t => t.id === x))).join("");
    if (typeof mark === "function") mark();
  }
  drawDock();

  /* ---------- Open and close ---------- */
  let lastFocus = null;
  const isOpen = () => wrap.classList.contains("open");
  // Settings → Dock → Show the dock: Always keeps it on screen (closing only closes a folder)
  const always = () => root.dataset.dockshow === "always";
  function setDock(open, focus, force) {
    if (!open && always() && !force) { closeFolder(false); return; }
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
  window.orbitDock = { open: () => setDock(true, true), close: () => setDock(false), toggle: () => setDock(!isOpen(), true), folder: g => { setDock(true); setTimeout(() => showFolder(g), reduce() ? 0 : 200); } };
  // "Choose a subject" buttons open the Subjects folder
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-o-subjects]")) { e.preventDefault(); window.orbitDock.folder("Subjects"); } });
  opener.addEventListener("click", e => setDock(!isOpen(), e.detail === 0));
  const follow = () => { if (always()) setDock(true); else if (isOpen()) setDock(false, false, true); };
  new MutationObserver(follow).observe(root, { attributes: true, attributeFilter: ["data-dockshow"] });
  follow();

  /* With the dock always on screen, pages leave exactly enough room under them for it
     (its height changes with names under the icons, the screen size and hidden icons) */
  function measure() {
    if (!always()) { root.style.removeProperty("--o-dock-space"); return; }
    const r = dock.getBoundingClientRect();
    if (!r.height) return;
    const space = Math.ceil(innerHeight - r.top + 16);
    if (space > 40 && space < innerHeight / 2) root.style.setProperty("--o-dock-space", space + "px");
  }
  new ResizeObserver(measure).observe(dock);
  addEventListener("resize", measure);
  wrap.addEventListener("transitionend", measure);
  new MutationObserver(() => requestAnimationFrame(measure)).observe(root, { attributes: true, attributeFilter: ["data-dockshow", "data-docknames"] });
  setTimeout(measure, 600);

  /* ---------- Folders ---------- */
  let openFolder = null;
  function showFolder(g) {
    if (openFolder === g) { closeFolder(true); return; }
    openFolder = g;
    const cur = currentId();
    fTitle.textContent = g;
    fGrid.innerHTML = visibleIn(g).map(t => `<a class="o-folder-item" href="#${t.id}" data-tab="${t.id}" draggable="false" title="${esc(t.label)}. Drag to move, or Alt and the arrow keys"${t.id === cur ? ' aria-current="page"' : ""}>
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

  /* ---------- Drag to rearrange (the dock, and inside a folder) ----------
     Mouse: press and move. Touch: press and hold, then move. Keyboard: Alt + arrow keys. */
  function sortable(box, itemSel, nameOf, save, liftOn) {
    let d = null, suppress = false;
    const items = () => [...box.querySelectorAll(itemSel)];
    const flip = move => {
      const others = items().filter(x => x !== d.el), before = new Map(others.map(x => [x, x.getBoundingClientRect()]));
      move();
      if (reduce()) return;
      others.forEach(x => {
        const a = before.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) x.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)", id: "o-flip" });
      });
    };
    // Keep the dragged icon under the pointer, wherever it now sits
    const follow = e => {
      d.el.style.transform = "none";
      const r = d.el.getBoundingClientRect();
      d.el.style.transform = `translate(${e.clientX - d.gx - r.left}px, ${e.clientY - d.gy - r.top}px) scale(1.08)`;
    };
    function begin(e) {
      d.on = true; liftOn.classList.add("o-sorting"); d.el.classList.add("dragging");
      try { d.el.setPointerCapture(e.pointerId); } catch (err) {}
      if (navigator.vibrate) try { navigator.vibrate(8); } catch (err) {}
    }
    function place(e) {
      follow(e);
      // (Icons still sliding into place are skipped, or a swap could flip straight back)
      const over = items().find(x => { if (x === d.el || x.getAnimations().some(an => an.id === "o-flip" && an.playState === "running")) return false; const r = x.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
      if (!over) return;
      const list = items(), after = list.indexOf(over) > list.indexOf(d.el);
      flip(() => box.insertBefore(d.el, after ? over.nextSibling : over));
      follow(e);
    }
    function end() {
      if (!d) return;
      clearTimeout(d.timer);
      if (d.on) {
        d.el.classList.remove("dragging"); d.el.style.transform = ""; liftOn.classList.remove("o-sorting");
        save(items().map(nameOf));
        suppress = true; setTimeout(() => { suppress = false; }, 60);
      }
      d = null;
    }
    box.addEventListener("pointerdown", e => {
      const el = e.target.closest(itemSel); if (!el || !box.contains(el) || e.button > 0) return;
      const r = el.getBoundingClientRect();
      d = { el, x0: e.clientX, y0: e.clientY, gx: e.clientX - r.left, gy: e.clientY - r.top, on: false, touch: e.pointerType !== "mouse", timer: 0 };
      if (d.touch) d.timer = setTimeout(() => { if (d && !d.on) begin(e); }, 300);
    });
    box.addEventListener("pointermove", e => {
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
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);
    box.addEventListener("touchmove", e => { if (d && d.on) e.preventDefault(); }, { passive: false });
    box.addEventListener("contextmenu", e => { if (d) e.preventDefault(); });
    box.addEventListener("dragstart", e => e.preventDefault());
    box.addEventListener("click", e => { if (suppress) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    box.addEventListener("keydown", e => {
      const el = e.target.closest(itemSel);
      if (!el || !e.altKey || !/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
      e.preventDefault(); e.stopPropagation();
      const back = e.key === "ArrowLeft" || e.key === "ArrowUp", sib = back ? el.previousElementSibling : el.nextElementSibling;
      if (!sib || !sib.matches(itemSel)) return;
      box.insertBefore(el, back ? sib : sib.nextSibling);
      el.focus();
      save(items().map(nameOf));
    });
  }
  sortable(fGrid, ".o-folder-item", x => x.dataset.tab, ids => saveOrder(openFolder, ids), folder);
  sortable(dock, ".o-dock-item", x => x.dataset.folder ? "folder:" + x.dataset.folder : x.dataset.tab, ids => saveOrder("_dock", ids), dock);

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
    if (isOpen() && !e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight") && dock.contains(document.activeElement)) {
      const items = [...dock.querySelectorAll(".o-dock-item")], i = items.indexOf(document.activeElement);
      items[(i + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length].focus();
      e.preventDefault();
    }
  }, true);

  /* ---------- Which page you're on ---------- */
  function mark() {
    const id = currentId(), t = TABS.find(x => x.id === id);
    const here = id === "past-papers" ? "vault" : id;
    dock.querySelectorAll("a[data-tab]").forEach(a => a.dataset.tab === here ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    dock.querySelectorAll("[data-folder]").forEach(b => b.classList.toggle("here", !!t && t.group === b.dataset.folder));
  }
  addEventListener("hashchange", () => { mark(); setDock(false); });
  mark();

  /* ---------- Settings → Dock → Dock icons: tap to hide or show ---------- */
  function setHidden(id, hide) {
    if (id === "settings") return;
    if (hide) hidden.add(id); else hidden.delete(id);
    try { localStorage.setItem(HIDE_KEY, JSON.stringify([...hidden])); } catch (e) {}
    closeFolder(false); drawDock(); drawHideList();
  }
  const hideChip = (id, label, icon) => `<button type="button" class="chip o-hide-chip" data-dockhide="${esc(id)}" aria-pressed="${shown(id)}" title="${shown(id) ? "Showing: tap to hide" : "Hidden: tap to show"}">${svg(icon)}<span>${esc(label)}</span></button>`;
  function hideListHTML() {
    const pages = dockOrder().filter(x => !x.startsWith("folder:") && x !== "settings").map(x => TABS.find(t => t.id === x));
    return `<p class="o-hide-h">In the dock</p><div class="chips o-hide-row">${pages.map(t => hideChip(t.id, t.label, ICONS[t.id])).join("")}${FOLDERS.map(g => hideChip("folder:" + g, g + " folder", inFolder(g).slice(0, 1).map(t => ICONS[t.id])[0])).join("")}</div>` +
      FOLDERS.map(g => `<p class="o-hide-h">In the ${esc(g)} folder${hidden.has("folder:" + g) ? " <small>(the folder is hidden)</small>" : ""}</p><div class="chips o-hide-row">${inFolder(g).map(t => hideChip(t.id, t.label, ICONS[t.id])).join("")}</div>`).join("");
  }
  function drawHideList() { const box = document.getElementById("o-hide-list"); if (box) box.innerHTML = hideListHTML(); }
  function addHideGroup() {
    if (document.getElementById("o-hide-list")) return true;
    const grid = document.querySelector("#pp-sec-dock .pp-grid");
    if (!grid) return false;
    grid.insertAdjacentHTML("beforeend", `<div class="pref-group pp-x pp-wide"><h3>Dock icons</h3><p class="pref-hint">Tap an icon to hide it from the dock, and tap it again to bring it back. Hidden pages can still be found with search. Settings always stays in the dock.</p><div id="o-hide-list"></div></div>`);
    drawHideList();
    grid.addEventListener("click", e => { const b = e.target.closest("[data-dockhide]"); if (b) setHidden(b.dataset.dockhide, b.getAttribute("aria-pressed") === "true"); });
    return true;
  }
  if (!addHideGroup()) { document.addEventListener("DOMContentLoaded", () => { if (!addHideGroup()) new MutationObserver((m, ob) => { if (addHideGroup()) ob.disconnect(); }).observe(body, { childList: true, subtree: true }); }); }
  window.orbitDock.hide = id => setHidden(id, true);
  window.orbitDock.show = id => setHidden(id, false);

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

/* ==========================================================================
   Top-bar widget: your streak, today's study time and days to the next exam.
   Click it for a little more and a way to log a session.
   ========================================================================== */
(function () {
  "use strict";
  const tools = document.querySelector(".topbar .dock");
  if (!tools || typeof store === "undefined") return;
  const esc = OrbitUtil.esc;
  const I = {
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 2.5-1-3 0-6 1-8z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
  };
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmt = m => (typeof fmtTime === "function" ? fmtTime(m) : m + "m");
  function stats() {
    const sess = store.sessions || [], today = day(new Date());
    const mins = sess.filter(s => s.date === today).reduce((a, s) => a + (+s.minutes || 0), 0);
    const days = new Set(sess.map(s => s.date)), d = new Date();
    if (!days.has(day(d))) d.setDate(d.getDate() - 1);
    let streak = 0; while (days.has(day(d))) { streak++; d.setDate(d.getDate() - 1); }
    const x = typeof nextExam === "function" ? nextExam() : null;
    let toExam = null;
    if (x) { const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()); toExam = Math.max(0, Math.round((new Date(x.date + "T00:00") - t0) / 864e5)); }
    const goal = typeof settings !== "undefined" && settings.goalMins ? settings.goalMins : 600;
    const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
    const week = sess.filter(s => s.date >= day(weekStart)).reduce((a, s) => a + (+s.minutes || 0), 0);
    return { mins, streak, x, toExam, goal, week, studiedToday: mins > 0 };
  }
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "o-widget"; btn.setAttribute("aria-haspopup", "dialog"); btn.setAttribute("aria-expanded", "false");
  const pop = document.createElement("div");
  pop.className = "o-widget-pop"; pop.hidden = true; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Your study at a glance");
  tools.insertBefore(btn, tools.firstChild);
  document.body.appendChild(pop);
  function draw() {
    const s = stats();
    btn.innerHTML = `<span class="ow-i${s.streak ? " on" : ""}" title="Study streak">${svg(I.flame)}<b>${s.streak}</b></span>`
      + `<span class="ow-i" title="Studied today">${svg(I.clock)}<b>${s.mins ? fmt(s.mins) : "0m"}</b></span>`
      + (s.x ? `<span class="ow-i" title="Days to your next exam">${svg(I.cal)}<b>${s.toExam === 0 ? "Today" : s.toExam + "d"}</b></span>` : "");
    btn.setAttribute("aria-label", `Streak ${s.streak} days, ${s.mins ? fmt(s.mins) : "nothing"} studied today${s.x ? `, ${s.toExam} days to your next exam` : ""}. Open details`);
    const pct = Math.min(100, Math.round(s.week / s.goal * 100));
    pop.innerHTML = `
      <div class="owp-row"><span class="owp-ico${s.streak ? " on" : ""}">${svg(I.flame)}</span><div><b>${s.streak ? `${s.streak}-day streak` : "No streak yet"}</b><span>${s.studiedToday ? "You’ve studied today. Nice." : s.streak ? "Study today to keep it going." : "Log a session today to start one."}</span></div></div>
      <div class="owp-row"><span class="owp-ico">${svg(I.clock)}</span><div><b>${s.mins ? fmt(s.mins) : "Nothing yet"} today</b><span>${fmt(s.week)} of your ${fmt(s.goal)} goal this week</span><i class="owp-bar"><i style="width:${pct}%"></i></i></div></div>
      ${s.x ? `<a class="owp-row" href="#exams"><span class="owp-ico">${svg(I.cal)}</span><div><b>${s.toExam === 0 ? "Exam today" : `${s.toExam} day${s.toExam === 1 ? "" : "s"} to go`}</b><span>${esc(s.x.subject)} ${esc(s.x.paper)}</span></div></a>` : ""}
      <a class="primary owp-go" href="#study-log">Log a session</a>`;
  }
  const open = on => {
    pop.hidden = !on; btn.setAttribute("aria-expanded", String(on));
    if (on) { draw(); const r = btn.getBoundingClientRect(); pop.style.top = (r.bottom + 8) + "px"; pop.style.right = Math.max(12, innerWidth - r.right) + "px"; }
  };
  btn.addEventListener("click", () => open(pop.hidden));
  document.addEventListener("pointerdown", e => { if (!pop.hidden && !pop.contains(e.target) && !btn.contains(e.target)) open(false); }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) { open(false); btn.focus(); } });
  pop.addEventListener("click", e => { if (e.target.closest("a")) open(false); });
  addEventListener("hashchange", () => open(false));
  addEventListener("resize", () => { if (!pop.hidden) open(true); });
  document.addEventListener("orbit-data", draw);
  draw();
  // Roll over at midnight
  setInterval(draw, 60000);
})();
})();

/* ==========================================================================
   Tab rows in the top bar (subject sections, the Vault, the guide): when they
   don't all fit, the row scrolls sideways. Scroll with a mouse wheel or trackpad,
   swipe on a touch screen, or drag with the mouse. The edge with more tabs fades,
   and the tab you're on is always scrolled into view. No drop-down menus.
   ========================================================================== */
(function () {
  "use strict";
  const ROWS = ".seg, .vt-subtabs, .gx-tabs";
  const current = () => [...document.querySelectorAll(".subject-view:not([hidden]) > .s-main > .seg, #view-vault:not([hidden]) > .vt-subtabs, #view-guide:not([hidden]) > .gx-tabs")];
  const fade = row => {
    const more = row.scrollWidth - row.clientWidth > 4;
    row.classList.toggle("seg-fade-r", more && row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
    row.classList.toggle("seg-fade-l", more && row.scrollLeft > 4);
    row.classList.toggle("o-tabs-scroll", more);
  };
  // Keep the selected tab in view, with a little room so the fade doesn't cover it
  function reveal(row, smooth) {
    if (!row || !row.getClientRects().length) return;
    const cur = row.querySelector(':scope > [aria-selected="true"]');
    if (cur && row.scrollWidth > row.clientWidth + 1) {
      const rr = row.getBoundingClientRect(), cr = cur.getBoundingClientRect(), pad = 36;
      const by = cr.left < rr.left + pad ? cr.left - rr.left - pad : cr.right > rr.right - pad ? cr.right - rr.right + pad : 0;
      if (by) row.scrollBy({ left: by, behavior: smooth ? "smooth" : "auto" });
    }
    fade(row);
  }
  // A mouse wheel scrolls the row sideways while the pointer is over it
  document.addEventListener("wheel", e => {
    const row = e.target.closest && e.target.closest(ROWS);
    if (!row || row.scrollWidth <= row.clientWidth + 1 || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const max = row.scrollWidth - row.clientWidth;
    if ((e.deltaY < 0 && row.scrollLeft <= 0) || (e.deltaY > 0 && row.scrollLeft >= max - 1)) return;
    e.preventDefault();
    row.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? row.clientWidth : 1);
  }, { passive: false });
  // Drag with a mouse (touch screens already swipe). Not on the Vault's tabs, which drag to reorder.
  let drag = null;
  document.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const row = e.target.closest && e.target.closest(".seg, .gx-tabs");
    if (!row || row.scrollWidth <= row.clientWidth + 1) return;
    drag = { row, x: e.clientX, left: row.scrollLeft, moved: false };
  });
  document.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    drag.moved = true; drag.row.classList.add("o-tabs-drag");
    drag.row.scrollLeft = drag.left - dx;
  });
  const end = () => { if (!drag) return; const d = drag; drag = null; d.row.classList.remove("o-tabs-drag"); if (d.moved) { const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; addEventListener("click", stop, { capture: true, once: true }); setTimeout(() => removeEventListener("click", stop, { capture: true }), 0); } };
  document.addEventListener("pointerup", end);
  document.addEventListener("pointercancel", end);
  document.addEventListener("scroll", e => { if (e.target.matches && e.target.matches(ROWS)) fade(e.target); }, true);
  // When a tab is chosen, bring it into view
  new MutationObserver(ms => { const rows = new Set(); ms.forEach(m => { const r = m.target.parentElement; if (r && r.matches(ROWS) && m.target.getAttribute("aria-selected") === "true") rows.add(r); }); rows.forEach(r => reveal(r, true)); })
    .observe(document.body, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
  let t = 0;
  const later = () => { clearTimeout(t); t = setTimeout(() => current().forEach(r => reveal(r)), 80); };
  addEventListener("resize", later);
  addEventListener("hashchange", later);
  setTimeout(later, 600);
  // The Vault redraws its tabs, then asks for them to be checked again
  window.orbitFitTabs = () => current().forEach(r => reveal(r));
})();
