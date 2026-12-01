/* The Orchard: Mock Reflection.
   Each mock has its own subject tab (#mock-reflection/<view> opens one). A tab shows how the mock
   went (the score for each section or paper, and where the marks went), the mock's own papers from
   the Vault, and, if the mock has one, a set of questions from its paper to redo, each with the
   paper's own mark scheme. Data is in mock-data.js. */
(function () {
  "use strict";
  const root = document.getElementById("view-mock-reflection");
  if (!root || typeof MOCKS === "undefined" || !MOCKS.length) return;
  const H = OrchardUtil.esc;
  const shown = () => location.hash.split("/")[0] === "#mock-reflection";
  const pc = (a, b) => Math.round(a / b * 100);
  const band = p => p >= 75 ? "green" : p >= 55 ? "amber" : "red";
  const share = f => f === 1 ? "all" : f === .5 ? "half" : f === .25 ? "one quarter" : Math.abs(f - 1 / 3) < .01 ? "one third" : `${Math.round(f * 100)}%`;

  /* Which mock is showing: the one in the address (#mock-reflection/maths), else the last one opened */
  const UI = "orchard-mock-ui";
  let ui = { mock: MOCKS[0].id };
  try { ui = { ...ui, ...JSON.parse(localStorage.getItem(UI) || "{}") }; } catch (e) {}
  const saveUI = () => { try { localStorage.setItem(UI, JSON.stringify({ mock: ui.mock })); } catch (e) {} };
  const fromHash = () => { const v = location.hash.split("/")[1]; return v && MOCKS.find(m => m.view === v); };
  let M = fromHash() || MOCKS.find(m => m.id === ui.mock) || MOCKS[0];
  const open = new Set(); // mark schemes shown right now
  const noun = () => M.noun || "section";

  /* ---------- the Vault: this mock's papers and their questions ---------- */
  const VA = () => window.orchardVault;
  let vIndex = null, vAsked = false;
  const papers = {}; // paper id → its questions, null while loading, false if it can't be loaded
  function loadIndex() {
    if (vAsked || !VA()) return;
    vAsked = true;
    VA().loadIndex().then(ix => { vIndex = ix || []; if (shown()) keep(); }).catch(() => { vIndex = []; if (shown()) keep(); });
  }
  function loadPaper(id) {
    if (id in papers || !vIndex || !vIndex.find(x => x.id === id)) return;
    papers[id] = null;
    VA().loadPaper(id).then(d => { papers[id] = d || false; if (shown()) keep(); }).catch(() => { papers[id] = false; if (shown()) keep(); });
  }

  /* ---------- drawing ---------- */
  function render() {
    loadIndex();
    const total = M.sections.reduce((a, s) => a + s.score, 0), out = M.sections.reduce((a, s) => a + s.out, 0);
    const lost = out - total;
    const byLost = M.sections.slice().sort((a, b) => a.score / a.out - b.score / b.out);
    const worst = byLost[0];
    const same = M.sections.every(s => s.score * M.sections[0].out === M.sections[0].score * s.out);
    root.innerHTML = `
      <div class="page-head mr-head">
        <div><p class="eyebrow">Revision · ${H(M.when)}</p><h1 class="page-title">Mock Reflection</h1>
        <p class="page-sub">How your ${H(M.title.toLowerCase())} went${M.redo ? `, and the ${H(M.redo.name)} questions to redo` : `, ${noun()} by ${noun()}`}.</p></div>
      </div>
      ${MOCKS.length > 1 ? `<div class="mr-mocks" role="tablist" aria-label="Mocks">${MOCKS.map(m => `<button type="button" role="tab" data-mock="${H(m.id)}" aria-selected="${m === M}">${H(m.subject)}<span>${m.pct}% · ${H(m.grade)}</span></button>`).join("")}</div>` : ""}

      <section class="glass mr-sum">
        <div class="mr-score">
          <span class="mr-ring" style="--p:${M.pct}"><b>${M.pct}%</b></span>
          <div><p class="mr-grade">Grade ${H(M.grade)}</p><p class="muted">${total} of ${out} marks</p></div>
        </div>
        <div class="mr-bars">
          ${M.sections.map(s => { const p = pc(s.score, s.out); return `
            <div class="mr-bar">
              <span class="mr-bar-l"><b>${H(s.name)}</b><span>${s.score}/${s.out} · ${p}%</span></span>
              <span class="mr-track"><i class="${band(p)}" style="width:${p}%"></i></span>
            </div>`; }).join("")}
        </div>
      </section>

      <section class="glass mr-card mr-where"><p class="eyebrow">Where the marks went</p>
        ${same && M.sections.length > 1
          ? `<p class="mr-big">${worst.out - worst.score} on each ${noun()}</p>
             <p>${lost} marks lost in all, split evenly: ${M.sections.map(s => `${s.out - s.score} on ${H(s.name)}`).join(" and ")}.</p>`
          : `<p class="mr-big">${worst.out - worst.score} of ${lost}</p>
             <p>lost marks were in <b>${H(worst.name)}</b>. That is ${pc(worst.out - worst.score, lost)}% of everything you dropped, from ${share(worst.out / out)} of the marks.</p>`}
        <div class="mr-lost" aria-hidden="true">${byLost.map(s => `<i class="${band(pc(s.score, s.out))}" style="flex:${s.out - s.score}" title="${H(s.name)}: ${s.out - s.score} lost"></i>`).join("")}</div>
        <p class="mr-legend">${byLost.map(s => `<span><i class="${band(pc(s.score, s.out))}"></i>${H(s.name)} ${s.out - s.score}</span>`).join("")}</p>
      </section>

      ${papersHTML()}
      ${redoHTML()}`;
  }

  /* Papers for this mock, kept privately in the Vault and opened in its paper view */
  function papersHTML() {
    const ids = M.papers || [];
    if (!ids.length || !VA()) return "";
    if (!vIndex) return `<section class="mr-papers"><h2 class="mr-h2">Papers</h2><div class="mr-paper glass"><p class="muted">Loading…</p></div></section>`;
    if (!ids.some(id => vIndex.find(x => x.id === id))) return `<section class="mr-papers"><h2 class="mr-h2">Papers</h2><div class="mr-paper glass"><div><p class="mr-paper-t">Your mock ${ids.length === 1 ? "paper isn’t" : "papers aren’t"} uploaded yet</p><p class="muted">An admin uploads ${ids.length === 1 ? "it" : "them"} on <a href="#vault/admin">The Vault → Manage papers</a>. ${ids.length === 1 ? "It then shows" : "They then show"} here.</p></div></div></section>`;
    const cards = ids.map(id => {
      const m = vIndex.find(x => x.id === id);
      if (!m) return "";
      const st = VA().statusOf(id) || { key: "new", label: "Not started" }, att = (VA().attempts() || {})[id], res = att && att.result;
      const qs = new Set(m.parts.map(p => p.label)).size;
      return `<div class="mr-paper glass">
        <div><p class="eyebrow">${H(m.board)} · ${H(m.subject)}${m.official ? "" : " · Practice"}</p>
        <p class="mr-paper-t">${H(m.title)}</p>
        <p class="muted">${qs} questions · ${m.totalMarks} marks · about ${m.minutes} minutes · marked against its mark scheme</p></div>
        <div class="mr-paper-r">
          ${st.key === "done" ? `<p class="mr-paper-score"><b>${st.score}</b>/${st.total}<span>${st.pct}%${res && res.grade != null ? ` · Grade ${H(String(res.grade))}` : ""}</span></p>` : st.key === "going" ? `<p class="mr-paper-st">${H(st.label)}</p>` : ""}
          <a class="primary sm" href="#vault/paper/${encodeURIComponent(id)}">${st.key === "done" ? "Review" : st.key === "going" ? "Continue" : "Start"}</a>
        </div>
      </div>`;
    }).join("");
    return `<section class="mr-papers"><h2 class="mr-h2">Papers</h2>${cards}</section>`;
  }

  /* The mock paper's questions on one topic, with its own mark scheme. If the paper has been
     marked in the Vault, only the questions that lost marks. */
  function redoHTML() {
    const R = M.redo;
    if (!R || !VA() || !vIndex) return "";
    const wrap = body => `<section class="mr-redo"><h2 class="mr-h2">${H(R.name)}: questions to redo</h2>${body}</section>`;
    if (!vIndex.find(x => x.id === R.paper)) return "";
    loadPaper(R.paper);
    const d = papers[R.paper];
    if (d === null || d === undefined) return wrap(`<div class="glass mr-paper"><p class="muted">Loading the questions…</p></div>`);
    if (d === false) return wrap(`<div class="glass mr-paper"><p class="muted">The questions couldn’t be loaded. Open the paper above instead.</p></div>`);
    const T = VA().topics();
    const onTopic = d.parts.filter(p => (p.topics || []).some(k => (T.get(k) || {}).topicId === R.topic));
    const answers = ((VA().attempts() || {})[R.paper] || {}).answers || {};
    const marked = onTopic.filter(p => answers[p.id] && answers[p.id].mark);
    const list = marked.length ? onTopic.filter(p => { const mk = answers[p.id] && answers[p.id].mark; return !mk || mk.awarded < mk.max; }) : onTopic;
    if (!onTopic.length) return wrap(`<div class="glass mr-paper"><p class="muted">No questions in the paper are tagged with ${H(R.name)}.</p></div>`);
    if (!list.length) return wrap(`<div class="glass mr-paper"><p class="muted">You got full marks on every ${H(R.name)} question when you marked the paper.</p></div>`);
    return wrap(`
      <p class="mr-intro">${marked.length ? `The ${list.length} ${H(R.name)} question${list.length === 1 ? "" : "s"} you dropped marks on when you marked the paper.` : `Every ${H(R.name)} question from your mock (${list.length}).`} Answer each one, then check it against the mark scheme.</p>
      <ol class="mr-exam">${list.map(p => {
        const q = VA().questionHTML(p), mk = answers[p.id] && answers[p.id].mark, on = open.has(p.id);
        return `<li class="mr-eq glass">
          <div class="mr-eq-head"><span class="mr-qlabel">${H(p.label)}</span><span class="mr-marks">${mk ? `${mk.awarded}/` : ""}${p.marks} mark${p.marks === 1 ? "" : "s"}</span></div>
          <div class="vt-text mr-qtext">${q.text}</div>
          ${on ? `<div class="mr-ms"><div class="mr-ms-head"><p class="block-label">Mark scheme</p><button type="button" class="chip sm" data-ms="${H(p.id)}">Hide</button></div>${q.scheme}</div>`
            : `<button type="button" class="chip" data-ms="${H(p.id)}">Show mark scheme</button>`}
        </li>`; }).join("")}</ol>`);
  }

  /* ---------- actions ---------- */
  const keep = (fn = () => {}) => { const y = scrollY; fn(); render(); scrollTo(0, y); };
  root.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.mock) {
      const m = MOCKS.find(x => x.id === d.mock);
      if (!m || m === M) return;
      history.replaceState(null, "", "#mock-reflection/" + m.view);
      keep(() => { M = m; ui.mock = m.id; open.clear(); saveUI(); });
      return;
    }
    if (d.ms) keep(() => { open.has(d.ms) ? open.delete(d.ms) : open.add(d.ms); });
  });

  addEventListener("hashchange", () => {
    if (!shown()) return;
    const m = fromHash();
    if (m && m !== M) { M = m; ui.mock = m.id; open.clear(); saveUI(); }
    render();
  });
  if (shown()) setTimeout(render, 0);
})();
