// Keep the dashboard preview and the guided session on the same schedule.
(() => {
  const root=document.getElementById("session-root");
  const route="#sessions";
  const panel=document.getElementById("rs-panel");
  const focus=document.getElementById("rs-focus");
  const full=document.getElementById("rs-full");
  let native=false;
  function leaveFocus(){
    if(!focus.open)return;
    focus.close();
    focus.before(panel);
    full.textContent="Full screen";
    full.setAttribute("aria-pressed","false");
    if(native && document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    native=false;
    full.focus({preventScroll:true});
  }
  full.onclick=()=>{
    if(focus.open)return leaveFocus();
    focus.append(panel);
    focus.showModal();
    full.textContent="Exit full screen";
    full.setAttribute("aria-pressed","true");
    full.focus();
    // The modal also works on phones without the Fullscreen API.
    if(document.fullscreenEnabled && !document.fullscreenElement){
      document.documentElement.requestFullscreen().then(()=>{
        native=true;
        if(!focus.open)document.exitFullscreen().catch(()=>{});
      }).catch(()=>{});
    }
  };
  focus.oncancel=e=>{e.preventDefault();leaveFocus();};
  document.addEventListener("fullscreenchange",()=>{
    if(native && !document.fullscreenElement)leaveFocus();
  });
  function syncSessions(){
    if(document.body.dataset.view==="sessions")return mount();
    leaveFocus();
    if(run?.start){stop();$("#rs-pause").textContent="Resume";}
  }
  addEventListener("hashchange",syncSessions);
  function marks(q){
    return (q.est?"Estimated · ":"")+q.m+(q.m===1?" mark":" marks");
  }
  function scheme(q,s){
    const notes=document.createElement("div");
    notes.innerHTML=plainNotes(s);
    const words=text=>new Set(text.toLowerCase().match(/[\p{L}]{4,}/gu)||[]);
    const terms=words(stripHTML(q.ms.join(" ")+" "+q.q));
    const excerpts=[...notes.querySelectorAll(".note-sum, .note-points li, .mx-steps li, .g9 p")]
      .map(node=>node.textContent.trim()).filter(Boolean)
      .map(text=>({text,score:[...words(text)].filter(w=>terms.has(w)).length}))
      .sort((a,b)=>b.score-a.score);
    const points=q.ms.flatMap(line=>/^marks? for:?\s/i.test(line) && !line.includes("<")
      ? line.replace(/^marks? for:?\s*/i,"").split(/;\s+/).filter(Boolean) : [line]);
    return `<div class="rs-scheme"><strong>${marks(q)}</strong> ${esc(q.note||"")}
      <p>${points.length===q.m?"Check for one distinct idea per mark.":"Use these criteria together. A point may cover more than one mark."}</p>
      <ol>${points.map(line=>`<li>${line}</li>`).join("")}</ol>
      ${excerpts.length?`<aside><b>From your notes · ${esc(s.name)}</b><p>${esc(excerpts[0].text)}</p></aside>`:""}
      <details><summary>Read subtopic notes</summary>${plainNotes(s)}</details></div>`;
  }

  const $=sel=>root.querySelector(sel);
  const button=(id,text)=>'<button type="button" data-run="'+id+'">'+esc(text)+'</button>';
  const option=(id,text)=>'<option value="'+esc(String(id))+'">'+esc(text)+'</option>';
  function split(key,min){
    const r=syl.ratings[key];
    const notes=r==="green"?0:Math.max(1,Math.floor(min*(r==="red" ? .45 : .2)));
    const cards=Math.max(1,Math.floor(min*(r==="green" ? .15 : .3)));
    const blocks=[["Notes",notes],["Flashcards",cards],["Questions",min-notes-cards-1],["Review",1]];
    if(!r) blocks.unshift(blocks.splice(1,1)[0]);
    return blocks.filter(([,n])=>n>0);
  }
  let pending,run,clock;
  function open(item){
    if(run?.saving)return;
    if(run && !confirm("Leave the current session without logging it?"))return;
    stop();
    run=null;
    pending=item;
    if(location.hash===route) mount();
    else location.hash=route;
  }
  window.orbitSessions={open,mount,split,marks,scheme};
  document.addEventListener("click",e=>{
    const key=e.target.closest("[data-revise]")?.dataset.revise;
    if(key)open(orbitUpcoming().find(x=>x.key===key)||{key,min:25});
  });
  function mount(){
    if(run)return;
    const plan=orbitUpcoming();
    const initial=pending||plan[0];
    pending=null;
    root.innerHTML=`<h2>Build a session</h2>
      <form><div class="session-fields"><label>Revise from<select id="rs-source">
      ${plan.length?option("plan","My revision plan"):""}${SUBJECTS.map(d=>option(d.view,d.title)).join("")}</select></label>
      <label>Focus<select id="rs-topic"></select></label>
      <label>Minutes<input id="rs-min" type="number" min="5" max="180" required value="${initial?.min||25}"></label></div>
      <div id="rs-preview" aria-live="polite"></div><button class="primary">Start session</button> <a href="#plan">${plan.length?"View":"Edit"} revision plan</a></form>
      <details><summary>How Orbit chooses activities</summary>
      <p>Red gives you more time to work through notes. Amber mixes recall and practice. Green focuses on questions. Unrated topics start with a memory check. Rate yourself again after checking the answers.</p>
      <p>The plan spaces reviews out. Sessions use <a href="https://doi.org/10.1111/j.1467-9280.2006.01693.x">retrieval practice</a> and <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1">spaced study</a>. The minute splits are Orbit’s estimates.</p></details>`;
    const source=$("#rs-source"),topic=$("#rs-topic"),minutes=$("#rs-min");
    const planned=()=>source.value==="plan";
    let ranked,steps,item;
    function populate(){
      const def=SUBJECTS.find(d=>d.view===source.value);
      ranked=def?reviseNext(ALL_SUBS.length).filter(p=>p.def===def).map(p=>p.s):[];
      topic.innerHTML=planned()?plan.map(x=>option(x.id,x.id.slice(0,10)+" · "+x.title+" · "+x.topic)).join(""):
        option("auto","Recommended mix")+def.subs.map(s=>option(s.key,s.topic.name+" · "+s.name)).join("");
    }
    function preview(reset){
      item=planned()?plan.find(p=>p.id===topic.value):null;
      if(reset && item)minutes.value=item.min;
      const min=minutes.valueAsNumber;
      const box=$("#rs-preview");
      if(!minutes.validity.valid){box.textContent="Choose 5–180 whole minutes.";return;}
      const key=item?item.key:topic.value;
      const paper=item?.kind==="paper";
      const topics=paper?[null]:key==="auto"?ranked.slice(0,Math.max(1,Math.min(6,Math.floor(min/12)))):[subByKey(key)];
      steps=[];
      box.innerHTML=topics.map((s,i)=>{
        const n=Math.floor(min/topics.length)+Number(i<min%topics.length);
        const blocks=paper?[["Past paper",n-Math.ceil(n*.2)],["Mark paper",Math.ceil(n*.2)]]:split(s.key,n);
        blocks.forEach(([name,time])=>steps.push({s,name,time}));
        return `<section><b>${esc(s?s.name:item.topic)}</b><small>${s?RAG_LABEL[syl.ratings[s.key]]||"Unrated":"Vault"} · ${n} min</small><div class="rs-track">${blocks.map(([name,time])=>`<span>${name} <strong>${time}m</strong></span>`).join("")}</div></section>`;
      }).join("");
    }
    if(initial)source.value=initial.id?"plan":subByKey(initial.key).topic.def.view;
    populate();
    if(initial)topic.value=initial.id||initial.key;
    preview(false);
    source.onchange=()=>{populate();preview(true);};
    topic.onchange=()=>preview(true);
    minutes.oninput=()=>preview(false);
    $("form").onsubmit=async e=>{
      e.preventDefault();
      if(run)return;
      const current=run={steps,item,i:0,elapsed:0,ratings:{}};
      root.textContent="Preparing your session…";
      try{
        if(steps[0].s)await loadNotes([steps[0].s.topic.def.view]);
        if(run===current)show();
      }catch(err){
        if(run===current){run=null;mount();toast("Couldn’t load the material. Try again.");}
      }
    };
  }
  function stop(){
    clearInterval(clock);
    if(run?.start){run.elapsed+=Date.now()-run.start;run.start=0;}
  }
  function resume(){
    run.start=Date.now();
    function tick(){
      const left=Math.ceil((run.limit-run.elapsed-Date.now()+run.start)/1000);
      $("#rs-time").textContent=left>0?Math.floor(left/60)+":"+String(left%60).padStart(2,"0"):"Time to move on";
      if(left<=0){stop();$("#rs-pause").hidden=true;}
    }
    clock=setInterval(tick,500);
    tick();
  }
  function show(){
    const {steps,i,item}=run,{s,name,time}=steps[i];
    run.limit=run.elapsed+time*60000;
    root.innerHTML=`<header><b>Step ${i+1} of ${steps.length} · ${name}</b><strong id="rs-time"></strong><button id="rs-pause" data-run="pause">Pause</button>${button("end","Exit")}</header>
      <progress max="${steps.length}" value="${i+1}"></progress><h2>${esc(s?s.name:item.topic)}</h2>
      <article></article><footer>${button("next",i===steps.length-1?"Finish session":"Next · "+steps[i+1].name)}</footer>`;
    const box=$("article");
    if(!s){
      box.innerHTML='<p>'+esc(item.title)+' · '+(i?"Check each answer against the mark scheme and note the marks you missed.":"Open the planned paper and attempt it under timed conditions.")+'</p><a target="_blank" rel="noopener" href="#vault">Open Vault in a new tab ↗</a>';
      const number=item.topic.match(/paper\s*(\d+)/i)?.[1];
      orbitVault.loadIndex().then(index=>{
        if(!box.isConnected || !index)return;
        const papers=index.filter(m=>m.subject===item.subject && (!number || String(m.paperNum||m.paper?.match(/\d+/)?.[0])===number));
        for(const paper of papers.slice(0,5)){
          const a=document.createElement("a");
          a.target="_blank";
          a.rel="noopener";
          a.href="#vault/paper/"+encodeURIComponent(paper.id);
          a.textContent=[paper.paper,paper.board,paper.tier,paper.series,paper.year].filter(Boolean).join(" · ")+" ↗";
          box.append(document.createElement("br"),a);
        }
      }).catch(()=>{}); // The library link remains available if the index is offline.
    }
    else if(name==="Notes")box.innerHTML='<p>Read one section, look away and explain it in your own words.</p>'+plainNotes(s);
    else if(name==="Review")box.innerHTML='<p>Could you answer without looking? Update your confidence.</p>'+["red","amber","green"].map(r=>button(r,RAG_LABEL[r])).join("");
    else {
      const recall=name==="Flashcards";
      const cards=recall?buildCards().filter(c=>c.subKeys.includes(s.key)):[];
      cards.sort((a,b) => (cardDue(a)||todayISO()).localeCompare(cardDue(b)||todayISO()));
      if(recall && !cards.length){
        const notes=document.createElement("div");
        notes.innerHTML=plainNotes(s);
        for(const heading of notes.querySelectorAll("h3")){
          const body=heading.nextElementSibling;
          if(body?.textContent.trim())cards.push({front:s.name+" · "+heading.textContent+". What can you recall?",back:body.innerText||body.textContent,why:""});
        }
        if(!cards.length)cards.push({front:"Explain "+s.name+" without looking.",back:notes.querySelector("p")?.textContent||notes.textContent,why:""});
      }
      const bank=recall?[]:orbitPractice.fullBank(s).slice().sort((a,b)=>syl.ratings[s.key]==="green"?b.m-a.m:a.m-b.m);
      let j=0;
      function draw(){
        const card=cards[j],q=bank[j];
        if(!card && !q){
          const notes=document.createElement("div");
          notes.innerHTML=plainNotes(s);
          const ideas=[...notes.querySelectorAll(".note-points li, .mx-steps li")].slice(0,3);
          const ms=(ideas.length?ideas:[notes.querySelector(".note-sum")||notes]).map(n=>esc(n.textContent.trim()));
          bank.push({q:"Recall "+ms.length+" key "+(ms.length===1?"point":"points")+" about "+esc(s.name)+".",ms,m:ms.length,est:true});
          return draw();
        }
        const prompt=card?esc(card.front):q.q;
        const answer=card?esc(card.back+" "+card.why):scheme(q,s);
        const graded=card && card.id;
        const count=cards.length||bank.length||1;
        box.innerHTML=`<small>${j+1} / ${count} · Try from memory ${q?`<strong class="rs-marks">${marks(q)}</strong>`:""}</small><div>${prompt}</div>${graded?recallChoices(makeQuestion(card)):""}
        <textarea rows="${recall?2:5}" aria-label="Your answer"></textarea>
        <details><summary>${recall?"Reveal answer":"Check mark scheme"}</summary>${answer}
        <p>Cover the answer and retry anything you missed.</p>${graded?button("again","Again")+button("got","Got it"):count>1?button("more",j+1<count?"Another":"Repeat set"):""}</details>`;
        if(graded){
          for(const b of box.querySelectorAll("[data-run]")) b.onclick=()=>{
            const right=b.dataset.run==="got";
            setBox(card,right);
            if(!right)cards.splice(Math.min(j+4,count),0,card);
            if(++j<cards.length)draw();
            else box.textContent="Set complete. Move on when ready.";
          };
        }
        const more=box.querySelector("button[data-run=more]");
        if(more)more.onclick=()=>{j=(j+1)%count;draw();};
      }
      draw();
    }
    root.scrollIntoView({block:"start"});
    if(document.body.dataset.view==="sessions")resume();
    else $("#rs-pause").textContent="Resume";
  }
  root.addEventListener("click",async e=>{
    const b=e.target.closest("[data-run]"),k=b?.dataset.run;
    if(!k||!run||run.saving)return;
    if(k==="end"){
      if(confirm("Exit without logging this session?")){stop();run=null;mount();}
    }else if(k==="pause"){
      if(run.start){stop();b.textContent="Resume";}
      else{resume();b.textContent="Pause";}
    }else if(["red","amber","green"].includes(k)){
      run.ratings[run.steps[run.i].s.key]=k;
      $("article").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    }else if(k==="next"){
      stop();
      if(run.i+1<run.steps.length){run.i++;show();return;}
      const {steps,ratings,item}=run;
      const minutes=Math.round(run.elapsed/60000);
      const topics=steps.filter(x=>x.name==="Review").map(x=>x.s);
      const subject=item?.subject||topics[0].topic.def.subject||topics[0].topic.def.title;
      run.saving=true;
      b.disabled=true;
      try{
        if(minutes)await addSession({date:todayISO(),subject,topic:topics.map(s=>s.name).join(", ")||item.topic,
          minutes,rag:topics.length===1?ratings[topics[0].key]||"":"",note:"Guided session",createdAt:Date.now(),planId:item?.id||""});
      }catch{
        run.saving=false;b.disabled=false;toast("Couldn’t log your session. Try again.");return;
      }
      Object.entries(ratings).forEach(([key,r])=>setRating(key,r));
      if(item && minutes)orbitFinishPlan(item.id);
      run=null;
      root.innerHTML='<h2>Session complete</h2><p>'+esc(subject)+' · '+minutes+' min logged</p>'+button("new","New session")+' <a href="#plan">View plan</a>';
      $("button").onclick=mount;
    }
  });
  syncSessions();
})();
