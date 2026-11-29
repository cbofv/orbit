/* The Orchard: Revision plan.
   A week-by-week timetable from today to your last exam. It is rebuilt from today every time
   it's opened, so a missed day just rolls forward, and it adapts as you rate topics.
   - Time goes to each subject by how weak it is and how close its next exam is
     (a weighted round robin, so every subject keeps turning up).
   - Within a subject, red topics come first, then unrated, amber and green, and each comes back
     a few days later (sooner if it's red) so it's spaced out.
   - The day before an exam goes to that subject; exam days are light.
   - Each Saturday with enough time has a timed past paper from the Vault, rotating subjects.
   Settings (hours per weekday, session length, days off) and ticks sync with your account. */
(function () {
  "use strict";
  const root = document.getElementById("view-plan");
  if (!root || typeof EXAMS === "undefined" || typeof SUBJECTS === "undefined") return;
  const H = OrchardUtil.esc;
  const DAY = 864e5;
  const dayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const atDay = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const today0 = () => atDay(dayStr(new Date()));
  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const colour = view => (typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[view]) || "var(--acc)";
  const longDay = d => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const shortDay = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  /* ---------- settings, synced with your account ---------- */
  const DEFAULT = { hours: [1.5, 1.5, 1.5, 1.5, 1, 3, 3], len: 45, off: [], done: {}, setUp: false };
  let P = JSON.parse(JSON.stringify(DEFAULT)), doc = null, weekAt = 0, editing = false;
  const LS = "orchard-revplan";
  try { P = { ...P, ...JSON.parse(localStorage.getItem(LS) || "{}") }; } catch (e) {}
  (async () => {
    try {
      if (!window.orchardStore) throw new Error("local");
      const db = await window.orchardStore.use("db"), user = await window.orchardStore.use("user");
      doc = db.doc(`data/users/${await user.id()}/revplan`);
      doc.onSnapshot(s => { if (s.exists) P = { ...JSON.parse(JSON.stringify(DEFAULT)), ...s.data() }; if (shown()) render(); }, () => {});
    } catch (e) {}
  })();
  function save() {
    try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) {}
    if (doc) doc.set(JSON.parse(JSON.stringify(P))).catch(() => { if (typeof toast === "function") toast("Couldn’t save your plan. It’s kept on this device."); });
  }
  const shown = () => location.hash === "#plan";

  /* ---------- building the plan ---------- */
  const GAP = { red: 4, "": 6, amber: 7, green: 14 };
  const ORDER = { red: 0, "": 1, amber: 2, green: 3 };
  const SKIP_TOPIC = /Exam technique|Exam skills|Skills and exam|How the paper|Exam-ready/i;
  function build() {
    const now = new Date(), start = today0();
    const live = EXAMS.filter(x => x.end > now);
    if (!live.length) return { days: [], end: start, subjects: [] };
    const end = atDay(live[live.length - 1].date);
    const subs = SUBJECTS.filter(d => d.subs && d.subs.length).map(def => {
      const exams = live.filter(x => x.subject === def.subject);
      if (!exams.length) return null;
      const c = typeof ragCounts === "function" ? ragCounts(def.subs) : { rated: 0 };
      const weak = c.rated ? 1 - c.score / 100 : .7;
      const pool = def.subs.filter(s => !SKIP_TOPIC.test(s.topic.name));
      const queue = (pool.length ? pool : def.subs).map((s, i) => {
        const r = (typeof syl !== "undefined" && syl.ratings[s.key]) || "";
        return { s, r, due: 0, rank: ORDER[r] * 10000 + i };
      });
      return { def, exams, weak, credit: 0, queue, pp: 0, count: 0, mins: 0 };
    }).filter(Boolean);
    const days = [];
    for (let day = start, n = 0; day <= end && n < 500; day = addDays(day, 1), n++) {
      const key = dayStr(day), dow = (day.getDay() + 6) % 7;
      const examsToday = live.filter(x => x.date === key);
      const tomorrow = live.filter(x => x.date === dayStr(addDays(day, 1)));
      const off = P.off.includes(key);
      let mins = off ? 0 : Math.round((+P.hours[dow] || 0) * 60);
      if (examsToday.length) mins = Math.min(mins, tomorrow.length ? 60 : 0);
      const active = subs.filter(s => s.exams.some(x => x.date > key));
      const sessions = [];
      const len = +P.len || 45, brk = len >= 45 ? 10 : 5;
      // The day before an exam: that subject only
      const focus = tomorrow.length ? subs.filter(s => tomorrow.some(x => x.subject === s.def.subject)) : [];
      // Saturday: a timed past paper if there's time for one
      if (!focus.length && !examsToday.length && dow === 5 && mins >= 120 && active.length) {
        const pick = active.slice().sort((a, b) => (a.pp - b.pp) || (b.weak - a.weak))[0];
        const ex = pick.exams.find(x => x.date > key) || pick.exams[0];
        const m = Math.min(Math.max(ex.mins || 90, 45), 135);
        sessions.push({ kind: "paper", subject: pick.def.subject, view: pick.def.view, title: pick.def.title, topic: `Past paper: ${ex.paper}`, group: "Timed, in the Vault, then mark it", min: m, id: `${key}|pp|${pick.def.subject}` });
        pick.pp++; pick.count++; pick.mins += m;
        mins -= m + brk;
      }
      const slots = Math.max(0, Math.floor((mins + brk) / (len + brk)));
      for (let k = 0; k < slots; k++) {
        let s;
        if (focus.length) s = focus[k % focus.length];
        else if (active.length) {
          let total = 0;
          active.forEach(a => {
            const nx = a.exams.find(x => x.date > key) || a.exams[a.exams.length - 1];
            const until = Math.max(1, Math.round((atDay(nx.date) - day) / DAY));
            a.w = (.35 + a.weak) * (1 + 50 / (until + 14));
            a.credit += a.w; total += a.w;
          });
          s = active.reduce((m, a) => (a.credit > m.credit ? a : m));
          s.credit -= total;
        } else break;
        // The topic that's been waiting longest (red first on ties)
        const q = s.queue.slice().sort((a, b) => (Math.max(a.due, n) - Math.max(b.due, n)) || (a.due - b.due) || (a.rank - b.rank))[0];
        q.due = n + GAP[q.r];
        q.rank += 1;
        sessions.push({ kind: "topic", subject: s.def.subject, view: s.def.view, title: s.def.title, key: q.s.key, topic: q.s.name, group: q.s.topic.name, r: q.r, min: len, id: `${key}|${q.s.key}` });
        s.count++; s.mins += len;
      }
      days.push({ key, day, dow, off, exams: examsToday, sessions });
    }
    return { days, end, subjects: subs };
  }

  /* ---------- drawing it ---------- */
  const tick = id => !!P.done[id];
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };
  const RNAME = { red: "Struggled", amber: "Getting there", green: "Confident", "": "Not rated" };
  function sessionRow(s, actions) {
    const done = tick(s.id);
    return `<li class="rp-s${done ? " done" : ""}${s.kind === "paper" ? " paper" : ""}" style="--c:${colour(s.view)}">
      <button type="button" class="rp-tick" data-tick="${H(s.id)}" aria-pressed="${done}" aria-label="${done ? "Done. Tap to undo" : "Mark as done"}">${ICON.check}</button>
      <div class="rp-s-main"><span class="rp-s-sub"><i></i>${H(s.title)}<em>${s.min} min</em></span><b>${H(s.topic)}</b><small>${H(s.group)}${s.kind === "topic" ? ` · ${RNAME[s.r]}` : ""}</small></div>
      ${actions ? `<span class="rp-s-acts">${s.kind === "topic" ? `<button type="button" class="chip sm" data-open="${H(s.key)}">Open</button>` : `<a class="chip sm" href="#vault">Vault</a>`}<button type="button" class="primary sm" data-start="${H(s.id)}">${ICON.play}Start</button></span>` : ""}
    </li>`;
  }
  let plan = null;
  function render() {
    plan = build();
    const t0 = today0(), { days } = plan;
    const all = days.flatMap(d => d.sessions), mins = all.reduce((a, s) => a + s.min, 0);
    const first = EXAMS.find(x => x.end > new Date());
    if (!first) { root.innerHTML = `<div class="page-head"><h1 class="page-title">Revision plan</h1><p class="page-sub">Your exams are over. Well done.</p></div>`; return; }
    const weeks = Math.max(1, Math.ceil((atDay(first.date) - t0) / (7 * DAY)));
    const today = days[0];
    // The seven days being shown: from today, a week at a time
    const mon = addDays(t0, weekAt * 7);
    const week = Array.from({ length: 7 }, (_, i) => { const d = addDays(mon, i), k = dayStr(d); return days.find(x => x.key === k) || { key: k, day: d, dow: i, past: d < t0, exams: EXAMS.filter(x => x.date === k), sessions: [] }; });
    const lastWeek = Math.floor((plan.end - t0) / (7 * DAY));
    const share = plan.subjects.filter(s => s.count).sort((a, b) => b.mins - a.mins);
    const totalShare = share.reduce((a, s) => a + s.mins, 0) || 1;

    root.innerHTML = `
      <div class="page-head rp-head">
        <div><p class="eyebrow">From today to your last exam</p><h1 class="page-title">Revision plan</h1>
        <p class="page-sub">${weeks} week${weeks === 1 ? "" : "s"} until ${H(first.subject)} ${H(first.paper)}. ${all.length} sessions planned, about ${Math.round(mins / 60)} hours. It re-plans every day, so missed sessions roll forward, and it follows your topic ratings.</p></div>
        <button type="button" class="chip" data-edit aria-expanded="${editing || !P.setUp}">Your week</button>
      </div>
      ${editing || !P.setUp ? settingsHTML() : ""}
      <section class="rp-today glass">
        <div class="rp-today-head"><div><p class="eyebrow">Today</p><h2>${H(longDay(t0))}</h2></div>
          ${today && today.sessions.length ? `<span class="rp-prog">${today.sessions.filter(s => tick(s.id)).length} of ${today.sessions.length} done</span>` : ""}</div>
        ${today && today.exams.length ? `<p class="rp-exam">Exam today: ${today.exams.map(x => H(`${x.subject} ${x.paper}`)).join(", ")}. Good luck.</p>` : ""}
        ${today && today.sessions.length ? `<ol class="rp-list">${today.sessions.map(s => sessionRow(s, true)).join("")}</ol>`
          : `<p class="empty">${today && today.off ? "A day off. Rest is part of revising." : "Nothing planned today. Set some time for today in Your week, or enjoy the break."}</p>`}
      </section>
      <section class="rp-week">
        <div class="rp-week-head">
          <button type="button" class="icon-btn" data-week="-1" aria-label="Previous week"${weekAt <= 0 ? " disabled" : ""}>${ICON.left}</button>
          <h2>${weekAt === 0 ? "Next 7 days" : `${shortDay(mon)} to ${shortDay(addDays(mon, 6))}`}</h2>
          <button type="button" class="icon-btn" data-week="1" aria-label="Next week"${weekAt >= lastWeek ? " disabled" : ""}>${ICON.right}</button>
          <button type="button" class="chip sm" data-addweek>Add these days to calendar</button>
        </div>
        <div class="rp-days">${week.map(d => {
          const past = d.day < t0, isToday = d.key === dayStr(t0);
          return `<div class="rp-day${past ? " past" : ""}${isToday ? " today" : ""}${d.off ? " off" : ""}">
            <div class="rp-day-h"><b>${DOW[(d.day.getDay() + 6) % 7]}</b><span>${d.day.getDate()} ${d.day.toLocaleDateString("en-GB", { month: "short" })}</span>
              ${past ? "" : `<button type="button" class="rp-off" data-off="${d.key}" aria-pressed="${!!d.off}">${d.off ? "Day off" : "Take off"}</button>`}</div>
            ${d.exams.map(x => `<p class="rp-ex" style="--c:${colour((SUBJECTS.find(s => s.subject === x.subject) || {}).view)}">Exam: ${H(x.subject)} ${H(x.paper)}</p>`).join("")}
            ${past ? "" : d.sessions.length ? `<ul class="rp-mini">${d.sessions.map(s => `<li class="${tick(s.id) ? "done" : ""}${s.kind === "paper" ? " paper" : ""}" style="--c:${colour(s.view)}"><i></i><span><b>${H(s.title)}</b>${H(s.topic)}</span></li>`).join("")}</ul>` : `<p class="rp-none">${d.off ? "Rest" : "Free"}</p>`}
          </div>`;
        }).join("")}</div>
      </section>
      ${share.length ? `<section class="rp-share glass"><p class="block-label">Where the time goes</p>
        <div class="rp-bar">${share.map(s => `<i style="--c:${colour(s.def.view)};flex:${s.mins}" title="${H(s.def.title)}: ${Math.round(s.mins / 60)} hours"></i>`).join("")}</div>
        <ul class="rp-legend">${share.map(s => `<li style="--c:${colour(s.def.view)}"><i></i>${H(s.def.title)}<span>${Math.round(s.mins / totalShare * 100)}% · ${Math.round(s.mins / 60)}h</span></li>`).join("")}</ul>
        <p class="muted">Weaker subjects and earlier exams get more time. Rate topics red, amber or green on each subject page and the plan shifts to match.</p></section>` : ""}`;
  }
  function settingsHTML() {
    const step = v => Math.round(v * 2) / 2;
    return `<section class="rp-set glass" aria-label="Your week">
      <p class="block-label">How much time can you give each day?</p>
      <div class="rp-hours">${DOW.map((d, i) => `<div class="rp-h"><span>${d}</span>
        <div class="rp-step"><button type="button" class="icon-btn" data-hr="${i}" data-by="-0.5" aria-label="Less time on ${d}">−</button><b>${step(+P.hours[i] || 0)}h</b><button type="button" class="icon-btn" data-hr="${i}" data-by="0.5" aria-label="More time on ${d}">+</button></div></div>`).join("")}</div>
      <p class="block-label">Session length</p>
      <div class="chips">${[25, 45, 60].map(m => `<button type="button" class="chip" data-len="${m}" aria-pressed="${+P.len === m}">${m} min</button>`).join("")}</div>
      <div class="rp-set-foot"><p class="muted">Breaks are added between sessions. Tap “Take off” on any day in the week below to keep it free.</p>
        <button type="button" class="primary" data-saveset>${P.setUp ? "Done" : "Make my plan"}</button></div>
    </section>`;
  }

  /* ---------- doing things ---------- */
  const find = id => plan && plan.days.flatMap(d => d.sessions).find(s => s.id === id);
  root.addEventListener("click", e => {
    const b = e.target.closest("button, a");
    if (!b) return;
    if (b.dataset.edit !== undefined) { editing = !editing || !P.setUp; render(); return; }
    if (b.dataset.hr !== undefined) { const i = +b.dataset.hr; P.hours[i] = Math.max(0, Math.min(10, (+P.hours[i] || 0) + +b.dataset.by)); save(); render(); return; }
    if (b.dataset.len) { P.len = +b.dataset.len; save(); render(); return; }
    if (b.dataset.saveset !== undefined) { P.setUp = true; editing = false; save(); render(); if (typeof toast === "function") toast("Your plan is ready."); return; }
    if (b.dataset.week) { weekAt = Math.max(0, weekAt + +b.dataset.week); render(); return; }
    if (b.dataset.off) { const k = b.dataset.off; P.off = P.off.includes(k) ? P.off.filter(x => x !== k) : [...P.off, k]; P.off = P.off.filter(x => x >= dayStr(today0())); save(); render(); return; }
    if (b.dataset.tick) { const id = b.dataset.tick; if (P.done[id]) delete P.done[id]; else P.done[id] = Date.now(); const cut = dayStr(addDays(today0(), -30)); Object.keys(P.done).forEach(k => { if (k.slice(0, 10) < cut) delete P.done[k]; }); save(); render(); return; }
    if (b.dataset.open) { if (typeof goToSub === "function") goToSub(b.dataset.open); return; }
    if (b.dataset.start) {
      const s = find(b.dataset.start); if (!s) return;
      if (s.kind === "paper") { location.hash = "#vault"; return; }
      if (typeof ft === "undefined" || typeof ftStart !== "function") return;
      if (ft.phase !== "idle" && !confirm("A focus timer is already running. Replace it?")) return;
      ft.subject = s.subject; ft.topic = s.topic; ft.len = s.min; if (typeof ftSave === "function") ftSave(); ftStart("focus");
      if (typeof openFocus === "function") openFocus();
      if (typeof toast === "function") toast(`Focus started: ${s.min} minutes of ${s.subject}. Tick it off when you’re done.`);
      return;
    }
    if (b.dataset.addweek !== undefined && plan && typeof addEvent === "function") {
      const t0 = today0(), mon = addDays(t0, weekAt * 7), keys = Array.from({ length: 7 }, (_, i) => dayStr(addDays(mon, i)));
      const have = (typeof evStore !== "undefined" ? evStore.events : []).map(e => `${e.date}|${(e.title || "").toLowerCase()}`);
      let n = 0;
      plan.days.filter(d => keys.includes(d.key)).forEach(d => d.sessions.forEach((s, i) => {
        const title = `${s.title}: ${s.topic}`.slice(0, 80);
        if (have.includes(`${d.key}|${title.toLowerCase()}`)) return;
        addEvent({ date: d.key, title, type: "revision", subject: s.subject, createdAt: Date.now() + n++ });
      }));
      if (typeof toast === "function") toast(n ? `Added ${n} session${n === 1 ? "" : "s"} to your calendar.` : "This week is already in your calendar.");
    }
  });
  addEventListener("hashchange", () => { if (shown()) { weekAt = 0; render(); } });
  if (shown()) setTimeout(render, 0);
  // Keep it in step with ratings and sessions
  window.orchardPlanRefresh = () => { if (shown()) render(); };
})();
