/* The Orchard: Revision plan.
   A timetable from today to your last exam. It is rebuilt from today every time it's opened,
   so a missed day just rolls forward, and it adapts as you rate topics and tick sessions off.
   - Time goes to each subject by how weak it is, how close its next exam is, and the priority
     you set (a weighted round robin, so every subject keeps turning up).
   - Within a subject, red topics come first, then unrated, amber and green. Each comes back a few
     days later (sooner if it's red), counted from when you last ticked it, so it's spaced out.
   - Each session suggests a way to revise it that suits its rating.
   - The day before an exam goes to that subject; exam days are light.
   - Each Saturday with enough time has a timed past paper from the Vault, rotating subjects.
   - Sessions have start times, can go to your phone's calendar (.ics) and can remind you.
   - A session ticks itself when the focus timer logs that topic today.
   Settings and ticks sync with your account. */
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
  const say = m => { if (typeof toast === "function") toast(m); };
  const toMin = t => { const [h, m] = String(t || "17:00").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
  const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ---------- settings, synced with your account ---------- */
  const DEFAULT = { hours: [1.5, 1.5, 1.5, 1.5, 1, 3, 3], start: ["17:00", "17:00", "17:00", "17:00", "17:00", "10:00", "10:00"], len: 45, off: [], done: {}, boost: {}, remind: { on: false, time: "16:30" }, setUp: false };
  const fresh = () => JSON.parse(JSON.stringify(DEFAULT));
  let P = fresh(), doc = null, weekAt = 0, editing = false, panel = null;
  const LS = "orchard-revplan";
  const merge = d => { const x = { ...fresh(), ...d }; if (!Array.isArray(x.start) || x.start.length !== 7) x.start = fresh().start; x.remind = { ...DEFAULT.remind, ...(d && d.remind) }; x.boost = x.boost || {}; return x; };
  try { P = merge(JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) {}
  (async () => {
    try {
      if (!window.orchardStore) throw new Error("local");
      const db = await window.orchardStore.use("db"), user = await window.orchardStore.use("user");
      doc = db.doc(`data/users/${await user.id()}/revplan`);
      doc.onSnapshot(s => { if (s.exists) P = merge(s.data()); if (shown()) render(); armReminder(); }, () => {});
    } catch (e) {}
  })();
  function save() {
    try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) {}
    if (doc) doc.set(JSON.parse(JSON.stringify(P))).catch(() => say("Couldn’t save your plan. It’s kept on this device."));
  }
  const shown = () => location.hash === "#plan";

  /* ---------- building the plan ---------- */
  const GAP = { red: 4, "": 6, amber: 7, green: 14 };
  const ORDER = { red: 0, "": 1, amber: 2, green: 3 };
  const BOOST = [[0, "Pause"], [0.6, "Less"], [1, "Normal"], [1.6, "More"]];
  const SKIP_TOPIC = /Exam technique|Exam skills|Skills and exam|How the paper|Exam-ready/i;
  /* What to do in a session, by how well you know the topic */
  const METHOD = {
    red: ["Notes, then flashcards", "Read the notes slowly, then do its flashcards until they stick."],
    "": ["Learn it, then blurt", "Read the notes, close them and write down everything you remember."],
    amber: ["Teach it back", "Explain it in your own words and check what you missed."],
    green: ["Quick check", "Flashcards and an exam question to keep it fresh."],
  };
  /* The last day each topic was ticked off */
  function lastDone() {
    const out = {};
    Object.keys(P.done).forEach(id => { const [d, key] = id.split("|"); if (key && key !== "pp" && (!out[key] || out[key] < d)) out[key] = d; });
    return out;
  }
  function build() {
    const now = new Date(), start = today0();
    const live = EXAMS.filter(x => x.end > now);
    if (!live.length) return { days: [], end: start, subjects: [] };
    const end = atDay(live[live.length - 1].date);
    const last = lastDone();
    const subs = SUBJECTS.filter(d => d.subs && d.subs.length).map(def => {
      const exams = live.filter(x => x.subject === def.subject);
      if (!exams.length) return null;
      const boost = P.boost[def.subject] ?? 1;
      if (!boost) return null;
      const c = typeof ragCounts === "function" ? ragCounts(def.subs) : { rated: 0 };
      const weak = c.rated ? 1 - c.score / 100 : .7;
      const pool = def.subs.filter(s => !SKIP_TOPIC.test(s.topic.name));
      const queue = (pool.length ? pool : def.subs).map((s, i) => {
        const r = (typeof syl !== "undefined" && syl.ratings[s.key]) || "";
        const ago = last[s.key] ? Math.round((start - atDay(last[s.key])) / DAY) : null;
        // Done today counts as done: it comes back after its gap
        return { s, r, due: ago === null ? 0 : Math.max(0, GAP[r] - ago), rank: ORDER[r] * 10000 + i };
      });
      return { def, exams, weak, boost, credit: 0, queue, pp: 0, count: 0, mins: 0 };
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
      let clock = toMin(P.start[dow]);
      // After an exam, start a while after it ends
      if (examsToday.length) clock = Math.max(clock, ...examsToday.map(x => x.end.getHours() * 60 + x.end.getMinutes() + 90));
      // Today: keep the ticked sessions where they are, and if you're starting late, start from now
      const focus = tomorrow.length ? subs.filter(s => tomorrow.some(x => x.subject === s.def.subject)) : [];
      if (!focus.length && !examsToday.length && dow === 5 && mins >= 120 && active.length) {
        const pick = active.slice().sort((a, b) => (a.pp - b.pp) || (b.weak * b.boost - a.weak * a.boost))[0];
        const ex = pick.exams.find(x => x.date > key) || pick.exams[0];
        const m = Math.min(Math.max(ex.mins || 90, 45), 135);
        sessions.push({ kind: "paper", subject: pick.def.subject, view: pick.def.view, title: pick.def.title, topic: `Past paper: ${ex.paper}`, group: "Timed, in the Vault, then mark it", min: m, at: clock, id: `${key}|pp|${pick.def.subject}` });
        pick.pp++; pick.count++; pick.mins += m;
        mins -= m + brk; clock += m + brk;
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
            a.w = (.35 + a.weak) * (1 + 50 / (until + 14)) * a.boost;
            a.credit += a.w; total += a.w;
          });
          s = active.reduce((m, a) => (a.credit > m.credit ? a : m));
          s.credit -= total;
        } else break;
        // On today, a topic you've already ticked today stays in its slot
        const doneHere = n === 0 && s.queue.find(q => P.done[`${key}|${q.s.key}`] && !sessions.some(x => x.key === q.s.key));
        const q = doneHere || s.queue.slice().sort((a, b) => (Math.max(a.due, n) - Math.max(b.due, n)) || (a.due - b.due) || (a.rank - b.rank))[0];
        q.due = n + GAP[q.r];
        q.rank += 1;
        sessions.push({ kind: "topic", subject: s.def.subject, view: s.def.view, title: s.def.title, key: q.s.key, topic: q.s.name, group: q.s.topic.name, r: q.r, min: len, at: clock, id: `${key}|${q.s.key}` });
        s.count++; s.mins += len; clock += len + brk;
      }
      days.push({ key, day, dow, off, exams: examsToday, sessions });
    }
    return { days, end, subjects: subs };
  }

  /* ---------- ticking ---------- */
  /* A topic session also counts as done if today's study log has that subject and topic */
  function loggedToday() {
    const t = dayStr(new Date()), out = new Set();
    ((typeof DATA !== "undefined" && DATA.sessions) || []).forEach(s => { if (s.date === t && s.topic) out.add(`${s.subject}|${String(s.topic).toLowerCase()}`); });
    return out;
  }
  let logged = new Set();
  const byLog = (id, s) => !!(s && s.kind === "topic" && id.startsWith(dayStr(new Date()) + "|") && logged.has(`${s.subject}|${s.topic.toLowerCase()}`));
  const tick = (id, s) => !!P.done[id] || byLog(id, s);

  /* ---------- drawing it ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };
  const RNAME = { red: "Struggled", amber: "Getting there", green: "Confident", "": "Not rated" };
  function sessionRow(s, actions) {
    const done = tick(s.id, s), m = s.kind === "topic" ? METHOD[s.r || ""] : null;
    return `<li class="rp-s${done ? " done" : ""}${s.kind === "paper" ? " paper" : ""}" style="--c:${colour(s.view)}">
      <button type="button" class="rp-tick" data-tick="${H(s.id)}" aria-pressed="${done}" aria-label="${done ? "Done. Tap to undo" : "Mark as done"}">${ICON.check}</button>
      <div class="rp-s-main"><span class="rp-s-sub"><i></i>${H(s.title)}<em>${hhmm(s.at)} · ${s.min} min</em></span><b>${H(s.topic)}</b>
        <small>${H(s.group)}${s.kind === "topic" ? ` · ${RNAME[s.r]}` : ""}</small>
        ${m ? `<span class="rp-meth" data-r="${s.r || "none"}">${H(m[0])}</span>` : ""}</div>
      ${actions ? `<span class="rp-s-acts">${s.kind === "topic" ? `<button type="button" class="chip sm" data-open="${H(s.key)}">Open</button>${s.r === "amber" ? `<button type="button" class="chip sm" data-teach="${H(s.key)}">Teach it</button>` : ""}` : `<a class="chip sm" href="#vault">Vault</a>`}${done ? "" : `<button type="button" class="primary sm" data-start="${H(s.id)}">${ICON.play}Start</button>`}</span>` : ""}
    </li>`;
  }
  /* Days in a row with at least one session ticked */
  function streak(days) {
    let n = 0;
    for (let d = addDays(today0(), -1), i = 0; i < 90; i++, d = addDays(d, -1)) {
      const k = dayStr(d) + "|";
      if (!Object.keys(P.done).some(x => x.startsWith(k))) break;
      n++;
    }
    const t = days[0];
    if (t && t.sessions.some(s => tick(s.id, s))) n++;
    return n;
  }
  let plan = null;
  function render() {
    logged = loggedToday();
    plan = build();
    const t0 = today0(), { days } = plan;
    const all = days.flatMap(d => d.sessions), mins = all.reduce((a, s) => a + s.min, 0);
    const upcoming = EXAMS.filter(x => x.end > new Date());
    const first = upcoming[0];
    if (!first) { root.innerHTML = `<div class="page-head"><h1 class="page-title">Revision plan</h1><p class="page-sub">Your exams are over. Well done.</p></div>`; return; }
    const weeks = Math.max(1, Math.ceil((atDay(first.date) - t0) / (7 * DAY)));
    const today = days[0];
    const mon = addDays(t0, weekAt * 7);
    const week = Array.from({ length: 7 }, (_, i) => { const d = addDays(mon, i), k = dayStr(d); return days.find(x => x.key === k) || { key: k, day: d, dow: i, past: d < t0, exams: EXAMS.filter(x => x.date === k), sessions: [] }; });
    const lastWeek = Math.floor((plan.end - t0) / (7 * DAY));
    const share = plan.subjects.filter(s => s.count).sort((a, b) => b.mins - a.mins);
    const totalShare = share.reduce((a, s) => a + s.mins, 0) || 1;
    const doneToday = today ? today.sessions.filter(s => tick(s.id, s)).length : 0;
    const wk = days.slice(0, 7).flatMap(d => d.sessions).length;
    const st = streak(days);
    const nextBy = [...new Map(upcoming.map(x => [x.subject, x])).values()];

    root.innerHTML = `
      <div class="page-head rp-head">
        <div><p class="eyebrow">Revision · from today to your last exam</p><h1 class="page-title">Revision plan</h1>
        <p class="page-sub">${weeks} week${weeks === 1 ? "" : "s"} until ${H(first.subject)} ${H(first.paper)}. ${all.length} sessions planned, about ${Math.round(mins / 60)} hours. It re-plans every day, so missed sessions roll forward, and it follows your topic ratings.</p></div>
        <div class="rp-head-acts">
          <button type="button" class="chip" data-panel="cal" aria-expanded="${panel === "cal"}">Phone calendar</button>
          <button type="button" class="chip" data-panel="remind" aria-expanded="${panel === "remind"}">Reminders${P.remind.on ? ` · ${H(P.remind.time)}` : ""}</button>
          <button type="button" class="chip" data-edit aria-expanded="${editing || !P.setUp}">Your week</button>
        </div>
      </div>
      <div class="rp-count" aria-label="Next exam in each subject">${nextBy.map(x => { const d = Math.round((atDay(x.date) - t0) / DAY); const def = SUBJECTS.find(s => s.subject === x.subject) || {}; return `<span style="--c:${colour(def.view)}"><b>${d <= 0 ? "Today" : d === 1 ? "Tomorrow" : d + " days"}</b>${H(def.title || x.subject)}</span>`; }).join("")}</div>
      ${editing || !P.setUp ? settingsHTML() : ""}
      ${panel === "cal" ? calHTML() : panel === "remind" ? remindHTML() : ""}
      <section class="rp-today glass">
        <div class="rp-today-head"><div><p class="eyebrow">Today</p><h2>${H(longDay(t0))}</h2></div>
          ${today && today.sessions.length ? `<div class="rp-ring" style="--p:${doneToday / today.sessions.length}" aria-label="${doneToday} of ${today.sessions.length} done"><b>${doneToday}/${today.sessions.length}</b></div>` : ""}</div>
        ${today && today.exams.length ? `<p class="rp-exam">Exam today: ${today.exams.map(x => H(`${x.subject} ${x.paper}`)).join(", ")}. Good luck.</p>` : ""}
        ${today && today.sessions.length ? `<ol class="rp-list">${today.sessions.map(s => sessionRow(s, true)).join("")}</ol>`
          : `<p class="empty">${today && today.off ? "A day off. Rest is part of revising." : "Nothing planned today. Set some time for today in Your week, or enjoy the break."}</p>`}
        <div class="rp-today-foot">
          <span>${st ? `${st} day${st === 1 ? "" : "s"} in a row` : "Tick a session to start a streak"} · ${wk} sessions in the next 7 days</span>
          ${today && (today.off || today.sessions.length) ? `<button type="button" class="chip sm" data-off="${today.key}" aria-pressed="${!!today.off}">${today.off ? "Plan today after all" : "Can’t today? Move it on"}</button>` : ""}
        </div>
      </section>
      <section class="rp-week">
        <div class="rp-week-head">
          <button type="button" class="icon-btn" data-week="-1" aria-label="Previous week"${weekAt <= 0 ? " disabled" : ""}>${ICON.left}</button>
          <h2>${weekAt === 0 ? "Next 7 days" : `${shortDay(mon)} to ${shortDay(addDays(mon, 6))}`}</h2>
          <button type="button" class="icon-btn" data-week="1" aria-label="Next week"${weekAt >= lastWeek ? " disabled" : ""}>${ICON.right}</button>
          <button type="button" class="chip sm" data-addweek>Add these days to The Orchard’s calendar</button>
        </div>
        <div class="rp-days">${week.map(d => {
          const past = d.day < t0, isToday = d.key === dayStr(t0);
          return `<div class="rp-day${past ? " past" : ""}${isToday ? " today" : ""}${d.off ? " off" : ""}">
            <div class="rp-day-h"><b>${DOW[(d.day.getDay() + 6) % 7]}</b><span>${d.day.getDate()} ${d.day.toLocaleDateString("en-GB", { month: "short" })}</span>
              ${past ? "" : `<button type="button" class="rp-off" data-off="${d.key}" aria-pressed="${!!d.off}">${d.off ? "Day off" : "Take off"}</button>`}</div>
            ${d.exams.map(x => `<p class="rp-ex" style="--c:${colour((SUBJECTS.find(s => s.subject === x.subject) || {}).view)}">Exam: ${H(x.subject)} ${H(x.paper)}</p>`).join("")}
            ${past ? "" : d.sessions.length ? `<ul class="rp-mini">${d.sessions.map(s => `<li class="${tick(s.id, s) ? "done" : ""}${s.kind === "paper" ? " paper" : ""}" style="--c:${colour(s.view)}"><i></i><span><b>${hhmm(s.at)} · ${H(s.title)}</b>${H(s.topic)}</span></li>`).join("")}</ul>` : `<p class="rp-none">${d.off ? "Rest" : "Free"}</p>`}
          </div>`;
        }).join("")}</div>
      </section>
      ${share.length ? `<section class="rp-share glass"><p class="block-label">Where the time goes</p>
        <div class="rp-bar">${share.map(s => `<i style="--c:${colour(s.def.view)};flex:${s.mins}" title="${H(s.def.title)}: ${Math.round(s.mins / 60)} hours"></i>`).join("")}</div>
        <ul class="rp-legend">${share.map(s => `<li style="--c:${colour(s.def.view)}"><i></i>${H(s.def.title)}${s.boost !== 1 ? `<em>${s.boost > 1 ? "more" : "less"}</em>` : ""}<span>${Math.round(s.mins / totalShare * 100)}% · ${Math.round(s.mins / 60)}h</span></li>`).join("")}</ul>
        <p class="muted">Weaker subjects and earlier exams get more time. Rate topics red, amber or green on each subject page, or change a subject’s priority in Your week, and the plan shifts to match.</p></section>` : ""}
      <section class="rp-key glass"><p class="block-label">What each session asks you to do</p><ul>
        ${Object.entries(METHOD).map(([r, [n, d]]) => `<li><span class="rp-meth" data-r="${r || "none"}">${H(n)}</span><span>For topics rated ${H(RNAME[r].toLowerCase())}. ${H(d)}</span></li>`).join("")}
      </ul><p class="muted">Tap Start to run the focus timer for a session. When the timer logs it, the session ticks itself.</p></section>`;
  }
  function settingsHTML() {
    const step = v => Math.round(v * 2) / 2;
    const subs = SUBJECTS.filter(d => d.subs && d.subs.length && EXAMS.some(x => x.subject === d.subject && x.end > new Date()));
    return `<section class="rp-set glass" aria-label="Your week">
      <p class="block-label">How much time can you give each day, and when do you start?</p>
      <div class="rp-hours">${DOW.map((d, i) => `<div class="rp-h"><span>${d}</span>
        <div class="rp-stepper"><button type="button" class="icon-btn" data-hr="${i}" data-by="-0.5" aria-label="Less time on ${d}">−</button><b>${step(+P.hours[i] || 0)}h</b><button type="button" class="icon-btn" data-hr="${i}" data-by="0.5" aria-label="More time on ${d}">+</button></div>
        <input type="time" class="input rp-time" data-st="${i}" value="${H(P.start[i])}" aria-label="Start time on ${d}" step="900"></div>`).join("")}</div>
      <p class="block-label">Session length</p>
      <div class="chips">${[25, 45, 60].map(m => `<button type="button" class="chip" data-len="${m}" aria-pressed="${+P.len === m}">${m} min</button>`).join("")}</div>
      <p class="block-label rp-pri-label">Subject priority</p>
      <div class="rp-pri">${subs.map(d => { const b = P.boost[d.subject] ?? 1; return `<div class="rp-pri-row" style="--c:${colour(d.view)}"><span><i></i>${H(d.title)}</span><div class="rp-pri-opts" role="group" aria-label="${H(d.title)} priority">${BOOST.map(([v, l]) => `<button type="button" data-boost="${H(d.subject)}" data-bv="${v}" aria-pressed="${b === v}">${l}</button>`).join("")}</div></div>`; }).join("")}</div>
      <div class="rp-set-foot"><p class="muted">Breaks are added between sessions. “Pause” leaves a subject out until you turn it back on. Tap “Take off” on any day below to keep it free.</p>
        <button type="button" class="primary" data-saveset>${P.setUp ? "Done" : "Make my plan"}</button></div>
    </section>`;
  }

  /* ---------- phone calendar (.ics) ---------- */
  function calHTML() {
    return `<section class="rp-panel glass" aria-label="Add to your phone's calendar">
      <div class="rp-panel-h"><p class="block-label">Add to your phone’s calendar</p><button type="button" class="icon-btn" data-panel="" aria-label="Close">${X}</button></div>
      <p class="muted">Downloads a calendar file. Open it on your phone, or import it into Google Calendar, Outlook or Apple Calendar, and it adds the events, each with a reminder.</p>
      <div class="rp-cal-opts">
        <button type="button" class="rs-choice" data-ics="exams"><b>Exams only</b><span>All ${EXAMS.filter(x => x.end > new Date()).length} of your exams, with a reminder the evening before</span></button>
        <button type="button" class="rs-choice" data-ics="week"><b>Exams and the next 7 days</b><span>This week’s sessions at their start times, with a reminder 10 minutes before</span></button>
        <button type="button" class="rs-choice" data-ics="all"><b>Exams and the whole plan</b><span>Every session to your last exam. The plan changes as you rate topics, so download it again now and then</span></button>
      </div>
      <p class="muted rp-small">Each event keeps the same ID, so most calendars update events you added before instead of doubling them.</p>
    </section>`;
  }
  const icsEsc = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const icsLocal = (d, mins) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, mins); return `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}${String(x.getDate()).padStart(2, "0")}T${String(x.getHours()).padStart(2, "0")}${String(x.getMinutes()).padStart(2, "0")}00`; };
  const icsUTC = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const fold = line => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = " " + s.slice(74); } out.push(s); return out.join("\r\n"); };
  function icsText(scope) {
    const now = icsUTC(new Date()), ev = [];
    EXAMS.filter(x => x.end > new Date()).forEach(x => {
      const start = new Date(x.end - (x.mins || 90) * 60000);
      ev.push(["BEGIN:VEVENT", `UID:exam-${String(x.code || x.subject).replace(/\W+/g, "")}-${x.date}-${String(x.paper || "").replace(/\W+/g, "")}@the-orchard`, `DTSTAMP:${now}`,
        `DTSTART:${icsUTC(start)}`, `DTEND:${icsUTC(x.end)}`, `SUMMARY:${icsEsc(`Exam: ${x.subject} ${x.paper}`)}`,
        `DESCRIPTION:${icsEsc(`${x.title || ""}${x.code ? ` (${x.code})` : ""}. Good luck!`)}`, "CATEGORIES:Exam",
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(`${x.subject} ${x.paper} tomorrow`)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT"]);
    });
    if (scope !== "exams" && plan) {
      plan.days.slice(0, scope === "week" ? 7 : 1e4).forEach(d => d.sessions.forEach(s => {
        const m = s.kind === "topic" ? METHOD[s.r || ""] : null;
        ev.push(["BEGIN:VEVENT", `UID:plan-${d.key}-${s.at}@the-orchard`, `DTSTAMP:${now}`,
          `DTSTART:${icsLocal(d.day, s.at)}`, `DTEND:${icsLocal(d.day, s.at + s.min)}`,
          `SUMMARY:${icsEsc(`${s.title}: ${s.topic}`)}`,
          `DESCRIPTION:${icsEsc(`${s.group}.${m ? ` ${m[0]}: ${m[1]}` : ""} Tick it off in The Orchard's Revision plan.`)}`,
          "CATEGORIES:Revision", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(`${s.title} in 10 minutes`)}`, "TRIGGER:-PT10M", "END:VALARM", "END:VEVENT"]);
      }));
    }
    return { n: ev.length, text: ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Orchard//Revision plan//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:The Orchard", ...ev.flat(), "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n" };
  }
  function downloadICS(scope) {
    const { n, text } = icsText(scope);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
    a.download = scope === "exams" ? "orchard-exams.ics" : "orchard-revision.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    say(`Calendar file ready with ${n} event${n === 1 ? "" : "s"}. Open it to add them.`);
  }

  /* ---------- reminders ---------- */
  const cfg = window.ORCHARD_CONFIG || {};
  const pushReady = () => !!(cfg.vapidPublicKey && "serviceWorker" in navigator && "PushManager" in window);
  const perm = () => ("Notification" in window ? Notification.permission : "unsupported");
  function remindHTML() {
    const p = perm(), ios = /iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone;
    return `<section class="rp-panel glass" aria-label="Study reminders">
      <div class="rp-panel-h"><p class="block-label">Study reminders</p><button type="button" class="icon-btn" data-panel="" aria-label="Close">${X}</button></div>
      <p class="muted">A notification on each day you have sessions planned, saying what’s on. ${pushReady() ? "It arrives even when The Orchard is closed." : "Until push notifications are set up for the site, it only arrives while The Orchard is open in a tab."}</p>
      <div class="rp-rem">
        <label class="dr-ht"><input type="checkbox" data-remon ${P.remind.on ? "checked" : ""}> Remind me at</label>
        <input type="time" class="input rp-time" data-remtime value="${H(P.remind.time)}" step="300" aria-label="Reminder time">
        <button type="button" class="chip sm" data-remtest>Send a test</button>
      </div>
      ${p === "denied" ? '<p class="rp-warn">Notifications are blocked for this site. Allow them in your browser’s site settings, then try again.</p>' : ""}
      ${p === "unsupported" ? '<p class="rp-warn">This browser can’t show notifications.</p>' : ""}
      ${ios ? '<p class="rp-warn">On an iPhone, add The Orchard to your Home Screen first (Share, then Add to Home Screen) and open it from there. Apple only allows notifications that way.</p>' : ""}
    </section>`;
  }
  const b64 = s => { const p = "=".repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
  function summary(d) {
    if (!d || !d.sessions.length) return null;
    const subs = [...new Set(d.sessions.map(s => s.title))];
    return `${d.sessions.length} session${d.sessions.length === 1 ? "" : "s"} today: ${subs.slice(0, 3).join(", ")}${subs.length > 3 ? " and more" : ""}. First up at ${hhmm(d.sessions[0].at)}: ${d.sessions[0].topic}.`;
  }
  /* Push: keep the subscription and the next fortnight's summaries in your account, for the reminder sender
     (supabase/functions/send-reminders). It reads data/users/<you>/push. */
  let pushDoc = null;
  async function pushSync(subscribe) {
    if (!pushReady() || !window.orchardStore) return false;
    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub && subscribe) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(cfg.vapidPublicKey) });
      if (!pushDoc) { const db = await window.orchardStore.use("db"), user = await window.orchardStore.use("user"); pushDoc = db.doc(`data/users/${await user.id()}/push`); }
      const cur = await pushDoc.get().then(x => (x.exists ? x.data() : {})).catch(() => ({}));
      if (!P.remind.on) {
        const left = sub ? (cur.subs || []).filter(x => x.endpoint !== sub.endpoint) : (cur.subs || []);
        if (sub && subscribe === false) await sub.unsubscribe().catch(() => {});
        await pushDoc.set({ ...cur, on: left.length > 0 && cur.on, subs: left });
        return true;
      }
      if (!sub) return false;
      const days = {};
      (plan || build()).days.slice(0, 14).forEach(d => { const t = summary(d); if (t) days[d.key] = t; });
      const s = sub.toJSON();
      const subs = [...(cur.subs || []).filter(x => x.endpoint !== s.endpoint), { endpoint: s.endpoint, keys: s.keys }].slice(-5);
      await pushDoc.set({ on: true, time: P.remind.time, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, days, subs, sent: cur.sent || "" });
      return true;
    } catch (e) { return false; }
  }
  /* Without push: a notification at the time while the site is open */
  let remTimer = null;
  function armReminder() {
    clearTimeout(remTimer);
    if (!P.remind.on || perm() !== "granted" || pushReady()) return;
    const now = new Date(), at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, toMin(P.remind.time));
    if (at <= now) at.setDate(at.getDate() + 1);
    remTimer = setTimeout(() => {
      const k = dayStr(new Date()), key = "orchard-reminded";
      let done = ""; try { done = localStorage.getItem(key) || ""; } catch (e) {}
      const t = summary(build().days.find(x => x.key === k));
      if (t && done !== k) { notify("Time to revise", t); try { localStorage.setItem(key, k); } catch (e) {} }
      armReminder();
    }, Math.min(at - now, 2 ** 31 - 1));
  }
  async function notify(title, body) {
    try {
      const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
      const o = { body, icon: "icon-192.png", badge: "icon-192.png", tag: "orchard-plan", data: { url: "./#plan" } };
      if (reg) await reg.showNotification(title, o); else new Notification(title, o);
    } catch (e) { say(body); }
  }
  async function setRemind(on) {
    if (on) {
      if (perm() === "unsupported") { say("This browser can’t show notifications."); render(); return; }
      if (perm() !== "granted") { const r = await Notification.requestPermission(); if (r !== "granted") { P.remind.on = false; save(); render(); say("Notifications weren’t allowed, so reminders are off."); return; } }
    }
    P.remind.on = on; save();
    const pushed = await pushSync(on);
    armReminder(); render();
    if (on) say(pushed ? `Reminders on. You’ll get one at ${P.remind.time} on days with sessions.` : `Reminders on for ${P.remind.time}. They show while The Orchard is open.`);
  }

  /* ---------- doing things ---------- */
  const find = id => plan && plan.days.flatMap(d => d.sessions).find(s => s.id === id);
  root.addEventListener("click", e => {
    const b = e.target.closest("button, a");
    if (!b) return;
    if (b.dataset.panel !== undefined) { panel = panel === b.dataset.panel || !b.dataset.panel ? null : b.dataset.panel; render(); return; }
    if (b.dataset.ics) { downloadICS(b.dataset.ics); return; }
    if (b.dataset.remtest !== undefined) {
      const go = () => notify("The Orchard", summary(plan && plan.days[0]) || "Reminders work. Nothing is planned today.");
      if (perm() === "granted") go(); else if (perm() !== "unsupported") Notification.requestPermission().then(r => { if (r === "granted") go(); render(); }); else say("This browser can’t show notifications.");
      return;
    }
    if (b.dataset.edit !== undefined) { editing = !editing || !P.setUp; render(); return; }
    if (b.dataset.hr !== undefined) { const i = +b.dataset.hr; P.hours[i] = Math.max(0, Math.min(10, (+P.hours[i] || 0) + +b.dataset.by)); save(); render(); return; }
    if (b.dataset.len) { P.len = +b.dataset.len; save(); render(); return; }
    if (b.dataset.boost) { const v = +b.dataset.bv; if (v === 1) delete P.boost[b.dataset.boost]; else P.boost[b.dataset.boost] = v; save(); render(); return; }
    if (b.dataset.saveset !== undefined) { P.setUp = true; editing = false; save(); render(); if (P.remind.on) pushSync(); say("Your plan is ready."); return; }
    if (b.dataset.week) { weekAt = Math.max(0, weekAt + +b.dataset.week); render(); return; }
    if (b.dataset.off) {
      const k = b.dataset.off, was = P.off.includes(k);
      P.off = (was ? P.off.filter(x => x !== k) : [...P.off, k]).filter(x => x >= dayStr(today0()));
      save(); render(); if (P.remind.on) pushSync();
      if (!was && k === dayStr(today0())) say("Today’s off. Its topics move on to the next days.");
      return;
    }
    if (b.dataset.tick) {
      const id = b.dataset.tick, s = find(id);
      if (!P.done[id] && byLog(id, s)) { say("This one was ticked by your focus session."); return; }
      if (P.done[id]) delete P.done[id];
      else { P.done[id] = Date.now(); document.dispatchEvent(new CustomEvent("orchard-grow", { detail: { kind: "plan" } })); }
      const cut = dayStr(addDays(today0(), -30));
      Object.keys(P.done).forEach(k => { if (k.slice(0, 10) < cut) delete P.done[k]; });
      save(); render(); return;
    }
    if (b.dataset.open) { if (typeof goToSub === "function") goToSub(b.dataset.open); return; }
    if (b.dataset.start) {
      const s = find(b.dataset.start); if (!s) return;
      if (s.kind === "paper") { location.hash = "#vault"; return; }
      if (typeof ft === "undefined" || typeof ftStart !== "function") return;
      if (ft.phase !== "idle" && !confirm("A focus timer is already running. Replace it?")) return;
      ft.subject = s.subject; ft.topic = s.topic; ft.len = s.min; if (typeof ftSave === "function") ftSave(); ftStart("focus");
      if (typeof openFocus === "function") openFocus();
      say(`Focus started: ${s.min} minutes of ${s.subject}. It ticks itself off when the timer logs it.`);
      return;
    }
    if (b.dataset.addweek !== undefined && plan && typeof addEvent === "function") {
      const t0 = today0(), mon = addDays(t0, weekAt * 7), keys = Array.from({ length: 7 }, (_, i) => dayStr(addDays(mon, i)));
      const have = (typeof evStore !== "undefined" ? evStore.events : []).map(e => `${e.date}|${(e.title || "").toLowerCase()}`);
      let n = 0;
      plan.days.filter(d => keys.includes(d.key)).forEach(d => d.sessions.forEach(s => {
        const title = `${s.title}: ${s.topic}`.slice(0, 80);
        if (have.includes(`${d.key}|${title.toLowerCase()}`)) return;
        addEvent({ date: d.key, title, type: "revision", subject: s.subject, time: hhmm(s.at), createdAt: Date.now() + n++ });
      }));
      say(n ? `Added ${n} session${n === 1 ? "" : "s"} to your calendar.` : "This week is already in your calendar.");
    }
  });
  root.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.st !== undefined) { if (/^\d\d:\d\d$/.test(t.value)) { P.start[+t.dataset.st] = t.value; save(); render(); } return; }
    if (t.matches("[data-remon]")) { setRemind(t.checked); return; }
    if (t.matches("[data-remtime]") && /^\d\d:\d\d$/.test(t.value)) { P.remind.time = t.value; save(); if (P.remind.on) pushSync(); armReminder(); render(); }
  });
  addEventListener("hashchange", () => { if (shown()) { weekAt = 0; render(); } });
  document.addEventListener("orchard-data", () => { if (shown()) render(); });
  if (shown()) setTimeout(render, 0);
  // Refresh the reminder summaries each time the site opens
  setTimeout(() => { if (P.remind.on) pushSync(); armReminder(); }, 4000);
  window.orchardPlanRefresh = () => { if (shown()) render(); };
  window.orchardPlanICS = scope => icsText(scope || "all").text; // for tests
})();
