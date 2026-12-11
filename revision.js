/* Orbit: revision tools.
   - Physics Equation sheet tab
   - Teach it back: explain a topic in your own words, then check it against the notes
   - Mind maps tab on every subject
   - Revision sheets: a topic's notes laid out to print or save as PDF
   Progress syncs with your account through orbitDoc. */
(function () {
  "use strict";
  const H = OrbitUtil.esc;
  const $ = id => document.getElementById(id);
  const say = m => { if (typeof toast === "function") toast(m); };
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ---------- a small synced document (local first, then your account) ---------- */
  window.orbitDoc = function (name, defaults) {
    const LS = "orbit-" + name, subs = [];
    const fresh = () => JSON.parse(JSON.stringify(defaults));
    let data = fresh(), doc = null;
    try { data = Object.assign(fresh(), JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) {}
    (async () => {
      try {
        if (!window.orbitStore) return;
        const db = await window.orbitStore.use("db"), user = await window.orbitStore.use("user");
        doc = db.doc(`data/users/${await user.id()}/${name}`);
        doc.onSnapshot(s => { if (s.exists) { data = Object.assign(fresh(), s.data()); try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) {} subs.forEach(f => f(data)); } }, () => {});
      } catch (e) {}
    })();
    return {
      get data() { return data; },
      save() {
        try { localStorage.setItem(LS, JSON.stringify(data)); } catch (e) {}
        if (doc) doc.set(JSON.parse(JSON.stringify(data))).catch(() => {});
      },
      on(f) { subs.push(f); },
    };
  };

  /* The Equation drill and Exam mixer were removed (December 2026): clear what they saved,
     on this device and in your account. Runs once per device; deleting is queued, so it
     still happens if you're offline, and does nothing if it's already gone. */
  (async () => {
    const DONE = "orbit-cleared-drill-mixer";
    try { if (localStorage.getItem(DONE)) return; } catch (e) { return; }
    try { ["orbit-eqdrill", "orbit-mixer", "orbit-drill-ui", "orbit-mixer-ui"].forEach(k => localStorage.removeItem(k)); } catch (e) {}
    try {
      if (!window.orbitStore) return;
      const db = await window.orbitStore.use("db"), id = await (await window.orbitStore.use("user")).id();
      if (!id) return;
      await Promise.all(["eqdrill", "mixer"].map(n => db.doc(`data/users/${id}/${n}`).delete()));
      localStorage.setItem(DONE, "1");
    } catch (e) {}
  })();

  /* A gentle reward hook for My Orbit (fun.js listens) */
  const grow = (kind, n) => document.dispatchEvent(new CustomEvent("orbit-grow", { detail: { kind, n: n || 1 } }));

  const EQ = window.ORBIT_EQ || [];


  /* ================= Physics equation sheet tab ================= */
  window.orbitPanes = window.orbitPanes || {};
  (window.orbitPanes.phys = window.orbitPanes.phys || {}).eqsheet = function (el) {
    const ph = EQ.filter(e => e.subject === "Physics"), groups = [...new Set(ph.map(e => e.g))];
    const hide = el.dataset.hide === "1";
    el.innerHTML = `
      <div class="eqs-head">
        <p class="muted">Every equation on AQA’s Physics Equations Sheet for GCSE Physics (8463), grouped by topic. <em class="ht">HT</em> means Higher tier only.</p>
        <div class="eqs-acts">
          <button type="button" class="chip" data-eshide aria-pressed="${hide}">${hide ? "Show all" : "Cover the symbols"}</button>
          <button type="button" class="chip" data-esprint>Print</button>
        </div>
      </div>
      ${hide ? '<p class="eqs-tip">Say each equation to yourself, then tap it to check.</p>' : ""}
      <div class="eqs-grid">${groups.map(g => `<section class="eqs-group glass"><h3>${H(g)}</h3><dl>${ph.filter(e => e.g === g).map(e => `
        <div class="eqs-row${hide ? " covered" : ""}"><dt>${H(e.name)}${e.ht ? ' <em class="ht">HT</em>' : ""}</dt>
          <dd><button type="button" class="eqs-sym" data-esreveal>${H(e.sym)}</button><span class="eqs-words">${H(e.words)}</span>
          <span class="eqs-units">${Object.values(e.vars).filter(v => v[1]).map(v => `${H(v[0])}: ${H(v[1])}`).join(" · ")}</span></dd></div>`).join("")}</dl></section>`).join("")}</div>`;
    if (!el.dataset.wired) {
      el.dataset.wired = "1";
      el.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.eshide !== undefined) { el.dataset.hide = el.dataset.hide === "1" ? "0" : "1"; window.orbitPanes.phys.eqsheet(el); return; }
        if (b.dataset.esreveal !== undefined) { b.closest(".eqs-row").classList.toggle("covered"); return; }
        if (b.dataset.esprint !== undefined) { printSheet("Physics equations", `<p class="sub">AQA GCSE Physics (8463). HT = Higher tier only.</p>` + groups.map(g => `<h2>${H(g)}</h2><table>${ph.filter(x => x.g === g).map(x => `<tr><td><b>${H(x.name)}</b>${x.ht ? " (HT)" : ""}</td><td class="sym">${H(x.sym)}</td><td>${H(x.words)}</td></tr>`).join("")}</table>`).join("")); return; }
      });
    }
  };

  /* ================= Printing (revision sheets) ================= */
  function printSheet(title, body) {
    const f = document.createElement("iframe");
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
    document.body.appendChild(f);
    const d = f.contentDocument;
    d.open();
    d.write(`<!doctype html><html><head><meta charset="utf-8"><title>${H(title)}</title><style>
      @page { margin: 14mm; }
      body { font: 10.5pt/1.45 Geist, system-ui, -apple-system, "Segoe UI", sans-serif; color: #111; margin: 0; }
      h1 { font-size: 17pt; margin: 0 0 2px; letter-spacing: -.01em; } .sub { color: #555; margin: 0 0 12px; font-size: 9.5pt; }
      h2 { font-size: 12pt; margin: 14px 0 4px; padding-bottom: 3px; border-bottom: 1.5px solid #1b2a4a; color: #1b2a4a; break-after: avoid; }
      h3 { font-size: 10.5pt; margin: 8px 0 2px; } p { margin: 0 0 5px; } ul { margin: 0 0 6px; padding-left: 16px; } li { margin: 0 0 2px; }
      .sum { font-weight: 600; } .g9 { border-left: 3px solid #1b2a4a; padding: 3px 8px; background: #f2f4f8; margin: 4px 0 6px; }
      .cols { columns: 2; column-gap: 18px; } .block { break-inside: avoid; }
      table { width: 100%; border-collapse: collapse; } td { border-bottom: 1px solid #ddd; padding: 4px 6px; vertical-align: top; } td.sym { font-weight: 600; white-space: nowrap; }
      blockquote { margin: 0 0 4px; padding-left: 8px; border-left: 2px solid #999; font-style: italic; }
      .foot { margin-top: 14px; color: #888; font-size: 8pt; }
    </style></head><body><h1>${H(title)}</h1>${body}<p class="foot">From Orbit · ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p></body></html>`);
    d.close();
    setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { say("Couldn’t open printing here."); } setTimeout(() => f.remove(), 60000); }, 250);
  }
  const notesOf = s => (typeof NOTES !== "undefined" && (NOTES[s.topic.id] || {})[s.name]) || null;
  function subBlock(s, withHead) {
    const n = notesOf(s), qs = typeof QUOTES !== "undefined" ? QUOTES.filter(q => q.t === s.topic.id && q.tags && q.tags.includes(s.name)).slice(0, 6) : [];
    if (!n && !qs.length) return "";
    return `<div class="block">${withHead ? `<h3>${H(s.name)}</h3>` : ""}${n ? `<p class="sum">${n.s}</p><ul>${n.p.map(x => `<li>${x}</li>`).join("")}</ul>${(n.more || []).map(([h, pts]) => `<p><b>${H(h)}</b></p><ul>${pts.map(x => `<li>${x}</li>`).join("")}</ul>`).join("")}${n.g9 ? `<div class="g9"><b>Grade 9:</b> ${n.g9}</div>` : ""}` : ""}
      ${qs.length ? `<p><b>Key quotes</b></p>${qs.map(q => `<blockquote>${H(q.q || q.m || "")}${q.who ? ` <span style="font-style:normal;color:#555">(${H(q.who)})</span>` : ""}</blockquote>`).join("")}` : ""}</div>`;
  }
  function sheetSubtopic(key) {
    const s = typeof subByKey === "function" && subByKey(key); if (!s) return;
    const body = subBlock(s, false);
    if (!body) { say("There are no notes for this yet."); return; }
    printSheet(s.name, `<p class="sub">${H(s.topic.def.title)} · ${H(s.topic.name)}</p>${body}`);
  }
  function sheetTopic(key) {
    const s = typeof subByKey === "function" && subByKey(key); if (!s) return;
    const t = s.topic, body = t.subs.map(x => subBlock(x, true)).join("");
    if (!body) { say("There are no notes for this topic yet."); return; }
    printSheet(t.name, `<p class="sub">${H(t.def.title)} · ${t.subs.length} parts</p><div class="cols">${body}</div>`);
  }

  /* ================= Sheets (dialogs) ================= */
  document.body.insertAdjacentHTML("beforeend", `
  <div class="sheet-wrap" id="tb-sheet" hidden>
    <div class="sheet-scrim" data-tbclose></div>
    <div class="sheet glass tb-sheet" role="dialog" aria-modal="true" aria-labelledby="tb-title">
      <div class="sheet-grab"></div>
      <div class="prefs-head"><div><p class="eyebrow" id="tb-eyebrow">Teach it back</p><h2 id="tb-title"></h2></div>
        <button type="button" class="icon-btn" data-tbclose aria-label="Close">${X}</button></div>
      <div id="tb-body"></div>
    </div>
  </div>
  <div class="sheet-wrap" id="rs-sheet" hidden>
    <div class="sheet-scrim" data-rsclose></div>
    <div class="sheet glass" role="dialog" aria-modal="true" aria-labelledby="rs-title">
      <div class="sheet-grab"></div>
      <div class="prefs-head"><div><p class="eyebrow">Revision sheet</p><h2 id="rs-title">Print or save as PDF</h2></div>
        <button type="button" class="icon-btn" data-rsclose aria-label="Close">${X}</button></div>
      <p class="pref-hint">Choose “Save as PDF” in the print window to keep a copy on your phone.</p>
      <div class="rs-choices" id="rs-choices"></div>
    </div>
  </div>`);

  /* ----- Revision sheet chooser ----- */
  let rsKey = null, rsReturn = null;
  function openRS(key) {
    const s = typeof subByKey === "function" && subByKey(key); if (!s) return;
    rsKey = key; rsReturn = document.activeElement;
    $("rs-choices").innerHTML = `<button type="button" class="rs-choice" data-rs="sub"><b>${H(s.name)}</b><span>Just this part, on one page</span></button>
      <button type="button" class="rs-choice" data-rs="topic"><b>${H(s.topic.name)}</b><span>The whole topic, all ${s.topic.subs.length} parts in two columns</span></button>`;
    $("rs-sheet").hidden = false;
  }
  const closeRS = () => { $("rs-sheet").hidden = true; rsReturn?.focus?.({ preventScroll: true }); };
  $("rs-sheet").addEventListener("click", e => {
    if (e.target.closest("[data-rsclose]")) { closeRS(); return; }
    const c = e.target.closest("[data-rs]"); if (!c) return;
    closeRS();
    if (c.dataset.rs === "sub") sheetSubtopic(rsKey); else sheetTopic(rsKey);
  });

  /* ----- Teach it back ----- */
  const STOPW = new Set("about above after again against because been before being below between both could does doing down during each from further have having here into itself just more most much must only other over same should some such than that their them then there these they this those through under until very were what when where which while will with would your also make made used uses using like many".split(" "));
  const keyWords = t => [...new Set((t.toLowerCase().match(/[a-zà-ÿ0-9]+/g) || []).filter(w => w.length > 3 && !STOPW.has(w)))];
  const stem = w => w.replace(/(ing|ed|es|s|ly)$/, "");
  let tb = null, rec = null;
  function openTB(key) {
    const s = typeof subByKey === "function" && subByKey(key), n = s && notesOf(s);
    if (!s) return;
    if (!n) { say("There are no notes to check against for this yet."); return; }
    const points = [stripTags(n.s), ...n.p.map(stripTags)].filter(Boolean);
    let draft = ""; try { draft = (JSON.parse(localStorage.getItem("orbit-teach") || "{}")[key] || {}).t || ""; } catch (e) {}
    tb = { key, s, points, step: "write", text: draft, ticks: [], ret: document.activeElement };
    $("tb-title").textContent = s.name;
    $("tb-eyebrow").textContent = `Teach it back · ${s.topic.def.title}`;
    renderTB();
    $("tb-sheet").hidden = false;
    setTimeout(() => { const t = $("tb-text"); if (t) t.focus(); }, 40);
  }
  function closeTB() { stopRec(); if (tb) saveDraft(); $("tb-sheet").hidden = true; tb?.ret?.focus?.({ preventScroll: true }); tb = null; }
  function saveDraft() { try { const all = JSON.parse(localStorage.getItem("orbit-teach") || "{}"); all[tb.key] = { t: tb.text, at: Date.now() }; localStorage.setItem("orbit-teach", JSON.stringify(all)); } catch (e) {} }
  const canRec = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  function renderTB() {
    const b = $("tb-body");
    if (tb.step === "write") {
      b.innerHTML = `<p class="pref-hint">Explain it as if you were teaching a friend who missed the lesson. No notes. Then check what you remembered.</p>
        <textarea class="input tb-text" id="tb-text" rows="8" placeholder="Start with the big idea, then the details…">${H(tb.text)}</textarea>
        <div class="tb-acts">${canRec ? `<button type="button" class="chip" data-tbmic aria-pressed="${!!rec}">${rec ? "Stop talking" : "Say it out loud"}</button>` : ""}
          <span class="muted" id="tb-count">${keyWords(tb.text).length} key words</span>
          <button type="button" class="primary" data-tbcheck>Check it</button></div>`;
      return;
    }
    const got = tb.ticks.filter(Boolean).length, pct = Math.round(got / tb.points.length * 100);
    const sug = pct >= 80 ? "green" : pct >= 50 ? "amber" : "red";
    const label = { green: "Confident", amber: "Getting there", red: "Struggled" };
    b.innerHTML = `<p class="pref-hint">Tick each point you covered. The ones that match your words are already ticked; change anything that’s wrong.</p>
      <ul class="tb-points">${tb.points.map((p, i) => `<li><label><input type="checkbox" data-tbp="${i}" ${tb.ticks[i] ? "checked" : ""}><span>${H(p)}</span></label></li>`).join("")}</ul>
      <div class="tb-score"><b>${got} of ${tb.points.length}</b><span>${pct}% covered</span><div class="tb-bar"><i style="width:${pct}%"></i></div></div>
      <p class="block-label">Rate this topic</p>
      <div class="chips tb-rate">${["red", "amber", "green"].map(r => `<button type="button" class="chip rag-${r}" data-tbrate="${r}" aria-pressed="${r === sug}">${label[r]}</button>`).join("")}</div>
      <div class="tb-acts"><button type="button" class="chip" data-tbback>Try again</button><button type="button" class="primary" data-tbsave>Save rating</button></div>`;
  }
  function check() {
    const mine = new Set(keyWords(tb.text).map(stem));
    tb.ticks = tb.points.map(p => { const kw = keyWords(p).map(stem); if (!kw.length) return false; const hit = kw.filter(w => mine.has(w)).length; return hit / kw.length >= 0.4 || hit >= 4; });
    tb.step = "check"; saveDraft(); stopRec(); renderTB();
  }
  function startRec() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition; if (!R) return;
    rec = new R(); rec.lang = "en-GB"; rec.continuous = true; rec.interimResults = false;
    rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) tb.text = (tb.text ? tb.text.replace(/\s*$/, " ") : "") + e.results[i][0].transcript.trim() + ". "; const t = $("tb-text"); if (t) { t.value = tb.text; $("tb-count").textContent = `${keyWords(tb.text).length} key words`; } };
    rec.onerror = () => { say("Couldn’t hear you. Check the microphone is allowed."); stopRec(); };
    rec.onend = () => { if (rec) { rec = null; if (tb && tb.step === "write") renderTB(); } };
    try { rec.start(); } catch (e) { rec = null; }
  }
  function stopRec() { if (rec) { const r = rec; rec = null; try { r.stop(); } catch (e) {} } }
  $("tb-sheet").addEventListener("input", e => { if (e.target.id === "tb-text" && tb) { tb.text = e.target.value; $("tb-count").textContent = `${keyWords(tb.text).length} key words`; } });
  $("tb-sheet").addEventListener("change", e => { const p = e.target.closest("[data-tbp]"); if (p && tb) { tb.ticks[+p.dataset.tbp] = p.checked; const sel = $("tb-sheet").querySelector("[data-tbrate][aria-pressed=true]")?.dataset.tbrate; renderTB(); if (sel) $("tb-sheet").querySelectorAll("[data-tbrate]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tbrate === sel))); } });
  $("tb-sheet").addEventListener("click", e => {
    if (e.target.closest("[data-tbclose]")) { closeTB(); return; }
    const b = e.target.closest("button"); if (!b || !tb) return;
    if (b.dataset.tbmic !== undefined) { if (rec) stopRec(); else startRec(); renderTB(); return; }
    if (b.dataset.tbcheck !== undefined) { if (keyWords(tb.text).length < 3) { say("Write or say a bit more first."); return; } check(); return; }
    if (b.dataset.tbback !== undefined) { tb.step = "write"; renderTB(); return; }
    if (b.dataset.tbrate) { $("tb-sheet").querySelectorAll("[data-tbrate]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); return; }
    if (b.dataset.tbsave !== undefined) {
      const r = $("tb-sheet").querySelector("[data-tbrate][aria-pressed=true]")?.dataset.tbrate;
      if (r && typeof setRating === "function") setRating(tb.s.key, r);
      grow("teach");
      say("Saved. Nice work explaining it.");
      tb.text = ""; saveDraft(); closeTB();
    }
  });

  /* Tiles in the subtopic view (capture phase, before the subject page's own clicks) */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-teach], [data-sheet]"); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    if (t.dataset.teach) openTB(t.dataset.teach); else openRS(t.dataset.sheet);
  }, true);
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (!$("tb-sheet").hidden) closeTB(); else if (!$("rs-sheet").hidden) closeRS();
  });

  /* ================= Mind maps (a tab on every subject) ================= */
  const mapsDoc = window.orbitDoc("mindmaps", { maps: {} });
  /* maps[id] = { def, name, at, nodes: [{id, p (parent id), t (text), x, y, c (colour index)}] } */
  const MAP_COLS = ["#7aa2ff", "#ff9f7a", "#7ad6a8", "#e7c45c", "#c792ea", "#5ccfe6", "#f78c9b"];
  const mm = {}; // per subject: { open: mapId|null, sel: nodeId, zoom, panX, panY }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  function newMap(def, from) {
    const id = uid(), nodes = [{ id: "c", p: null, t: from ? from.name : def.title, x: 0, y: 0, c: -1 }];
    if (from) {
      const subs = from.subs, n = subs.length;
      const R = Math.max(230, n * 34);
      subs.forEach((s, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2, r = R + (n > 8 ? (i % 2) * 60 : 0); nodes.push({ id: uid() + i, p: "c", t: s.name, x: Math.round(Math.cos(a) * r * 1.25), y: Math.round(Math.sin(a) * r * .62), c: i % MAP_COLS.length }); });
    }
    mapsDoc.data.maps[id] = { def: def.id, name: from ? from.name : `${def.title} map`, at: Date.now(), nodes };
    mapsDoc.save();
    return id;
  }
  function mapList(el, def) {
    const st = mm[def.id], maps = Object.entries(mapsDoc.data.maps).filter(([, m]) => m.def === def.id).sort((a, b) => b[1].at - a[1].at);
    const topics = [...new Set(def.subs.map(s => s.topic))];
    el.innerHTML = `
      <div class="mm-intro"><p class="muted">Build a map from memory, then open the notes to fill the gaps. Start blank, or from one of your topics.</p></div>
      <div class="mm-new glass"><p class="block-label">New mind map</p>
        <div class="chips"><button type="button" class="primary sm" data-mmnew>Blank map</button>${topics.map((t, i) => `<button type="button" class="chip sm" data-mmtopic="${i}">${H(t.name)}</button>`).join("")}</div></div>
      ${maps.length ? `<div class="mm-cards">${maps.map(([id, m]) => `<button type="button" class="mm-card glass" data-mmopen="${id}"><b>${H(m.name)}</b><span>${m.nodes.length - 1} branches · ${new Date(m.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></button>`).join("")}</div>` : '<p class="empty">No maps yet.</p>'}`;
    el._topics = topics;
    st.open = null;
  }
  function mapEditor(el, def) {
    const st = mm[def.id], m = mapsDoc.data.maps[st.open];
    if (!m) { mapList(el, def); return; }
    el.innerHTML = `
      <div class="mm-bar">
        <button type="button" class="chip sm" data-mmback>All maps</button>
        <input class="input mm-name" value="${H(m.name)}" maxlength="80" aria-label="Map name" data-mmname>
        <span class="mm-tools">
          <button type="button" class="chip sm" data-mmadd>Add branch</button>
          <button type="button" class="chip sm" data-mmdel>Delete</button>
          <button type="button" class="icon-btn" data-mmzoom="-1" aria-label="Zoom out">−</button>
          <button type="button" class="icon-btn" data-mmzoom="1" aria-label="Zoom in">+</button>
          <button type="button" class="chip sm" data-mmfit>Fit</button>
          <button type="button" class="chip sm" data-mmprint>Print</button>
          <button type="button" class="chip sm quiet" data-mmremove>Delete map</button>
        </span>
      </div>
      <div class="mm-stage" tabindex="0" aria-label="Mind map. Select a bubble, then Add branch or type to rename it. Drag to move."><svg class="mm-lines"></svg><div class="mm-nodes"></div></div>
      <p class="pref-hint">Tap a bubble to select it, double-tap to rename it. Drag bubbles to move them, drag the background to pan.</p>`;
    drawMap(el, def, true);
  }
  function mapBounds(m) {
    const xs = m.nodes.map(n => n.x), ys = m.nodes.map(n => n.y);
    return { x0: Math.min(...xs) - 120, x1: Math.max(...xs) + 120, y0: Math.min(...ys) - 60, y1: Math.max(...ys) + 60 };
  }
  function fit(el, def) {
    const st = mm[def.id], m = mapsDoc.data.maps[st.open], stage = el.querySelector(".mm-stage"); if (!m || !stage) return;
    const b = mapBounds(m), W = stage.clientWidth || 600, Hh = stage.clientHeight || 420;
    st.zoom = Math.max(.35, Math.min(1.4, Math.min(W / (b.x1 - b.x0), Hh / (b.y1 - b.y0))));
    st.panX = W / 2 - (b.x0 + b.x1) / 2 * st.zoom; st.panY = Hh / 2 - (b.y0 + b.y1) / 2 * st.zoom;
  }
  const colOf = (m, n) => { let x = n; while (x && x.c === undefined && x.p) x = m.nodes.find(k => k.id === x.p); return x && x.c >= 0 ? MAP_COLS[x.c % MAP_COLS.length] : "var(--acc)"; };
  function drawMap(el, def, refit) {
    const st = mm[def.id], m = mapsDoc.data.maps[st.open]; if (!m) return;
    if (refit || st.zoom === undefined) fit(el, def);
    const nodesEl = el.querySelector(".mm-nodes"), svg = el.querySelector(".mm-lines");
    const tr = `translate(${st.panX}px, ${st.panY}px) scale(${st.zoom})`;
    nodesEl.style.transform = tr; svg.style.transform = tr;
    const byId = Object.fromEntries(m.nodes.map(n => [n.id, n]));
    svg.innerHTML = m.nodes.filter(n => n.p && byId[n.p]).map(n => {
      const p = byId[n.p], mx = (p.x + n.x) / 2;
      return `<path d="M${p.x},${p.y} C${mx},${p.y} ${mx},${n.y} ${n.x},${n.y}" stroke="${colOf(m, n)}" stroke-width="${n.p === "c" ? 4 : 2.5}" fill="none" stroke-linecap="round"/>`;
    }).join("");
    nodesEl.innerHTML = m.nodes.map(n => `<div class="mm-node${n.id === "c" ? " root" : ""}${n.id === st.sel ? " sel" : ""}" data-mmn="${n.id}" style="left:${n.x}px;top:${n.y}px;--c:${colOf(m, n)}">${H(n.t) || "&nbsp;"}</div>`).join("");
  }
  function renameNode(el, def, id) {
    const st = mm[def.id], m = mapsDoc.data.maps[st.open], n = m && m.nodes.find(x => x.id === id); if (!n) return;
    const node = el.querySelector(`[data-mmn="${CSS.escape(id)}"]`); if (!node) return;
    node.innerHTML = `<input class="mm-edit" value="${H(n.t)}" maxlength="120" aria-label="Bubble text">`;
    const inp = node.querySelector("input"); inp.focus(); inp.select();
    let over = false;
    const done = keep => {
      if (over) return; over = true;
      // Look the bubble up again: a sync may have replaced the map since editing began
      const m2 = mapsDoc.data.maps[st.open], n2 = m2 && m2.nodes.find(x => x.id === id);
      if (keep && n2) { n2.t = inp.value.trim() || n2.t; m2.at = Date.now(); mapsDoc.save(); }
      drawMap(el, def);
    };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); done(true); } if (e.key === "Escape") { e.preventDefault(); done(false); } e.stopPropagation(); });
    inp.addEventListener("blur", () => done(true), { once: true });
  }
  function addBranch(el, def) {
    const st = mm[def.id], m = mapsDoc.data.maps[st.open]; if (!m) return;
    const par = m.nodes.find(n => n.id === st.sel) || m.nodes[0], kids = m.nodes.filter(n => n.p === par.id).length;
    let x, y;
    if (par.id === "c") { const a = kids * 1.1 - Math.PI / 2; x = Math.round(Math.cos(a) * 240); y = Math.round(Math.sin(a) * 170); }
    else { const root = m.nodes[0], dx = par.x - root.x, dy = par.y - root.y, len = Math.hypot(dx, dy) || 1; x = Math.round(par.x + dx / len * 170 + (kids - 1) * -dy / len * 55); y = Math.round(par.y + dy / len * 110 + (kids - 1) * dx / len * 55); }
    const n = { id: uid(), p: par.id, t: "New idea", x, y };
    if (par.id === "c") n.c = m.nodes.filter(k => k.p === "c").length % MAP_COLS.length;
    m.nodes.push(n); m.at = Date.now(); st.sel = n.id; mapsDoc.save(); drawMap(el, def);
    renameNode(el, def, n.id);
  }
  function wireMaps(el, def) {
    if (el.dataset.mmwired) return;
    el.dataset.mmwired = "1";
    el.addEventListener("click", e => {
      const st = mm[def.id], b = e.target.closest("button");
      if (b) {
        if (b.dataset.mmnew !== undefined) { st.open = newMap(def); st.sel = "c"; st.zoom = undefined; mapEditor(el, def); return; }
        if (b.dataset.mmtopic !== undefined) { st.open = newMap(def, el._topics[+b.dataset.mmtopic]); st.sel = "c"; st.zoom = undefined; mapEditor(el, def); say("Your topic’s parts are on the map. Add what you remember to each one."); return; }
        if (b.dataset.mmopen) { st.open = b.dataset.mmopen; st.sel = "c"; st.zoom = undefined; mapEditor(el, def); return; }
        if (b.dataset.mmback !== undefined) { mapList(el, def); return; }
        if (b.dataset.mmadd !== undefined) { addBranch(el, def); return; }
        if (b.dataset.mmdel !== undefined) {
          const m = mapsDoc.data.maps[st.open]; if (!m || st.sel === "c" || !st.sel) { say("Select a bubble to delete (not the middle one)."); return; }
          const gone = new Set([st.sel]); let grew = true;
          while (grew) { grew = false; m.nodes.forEach(n => { if (n.p && gone.has(n.p) && !gone.has(n.id)) { gone.add(n.id); grew = true; } }); }
          m.nodes = m.nodes.filter(n => !gone.has(n.id)); st.sel = "c"; m.at = Date.now(); mapsDoc.save(); drawMap(el, def); return;
        }
        if (b.dataset.mmzoom) { const stage = el.querySelector(".mm-stage"), f = +b.dataset.mmzoom > 0 ? 1.2 : 1 / 1.2, cx = stage.clientWidth / 2, cy = stage.clientHeight / 2; st.panX = cx - (cx - st.panX) * f; st.panY = cy - (cy - st.panY) * f; st.zoom *= f; drawMap(el, def); return; }
        if (b.dataset.mmfit !== undefined) { drawMap(el, def, true); return; }
        if (b.dataset.mmremove !== undefined) { if (!confirm("Delete this mind map?")) return; delete mapsDoc.data.maps[st.open]; mapsDoc.save(); mapList(el, def); return; }
        if (b.dataset.mmprint !== undefined) {
          const m = mapsDoc.data.maps[st.open], bd = mapBounds(m), svg = el.querySelector(".mm-lines").innerHTML;
          const boxes = m.nodes.map(n => `<text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="${n.id === "c" ? 20 : 14}" font-weight="${n.id === "c" || n.p === "c" ? 700 : 400}" fill="#111" stroke="#fff" stroke-width="6" paint-order="stroke">${H(n.t)}</text>`).join("");
          printSheet(m.name, `<svg viewBox="${bd.x0} ${bd.y0} ${bd.x1 - bd.x0} ${bd.y1 - bd.y0}" style="width:100%;max-height:240mm">${svg}${boxes}</svg>`);
        }
        return;
      }
    });
    el.addEventListener("input", e => { if (e.target.matches("[data-mmname]")) { const m = mapsDoc.data.maps[mm[def.id].open]; if (m) { m.name = e.target.value.slice(0, 80); m.at = Date.now(); clearTimeout(el._t); el._t = setTimeout(() => mapsDoc.save(), 600); } } });
    el.addEventListener("dblclick", e => { const n = e.target.closest("[data-mmn]"); if (n) renameNode(el, def, n.dataset.mmn); });
    el.addEventListener("keydown", e => {
      const st = mm[def.id]; if (!st.open || e.target.matches("input, textarea")) return;
      if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); renameNode(el, def, st.sel || "c"); }
      if (e.key === "Tab" && e.target.closest(".mm-stage")) { e.preventDefault(); addBranch(el, def); }
    });
    /* Drag a bubble to move it; drag the background to pan; a tap selects */
    let drag = null;
    el.addEventListener("pointerdown", e => {
      const st = mm[def.id]; if (!st.open || e.button !== 0) return;
      const stage = e.target.closest(".mm-stage"); if (!stage || e.target.closest("input")) return;
      const nEl = e.target.closest("[data-mmn]"), m = mapsDoc.data.maps[st.open];
      const node = nEl && m.nodes.find(n => n.id === nEl.dataset.mmn);
      drag = { x: e.clientX, y: e.clientY, id: node ? node.id : null, ox: node ? node.x : st.panX, oy: node ? node.y : st.panY, moved: false };
      stage.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", e => {
      if (!drag) return; const st = mm[def.id];
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      const node = drag.id && (mapsDoc.data.maps[st.open] || { nodes: [] }).nodes.find(n => n.id === drag.id);
      if (node) { node.x = Math.round(drag.ox + dx / st.zoom); node.y = Math.round(drag.oy + dy / st.zoom); }
      else { st.panX = drag.ox + dx; st.panY = drag.oy + dy; }
      drawMap(el, def);
    });
    el.addEventListener("pointerup", () => {
      if (!drag) return; const st = mm[def.id], d = drag; drag = null;
      if (d.moved && d.id && mapsDoc.data.maps[st.open]) { mapsDoc.data.maps[st.open].at = Date.now(); mapsDoc.save(); }
      if (!d.moved) {
        if (d.id) { if (st.sel === d.id && Date.now() - (st.lastTap || 0) < 450) { renameNode(el, def, d.id); return; } st.sel = d.id; st.lastTap = Date.now(); }
        else st.sel = null;
        drawMap(el, def);
      }
    });
    el.addEventListener("wheel", e => {
      const st = mm[def.id], stage = e.target.closest(".mm-stage"); if (!st.open || !stage || !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = stage.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top, f = e.deltaY < 0 ? 1.1 : 1 / 1.1;
      st.panX = cx - (cx - st.panX) * f; st.panY = cy - (cy - st.panY) * f; st.zoom = Math.max(.25, Math.min(2.5, st.zoom * f)); drawMap(el, def);
    }, { passive: false });
  }
  function mapsPane(el, def) {
    mm[def.id] = mm[def.id] || { open: null, sel: "c" };
    wireMaps(el, def);
    if (mm[def.id].open && mapsDoc.data.maps[mm[def.id].open]) mapEditor(el, def); else mapList(el, def);
  }
  /* Register the tab for every subject that has one (they are registered in app.js before this runs) */
  (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).forEach(def => { (window.orbitPanes[def.id] = window.orbitPanes[def.id] || {}).maps = mapsPane; });
  mapsDoc.on(() => {
    (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).forEach(def => {
      const el = def.el && def.el.panes && def.el.panes.maps, st = mm[def.id];
      if (el && !el.hidden && st && !el.querySelector(".mm-edit")) { if (st.open) drawMap(el, def); else mapList(el, def); }
    });
  });

})();
