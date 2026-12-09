/* The Orchard: Practicals lab (#practicals, in the Revision folder, and a
   "Practicals lab" tab on Biology, Chemistry and Physics).
   The page lists every AQA required practical; choosing one opens the 3D lab
   (labs/practicals.html) full screen in a frame. The frame tells the site when a
   practical is finished, and the ticks are saved to your account. A tick can be
   cleared (↺) to do the practical again from scratch. */
(function () {
  "use strict";
  const H = OrchardUtil.esc;
  const root = document.getElementById("view-practicals");
  if (!root) return;
  const Doc = window.orchardDoc || ((n, d) => ({ data: JSON.parse(JSON.stringify(d)), save() {}, on() {} }));
  const prog = Doc("practicals", { done: {} });

  // Same order and ids as labs/rp-*.js
  const LIST = {
    Biology: [["b-microscopy", 1, "Microscopy"], ["b-microbiology", 2, "Microbiology", 1], ["b-osmosis", 3, "Osmosis"], ["b-food", 4, "Food tests"], ["b-enzymes", 5, "Enzymes"],
      ["b-photosynthesis", 6, "Photosynthesis"], ["b-reaction", 7, "Reaction time"], ["b-plants", 8, "Plant responses", 1], ["b-field", 9, "Field investigations"], ["b-decay", 10, "Decay", 1]],
    Chemistry: [["c-salts", 1, "Making salts"], ["c-titration", 2, "Titration", 1], ["c-electrolysis", 3, "Electrolysis"], ["c-temperature", 4, "Temperature changes"],
      ["c-rates-cross", "5a", "Rates: disappearing cross"], ["c-rates-gas", "5b", "Rates: gas collection"], ["c-chromatography", 6, "Chromatography"], ["c-ions", 7, "Identifying ions", 1], ["c-water", 8, "Water purification"]],
    Physics: [["p-shc", 1, "Specific heat capacity"], ["p-insulation", 2, "Thermal insulation", 1], ["p-resistance", 3, "Resistance of a wire"], ["p-iv", 4, "I–V characteristics"], ["p-density", 5, "Density"],
      ["p-spring", 6, "Force and extension"], ["p-accel", 7, "Acceleration"], ["p-waves", 8, "Waves"], ["p-light", 9, "Reflection and refraction", 1], ["p-ir", 10, "Infrared radiation"]]
  };
  const ALL = Object.values(LIST).flat();
  const ICON = '<path d="M9.5 3.5h5M10.5 3.5v6l-5.3 8.7a1.5 1.5 0 0 0 1.3 2.3h11a1.5 1.5 0 0 0 1.3-2.3l-5.3-8.7v-6"/><path d="M7.6 15h8.8"/>';

  const SUBJ = { bio: "Biology", chem: "Chemistry", phys: "Physics" };
  function cards(list) {
    const done = prog.data.done || {};
    return `<div class="lab-grid">${list.map(([id, num, title, triple]) => `<div class="lab-card${done[id] ? " done" : ""}">
      <button type="button" class="lab-open" data-lab="${H(id)}"><span class="lab-num">${H(String(num))}</span><span class="lab-t">${H(title)}${triple ? "<small>Triple only</small>" : ""}</span>${done[id] ? '<span class="lab-ok" aria-label="Done">✓</span>' : ""}</button>
      ${done[id] ? `<button type="button" class="lab-clear" data-labclear="${H(id)}" title="Clear the tick" aria-label="Clear the tick for ${H(title)}">↺</button>` : ""}</div>`).join("")}</div>`;
  }
  function counts(list) { const done = prog.data.done || {}; return list.filter(p => done[p[0]]).length; }
  /* The tab on a science page */
  function pane(el, def) {
    const sci = SUBJ[def.id], list = LIST[sci]; if (!list) return;
    const n = counts(list);
    el.innerHTML = `<section class="gm-one glass lab-pane-head"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON}</svg>
        <div><b>${n} of ${list.length} ${H(sci)} practicals done</b><span>Do each one on a 3D lab bench: plan it, take readings, graph them, then try exam questions.</span></div>
        <button type="button" class="primary" data-lab="${H(list.find(p => !(prog.data.done || {})[p[0]])?.[0] || list[0][0])}">${n ? (n === list.length ? "Do one again" : "Next practical") : "Start the first one"}</button></section>
      <div class="lab-sci">${cards(list)}${n ? `<p class="lab-note">Tap ↺ to clear a tick and do that practical again.</p>` : ""}</div>`;
    el.dataset.labPane = def.id;
  }
  window.orchardPanes = window.orchardPanes || {};
  Object.keys(SUBJ).forEach(id => { (window.orchardPanes[id] = window.orchardPanes[id] || {}).lab = pane; });

  function hub() {
    const done = prog.data.done || {}, n = ALL.filter(p => done[p[0]]).length;
    return `<div class="page-head"><h1 class="page-title">Practicals lab</h1><p class="page-sub">Every AQA GCSE science required practical on a 3D bench: plan it, do it, record and graph your results, then try exam questions.</p></div>
      <section class="gm-one glass"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON}</svg>
        <div><b>${n} of ${ALL.length} done</b><span>Opens full screen. Drag to look around the bench.</span></div>
        <button type="button" class="primary" data-lab="">Open the lab</button></section>
      ${Object.entries(LIST).map(([sci, list]) => `<section class="lab-sci"><h2>${H(sci)} <small>${counts(list)} of ${list.length}</small></h2>${cards(list)}</section>`).join("")}
      ${n ? `<p class="lab-note">Tap ↺ on a practical to clear its tick and do it again.</p>` : ""}`;
  }
  const draw = () => {
    if (open) return;
    if (location.hash.split("/")[0] === "#practicals") root.innerHTML = hub();
    // a science page's Practicals lab tab, if it's showing
    document.querySelectorAll("[data-lab-pane]").forEach(el => { if (!el.hidden) { const def = (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).find(d => d.id === el.dataset.labPane); if (def) pane(el, def); } });
  };
  function clear(id) {
    const p = ALL.find(x => x[0] === id); if (!p || !(prog.data.done || {})[id]) return;
    const d = Object.assign({}, prog.data.done); delete d[id]; prog.data.done = d; prog.save();
    try { const k = "orchard-lab-done", l = JSON.parse(localStorage.getItem(k) || "{}"); delete l[id]; localStorage.setItem(k, JSON.stringify(l)); } catch (e) {}
    if (typeof toast === "function") toast(`${p[2]}: tick cleared`);
    draw();
  }

  /* ----- the full-screen stage (same look as Krillion's) ----- */
  let ov = null, open = false;
  function openStage(id) {
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "gm-full"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
      document.body.appendChild(ov);
      ov.addEventListener("click", e => { if (e.target.closest("[data-lexit]")) closeStage(); });
      ov.addEventListener("keydown", e => { if (e.key === "Escape") { e.preventDefault(); closeStage(); } });
    }
    open = true; ov.hidden = false; document.documentElement.classList.add("gm-open");
    const src = (root.dataset.src || "labs/practicals.html") + (id ? "#" + encodeURIComponent(id) : "");
    ov.innerHTML = `<header class="gm-bar"><button type="button" class="chip sm" data-lexit>✕ Exit</button><h2>Practicals lab</h2></header><main class="gm-body gm-krillion"><iframe class="gm-frame" src="${H(src)}" title="Practicals lab" allow="fullscreen"></iframe></main>`;
    const fr = ov.querySelector("iframe");
    fr.addEventListener("load", () => { try { fr.contentWindow.focus(); } catch (e) {} });
  }
  function closeStage() {
    open = false;
    if (ov) { ov.hidden = true; ov.innerHTML = ""; }
    document.documentElement.classList.remove("gm-open");
    draw();
  }
  addEventListener("message", e => {
    const d = e.data, fr = ov && ov.querySelector("iframe");
    if (e.origin !== location.origin || !d || !fr || e.source !== fr.contentWindow) return;
    if (d.orchardLab === "ready") fr.contentWindow.postMessage({ orchardLab: "state", done: prog.data.done || {} }, location.origin);
    if (d.orchardLab === "done" && ALL.some(p => p[0] === d.id) && !(prog.data.done || {})[d.id]) {
      prog.data.done = Object.assign({}, prog.data.done, { [d.id]: Date.now() }); prog.save();
      if (typeof toast === "function") toast("Practical done ✓");
    }
    if (d.orchardLab === "undone") clear(d.id);
  });
  prog.on(draw);
  // Clicks on the Practicals lab page and on the science tabs
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-labclear]"); if (c && (root.contains(c) || c.closest("[data-lab-pane]"))) { e.preventDefault(); e.stopPropagation(); clear(c.dataset.labclear); return; }
    const b = e.target.closest("[data-lab]"); if (b && (root.contains(b) || b.closest("[data-lab-pane]"))) { e.preventDefault(); e.stopPropagation(); openStage(b.dataset.lab); }
  }, true);
  addEventListener("hashchange", () => { if (location.hash.split("/")[0] !== "#practicals" && open) closeStage(); draw(); });
  draw();
  window.orchardLab = { open: openStage, close: closeStage, clear };
})();
