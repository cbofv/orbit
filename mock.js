/* The Orchard: Mock Reflection.
   Looks back at a mock (scores per section, where the marks went) and turns it into revision
   aimed at the weakest sections first: "I can..." checks linked to the notes, a quick quiz,
   exam questions with mark schemes to self-mark, common mistakes, a three-week plan, and a
   place to log re-test scores to see the change. Data is in mock-data.js.
   Each mock has its own subject tab (#mock-reflection/<view> opens one).
   Ticks, quiz results, answers and re-tests sync with your account, one record per mock. */
(function () {
  "use strict";
  const root = document.getElementById("view-mock-reflection");
  if (!root || typeof MOCKS === "undefined" || !MOCKS.length) return;
  const H = OrchardUtil.esc;
  const say = m => { if (typeof toast === "function") toast(m); };
  const shown = () => location.hash.split("/")[0] === "#mock-reflection";
  let M = null, byNeed = [], revOrder = [], planTasks = [];
  /* Scores are per section (or per paper). Revision is per section too, unless the mock lists topics */
  const REV = () => M.topics || M.sections;
  const SEC = id => REV().find(s => s.id === id);
  const pc = (a, b) => Math.round(a / b * 100);
  const band = p => p >= 75 ? "green" : p >= 55 ? "amber" : "red";
  const TICK = '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';

  /* ---------- saved state, synced with your account (one record per mock) ---------- */
  const UI = "orchard-mock-ui";
  const fresh = () => ({ ticks: {}, quiz: {}, exam: {}, plan: {}, attempts: [] });
  const merge = d => { const x = { ...fresh(), ...(d || {}) }; ["ticks", "quiz", "exam", "plan"].forEach(k => { if (!x[k] || typeof x[k] !== "object") x[k] = {}; }); if (!Array.isArray(x.attempts)) x.attempts = []; return x; };
  const store = {}; // mock id → { S, doc, saveT }
  MOCKS.forEach(m => {
    const st = store[m.id] = { S: fresh(), doc: null, saveT: 0 };
    try { st.S = merge(JSON.parse(localStorage.getItem("orchard-mock-" + m.id) || "{}")); } catch (e) {}
  });
  let S = null;
  let ui = { mock: MOCKS[0].id, secs: {}, tab: "learn", missed: false };
  try { ui = { ...ui, ...JSON.parse(localStorage.getItem(UI) || "{}") }; } catch (e) {}
  if (!ui.secs || typeof ui.secs !== "object") ui.secs = {};
  if (ui.sec && !ui.secs[MOCKS[0].id]) ui.secs[MOCKS[0].id] = ui.sec; // from before there were tabs
  delete ui.sec;
  const open = new Set(); // quiz answers and mark schemes shown right now
  (async () => {
    try {
      if (!window.orchardStore) throw new Error("local");
      const db = await window.orchardStore.use("db"), user = await window.orchardStore.use("user");
      const uid = await user.id();
      MOCKS.forEach(m => {
        const st = store[m.id];
        st.doc = db.doc(`data/users/${uid}/mock-${m.id}`);
        st.doc.onSnapshot(s => {
          if (!s.exists) return;
          const next = merge(s.data());
          if (JSON.stringify(next) === JSON.stringify(st.S)) return;
          st.S = next;
          try { localStorage.setItem("orchard-mock-" + m.id, JSON.stringify(st.S)); } catch (e) {}
          if (M !== m) return;
          S = st.S;
          const typing = document.activeElement && document.activeElement.tagName === "TEXTAREA" && root.contains(document.activeElement);
          if (shown() && !typing) render();
        }, () => {});
      });
    } catch (e) {}
  })();
  function save(now) {
    const m = M, st = store[m.id];
    try { localStorage.setItem("orchard-mock-" + m.id, JSON.stringify(st.S)); } catch (e) {}
    clearTimeout(st.saveT);
    const send = () => { st.saveT = 0; if (st.doc) st.doc.set(JSON.parse(JSON.stringify(st.S))).catch(() => say("Couldn’t save to your account. It’s kept on this device.")); };
    if (now) send(); else st.saveT = setTimeout(send, 900);
  }
  const saveUI = () => { try { localStorage.setItem(UI, JSON.stringify(ui)); } catch (e) {} };

  /* Which mock is showing: the one in the address (#mock-reflection/maths), else the last one opened */
  function useMock(m) {
    if (M === m) return;
    M = m; S = store[m.id].S; ui.mock = m.id;
    byNeed = M.sections.slice().sort((a, b) => a.score / a.out - b.score / b.out);
    revOrder = M.topics || byNeed;
    planTasks = M.plan.flatMap((w, wi) => w.tasks.map((t, ti) => `${wi}:${ti}`));
    if (!SEC(ui.secs[m.id])) ui.secs[m.id] = revOrder[0].id;
    open.clear();
  }
  const fromHash = () => { const v = location.hash.split("/")[1]; return v && MOCKS.find(m => m.view === v); };
  const curSec = () => ui.secs[M.id];
  const setSec = id => { ui.secs[M.id] = id; saveUI(); };
  useMock(fromHash() || MOCKS.find(m => m.id === ui.mock) || MOCKS[0]);

  /* ---------- progress ---------- */
  const learnDone = s => s.learn.filter((_, i) => S.ticks[`${s.id}:${i}`]).length;
  const quizGot = s => s.quiz.filter((_, i) => S.quiz[`${s.id}:${i}`] === 1).length;
  const quizMissed = s => s.quiz.filter((_, i) => S.quiz[`${s.id}:${i}`] === 0).length;
  const examMarks = (s, i) => Math.min(s.exam[i].m, ((S.exam[`${s.id}:${i}`] || {}).p || []).length);
  const examGot = s => s.exam.reduce((a, _, i) => a + examMarks(s, i), 0);
  const examOut = s => s.exam.reduce((a, q) => a + q.m, 0);
  const readiness = s => Math.round((learnDone(s) / s.learn.length * 0.4 + quizGot(s) / s.quiz.length * 0.3 + examGot(s) / examOut(s) * 0.3) * 100);
  const planDone = () => planTasks.filter(k => S.plan[k]).length;

  /* Linking a check to its subtopic in the notes: the section's topic, or the check's own (its third item) */
  const subFor = (s, name, topic) => (typeof ALL_SUBS !== "undefined") && ALL_SUBS.find(x => x.topic && x.topic.id === (topic || s.topic) && x.name === name);
  const noun = () => M.noun || "section";
  const allSame = () => M.sections.every(s => s.score * M.sections[0].out === M.sections[0].score * s.out);
  const share = f => f === 1 ? "all" : f === .5 ? "half" : f === .25 ? "one quarter" : Math.abs(f - 1 / 3) < .01 ? "one third" : `${Math.round(f * 100)}%`;
  const rankLabel = s => { const n = byNeed.filter(x => x.score / x.out < s.score / s.out).length; return ["Fix first", "Next", "Tighten", "Maintain"][Math.min(n, 3)]; };

  /* ---------- drawing ---------- */
  function render() {
    const total = M.sections.reduce((a, s) => a + s.score, 0), out = M.sections.reduce((a, s) => a + s.out, 0);
    const lost = out - total, worst = byNeed[0], second = byNeed[1];
    const lifted = total - worst.score + Math.max(worst.score, second.score);
    const both = second ? total - worst.score - second.score + Math.round(worst.out * 0.72) + Math.round(second.out * 0.8) : total;
    const half = total + M.sections.reduce((a, s) => a + Math.ceil((s.out - s.score) / 2), 0);
    const last = S.attempts[S.attempts.length - 1];
    const outs = [...new Set(M.sections.map(s => s.out))];
    const split = Array.isArray(M.split) ? M.split.map(([l, p]) => [l, p, ""]) : byNeed.map(s => [s.name, (M.split || {})[s.id] || 0, band(pc(s.score, s.out))]);
    root.innerHTML = `
      <div class="page-head mr-head">
        <div><p class="eyebrow">Revision · ${H(M.when)}</p><h1 class="page-title">Mock Reflection</h1>
        <p class="page-sub">What your ${H(M.title.toLowerCase())} says, and revision built around it. ${M.topics ? "Every paper can test any topic, so the revision goes topic by topic, starting with the ones worth the most marks." : `The weakest ${noun()} comes first, because that is where the quickest marks are.`}</p></div>
      </div>
      ${MOCKS.length > 1 ? `<div class="mr-mocks" role="tablist" aria-label="Mocks">${MOCKS.map(m => `<button type="button" role="tab" data-mock="${H(m.id)}" aria-selected="${m === M}">${H(m.subject)}<span>${m.pct}% · ${H(m.grade)}</span></button>`).join("")}</div>` : ""}

      <section class="glass mr-sum">
        <div class="mr-score">
          <span class="mr-ring" style="--p:${M.pct}"><b>${M.pct}%</b></span>
          <div><p class="mr-grade">Grade ${H(M.grade)}</p><p class="muted">${total} of ${out} marks</p>
          ${last ? `<p class="mr-last">Latest re-test: <b>${pc(sumOf(last), out)}%</b> <span class="mr-delta ${sumOf(last) >= total ? "up" : "down"}">${sumOf(last) >= total ? "+" : ""}${pc(sumOf(last), out) - M.pct}</span></p>` : ""}</div>
        </div>
        <div class="mr-bars">
          ${M.sections.map(s => { const p = pc(s.score, s.out); return `
            <button type="button" class="mr-bar" data-sec="${s.id}" aria-label="${H(s.name)}: ${s.score} out of ${s.out}. ${M.topics ? "Go to the revision" : "Open its revision"}">
              <span class="mr-bar-l"><b>${H(s.name)}</b><span>${s.score}/${s.out}</span></span>
              <span class="mr-track"><i class="${band(p)}" style="width:${p}%"></i></span>
            </button>`; }).join("")}
        </div>
      </section>

      <section class="mr-insights">
        <div class="glass mr-card"><p class="eyebrow">Where the marks went</p>
          <p class="mr-big">${allSame() && M.sections.length > 1 ? `${worst.out - worst.score} each` : `${worst.out - worst.score} of ${lost}`}</p>
          <p>${allSame() && M.sections.length > 1
            ? `marks lost on each ${noun()}, ${lost} in all. The same on ${M.sections.length === 2 ? "both" : "every one"}, so ${M.view === "maths" ? "the calculator isn’t the problem" : "no one part is the problem"}. At this grade the marks usually go on the last few questions and on slips.`
            : `lost marks were in <b>${H(worst.name)}</b>. That is ${pc(worst.out - worst.score, lost)}% of everything you dropped, from ${share(worst.out / out)} of the marks.`}</p>
          <div class="mr-lost" aria-hidden="true">${byNeed.map(s => `<i class="${band(pc(s.score, s.out))}" style="flex:${s.out - s.score}" title="${H(s.name)}: ${s.out - s.score} lost"></i>`).join("")}</div>
          <p class="mr-legend">${byNeed.map(s => `<span><i class="${band(pc(s.score, s.out))}"></i>${H(s.name)} ${s.out - s.score}</span>`).join("")}</p>
        </div>
        <div class="glass mr-card"><p class="eyebrow">What fixing it is worth</p>
          ${second && worst.score / worst.out < second.score / second.out ? `<p class="mr-big">${pc(lifted, out)}%</p>
          <p>if ${H(worst.name)} only matched your ${H(second.name)} score (${second.score}/${second.out}). Get ${H(worst.name)} to ${Math.round(worst.out * 0.72)} and ${H(second.name)} to ${Math.round(second.out * 0.8)}, and it’s <b>${pc(both, out)}%</b>.</p>`
          : `<p class="mr-big">${pc(half, out)}%</p>
          <p>if you win back half the marks you lost on each ${noun()}: ${M.sections.map(s => `${H(s.name)} to ${s.score + Math.ceil((s.out - s.score) / 2)}/${s.out}`).join(", ")}. That’s ${half} of ${out}.</p>`}
        </div>
        <div class="glass mr-card"><p class="eyebrow">How to split your ${H(M.subject)} time</p>
          <ul class="mr-split">${split.map(([l, p, b]) => `<li><span>${H(l)}</span><span class="mr-track"><i class="${b}" style="width:${p}%"></i></span><b>${p}%</b></li>`).join("")}</ul>
        </div>
      </section>

      ${papersHTML()}

      <section class="mr-rev">
        <h2 class="mr-h2">Targeted revision</h2>
        <div class="mr-secs n${revOrder.length}" role="tablist" aria-label="${M.topics ? "Topics" : "Sections"}">
          ${revOrder.map(s => { const r = readiness(s); return `
            <button type="button" role="tab" class="mr-sec" data-sec="${s.id}" aria-selected="${s.id === curSec()}">
              <span class="mr-pri">${M.topics ? H(s.pri || "") : rankLabel(s)}</span>
              <b>${H(s.name)}</b>
              <span class="mr-sec-sub">${M.topics ? `${H(s.about || "")} · ${r}% ready` : `<i class="dot ${band(pc(s.score, s.out))}"></i>Mock ${s.score}/${s.out} · ${r}% ready`}</span>
              <span class="mr-track thin"><i style="width:${r}%"></i></span>
            </button>`; }).join("")}
        </div>
        ${sectionHTML(SEC(curSec()))}
      </section>

      <section class="glass mr-plan">
        <div class="mr-plan-head"><div><p class="eyebrow">Three weeks</p><h2 class="mr-h2">Your comeback plan</h2></div>
          <span class="mr-prog">${planDone()} of ${planTasks.length} done</span></div>
        ${M.plan.map((w, wi) => `
          <div class="mr-week"><h3>${H(w.title)}</h3><p class="muted">${H(w.note)}</p>
            <ul class="mr-list">${w.tasks.map(([sec, t], ti) => { const k = `${wi}:${ti}`, on = !!S.plan[k], s = SEC(sec); return `
              <li class="mr-task${on ? " done" : ""}">
                <button type="button" class="mr-tick" data-plan="${k}" aria-pressed="${on}" aria-label="${on ? "Done" : "Mark as done"}">${TICK}</button>
                <span>${H(t)}${s ? ` <button type="button" class="mr-link" data-go="${s.id}">${H(s.name)} ${ARROW}</button>` : ` <a class="mr-link" href="#vault">The Vault ${ARROW}</a> <a class="mr-link" href="#mixer">Exam mixer ${ARROW}</a>`}</span>
              </li>`; }).join("")}</ul>
          </div>`).join("")}
      </section>

      <section class="glass mr-retest">
        <p class="eyebrow">Track your progress</p><h2 class="mr-h2">Log a re-test</h2>
        <p class="muted">After a practice ${noun() === "paper" ? "paper" : "section or paper"}, put in your scores${outs.length === 1 ? ` out of ${outs[0]}` : ""} to see how far each ${noun()} has moved since the mock.</p>
        <form class="mr-form" data-retest>
          ${M.sections.map(s => `<label><span>${H(s.name)}</span><input type="number" inputmode="numeric" min="0" max="${s.out}" name="${s.id}" placeholder="–" aria-label="${H(s.name)} score out of ${s.out}"></label>`).join("")}
          <label class="mr-note"><span>What was it?</span><input type="text" name="label" maxlength="60" placeholder="${H(M.retestEg || "e.g. 2023 Paper 2, Section C")}"></label>
          <button type="submit" class="primary sm">Save scores</button>
        </form>
        <div class="mr-table-wrap"><table class="mr-table">
          <thead><tr><th></th>${M.sections.map(s => `<th>${H(s.name)}</th>`).join("")}<th>Total</th><th></th></tr></thead>
          <tbody>
            <tr><td><b>Mock</b><small>${H(M.when)}</small></td>${M.sections.map(s => `<td><span class="mr-cell ${band(pc(s.score, s.out))}">${s.score}</span></td>`).join("")}<td><b>${total}</b></td><td></td></tr>
            ${S.attempts.map((a, i) => `<tr><td><b>${H(a.label || "Re-test")}</b><small>${H(new Date(a.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</small></td>${M.sections.map(s => { const v = a.scores[s.id]; if (v == null) return "<td>–</td>"; const d = v - s.score; return `<td><span class="mr-cell ${band(pc(v, s.out))}">${v}</span>${d ? `<span class="mr-delta ${d > 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${d}</span>` : ""}</td>`; }).join("")}<td><b>${M.sections.every(s => a.scores[s.id] != null) ? sumOf(a) : "–"}</b></td><td><button type="button" class="icon-btn mr-del" data-del="${i}" aria-label="Delete this re-test"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></td></tr>`).join("")}
          </tbody>
        </table></div>
      </section>`;
  }
  /* Papers for this mock, kept privately in the Vault and opened in its paper view */
  let vIndex = null, vAsked = false;
  function papersHTML() {
    const ids = M.papers || [];
    if (!ids.length) return "";
    const VA = window.orchardVault;
    if (VA && !vAsked) { vAsked = true; VA.loadIndex().then(ix => { vIndex = ix || []; if (shown()) keep(() => {}); }).catch(() => { vIndex = []; }); }
    if (vIndex && !ids.some(id => vIndex.find(x => x.id === id))) return `<section class="mr-papers"><h2 class="mr-h2">Papers</h2><div class="mr-paper glass"><div><p class="mr-paper-t">Your mock ${ids.length === 1 ? "paper isn’t" : "papers aren’t"} uploaded yet</p><p class="muted">An admin uploads ${ids.length === 1 ? "it" : "them"} on <a href="#vault/admin">The Vault → Manage papers</a>. ${ids.length === 1 ? "It then shows" : "They then show"} here, to do and mark like any Vault paper.</p></div></div></section>`;
    const cards = ids.map(id => {
      const m = vIndex && vIndex.find(x => x.id === id);
      if (!vIndex) return `<div class="mr-paper glass"><p class="muted">Loading…</p></div>`;
      if (!m) return `<div class="mr-paper glass"><p class="eyebrow">Paper</p><p class="mr-paper-t">Not uploaded yet</p><p class="muted">An admin uploads it on <a href="#vault/admin">The Vault → Manage papers</a>. It then shows here.</p></div>`;
      const st = VA.statusOf(id) || { key: "new", label: "Not started" }, att = (VA.attempts() || {})[id], res = att && att.result;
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
  const sumOf = a => M.sections.reduce((t, s) => t + (+a.scores[s.id] || 0), 0);

  function sectionHTML(s) {
    const tabs = [["learn", "Key knowledge", `${learnDone(s)}/${s.learn.length}`], ["quiz", "Quick quiz", `${quizGot(s)}/${s.quiz.length}`], ["exam", "Exam questions", `${examGot(s)}/${examOut(s)}`], ["mistakes", "Avoid these", ""]];
    let body = "";
    if (ui.tab === "learn") body = `
      <p class="mr-intro">Tick each one only when you could do it now without notes. Tap a topic to open its notes and flashcards.</p>
      <ul class="mr-list">${s.learn.map(([t, sub, top], i) => { const k = `${s.id}:${i}`, on = !!S.ticks[k]; return `
        <li class="mr-task${on ? " done" : ""}">
          <button type="button" class="mr-tick" data-tick="${k}" aria-pressed="${on}" aria-label="${on ? "I can do this" : "Tick when you can do this"}">${TICK}</button>
          <span>${H(t)}${subFor(s, sub, top) ? ` <button type="button" class="mr-link" data-sub="${H(sub)}" data-top="${H(top || "")}">${H(sub)} ${ARROW}</button>` : ""}</span>
        </li>`; }).join("")}</ul>
      ${s.tricks && s.tricks.length ? `<div class="mr-tricks"><p class="block-label">Ways to remember</p><ul>${s.tricks.map(t => `<li>${H(t)}</li>`).join("")}</ul></div>` : ""}`;
    else if (ui.tab === "quiz") {
      const list = s.quiz.map((qa, i) => [qa, i]).filter(([, i]) => !ui.missed || S.quiz[`${s.id}:${i}`] !== 1);
      body = `
      <div class="mr-quiz-bar"><p class="mr-intro">Say or write your answer first, then check it. Be strict with yourself.</p>
        <div class="mr-quiz-acts"><button type="button" class="chip" data-missed aria-pressed="${ui.missed}">Only ones I haven’t got</button><button type="button" class="chip" data-qreset>Start again</button></div></div>
      ${list.length ? `<ol class="mr-quiz">${list.map(([[q, a], i]) => { const k = `${s.id}:${i}`, st = S.quiz[k], on = open.has("q" + k); return `
        <li class="mr-q${st === 1 ? " got" : st === 0 ? " miss" : ""}">
          <p class="mr-qq"><span>${i + 1}</span>${H(q)}</p>
          ${on ? `<p class="mr-qa">${H(a)}</p>
          <div class="mr-q-acts"><button type="button" class="chip" data-qmark="${k}" data-v="1" aria-pressed="${st === 1}">Got it</button><button type="button" class="chip" data-qmark="${k}" data-v="0" aria-pressed="${st === 0}">Not yet</button></div>`
          : `<button type="button" class="chip" data-show="q${k}">Show answer</button>`}
        </li>`; }).join("")}</ol>` : `<p class="mr-empty">You’ve got every question in this quiz. Start again in a few days to check it’s stuck.</p>`}`;
    } else if (ui.tab === "exam") body = `
      <p class="mr-intro">Write your answer, then open the mark scheme and tick each point you made. One mark per point, up to the question’s total.</p>
      <ol class="mr-exam">${s.exam.map((x, i) => { const k = `${s.id}:${i}`, st = S.exam[k] || {}, on = open.has("e" + k), got = examMarks(s, i); return `
        <li class="mr-eq glass">
          <div class="mr-eq-head"><p><b>${i + 1}.</b> ${H(x.q)}</p><span class="mr-marks">${st.p && st.p.length ? `${got}/` : ""}${x.m} mark${x.m === 1 ? "" : "s"}</span></div>
          <textarea data-ans="${k}" rows="${Math.min(10, 2 + x.m)}" maxlength="4000" placeholder="Your answer">${H(st.a || "")}</textarea>
          ${on ? `<div class="mr-ms"><p class="block-label">Mark scheme</p>
            ${x.p.map((pt, j) => `<label class="mr-pt"><input type="checkbox" data-pt="${k}" data-j="${j}"${(st.p || []).includes(j) ? " checked" : ""}><span>${H(pt)}</span></label>`).join("")}
            ${x.p.length > x.m ? `<p class="muted mr-small">There are more points than marks, so any ${x.m} will do.</p>` : ""}
            ${x.tip ? `<p class="mr-tip"><b>Examiner tip:</b> ${H(x.tip)}</p>` : ""}</div>`
          : `<button type="button" class="chip" data-show="e${k}">Show mark scheme</button>`}
        </li>`; }).join("")}</ol>`;
    else body = `
      <p class="mr-intro">The things that most often cost marks in ${H(s.name)}. Read them before every practice question.</p>
      <ul class="mr-mist">${s.mistakes.map(t => `<li>${H(t)}</li>`).join("")}</ul>`;
    return `
      <div class="glass mr-panel">
        <div class="mr-panel-head"><div><h3>${H(s.name)}</h3><p class="muted">${H(s.verdict)}</p></div>
          ${s.topic && subFor(s, s.learn[0][1]) ? `<button type="button" class="chip" data-notes="${s.id}">Open the ${H(s.name)} notes</button>` : ""}</div>
        <div class="mr-tabs" role="tablist" aria-label="${H(s.name)} revision">${tabs.map(([id, l, n]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${ui.tab === id}">${l}${n ? ` <em>${n}</em>` : ""}</button>`).join("")}</div>
        ${body}
      </div>`;
  }

  /* ---------- actions ---------- */
  const keep = fn => { const y = scrollY; fn(); render(); scrollTo(0, y); };
  function goSub(s, name, topic) {
    const sub = subFor(s, name, topic);
    if (sub && typeof goToSub === "function") goToSub(sub.key);
  }
  root.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.mock) {
      const m = MOCKS.find(x => x.id === d.mock);
      if (!m || m === M) return;
      history.replaceState(null, "", "#mock-reflection/" + m.view);
      keep(() => { useMock(m); saveUI(); });
      return;
    }
    if (d.sec) {
      const fromBar = b.classList.contains("mr-bar");
      if (SEC(d.sec)) keep(() => setSec(d.sec));
      if (fromBar) root.querySelector(".mr-rev")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (d.go) { keep(() => setSec(d.go)); root.querySelector(".mr-rev")?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (d.tab && b.closest(".mr-tabs")) { keep(() => { ui.tab = d.tab; saveUI(); }); return; }
    if (d.tick) { keep(() => { S.ticks[d.tick] = !S.ticks[d.tick]; if (!S.ticks[d.tick]) delete S.ticks[d.tick]; save(true); }); return; }
    if (d.plan) { keep(() => { S.plan[d.plan] = !S.plan[d.plan]; if (!S.plan[d.plan]) delete S.plan[d.plan]; save(true); }); return; }
    if (d.show) { keep(() => open.add(d.show)); return; }
    if (d.qmark) { keep(() => { S.quiz[d.qmark] = +d.v; save(true); }); return; }
    if (d.missed !== undefined) { keep(() => { ui.missed = !ui.missed; saveUI(); }); return; }
    if (d.qreset !== undefined) {
      const s = SEC(curSec());
      if (!confirm(`Clear your ${s.name} quiz results and start again?`)) return;
      keep(() => { s.quiz.forEach((_, i) => { delete S.quiz[`${s.id}:${i}`]; open.delete(`q${s.id}:${i}`); }); save(true); });
      return;
    }
    if (d.sub) { goSub(SEC(curSec()), d.sub, d.top); return; }
    if (d.notes) { const s = SEC(d.notes); goSub(s, s.learn[0][1]); return; }
    if (d.del !== undefined) {
      if (!confirm("Delete this re-test?")) return;
      keep(() => { S.attempts.splice(+d.del, 1); save(true); });
    }
  });
  root.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.pt) {
      const st = S.exam[t.dataset.pt] = S.exam[t.dataset.pt] || {};
      const j = +t.dataset.j, p = new Set(st.p || []);
      t.checked ? p.add(j) : p.delete(j);
      st.p = [...p].sort((a, b) => a - b);
      save(true); keep(() => {});
    }
  });
  root.addEventListener("input", e => {
    const t = e.target;
    if (t.dataset.ans) { const st = S.exam[t.dataset.ans] = S.exam[t.dataset.ans] || {}; st.a = t.value.slice(0, 4000); save(); }
  });
  root.addEventListener("submit", e => {
    if (!e.target.matches("[data-retest]")) return;
    e.preventDefault();
    const f = new FormData(e.target), scores = {};
    let any = false, bad = false;
    M.sections.forEach(s => {
      const v = String(f.get(s.id) || "").trim();
      if (v === "") return;
      const n = Math.round(+v);
      if (!(n >= 0 && n <= s.out)) { bad = true; return; }
      scores[s.id] = n; any = true;
    });
    if (bad) { say(outs1() ? `Each score has to be between 0 and ${M.sections[0].out}.` : "Each score has to be between 0 and its total."); return; }
    if (!any) { say(`Put in at least one ${noun()}’s score.`); return; }
    keep(() => { S.attempts.push({ at: Date.now(), label: String(f.get("label") || "").trim().slice(0, 60), scores }); save(true); });
    const b = byNeed[0], got = scores[b.id]; // the weakest scored section
    say(got != null && got > b.score ? `${b.name}: ${got}/${b.out}, up ${got - b.score} since the mock.` : "Scores saved.");
  });

  const outs1 = () => M.sections.every(s => s.out === M.sections[0].out);

  addEventListener("hashchange", () => { if (!shown()) return; const m = fromHash(); if (m) { useMock(m); saveUI(); } render(); });
  if (shown()) setTimeout(render, 0);
})();
