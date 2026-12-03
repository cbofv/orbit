/* The Orchard: revision tools.
   - Equation drill (#drill): recall, rearrange, calculate and units, spaced out with boxes
   - Physics Equation sheet tab
   - Exam mixer (#mixer): a mixed paper from your subjects, weak topics first
   - Teach it back: explain a topic in your own words, then check it against the notes
   - Mind maps tab on every subject
   - Revision sheets: a topic's notes laid out to print or save as PDF
   Progress syncs with your account through orchardDoc. */
(function () {
  "use strict";
  const H = OrchardUtil.esc;
  const $ = id => document.getElementById(id);
  const say = m => { if (typeof toast === "function") toast(m); };
  const rnd = n => Math.floor(Math.random() * n);
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const addDays = (s, n) => { const [y, m, d] = s.split("-").map(Number), x = new Date(y, m - 1, d + n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ---------- a small synced document (local first, then your account) ---------- */
  window.orchardDoc = function (name, defaults) {
    const LS = "orchard-" + name, subs = [];
    const fresh = () => JSON.parse(JSON.stringify(defaults));
    let data = fresh(), doc = null;
    try { data = Object.assign(fresh(), JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) {}
    (async () => {
      try {
        if (!window.orchardStore) return;
        const db = await window.orchardStore.use("db"), user = await window.orchardStore.use("user");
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

  /* A gentle reward hook for My Orchard (fun.js listens) */
  const grow = (kind, n) => document.dispatchEvent(new CustomEvent("orchard-grow", { detail: { kind, n: n || 1 } }));

  const EQ = window.ORCHARD_EQ || [];
  const fmt = x => {
    if (!isFinite(x)) return "–";
    const a = Math.abs(x);
    if (a !== 0 && (a >= 1e6 || a < 1e-3)) return x.toExponential(2).replace("e", " × 10^").replace("+", "");
    const s = +x.toPrecision(3);
    return s.toLocaleString("en-GB", { maximumFractionDigits: 6 });
  };
  const pick = ([, , lo, hi, st]) => { if (lo === hi) return lo; const n = Math.round((hi - lo) / st); return +(lo + rnd(n + 1) * st).toFixed(6); };

  /* ================= Equation drill ================= */
  const drillDoc = window.orchardDoc("eqdrill", { b: {}, days: {}, best: 0 });
  /* b[id] = [box 0-5, next due day, times right, times seen] */
  const GAPS = [0, 1, 3, 7, 14, 30];
  const boxOf = id => (drillDoc.data.b[id] || [0])[0];
  const isDue = id => { const r = drillDoc.data.b[id]; return !r || r[1] <= todayStr(); };
  function mark(id, right) {
    const r = drillDoc.data.b[id] || [0, todayStr(), 0, 0];
    r[0] = right ? Math.min(5, r[0] + 1) : Math.max(0, r[0] - 2);
    r[1] = addDays(todayStr(), right ? GAPS[r[0]] : 0);
    r[2] += right ? 1 : 0; r[3] += 1;
    drillDoc.data.b[id] = r;
    const t = todayStr(); drillDoc.data.days[t] = (drillDoc.data.days[t] || 0) + 1;
    Object.keys(drillDoc.data.days).sort().slice(0, -60).forEach(k => delete drillDoc.data.days[k]);
  }

  /* Question makers. Each returns {eq, kind, prompt, options?, answer, unit?, explain} */
  function qRecall(eq) {
    const pool = mix(EQ.filter(e => e.subject === eq.subject && e.id !== eq.id && e.sym !== eq.sym)).slice(0, 3).map(e => e.sym);
    const options = mix([eq.sym, ...pool]);
    return { eq, kind: "Recall", prompt: `Which is the equation for <b>${H(eq.name.toLowerCase())}</b>?`, options, answer: eq.sym, explain: `${H(eq.words)}` };
  }
  function qWords(eq) {
    const pool = mix(EQ.filter(e => e.subject === eq.subject && e.id !== eq.id)).slice(0, 3).map(e => e.words);
    const options = mix([eq.words, ...pool]);
    return { eq, kind: "Recall", prompt: `What does <b class="eq-sym">${H(eq.sym)}</b> say in words?`, options, answer: eq.words, explain: `${H(eq.name)}` };
  }
  const swapOps = r => r.includes("÷") ? r.replace("÷", "×") : r.replace(/×/, "÷");
  const flip = r => { const m = r.match(/^(.+?) ÷ (.+)$/); return m ? `${m[2].replace(/^\((.*)\)$/, "$1")} ÷ ${m[1]}` : null; };
  function qRearrange(eq) {
    const ks = Object.keys(eq.forms || {});
    if (!ks.length) return null;
    const k = ks[rnd(ks.length)], right = eq.forms[k], [lhs, rhs] = right.split(" = ");
    const wrong = new Set();
    [swapOps(rhs), flip(rhs), ...ks.filter(x => x !== k).map(x => eq.forms[x].split(" = ")[1])].forEach(r => { if (r && r !== rhs) wrong.add(`${lhs} = ${r}`); });
    const w = mix([...wrong]).slice(0, 3);
    if (w.length < 2) return null;
    const name = (eq.vars[k] || [k])[0];
    return { eq, kind: "Rearrange", prompt: `Rearrange <b class="eq-sym">${H(eq.sym)}</b> to make <b>${H(name)}</b> the subject.`, options: mix([right, ...w]), answer: right, explain: `${H(right)}` };
  }
  function qCalc(eq, reverse) {
    const v = {};
    Object.entries(eq.vars).forEach(([k, d]) => { if (k !== eq.out) v[k] = pick(d); });
    v[eq.out] = eq.f(v);
    if (!isFinite(v[eq.out]) || v[eq.out] <= 0 && eq.out !== "x") return null;
    let ask = eq.out;
    if (reverse) {
      const ks = Object.keys(eq.forms || {}).filter(k => eq.vars[k] && eq.vars[k].length > 2 && eq.vars[k][2] !== eq.vars[k][3]);
      if (!ks.length) return null;
      ask = ks[rnd(ks.length)];
    }
    const [aname, aunit] = eq.vars[ask];
    const given = Object.keys(eq.vars).filter(k => k !== ask).map(k => {
      const [n, u] = eq.vars[k];
      return `${n} = ${fmt(v[k])}${u ? " " + u : ""}`;
    });
    const how = ask === eq.out ? `${eq.sym}` : `${eq.forms[ask]}`;
    return {
      eq, kind: reverse ? "Rearrange and calculate" : "Calculate", num: true,
      prompt: `${H(given.join(", "))}.<br>Calculate the <b>${H(aname)}</b>${aunit ? ` in ${H(aunit)}` : ""}.`,
      answer: v[ask], unit: aunit,
      explain: `Use <b class="eq-sym">${H(how)}</b>. ${H(aname[0].toUpperCase() + aname.slice(1))} = <b>${H(fmt(v[ask]))}${aunit ? " " + H(aunit) : ""}</b>`,
    };
  }
  const UNITS = [...new Set(EQ.flatMap(e => Object.values(e.vars).map(v => v[1])).filter(Boolean))];
  function qUnit(eq) {
    const ks = Object.keys(eq.vars).filter(k => eq.vars[k][1]);
    if (!ks.length) return null;
    const k = ks[rnd(ks.length)], [n, u] = eq.vars[k];
    if (/°|%/.test(u) && eq.subject !== "Physics") return null;
    const w = mix(UNITS.filter(x => x !== u)).slice(0, 3);
    return { eq, kind: "Units", prompt: `What is the unit of <b>${H(n)}</b>?`, options: mix([u, ...w]), answer: u, explain: `${H(n[0].toUpperCase() + n.slice(1))} is measured in <b>${H(u)}</b>.` };
  }
  const MAKERS = { recall: [qRecall, qWords], rearrange: [qRearrange, e => qCalc(e, true)], calc: [e => qCalc(e, false)], units: [qUnit] };
  function makeQ(eq, modes) {
    for (let t = 0; t < 10; t++) {
      const m = modes[rnd(modes.length)], fs = MAKERS[m], q = fs[rnd(fs.length)](eq);
      if (q) return q;
    }
    return qRecall(eq);
  }

  const drill = { subject: "Physics", modes: ["recall", "rearrange", "calc", "units"], ht: true, run: null };
  try { Object.assign(drill, JSON.parse(localStorage.getItem("orchard-drill-ui") || "{}"), { run: null }); } catch (e) {}
  const saveUI = () => { try { localStorage.setItem("orchard-drill-ui", JSON.stringify({ subject: drill.subject, modes: drill.modes, ht: drill.ht })); } catch (e) {} };
  const pool = () => EQ.filter(e => e.subject === drill.subject && (drill.ht || !e.ht));
  const tint = s => (typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[s.toLowerCase()]) || "var(--acc)";

  function startDrill(n, only) {
    const list = only || pool();
    const due = mix(list.filter(e => isDue(e.id))).sort((a, b) => boxOf(a.id) - boxOf(b.id));
    const rest = mix(list.filter(e => !isDue(e.id)));
    const picked = [...due, ...rest].slice(0, n);
    const qs = mix(picked.concat(picked.length < n ? mix(list).slice(0, n - picked.length) : [])).map(e => makeQ(e, drill.modes.length ? drill.modes : ["recall"]));
    drill.run = { qs, i: 0, right: 0, answered: null, wrong: [] };
    renderDrill();
  }

  function drillHome() {
    const list = pool(), all = EQ.filter(e => e.subject === drill.subject);
    const due = list.filter(e => isDue(e.id)).length, mastered = list.filter(e => boxOf(e.id) >= 4).length;
    const groups = [...new Set(list.map(e => e.g))];
    const today = drillDoc.data.days[todayStr()] || 0;
    return `
      <div class="page-head"><p class="eyebrow">Revision</p><h1 class="page-title">Equation drill</h1>
        <p class="page-sub">Short rounds that mix recalling, rearranging and using each equation. Ones you get wrong come back tomorrow; ones you know drift out to a month.</p></div>
      <div class="dr-subj chips" role="group" aria-label="Subject">${["Physics", "Chemistry", "Maths"].map(s => `<button type="button" class="chip" data-dsub="${s}" aria-pressed="${drill.subject === s}">${s}</button>`).join("")}</div>
      <section class="dr-hero glass" style="--c:${tint(drill.subject)}">
        <div class="dr-stats">
          <div><b>${due}</b><span>due now</span></div>
          <div><b>${mastered}<small> / ${list.length}</small></b><span>know well</span></div>
          <div><b>${today}</b><span>answered today</span></div>
        </div>
        <div class="dr-boxes" aria-label="How well you know each equation">${list.map(e => `<i class="b${boxOf(e.id)}" title="${H(e.name)}"></i>`).join("")}</div>
        <div class="dr-go">
          <button type="button" class="primary" data-dgo="10">Start a round of 10</button>
          <button type="button" class="chip" data-dgo="25">Long round (25)</button>
        </div>
      </section>
      <section class="dr-opts glass">
        <p class="block-label">Question types</p>
        <div class="chips">${[["recall", "Recall"], ["rearrange", "Rearrange"], ["calc", "Calculate"], ["units", "Units"]].map(([k, l]) => `<button type="button" class="chip" data-dmode="${k}" aria-pressed="${drill.modes.includes(k)}">${l}</button>`).join("")}</div>
        ${all.some(e => e.ht) ? `<label class="dr-ht"><input type="checkbox" data-dht ${drill.ht ? "checked" : ""}> Include Higher-tier equations</label>` : ""}
      </section>
      <section class="dr-list">
        ${groups.map(g => `<div class="dr-group"><p class="block-label">${H(g)}</p><ul>${list.filter(e => e.g === g).map(e => `<li>
          <span class="dr-dot b${boxOf(e.id)}" aria-hidden="true"></span>
          <span class="dr-name">${H(e.name)}${e.ht ? ' <em class="ht">HT</em>' : ""}</span>
          <span class="eq-sym">${H(e.sym)}</span>
          <button type="button" class="chip sm" data-done="${e.id}">Drill</button></li>`).join("")}</ul></div>`).join("")}
      </section>`;
  }

  function drillQ() {
    const r = drill.run, q = r.qs[r.i], a = r.answered;
    const opts = q.options ? `<div class="dr-opts-list">${q.options.map((o, i) => {
      let cls = "";
      if (a) cls = o === q.answer ? " right" : (a.pick === i ? " wrong" : "");
      return `<button type="button" class="dr-opt${cls}" data-dpick="${i}"${a ? " disabled" : ""}>${H(o)}</button>`;
    }).join("")}</div>` : `<form class="dr-num" data-dnum><input class="input" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer" ${a ? `value="${H(a.val)}" disabled` : ""}>${q.unit ? `<span>${H(q.unit)}</span>` : ""}${a ? "" : '<button type="submit" class="primary">Check</button>'}</form>`;
    return `
      <div class="dr-top"><button type="button" class="chip sm" data-dquit>End round</button>
        <div class="dr-prog"><i style="width:${(r.i / r.qs.length) * 100}%"></i></div><span>${r.i + 1} / ${r.qs.length}</span></div>
      <section class="dr-card glass" style="--c:${tint(q.eq.subject)}">
        <p class="eyebrow">${H(q.kind)} · ${H(q.eq.g)}</p>
        <p class="dr-prompt">${q.prompt}</p>
        ${opts}
        ${a ? `<div class="dr-fb ${a.right ? "ok" : "no"}"><b>${a.right ? "Right." : "Not quite."}</b> ${q.explain}${q.eq.note ? `<br><small>${H(q.eq.note)}</small>` : ""}</div>
          <div class="dr-next"><button type="button" class="primary" data-dnext>${r.i + 1 < r.qs.length ? "Next" : "See how you did"}</button></div>` : ""}
      </section>`;
  }

  function drillEnd() {
    const r = drill.run, pct = Math.round(r.right / r.qs.length * 100);
    if (pct > (drillDoc.data.best || 0)) drillDoc.data.best = pct;
    drillDoc.save();
    const wrong = [...new Map(r.wrong.map(e => [e.id, e])).values()];
    return `
      <section class="dr-card glass dr-end">
        <p class="eyebrow">Round done</p>
        <h2>${r.right} out of ${r.qs.length}</h2>
        <p class="page-sub">${pct >= 90 ? "Brilliant. These are sticking." : pct >= 60 ? "Good. The ones you missed come back tomorrow." : "Keep going. Little and often is what makes equations stick."}</p>
        ${wrong.length ? `<p class="block-label">Look at these again</p><ul class="dr-miss">${wrong.map(e => `<li><span>${H(e.name)}</span><span class="eq-sym">${H(e.sym)}</span></li>`).join("")}</ul>` : ""}
        <div class="dr-next">${wrong.length ? `<button type="button" class="chip" data-dagain>Drill just these</button>` : ""}<button type="button" class="primary" data-dgo="10">Another round</button><button type="button" class="chip" data-dquit>Back</button></div>
      </section>`;
  }

  const drillRoot = $("view-drill");
  function renderDrill() {
    if (!drillRoot) return;
    const r = drill.run;
    drillRoot.innerHTML = !r ? drillHome() : r.i >= r.qs.length ? drillEnd() : drillQ();
    const inp = drillRoot.querySelector(".dr-num input:not([disabled])");
    if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 30);
  }
  function answer(right, extra) {
    const r = drill.run, q = r.qs[r.i];
    r.answered = Object.assign({ right }, extra);
    if (right) r.right++; else r.wrong.push(q.eq);
    mark(q.eq.id, right);
    if (right) grow("drill");
    renderDrill();
  }
  const parseNum = s => {
    s = String(s).trim().replace(/,/g, "").replace(/\s*[x×]\s*10\s*\^\s*/i, "e").replace(/\s+/g, "");
    const m = s.match(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i);
    return m ? parseFloat(m[0]) : NaN;
  };
  if (drillRoot) {
    drillRoot.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.dsub) { drill.subject = b.dataset.dsub; saveUI(); renderDrill(); return; }
      if (b.dataset.dmode) { const k = b.dataset.dmode; drill.modes = drill.modes.includes(k) ? drill.modes.filter(x => x !== k) : [...drill.modes, k]; if (!drill.modes.length) drill.modes = [k]; saveUI(); renderDrill(); return; }
      if (b.dataset.dgo) { startDrill(+b.dataset.dgo); return; }
      if (b.dataset.done) { const e1 = EQ.find(x => x.id === b.dataset.done); drill.run = null; startDrill(4, [e1]); return; }
      if (b.dataset.dagain !== undefined) { const w = [...new Map(drill.run.wrong.map(x => [x.id, x])).values()]; startDrill(Math.max(5, w.length * 2), w); return; }
      if (b.dataset.dquit !== undefined) { if (drill.run) drillDoc.save(); drill.run = null; renderDrill(); return; }
      if (b.dataset.dpick !== undefined && drill.run && !drill.run.answered) { const q = drill.run.qs[drill.run.i], i = +b.dataset.dpick; answer(q.options[i] === q.answer, { pick: i }); return; }
      if (b.dataset.dnext !== undefined) { drill.run.i++; drill.run.answered = null; if (drill.run.i % 5 === 0) drillDoc.save(); renderDrill(); }
    });
    drillRoot.addEventListener("change", e => { if (e.target.matches("[data-dht]")) { drill.ht = e.target.checked; saveUI(); renderDrill(); } });
    drillRoot.addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target.closest("[data-dnum]"); if (!f || !drill.run || drill.run.answered) return;
      const val = f.querySelector("input").value, n = parseNum(val), q = drill.run.qs[drill.run.i];
      if (!isFinite(n)) { say("Type a number, like 12.5 or 3.2 × 10^4"); return; }
      const ok = Math.abs(n - q.answer) <= Math.max(Math.abs(q.answer) * 0.02, 1e-9) || +n.toPrecision(2) === +q.answer.toPrecision(2);
      answer(ok, { val });
    });
    drillDoc.on(() => { if (location.hash === "#drill" && !drill.run) renderDrill(); });
    addEventListener("hashchange", () => { if (location.hash.slice(1).split("/")[0] === "drill") renderDrill(); });
    if (location.hash === "#drill") renderDrill();
  }
  window.orchardDrill = { start(subject) { drill.subject = subject || drill.subject; location.hash = "#drill"; } };

  /* ================= Physics equation sheet tab ================= */
  window.orchardPanes = window.orchardPanes || {};
  (window.orchardPanes.phys = window.orchardPanes.phys || {}).eqsheet = function (el) {
    const ph = EQ.filter(e => e.subject === "Physics"), groups = [...new Set(ph.map(e => e.g))];
    const hide = el.dataset.hide === "1";
    el.innerHTML = `
      <div class="eqs-head">
        <p class="muted">Every equation on AQA’s Physics Equations Sheet for GCSE Physics (8463), grouped by topic. <em class="ht">HT</em> means Higher tier only.</p>
        <div class="eqs-acts">
          <button type="button" class="chip" data-eshide aria-pressed="${hide}">${hide ? "Show all" : "Cover the symbols"}</button>
          <button type="button" class="chip" data-esprint>Print</button>
          <button type="button" class="primary sm" data-esdrill>Drill them</button>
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
        if (b.dataset.eshide !== undefined) { el.dataset.hide = el.dataset.hide === "1" ? "0" : "1"; window.orchardPanes.phys.eqsheet(el); return; }
        if (b.dataset.esreveal !== undefined) { b.closest(".eqs-row").classList.toggle("covered"); return; }
        if (b.dataset.esprint !== undefined) { printSheet("Physics equations", `<p class="sub">AQA GCSE Physics (8463). HT = Higher tier only.</p>` + groups.map(g => `<h2>${H(g)}</h2><table>${ph.filter(x => x.g === g).map(x => `<tr><td><b>${H(x.name)}</b>${x.ht ? " (HT)" : ""}</td><td class="sym">${H(x.sym)}</td><td>${H(x.words)}</td></tr>`).join("")}</table>`).join("")); return; }
        if (b.dataset.esdrill !== undefined) window.orchardDrill.start("Physics");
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
    </style></head><body><h1>${H(title)}</h1>${body}<p class="foot">From The Orchard · ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p></body></html>`);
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
    let draft = ""; try { draft = (JSON.parse(localStorage.getItem("orchard-teach") || "{}")[key] || {}).t || ""; } catch (e) {}
    tb = { key, s, points, step: "write", text: draft, ticks: [], ret: document.activeElement };
    $("tb-title").textContent = s.name;
    $("tb-eyebrow").textContent = `Teach it back · ${s.topic.def.title}`;
    renderTB();
    $("tb-sheet").hidden = false;
    setTimeout(() => { const t = $("tb-text"); if (t) t.focus(); }, 40);
  }
  function closeTB() { stopRec(); if (tb) saveDraft(); $("tb-sheet").hidden = true; tb?.ret?.focus?.({ preventScroll: true }); tb = null; }
  function saveDraft() { try { const all = JSON.parse(localStorage.getItem("orchard-teach") || "{}"); all[tb.key] = { t: tb.text, at: Date.now() }; localStorage.setItem("orchard-teach", JSON.stringify(all)); } catch (e) {} }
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
  const mapsDoc = window.orchardDoc("mindmaps", { maps: {} });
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
  /* A subtopic's main headings: the bold labels that start its notes' points ("<b>Producers:</b> …") */
  function subHeads(sub) {
    const n = typeof NOTES !== "undefined" && (NOTES[sub.topic.id] || {})[sub.name];
    if (!n || !n.p) return [];
    const out = [];
    n.p.forEach(x => {
      const m = /^\s*<b>([^<]{1,60}?)\s*:?\s*<\/b>/.exec(x); if (!m) return;
      const t = m[1].replace(/&amp;/g, "&").replace(/&#39;|&rsquo;/g, "’").replace(/&quot;/g, '"').replace(/:$/, "").trim();
      if (t && !out.some(o => o.toLowerCase() === t.toLowerCase())) out.push(t);
    });
    return out.slice(0, 10);
  }
  function mapList(el, def) {
    const st = mm[def.id], maps = Object.entries(mapsDoc.data.maps).filter(([, m]) => m.def === def.id).sort((a, b) => b[1].at - a[1].at);
    const topics = [...new Set(def.subs.map(s => s.topic))];
    const keep = el.querySelector("[data-mmt]") && [el.querySelector("[data-mmt]").value, el.querySelector("[data-mms]").value];
    el.innerHTML = `
      <div class="mm-intro"><p class="muted">Build a map from memory, then open the notes to fill the gaps. Start blank, or from a topic or subtopic.</p></div>
      <div class="mm-new glass"><p class="block-label">New mind map</p>
        <div class="mm-pick">
          <label class="mm-field"><span>Topic</span><select class="input" data-mmt aria-label="Topic"><option value="">Choose a topic</option>${topics.map((t, i) => `<option value="${i}">${H(t.name)}</option>`).join("")}</select></label>
          <label class="mm-field"><span>Subtopic</span><select class="input" data-mms aria-label="Subtopic" disabled><option value="">Whole topic</option></select></label>
          <span class="mm-go"><button type="button" class="primary sm" data-mmmake disabled>Make map</button><button type="button" class="chip sm" data-mmnew>Blank map</button></span>
        </div></div>
      ${maps.length ? `<div class="mm-cards">${maps.map(([id, m]) => `<button type="button" class="mm-card glass" data-mmopen="${id}"><b>${H(m.name)}</b><span>${m.nodes.length - 1} branches · ${new Date(m.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></button>`).join("")}</div>` : '<p class="empty">No maps yet.</p>'}`;
    el._topics = topics;
    st.open = null;
    // Keep what was being chosen if the list is redrawn (a sync from another device)
    if (keep && keep[0]) {
      const ts = el.querySelector("[data-mmt]"); ts.value = keep[0]; ts.dispatchEvent(new Event("change", { bubbles: true }));
      el.querySelector("[data-mms]").value = keep[1];
    }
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
        if (b.dataset.mmmake !== undefined) {
          const t = el._topics[+el.querySelector("[data-mmt]").value]; if (!t) { say("Choose a topic first."); return; }
          const sub = t.subs[+el.querySelector("[data-mms]").value];
          if (sub) {
            const heads = subHeads(sub);
            st.open = newMap(def, { name: sub.name, subs: heads.map(name => ({ name })) });
            say(heads.length ? "The main headings from its notes are on the map. Add what you remember to each one." : "Your subtopic is in the middle. Add branches for everything you remember.");
          } else { st.open = newMap(def, t); say("Your topic’s parts are on the map. Add what you remember to each one."); }
          st.sel = "c"; st.zoom = undefined; mapEditor(el, def); return;
        }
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
    el.addEventListener("change", e => {
      if (!e.target.matches("[data-mmt]")) return;
      const t = el._topics[+e.target.value], subSel = el.querySelector("[data-mms]");
      el.querySelector("[data-mmmake]").disabled = !t; subSel.disabled = !t;
      const groups = t ? [...new Set(t.subs.map(x => x.group))] : [];
      const opt = x => `<option value="${t.subs.indexOf(x)}">${H(x.name)}</option>`;
      subSel.innerHTML = '<option value="">Whole topic</option>' + (groups.length > 1
        ? groups.map(g => `<optgroup label="${H(g)}">${t.subs.filter(x => x.group === g).map(opt).join("")}</optgroup>`).join("")
        : (t ? t.subs.map(opt).join("") : ""));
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
  (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).forEach(def => { (window.orchardPanes[def.id] = window.orchardPanes[def.id] || {}).maps = mapsPane; });
  mapsDoc.on(() => {
    (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).forEach(def => {
      const el = def.el && def.el.panes && def.el.panes.maps, st = mm[def.id];
      if (el && !el.hidden && st && !el.querySelector(".mm-edit")) { if (st.open) drawMap(el, def); else mapList(el, def); }
    });
  });

  /* ================= Exam mixer ================= */
  const mixRoot = $("view-mixer");
  const mxDoc = window.orchardDoc("mixer", { runs: [] });
  const mx = { subjects: null, n: 20, focus: "weak", timed: false, run: null };
  try { Object.assign(mx, JSON.parse(localStorage.getItem("orchard-mixer-ui") || "{}"), { run: null }); } catch (e) {}
  const mxUI = () => { try { localStorage.setItem("orchard-mixer-ui", JSON.stringify({ subjects: mx.subjects, n: mx.n, focus: mx.focus, timed: mx.timed })); } catch (e) {} };
  const mxDefs = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).filter(d => d.subs && d.subs.length);
  const ratingKey = k => (typeof syl !== "undefined" && syl.ratings && syl.ratings[k]) || "";
  const W = { red: 5, "": 3, amber: 2, green: 1 };
  function weightPick(items, wf, n) {
    const out = [], pool = items.slice();
    while (out.length < n && pool.length) {
      const tot = pool.reduce((a, x) => a + wf(x), 0); let r = Math.random() * tot, i = 0;
      for (; i < pool.length - 1; i++) { r -= wf(pool[i]); if (r <= 0) break; }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  function buildMix() {
    if (typeof STUDY_READY !== "undefined" && !STUDY_READY) { say("Still loading your notes. Try again in a moment."); return null; }
    const defs = mxDefs().filter(d => !mx.subjects || mx.subjects.includes(d.id));
    if (!defs.length) return null;
    const per = Math.ceil(mx.n / defs.length), items = [];
    defs.forEach(def => {
      const got = [];
      const gen = window.orchardGen && window.orchardGen[def.id];
      if (gen) {
        const keys = gen.keys().filter(k => { const s = gen.subOf(k); return !!s; });
        weightPick(keys, k => mx.focus === "all" ? 1 : W[ratingKey(gen.subOf(k).key)], per).forEach(k => {
          const it = gen.make(k, 2 + rnd(3), (Math.random() * 2 ** 31) >>> 0);
          if (it) got.push({ type: "gen", def, it, sub: gen.subOf(k) });
        });
      }
      let cards = [];
      try { cards = typeof deckCards === "function" ? deckCards(mx.focus === "miss" ? "miss:" + def.id : "subject:" + def.id) : []; } catch (e) {}
      if (mx.focus === "miss" && cards.length < per) { try { cards = cards.concat(deckCards("subject:" + def.id)); } catch (e) {} }
      const all = typeof buildCards === "function" ? buildCards() : [];
      const wf = c => mx.focus === "all" || mx.focus === "miss" ? 1 : W[ratingKey(c.subKeys[0])] + (typeof syl !== "undefined" && syl.miss[c.id] ? 3 : 0);
      weightPick(cards.filter(c => (typeof quizOK === "function" ? quizOK(c) : !c.noQuiz)), wf, per * 3).forEach(c => {
        if (got.length >= per) return;
        const q = typeof makeQuestion === "function" ? makeQuestion(c, all) : null;
        if (q) got.push({ type: "mcq", def, q, sub: typeof subByKey === "function" ? subByKey(c.subKeys[0]) : null });
      });
      if (def.subject === "Physics" || def.subject === "Chemistry") {
        const eqs = EQ.filter(e => e.subject === def.subject);
        if (eqs.length && got.length) got[got.length - 1] = { type: "eq", def, eq: makeQ(eqs[rnd(eqs.length)], ["calc", "rearrange"]) };
      }
      items.push(...got.slice(0, per));
    });
    return mix(items).slice(0, mx.n);
  }
  function mxHome() {
    const defs = mxDefs(), sel = mx.subjects || defs.map(d => d.id), runs = mxDoc.data.runs.slice(-5).reverse();
    return `
      <div class="page-head"><p class="eyebrow">Revision</p><h1 class="page-title">Exam mixer</h1>
        <p class="page-sub">A mixed paper from all your subjects, like the real exam season. Weak and unrated topics turn up most. Your mistakes go into each subject’s Mistakes tab.</p></div>
      <section class="glass mx-set">
        <p class="block-label">Subjects</p>
        <div class="chips">${defs.map(d => `<button type="button" class="chip" data-mxs="${d.id}" aria-pressed="${sel.includes(d.id)}" style="--c:${(typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[d.view]) || "var(--acc)"}">${window.orchardSubjectIcon ? orchardSubjectIcon(d.view) : ""}${H(d.title)}</button>`).join("")}</div>
        <p class="block-label">Questions</p>
        <div class="chips">${[10, 20, 30].map(n => `<button type="button" class="chip" data-mxn="${n}" aria-pressed="${mx.n === n}">${n}</button>`).join("")}</div>
        <p class="block-label">Focus on</p>
        <div class="chips">${[["weak", "Weak topics first"], ["all", "Everything equally"], ["miss", "My mistakes"]].map(([k, l]) => `<button type="button" class="chip" data-mxf="${k}" aria-pressed="${mx.focus === k}">${l}</button>`).join("")}</div>
        <label class="dr-ht"><input type="checkbox" data-mxt ${mx.timed ? "checked" : ""}> Timed: a minute a question</label>
        <div class="dr-go"><button type="button" class="primary" data-mxgo>Start the mixer</button></div>
      </section>
      ${runs.length ? `<section class="glass mxr-hist"><p class="block-label">Recent mixes</p><ul>${runs.map(r => `<li><span>${new Date(r.at).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</span><span>${r.n} questions</span><b>${r.pct}%</b></li>`).join("")}</ul></section>` : ""}`;
  }
  function mxQ() {
    const r = mx.run, it = r.items[r.i], a = r.ans[r.i];
    const col = (typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[it.def.view]) || "var(--acc)";
    let body = "";
    if (it.type === "mcq") {
      const c = it.q.card;
      const qt = typeof quizText === "function" ? quizText(c) : { ctx: it.def.title + " · " + (c.ctx || ""), ask: c.prompt, main: c.front };
      body = `<p class="eyebrow">${H(qt.ctx)}</p><p class="dr-prompt"><small>${H(qt.ask)}</small><br>${H(qt.main)}</p>
        <div class="dr-opts-list">${it.q.options.map((o, i) => `<button type="button" class="dr-opt${a ? (i === it.q.correct ? " right" : a.pick === i ? " wrong" : "") : ""}" data-mxpick="${i}"${a ? " disabled" : ""}>${H(o)}</button>`).join("")}</div>`;
    } else if (it.type === "eq") {
      const q = it.eq;
      body = `<p class="eyebrow">${H(it.def.title)} · ${H(q.kind)}</p><p class="dr-prompt">${q.prompt}</p>` + (q.options
        ? `<div class="dr-opts-list">${q.options.map((o, i) => `<button type="button" class="dr-opt${a ? (o === q.answer ? " right" : a.pick === i ? " wrong" : "") : ""}" data-mxpick="${i}"${a ? " disabled" : ""}>${H(o)}</button>`).join("")}</div>`
        : `<form class="dr-num" data-mxnum><input class="input" inputmode="decimal" autocomplete="off" placeholder="Your answer" aria-label="Your answer" ${a ? `value="${H(a.val)}" disabled` : ""}>${q.unit ? `<span>${H(q.unit)}</span>` : ""}${a ? "" : '<button type="submit" class="primary">Check</button>'}</form>`)
        + (a ? `<div class="dr-fb ${a.right ? "ok" : "no"}">${q.explain}</div>` : "");
    } else {
      body = `<p class="eyebrow">${H(it.def.title)} · ${H(it.sub ? it.sub.name : "")}</p><div class="dr-prompt mx-genq">${it.it.q}</div>
        ${a || r.reveal ? `<div class="mx-sol"><p class="mx-k">Method</p><ol class="mx-work">${(it.it.w || []).map(x => `<li>${x}</li>`).join("")}</ol><p class="mx-ans"><span class="mx-k">Answer</span> ${it.it.a}</p></div>` : ""}
        ${a ? "" : r.reveal ? `<div class="dr-next"><button type="button" class="chip" data-mxself="0">I got it wrong</button><button type="button" class="primary" data-mxself="1">I got it right</button></div>` : `<p class="pref-hint">Work it out on paper, then check.</p><div class="dr-next"><button type="button" class="primary" data-mxreveal>Show the answer</button></div>`}`;
    }
    const left = r.deadline ? Math.max(0, Math.round((r.deadline - Date.now()) / 1000)) : null;
    return `<div class="dr-top"><button type="button" class="chip sm" data-mxquit>End</button>
        <div class="dr-prog"><i style="width:${(r.i / r.items.length) * 100}%"></i></div><span>${r.i + 1} / ${r.items.length}</span>${left !== null ? `<span class="mx-clock" id="mx-clock">${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}</span>` : ""}</div>
      <section class="dr-card glass" style="--c:${col}">${body}
        ${a ? `<div class="dr-next"><button type="button" class="primary" data-mxnext>${r.i + 1 < r.items.length ? "Next" : "Finish"}</button></div>` : ""}</section>`;
  }
  function mxEnd() {
    const r = mx.run, n = r.items.length, right = r.ans.filter(a => a && a.right).length, pct = n ? Math.round(right / n * 100) : 0;
    if (!r.saved) { r.saved = true; mxDoc.data.runs.push({ at: Date.now(), n, pct }); mxDoc.data.runs = mxDoc.data.runs.slice(-30); mxDoc.save(); if (typeof saveSyllabus === "function") saveSyllabus(); grow("mixer"); }
    const by = {};
    r.items.forEach((it, i) => { const k = it.def.id; by[k] = by[k] || { def: it.def, n: 0, r: 0 }; by[k].n++; if (r.ans[i] && r.ans[i].right) by[k].r++; });
    const weak = [...new Map(r.items.filter((it, i) => !(r.ans[i] && r.ans[i].right) && it.sub).map(it => [it.sub.key, it.sub])).values()].slice(0, 8);
    return `<section class="dr-card glass dr-end"><p class="eyebrow">Mix finished</p><h2>${right} out of ${n} · ${pct}%</h2>
      <ul class="mx-by">${Object.values(by).map(b => `<li style="--c:${(typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[b.def.view]) || "var(--acc)"}">${window.orchardSubjectIcon ? orchardSubjectIcon(b.def.view) : "<i></i>"}${H(b.def.title)}<span>${b.r} / ${b.n}</span></li>`).join("")}</ul>
      ${weak.length ? `<p class="block-label">Go over these</p><ul class="mx-weak">${weak.map(s => `<li><span>${H(s.topic.def.title)} · ${H(s.name)}</span><button type="button" class="chip sm" data-mxopen="${H(s.key)}">Open</button></li>`).join("")}</ul>` : ""}
      <div class="dr-next"><button type="button" class="chip" data-mxquit>Back</button><button type="button" class="primary" data-mxgo>Mix another</button></div></section>`;
  }
  let mxTimer = null;
  function renderMix() {
    if (!mixRoot) return;
    const r = mx.run;
    mixRoot.innerHTML = !r ? mxHome() : r.i >= r.items.length ? mxEnd() : mxQ();
    clearInterval(mxTimer);
    if (r && r.deadline && r.i < r.items.length) mxTimer = setInterval(() => {
      const c = $("mx-clock"); if (!c || location.hash !== "#mixer") return;
      const left = Math.max(0, Math.round((r.deadline - Date.now()) / 1000));
      c.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
      if (!left) { clearInterval(mxTimer); say("Time’s up."); r.i = r.items.length; renderMix(); }
    }, 1000);
    const inp = mixRoot.querySelector(".dr-num input:not([disabled])"); if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 30);
  }
  function mxAnswer(right, extra) {
    const r = mx.run, it = r.items[r.i];
    r.ans[r.i] = Object.assign({ right }, extra); r.reveal = false;
    if (it.type === "mcq" && typeof trackMistake === "function") trackMistake(it.q.card, right);
    if (it.type === "eq") mark(it.eq.eq.id, right);
    renderMix();
  }
  if (mixRoot) {
    mixRoot.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.mxs) { const all = mxDefs().map(d => d.id), cur = mx.subjects || all, k = b.dataset.mxs; let next = cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k]; if (!next.length) next = [k]; mx.subjects = next.length === all.length ? null : next; mxUI(); renderMix(); return; }
      if (b.dataset.mxn) { mx.n = +b.dataset.mxn; mxUI(); renderMix(); return; }
      if (b.dataset.mxf) { mx.focus = b.dataset.mxf; mxUI(); renderMix(); return; }
      if (b.dataset.mxgo !== undefined) { const items = buildMix(); if (!items || !items.length) { say("Couldn’t find questions for those subjects yet."); return; } mx.run = { items, i: 0, ans: [], deadline: mx.timed ? Date.now() + items.length * 60000 : 0 }; renderMix(); return; }
      if (b.dataset.mxquit !== undefined) { if (mx.run && typeof saveSyllabus === "function") saveSyllabus(); mx.run = null; renderMix(); return; }
      if (b.dataset.mxpick !== undefined) {
        const it = mx.run.items[mx.run.i], i = +b.dataset.mxpick;
        mxAnswer(it.type === "mcq" ? i === it.q.correct : it.eq.options[i] === it.eq.answer, { pick: i }); return;
      }
      if (b.dataset.mxreveal !== undefined) { mx.run.reveal = true; renderMix(); return; }
      if (b.dataset.mxself !== undefined) { mxAnswer(b.dataset.mxself === "1"); return; }
      if (b.dataset.mxnext !== undefined) { mx.run.i++; renderMix(); return; }
      if (b.dataset.mxopen && typeof goToSub === "function") goToSub(b.dataset.mxopen);
    });
    mixRoot.addEventListener("change", e => { if (e.target.matches("[data-mxt]")) { mx.timed = e.target.checked; mxUI(); } });
    mixRoot.addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target.closest("[data-mxnum]"); if (!f || !mx.run) return;
      const val = f.querySelector("input").value, n = parseNum(val), q = mx.run.items[mx.run.i].eq;
      if (!isFinite(n)) { say("Type a number, like 12.5"); return; }
      mxAnswer(Math.abs(n - q.answer) <= Math.abs(q.answer) * 0.02 || +n.toPrecision(2) === +q.answer.toPrecision(2), { val });
    });
    addEventListener("hashchange", () => { if (location.hash.slice(1).split("/")[0] === "mixer") renderMix(); });
    if (location.hash === "#mixer") renderMix();
  }
})();
