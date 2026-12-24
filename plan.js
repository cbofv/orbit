/* Orbit: Method.
   A timetable from today to your last exam. It is rebuilt from today every time it's opened,
   so a missed day just rolls forward, and it adapts as you rate topics and tick sessions off.
   - Time goes to each subject by how weak it is, how close its next exam is, and the priority
     you set (a weighted round robin, so every subject keeps turning up).
   - Within a subject, red topics come first, then unrated, amber and green. Each comes back a few
     days later (sooner if it's red), counted from when you last ticked it, so it's spaced out.
   - Sessions show the topic; topic ratings still shape how time is shared out.
   - The day before an exam goes to that subject; exam days are light.
   - Each Saturday with enough time has a timed past paper from the Vault, rotating subjects.
   - Sessions have start times and can go to your phone's calendar (.ics).
   - A session ticks itself when the focus timer logs that topic today.
   Settings and ticks sync with your account. */
(function () {
  "use strict";
  const root = document.getElementById("view-plan");
  if (!root || typeof EXAMS === "undefined" || typeof SUBJECTS === "undefined") return;
  const H = OrbitUtil.esc;
  const DAY = 864e5;
  const dayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const atDay = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const today0 = () => atDay(dayStr(new Date()));
  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const icon = view => (window.orbitSubjectIcon ? orbitSubjectIcon(view) : "<i></i>");
  const colour = view => (typeof O_SUBJECT_COLOURS !== "undefined" && O_SUBJECT_COLOURS[view]) || "var(--acc)";
  const longDay = d => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const shortDay = d => d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const say = m => { const alert=document.querySelector(".desk-dialog [role=alert]"); if(alert){alert.textContent=m;return;} if (typeof toast === "function") toast(m); };
  const toMin = t => { const [h, m] = String(t || "17:00").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
  const hhmm = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const X = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  /* ---------- settings, synced with your account ---------- */
  const DEFAULT = { hours: [1.5, 1.5, 1.5, 1.5, 1, 3, 3], start: ["17:00", "17:00", "17:00", "17:00", "17:00", "10:00", "10:00"], len: 45, off: [], done: {}, boost: {}, setUp: false };
  const fresh = () => JSON.parse(JSON.stringify(DEFAULT));
  let P = fresh(), doc = null, weekAt = 0, wiz = null, panel = null, explainOpen = false;
  let LS = "orbit-revplan";
  const merge = d => { const x = { ...fresh(), ...d }; if (!Array.isArray(x.start) || x.start.length !== 7) x.start = fresh().start; x.boost = x.boost || {}; return x; };
  function readLocal() { try { P = merge(JSON.parse(localStorage.getItem(LS) || "{}")); } catch (e) {} }
  (async () => {
    try {
      if (!window.orbitStore) return readLocal();
      const db = await window.orbitStore.use("db"), user = await window.orbitStore.use("user");
      const uid = await user.id();
      LS += ":" + uid;
      readLocal();
      doc = db.doc(`data/users/${uid}/revplan`);
      doc.onSnapshot(s => { if (s.exists) { P = merge(s.data()); try { localStorage.setItem(LS, JSON.stringify(P)); } catch {} } if (shown()) render(); }, () => {});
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
  /* The last day each topic was ticked off */
  function lastDone() {
    const out = {};
    Object.keys(P.done).forEach(id => { const [d, key] = id.split("|"); if (key && key !== "pp" && (!out[key] || out[key] < d)) out[key] = d; });
    return out;
  }
  // Manual edits follow their topic even if the automatic plan is regenerated.
  let scale="day", cursor="", dragged="", columns=false;
  const gapAfter=s=>s.min>=45?10:5;
  function applyEdits(days) {
    const edits=Object.values(P.edits||{}).filter(e=>e.date>=days[0]?.key || e.source.slice(0,10)>=days[0]?.key);
    if(!edits.length)return;
    const byDate=new Map(days.map(d=>[d.key,d]));
    for(const e of edits) {
      const dest=byDate.get(e.date);
      if(dest?.off)continue;
      const from=byDate.get(e.source.slice(0,10));
      if(from)from.sessions=from.sessions.filter(x=>x.id!==e.source);
      if(!dest)continue;
      dest.sessions=dest.sessions.filter(x=>x.id!==e.item.id);
      dest.sessions.push({...e.item,source:e.source});
    }
    for(const d of days) {
      if(!d.sessions.some(s=>s.source))continue;
      d.sessions.sort((a,b)=>a.at-b.at || Number(!!b.source)-Number(!!a.source));
      let free=0;
      for(const s of d.sessions) {
        s.at=Math.max(free,s.at);
        free=s.at+s.min+gapAfter(s);
      }
    }
  }
  function move(id,date,at,min) {
    const s=find(id), dest=plan.days.find(d=>d.key===date);
    if(!s || tick(id,s) || !dest || dest.off) return say("Choose an available revision day.");
    if(min<5 || min>180 || !Number.isInteger(min))return say("Choose 5 to 180 minutes.");
    const nextId=date+id.slice(10);
    if(dest.sessions.some(x=>x.id===nextId && x!==s))return say("That topic is already on this day.");
    if(dest.exams.some(x=>at<x.end.getHours()*60+x.end.getMinutes()+90))return say("Allow 90 minutes after your last exam.");
    const source=s.source||id;
    const old=P.edits||{};
    P.edits={...old,[source]:{source,date,item:{...s,id:nextId,at,min}}};
    const updated=build().days.find(d=>d.key===date);
    const moved=updated.sessions.find(x=>x.id===nextId);
    if(!moved || updated.sessions.some(x=>x.at+x.min>1440 || (P.done[x.id] && x.at!==find(x.id)?.at))){
      P.edits=old;
      return say("Choose another time so all sessions fit before midnight and finished sessions stay in place.");
    }
    save();render();
    say("Scheduled for "+shortDay(dest.day)+" at "+hhmm(moved.at)+" · "+min+" min");
    return true;
  }
  function editor(id) {
    const s=find(id);
    if(!s)return;
    const dialog=document.createElement("dialog");
    dialog.className="desk-dialog";
    dialog.innerHTML=`<form><h2>${H(s.topic)}</h2>
      <label>Day<input type="date" name="date" required min="${plan.days[0].key}" max="${plan.days.at(-1).key}" value="${id.slice(0,10)}"></label>
      <label>Start<input name="start" type="time" required value="${hhmm(s.at)}"></label>
      <label>Minutes<input name="minutes" type="number" required min="5" max="180" value="${s.min}"></label>
      <input aria-label="Resize session" type="range" name="resize" min="5" max="180" step="5" value="${s.min}">
      <small>Overlapping sessions move later with 5 or 10 minutes between them.</small>
      <p role="alert"></p><div class="desk-actions"><button type="button" class="chip">Cancel</button><button class="primary">Save session</button></div></form>`;
    document.body.append(dialog);
    const inputs=dialog.querySelector("form").elements;
    inputs.resize.oninput=()=>inputs.minutes.value=inputs.resize.value;
    inputs.minutes.oninput=()=>inputs.resize.value=inputs.minutes.value;
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("button").onclick=()=>dialog.close();
    dialog.querySelector("form").onsubmit=e=>{
      e.preventDefault();
      const f=e.target.elements;
      if(move(id,f.date.value,toMin(f.start.value),+f.minutes.value))dialog.close();
    };
    dialog.showModal();
  }
  // All three views use the same slots and editing actions.
  const glyph = path => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  const editIcon=glyph("M14 5l5 5M4 20l5-1L21 7l-4-4L5 15Z");
  const moreIcon=glyph("M5 12h.1M12 12h.1M19 12h.1");
  const gridIcon=glyph("M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z");
  const listIcon=glyph("M3 5h18M3 12h18M3 19h18");
  const clockIcon=glyph("M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2");
  const arrow=(attr,label,disabled,left)=>`<button class="mt-icon" ${attr} aria-label="${label}" ${disabled?"disabled":""}>${left?ICON.left:ICON.right}</button>`;
  function changeWeek(last){
    return `${weekAt?`<button class="mt-link" data-week="-${weekAt}">Today</button>`:""}
      ${arrow('data-week="-1"',"Earlier week",weekAt===0,true)}
      ${arrow('data-week="1"',"Later week",weekAt===last)}`;
  }
  function monthView(days){
    const d=atDay(cursor), start=new Date(d.getFullYear(),d.getMonth(),1);
    const group=days.filter(x=>x.key.slice(0,7)===cursor.slice(0,7));
    return `<div class="mt-line"><h2>${d.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</h2>
      <button data-shift="0">Today</button>
      ${arrow('data-shift="-1"',"Earlier month",start<=days[0].day,true)}
      ${arrow('data-shift="1"',"Later month",group.at(-1)===days.at(-1))}</div>
      <div class="mt-month">${DOW.map(d=>`<small>${d}</small>`).join("")}
      ${group.map((x,i)=>`<button data-open-day="${x.key}" data-drop-day="${x.key}" ${i?"":`style="grid-column-start:${x.dow+1}"`}
        aria-label="${longDay(x.day)}, ${x.sessions.length} sessions, ${x.exams.length} exams" ${x===days[0]?'aria-current="date"':""}>
        <b>${x.day.getDate()}</b>${x.exams.length?'<em>Exam</em>':""}
        ${x.sessions.slice(0,2).map(s=>`<span draggable="${!tick(s.id,s)}" data-drag-id="${H(s.id)}">${H(s.title)}</span>`).join("")}
        ${x.sessions.length>2?`<span>+${x.sessions.length-2}</span>`:""}
        <i>${x.sessions.map(()=>"<u></u>").join("")}</i></button>`).join("")}</div>`;
  }
  root.addEventListener("dragstart",e=>{
    dragged=e.target.closest("[data-drag-id]")?.dataset.dragId;
    if(dragged)e.dataTransfer.setData("text/plain",dragged);
  });
  root.addEventListener("dragover",e=>{
    if(dragged && e.target.closest("[data-drop-day]"))e.preventDefault();
  });
  root.addEventListener("dragend",()=>dragged="");
  root.addEventListener("drop",e=>{
    const date=e.target.closest("[data-drop-day]")?.dataset.dropDay;
    const s=dragged && find(dragged);
    if(!s || !date)return;
    e.preventDefault();
    const over=find(e.target.closest("[data-drag-id]")?.dataset.dragId);
    move(s.id,date,over?.at??s.at,s.min);
    dragged="";
  });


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
      const slots = Math.max(0, Math.round((mins + brk) / (len + brk) - 0.1));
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
    applyEdits(days);
    const scheduled=days.flatMap(d=>d.sessions);
    for(const s of subs) {
      const items=scheduled.filter(x=>x.view===s.def.view);
      s.count=items.length;
      s.mins=items.reduce((m,x)=>m+x.min,0);
    }
    return { days, end, subjects: subs };
  }

  /* ---------- ticking ---------- */
  /* A session also counts as done if today's study log has a session of that subject:
     each one logged ticks one of today's sessions in that subject, in order */
  function loggedToday() {
    const t = dayStr(new Date()), out = new Map();
    ((typeof DATA !== "undefined" && DATA.sessions) || []).forEach(s => { if (s.date === t && !s.planId && s.subject) out.set(s.subject, (out.get(s.subject) || 0) + 1); });
    return out;
  }
  let logged = new Map();
  const byLog = (id, s) => {
    if (!s || s.kind !== "topic" || !plan || !plan.days[0] || !id.startsWith(plan.days[0].key + "|")) return false;
    const same = plan.days[0].sessions.filter(x => x.kind === "topic" && x.subject === s.subject);
    return same.indexOf(s) > -1 && same.indexOf(s) < (logged.get(s.subject) || 0);
  };
  const tick = (id, s) => !!P.done[id] || byLog(id, s);

  /* ---------- drawing it ---------- */
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  };
  const examLine=d=>d.exams.map(x=>`<p class="mt-exam">Exam · ${H(x.subject)} ${H(x.paper)}</p>`).join("");
  function stepList(s){
    const topic=s.key && subByKey(s.key);
    const steps=topic?methodGuide(topic,s.min,syl.ratings[s.key]):[
      {title:"Timed paper",min:s.min-Math.ceil(s.min*.2)},
      {title:"Mark and correct",min:Math.ceil(s.min*.2)}
    ];
    return `<details class="mt-steps"><summary>Session plan ${glyph("M6 9l6 6 6-6")}</summary>
      <ol>${steps.map(t=>`<li>${H(t.title)}<span>${t.min} min</span></li>`).join("")}</ol></details>`;
  }
  function slot(s,featured=false) {
    const done=tick(s.id,s), id=H(s.id), label=H(s.topic);
    return `<li class="mt-slot${featured?" mt-next":""}${done?" mt-done":""}" data-drag-id="${id}" draggable="${!done}">
      <time>${hhmm(s.at)}</time>
      <button class="mt-check" data-tick="${id}" aria-pressed="${done}" aria-label="${done?"Undo completion":"Mark complete"} · ${label}">${ICON.check}</button>
      <div class="mt-item">
        <div class="mt-meta">${featured?"<strong>Up next</strong>":""}<a href="#${s.kind==="paper"?"vault":H(s.view)}">${H(s.title)}</a><span>·</span>${s.min} min</div>
        <h3>${label}</h3>
        ${featured?stepList(s):""}
        ${done?"":`<div class="mt-actions">
          <button class="${featured?"mt-primary":"mt-icon"}" data-start="${id}" aria-label="Start session · ${label}">${ICON.play}${featured?"Start session":""}</button>
          <button class="mt-icon" data-adjust="${id}" title="Reschedule" aria-label="Reschedule · ${label}">${editIcon}</button>
        </div>`}
      </div></li>`;
  }
  function dayView(d,week,last) {
    const next=d.sessions.find(s=>!tick(s.id,s));
    const remaining=d.sessions.reduce((sum,s)=>sum+(tick(s.id,s)?0:s.min),0);
    const date=d.day.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
    const slots=d.sessions.map((s,i)=>{
      const prev=d.sessions[i-1], gap=prev?s.at-prev.at-prev.min:0;
      return (gap>0?`<li class="mt-break"><time>${hhmm(prev.at+prev.min)}</time>
        ${glyph("M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM17 10h2a3 3 0 0 1 0 6h-2M6 3v2M10 3v2M14 3v2")}
        ${Math.min(gap,gapAfter(prev))} min break</li>`:"")+slot(s,s===next);
    }).join("");
    return `<section class="rp-today">
      <div class="mt-line"><div><strong>${date}</strong></div>${changeWeek(last)}</div>
      <div class="mt-strip">${week.map(x=>`<button data-open-day="${x.key}" data-drop-day="${x.key}" aria-pressed="${d===x}" aria-label="${longDay(x.day)}">
        <span>${DOW[x.dow]}</span><b>${x.day.getDate()}</b><i>${x.sessions.map(s=>`<u class="${tick(s.id,s)?"finished":""}"></u>`).join("")}</i></button>`).join("")}</div>
      <div class="mt-summary"><h2>${d===plan.days[0]?"Today":d===plan.days[1]?"Tomorrow":shortDay(d.day)}</h2>
      <span>${remaining?`${clockIcon} ${remaining} min left`:d.sessions.length?"All done":d.off?"Day off":"Free"}</span></div>
      ${examLine(d)}
      ${slots?`<ol class="mt-agenda">${slots}</ol>`:`<div class="mt-empty"><p>${d.off?"Enjoy your day off.":"No sessions scheduled."}</p>
        ${d.off?`<button data-off="${d.key}">Restore sessions</button>`:'<a href="#sessions">Build a session</a>'}</div>`}
    </section>`;
  }
  function weekView(week,last) {
    return `<div class="rp-board${columns?" rp-columns":""}"><section class="rp-week">
      <div class="mt-line"><h2>${!weekAt?"Next 7 days":shortDay(week[0].day)+" – "+shortDay(week.at(-1).day)}</h2>
        <button class="mt-icon" data-columns aria-label="${columns?"List view":"Week grid"}" aria-pressed="${columns}">${columns?listIcon:gridIcon}</button>
        ${changeWeek(last)}</div>
      <ol class="mt-week">${week.map(d=>`<li class="rp-drow" data-drop-day="${d.key}">
        <div class="rp-dwhen"><button data-open-day="${d.key}">${d===plan.days[0]?"Today":DOW[d.dow]} ${d.day.getDate()}</button>
          <button data-off="${d.key}">${d.off?"Restore":"Take day off"}</button></div>
        <div>${examLine(d)}<ol>${d.sessions.map(s=>slot(s)).join("")||`<li class="mt-none">${d.off?"Day off":"Free"}</li>`}</ol></div></li>`).join("")}</ol>
    </section></div>`;
  }
  let plan = null;
  function render() {
    logged=loggedToday();
    plan=build();
    const {days}=plan;
    if(!days.length){
      root.innerHTML='<h1>Method</h1><p>No upcoming exams.</p><a href="#sessions">Build a session</a>';return;
    }
    if(wiz!==null||!P.setUp){root.innerHTML=wizardHTML();return;}
    const d=days.find(x=>x.key===cursor)||days[0];
    cursor=d.key;
    weekAt=Math.floor(days.indexOf(d)/7);
    const week=days.slice(weekAt*7,weekAt*7+7),last=Math.floor((days.length-1)/7);
    const nextBy=EXAMS.filter(x=>x.end>new Date()).filter((x,i,xs)=>xs.findIndex(y=>y.subject===x.subject)===i);
    const t0=days[0].day;
    const share=plan.subjects.filter(s=>s.count).sort((a,b)=>b.mins-a.mins);
    const totalShare=share.reduce((a,s)=>a+s.mins,0)||1;
    const weekHours=P.hours.reduce((a,h)=>a+(+h||0),0);
    root.dataset.scale=scale;
    root.innerHTML=`
      <header class="mt-top"><h1>Method</h1>
      <div class="mt-tabs">${["day","week","month"].map(v=>`<button data-scale="${v}" aria-pressed="${scale===v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join("")}</div>
      <details class="mt-menu"><summary aria-label="Plan options">${moreIcon}</summary><div>
        <a href="#sessions">Build a session</a>
        <button data-edit>Change timetable</button>
        ${scale==="day"?`<button data-off="${cursor}">${d.off?"Restore sessions":"Take day off"}</button>`:""}
        <button data-addweek>Copy week to Orbit calendar</button>
        <button data-panel="cal">Export calendar</button>
        <button data-panel="info">Exams &amp; plan details</button>
      </div></details></header>
      ${panel==="cal"?calHTML():""}
      ${panel==="info"?`<div class="mt-info"><button data-panel="">Close details</button>
      <section class="rp-count-wrap"><p class="block-label">Next exam in each subject</p><div class="rp-count">${nextBy.map(x => { const d = Math.round((atDay(x.date) - t0) / DAY); const def = SUBJECTS.find(s => s.subject === x.subject) || {}; return `<span style="--c:${colour(def.view)}"><i class="rp-count-ic">${icon(def.view)}</i><span><b>${d <= 0 ? "Today" : d === 1 ? "Tomorrow" : d + " days"}</b><em>${H(def.title || x.subject)}</em><small>${H(x.paper || "")} · ${H(shortDay(atDay(x.date)))}</small></span></span>`; }).join("")}</div></section>
      <details class="rp-explain glass"${explainOpen ? " open" : ""}><summary>How your plan is made</summary>
        <ol class="rp-how-list">
          <li><b>Your timetable.</b> You give ${+weekHours.toFixed(1)} hours a week, in ${+P.len} minute sessions with breaks between. Change it any time.</li>
          <li><b>Which subject.</b> Subjects you rate weaker, and ones with exams sooner, get more sessions. Every subject keeps coming round, and drops out after its last exam. The day before an exam is all that subject.</li>
          <li><b>What to revise.</b> The timetable suggests topics based on ratings and recent reviews. Build a session to choose another topic.</li>
          <li><b>Saturdays</b> with two hours or more start with a timed past paper from the Vault.</li>
          <li><b>Missed something?</b> Nothing is lost. Tomorrow’s plan picks up whatever you didn’t do.</li>
        </ol>
        ${share.length ? `<p class="block-label">Where your time goes</p>
          <div class="rp-bar">${share.map(s => `<i style="--c:${colour(s.def.view)};flex:${s.mins}" title="${H(s.def.title)}: ${Math.round(s.mins / 60)} hours"></i>`).join("")}</div>
          <ul class="rp-legend">${share.map(s => `<li style="--c:${colour(s.def.view)}">${icon(s.def.view)}${H(s.def.title)}${s.boost !== 1 ? `<em>${s.boost > 1 ? "more" : "less"}</em>` : ""}<span>${Math.round(s.mins / totalShare * 100)}% · ${Math.round(s.mins / 60)}h</span></li>`).join("")}</ul>` : ""}
      </details></div>`:""}
      ${scale==="day"?dayView(d,week,last):scale==="week"?weekView(week,last):monthView(days)}`;
  }

  /* ---------- setting up your timetable: three short steps ---------- */
  const PRESETS = [
    ["Light", "An hour most school nights, two at weekends", [1, 1, 1, 1, 0, 2, 2]],
    ["Steady", "1½ hours on school nights, three at weekends", [1.5, 1.5, 1.5, 1.5, 1, 3, 3]],
    ["Serious", "2½ hours on school nights, four at weekends", [2.5, 2.5, 2.5, 2.5, 2, 4, 4]],
    ["Holidays", "Four hours every day", [4, 4, 4, 4, 4, 4, 4]],
  ];
  const FULL_DOW = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  function perWeek() {
    const len = +P.len || 45, brk = len >= 45 ? 10 : 5;
    const hrs = P.hours.reduce((a, h) => a + (+h || 0), 0);
    const n = P.hours.reduce((a, h) => a + Math.max(0, Math.round(((+h || 0) * 60 + brk) / (len + brk) - 0.1)), 0);
    return { hrs: +hrs.toFixed(1), n };
  }
  function wizardHTML() {
    const step = wiz || 0, w = perWeek();
    const dots = `<div class="mt-stage">Step ${step+1} of 3 · ${["Availability","Session length","Priorities"][step]}</div>`;
    const nav = `<div class="wz-nav">${step ? `<button type="button" class="chip" data-wz="${step - 1}">Back</button>` : P.setUp ? `<button type="button" class="chip" data-wzcancel>Cancel</button>` : "<span></span>"}
      <span class="wz-sum">${w.hrs} hours a week · about ${w.n} sessions</span>
      ${step < 2 ? `<button type="button" class="primary" data-wz="${step + 1}">Next</button>` : `<button type="button" class="primary" data-saveset>${P.setUp ? "Save my timetable" : "Make my plan"}</button>`}</div>`;
    let body = "";
    if (step === 0) {
      const match = PRESETS.find(p => p[2].every((h, i) => h === +P.hours[i]));
      body = `<h2>When can you revise?</h2><p class="wz-lede">Choose a routine and adjust individual days.</p>
        <div class="wz-presets">${PRESETS.map(([n, d], i) => `<button type="button" class="wz-preset" data-preset="${i}" aria-pressed="${match && match[0] === n}"><b>${n}</b><span>${PRESETS[i][2].reduce((a,b)=>a+b,0)}h / week</span></button>`).join("")}</div>
        <ul class="wz-days">${FULL_DOW.map((d, i) => { const h = +P.hours[i] || 0, on = h > 0; return `<li class="${on ? "" : "rest"}">
          <button class="mt-on" data-${on?"dayoff":"dayon"}="${i}" aria-pressed="${on}" aria-label="Revise on ${d}">${ICON.check}<span>${d}</span></button>
          ${on ? `<div class="rp-stepper"><button type="button" class="icon-btn" data-hr="${i}" data-by="-0.5" aria-label="Less time on ${d}">−</button><b>${h % 1 ? h.toFixed(1) : h}h</b><button type="button" class="icon-btn" data-hr="${i}" data-by="0.5" aria-label="More time on ${d}">+</button></div>
          <label class="wz-from"><input type="time" class="input rp-time" data-st="${i}" value="${H(P.start[i])}" step="900" aria-label="Start time on ${d}"></label>` : `<span class="wz-restnote">No revision</span>`}</li>`; }).join("")}</ul>`;
    } else if (step === 1) {
      body = `<h2>How long is one session?</h2><p class="wz-lede">Each session covers one topic. Breaks are included automatically.</p>
        <div class="wz-presets">${[25,45,60].map(m => `<button type="button" class="wz-preset" data-len="${m}" aria-pressed="${+P.len === m}"><b>${m} minutes</b><span>${m===25?5:10} min break</span></button>`).join("")}</div>`;
    } else {
      const subs = SUBJECTS.filter(d => d.subs && d.subs.length && EXAMS.some(x => x.subject === d.subject && x.end > new Date()));
      body = `<h2>Do any subjects need more time?</h2><p class="wz-lede">Method already prioritises difficult topics and upcoming exams.</p>
        <div class="rp-pri">${subs.map(d => { const b = P.boost[d.subject] ?? 1; return `<div class="rp-pri-row" style="--c:${colour(d.view)}"><span>${icon(d.view)}${H(d.title)}</span><select aria-label="${H(d.title)} priority" data-priority="${H(d.subject)}">${BOOST.map(([v,l])=>`<option value="${v}" ${b===v?'selected':''}>${l}</option>`).join("")}</select></div>`; }).join("")}</div>`;
    }
    return `<header class="mt-top"><h1>Method</h1><a href="#sessions">Revise now →</a></header>
      <section class="wz">${dots}<div class="wz-body">${body}</div>${nav}</section>`;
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
      ev.push(["BEGIN:VEVENT", `UID:exam-${String(x.code || x.subject).replace(/\W+/g, "")}-${x.date}-${String(x.paper || "").replace(/\W+/g, "")}@orbit`, `DTSTAMP:${now}`,
        `DTSTART:${icsUTC(start)}`, `DTEND:${icsUTC(x.end)}`, `SUMMARY:${icsEsc(`Exam: ${x.subject} ${x.paper}`)}`,
        `DESCRIPTION:${icsEsc(`${x.title || ""}${x.code ? ` (${x.code})` : ""}. Good luck!`)}`, "CATEGORIES:Exam",
        "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(`${x.subject} ${x.paper} tomorrow`)}`, "TRIGGER:-PT15H", "END:VALARM", "END:VEVENT"]);
    });
    if (scope !== "exams" && plan) {
      plan.days.slice(0, scope === "week" ? 7 : 1e4).forEach(d => d.sessions.forEach(s => {
        ev.push(["BEGIN:VEVENT", `UID:plan-${d.key}-${s.at}@orbit`, `DTSTAMP:${now}`,
          `DTSTART:${icsLocal(d.day, s.at)}`, `DTEND:${icsLocal(d.day, s.at + s.min)}`,
          `SUMMARY:${icsEsc(`${s.title}${s.kind === "paper" ? " past paper" : " revision"}`)}`,
          `DESCRIPTION:${icsEsc(`${s.min} minutes of ${s.title}. Tick it off in Method.`)}`,
          "CATEGORIES:Revision", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(`${s.title} in 10 minutes`)}`, "TRIGGER:-PT10M", "END:VALARM", "END:VEVENT"]);
      }));
    }
    return { n: ev.length, text: ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Orbit//Method//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Orbit", ...ev.flat(), "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n" };
  }
  function downloadICS(scope) {
    const { n, text } = icsText(scope);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
    a.download = scope === "exams" ? "orbit-exams.ics" : "orbit-revision.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    say(`Calendar file ready with ${n} event${n === 1 ? "" : "s"}. Open it to add them.`);
  }

  /* ---------- doing things ---------- */
  const find = id => plan && plan.days.flatMap(d => d.sessions).find(s => s.id === id);
  root.addEventListener("click", e => {
    const b = e.target.closest("button, a");
    if (!b) return;
    const a=b.dataset;
    if("columns" in a){columns=!columns;render();return;}
    if(a.adjust)return editor(a.adjust);
    if(a.scale || a.openDay) {
      if(a.openDay)cursor=a.openDay;
      panel=null;
      if(a.scale==="week")weekAt=Math.floor(plan.days.findIndex(d=>d.key===cursor)/7);
      scale=a.scale||"day";
      render();return;
    }
    if(a.shift!==undefined) {
      const d=atDay(cursor), n=+a.shift;
      const target=scale==="day"?addDays(d,n):new Date(d.getFullYear(),d.getMonth()+n,1);
      cursor=n && target>today0()?dayStr(target):dayStr(today0());
      render();return;
    }
    if (b.dataset.panel !== undefined) { panel = panel === b.dataset.panel || !b.dataset.panel ? null : b.dataset.panel; render(); return; }
    if (b.dataset.ics) { downloadICS(b.dataset.ics); return; }
    if (b.dataset.edit !== undefined) { wiz = 0; render(); scrollTo(0, 0); return; }
    if (b.dataset.wz !== undefined) { wiz = +b.dataset.wz; render(); scrollTo(0,0); return; }
    if (b.dataset.wzcancel !== undefined) { wiz = null; render(); return; }
    if (b.dataset.preset !== undefined) { P.hours = PRESETS[+b.dataset.preset][2].slice(); save(); render(); return; }
    if (b.dataset.dayon !== undefined) { const i = +b.dataset.dayon; if (!(+P.hours[i] > 0)) P.hours[i] = i >= 5 ? 2 : 1; save(); render(); return; }
    if (b.dataset.dayoff !== undefined) { P.hours[+b.dataset.dayoff] = 0; save(); render(); return; }
    if (b.dataset.hr !== undefined) { const i = +b.dataset.hr; P.hours[i] = Math.max(0.5, Math.min(10, (+P.hours[i] || 0) + +b.dataset.by)); save(); render(); return; }
    if (b.dataset.len) { P.len = +b.dataset.len; save(); render(); return; }

    if (b.dataset.saveset !== undefined) { P.setUp = true; wiz = null; save(); render(); scrollTo(0, 0);  return; }
    if (b.dataset.week) { weekAt = Math.max(0, weekAt + +b.dataset.week); cursor=dayStr(addDays(today0(),weekAt*7)); render(); return; }
    if (b.dataset.off) {
      const k = b.dataset.off, was = P.off.includes(k);
      P.off = (was ? P.off.filter(x => x !== k) : [...P.off, k]).filter(x => x >= dayStr(today0()));
      save(); render();
      if (!was && k === dayStr(today0())) say("Today’s off. Its topics move on to the next days.");
      return;
    }
    if (b.dataset.tick) {
      const id = b.dataset.tick, s = find(id);
      if (!P.done[id] && byLog(id, s)) { say("This one was ticked by your focus session."); return; }
      if (P.done[id]) delete P.done[id];
      else { P.done[id] = Date.now(); document.dispatchEvent(new CustomEvent("orbit-grow", { detail: { kind: "plan" } })); }
      const cut = dayStr(addDays(today0(), -30));
      Object.keys(P.done).forEach(k => { if (k.slice(0, 10) < cut) delete P.done[k]; });
      save(); render(); return;
    }
    if (b.dataset.open) { if (typeof goToSub === "function") goToSub(b.dataset.open); return; }
    if (b.dataset.start) {
      const s = find(b.dataset.start); if (!s) return;
      window.orbitSessions.start(s);
      return;
    }
    if (b.dataset.addweek !== undefined && plan && typeof addEvent === "function") {
      const t0 = today0(), mon = addDays(t0, weekAt * 7), keys = Array.from({ length: 7 }, (_, i) => dayStr(addDays(mon, i)));
      const have = (typeof evStore !== "undefined" ? evStore.events : []).map(e => `${e.date}|${e.time || ""}|${(e.title || "").toLowerCase()}`);
      let n = 0;
      plan.days.filter(d => keys.includes(d.key)).forEach(d => d.sessions.forEach(s => {
        const title = `${s.title}${s.kind === "paper" ? " past paper" : " revision"}`;
        if (have.includes(`${d.key}|${hhmm(s.at)}|${title.toLowerCase()}`)) return;
        addEvent({ date: d.key, title, type: "revision", subject: s.subject, time: hhmm(s.at), createdAt: Date.now() + n++ });
      }));
      say(n ? `Added ${n} session${n === 1 ? "" : "s"} to your calendar.` : "This week is already in your calendar.");
    }
  });
  root.addEventListener("change", e => {
    const t = e.target;
    if(t.dataset.priority){
      P.boost[t.dataset.priority]=+t.value;
      save();return;
    }
    if (t.dataset.st !== undefined) { if (/^\d\d:\d\d$/.test(t.value)) { P.start[+t.dataset.st] = t.value; save(); render(); } return; }
  });
  document.addEventListener("click",e=>{
    const menu=root.querySelector(".mt-menu[open]");
    if(menu&&!menu.contains(e.target.closest("summary")))menu.open=false;
  });
  root.addEventListener("keydown",e=>{
    const menu=root.querySelector(".mt-menu[open]");
    if(menu&&e.key==="Escape"){menu.open=false;menu.querySelector("summary").focus();}
  });
  root.addEventListener("toggle", e => { if (e.target.matches && e.target.matches(".rp-explain")) explainOpen = e.target.open; }, true);
  addEventListener("hashchange", () => { if (shown()) { weekAt=0;cursor='';scale='day';panel=null;render(); } });
  document.addEventListener("orbit-data", () => { if (shown()) render(); });
  if (shown()) setTimeout(render, 0);
  let fingerprint, upcoming;
  window.orbitUpcoming = () => {
    if (!P.setUp) return [];
    const key = JSON.stringify([dayStr(new Date()),P,syl.ratings,Array.from(loggedToday())]);
    if (key !== fingerprint) {
      const counts = loggedToday();
      upcoming = build().days.flatMap((day,i)=>day.sessions.filter(item=>{
        if (!i && item.kind==="topic" && counts.get(item.subject)>0) {
          counts.set(item.subject,counts.get(item.subject)-1);
          return false;
        }
        return !P.done[item.id];
      }));
      fingerprint = key;
    }
    return upcoming;
  };
  window.orbitFinishPlan = id => { P.done[id] = Date.now(); save(); if(shown())render(); };
  window.orbitReview = (s,r,last) => {
    const slot=orbitUpcoming().find(x=>x.key===s.key);
    const today=dayStr(new Date());
    const studied=Object.keys(P.done).filter(id=>id.endsWith("|"+s.key)&&id.slice(0,10)<=today).sort().pop()?.slice(0,10);
    if(studied && (!last || studied>last)) last=studied;
    const date=slot?slot.id.slice(0,10):last?dayStr(addDays(atDay(last),GAP[r])):today;
    const label=date<today?"Overdue":date===today?"Today":shortDay(atDay(date));
    return `<div class="review-due"><b>${slot?"Planned":"Review"} · ${label}${slot?" at "+hhmm(slot.at):""}</b><small>${last?"Last studied "+shortDay(atDay(last)):"No session logged"}</small></div>`;
  };
  window.orbitPlanRefresh = () => { if (shown()) render(); };
  window.orbitPlanICS = scope => icsText(scope || "all").text; // for tests
})();
