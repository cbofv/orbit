/* Orbit: search and tab rows.
   Search opens as a panel in the middle of the screen (the round search
   button on the sidebar, or ⌘K). Rows of tabs that don't fit (the Vault, the
   Guide) scroll sideways. The old sidebar (#drawer) stays in the page, hidden,
   because other scripts still read it. */
(function () {
  "use strict";
  if (!document.querySelector(".topbar")) return;
  const body = document.body;

  /* ---------- The old sidebar: never opens now ---------- */
  // Some scripts still ask for it (e.g. search on small screens): it stays shut.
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
    q.placeholder = "Search notes, cards, papers and tools";
    const close = () => { body.classList.remove("o-spot-open"); };
    q.addEventListener("focus", () => { body.classList.add("o-spot-open"); });
    spot.querySelector(".o-spot-scrim").addEventListener("click", () => { q.value = ""; q.dispatchEvent(new Event("input")); q.blur(); close(); });
    spot.addEventListener("focusout", () => setTimeout(() => { if (!spot.contains(document.activeElement)) close(); }, 0));
    addEventListener("hashchange", () => { if (body.classList.contains("o-spot-open")) { q.blur(); close(); } });
  }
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
