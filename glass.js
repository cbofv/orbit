/* Orbit: the Glass look (Settings → Appearance → Glass, the default).
   Original is the look Orbit had before, kept exactly as it was: this file
   does nothing unless <html data-ui="glass">, and changing the setting reloads
   the page so each look starts clean.

   Glass moves the menus to the edges and keeps the middle for the work:
     left side     a rail with five places: Home, Plan, Subjects, Exams, Progress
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
  if (typeof TABS === "undefined" || !document.getElementById("view-home")) return;

  const esc = OrbitUtil.esc;
  const reduce = () => root.classList.contains("reduce-motion");
  const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    plan: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    subjects: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    exams: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    progress: '<path d="M5 20V11M12 20V4M19 20v-7"/>',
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
    review: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4h4"/><path d="M12 8v4l2.5 2"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',
    tests: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="m8.5 9 1.5 1.5L13 7.5M8.5 15l1.5 1.5 3-3M15 9.5h.01M15 15.5h.01"/>',
    quests: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    notes: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 15h7"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.5M12 16.8h.01"/>',
    teach: '<path d="M4.5 5h15v10.5H10L5.5 19.5v-4h-1z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h4.5"/>',
    blurt: '<path d="M4 20l4.5-1L19 8.5 15.5 5 5 15.5z"/><path d="m13.5 7 3.5 3.5"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    more: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
    down: '<path d="m6 9 6 6 6-6"/>'
  };
  const subjectViews = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS.map(d => d.view) : []);

  /* ---------- Places ---------- */
  const PLACES = [
    { id: "home", label: "Home", href: "#home", views: ["home"] },
    { id: "plan", label: "Method", href: "#plan", views: ["plan", "sessions", "calendar", "study-log", "exams"],
      tabs: [["plan", "Timetable"], ["sessions", "Session"], ["calendar", "Calendar"], ["exams", "Exam dates"], ["study-log", "Study log"]] },
    { id: "subjects", label: "Subjects", panel: true, views: () => subjectViews().concat(["guide", "games", "practicals"]) },
    { id: "exams", label: "Practice", href: "#practice", views: ["practice", "vault", "past-papers"],
      tabs: [["practice", "Practice"], ["vault", "Past papers", ["vault", "past-papers"]]] },
    { id: "progress", label: "Progress", href: "#readiness", views: ["readiness", "grades", "quests"],
      tabs: [["readiness", "Readiness"], ["grades", "Grades"], ["quests", "Quests"]] },
    { id: "tutor", label: "Tutor", icon: "tutor", href: "#tutor", views: ["tutor"], note: "Ask Mr Orbit" },

  ];
  /* Shortcuts you can add to the sidebar in Settings: one page each */
  const EXTRAS = [
    { id: "guide", label: "Guide", href: "#guide", views: ["guide"], icon: "guide", note: "Revision advice and Mr Orbit prompts" },
    { id: "games", label: "Games", href: "#games", views: ["games"], icon: "games", note: "Revision games" },
    { id: "calendar", label: "Calendar", href: "#calendar", views: ["calendar"], icon: "calendar", note: "Straight to the calendar" },
    { id: "studylog", label: "Study log", href: "#study-log", views: ["study-log"], icon: "log", note: "Log and see your sessions" },
    { id: "vault", label: "Past papers", href: "#vault", views: ["vault", "past-papers"], icon: "papers", note: "The Vault" },
    { id: "quests", label: "Quests", href: "#quests", views: ["quests"], icon: "quests", note: "Goals and rewards" },
    { id: "due", label: "Flashcards due", action: "cards", views: [], icon: "cards", note: "Review the cards due today" }
  ];
  const NOTE = { home: "Today and your solar system", plan: "Guided revision, timetable and study log", subjects: "Every subject, the Guide and Games", exams: "Questions, mistakes and past papers", progress: "Readiness, grades and quests" };
  const ALL = PLACES.concat(EXTRAS);
  const PHONE_FIT = 6; // a phone's bottom bar fits six; past that, the first five and a More button
  const RAIL_KEY = "orbit-glass-rail";
  const RAIL_DEFAULT = () => ({ order: ["home","subjects","exams","plan","progress",...ALL.slice(5).map(p => p.id)], on: ["home","subjects","exams","plan","progress"], names: "off" });
  function readRail() {
    const d = RAIL_DEFAULT();
    let c;
    try { c = JSON.parse(localStorage.getItem(RAIL_KEY) || "null"); } catch (e) { c = null; }
    if (!c || !Array.isArray(c.order) || !Array.isArray(c.on)) return d;
    if (!c.order.includes("tutor")) {
      if (!c.order.includes("studio")) c.on.push("studio");
      const expand = id => id === "studio" ? ["tutor", "sessions"] : [id];
      c.order = c.order.flatMap(expand);
      c.on = c.on.flatMap(expand);
    }
    if (c.on.includes("sessions") && !c.on.includes("plan")) c.on.push("plan");
    const known = new Set(d.order);
    const order = c.order.filter(id => known.has(id));
    d.order.forEach(id => { if (!order.includes(id)) order.push(id); });
    return { order, on: c.on.filter(id => known.has(id)), names: c.names === "on" ? "on" : "off" };
  }
  let railCfg = readRail();
  const saveRail = () => { try { localStorage.setItem(RAIL_KEY, JSON.stringify(railCfg)); } catch (e) {} };
  const viewsOf = p => (typeof p.views === "function" ? p.views() : p.views);
  const here = () => body.dataset.view || "home";
  const placeOf = v => PLACES.find(p => viewsOf(p).includes(v));
  // The sidebar item to light up: a shortcut for this exact page first, then the place it belongs to
  const railItemOf = v => {
    const on = railCfg.on;
    return EXTRAS.find(p => on.includes(p.id) && viewsOf(p).includes(v)) || PLACES.find(p => on.includes(p.id) && viewsOf(p).includes(v));
  };

  /* ---------- Theme background ---------- */
  const bg = document.createElement("div");
  bg.className = "gl-bg"; bg.setAttribute("aria-hidden", "true");
  body.prepend(bg);

  /* ---------- Top left: the Orbit mark ---------- */
  const topbar = document.querySelector(".topbar");
  if (topbar) topbar.insertAdjacentHTML("afterbegin", '<a class="gl-brand" href="#home" aria-label="Orbit, home"><i class="gl-mark" aria-hidden="true"></i>Orbit</a>');

  /* ---------- Left rail ---------- */
  const placeIcon = p => p.id === "tutor"
    ? '<img src="icon-192.png?v=o6" alt="" width="26" height="26" class="studio-icon"><svg class="tutor-bubble" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h6"/></svg>'
    : ic(ICON[p.icon || p.id]);
  const rail = document.createElement("nav");
  rail.className = "gl-rail"; rail.setAttribute("aria-label", "Main");
  rail.innerHTML = ALL.map(p => p.action
    ? `<button type="button" class="gl-ri" data-place="${p.id}" data-g-act="${p.action}" aria-label="${p.label}">${ic(ICON[p.icon])}<span class="gl-tip">${p.label}</span><span class="gl-rl">${p.label}</span></button>`
    : p.panel
    ? `<button type="button" class="gl-ri" data-place="${p.id}" aria-haspopup="true" aria-expanded="false" aria-controls="gl-subjects">${placeIcon(p)}<span class="gl-tip">${p.label}</span><span class="gl-rl">${p.label}</span></button>`
    : `<a class="gl-ri" href="${p.href}" data-place="${p.id}">${placeIcon(p)}<span class="gl-tip">${p.label}</span><span class="gl-rl">${p.label}</span></a>`).join("") +
    `<button type="button" class="gl-ri gl-more" hidden aria-haspopup="true" aria-expanded="false" aria-controls="gl-morepop" aria-label="More">${ic(ICON.more)}<span class="gl-tip">More</span><span class="gl-rl">More</span></button>` +
    `<i class="gl-rsep" aria-hidden="true"></i><button type="button" class="gl-ri" data-g-install hidden aria-label="Install Orbit as an app">${ic(ICON.install)}<span class="gl-tip">Install app</span><span class="gl-rl">Install</span></button><button type="button" class="gl-ri" data-g-settings aria-label="Settings">${ic(ICON.settings)}<span class="gl-tip">Settings</span><span class="gl-rl">Settings</span></button>`;
  // Your choice of items, in your order (Settings → Sidebar)
  function drawRail() {
    const more = rail.querySelector(".gl-more");
    const onList = railCfg.order.filter(id => railCfg.on.includes(id));
    const spill = onList.length > PHONE_FIT;
    railCfg.order.forEach(id => {
      const el = rail.querySelector(`:scope > [data-place="${id}"]`);
      if (!el) return;
      rail.insertBefore(el, more);
      el.hidden = !railCfg.on.includes(id);
      el.classList.toggle("gl-over", spill && onList.indexOf(id) >= PHONE_FIT - 1);
    });
    more.hidden = !spill;
    rail.style.setProperty("--rail-n", onList.length + 2);
    root.classList.toggle("gl-rail-names", railCfg.names === "on");
    if (!morePop.hidden) setMore(false);
  }
  // On a phone, what doesn't fit in the bottom bar opens from More
  const morePop = document.createElement("div");
  morePop.className = "gl-morepop"; morePop.id = "gl-morepop"; morePop.hidden = true;
  morePop.setAttribute("role", "dialog"); morePop.setAttribute("aria-label", "More");
  body.appendChild(morePop);
  function setMore(open) {
    const more = rail.querySelector(".gl-more");
    if (open) morePop.innerHTML = [...rail.querySelectorAll(":scope > .gl-over:not([hidden])")].map(el => {
      const p = ALL.find(x => x.id === el.dataset.place);
      const cur = el.getAttribute("aria-current") || el.classList.contains("on");
      return `<button type="button" data-more="${p.id}"${cur ? ' aria-current="true"' : ""}>${placeIcon(p)}<span>${esc(p.label)}</span></button>`;
    }).join("");
    morePop.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
  }
  rail.querySelector(".gl-more").addEventListener("click", () => setMore(morePop.hidden));
  morePop.addEventListener("click", e => {
    const b = e.target.closest("[data-more]");
    if (!b) return;
    setMore(false);
    rail.querySelector(`:scope > [data-place="${b.dataset.more}"]`)?.click();
  });
  document.addEventListener("pointerdown", e => { if (!morePop.hidden && !morePop.contains(e.target) && !rail.querySelector(".gl-more").contains(e.target)) setMore(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !morePop.hidden) setMore(false); });
  drawRail();
  rail.addEventListener("click", e => {
    const b = e.target.closest("[data-g-act]");
    if (!b) return;
    if (b.dataset.gAct === "cards") { if (typeof startStudy === "function") startStudy("all:", "cards", "due"); }
  });
  // The rail and, above it, a round search button share one column on the left
  const side = document.createElement("div");
  side.className = "gl-side";
  side.innerHTML = `<button type="button" class="gl-search" aria-label="Search (⌘K)">${ic(ICON.search)}<span class="gl-tip">Search (⌘K)</span></button>`;
  side.appendChild(rail);
  const collapse=document.createElement("button");
  collapse.className="desk-collapse chip";
  function toggleRail(hidden) {
    root.classList.toggle("desk-fold",hidden);
    collapse.textContent=hidden?"›":"‹";
    collapse.setAttribute("aria-label",hidden?"Show sidebar":"Hide sidebar");
    collapse.setAttribute("aria-expanded",String(!hidden));
  }
  try {toggleRail(localStorage.getItem("orbit-fold")==="yes");} catch {toggleRail(false);}
  collapse.onclick=()=>{
    toggleRail(!root.classList.contains("desk-fold"));
    try {localStorage.setItem("orbit-fold",root.classList.contains("desk-fold")?"yes":"no");} catch {}
  };
  side.appendChild(collapse);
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
      return `<a href="#${esc(d.view)}"${d.view === v ? ' aria-current="page"' : ""}><b>${orbitSubjectIcon(d.view)}${esc(d.title)}</b><span class="gl-bar" aria-hidden="true"><i style="width:${c.score}%"></i></span><span class="gl-pct">${c.score}%</span></a>`;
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
    const v = here(), place = placeOf(v), item = railItemOf(v);
    root.dataset.gview = v;
    rail.querySelectorAll("[data-place]").forEach(a => {
      const on = item && a.dataset.place === item.id;
      if (a.tagName === "A") on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
      else a.classList.toggle("on", !!on);
    });
    // On a phone, More lights up when the page you're on is inside it
    rail.querySelector(".gl-more").classList.toggle("on", !!rail.querySelector(":scope > .gl-over:is([aria-current], .on):not([hidden])"));
    if (!morePop.hidden) setMore(false);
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
    <section class="gl-page gl-p2" aria-label="Today"><div id="horizon"></div><details class="extra-day"><summary>More revision tools</summary><p id="gl-today-sub"></p><div class="gl-today" id="gl-focus"></div></details></section>
    <section class="gl-page" aria-label="Overview"><div class="gl-head"><h1 class="gl-h1">Overview</h1></div><div id="gl-today"></div></section>
    <section class="gl-page gl-p3" aria-label="Progress"><div class="gl-head"><p class="gl-eyebrow">Across all your subjects</p><h1 class="gl-h1">Progress</h1></div><div class="gl-prog" id="gl-prog"></div></section>
    <section class="gl-page" aria-label="Subjects"><div class="gl-head"><h1 class="gl-h1">Subjects</h1></div><div id="gl-grades"></div></section>`;
  home.prepend(pager);
  const p1 = pager.querySelector(".gl-p1");
  [home.querySelector(".hero"), document.getElementById("today")].forEach(n => n && p1.appendChild(n));
  p1.insertAdjacentHTML("beforeend", `<div class="gl-w gl-w-exam glass" id="gl-w-exam"></div><div class="gl-w gl-w-next glass" id="gl-w-next"></div>`);
  const PAGES = ["Orbit", "Today", "Overview", "Progress", "Subjects"];
  const dots = dock.querySelector(".gl-dots");
  dots.innerHTML = PAGES.map((n, i) => `<button type="button" role="tab" aria-label="${n}" title="${n}" data-page="${i}"><i></i></button>`).join("");
  let page = 1;
  try { page = Math.min(PAGES.length-1, Math.max(0, +(sessionStorage.getItem("orbit-g-page") ?? 1))); } catch (e) {}
  rail.querySelector('[data-place="home"]').addEventListener("click",()=>goPage(1,false));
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
  let lastWheel=0;
  pager.addEventListener("wheel",e=>{
    if(e.ctrlKey || Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
    const view=e.target.closest(".gl-page");
    if(view && view.scrollHeight>view.clientHeight+1)return;
    e.preventDefault();
    const now=Date.now();
    if(now-lastWheel>350)goPage(page+Math.sign(e.deltaY));
    lastWheel=now;
  },{passive:false});
  let scrollT = 0;
  pager.addEventListener("scroll", () => {
    clearTimeout(scrollT);
    scrollT = setTimeout(() => {
      if (!pager.clientWidth || here() !== "home") return;
      const i = Math.round(pager.scrollLeft / pager.clientWidth);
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
  let duration = 25;
  const widgets = new Set();
  try { for (const name of JSON.parse(localStorage.getItem("orbit-hidden-widgets") || "[]")) widgets.add(name); } catch {}
  function suggestion() {
    const picks = reviseNext(6, duration);
    if (picks.length) {
      const { s, def, misses, due, gap, seen, days, quiz, review } = picks[pickAt % picks.length];
      const why = [];
      if (review) why.push("Mistake review due");
      if (syl.ratings[s.key]) why.push("Rated " + RAG_LABEL[syl.ratings[s.key]].toLowerCase());
      if (quiz != null) why.push(quiz + "% in recent practice");
      if (misses) why.push(misses + (misses === 1 ? " missed answer" : " missed answers"));
      if (due) why.push(due + (due === 1 ? " card due" : " cards due"));
      if (gap) why.push(gap + (gap === 1 ? " grade below target" : " grades below target"));
      if (days <= 7) why.push("exam season priority");
      if (days != null) why.push(days === 0 ? "exam today" : "exam in " + days + (days === 1 ? " day" : " days"));
      why.push(seen ? "last revised " + relDay(seen).toLowerCase() : "no session logged yet");
      return { key: s.key, review, subject: def.subject || def.title, title: s.name, sub: def.title + " · " + s.topic.name, why: why.join(" · "), n: picks.length };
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
    orbitSessions.open({key:sg.key,min:duration});
  }
  let cardStats = null, cardAt = 0;
  // The cards are built after the first screen shows (app.js, cardsSoon): fill the count in then
  document.addEventListener("orbit:cards", () => { cardStats = null; if (here() === "home") drawHome(); });
  function cardsDue() {
    if (typeof STUDY_READY === "undefined" || !STUDY_READY) return null;
    if (!cardStats || Date.now() - cardAt > 30000) { try { const cc = cardsSoon(); if (!cc) return null; cardStats = srsStats(cc); cardAt = Date.now(); } catch (e) { return null; } }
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
      ? `<p class="gl-k">Do this next</p><p class="gl-t">${esc(sg.title)}</p><p class="gl-s">${esc(sg.sub)}</p><button type="button" class="gl-go" data-g-start>${sg.view ? "Rate topics" : `Start a ${duration}-minute session`}</button>`
      : `<p class="gl-k">Do this next</p><p class="gl-s">Rate some topics to get a daily suggestion.</p>`;
  }

  /* ---------- Page 2: Today ---------- */
  let firstName = "";
  window.orbitStore?.use("user").then(user=>user.name()).then(name=>{
    firstName = name.trim().split(/\s+/)[0];
    drawHome();
  }).catch(()=>{});

  function renderDay(now, date, sg) {
    const slots = window.orbitUpcoming?.().filter(x=>x.id.startsWith(date+"|")) || [];
    const minutes = slots.reduce((sum,x)=>sum+x.min,0);
    const picks = reviseNext(4,duration);
    const rows = slots.length ? slots : picks.slice(0,3).map(({s,def})=>({
      title:def.title, topic:s.name, key:s.key, min:duration
    }));
    const totals = new Map();
    store.sessions.forEach(s=>totals.set(s.date,(totals.get(s.date)||0)+s.minutes));
    const week = thisWeek().map(iso);
    const heat = week.map((day,i)=>{
      const cells = Array.from({length:23},(_,j)=>{
        const d=addDays(day,7*(j-22)), n=totals.get(d)||0;
        return `<i title="${d} · ${n} min" style="--lit:${Math.min(100,n+30)}%" class="${n?'lit':d===date?'now':''}"></i>`;
      }).join("");
      return `<span>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span>${cells}`;
    }).join("");
    let recent=[];
    try { recent=JSON.parse(localStorage.getItem("orbit-reading")||"[]").map(subByKey).filter(Boolean); } catch {}
    if(!recent.length && lastOpened()) recent=[subByKey(lastOpened().key)];
    const materials=recent.length?recent:picks.map(x=>x.s);
    const greeting=now.getHours()<12?"Good morning":now.getHours()<18?"Good afternoon":"Good evening";
    document.getElementById("horizon").innerHTML=`
      <header><span class="eyebrow">${now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})}</span><h1 class="gl-head">${greeting}${firstName?", "+esc(firstName):""}</h1>
      ${slots.length?slots.length+" session"+(slots.length===1?"":"s")+" left　·　"+minutes+" min":minsToday()+" min studied today"}</header>
      <div class="daily">
        <section><h2>Today’s plan <a href="#plan">Method →</a></h2>
        ${!slots.length?"<p>Suggested sessions</p>":""}
        ${rows.map((x,i)=>`<article>
          <time>${x.id?String(Math.floor(x.at/60)).padStart(2,"0")+":"+String(x.at%60).padStart(2,"0"):String(i+1).padStart(2,"0")}</time>
          <div><button ${x.id?'data-slot-id="'+esc(x.id)+'"':'data-study="'+esc(x.key)+'"'}>${esc(x.topic)} ${!i?'<em>Start →</em>':'<em>›</em>'}</button>
          <small>${esc(x.title)}　·　${x.min} min</small>
          ${!i&&x.key?'<details><summary>Session steps</summary>'+orbitSessions.split(x.key,x.min).map(([label,m])=>`<div class="stage">${label}<small>${m} min</small></div>`).join("")+"</details>":""}</div></article>`).join("")}
        ${!rows.length&&sg?'<button data-g-start>'+esc(sg.title)+'</button>':""}
        <a class="build" href="#sessions">＋ Build a session</a></section>
        <section><h2>Study activity <a href="#study-log">View log →</a></h2><a class="activity" href="#study-log" aria-label="Study log, last 23 weeks">${heat}</a>
        </section><section><h2>${recent.length?"Recent materials":"Suggested materials"}</h2>
        ${materials.map(s=>`<button class="material" data-note-key="${esc(s.key)}">${orbitSubjectIcon(s.topic.def.view)}${esc(s.name)}<small>${esc(s.topic.def.title)}</small></button>`).join("")}
        </section>
      </div>`;
  }
  home.addEventListener("click",e=>{
    const key=e.target.closest("[data-study]")?.dataset.study;
    if(key) orbitSessions.open({key,min:duration});
  });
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
    const target = dailyTarget(doneWeek,done);
    const pct = Math.min(100, Math.round(done / target * 100));
    document.getElementById("gl-today-sub").textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) + (evs.length ? ` · ${evs.length} in the calendar` : "");
    const exam = nextExam(), subject = exam && SUBJECTS.find(d => d.subject === exam.subject);
    const confidence = subject && ragCounts(subsOf(subject));
    box.innerHTML = `
      <div class="gl-hero glass" style="--tone:#727782">
        <div class="gl-row"><p class="gl-k">Suggested revision</p>${sg && sg.n > 1 ? `<button type="button" class="gl-chip" data-g-other>Something else</button>` : ""}</div>
        ${sg ? `<h2 class="gl-h2">${esc(sg.title)}</h2><p class="gl-s">${esc(sg.sub)}</p><p class="gl-why">${esc(sg.why)}</p>
          ${sg.view ? "" : `<details class="session-steps" ${document.querySelector("#gl-focus .session-steps")?.open ? "open" : ""}><summary>Session breakdown</summary><div class="gl-steps">${orbitSessions.split(sg.key,duration).map(([name,n])=>`<div><small>${n} min</small><b>${name}</b></div>`).join("")}</div></details>`}
          <div class="gl-row gl-acts"><button type="button" class="gl-chip" data-duration ${sg.view ? "hidden" : ""}>${duration === 25 ? "I have 10 minutes" : "Use 25 minutes"}</button><button type="button" class="gl-go" data-g-start>${sg.view ? "Rate topics" : "Start · " + duration + " min"}</button>${sg.review ? '<a class="gl-link" href="#practice">Review mistakes</a>' : ""}${sg.key ? `<button type="button" class="gl-ghost" data-g-notes>Just the notes</button>` : ""}</div>`
        : `<p class="gl-s">Nothing to suggest yet.</p>`}
      </div>
      <div class="gl-col">
        <div class="gl-row gl-edit">${["Week","Exam","Calendar","Stats"].map(name => `<button class="gl-chip" data-widget="${name}" aria-pressed="${!widgets.has(name)}">${name}</button>`).join("")}</div>
        ${widgets.has("Week") ? "" : `<a data-card="Week" class="gl-card glass" href="#study-log"><p class="gl-k">This week · ${fmtTime(doneWeek)}</p><div class="day-map">${week.map((date,i) => {
          const m = minutesOn(date);
          return `<span style="--heat:${Math.min(1,m/60)}" title="${date}"><b>${"MTWTFSS"[i]}</b>${m}m</span>`;
        }).join("")}</div></a>`}
        ${!widgets.has("Exam") && exam ? `<a data-card="Exam" class="gl-card glass" href="#exams"><p class="gl-k">Next exam · ${daysTo(exam.start)} days</p><p class="gl-t">${esc(exam.subject)} ${esc(exam.paper)}</p><p class="gl-s">${confidence?.rated ? confidence.score + "% subject confidence" : "No confidence ratings yet"}</p></a>` : ""}
        <div data-card="Calendar" class="gl-card glass" ${widgets.has("Calendar") ? "hidden" : ""}>
          <div class="gl-row"><p class="gl-k">In the calendar today</p><a class="gl-link" href="#calendar">Calendar ${evs.length>1?"("+evs.length+")":""}</a></div>
          ${evs.length ? `<ul class="gl-tl">${evs.slice(0,1).map(e => `<li><span>${esc(e.time || "All day")}</span><i></i><b>${esc(e.title)}</b></li>`).join("")}</ul>`
            : `<p class="gl-s">Nothing planned. <a class="gl-link" href="#plan">Plan your week</a></p>`}
        </div>
        <div data-card="Stats" class="gl-two" ${widgets.has("Stats") ? "hidden" : ""}>
          <button type="button" class="gl-card glass gl-stat" data-g-cards><p class="gl-k">Cards ready</p><p class="gl-big">${due === null ? "–" : due}</p><p class="gl-s">${due ? `about ${Math.max(1, Math.round(due * .4))} min` : "spaced review"}</p></button>
          <a class="gl-card glass gl-stat" href="#study-log"><p class="gl-k">Studied today</p><p class="gl-big">${fmtTime(done)}</p><span class="gl-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><p class="gl-s">${done >= target ? "Target done" : `target about ${fmtTime(target)}`}</p></a>
        </div>
      </div>`;
    document.getElementById("gl-focus").replaceChildren(box.querySelector(".gl-hero"));
    const dashboard=document.getElementById("gl-focus");
    dashboard.insertAdjacentHTML("beforeend",orbitDesk.overview());
    orbitDesk.arrange(dashboard);
    renderDay(now,t,sg);
    arrangeWidgets(box);
  }

  let editingWidgets=false;
  function arrangeWidgets(box){
    let layout={order:["Week","Exam","Calendar","Stats"],small:[]};
    try{Object.assign(layout,JSON.parse(localStorage.getItem("orbit-layout")||"{}"));}catch{}
    const col=box.querySelector(".gl-col");
    const edit=document.createElement("button");
    edit.className="gl-chip widget-edit";
    col.prepend(edit);
    function setEditing(value){
      editingWidgets=value;
      col.classList.toggle("editing-widgets",value);
      edit.setAttribute("aria-pressed",String(value));
      edit.textContent=value?"Done":"Edit widgets";
      col.querySelectorAll(".widget-tools").forEach(el=>el.parentElement.draggable=value);
    }
    edit.onclick=()=>setEditing(!editingWidgets);
    setEditing(editingWidgets);
    const save=()=>{localStorage.setItem("orbit-layout",JSON.stringify(layout));drawP2();};
    const cards=layout.order.map(k=>col.querySelector('[data-card="'+k+'"]')).filter(el=>el && !el.hidden);
    let dragging;
    cards.forEach((card,i)=>{
      const id=card.dataset.card, compact=layout.small.includes(id);
      const wrap=document.createElement("div");
      wrap.draggable=editingWidgets;
      card.draggable=false;
      card.classList.toggle("widget-small",compact);
      wrap.append(card);
      col.append(wrap);
      wrap.insertAdjacentHTML("beforeend",`<div class="widget-tools"><button aria-label="Move ${id} up" ${i?"":"disabled"}>↑</button><button aria-label="Move ${id} down" ${i===cards.length-1?"disabled":""}>↓</button><button>${compact?"Expand":"Compact"}</button></div>`);
      function move(from,to){
        if(!from || !to || from===to) return;
        const j=layout.order.indexOf(to);
        layout.order.splice(layout.order.indexOf(from),1);
        layout.order.splice(j,0,from);
        save();
      }
      const [up,down,size]=wrap.querySelectorAll(".widget-tools button");
      up.onclick=()=>move(id,cards[i-1]?.dataset.card);
      down.onclick=()=>move(id,cards[i+1]?.dataset.card);
      size.onclick=()=>{layout.small=compact?layout.small.filter(x=>x!==id):[...layout.small,id];save();};
      wrap.ondragstart=e=>{dragging=id;e.dataTransfer.setData("text/plain",id);};
      wrap.ondragend=()=>{dragging=null;};
      wrap.ondragover=e=>{if(dragging)e.preventDefault();};
      wrap.ondrop=e=>{e.preventDefault();move(dragging,id);};
    });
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
    document.getElementById("gl-grades").replaceChildren(box.querySelector(".gl-subs"));
  }

  let drawT = 0;
  function drawHome() {
    if (here() !== "home") return;
    cancelAnimationFrame(drawT);
    drawT = requestAnimationFrame(() => {
      try { drawP1(); if (page === 1 || page === 2) drawP2(); if (page >= 3) drawP3(); }
      catch (e) { console.warn("Glass home", e); }
    });
  }
  home.addEventListener("click", e => {
    const toggle = e.target.closest("[data-widget]");
    if (toggle) {
      const name = toggle.dataset.widget;
      if (widgets.has(name)) widgets.delete(name); else widgets.add(name);
      try { localStorage.setItem("orbit-hidden-widgets", JSON.stringify([...widgets])); } catch {}
      drawP2();
      home.querySelector('[data-widget="' + name + '"]').focus({preventScroll:true});
    } else if (e.target.closest("[data-duration]")) {
      duration = duration === 25 ? 10 : 25;
      pickAt = 0;
      drawP2();
      home.querySelector("[data-duration]")?.focus({preventScroll:true});
    } else if (e.target.closest("[data-g-start]")) startSuggested(suggestion());
    else if (e.target.closest("[data-g-notes]")) { const sg = suggestion(); if (sg && sg.key) goToSub(sg.key); }
    else if (e.target.closest("[data-g-other]")) { pickAt++; drawHome(); }
    else if (e.target.closest("[data-g-cards]")) { if (typeof startStudy === "function") startStudy("all:", "cards", "due"); }
  });
  document.addEventListener("orbit-planets", drawHome);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) drawHome(); });
  setInterval(() => { if (!document.hidden && !pager.querySelector(".desk-edit[open]")) drawHome(); }, 30000);

  /* ==========================================================
     SUBJECT PAGES: overview, practice results and suggested topics
     ========================================================== */
  const SUB_RANK = { red: 3, amber: 2, "": 1, green: 0 };
  function subjectFocus(def) {
    const host = def && def.el && def.el.topics;
    if (!host || typeof ragCounts !== "function") return;
    let strip = host.querySelector(":scope > .gl-sfocus");
    if (!strip) { strip = document.createElement("div"); strip.className = "gl-sfocus"; host.prepend(strip); }
    const focus = def.subs.map((x, i) => ({ x, r: syl.ratings[x.key] || "", i }))
      .filter(f => f.r !== "green").sort((a, b) => SUB_RANK[b.r] - SUB_RANK[a.r] || a.i - b.i).slice(0, 6);
    let overview=host.querySelector(":scope > .desk-subject");
    if(!overview){
      overview=document.createElement("div");
      overview.className="desk-subject";
      strip.before(overview);
    }
    overview.innerHTML=orbitDesk.subject(def);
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
     SUBJECT TOOLS: a rail on the right, the twin of the one on the left,
     shown only on a subject's page. It holds the subject's tabs (Topics,
     Practice questions, Flashcards…) in place of the old row at the top,
     and, while a subtopic is open, that subtopic's tools instead: Notes,
     Flashcards, Quiz, Teach back, Sheet, Blurt. On a phone it is one round
     button that opens the list.
     ========================================================== */
  const T = {
    maps: '<circle cx="12" cy="12" r="2.6"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m6.6 7.3 3.3 3M17.4 7.3l-3.3 3M6.6 16.7l3.3-3M17.4 16.7l-3.3-3"/>',
    mistakes: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    mastery: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7"/>',
    essays: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 10h7M9 13.5h7M9 17h4"/>',
    quotes: '<path d="M10 7H6.5A1.5 1.5 0 0 0 5 8.5V12h5V7zM10 12c0 3-1.5 5-4 5.5M19 7h-3.5A1.5 1.5 0 0 0 14 8.5V12h5V7zM19 12c0 3-1.5 5-4 5.5"/>',
    studies: '<rect x="4" y="3" width="13" height="17" rx="2"/><circle cx="15.5" cy="15.5" r="3.5"/><path d="m18 18 3 3M7.5 8h6M7.5 11.5h3"/>',
    eqsheet: '<path d="M17 5H7l5 7-5 7h10"/>',
    vocab: '<path d="m3.5 18 4.5-12 4.5 12M5.2 13.5h5.6"/><path d="M15 12.5a2.5 2.5 0 0 1 5 0V18M20 15.5h-2.7a2.3 2.3 0 0 0 0 4.5c1.4 0 2.7-1 2.7-2.6"/>',
    tenses: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    verbs: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
    structures: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="7" rx="1.5"/>',
    connectives: '<path d="M9.5 14.5 14.5 9.5M10.5 6.5l1.8-1.8a4 4 0 0 1 5.7 5.7l-1.8 1.8M13.5 17.5l-1.8 1.8a4 4 0 0 1-5.7-5.7l1.8-1.8"/>',
    phrases: '<path d="M4.5 5h15v10.5H10L5.5 19.5v-4h-1z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
    diagrams: '<path d="M3.5 12.5V4.5h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.5"/>',
    practicals: '<path d="M9.5 3h5M10.5 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L13.5 9V3"/><path d="M7.5 15h9"/>',
    lab: '<path d="M8 3h8M9 3v5.5L4.5 18A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.8-3L15 8.5V3"/><circle cx="10" cy="16" r="1"/><circle cx="14" cy="14" r=".8"/>',
    speaking: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'
  };
  /* Names and icons for a subtopic's tools, shown on the right-hand rail */
  const SHORT = { "Flashcards": "Flashcards", "Quiz": "Quiz", "Teach it back": "Teach back", "Revision sheet": "Sheet", "Blurt it": "Blurt", "Show notes": "Blurt" };
  const PHONE_SHORT = { "Flashcards": "Cards", "Teach it back": "Teach" };
  const SD_ICON = { "Flashcards": ICON.cards, "Quiz": ICON.quiz, "Teach it back": ICON.teach, "Revision sheet": ICON.sheet, "Blurt it": ICON.blurt, "Show notes": ICON.blurt };
  const toolIcon = id => T[id] || ({ topics: ICON.learn, practice: ICON.practise, cards: ICON.cards, blurt: ICON.blurt })[id] || ICON.notes;
  const tools = document.createElement("nav");
  tools.className = "gl-tools"; tools.hidden = true; tools.setAttribute("aria-label", "Subject tools");
  tools.innerHTML = '<div class="gl-trail"></div>';
  const trail = tools.firstChild;
  // Phone: one round button showing the current tool, which opens the list
  const tfab = document.createElement("button");
  tfab.type = "button"; tfab.className = "gl-tfab"; tfab.hidden = true;
  tfab.setAttribute("aria-haspopup", "true"); tfab.setAttribute("aria-expanded", "false");
  body.append(tools, tfab);
  const curDef = () => (typeof SUBJECTS !== "undefined" ? SUBJECTS.find(d => d.view === here()) : null);
  const segOf = def => def && def.el && def.el.root.querySelector(".s-main > .seg");
  const phoneMq = matchMedia("(max-width: 899px)");
  function setToolsOpen(open) {
    tools.classList.toggle("open", open);
    tfab.setAttribute("aria-expanded", String(open));
  }
  const btnHTML = (attrs, icon, label, on, short) => `<button type="button" class="gl-ri" ${attrs}${on ? ' aria-current="true"' : ""} aria-label="${esc(label)}">${ic(icon)}<span class="gl-tip">${esc(label)}</span><span class="gl-rl"${short ? ` data-s="${esc(short)}"` : ""}>${esc(label)}</span></button>`;
  // An open subtopic: its own tools (Notes, Flashcards, Quiz, Teach back, Sheet, Blurt)
  const openSub = def => (def && def.el.detail && !def.el.detail.hidden && def.el.detail.querySelector(".sub-detail")) || null;
  const subTiles = box => [...box.querySelectorAll(".res-grid .res-tile")];
  const blurting = tiles => tiles.some(t => t.hasAttribute("data-blurtdetail") && t.getAttribute("aria-pressed") === "true");
  function drawTools() {
    const def = curDef(), seg = segOf(def);
    if (!def || !seg) { tools.hidden = tfab.hidden = true; setToolsOpen(false); return; }
    const box = openSub(def), tiles = box ? subTiles(box) : [];
    let cur;
    if (box && tiles.length) {
      const blurt = blurting(tiles);
      tools.setAttribute("aria-label", "Revise this subtopic");
      trail.innerHTML = btnHTML('data-sd="notes"', ICON.notes, "Notes", !blurt) + tiles.map((t, i) => {
        const title = ((t.querySelector("b") || {}).textContent || "").trim();
        const label = SHORT[title] || title, on = t.hasAttribute("data-blurtdetail") && blurt;
        return btnHTML(`data-sd="${i}"`, SD_ICON[title] || ICON.notes, label, on, PHONE_SHORT[title]);
      }).join("");
      const paper=box.querySelector(".vt-sublink");
      const link=document.createElement("a");
      link.className="reading-paper";
      link.href=paper?.getAttribute("href") || "#vault";
      link.textContent="Past papers";
      const sheet=trail.querySelector('[aria-label="Sheet"]');
      trail.insertBefore(link,sheet);
      if (phoneMq.matches && "showPopover" in HTMLElement.prototype) {
        // Keep the primary tools in one row, even on narrow screens.
        const more=document.createElement("button");
        more.type="button";
        more.className="reading-more";
        more.setAttribute("aria-label","More study tools");
        more.innerHTML=ic(ICON.more);
        const menu=document.createElement("div");
        menu.id="reading-menu";
        menu.setAttribute("popover","auto");
        more.setAttribute("popovertarget",menu.id);
        for(const item of [...trail.children]){
          const tile=tiles[item.dataset.sd];
          if(item===link || tile?.matches("[data-sheet],[data-blurtdetail]")) menu.append(item);
        }
        menu.addEventListener("click",()=>menu.hidePopover());
        trail.append(more,menu);
      }
      cur = blurt ? ["Blurt", ICON.blurt] : ["Notes", ICON.notes];
    } else {
      // The subject's own tabs, nothing more
      const btns = [...seg.querySelectorAll("[data-seg]")];
      const on = btns.find(b => b.getAttribute("aria-selected") === "true") || btns[0];
      tools.setAttribute("aria-label", def.title + " tools");
      trail.innerHTML = btns.map(b => btnHTML(`data-tool="${esc(b.dataset.seg)}"`, toolIcon(b.dataset.seg), b.textContent.trim(), b === on)).join("");
      cur = [on.textContent.trim(), toolIcon(on.dataset.seg)];
    }
    tfab.innerHTML = `${ic(cur[1])}<span>${esc(cur[0])}</span>`;
    tfab.setAttribute("aria-label", "Tools: " + cur[0]);
    tools.hidden = false; tfab.hidden = false;
  }
  trail.addEventListener("click", e => {
    const def = curDef(), seg = segOf(def), sd = e.target.closest("[data-sd]");
    if (sd) {
      const box = openSub(def);
      if (!box) return;
      const tiles = subTiles(box);
      setToolsOpen(false);
      if (sd.dataset.sd === "notes") {
        if (blurting(tiles)) box.querySelector(".res-grid [data-blurtdetail]")?.click();
        const notes = def.el.detail.querySelector(".notes");
        if (notes) scrollTo({ top: Math.max(0, notes.getBoundingClientRect().top + scrollY - 120), behavior: reduce() ? "auto" : "smooth" });
      } else tiles[+sd.dataset.sd]?.click();
      requestAnimationFrame(drawTools);
      return;
    }
    const b = e.target.closest("[data-tool]");
    if (!b || !seg) return;
    seg.querySelector(`[data-seg="${b.dataset.tool}"]`)?.click();
    setToolsOpen(false);
    drawTools();
    scrollTo({ top: 0, behavior: reduce() ? "auto" : "smooth" });
  });
  tfab.addEventListener("click", () => setToolsOpen(!tools.classList.contains("open")));
  document.addEventListener("pointerdown", e => { if (tools.classList.contains("open") && !tools.contains(e.target) && !tfab.contains(e.target)) setToolsOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && tools.classList.contains("open")) { setToolsOpen(false); tfab.focus(); } });
  phoneMq.addEventListener?.("change", () => { setToolsOpen(false); drawTools(); });
  document.addEventListener("click", e => { if (e.target.closest(".subject-view")) requestAnimationFrame(drawTools); });
  // Opening or closing a subtopic swaps what the rail holds
  if (typeof SUBJECTS !== "undefined") {
    const watch = new MutationObserver(() => requestAnimationFrame(drawTools));
    SUBJECTS.forEach(d => { if (d.el && d.el.detail) watch.observe(d.el.detail, { attributes: true, attributeFilter: ["hidden"] }); });
  }
  addEventListener("hashchange", () => requestAnimationFrame(drawTools));
  if (typeof setSeg === "function") { const was = setSeg; setSeg = function () { const out = was.apply(this, arguments); requestAnimationFrame(drawTools); return out; }; }
  drawTools();

  if (typeof renderSubjectDetail === "function" && typeof SUBJECTS !== "undefined") {
    const was = renderSubjectDetail;
    renderSubjectDetail = function () { const out = was.apply(this, arguments); requestAnimationFrame(drawTools); return out; };
  }

  /* ==========================================================
     SETTINGS → SIDEBAR: choose what's on the left rail, its order, and
     whether names show under the icons. Saved on this device.
     ========================================================== */
  function railRowsHTML() {
    const shown = railCfg.on.length;
    const row = (id, i, list) => {
      const p = ALL.find(x => x.id === id), on = railCfg.on.includes(id);
      return `<li class="gl-rc-row${on ? " on" : ""}" data-rc="${id}">
        <span class="gl-rc-ic" aria-hidden="true">${placeIcon(p)}</span>
        <span class="gl-rc-t"><b>${esc(p.label)}</b><small>${esc(p.note || NOTE[p.id] || "")}</small></span>
        ${on ? `<button type="button" class="gl-rc-mv" data-rc-move="-1" aria-label="Move ${esc(p.label)} up"${i === 0 ? " disabled" : ""}>${ic(ICON.up)}</button><button type="button" class="gl-rc-mv" data-rc-move="1" aria-label="Move ${esc(p.label)} down"${i === list.length - 1 ? " disabled" : ""}>${ic(ICON.down)}</button>` : ""}
        <button type="button" class="gl-rc-sw" role="switch" aria-checked="${on}" aria-label="Show ${esc(p.label)} on the sidebar"><i></i></button>
      </li>`;
    };
    const onList = railCfg.order.filter(id => railCfg.on.includes(id));
    const offList = railCfg.order.filter(id => !railCfg.on.includes(id));
    return `<p class="gl-rc-h">On the sidebar <span>${shown}</span></p><ol class="gl-rc-list">${onList.map(row).join("") || '<li class="gl-rc-empty">Nothing yet: switch something on below.</li>'}</ol>` +
      `<p class="gl-rc-h">More to add</p><ul class="gl-rc-list">${offList.map(row).join("")}</ul>`;
  }
  function railSettings() {
    const look = document.getElementById("pp-sec-look");
    if (!look) return false;
    if (document.getElementById("pp-sec-rail")) return true;
    const sec = document.createElement("section");
    sec.className = "pp-section"; sec.id = "pp-sec-rail";
    sec.innerHTML = `<h2 class="pp-sec" tabindex="-1">Sidebar</h2><div class="pp-grid">
      <div class="pref-group pp-x pp-wide gl-rc"><h3>What's on it</h3><div class="gl-rc-box"></div>
        <p class="pref-hint">Add as many as you like. On a phone the bar along the bottom fits six: past that, the first five show and the rest open from More. Settings always stays at the end, and anything you take off can still be found with search.</p></div>
      <div class="pref-group pp-x"><h3>Names</h3><div class="chips">
        <button type="button" class="chip" data-rc-names="off">Icons only</button><button type="button" class="chip" data-rc-names="on">Icons and names</button></div>
        <p class="pref-hint">Icons only shows a name when you point at one.</p>
        <button type="button" class="chip gl-rc-reset" data-rc-reset>Put the sidebar back how it was</button></div></div>`;
    look.after(sec);
    const box = sec.querySelector(".gl-rc-box");
    const paint = () => {
      box.innerHTML = railRowsHTML();
      sec.querySelectorAll("[data-rc-names]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.rcNames === railCfg.names)));
    };
    const commit = focusSel => {
      saveRail(); drawRail(); sync(); paint();
      if (focusSel) box.querySelector(focusSel)?.focus();
    };
    sec.addEventListener("click", e => {
      const row = e.target.closest("[data-rc]"), id = row && row.dataset.rc;
      if (e.target.closest(".gl-rc-sw") && id) {
        if (railCfg.on.includes(id)) railCfg.on = railCfg.on.filter(x => x !== id);
        else {
          // A newly added item goes to the end of the sidebar
          const onList = railCfg.order.filter(x => railCfg.on.includes(x));
          railCfg.on.push(id);
          railCfg.order = onList.concat(id, railCfg.order.filter(x => !railCfg.on.includes(x)));
        }
        commit(`[data-rc="${id}"] .gl-rc-sw`);
      } else if (e.target.closest("[data-rc-move]") && id) {
        const dir = +e.target.closest("[data-rc-move]").dataset.rcMove;
        const onList = railCfg.order.filter(x => railCfg.on.includes(x));
        const j = onList.indexOf(id), k = j + dir;
        if (k < 0 || k >= onList.length) return;
        [onList[j], onList[k]] = [onList[k], onList[j]];
        railCfg.order = onList.concat(railCfg.order.filter(x => !railCfg.on.includes(x)));
        const sel = `[data-rc="${id}"] [data-rc-move="${dir}"]`;
        commit(box.querySelector(sel) ? sel : `[data-rc="${id}"] [data-rc-move="${-dir}"]`);
        if (box.querySelector(sel)?.disabled) box.querySelector(`[data-rc="${id}"] [data-rc-move="${-dir}"]`)?.focus();
      } else if (e.target.closest("[data-rc-names]")) {
        railCfg.names = e.target.closest("[data-rc-names]").dataset.rcNames;
        commit();
      } else if (e.target.closest("[data-rc-reset]")) {
        railCfg = RAIL_DEFAULT();
        commit();
        if (typeof toast === "function") toast("Sidebar put back how it was.");
      }
    });
    paint();
    return true;
  }
  if (!railSettings()) {
    const ob = new MutationObserver(() => { if (railSettings()) ob.disconnect(); });
    ob.observe(body, { childList: true, subtree: true });
  }

  addEventListener("hashchange", () => requestAnimationFrame(sync));
  sync();
  markDots();
  setTimeout(() => goPage(page, false), 0);
})();
