// Orbit Studio shares the grade, calendar, practice and review stores with the main app.
(() => {
  const tabs = window.orbitCommands = ["Readiness","Tutor","Blurting","Mistake Bank","Rescue","Weekly report","Appearance"];
  SEARCH_IX = null;
  const page=document.getElementById("view-studio");
  const dlg=document.getElementById("studio");
  const modal=document.createElement("dialog");
  modal.id="topic-tutor";
  modal.setAttribute("aria-label","Topic tutor");
  document.body.append(modal);
  const pathFor = name => name==="Readiness" ? "#studio" : "#studio/"+name.toLowerCase().replaceAll(" ","-");
  const restore = document.createElement("button");
  restore.id="exit-quiet";
  restore.textContent="Show navigation";
  restore.onclick=()=>{prefs.quiet=false;apply();};
  document.body.append(restore);
  const prefs = {};
  try { Object.assign(prefs, JSON.parse(localStorage.getItem("studio-look"))); } catch {}
  let catalogue;
  document.getElementById("nav-q").addEventListener("focus", async()=>{
    if(catalogue) return;
    catalogue=await orbitVault.loadIndex();
    if(!catalogue) return;
    window.orbitPaperSearch=catalogue.map(m=>({
      kind:"Paper", title:[m.subject,m.paper,m.series].join(" "), meta:[m.title,m.board,m.year].join(" "),
      text:m.parts.map(p=>p.text).join(" "), tab:"vault/paper/"+encodeURIComponent(m.id)
    }));
    SEARCH_IX=null;
    if(document.activeElement===qInput && qInput.value) renderSearch();
  });
  const apply = () => {
    document.documentElement.dataset.sky = prefs.sky || "Day";
    restore.hidden=!prefs.quiet;
    document.body.classList.toggle("quiet-study",!!prefs.quiet);
    try {localStorage.setItem("studio-look",JSON.stringify(prefs));} catch {}
  };
  apply();
  let focused=false;
  let tab, def, sub, generation = 0, level = 1, question, plan, subjectOnly = false;
  const btn = (id,label) => '<button data-do="'+id+'">'+esc(label)+'</button>';
  const topicButton = s => '<button data-topic="'+esc(s.key)+'">'+esc(s.name)+'</button>';
  const subject = () => def.subject || def.title;
  const ranked = () => reviseNext(ALL_SUBS.length).filter(p=>p.def === def);
  const open = window.orbitStudio = (name="Readiness", id, key, notesOnly=false) => {
    focused=notesOnly;

    def = SUBJECTS.find(d=>d.id===id || d.view===location.hash.slice(1) && !id) || def || SUBJECTS[0];
    sub = def.subs.find(s=>s.key===key) || ranked()[0]?.s || def.subs[0];
    subjectOnly = !!id;
    if(focused){
      modal.append(dlg);
      modal.showModal();
    } else {
      if(modal.open) modal.close();
      page.append(dlg);
      if(location.hash!==pathFor(name)) {
        location.hash=pathFor(name);
        return;
      }
    }
    draw(name);
  };

  document.addEventListener("click",e=>{
    const s = subByKey(e.target.closest("[data-tutor]")?.dataset.tutor);
    if (s) open("Tutor",s.topic.def.id,s.key,true);
  });
  modal.addEventListener("close",()=>{
    if(!modal.contains(dlg))return;
    generation++;
    dlg.replaceChildren();
    page.append(dlg);
  });
  modal.addEventListener("keydown",e=>e.stopPropagation());
  const content = () => dlg.querySelector("article");
  function draw(name) {
    tab = name;
    const token = ++generation;
    if(focused){
      dlg.innerHTML=`<header><strong>Tutor</strong>${btn("close","Close")}</header>
        <small>${esc(def.title)} · ${esc(sub.topic.name)}</small>
        <h2>${esc(sub.name)}</h2><article>Loading notes…</article>`;
      dlg.scrollTop=0;
      loadNotes([def.view]).then(()=>{
        if(token!==generation)return;
        content().innerHTML=questionBox();
        dlg.querySelector("textarea").focus();
      });
      return;
    }
    dlg.innerHTML = `<nav aria-label="Studio tools">${tabs.map(t=>`<button data-tab="${t}" aria-pressed="${t===tab}">${t}</button>`).join("")}</nav>
      <section><h2>${tab}</h2>${["Appearance","Weekly report"].includes(tab)?"":`<select aria-label="Subject" id="st-sub">${SUBJECTS.map(d=>`<option value="${d.id}" ${d===def?"selected":""}>${esc(d.title)}</option>`).join("")}</select>`}</section><article></article>`;
    dlg.scrollTop=0;
    if (tab==="Readiness") {
      readiness();
      if(!notesReady(def.view)) loadNotes([def.view]).then(()=>{if(token===generation) readiness();});
      return;
    }
    if (tab==="Weekly report") return weekly();
    if (tab==="Rescue") return rescue();
    if (tab==="Appearance") {
      content().innerHTML = `<h3>Wallpaper</h3>${["Day","Aurora","Midnight"].map(t=>`<button data-sky="${t}" aria-pressed="${document.documentElement.dataset.sky===t}">${t}</button>`).join("")}
        <h3>Distraction-free study</h3><p>Hide the navigation and quick tools. Select Show navigation to restore them.</p>${btn("quiet",prefs.quiet?"Restore navigation":"Hide navigation")}
        <h3>Today widgets</h3><p>Drag widgets on Today to reorder them, or use the arrow buttons. Use the size control to switch between compact and expanded.</p>`;
      return;
    }
    content().textContent="Loading study material…";
    loadNotes([def.view]).then(async()=>{
      if (token!==generation) return;
      if(tab==="Mistake Bank"){
        await orbitVault.loadIndex();
        if(token===generation) mistakes();
      } else tutor();
    });
  }
  // An illustrative decay curve, anchored to the actual review intervals of seen cards.
  function curve(){
    const studied=buildCards().filter(c=>c.defId===def.id && syl.srs[c.id]);
    if(!studied.length) return "<p>Review some flashcards to see an estimated forgetting curve.</p>";
    const days=[0,1,3,7,14,30];
    const values=days.map(n=>Math.round(100*studied.reduce((sum,c)=>{
      const interval=Math.max(1,SRS_GAP[boxOf(c)]||1);
      const elapsed=Math.max(0,interval+daysBetween(syl.srs[c.id],todayISO()));
      return sum+Math.pow(.8,(elapsed+n)/interval);
    },0)/studied.length));
    return `<h3>Forgetting curve</h3><p>Illustrative recall if you stop reviewing. Assumes 80% retention at each scheduled interval.</p>
      <svg viewBox="0 0 310 105" role="img" aria-label="Estimated recall over thirty days">
      <polyline points="${values.map((v,i)=>(20+i*54)+","+(80-v*.65)).join(" ")}" fill="none" stroke="var(--accent)" stroke-width="3"/>
      ${values.map((v,i)=>`<g text-anchor="middle" fill="currentColor" font-size="10"><text x="${20+i*54}" y="${74-v*.65}">${v}%</text><text x="${20+i*54}" y="98">${days[i]}d</text></g>`).join("")}</svg>`;
  }
  function readiness(){
    const marks=orbitPracticeMarks(), c=ragCounts(def.subs);
    let got=0,total=0;
    for(const s of def.subs){const r=marks.get(s.key); if(r){got+=r.got;total+=r.total;}}
    const quiz=total?Math.round(100*got/total):null;
    const signals=[c.rated?c.score:null,quiz].filter(x=>x!=null);
    const score=signals.length?Math.round(signals.reduce((a,b)=>a+b)/signals.length):null;
    const results=resultsFor(subject()).filter(x=>x.kind!=="predicted").slice(-6);
    const target=targetFor(subject()), picks=ranked().slice(0,4);
    const due=buildCards().filter(x=>x.defId===def.id && isDueCard(x)).length;
    content().innerHTML=`<div class="st-banner"><b>${score===null?"—":score+"%"}</b> Estimated readiness
      <p>${c.rated} of ${def.subs.length} topics rated · ${total?got+"/"+total+" marks in 28 days":"No recent practice marks"}</p></div>
      <p>Average of available subject confidence and recent practice percentage. Limited coverage makes this less reliable. This is a study guide, not an exam prediction.</p>
      <h3>Grade trajectory · target ${target??"unset"}</h3>
      ${results.length?results.map(r=>`<div class="st-grade"><span>${esc(r.date)} · ${esc(r.kind)}</span><meter min="0" max="9" value="${+r.grade}"></meter><b>${esc(String(r.grade))}</b></div>`).join(""):"<p>Log your first mock to start tracking progress.</p>"}
      ${btn("grades","Log results")}${btn("mock","Plan from mocks")}
      <h3>Next revision</h3>${picks.map(p=>`<section>${topicButton(p.s)}<small>${p.quiz!=null?p.quiz+"% practice":RAG_LABEL[syl.ratings[p.s.key]]||"Unrated"} · ${p.misses} missed</small></section>`).join("")}
      ${curve()}<p>${due} cards due in loaded material</p>${btn("subject","Open "+def.title)}${btn("cards","Spaced review")}`;
  }
  function weekly(){
    const today=todayISO(), days=Array.from({length:7},(_,i)=>addDays(today,i-6));
    const sum=n=>days.reduce((v,d)=>v+minutesOn(addDays(d,n)),0);
    const group=new Map();
    for(const s of store.sessions.filter(x=>days.includes(x.date))) group.set(s.subject,(group.get(s.subject)||0)+s.minutes);
    const signals=orbitPracticeMarks();
    const scored=ALL_SUBS.filter(s=>signals.has(s.key)).map(s=>{
      const m=signals.get(s.key);
      return {s,pct:Math.round(100*m.got/m.total)};
    }).sort((a,b)=>b.pct-a.pct);
    const list=[...group].sort((a,b)=>b[1]-a[1]);
    content().innerHTML=`<div class="st-banner"><b>${fmtTime(sum(0))}</b> Last seven days<p>Previous seven days · ${fmtTime(sum(-7))}</p></div>
      ${list.map(([s,m])=>`<section>${esc(s)}<meter max="${sum(0)||1}" value="${m}"></meter>${fmtTime(m)}</section>`).join("")}
      ${scored.length?`<h3>Strongest recent practice · 28 days</h3>${scored.slice(0,3).map(p=>`<section>${topicButton(p.s)}<b>${p.pct}%</b></section>`).join("")}`:""}
      <h3>Where to focus</h3>${reviseNext(4).map(p=>`<section>${esc(p.def.title)}${topicButton(p.s)}</section>`).join("")}
      <h3>Upcoming exams</h3>${EXAMS.filter(e=>e.end>new Date()).slice(0,3).map(e=>`<p>${esc(e.subject)} · ${esc(e.paper)} · ${iso(e.start)}</p>`).join("")||"No exams scheduled."}`;
  }
  function rescue(){
    const today=todayISO();
    const mocks=resultsFor(subject()).filter(r=>r.kind==="mock"), mock=mocks.at(-1);
    const gap=mock?Math.max(0,(targetFor(subject())??mock.grade)-mock.grade):0;
    const picks=reviseNext(ALL_SUBS.length).filter(p=>!subjectOnly||p.def===def);
    plan=[];
    const used=new Set();
    for(let i=0;i<14 && plan.length<Math.min(7,4+Math.ceil(gap));i++){
      const date=addDays(today,i);
      if(eventsOn(date).some(e=>["revision","exam","mock"].includes(e.type)) || EXAMS.some(e=>iso(e.start)===date)) continue;
      const pick=picks.find(p=>!used.has(p.s.key) && (p.days==null || p.days>=i));
      if(!pick) continue;
      used.add(pick.s.key);
      plan.push({date,subject:pick.def.subject||pick.def.title,title:("25 min · "+pick.s.name).slice(0,100),type:"revision",time:""});
    }
    content().innerHTML=`${btn("scope",subjectOnly?"Include all subjects":"Only "+def.title)}
      <p>${subjectOnly&&mock?"Latest mock grade "+esc(String(mock.grade))+" · target "+(targetFor(subject())??"unset")+". ":""}One 25-minute session per free day. Prioritises weak topics and upcoming exams, skipping scheduled revision and exam days.</p>
      ${plan.map(x=>`<section><small>${x.date} · ${esc(x.subject)}</small><b>${esc(x.title)}</b></section>`).join("")}
      ${plan.length?btn("schedule","Add to calendar"):"No free days in the next fortnight."}`;
  }
  function mistakes(){
    const missed=missCards(def.id);
    const dropped=new Set(Object.keys(orbitPractice.derived(def).redo));
    const topics=def.subs.filter(s=>orbitPractice.bankFor(s).some(q=>dropped.has(q.id)));
    const hits=orbitVault.test.redoHits("all").filter(h=>h.m.subject===subject());
    content().innerHTML=`<h3>Recall · ${missed.length}</h3>${missed.length?btn("mistakes","Retry missed cards"):"No missed cards."}
      <h3>Practice · ${topics.length} topics</h3>${topics.length && def.el.panes.practice ? btn("dropped","Retry dropped marks"):""}${topics.map(topicButton).join("")||"No outstanding marked questions."}
      <h3>Vault · ${hits.length} questions</h3>${hits.length?btn("redo","Make a paper from lost marks"):"No completed catalogue papers with lost marks."}`;
  }
  function questionBox(){return `      <h3>Ask about this topic</h3><textarea rows="2" aria-label="Tutor question" placeholder="What should I remember?"></textarea>
      ${btn("ask","Find explanation")}<p id="st-feedback" aria-live="polite">Uses your notes. On-device AI runs when available.</p>
`;}
  // Build the search index on the first typed query, then reuse it across subjects.
  const cleanTopic = text => norm(text).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  let topicIndex;
  function findTopics(query) {
    if (!query) return def.subs;
    topicIndex ??= ALL_SUBS.map(item => ({
      item,
      name: cleanTopic(item.name),
      topic: cleanTopic(item.topic.name),
      text: cleanTopic([item.name, item.topic.name, item.group, item.topic.def.title, item.topic.paper.num].join(" "))
    }));
    const terms = query.split(" ");
    function score({item, name, topic}) {
      const boost = item.topic.def === def ? 2 : 0;
      if (name === query) return 10 + boost;
      if (name.startsWith(query)) return 7 + boost;
      if (name.includes(query)) return 5 + boost;
      return (topic.includes(query) ? 3 : 0) + boost;
    }
    return topicIndex.filter(row => terms.every(term => row.text.includes(term)))
      .sort((a, b) => score(b) - score(a))
      .map(row => row.item);
  }

  function bindTopicSearch(){
    const input=dlg.querySelector("#st-topic"), list=dlg.querySelector("#st-matches");
    const status=dlg.querySelector("#st-count");
    let matches=[], active=-1;
    function closeList(){
      list.hidden=true;
      list.replaceChildren();
      input.setAttribute("aria-expanded","false");
      input.removeAttribute("aria-activedescendant");
      status.textContent="";
      input.value="";
      active=-1;
    }
    function highlight(i){
      if(!matches.length)return;
      list.children[active]?.setAttribute("aria-selected","false");
      active=(i+matches.length)%matches.length;
      const row=list.children[active];
      row.setAttribute("aria-selected","true");
      input.setAttribute("aria-activedescendant",row.id);
      list.scrollTop=Math.max(0,row.offsetTop-(list.clientHeight-row.offsetHeight)/2);
    }
    function show(){
      const q = cleanTopic(input.value);
      matches = findTopics(q);
      list.innerHTML=matches.map((s,i)=>`<div role="option" aria-selected="false" id="st-match-${i}" data-index="${i}"><strong>${esc(s.name)}</strong><small>${esc(s.topic.def.title)} · ${esc(s.topic.name)} · ${esc(s.group)}</small></div>`).join("");
      status.textContent=matches.length ? matches.length+" topic"+(matches.length===1?"":"s") : "No topics found. Try a shorter search.";
      list.hidden=!matches.length;
      input.setAttribute("aria-expanded",String(!list.hidden));
      input.removeAttribute("aria-activedescendant");
      active=-1;
      highlight(q?0:Math.max(0,matches.indexOf(sub)));
    }
    function select(i){
      const chosen=matches[i];
      if(!chosen)return;
      closeList();
      if(chosen.key===sub.key)return;
      open(tab,chosen.topic.def.id,chosen.key);
    }
    input.onfocus=show;
    input.onclick=()=>{if(list.hidden)show();};
    input.oninput=show;
    input.onblur=closeList;
    list.onmousedown=e=>e.preventDefault();
    list.onclick=e=>{
      const row=e.target.closest("[data-index]");
      if(row)select(+row.dataset.index);
    };
    input.onkeydown=e=>{
      if(e.isComposing)return;
      if(!["Escape","ArrowDown","ArrowUp","Enter"].includes(e.key))return;
      e.preventDefault();
      e.stopPropagation();
      if(e.key==="Escape"){closeList();input.blur();return;}
      if(list.hidden){show();return;}
      if(e.key==="Enter")select(active);
      else highlight(active+(e.key==="ArrowDown"?1:-1));
    };
  }
  function tutor(){
    const blurt=tab==="Blurting";
    const previous=orbitPracticeMarks().get(sub.key);
    level=previous?Math.round(2*previous.got/previous.total):1;
    content().innerHTML=`<div class="topic-picker">
      <input id="st-topic" type="search" role="combobox" autocomplete="off" aria-label="Search topics across all subjects" aria-autocomplete="list" aria-controls="st-matches" aria-expanded="false" placeholder="Search topics across all subjects">
      <small id="st-count" role="status"></small>
      <div id="st-matches" role="listbox" aria-label="Topics" hidden></div>
      </div>
      <h3 id="st-current">${esc(sub.name)}</h3><p>${esc(sub.topic.name)} · ${esc(sub.group)}</p>
      ${blurt?`<p>Write everything you remember about ${esc(sub.name)} before checking the notes.</p><textarea aria-label="Recall draft" rows="7"></textarea>${btn("compare","Compare with notes")}<div id="st-feedback"></div>`:
      `<div class="st-summary">${plainNotes(sub).split("</p>")[0].replace(/^.*?<p[^>]*>/,"")}</div>
      ${btn("notes","Full notes")}${btn("blurt","Try blurting")}
      ${questionBox()}
      <div id="st-quiz"></div>`}`;
    bindTopicSearch();
    if(!blurt) nextQuestion();
  }
  const notes=()=>stripHTML(plainNotes(sub)).replace(/\s+/g," ");
  const terms=t=>new Set(t.toLowerCase().match(/[\p{L}\d]{4,}/gu)||[]);
  async function explain(){
    const field=dlg.querySelector("textarea"), output=dlg.querySelector("#st-feedback");
    const text=field.value.trim(); if(!text){field.focus();return;}
    const source=notes(), words=terms(text);
    const nodes=document.createElement("div"); nodes.innerHTML=plainNotes(sub);
    const lines=[...nodes.querySelectorAll("li,p")].map(el=>el.textContent.trim()).filter(Boolean);
    const matches=line=>[...terms(line)].filter(w=>words.has(w)).length;
    if(tab==="Blurting"){
      const gaps=lines.filter(line=>matches(line)<1).slice(0,5);
      output.innerHTML="<h3>Check these points</h3><p>Keyword comparison only. Check your meaning against the notes.</p>"+gaps.map(l=>"<p>"+esc(l)+"</p>").join("")+"<details><summary>Full notes</summary>"+plainNotes(sub)+"</details>";
      return;
    }
    output.textContent="Looking up your notes…";
    let model;
    try{
      if(!window.LanguageModel || await LanguageModel.availability()!=="available") throw Error();
      model=await LanguageModel.create();
      output.textContent="On-device AI · Verify with your notes. "+await model.prompt("Explain this GCSE question briefly using only the supplied notes. If absent say so. Notes: "+source.slice(0,3500)+" Question: "+text.slice(0,500));
    }catch{
      const best=/what should i remember|summari[sz]e|key points/i.test(text)?lines.slice(0,3):lines.sort((a,b)=>matches(b)-matches(a)).filter(matches).slice(0,3);
      output.textContent="Notes lookup · "+(best.join(" ")||"No close match. Try a term from the notes.");
    }finally{model?.destroy();}
  }
  function nextQuestion(){
    const bank=orbitPractice.fullBank(sub).sort((a,b)=>a.m-b.m);
    const options=bank.filter(q=>q!==question && q.q!==question?.q);
    const pool=options.length?options:bank;
    question=pool[Math.round((pool.length-1)*level/2)];
    if(!question)return;
    dlg.querySelector("#st-quiz").innerHTML=`<h3>Adaptive practice · ${question.m} marks</h3>${question.q}
      <textarea aria-label="Practice response" rows="3"></textarea><details><summary>Check your answer</summary>${question.ms.join("<br>")}<p>How did you do?</p>${btn("wrong","Try easier")}${btn("right","Try harder")}</details>`;
  }
  dlg.onchange=e=>{
    if(e.target.id==="st-sub") open(tab,e.target.value);
  };
  dlg.onclick=async e=>{
    const b=e.target.closest("button");if(!b)return;
    const d=b.dataset,k=d.do;
    if(d.tab){location.hash=pathFor(d.tab);return;}
    if(d.topic){const s=subByKey(d.topic);return open("Tutor",s.topic.def.id,s.key);}
    if(d.sky){prefs.sky=d.sky;apply();return draw(tab);}
    if(k==="quiet"){prefs.quiet=!prefs.quiet;apply();return draw(tab);}
    if(k==="ask"||k==="compare")return explain();
    if(k==="blurt")return open("Blurting",def.id,sub.key);
    if(k==="scope"){subjectOnly=!subjectOnly;return rescue();}
    if(k==="mock"){return open("Rescue",def.id);}
    if(k==="right"||k==="wrong"){level=Math.max(0,Math.min(2,level+(k==="right"?1:-1)));return nextQuestion();}
    if(k==="schedule"){
      b.disabled=true;
      try{
        for(const x of plan) if(!eventsOn(x.date).some(y=>y.title===x.title)) await addEvent({...x,createdAt:Date.now()});
        location.hash="calendar";
      }catch{b.disabled=false;b.textContent="Check calendar and retry remaining days";}
      return;
    }
    if(k==="close")return modal.close();
    if(k==="subject"||k==="dropped"){
      location.hash=def.view;
      route();
      if(def.ui.detailKey) closeSubjectDetail(def);
      if(k==="dropped"){
        setSeg(def,"practice");
        def.el.panes.practice.querySelector("[data-pq-redo]")?.click();
      }
    }
    if(k==="notes")goToSub(sub.key);
    if(k==="grades")location.hash="grades";
    if(k==="redo")location.hash="vault/redo/"+encodeURIComponent(subject());
    if(k==="cards"||k==="mistakes") {await loadNotes([def.view]); startStudy((k==="cards"?"subject:":"miss:")+def.id,"cards",k==="cards"?"due":"all");}
  };
  function syncPage(){
    if(modal.open)modal.close();
    if(document.body.dataset.view!=="studio"){
      generation++;
      dlg.replaceChildren();
      return;
    }
    focused=false;
    page.append(dlg);
    def ||= SUBJECTS[0];
    sub ||= ranked()[0]?.s || def.subs[0];
    draw(tabs.find(t=>pathFor(t)===location.hash)||"Readiness");
  }
  addEventListener("hashchange",syncPage);
  syncPage();
})();
