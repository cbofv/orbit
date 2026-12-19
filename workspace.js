// Shared revision summaries. Ratings are confidence, marks are measured separately.
window.orbitDesk = (() => {
  const key = "orbit-desk";
  let pins = [];
  try { pins = JSON.parse(localStorage.getItem(key) || "[]"); } catch {}
  const has = id => pins.includes(id);
  const pin = (id,label) => `<button class="chip sm" data-save-topic="${esc(id)}" aria-pressed="${has(id)}">${has(id)?"★":"☆"} ${label}</button>`;
  const bar = (value,max=100) => `<progress aria-label="Progress" max="${max}" value="${value}"></progress>`;
  const link = s => `<button class="desk-link" data-note-key="${esc(s.key)}"><b>${esc(s.name)}</b><small>${esc(s.topic.def.title)} · ${esc(s.topic.name)}</small></button>`;
  const empty = (path,message) => `<div class="desk-empty"><svg aria-hidden="true" viewBox="0 0 32 32"><path d="${path}"/></svg><p>${message}</p></div>`;
  const box = (label,body) => `<section class="desk-box glass"><h3>${label}</h3>${body}</section>`;

  function report(def) {
    const runs = (window.orbitPractice?.runs() || []).filter(r=>r.c!==false && r.d===def.id).sort((a,b)=>b.at-a.at);
    const results = runs.map(r=>{
      const qs = r.qs.filter(q=>q.g!=null);
      const total = qs.reduce((n,q)=>n+q.m,0);
      return {r,total,score:Math.round(100*qs.reduce((n,q)=>n+q.g,0)/total)};
    }).filter(x=>x.total);
    if (!results.length) return `<p>Complete a marked quiz to see your results.</p><button class="chip" data-desk-seg="practice">Choose a quiz</button>`;
    const latest=results[0], prev=results.slice(1).find(x=>x.r.t===latest.r.t && x.r.sk===latest.r.sk && x.r.tid===latest.r.tid);
    return `<strong>${latest.score}%</strong> latest · ${Math.max(...results.map(x=>x.score))}% best
      ${prev?`<p>Previous attempt · ${prev.score}% → ${latest.score}%</p>`:""}
      <div class="desk-trend" aria-label="Recent quiz scores, oldest first">${results.slice(0,10).reverse().map(({r,score})=>`<i title="${esc(r.t)} · ${score}%" style="height:${Math.max(3,score)}%"></i>`).join("")}</div>
      ${results.slice(0,3).map(({r,score})=>`<div class="desk-line"><span>${esc(r.t)}</span><b>${score}%</b></div>`).join("")}`;
  }
  // Notes can finish loading while the student is exploring progress.
  const expanded = new Set();
  document.addEventListener("toggle", e => {
    const id = e.target.dataset?.progressId;
    if (id) e.target.open ? expanded.add(id) : expanded.delete(id);
  }, true);
  function disclosure(id) {
    return `data-progress-id="${esc(id)}" ${expanded.has(id) ? "open" : ""}`;
  }
  function subject(def) {
    const c=ragCounts(def.subs), next=EXAMS.find(e=>e.subject===def.subject && e.end>new Date());
    const marks=window.orbitPracticeMarks?.()||new Map();
    const groups=["red","amber","","green"].map(r=>{
      const rows=def.subs.filter(s=>(syl.ratings[s.key]||"")===r);
      return rows.length?`<details ${disclosure(def.id+"-"+r)}><summary>${RAG_LABEL[r]} · ${rows.length}</summary>${rows.map(s=>{
        const result=marks.get(s.key);
        return link(s)+(result?`<small>Practice · ${result.got}/${result.total} marks in 28 days</small>${bar(result.got,result.total)}`:"");
      }).join("")}</details>`:"";
    }).join("");
    return `<nav class="desk-actions"><a href="#home">Home</a> / ${esc(def.title)}
      ${pin("fav:"+def.id,"Favourite")}
      <button class="chip sm" data-desk-seg="practice">Questions</button>
      ${def.noCards?"":'<button class="chip sm" data-desk-seg="cards">Flashcards</button>'}
      <a class="chip sm" href="#vault">Past papers</a></nav>
      <details class="subject-progress" ${disclosure(def.id)}><summary>Progress · ${c.rated} of ${c.total} topics rated</summary><div class="desk-grid">
      ${box("Paper confidence",`<strong>${c.score}%</strong> · ${c.rated} of ${c.total} rated
        ${def.papers.map(p=>{const x=ragCounts(p.topics.flatMap(t=>t.subs));return `<div class="desk-line"><span>${esc(p.title)}</span><b>${x.score}%</b></div>${bar(x.score)}`;}).join("")}`)}
      ${box("Topics by confidence",groups)}
      ${box("Practice results",report(def))}
      </div></details>${next?`<p>Next exam · ${esc(next.paper)} · ${esc(next.date)}</p>`:""}`;
  }
  function overview() {
    const t=todayISO(), week=thisWeek().map(iso), total=week.reduce((n,d)=>n+minutesOn(d),0);
    const previous=week.reduce((n,d)=>n+minutesOn(addDays(d,-7)),0);
    const logs=store.sessions.slice().sort((a,b)=>b.date.localeCompare(a.date));
    const dates=Array.from({length:56},(_,i)=>addDays(t,i-55));
    const days=new Map();
    for (const s of logs) days.set(s.date,(days.get(s.date)||0)+s.minutes);
    let streak=0, date=minutesOn(t)?t:addDays(t,-1);
    while(days.get(date)>0){streak++;date=addDays(date,-1);}
    const daily=dailyTarget(total,minutesOn(t));
    const next=EXAMS.filter(e=>e.end>new Date()).slice(0,3);
    const weak=reviseNext(3);
    const last=subByKey(lastOpened()?.key);
    const saved=pins.map(id=>{
      const d=SUBJECTS.find(x=>"fav:"+x.id===id);
      const s=subByKey(id);
      return d?`<a class="chip" href="#${d.view}">${esc(d.title)}</a>`:s?link(s):"";
    }).join("");
    const items=window.orbitUpcoming?.().filter(x=>x.id.startsWith(t+"|")) || [];
    return `<div class="desk-stack">
      ${box("Today’s plan",`${items.length?items.map(x=>`<button class="desk-link" data-slot-id="${esc(x.id)}"><b>${esc(x.topic)}</b><small>${esc(x.title)} · ${x.min} min</small></button>`).join(""):empty("M5 7H27V27H5Z M5 13H27 M10 4V9 M22 4V9 M11 20L15 23L21 17","No upcoming sessions today. Pick a time or start when you’re ready.")}
        <nav class="desk-actions"><a href="#plan">Timetable →</a><a href="#studio/sessions">Build a session</a></nav>`)}
      ${last?box("Continue reading",link(last)):""}
      ${box("Quick access",saved||empty("M16 3L20 12L30 13L22 20L24 29L16 24L8 29L10 20L2 13L12 12Z","Star a subject or pin a topic to keep it here."))}
      ${box("Focus next",weak.map(({s})=>link(s)).join(""))}
      </div><div class="desk-stack">
      ${box("Weekly report",`<strong>${total} min</strong> / ${settings.goalMins} min ${bar(total,settings.goalMins)}
        <p>Today · ${minutesOn(t)} of ${daily} min</p>${bar(minutesOn(t),daily)}
        <details class="weekly-details"><summary>History and goals</summary><p>Last week · ${previous} min<br>Best day · ${Math.max(0,...days.values())} min · ${streak} day streak</p>
        <div class="desk-heat">${dates.map(d=>`<i title="${d} · ${days.get(d)||0} min" style="opacity:${.1+.9*Math.min(1,(days.get(d)||0)/daily)}"></i>`).join("")}</div>
        <small>Last 56 days · intensity tracks daily progress</small>
        <nav class="desk-actions"><button class="chip sm" data-desk-goal="-60" aria-label="Lower weekly goal by one hour">−1h</button>
          <button class="chip sm" data-desk-goal="60" aria-label="Raise weekly goal by one hour">+1h</button><a href="#settings">Daily goal</a></nav></details>`)}
      ${box("Upcoming exams",next.map(e=>{
        const d=SUBJECTS.find(x=>x.subject===e.subject);
        return `<a class="desk-link" href="#${d?.view||'exams'}"><b>${esc(e.subject)} · ${daysBetween(t,e.date)} days</b><small>${esc(e.paper)} · ${d?ragCounts(d.subs).score+"% confidence":e.date}</small></a>`;
      }).join("")||'<a href="#calendar">Open calendar</a>')}
      ${box("Recent activity",logs.slice(0,3).map(s=>`<a class="desk-link" href="#study-log"><b>${esc(s.topic||s.subject)}</b><small>${esc(s.date)} · ${s.minutes} min</small></a>`).join("")||'<a href="#study-log">Log your first session →</a>')}
      </div>`;
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if(!b)return;
    const {saveTopic,deskSeg,noteKey,slotId}=b.dataset;
    if(b.hasAttribute("data-open-coach"))document.querySelector('[data-pref="revisionMode"][data-val="on"]')?.click();
    if(b.dataset.deskGoal){
      setGoal(settings.goalMins+Number(b.dataset.deskGoal));
      document.dispatchEvent(new Event("orbit-planets"));
    }
    if(saveTopic){
      pins=has(saveTopic)?pins.filter(x=>x!==saveTopic):[...pins,saveTopic];
      try {localStorage.setItem(key,JSON.stringify(pins));} catch {toast("Pins are temporary on this device.");}
      b.setAttribute("aria-pressed",String(has(saveTopic)));
      b.textContent=(has(saveTopic)?"★":"☆")+b.textContent.slice(1);
    }
    if(noteKey)goToSub(noteKey);
    if(slotId)orbitSessions.open(orbitUpcoming().find(x=>x.id===slotId));
    if(deskSeg)setSeg(SUBJECTS.find(d=>d.el.root.contains(b)),deskSeg);
  });
  // Preserve the order and visibility of each dashboard column on this device.
  function arrange(dashboard) {
    const hero=dashboard.querySelector(".gl-hero");
    const centre=document.createElement("div");
    centre.className="desk-stack desk-centre";
    hero.replaceWith(centre);
    centre.append(hero);
    hero.insertAdjacentHTML("beforeend",'<div class="desk-actions"><button class="chip" data-open-coach>Revision mode</button></div>');
    const stacks=[...dashboard.querySelectorAll(".desk-stack")];
    const cards=[...dashboard.querySelectorAll(".desk-box")];
    const activity=cards.find(card=>card.querySelector("h3").textContent==="Recent activity");
    if(activity)centre.append(activity);
    const title=card=>card.querySelector("h3").textContent;
    let config={};
    try {config=JSON.parse(localStorage.getItem("orbit-dashboard")||"{}")||{};} catch {}
    for(const card of cards) {
      const entry=config[title(card)];
      if(!entry){
        card.hidden = ["Focus next","Recent activity"].includes(title(card));
        continue;
      }
      card.hidden=!!entry.hidden;
      stacks[entry.column]?.append(card);
    }
    for(const stack of stacks) {
      const list=[...stack.querySelectorAll(".desk-box")];
      list.sort((a,b)=>(config[title(a)]?.index??cards.indexOf(a))-(config[title(b)]?.index??cards.indexOf(b)));
      stack.append(...list);
    }
    const edit=document.createElement("details");
    edit.className="desk-edit";
    edit.innerHTML="<summary>Customise dashboard</summary><div></div>";
    centre.append(edit);
    function controls(){
      const panel=edit.querySelector("div");
      panel.replaceChildren();
      stacks.forEach((stack,column)=>{
        const list=[...stack.querySelectorAll(".desk-box")];
        list.forEach((card,index)=>{
          const row=document.createElement("div");
          const label=title(card);
          row.className="desk-actions";
          row.innerHTML=`<button class="chip sm" aria-pressed="${!card.hidden}">${esc(label)}</button>
            <select class="input" aria-label="Position of ${esc(label)}">${["Centre","Left","Right"].map((name,i)=>`<option value="${i}" ${i===column?"selected":""}>${name}</option>`).join("")}</select>
            <button class="chip sm" aria-label="Move ${esc(label)} earlier" ${!index?"disabled":""}>↑</button>
            <button class="chip sm" aria-label="Move ${esc(label)} later" ${index===list.length-1?"disabled":""}>↓</button>`;
          const [show,up,down]=row.querySelectorAll("button");
          const select=row.querySelector("select");
          function update(){
            for(const [i,col] of stacks.entries()){
              col.querySelectorAll(".desk-box").forEach((x,j)=>config[title(x)]={column:i,index:j,hidden:x.hidden});
            }
            try {localStorage.setItem("orbit-dashboard",JSON.stringify(config));} catch {toast("Changes are temporary.");}
            controls();
          }
          show.onclick=()=>{card.hidden=!card.hidden;update();};
          select.onchange=()=>{stacks[select.value].append(card);update();};
          up.onclick=()=>{list[index-1].before(card);update();};
          down.onclick=()=>{list[index+1].after(card);update();};
          panel.append(row);
        });
      });
      centre.append(edit);
    }
    controls();
  }

  return {overview,subject,pin,arrange};
})();
