/* Orbit: the Glass look (Settings → Appearance → Glass, the default).
   Original is the look Orbit had before, kept exactly as it was: this file
   does nothing unless <html data-ui="glass">, and changing the setting reloads
   the page so each look starts clean.

   Glass moves the menus to the edges and keeps the middle for the work:
     left side     a rail with six places: Home, Plan, Subjects, Exams, Progress, Social
                   (Settings at its foot). Pages that belong together share one
                   place and get tabs at the top: Plan is the timetable, calendar
                   and study log; Exams is exam dates, tests and past papers;
                   Progress is grades and quests. Subjects opens a panel with
                   every subject, The Guide and Games.
     bottom        a small dock of quick tools: flashcards, focus timer, log a
                   session and past papers. Search is a round button above the rail.
     right side    on a subject, Learn / Practise / Review: the tabs at the top then
                   show only that mode's tools. An open subtopic has a bar of its own
                   (Notes, Flashcards, Quiz, Blurt, Teach back, Sheet).
     top right     nothing: the top bar's streak, timer, settings and account all
                   live elsewhere (Home, the dock and the rail).
     Home          three pages side by side, one screen each, swiped (or the
                   arrow keys, or the dots above the dock) like a phone's home
                   screen: Orbit (the solar system), Today and Progress.
   Nothing here changes saved data: it reads the app's own lists and functions. */
(function () {
  "use strict";
  const root = document.documentElement, body = document.body;
  const startUi = root.dataset.ui || "glass";
  new MutationObserver(() => { if ((root.dataset.ui || "glass") !== startUi) location.reload(); })
    .observe(root, { attributes: true, attributeFilter: ["data-ui"] });
  if (startUi !== "glass" || typeof TABS === "undefined" || !document.getElementById("view-home")) return;

  const esc = OrbitUtil.esc;
  const reduce = () => root.classList.contains("reduce-motion");
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    plan: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    subjects: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    exams: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    progress: '<path d="M5 20V11M12 20V4M19 20v-7"/>',
    social: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1 6 4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    cards: '<rect x="3" y="7" width="14" height="12" rx="2.5"/><path d="M7 4h11a3 3 0 0 1 3 3v9"/>',
    focus: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
    log: '<path d="M12 5v14M5 12h14"/>',
    papers: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    guide: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    games: '<rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M7 10v4M5 12h4M15.5 11h.01M18 13h.01"/>',
    install: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19h14"/>',
    learn: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    practise: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".9"/>',
    review: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><path d="M12 8v4l2.5 2"/>'
  };
  const subjectViews = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS.map(d => d.view) : []);

  /* ---------- Places ---------- */
  const PLACES = [
    { id: "home", label: "Home", href: "#home", views: ["home"] },
    { id: "plan", label: "Plan", href: "#plan", views: ["plan", "calendar", "study-log"],
      tabs: [["plan", "Timetable"], ["calendar", "Calendar"], ["study-log", "Study log"]] },
    { id: "subjects", label: "Subjects", panel: true, views: () => subjectViews().concat(["guide", "games", "practicals"]) },
    { id: "exams", label: "Exams", href: "#exams", views: ["exams", "tests", "vault", "past-papers"],
      tabs: [["exams", "Exam dates"], ["tests", "Tests"], ["vault", "Past papers", ["vault", "past-papers"]]] },
    { id: "progress", label: "Progress", href: "#grades", views: ["grades", "quests"],
      tabs: [["grades", "Grades"], ["quests", "Quests"]] },
    { id: "social", label: "Social", href: "#social", views: ["social"] }
  ];
  const viewsOf = p => (typeof p.views === "function" ? p.views() : p.views);
  const here = () => body.dataset.view || "home";
  const placeOf = v => PLACES.find(p => viewsOf(p).includes(v));

  /* ---------- Background: slow liquid greys behind the glass ---------- */
  const bg = document.createElement("div");
  bg.className = "gl-bg"; bg.setAttribute("aria-hidden", "true");
  bg.innerHTML = '<i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><span class="gl-grain"></span>';
  body.prepend(bg);

  /* ---------- Top left: the Orbit mark ---------- */
  const topbar = document.querySelector(".topbar");
  if (topbar) topbar.insertAdjacentHTML("afterbegin", '<a class="gl-brand" href="#home" aria-label="Orbit, home"><i class="gl-mark" aria-hidden="true"></i>Orbit</a>');

  /* ---------- Left rail ---------- */
  const rail = document.createElement("nav");
  rail.className = "gl-rail"; rail.setAttribute("aria-label", "Main");
  rail.innerHTML = PLACES.map(p => p.panel
    ? `<button type="button" class="gl-ri" data-place="${p.id}" aria-haspopup="true" aria-expanded="false" aria-controls="gl-subjects">${ic(ICON[p.id])}<span class="gl-tip">${p.label}</span><span class="gl-rl">${p.label}</span></button>`
    : `<a class="gl-ri" href="${p.href}" data-place="${p.id}">${ic(ICON[p.id])}<span class="gl-tip">${p.label}</span><span class="gl-rl">${p.label}</span></a>`).join("") +
    `<i class="gl-rsep" aria-hidden="true"></i><button type="button" class="gl-ri" data-g-install hidden aria-label="Install Orbit as an app">${ic(ICON.install)}<span class="gl-tip">Install app</span><span class="gl-rl">Install</span></button><button type="button" class="gl-ri" data-g-settings aria-label="Settings">${ic(ICON.settings)}<span class="gl-tip">Settings</span><span class="gl-rl">Settings</span></button>`;
  // The rail and, above it, a round search button share one column on the left
  const side = document.createElement("div");
  side.className = "gl-side";
  side.innerHTML = `<button type="button" class="gl-search" aria-label="Search (⌘K)">${ic(ICON.search)}<span class="gl-tip">Search (⌘K)</span></button>`;
  side.appendChild(rail);
  body.appendChild(side);
  side.querySelector(".gl-search").addEventListener("click", () => document.querySelector(".o-search")?.click());
  rail.querySelector("[data-g-settings]").addEventListener("click", () => document.getElementById("prefs-btn")?.click());
  // The top bar's own buttons are hidden in Glass: install lives on the rail instead
  const inst = document.querySelector(".o-install"), railInst = rail.querySelector("[data-g-install]");
  if (inst) {
    const mirror = () => { railInst.hidden = inst.hidden; };
    new MutationObserver(mirror).observe(inst, { attributes: true, attributeFilter: ["hidden"] });
    mirror();
    railInst.addEventListener("click", () => inst.click());
  }

  /* ---------- Subjects panel ---------- */
  const pop = document.createElement("div");
  pop.className = "gl-pop"; pop.id = "gl-subjects"; pop.hidden = true;
  pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Subjects");
  body.appendChild(pop);
  const subjBtn = rail.querySelector('[data-place="subjects"]');
  function drawPop() {
    const subs = typeof SUBJECTS !== "undefined" ? SUBJECTS : [];
    const v = here();
    pop.innerHTML = `<p class="gl-k">Subjects</p><div class="gl-pop-list">${subs.map(d => {
      const c = ragCounts(d.papers.flatMap(p => p.topics.flatMap(t => t.subs)));
      return `<a href="#${esc(d.view)}"${d.view === v ? ' aria-current="page"' : ""}><b>${esc(d.title)}</b><span class="gl-bar" aria-hidden="true"><i style="width:${c.score}%"></i></span><span class="gl-pct">${c.score}%</span></a>`;
    }).join("")}</div><div class="gl-pop-foot"><a href="#guide">${ic(ICON.guide)}The Guide</a><a href="#games">${ic(ICON.games)}Games</a></div>`;
  }
  function setPop(open) {
    if (open) drawPop();
    pop.hidden = !open;
    subjBtn.setAttribute("aria-expanded", String(open));
    if (open) setTimeout(() => pop.querySelector("a")?.focus({ preventScroll: true }), 30);
  }
  subjBtn.addEventListener("click", () => setPop(pop.hidden));
  pop.addEventListener("click", e => { if (e.target.closest("a")) setPop(false); });
  document.addEventListener("pointerdown", e => { if (!pop.hidden && !pop.contains(e.target) && !subjBtn.contains(e.target)) setPop(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) { setPop(false); subjBtn.focus(); } });

  /* ---------- Tabs at the top for places with several pages ---------- */
  const tabs = document.createElement("nav");
  tabs.className = "gl-tabs"; tabs.hidden = true;
  body.appendChild(tabs);

  /* ---------- Dock of quick tools ---------- */
  const dock = document.createElement("div");
  dock.className = "gl-dockwrap";
  dock.innerHTML = `<div class="gl-dots" role="tablist" aria-label="Home pages"></div>
    <div class="gl-dock" role="toolbar" aria-label="Quick tools">
      <button type="button" class="gl-di" data-q="cards">${ic(ICON.cards)}<span class="gl-tip">Flashcards due</span></button>
      <button type="button" class="gl-di" data-q="focus">${ic(ICON.focus)}<span class="gl-tip">Focus timer</span></button>
      <button type="button" class="gl-di" data-q="log">${ic(ICON.log)}<span class="gl-tip">Log a session</span></button>
      <button type="button" class="gl-di" data-q="papers">${ic(ICON.papers)}<span class="gl-tip">Past papers</span></button>
    </div>`;
  body.appendChild(dock);
  dock.querySelectorAll(".gl-di").forEach(b => b.setAttribute("aria-label", b.querySelector(".gl-tip").textContent));
  dock.addEventListener("click", e => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    const q = b.dataset.q;
    if (q === "cards") { if (typeof startStudy === "function") startStudy("all:", "cards", "due"); }
    else if (q === "focus") { if (typeof openFocus === "function") openFocus(); }
    else if (q === "log") location.hash = "#study-log";
    else if (q === "papers") location.hash = "#vault";
  });

  /* ---------- Following the page ---------- */
  function sync() {
    const v = here(), place = placeOf(v);
    root.dataset.gview = v;
    rail.querySelectorAll("[data-place]").forEach(a => {
      const on = place && a.dataset.place === place.id;
      if (a.tagName === "A") on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
      else a.classList.toggle("on", !!on);
    });
    if (place && place.tabs) {
      tabs.setAttribute("aria-label", place.label);
      tabs.innerHTML = place.tabs.map(([id, label, also]) => `<a href="#${id}"${(also || [id]).includes(v) ? ' aria-current="page"' : ""}>${esc(label)}</a>`).join("");
      tabs.hidden = false;
    } else { tabs.hidden = true; tabs.innerHTML = ""; }
    root.classList.toggle("gl-has-tabs", !tabs.hidden);
    if (!pop.hidden) setPop(false);
    if (v === "home") { requestAnimationFrame(() => { goPage(page, false); drawHome(); }); }
  }

  /* ==========================================================
     HOME: three pages, one screen each
     ========================================================== */
  const home = document.getElementById("view-home");
  const pager = document.createElement("div");
  pager.className = "gl-pager";
  pager.innerHTML = `<section class="gl-page gl-p1" aria-label="Orbit"></section>
    <section class="gl-page gl-p2" aria-label="Today"><div class="gl-head"><p class="gl-eyebrow" id="gl-today-sub"></p><h1 class="gl-h1">Your day</h1></div><div class="gl-today" id="gl-today"></div></section>
    <section class="gl-page gl-p3" aria-label="Progress"><div class="gl-head"><p class="gl-eyebrow">Across all your subjects</p><h1 class="gl-h1">Progress</h1></div><div class="gl-prog" id="gl-prog"></div></section>`;
  home.prepend(pager);
  const p1 = pager.querySelector(".gl-p1");
  [home.querySelector(".hero"), document.getElementById("today")].forEach(n => n && p1.appendChild(n));
  p1.insertAdjacentHTML("beforeend", `<div class="gl-w gl-w-exam glass" id="gl-w-exam"></div><div class="gl-w gl-w-next glass" id="gl-w-next"></div>`);
  const PAGES = ["Orbit", "Today", "Progress"];
  const dots = dock.querySelector(".gl-dots");
  dots.innerHTML = PAGES.map((n, i) => `<button type="button" role="tab" aria-label="${n}" data-page="${i}"><i></i></button>`).join("");
  let page = 0;
  try { page = Math.min(2, Math.max(0, +sessionStorage.getItem("orbit-g-page") || 0)); } catch (e) {}
  function markDots() {
    dots.querySelectorAll("[data-page]").forEach(b => b.setAttribute("aria-selected", String(+b.dataset.page === page)));
    pager.querySelectorAll(".gl-page").forEach((s, i) => { s.inert = i !== page; });
  }
  function goPage(i, smooth = true) {
    page = Math.min(PAGES.length - 1, Math.max(0, i));
    try { sessionStorage.setItem("orbit-g-page", String(page)); } catch (e) {}
    pager.scrollTo({ left: page * pager.clientWidth, behavior: smooth && !reduce() ? "smooth" : "auto" });
    markDots(); drawHome();
  }
  dots.addEventListener("click", e => { const b = e.target.closest("[data-page]"); if (b) goPage(+b.dataset.page); });
  let scrollT = 0;
  pager.addEventListener("scroll", () => {
    clearTimeout(scrollT);
    scrollT = setTimeout(() => {
      const i = Math.round(pager.scrollLeft / Math.max(1, pager.clientWidth));
      if (i !== page) { page = i; try { sessionStorage.setItem("orbit-g-page", String(page)); } catch (e) {} markDots(); drawHome(); }
    }, 90);
  }, { passive: true });
  addEventListener("resize", () => { if (here() === "home") pager.scrollTo({ left: page * pager.clientWidth }); });
  document.addEventListener("keydown", e => {
    if (here() !== "home" || e.metaKey || e.ctrlKey || e.altKey || !/^Arrow(Left|Right)$/.test(e.key)) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
    if (document.querySelector(".sheet-wrap:not([hidden])") || body.classList.contains("o-spot-open")) return;
    e.preventDefault();
    goPage(page + (e.key === "ArrowRight" ? 1 : -1));
  });

  /* ---------- Data helpers ---------- */
  const today = () => iso(new Date());
  const daysTo = d => Math.max(0, Math.ceil((d - new Date()) / 86400000));
  const examFor = subject => (typeof EXAMS !== "undefined" ? EXAMS.find(x => x.subject === subject && x.end > new Date()) : null);
  const subsOf = def => def.papers.flatMap(p => p.topics.flatMap(t => t.subs));
  let pickAt = 0;
  function suggestion() {
    let picks = [];
    try { picks = reviseNext(6); } catch (e) {}
    if (picks.length) {
      const { s, def } = picks[pickAt % picks.length];
      const ex = examFor(def.subject || def.title);
      const seen = store.sessions.filter(x => x.subject === (def.subject || def.title) && (x.topic || "").toLowerCase().includes(s.name.toLowerCase())).map(x => x.date).sort().pop();
      const why = [`You rated it ${RAG_LABEL[syl.ratings[s.key]].toLowerCase()}`];
      why.push(seen ? `last revised ${relDay(seen).toLowerCase()}` : "you haven’t logged it yet");
      if (ex) why.push(`${def.title} ${ex.paper} is in ${daysTo(ex.start)} days`);
      return { key: s.key, subject: def.subject || def.title, title: s.name, sub: `${def.title} · ${s.topic.name}`, why: why.join(", ") + ".", n: picks.length };
    }
    // Nothing rated yet: the subject with the nearest exam
    const ex = typeof nextExam === "function" ? nextExam() : null;
    const def = ex && SUBJECTS.find(d => (d.subject || d.title) === ex.subject);
    if (!def) return null;
    return { view: def.view, subject: ex.subject, title: `Rate your ${def.title} topics`, sub: `${def.title} ${ex.paper} is in ${daysTo(ex.start)} days`, why: "Rate a few topics red, amber or green and Orbit will pick the best one to revise each day.", n: 1 };
  }
  function startSuggested(sg) {
    if (!sg) return;
    if (sg.view) { location.hash = "#" + sg.view; return; }
    if (typeof ft !== "undefined" && ft.phase === "idle") { ft.subject = sg.subject; ft.topic = sg.title; }
    goToSub(sg.key);
    if (typeof openFocus === "function") setTimeout(openFocus, 60);
  }
  let cardStats = null, cardAt = 0;
  function cardsDue() {
    if (typeof STUDY_READY === "undefined" || !STUDY_READY) return null;
    if (!cardStats || Date.now() - cardAt > 30000) { try { cardStats = srsStats(buildCards()); cardAt = Date.now(); } catch (e) { return null; } }
    return cardStats;
  }
  const minsToday = () => store.sessions.filter(s => s.date === today()).reduce((a, s) => a + s.minutes, 0);
  function streak() {
    let n = 0; const d = new Date(); d.setHours(0, 0, 0, 0);
    if (!minutesOn(iso(d))) d.setDate(d.getDate() - 1);
    while (minutesOn(iso(d)) > 0) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  /* ---------- Page 1: the corner cards ---------- */
  function drawP1() {
    const ex = typeof nextExam === "function" ? nextExam() : null;
    document.getElementById("gl-w-exam").innerHTML = ex
      ? `<p class="gl-k">Next exam</p><p class="gl-t">${esc(ex.subject)} ${esc(ex.paper)}</p><p class="gl-s">${ex.start.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} · ${ex.s === "am" ? "morning" : "afternoon"}</p><p class="gl-big">${daysTo(ex.start)}<small> days</small></p><a class="gl-link" href="#exams">All exams</a>`
      : `<p class="gl-k">Exams</p><p class="gl-t">All done</p>`;
    const sg = suggestion();
    document.getElementById("gl-w-next").innerHTML = sg
      ? `<p class="gl-k">Do this next</p><p class="gl-t">${esc(sg.title)}</p><p class="gl-s">${esc(sg.sub)}</p><button type="button" class="gl-go" data-g-start>${sg.view ? "Rate topics" : "Start a 25-minute session"}</button>`
      : `<p class="gl-k">Do this next</p><p class="gl-s">Rate some topics to get a daily suggestion.</p>`;
  }

  /* ---------- Page 2: Today ---------- */
  function drawP2() {
    const box = document.getElementById("gl-today");
    const now = new Date(), t = today();
    const sg = suggestion();
    const evs = typeof eventsOn === "function" ? eventsOn(t) : [];
    const st = cardsDue();
    const due = st ? Math.min(st.due + Math.min(st.fresh, NEW_PER_SESSION), st.total) : null;
    const done = minsToday();
    const week = thisWeek().map(iso);
    const doneWeek = store.sessions.filter(s => week.includes(s.date)).reduce((a, s) => a + s.minutes, 0);
    const daysLeft = 7 - (now.getDay() + 6) % 7;
    const target = Math.max(15, Math.ceil(Math.max(0, settings.goalMins - (doneWeek - done)) / daysLeft / 5) * 5);
    const pct = Math.min(100, Math.round(done / target * 100));
    document.getElementById("gl-today-sub").textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + (evs.length ? ` · ${evs.length} in the calendar` : "");
    box.innerHTML = `
      <div class="gl-hero glass">
        <div class="gl-row"><p class="gl-k">Orbit suggests</p>${sg && sg.n > 1 ? `<button type="button" class="gl-chip" data-g-other>Something else</button>` : ""}</div>
        ${sg ? `<h2 class="gl-h2">${esc(sg.title)}</h2><p class="gl-s">${esc(sg.sub)}</p><p class="gl-why">${esc(sg.why)}</p>
          ${sg.view ? "" : `<div class="gl-steps"><div><small>Step 1</small><b>Read the notes</b><span>about 5 min</span></div><div><small>Step 2</small><b>Test yourself</b><span>about 10 min</span></div><div><small>Step 3</small><b>Rate it again</b><span>1 min</span></div></div>`}
          <div class="gl-row gl-acts"><button type="button" class="gl-go" data-g-start>${sg.view ? "Rate topics" : "Start · 25 min"}</button>${sg.key ? `<button type="button" class="gl-ghost" data-g-notes>Just the notes</button>` : ""}</div>`
        : `<p class="gl-s">Nothing to suggest yet.</p>`}
      </div>
      <div class="gl-col">
        <div class="gl-card glass">
          <div class="gl-row"><p class="gl-k">In the calendar today</p><a class="gl-link" href="#calendar">Calendar</a></div>
          ${evs.length ? `<ul class="gl-tl">${evs.map(e => `<li><span>${esc(e.time || "All day")}</span><i></i><b>${esc(e.title)}</b></li>`).join("")}</ul>`
            : `<p class="gl-s">Nothing planned. <a class="gl-link" href="#plan">Plan your week</a></p>`}
        </div>
        <div class="gl-two">
          <button type="button" class="gl-card glass gl-stat" data-g-cards><p class="gl-k">Cards ready</p><p class="gl-big">${due === null ? "–" : due}</p><p class="gl-s">${due ? `about ${Math.max(1, Math.round(due * .4))} min` : "spaced review"}</p></button>
          <a class="gl-card glass gl-stat" href="#study-log"><p class="gl-k">Studied today</p><p class="gl-big">${fmtTime(done)}</p><span class="gl-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><p class="gl-s">${done >= target ? "Target done" : `target about ${fmtTime(target)}`}</p></a>
        </div>
      </div>`;
  }

  /* ---------- Page 3: Progress ---------- */
  function drawP3() {
    const box = document.getElementById("gl-prog");
    const avg = currentAverage(), tgt = avgTarget();
    const C = 2 * Math.PI * 66, frac = avg === null ? 0 : Math.min(1, avg / 9);
    const days = thisWeek(), mins = days.map(d => minutesOn(iso(d))), max = Math.max(60, ...mins);
    const weekTotal = mins.reduce((a, b) => a + b, 0), t = today();
    const rows = SUBJECTS.map(def => {
      const sub = def.subject || def.title, c = ragCounts(subsOf(def)), last = latestFor(sub), tg = targetFor(sub);
      const gap = last && tg !== null ? tg - last.grade : null;
      return `<a class="gl-sr" href="#${esc(def.view)}"><span class="gl-sn">${esc(def.title)}</span><span class="gl-bar" aria-hidden="true"><i style="width:${c.score}%"></i></span><span class="gl-sp">${c.score}%</span><b class="gl-sg">${last ? fmtG(last.grade) : "–"}</b><span class="gl-sgap${gap > 0 ? " up" : ""}">${gap === null ? (tg === null ? "no target" : "no grade") : gap > 0 ? `+${+gap.toFixed(1)} to target` : "on target"}</span></a>`;
    }).join("");
    box.innerHTML = `
      <div class="gl-col">
        <a class="gl-card glass gl-ring" href="#grades">
          <svg viewBox="0 0 160 160" role="img" aria-label="${avg === null ? "No grades yet" : `Average grade ${avg.toFixed(1)}`}"><circle cx="80" cy="80" r="66" class="gl-ring-bg"/>${avg === null ? "" : `<circle cx="80" cy="80" r="66" class="gl-ring-fg" stroke-dasharray="${(C * frac).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 80 80)"/>`}<text x="80" y="86" text-anchor="middle" class="gl-ring-n">${avg === null ? "–" : avg.toFixed(1)}</text><text x="80" y="108" text-anchor="middle" class="gl-ring-s">${tgt === null ? "average" : `target ${tgt.toFixed(1)}`}</text></svg>
          <p class="gl-t">Average grade</p><p class="gl-s">${avg === null ? "Add a result to see it" : "Latest result in each subject"}</p>
        </a>
        <a class="gl-card glass" href="#study-log"><p class="gl-k">This week</p>
          <div class="gl-week">${mins.map((m, i) => `<span title="${days[i].toLocaleDateString("en-GB", { weekday: "long" })}: ${fmtTime(m)}"><i class="${iso(days[i]) === t ? "now" : ""}" style="height:${Math.max(4, Math.round(m / max * 100))}%"></i><small>${"MTWTFSS"[i]}</small></span>`).join("")}</div>
          <p class="gl-s">${fmtTime(weekTotal)} studied · ${streak()} day streak</p></a>
      </div>
      <div class="gl-card glass gl-subs"><div class="gl-row"><p class="gl-k">Topic confidence and latest grade</p><a class="gl-link" href="#grades">Add a result</a></div>${rows}</div>`;
  }

  let drawT = 0;
  function drawHome() {
    if (here() !== "home") return;
    cancelAnimationFrame(drawT);
    drawT = requestAnimationFrame(() => {
      try { drawP1(); if (page === 1) drawP2(); if (page === 2) drawP3(); }
      catch (e) { console.warn("Glass home", e); }
    });
  }
  home.addEventListener("click", e => {
    if (e.target.closest("[data-g-start]")) startSuggested(suggestion());
    else if (e.target.closest("[data-g-notes]")) { const sg = suggestion(); if (sg && sg.key) goToSub(sg.key); }
    else if (e.target.closest("[data-g-other]")) { pickAt++; drawHome(); }
    else if (e.target.closest("[data-g-cards]")) { if (typeof startStudy === "function") startStudy("all:", "cards", "due"); }
  });
  document.addEventListener("orbit-planets", drawHome);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) drawHome(); });
  setInterval(() => { if (!document.hidden) drawHome(); }, 30000);

  /* ==========================================================
     SUBJECT PAGES: just the title, a Focus next strip of the weakest
     subtopics, and the topics as dropdowns
     ========================================================== */
  const SUB_RANK = { red: 3, amber: 2, "": 1, green: 0 };
  function subjectFocus(def) {
    const host = def && def.el && def.el.topics;
    if (!host || typeof ragCounts !== "function") return;
    let strip = host.querySelector(":scope > .gl-sfocus");
    if (!strip) { strip = document.createElement("div"); strip.className = "gl-sfocus"; host.prepend(strip); }
    const focus = def.subs.map((x, i) => ({ x, r: syl.ratings[x.key] || "", i }))
      .filter(f => f.r !== "green").sort((a, b) => SUB_RANK[b.r] - SUB_RANK[a.r] || a.i - b.i).slice(0, 6);
    strip.hidden = !focus.length;
    strip.innerHTML = focus.length ? `<span class="gl-sf-k">Focus next</span><div class="gl-sf-row">${focus.map(f => `<button type="button" data-open="${esc(f.x.key)}"><i class="gl-mix-${f.r === "red" ? "r" : f.r === "amber" ? "a" : "n"}"></i><b>${esc(f.x.name)}</b><span>${esc(f.x.topic.name)}</span></button>`).join("")}</div>` : "";
  }
  if (typeof renderSubject === "function" && typeof SUBJECTS !== "undefined") {
    const before = renderSubject;
    renderSubject = function (def) {
      const out = before.apply(this, arguments);
      if (def && !def.stale) { try { subjectFocus(def); } catch (e) { console.error(e); } }
      return out;
    };
    SUBJECTS.forEach(def => { if (!def.stale) try { subjectFocus(def); } catch (e) {} });
    addEventListener("hashchange", () => { const def = SUBJECTS.find(d => "#" + d.view === location.hash); if (def && !def.stale) subjectFocus(def); });
  }

  /* ==========================================================
     SUBJECT MODES: Learn, Practise and Review on a rail on the right (a
     three-way switch above the bottom bar on a phone). The tabs at the top
     show only the current mode's tools, so a subject's 8 to 13 tabs become
     a choice of three, then a few.
     ========================================================== */
  const MODE_OF = {
    topics: "learn", quotes: "learn", studies: "learn", eqsheet: "learn", maps: "learn",
    vocab: "learn", tenses: "learn", verbs: "learn", structures: "learn", connectives: "learn", phrases: "learn",
    practice: "practise", cards: "practise", blurt: "practise", diagrams: "practise", practicals: "practise", lab: "practise", speaking: "practise",
    mistakes: "review", essays: "review", mastery: "review"
  };
  const MODES = [["learn", "Learn"], ["practise", "Practise"], ["review", "Review"]];
  const modeOf = id => MODE_OF[id] || "practise";
  const lastIn = {}; // the tool last used in each mode, per subject
  const modes = document.createElement("nav");
  modes.className = "gl-modes"; modes.hidden = true; modes.setAttribute("aria-label", "Ways to revise");
  body.appendChild(modes);
  const curDef = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS.find(d => d.view === here()) : null);
  const segOf = def => def && def.el && def.el.root.querySelector(".s-main > .seg");
  function drawModes() {
    const def = curDef(), seg = segOf(def);
    if (!def || !seg) { modes.hidden = true; return; }
    const btns = [...seg.querySelectorAll("[data-seg]")];
    btns.forEach(b => { b.dataset.glMode = modeOf(b.dataset.seg); });
    const on = btns.find(b => b.getAttribute("aria-selected") === "true") || btns[0];
    const mode = modeOf(on.dataset.seg);
    (lastIn[def.view] = lastIn[def.view] || {})[mode] = on.dataset.seg;
    seg.dataset.glMode = mode;
    const has = new Set(btns.map(b => b.dataset.glMode));
    modes.innerHTML = MODES.filter(([m]) => has.has(m)).map(([m, label]) =>
      `<button type="button" data-gl-mode="${m}" aria-pressed="${m === mode}">${ic(ICON[m])}<span>${label}</span></button>`).join("");
    modes.hidden = false;
    requestAnimationFrame(() => { if (typeof positionSeg === "function") positionSeg(def); });
  }
  modes.addEventListener("click", e => {
    const b = e.target.closest("[data-gl-mode]"), def = curDef(), seg = segOf(def);
    if (!b || !seg) return;
    const m = b.dataset.glMode, remembered = (lastIn[def.view] || {})[m];
    const target = (remembered && seg.querySelector(`[data-seg="${remembered}"]`)) || seg.querySelector(`[data-seg][data-gl-mode="${m}"]`);
    if (target) target.click();
    drawModes();
    scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" });
  });
  document.addEventListener("click", e => { if (e.target.closest(".subject-view .seg [data-seg]")) requestAnimationFrame(drawModes); });
  addEventListener("hashchange", () => requestAnimationFrame(drawModes));
  if (typeof setSeg === "function") { const was = setSeg; setSeg = function () { const out = was.apply(this, arguments); requestAnimationFrame(drawModes); return out; }; }
  drawModes();

  /* ==========================================================
     SUBTOPIC SWITCHER: inside an open subtopic, one bar that stays at the
     top while you scroll: Notes, Flashcards, Quiz, Blurt, Teach back and
     Sheet, all for that subtopic. It drives the page's own tools.
     ========================================================== */
  const SHORT = { "Flashcards": "Flashcards", "Quiz": "Quiz", "Teach it back": "Teach back", "Revision sheet": "Sheet", "Blurt it": "Blurt", "Show notes": "Blurt" };
  function subSwitcher(def) {
    const box = def && def.el && def.el.detail && def.el.detail.querySelector(".sub-detail");
    if (!box) return;
    const tiles = [...box.querySelectorAll(".res-grid .res-tile")];
    if (!tiles.length) return;
    box.querySelector(":scope > .gl-sdsw")?.remove();
    const bar = document.createElement("div");
    bar.className = "gl-sdsw"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Revise this subtopic");
    const blurting = tiles.some(t => t.hasAttribute("data-blurtdetail") && t.getAttribute("aria-pressed") === "true");
    const attrs = t => [...t.attributes].filter(a => a.name.startsWith("data-") || a.name === "aria-pressed").map(a => `${a.name}="${esc(a.value)}"`).join(" ");
    bar.innerHTML = `<button type="button" class="gl-sd-notes" aria-pressed="${!blurting}">Notes</button>` + tiles.map(t => {
      const title = (t.querySelector("b") || {}).textContent || "";
      return `<button type="button" ${attrs(t)}>${esc(SHORT[title] || title)}</button>`;
    }).join("");
    const title = box.querySelector(":scope > .page-title");
    (title || box.firstChild).after(bar);
    bar.querySelector(".gl-sd-notes").addEventListener("click", () => {
      if (blurting) box.querySelector(".res-grid [data-blurtdetail]")?.click();
      const notes = def.el.detail.querySelector(".notes");
      if (notes) scrollTo({ top: Math.max(0, notes.getBoundingClientRect().top + scrollY - 140), behavior: reduce() ? "auto" : "smooth" });
    });
  }
  if (typeof renderSubjectDetail === "function" && typeof SUBJECTS !== "undefined") {
    const was = renderSubjectDetail;
    renderSubjectDetail = function (def) { const out = was.apply(this, arguments); try { subSwitcher(def); } catch (e) { console.error(e); } return out; };
  }

  /* ---------- A light that follows the pointer across glass ---------- */
  let lit = null, litRaf = 0, px = 0, py = 0;
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduce()) return;
    px = e.clientX; py = e.clientY;
    const card = e.target.closest && e.target.closest(".glass, .gl-card, .gl-rail, .gl-dock, .gl-pop");
    if (lit && lit !== card) lit.classList.remove("gl-lit");
    lit = card;
    if (!card || litRaf) return;
    litRaf = requestAnimationFrame(() => {
      litRaf = 0;
      if (!lit) return;
      const r = lit.getBoundingClientRect();
      lit.style.setProperty("--mx", (px - r.left) + "px");
      lit.style.setProperty("--my", (py - r.top) + "px");
      lit.classList.add("gl-lit");
    });
  }, { passive: true });

  addEventListener("hashchange", () => requestAnimationFrame(sync));
  sync();
  markDots();
  setTimeout(() => goPage(page, false), 0);
})();
