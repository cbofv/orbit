// Revision Mode. Keep the day's selection stable, even as answers change the rankings.
(() => {
  const home = document.getElementById("view-home");
  const panel = document.createElement("section");
  panel.id = "coach";
  panel.hidden = true;
  home.append(panel);
  const layouts = {
    10: [10], 20: [10,10], 30: [14,-2,14],
    45: [10,10,-5,10,10], 60: [18,-3,18,-3,18]
  };
  const method = {
    el: "Use a precise reference to the text and explain its effect.",
    rs: "Link your point to a teaching and explain the belief behind it.",
    ma: "Show each calculation and check by substitution or estimation.",
    fm: "Show your algebra line by line and check the result.",
    sp: "Say your answer aloud, then check accents, tense and agreement.",
    geo: "Use a named example where relevant and link cause to consequence.",
    psy: "Use the psychological term and connect it to evidence."
  };
  let state, storageKey, tasks, loading, clock;
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch { toast("Storage full. Keep this page open to retain progress."); }
  };

  function rank(day, minutes, reviews) {
    const live = EXAMS.filter(e => e.end > new Date());
    const ranked = reviseNext(ALL_SUBS.length, minutes).map(row => {
      const {s, def, quiz, misses, days} = row;
      const old = reviews[s.key];
      const exams = EXAMS.filter(e => e.subject === def.subject);
      const matching = exams.filter(e => e.paper === s.topic.paper?.num);
      const next = (matching.length ? matching : exams).find(e => e.end > new Date());
      const finished = !next && exams.length && live.length && (matching.length || days == null);
      const overdue = old && daysBetween(old.due, day);
      const due = old && overdue >= 0;
      const ability = old?.score ?? (quiz != null ? quiz/100 :
        misses ? .25 : ({red:.2, green:.9}[syl.ratings[s.key]] ?? .55));
      const score = row.score + (due ? 12 + overdue + 3*(1-ability) : old ? -30 : 0)
        + (next ? 10/(1+daysBetween(day,next.date)) : finished ? -50 : 0);
      const reason = due ? "Scheduled review" : misses ? "Missed flashcards" :
        quiz != null ? quiz + "% in practice" : syl.ratings[s.key] === "red" ? "Rated red" :
        row.due ? "Flashcards due" : row.gap ? "Below target grade" : "Mixed practice";
      return {key:s.key, subject:def.subject, score, ability, last:[old?.day,row.seen].filter(Boolean).sort().pop(), reason:
        reason + (next ? " · " + next.paper + " on " + next.date : days != null ? " · Exam in " + days + " days" : "")};
    }).sort((a,b) => b.score-a.score);
    return ranked;
  }

  let ranked, draft;
  function planner(minutes = +prefs.revisionMinutes || 20) {
    exitFocus();
    pause();
    ranked = rank(todayISO(), minutes, state.reviews);
    draft = {minutes};
    showChoices();
  }

  function showChoices() {
    const {def, pick, minutes, mode} = draft;
    const subs = new Map(ALL_SUBS.map(s=>[s.key,s]));
    const subject = row => subs.get(row.key).topic.def;
    const subjects = [...new Set(ranked.map(subject))];
    const topics = ranked.filter(row => subject(row) === def);
    const step = !def ? "Choose a subject" : !pick ? "Choose a topic" : "Plan your session";
    const current = state.plan && state.plan.index < tasks.length;
    const tile = (attr,title,detail,i,meter="") => `<button class="coach-tile" ${attr}>
      ${i<3?'<small>Suggested</small>':""}<b>${esc(title)}</b><small>${esc(detail)}</small>${meter}</button>`;
    function confidence(d) {
      const c = ragCounts(d.subs);
      return `<progress value="${c.score}" max="100"></progress><small>${c.score}% confidence · ${c.rated}/${c.total} rated</small>`;
    }
    const modes = [
      ["mixed","Mixed practice","Recall first, then exam questions"],
      ["recall","Active recall","Flashcards and short retrieval questions"],
      ["exam","Exam practice","Written answers and self-marking"]
    ];
    const suggested = pick && (pick.ability < .5 ? "recall" : pick.ability >= .8 ? "exam" : "mixed");
    panel.innerHTML = `<div class="coach-wrap">
      <header><small>Today’s Revision · Step ${!def?1:!pick?2:3} of 3</small>
      <h1 tabindex="-1">${step}</h1>
      <div class="coach-row">${def?button("data-back","All subjects"):""}
        ${pick?button("data-topics",esc(def.title)):def?esc(def.title):""}
        ${button("data-dashboard","Dashboard")}<a href="#plan">Timetable</a><a href="#settings">Settings</a>
        ${current?button("data-resume","Resume session · "+state.plan.index+"/"+tasks.length):""}</div></header>
      ${!pick ? `<input type="search" placeholder="Search ${def?"topics":"subjects"}" aria-label="Search ${def?"topics":"subjects"}">
        <div class="coach-grid">${!def ? subjects.map((d,i)=>
          tile("data-subject="+d.id,d.title,ranked.find(r=>subject(r)===d).reason,i,confidence(d))).join("") :
          topics.map((row,i)=>{
            const s = subs.get(row.key);
            return tile("data-topic="+ranked.indexOf(row),s.name,s.topic.name+" · "+row.reason,i,
              `<small>${RAG_LABEL[syl.ratings[s.key]||""]} · ${row.last?"Last studied "+esc(row.last):"No study logged"}</small>`);
          }).join("")}</div><p hidden data-empty>No matches. Try another search.</p>` :
        `<article class="glass"><h2>${esc(subByKey(pick.key).name)}</h2><small>${esc(pick.reason)}</small>
        <h3>Activity</h3><div class="coach-grid">${modes.map(([id,name,info])=>
          tile('data-mode='+id+' aria-pressed="'+(mode===id)+'"',name,info,id===suggested?0:3)).join("")}</div>
        <h3>Session length</h3><div class="coach-row">${Object.keys(layouts).map(n=>
          button('data-length='+n+' aria-pressed="'+(+n===minutes)+'"',n+' min')).join("")}</div>
        <p>${layouts[minutes].map(n=>Math.abs(n)+" min "+(n<0?"break":"study")).join(" · ")}</p>
        <button class="primary" data-begin ${mode?"":"disabled"}>${current?"Replace session and start":"Start revision"}</button></article>`}
      </div>`;
    panel.scrollTop = 0;
    panel.querySelector("h1").focus({preventScroll:true});
  }

  function choose(a) {
    if ("resume" in a) { draft = null; return draw(); }
    if ("back" in a) return planner(draft.minutes);
    if ("topics" in a) { delete draft.pick; delete draft.mode; }
    if (a.subject) draft.def = SUBJECTS.find(d=>d.id===a.subject);
    if (a.topic) draft.pick = ranked[+a.topic];
    if (a.mode) draft.mode = a.mode;
    if (a.length) draft.minutes = +a.length;
    if ("begin" in a) {
      if (state.plan && state.plan.index < tasks.length && !confirm("Replace your unfinished session? Saved reviews will stay.")) return;
      const plan = {day:todayISO(),minutes:draft.minutes,mode:draft.mode,picks:[draft.pick],index:0};
      try { tasks = build(plan); }
      catch { toast("No practice available. Choose another topic."); return; }
      state.plan = plan;
      draft = null;
      save();
      panel.scrollTop = 0;
      return draw();
    }
    const scroll = panel.scrollTop;
    showChoices();
    if (a.mode || a.length) {
      panel.scrollTop = scroll;
      panel.querySelector(a.mode?'[data-mode][aria-pressed=true]':'[data-length][aria-pressed=true]').focus({preventScroll:true});
    }
  }

  function build(plan) {
    const result = [], used = new Set();
    const cards = buildCards();
    plan.cardIds ||= {};
    function question(pick, min, recall) {
      if (plan.mode && plan.mode !== "mixed") recall = plan.mode === "recall";
      const s = subByKey(pick.key);
      const seed = Math.floor(dayHash(plan.day + pick.key + result.length)*2**32);
      const fixed = plan.cardIds[result.length];
      const card = fixed ? cards.find(c=>c.id===fixed) : recall && cards.filter(c=>c.subKeys.includes(s.key) && !used.has(c.id))
        .sort((a,b)=>Number(!!syl.miss[b.id])-Number(!!syl.miss[a.id]) ||
          Number(isDueCard(b))-Number(isDueCard(a)) || dayHash(plan.day+a.id)-dayHash(plan.day+b.id))[0];
      if (card) {
        used.add(card.id);
        plan.cardIds[result.length] = card.id;
        const options = [card.back,...card.wrong].sort((a,b)=>dayHash(seed+a)-dayHash(seed+b));
        result.push({s,pick,min,card,options,title:"Flashcards · Recall",prompt:esc(card.front)});
        return;
      }
      const target = recall ? 1 : Math.round(2 + pick.ability*(min-3));
      const cost = q => Math.abs(q.m-target) + (used.has(q.q) ? 50 : 0)
        + (q.m>min ? 10 : 0) + (!recall && !["exam","worked","gen","nine","trans"].includes(q.kind) ? 3 : 0)
        + (q.lv ? Math.abs(q.lv-Math.round(1+4*pick.ability)) : 0) + dayHash(seed+q.q);
      const q = orbitPractice.fullBank(s,seed).sort((a,b)=>cost(a)-cost(b))[0];
      if (!q) throw Error("Practice material unavailable");
      used.add(q.q);
      result.push({s,pick,min,q,recall,title:recall?"Practice · Retrieval":"Exam practice",prompt:q.q});
    }
    let i = 0;
    for (const block of layouts[plan.minutes]) {
      if (block<0) { result.push({min:-block,title:"Take a break"}); continue; }
      const a = plan.picks[i % plan.picks.length], b = plan.picks[(i+1)%plan.picks.length];
      question(a,2,true);
      question(b,2,true);
      if (block>10) question(b,(block-4)/2,false);
      question(a,block>10?(block-4)/2:6,false);
      i++;
    }
    return result;
  }

  // One interval per topic per day. A later success today cannot erase an earlier miss.
  function record(t, score) {
    const {plan,reviews} = state;
    const key = t.pick.key, old = reviews[key];
    const same = old?.day === plan.day;
    const base = same ? old.base : old?.interval || 0;
    if (same) score = Math.min(score, old.score);
    const interval = score < .5 ? 1 : score < .8 ? 2 : Math.min(35,Math.max(4,base*2));
    reviews[key] = {day:plan.day, score, base, interval, due:addDays(plan.day,interval)};
    plan.mark = score;
    save();
  }

  function tick() {
    const p = state.plan;
    const left = Math.max(0,Math.ceil((p.until ? p.until-Date.now() : p.left ?? tasks[p.index].min*60000)/1000));
    panel.querySelector("output").textContent = left ? Math.floor(left/60)+":"+String(left%60).padStart(2,"0") : "Time’s up · finish at your pace";
    if (!left && p.until) pause();
  }
  function pause() {
    clearInterval(clock);
    const p = state?.plan;
    if (!p?.until) return;
    p.left = Math.max(0,p.until-Date.now());
    delete p.until;
    save();
    const btn = panel.querySelector("[data-time]");
    if (btn) btn.textContent = p.left ? "Resume" : "Restart";
  }
  const button = (attr,label) => '<button type="button" class="chip" '+attr+'>'+label+'</button>';
  function work(t,p) {
    if (!t.s) return "<p>Stand up, stretch and rest your eyes. Come back when you’re ready.</p>";
    const {s,pick,card,q} = t, d = s.topic.def;
    let html = `<small>${esc(d.title)} · ${esc(d.eyebrow)}</small>
      <h2>${esc(s.topic.name)} · ${esc(s.name)}</h2>
      <small>${esc(pick.reason)}</small>
      <h3>${t.title} · ${t.min} min</h3>
      <p>1. Close your notes. ${card?"Say the answer from memory, then choose it below.":t.recall?"Write the answer from memory.":method[d.id] || "Use scientific terms. Show working and units for calculations."}</p>
      <div class="coach-question">${t.prompt}</div>
      ${p.mark==null?"<small>Finish by checking your answer and recalling any corrections.</small>":""}`;
    if (card) {
      if (p.choice == null) return html+'<div class="coach-options">'+t.options.map((x,i)=>button("data-choice="+i,esc(x))).join("")+"</div>";
      html += `<p>Your answer · ${esc(t.options[p.choice])}</p><strong>${p.mark?"Correct":"Correct answer · "+esc(card.back)}</strong> <p>${esc(card.why)}</p>`;
    } else {
      html += `<textarea aria-label="Your answer" rows="4" maxlength="6000" placeholder="Write your answer here…"${p.reveal?" readonly":""}>${esc(p.answer||"")}</textarea>`;
      if (!p.reveal) return html+button("data-reveal","Check against mark scheme · "+q.m+" marks");
      html += `<p>2. Compare your answer with Orbit’s mark scheme. Award up to ${q.m} marks${q.any?" for any matching points":""}.</p>
        <ul>${q.ms.map(x=>"<li>"+x+"</li>").join("")}</ul>`;
      if (p.mark == null) return html+'<div class="chips">'+Array.from({length:q.m+1},(_,i)=>button("data-score="+i,i+"/"+q.m)).join("")+"</div>";
      html += "<strong>Self-marked · "+Math.round(p.mark*q.m)+"/"+q.m+"</strong>";
    }
    return html+`<p>${card?2:3}. ${p.mark<1?"Correct each missed point, then look away and repeat it from memory.":"Explain why your answer works without looking back."}</p>
      <small>Review scheduled for ${state.reviews[pick.key].due}</small>`;
  }

  function exitFocus() {
    document.body.classList.remove("coach-focus");
    if (document.fullscreenElement===panel) document.exitFullscreen().catch(()=>{});
  }
  document.addEventListener("fullscreenchange",()=>{
    if (!document.fullscreenElement) document.body.classList.remove("coach-focus");
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape" && document.body.classList.contains("coach-focus"))exitFocus();});
  function summary(p) {
    const marks=p.marks||[];
    if(!marks.length)return "";
    const average=Math.round(100*marks.reduce((sum,x)=>sum+x,0)/marks.length);
    const next=average<80?"Review your corrections, then retry active recall.":"Try exam practice on this topic.";
    return `<h3>${average}% average across ${marks.length} tasks</h3>
      <progress max="100" value="${average}"></progress>
      <p>${marks.filter(x=>x===1).length} full marks · ${marks.filter(x=>x<1).length} to revisit</p>
      <p>${next}</p><button class="chip" data-retry>Choose another activity</button>`;
  }
  let collapsed=false;
  function draw() {
    const p = state.plan, t = tasks[p.index];
    panel.innerHTML = `<div class="coach-wrap coach-work${collapsed?" folded":""}"><header><small>${p.minutes} min · ${p.index} of ${tasks.length} complete</small>
      <h1 class="gl-h1" tabindex="-1">Today’s Revision</h1>
      <progress value="${p.index}" max="${tasks.length}"></progress>
      <details><summary>Today’s tasks</summary><ol>${tasks.map((step,i)=>
        `<li data-minutes="${step.min}">${i<p.index?"✓ ":""}${step.title}${step.s?" · "+esc(step.s.name):""} · ${step.min} min</li>`).join("")}</ol></details><p>${button("data-change",t?"Change session":"Plan another session")}</p></header>
      <article class="glass"><div class="coach-row">
      ${button("data-collapse",collapsed?"Show progress":"Hide progress")}
      <button class="chip" data-immerse><span>Full screen</span><span>Exit focus</span></button>
      <small>${p.index} / ${tasks.length} complete</small></div>${t ? `<div class="coach-row"><b>${t.s?"Task "+(p.index+1):"Break · "+t.min+" min"}</b>
      <output></output>${button("data-time",p.until?"Pause":p.left?"Resume":"Start timer")}${button("data-extra","+1 min")}</div>
      ${work(t,p)}
      ${!t.s || p.mark!=null ? '<label><input type="checkbox" data-done> '+(!t.s?"I’m ready to continue":p.mark<1?"I’ve corrected and recalled my mistakes":"I’ve explained my answer")+'</label>':""}` :
      `<h2>Done for today</h2>${summary(p)}<p>You’ve finished all your tasks. Choose another topic whenever you’re ready.</p>
      <h3>Next reviews</h3>${p.picks.map(x=>"<p>"+esc(subByKey(x.key).name)+" · "+state.reviews[x.key].due+"</p>").join("")}`}</article>
      <div class="coach-row">${button("data-dashboard","Dashboard")}<a href="#settings">Revision Mode settings</a></div></div>`;
    if (t) tick();
  }

  panel.oninput = e => {
    if (e.target.type === "search") {
      const query = e.target.value.trim().toLowerCase();
      for (const b of panel.querySelectorAll(".coach-tile")) b.hidden = !b.textContent.toLowerCase().includes(query);
      panel.querySelector("[data-empty]").hidden = !!panel.querySelector(".coach-tile:not([hidden])");
      return;
    }
    if (e.target.tagName === "TEXTAREA") {
      state.plan.answer = e.target.value;
      save();
    }
  };
  panel.onclick = e => {
    const el = e.target.closest("button,input");
    if (!el) return;
    if (el.type === "search") return;
    if (loadedDay !== todayISO()) return refresh();
    if ("dashboard" in el.dataset) {
      prefsEl.querySelector('[data-pref="revisionMode"][data-val="off"]').click();
      return;
    }
    if (draft) return choose(el.dataset);
    if ("immerse" in el.dataset) {
      if(document.body.classList.contains("coach-focus")) return exitFocus();
      document.body.classList.add("coach-focus");
      panel.requestFullscreen?.().catch(()=>{});
      return;
    }
    if ("collapse" in el.dataset) {
      collapsed=!collapsed;
      panel.querySelector(".coach-work").classList.toggle("folded",collapsed);
      el.textContent=collapsed?"Show progress":"Hide progress";
      return;
    }
    if ("retry" in el.dataset) {
      const key=state.plan.picks[0].key;
      planner(state.plan.minutes);
      draft.pick=ranked.find(r=>r.key===key);
      draft.def=subByKey(key).topic.def;
      return showChoices();
    }
    if ("change" in el.dataset) return planner();
    const p = state.plan, t = tasks[p.index], a = el.dataset;
    if ("time" in a) {
      if (p.until) return pause();
      p.left ||= t.min*60000;
      p.until = Date.now() + p.left;
      save();
      el.textContent = "Pause";
      clock = setInterval(tick,500);
      return tick();
    }
    if ("extra" in a) {
      if (p.until) p.until += 60000;
      else p.left = (p.left ?? t.min*60000)+60000;
      save();
      return tick();
    }
    if ("choice" in a) {
      p.choice = +a.choice;
      const right = t.options[p.choice] === t.card.back;
      setBox(t.card,right);
      record(t, Number(right));
    } else if ("reveal" in a) {
      if (!p.answer?.trim()) { toast("Write your attempt first."); return; }
      p.reveal = true;
    } else if ("score" in a) {
      record(t,+a.score/t.q.m);
    } else if ("done" in a) {
      pause();
      state.plan = {marks:[...(p.marks||[]),...(p.mark==null?[]:[p.mark])],mode:p.mode,day:p.day,minutes:p.minutes,cardIds:p.cardIds,picks:p.picks,index:p.index+1};
      panel.scrollTop = 0;
    }
    save();
    draw();
    if ("done" in a) panel.querySelector(collapsed?"[data-collapse]":"h1").focus({preventScroll:true});
    else panel.querySelector("[data-score], [data-done]")?.scrollIntoView({block:"nearest"});
  };

  let loadedDay, defaultMinutes;
  async function refresh() {
    const enabled = prefs.revisionMode === "on";
    document.body.classList.toggle("coaching",enabled);
    panel.hidden = !enabled;
    const pager = home.querySelector(".gl-pager");
    if (pager && pager.inert !== enabled) pager.inert = enabled;
    if (!enabled || home.hidden) exitFocus();
    if (!enabled || home.hidden || document.hidden) return pause();
    if (loading) return;
    const day = todayISO(), minutes = +prefs.revisionMinutes || 20;
    if (loadedDay === day && (defaultMinutes === minutes || !draft)) return;
    loading = true;
    pause();
    tasks = null;
    panel.innerHTML = '<div class="coach-wrap" role="status">Preparing today’s revision…<div class="desk-loading"></div></div>';
    try {
      const user = await window.orbitStore?.use("user");
      storageKey = "orbit-coach-" + (user ? await user.id() : "local");
      await orbitNotes.all();
      for (let i=0; i<50 && [store,syl,evStore,gStore,settings].some(x=>x.mode==="loading"); i++)
        await new Promise(resolve=>setTimeout(resolve,100));
      state = JSON.parse(localStorage.getItem(storageKey) || "null") || {reviews:{}};
      loadedDay = day;
      defaultMinutes = minutes;
      draft = null;
      if (state.plan?.day !== day) {
        delete state.plan;
        return planner(minutes);
      }
      // A reload pauses a running timer at its last saved remainder.
      if (state.plan.until) {
        state.plan.left = Math.max(0,state.plan.until-Date.now());
        delete state.plan.until;
      }
      tasks = build(state.plan);
      save();
      draw();
    } catch (err) {
      console.error(err);
      panel.innerHTML = '<p>Couldn’t load the assignment. Reconnect and reload to try again.</p>';
    } finally {
      loading = false;
      if (minutes !== (+prefs.revisionMinutes || 20) || day !== todayISO()) refresh();
    }
  }
  new MutationObserver(refresh).observe(home,{attributes:true,attributeFilter:["hidden"]});
  prefsEl.addEventListener("click",()=>queueMicrotask(refresh));
  document.addEventListener("visibilitychange",refresh);
  addEventListener("pagehide",pause);
  setInterval(()=>{ if (loadedDay && loadedDay !== todayISO()) refresh(); },30000);
  refresh();
})();
