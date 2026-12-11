/* Orbit: the Nova interface (Settings → Look → Interface).

   Builds Nova's moving parts while <html data-ui="nova"> is set:
     - a night sky: drifting aurora, twinkling stars that shift as you move the
       pointer, and the odd shooting star
     - a soft light that follows the pointer, cards that tilt towards it, and
       sparks where you click
     - a progress line showing how far down the page you are
     - pages that arrive with a little flourish
     - the Nova button in the top bar (switch back to Original in one click)
     - Home's dashboard round the solar system: a live exam countdown, today's
       study ring, streak and level, subject confidence bars, quick actions and
       a line of study tips
   Choosing Original removes every one of these again (teardown), so the page
   is exactly as it was. Nothing here changes saved data. */
(function () {
  "use strict";
  const root = document.documentElement, body = document.body;
  const on = () => root.dataset.ui === "nova";
  const still = () => root.classList.contains("reduce-motion");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  let built = false;
  const undo = []; // everything build() did, to put back on teardown
  const listen = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); undo.push(() => target.removeEventListener(type, fn, opts)); };
  const add = (parent, node, before) => { parent.insertBefore(node, before || null); undo.push(() => node.remove()); return node; };
  const every = (fn, ms) => { const id = setInterval(fn, ms); undo.push(() => clearInterval(id)); };

  /* ---------- the sky ---------- */
  function sky() {
    const wrap = add(body, el("div", "nv-sky", `<i class="nv-blob b1"></i><i class="nv-blob b2"></i><i class="nv-blob b3"></i><canvas class="nv-stars"></canvas>`), body.firstChild);
    wrap.setAttribute("aria-hidden", "true");
    const cv = wrap.querySelector("canvas"), ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, stars = [], shots = [], mx = 0, my = 0, px = 0, py = 0, raf = 0, last = 0, nextShot = 2;
    const COLS = [[255, 255, 255], [196, 181, 253], [165, 243, 252], [249, 168, 212], [253, 230, 138]];
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(260, W * H / 7000));
      stars = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.3 + .25, z: Math.random() * .9 + .1,
        tw: Math.random() * 6.28, sp: .6 + Math.random() * 1.8, c: COLS[i % 7 === 0 ? 1 + (i % 4) : 0]
      }));
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      px += (mx - px) * .05; py += (my - py) * .05;
      for (const s of stars) {
        const a = still() ? .7 : .45 + .55 * Math.abs(Math.sin(t * s.sp * .6 + s.tw));
        let x = s.x - px * s.z * 18, y = s.y - py * s.z * 18;
        x = ((x % W) + W) % W; y = ((y % H) + H) % H;
        ctx.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},${a * (.35 + s.z * .65)})`;
        ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.283); ctx.fill();
        if (s.r > 1.25 && a > .85) { ctx.fillStyle = `rgba(${s.c[0]},${s.c[1]},${s.c[2]},.12)`; ctx.beginPath(); ctx.arc(x, y, s.r * 4, 0, 6.283); ctx.fill(); }
      }
      for (const m of shots) {
        const k = m.life / m.max, tail = 140 * (1 - Math.abs(k - .5) * 1.4);
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        g.addColorStop(0, `rgba(255,255,255,${.9 * (1 - k)})`); g.addColorStop(1, "rgba(167,139,250,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail); ctx.stroke();
      }
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (document.hidden) return;
      nextShot -= dt;
      if (nextShot <= 0) {
        nextShot = 4 + Math.random() * 7;
        const ang = .35 + Math.random() * .5, sp = 700 + Math.random() * 400;
        shots.push({ x: Math.random() * W * .8 + W * .1, y: Math.random() * H * .35, vx: Math.cos(ang), vy: Math.sin(ang), sp, life: 0, max: .9 + Math.random() * .5 });
      }
      shots = shots.filter(m => { m.life += dt; m.x += m.vx * m.sp * dt; m.y += m.vy * m.sp * dt; return m.life < m.max; });
      draw(now / 1000);
    }
    function start() { cancelAnimationFrame(raf); last = 0; if (still()) { shots = []; draw(0); } else raf = requestAnimationFrame(frame); }
    size(); start();
    listen(window, "resize", size);
    listen(window, "pointermove", e => { mx = e.clientX / (W || 1) - .5; my = e.clientY / (H || 1) - .5; }, { passive: true });
    const mo = new MutationObserver(start); mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    undo.push(() => { cancelAnimationFrame(raf); mo.disconnect(); });
  }

  /* ---------- the pointer: a glow, tilting cards and sparks ---------- */
  function pointer() {
    if (fine.matches) {
      const glow = add(body, el("div", "nv-glow"));
      let gx = -999, gy = -999, tx = -999, ty = -999, raf = 0;
      const move = () => { gx += (tx - gx) * .18; gy += (ty - gy) * .18; glow.style.transform = `translate(${gx}px, ${gy}px)`; raf = Math.abs(tx - gx) + Math.abs(ty - gy) > .5 ? requestAnimationFrame(move) : 0; };
      listen(window, "pointermove", e => {
        tx = e.clientX; ty = e.clientY; glow.classList.add("on");
        if (gx < -900) { gx = tx; gy = ty; }
        if (!raf) raf = requestAnimationFrame(move);
      }, { passive: true });
      listen(document, "pointerleave", () => glow.classList.remove("on"));
      undo.push(() => cancelAnimationFrame(raf));

      // Tilt the card under the pointer a little towards it
      let tilted = null;
      const untilt = () => { if (tilted) { tilted.classList.remove("nv-tilt"); tilted.style.removeProperty("--nv-rx"); tilted.style.removeProperty("--nv-ry"); tilted = null; } };
      listen(document, "pointermove", e => {
        if (still()) return untilt();
        const card = e.target.closest && e.target.closest("main a.glass, main button.glass, main .tc, .nv-card");
        if (card !== tilted) untilt();
        if (!card) return;
        const r = card.getBoundingClientRect();
        if (r.width > 700 || r.height > 520) return; // big panels stay flat
        tilted = card; card.classList.add("nv-tilt");
        card.style.setProperty("--nv-ry", (((e.clientX - r.left) / r.width - .5) * 7).toFixed(2) + "deg");
        card.style.setProperty("--nv-rx", ((.5 - (e.clientY - r.top) / r.height) * 7).toFixed(2) + "deg");
      }, { passive: true });
      undo.push(untilt);
    }
    // Sparks from buttons and links you press
    const COLS = ["#a78bfa", "#22d3ee", "#f472b6", "#fbbf24", "#a3e635"];
    listen(document, "pointerdown", e => {
      if (still() || e.button > 0) return;
      const hit = e.target.closest && e.target.closest("button, a, .chip, [role=tab]");
      if (!hit || hit.closest("input, textarea, select, canvas, iframe, .solar")) return;
      const shock = el("i", "nv-shock"); shock.style.left = e.clientX + "px"; shock.style.top = e.clientY + "px"; body.appendChild(shock);
      setTimeout(() => shock.remove(), 520);
      for (let i = 0; i < 9; i++) {
        const s = el("i", "nv-spark"), a = (i / 9) * 6.283 + Math.random() * .4, d = 26 + Math.random() * 30;
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${COLS[i % COLS.length]}`;
        body.appendChild(s); setTimeout(() => s.remove(), 650);
      }
    }, { passive: true });
  }

  /* ---------- how far down the page you are ---------- */
  function progress() {
    const bar = add(body, el("div", "nv-progress"));
    const set = () => { const s = document.scrollingElement || root, max = s.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 4 ? Math.min(1, scrollY / max) : 0})`; };
    listen(window, "scroll", set, { passive: true });
    listen(window, "hashchange", () => setTimeout(set, 60));
    set();
  }

  /* ---------- pages arrive with a flourish ---------- */
  function transitions() {
    let lastId = "";
    const play = () => {
      if (still()) return;
      const v = document.querySelector("main > .view:not([hidden]), main > .subject-view:not([hidden])");
      if (!v || v.id === lastId) return;
      lastId = v.id;
      v.classList.remove("nv-enter"); void v.offsetWidth; v.classList.add("nv-enter");
      setTimeout(() => v.classList.remove("nv-enter"), 700);
    };
    listen(window, "hashchange", () => requestAnimationFrame(play));
    undo.push(() => document.querySelectorAll(".nv-enter").forEach(v => v.classList.remove("nv-enter")));
  }

  /* ---------- switching between Nova and Original ---------- */
  function choose(ui) {
    const btn = document.querySelector(`#prefs [data-pref="ui"][data-val="${ui}"]`);
    if (btn) { btn.click(); return; }
    // Settings not built yet: save it straight away
    try { const p = JSON.parse(localStorage.getItem("orbit-prefs") || "{}") || {}; p.ui = ui; localStorage.setItem("orbit-prefs", JSON.stringify(p)); } catch (e) {}
    if (typeof prefs !== "undefined") prefs.ui = ui;
    if (window.orbitApplyExtras) window.orbitApplyExtras();
  }
  window.orbitInterface = choose;

  function switcher() {
    const bar = document.querySelector(".topbar"), tools = bar && bar.querySelector(".dock");
    if (!bar) return;
    const b = el("button", "nv-switch", `<i aria-hidden="true"></i>Nova`);
    b.type = "button"; b.title = "You're using Nova, Orbit's new look"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false");
    const crumbs = bar.querySelector(".o-crumbs");
    add(bar, b, crumbs ? crumbs.nextSibling : tools);
    const menu = add(body, el("div", "nv-menu", `<b>You're using Nova</b><p>Orbit's new look. Prefer how it was? Go back to Original in one click: none of your work changes.</p>
      <button type="button" class="nv-go-orig">Switch to Original</button><button type="button" class="nv-go-set">Interface settings</button>`));
    menu.hidden = true; menu.setAttribute("role", "dialog"); menu.setAttribute("aria-label", "Interface");
    const open = show => {
      menu.hidden = !show; b.setAttribute("aria-expanded", String(show));
      if (show) { const r = b.getBoundingClientRect(); menu.style.top = (r.bottom + 10) + "px"; menu.style.left = Math.max(10, Math.min(innerWidth - 290, r.left)) + "px"; }
    };
    listen(b, "click", e => { e.stopPropagation(); open(menu.hidden); });
    listen(document, "click", e => { if (!menu.hidden && !menu.contains(e.target)) open(false); });
    listen(document, "keydown", e => { if (e.key === "Escape" && !menu.hidden) { open(false); b.focus(); } });
    listen(menu, "click", e => {
      if (e.target.closest(".nv-go-orig")) {
        open(false); choose("original");
        if (typeof toast === "function") toast("Back to Original. Switch to Nova again in Settings → Look.");
      } else if (e.target.closest(".nv-go-set")) {
        open(false); location.hash = "#settings";
        setTimeout(() => document.getElementById("pp-sec-look")?.scrollIntoView({ block: "start", behavior: still() ? "auto" : "smooth" }), 120);
      }
    });
  }

  /* ---------- Home's dashboard ---------- */
  const TIPS = [
    "Blurt it: write everything you remember on a topic, then check the notes and fill the gaps in another colour.",
    "Spaced repetition beats cramming: come back to a topic after 1 day, then 3, then a week.",
    "Past papers under timed conditions are the closest thing to the real exam. Mark them strictly.",
    "Read the command word: 'describe' asks what happens, 'explain' asks why it happens.",
    "Stuck on a question? Move on and come back. Marks are marks, wherever you pick them up.",
    "Teach it back: if you can explain a topic to someone else in plain words, you know it.",
    "25 minutes of focus, then a 5 minute break. Phone in another room.",
    "Sleep is when memories are saved. A late night of cramming costs more than it gains.",
    "For 6-mark questions, plan for a minute first: a few linked points beat a list of facts.",
    "Show your working in maths and science: method marks are there even if the answer is wrong.",
    "Mix subjects and topics in a session. Switching feels harder but sticks better.",
    "Read the examiner reports: they list the mistakes students make every year.",
    "Check units and significant figures before you move on from a calculation.",
    "Rate your topics honestly. Red is useful: it tells you exactly where your next marks are."
  ];
  const LINES = ["Every session counts.", "Small steps, every day.", "Future you says thanks.", "Aim for progress, not perfect.", "One topic at a time.", "You’ve got this."];
  const ICON = {
    focus: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 1.5M9.5 3h5"/>',
    log: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 11h6M9 15h4"/>',
    now: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
    vault: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="12" cy="12" r="3"/><path d="M12 9v-1M15 12h1"/>'
  };
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmt = m => (typeof fmtTime === "function" ? fmtTime(m) : m + "m");

  function numbers() {
    const sess = (typeof store !== "undefined" && store.sessions) || [];
    const today = dayKey(new Date());
    const mins = sess.filter(s => s.date === today).reduce((a, s) => a + (+s.minutes || 0), 0);
    const total = sess.reduce((a, s) => a + (+s.minutes || 0), 0);
    const days = new Set(sess.map(s => s.date)), d = new Date();
    if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1);
    let streak = 0; while (days.has(dayKey(d))) { streak++; d.setDate(d.getDate() - 1); }
    const weekly = (typeof settings !== "undefined" && settings.goalMins) || 600;
    const daily = Math.max(15, Math.round(weekly / 7));
    // Levels: each one takes a little longer than the last (level 2 at 30 minutes, 3 at 2 hours, 4 at 4½ hours…)
    const level = Math.floor(Math.sqrt(total / 30)) + 1, from = 30 * (level - 1) ** 2, to = 30 * level ** 2;
    let exam = null;
    try { exam = typeof nextExam === "function" ? nextExam() : null; } catch (e) {}
    let subjects = [];
    try { subjects = typeof window.orbitPlanetData === "function" ? window.orbitPlanetData() : []; } catch (e) {}
    return { mins, total, streak, daily, level, lvlPct: Math.round((total - from) / (to - from) * 100), toNext: to - total, exam, subjects };
  }

  function hud() {
    const home = document.getElementById("view-home"), today = document.getElementById("today");
    const hero = home && home.querySelector(".hero");
    if (!today || !hero) return;

    // Under the greeting: a live clock and a line that types itself
    const sub = add(hero, el("div", "nv-sub", `<span class="nv-clock" aria-label="Time now"></span><span class="nv-line" aria-live="off"></span>`));
    const clock = sub.querySelector(".nv-clock"), line = sub.querySelector(".nv-line");
    let li = Math.floor(Math.random() * LINES.length), lc = 0, ldir = 1, lwait = 0;
    const tickLine = () => {
      if (still()) { line.textContent = LINES[li]; return; }
      if (lwait > 0) { lwait--; return; }
      const s = LINES[li]; lc += ldir;
      if (lc >= s.length) { ldir = -1; lwait = 28; } else if (lc <= 0) { ldir = 1; li = (li + 1) % LINES.length; lwait = 4; }
      line.textContent = s.slice(0, Math.max(0, lc));
    };

    const wrap = add(today, el("div", "nv-hud"));
    wrap.innerHTML = `
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="nv-ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset=".55" stop-color="#22d3ee"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs></svg>
      <div class="nv-col left">
        <a class="nv-card nv-exam" href="#exams" style="--d:0;text-decoration:none"><p class="nv-k">Next exam <span>Open</span></p>
          <div class="nv-cd"><span><b data-u="d">–</b><small>Days</small></span><span><b data-u="h">–</b><small>Hours</small></span><span><b data-u="m">–</b><small>Mins</small></span><span><b data-u="s">–</b><small>Secs</small></span></div>
          <p class="nv-exam-name"></p></a>
        <div class="nv-card" style="--d:1"><p class="nv-k">Today <a href="#study-log">Log study</a></p>
          <div class="nv-today">
            <div class="nv-ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="42" pathLength="100"/><circle class="fg" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg><span><b class="nv-mins">0m</b><small class="nv-goal"></small></span></div>
            <div><p class="nv-stat"><span class="nv-flame" aria-hidden="true">🔥</span><span class="nv-streak"></span></p><p class="nv-stat nv-total"></p></div>
          </div>
          <div class="nv-level"><div class="nv-level-top"><span>Level <b class="nv-lv">1</b></span><span class="nv-lv-next"></span></div><div class="nv-bar"><i class="nv-lv-bar"></i></div></div>
        </div>
      </div>
      <div class="nv-col right">
        <div class="nv-card nv-subj" style="--d:1"><p class="nv-k">Confidence <a href="#grades">Grades</a></p><div class="nv-slist"></div></div>
        <div class="nv-card" style="--d:2"><p class="nv-k">Quick start</p>
          <div class="nv-quick">
            <button type="button" class="nv-q" data-q="focus" style="--h:262">${svg(ICON.focus)}Focus timer</button>
            <a class="nv-q" href="#study-log" style="--h:190">${svg(ICON.log)}Log study</a>
            <button type="button" class="nv-q" data-q="now" style="--h:42">${svg(ICON.now)}What now?</button>
            <button type="button" class="nv-q" data-q="random" style="--h:330">${svg(ICON.dice)}Surprise me</button>
            <a class="nv-q" href="#vault" style="--h:150">${svg(ICON.vault)}Past papers</a>
            <button type="button" class="nv-q" data-q="search" style="--h:220">${svg(ICON.search)}Search</button>
          </div>
        </div>
      </div>`;
    const tipsHTML = TIPS.map(t => `<span>${esc(t)}</span>`).join("");
    const ticker = add(today, el("div", "nv-ticker", `<b>Tip</b><div class="nv-tape"><div style="--t:${TIPS.length * 9}s">${tipsHTML}${tipsHTML}</div></div>`));
    ticker.querySelectorAll(".nv-tape > div > span").forEach((s, i) => { if (i >= TIPS.length) s.setAttribute("aria-hidden", "true"); });

    listen(wrap, "click", e => {
      const q = e.target.closest("[data-q]"); if (!q) return;
      const k = q.dataset.q;
      if (k === "focus") document.getElementById("focus-btn")?.click();
      else if (k === "now") document.getElementById("now-btn")?.click();
      else if (k === "search") document.querySelector(".o-search")?.click();
      else if (k === "random") {
        const s = numbers().subjects; if (!s.length) return;
        // Lean towards the subjects you're least confident in
        const w = s.map(x => 101 - (x.score || 0)), sum = w.reduce((a, b) => a + b, 0);
        let r = Math.random() * sum, i = 0; while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
        location.hash = s[i].href;
      }
    });

    const $ = s => wrap.querySelector(s);
    let examAt = 0, lastVals = {};
    function draw() {
      const n = numbers();
      // Exam
      const nm = $(".nv-exam-name");
      if (n.exam) {
        examAt = new Date(n.exam.start || (n.exam.date + "T09:00")).getTime();
        nm.innerHTML = `<b>${esc(n.exam.subject)} ${esc(n.exam.paper)}</b>${n.exam.title ? ` · ${esc(n.exam.title)}` : ""}<br>${esc(new Date(examAt).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" }))}`;
      } else { examAt = 0; nm.textContent = "No exams coming up."; }
      // Today
      const pct = Math.min(100, Math.round(n.mins / n.daily * 100));
      $(".nv-ring .fg").style.strokeDashoffset = String(100 - pct);
      $(".nv-mins").textContent = n.mins ? fmt(n.mins) : "0m";
      $(".nv-goal").textContent = `of ${fmt(n.daily)}`;
      $(".nv-flame").classList.toggle("on", n.streak > 0);
      $(".nv-streak").innerHTML = n.streak ? `<b>${n.streak}-day</b> streak` : "No streak yet";
      $(".nv-total").innerHTML = `<span aria-hidden="true">⏱</span><span><b>${fmt(n.total)}</b> in total</span>`;
      $(".nv-lv").textContent = n.level;
      $(".nv-lv-next").textContent = `${fmt(n.toNext)} to level ${n.level + 1}`;
      $(".nv-lv-bar").style.width = Math.max(3, n.lvlPct) + "%";
      // Subjects, least confident first
      const list = $(".nv-slist"), sig = n.subjects.map(s => s.id + s.score).join();
      if (list.dataset.sig !== sig) {
        list.dataset.sig = sig;
        list.innerHTML = n.subjects.slice().sort((a, b) => a.score - b.score).map(s =>
          `<a class="nv-s" href="${esc(s.href)}" style="--c:${esc(s.colour || "#a78bfa")}">${esc(s.title)}<span>${s.score}%</span><span class="nv-bar"><i style="width:${s.score}%"></i></span></a>`).join("");
      }
      countdown();
    }
    function countdown() {
      const left = Math.max(0, examAt - Date.now()), set = { d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 };
      Object.entries(set).forEach(([k, v]) => {
        const b = $(`[data-u="${k}"]`); const txt = examAt ? (k === "d" ? String(v) : String(v).padStart(2, "0")) : "–";
        if (b.textContent !== txt) { b.textContent = txt; if (lastVals[k] !== undefined && !still()) { b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick"); } lastVals[k] = txt; }
      });
      clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    }
    const visible = () => !home.hidden && !document.hidden;
    draw();
    every(() => { if (visible()) countdown(); }, 1000);
    every(() => { if (visible()) tickLine(); }, 70);
    every(() => { if (visible()) draw(); }, 30000);
    listen(window, "hashchange", () => { if (!home.hidden) setTimeout(draw, 50); });
    listen(document, "orbit-planets", () => setTimeout(draw, 50));
    // Data arrives from the account a moment after the page opens
    [800, 2500, 6000].forEach(ms => { const id = setTimeout(draw, ms); undo.push(() => clearTimeout(id)); });
    tickLine();
  }

  /* ---------- a hello, the first time ---------- */
  function hello() {
    try {
      if (localStorage.getItem("orbit-nova-hello")) return;
      localStorage.setItem("orbit-nova-hello", "1");
    } catch (e) { return; }
    const id = setTimeout(() => { if (on() && typeof toast === "function") toast("Welcome to Nova, Orbit's new look. Prefer the old one? Press Nova at the top, then Switch to Original."); }, 1600);
    undo.push(() => clearTimeout(id));
  }

  function build() {
    if (built || !on()) return;
    built = true;
    [sky, pointer, progress, transitions, switcher, hud, hello].forEach(f => { try { f(); } catch (e) { console.error("Nova:", e); } });
    // The solar system picks up the subject colours
    document.dispatchEvent(new Event("orbit-planets"));
  }
  function teardown() {
    if (!built) return;
    built = false;
    undo.splice(0).reverse().forEach(f => { try { f(); } catch (e) {} });
    document.dispatchEvent(new Event("orbit-planets"));
  }
  new MutationObserver(() => (on() ? build() : teardown())).observe(root, { attributes: true, attributeFilter: ["data-ui"] });
  build();
})();
