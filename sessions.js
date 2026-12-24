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
    full.title=full.textContent="Full screen";
    full.setAttribute("aria-pressed","false");
    if(native && document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    native=false;
    full.focus({preventScroll:true});
  }
  full.onclick=()=>{
    if(focus.open)return leaveFocus();
    focus.append(panel);
    focus.showModal();
    full.title=full.textContent="Exit full screen";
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
  const activities=["Flashcards","Notes","Questions","Correct","Review"];
  function stepsFor(s,min){
    if(!s){
      const marking=Math.ceil(min*.2);
      return [{name:"Past paper",time:min-marking},{name:"Mark paper",time:marking}];
    }
    return methodGuide(s,min,syl.ratings[s.key]).map((g,i)=>({
      s,hardFirst:syl.ratings[s.key]==='green',name:activities[i],time:g.min,title:g.title,task:g.task,hint:g.hint
    }));
  }
  function split(key,min){
    return stepsFor(subByKey(key),min).map(x=>[x.title||x.name,x.time]);
  }
  let pending,run,clock,auto=false;
  function open(item,immediate=false){
    if(run?.saving)return;
    if(run && item?.id && run.item?.id===item.id){
      location.hash=route;
      return;
    }
    if(run && !confirm("Leave the current session without logging it?"))return;
    stop();
    run=null;
    remember();
    pending=item;
    auto=immediate && !!item;
    if(location.hash===route) mount();
    else location.hash=route;
  }
  const start=item=>open(item,true);
  window.orbitSessions={open,start,mount,split,marks,scheme,clearDraft(){
    stop();run=null;remember();storageKey=null;
  }};
  // Save only a small tab-local checkpoint, never the notes or the syllabus object graph.
  let storageKey;
  function remember(){
    if(!storageKey)return;
    try{
      if(!run){sessionStorage.removeItem(storageKey);return;}
      const steps=run.steps.map(({s,...step})=>({...step,key:s?.key}));
      sessionStorage.setItem(storageKey,JSON.stringify({...run,steps,start:0,saving:false}));
    }catch{}
  }
  addEventListener("pagehide",()=>{
    if(run?.start){stop();$("#rs-pause").textContent="Resume";}
    remember();
  });
  async function restore(){
    try{
      const user=await orbitStore.use("user");
      storageKey="orbit-method:"+await user.id();
      if(run){remember();return;}
      const saved=JSON.parse(sessionStorage.getItem(storageKey));
      if(!saved)return;
      const steps=saved.steps.map(step=>({...step,s:subByKey(step.key)}));
      if(steps.some(step=>step.key&&!step.s))return;
      await loadNotes(steps.filter(x=>x.s).map(x=>x.s.topic.def.view));
      if(!run && !pending){run={...saved,steps};show(true);}
    }catch{}
  }
  document.addEventListener("click",e=>{
    const key=e.target.closest("[data-revise]")?.dataset.revise;
    if(key)open(orbitUpcoming().find(x=>x.key===key)||{key,min:25});
  });
  function mount(){
    if(run)return;
    panel.querySelector(".mt-top").append(full);
    const plan=orbitUpcoming().slice();
    const immediate=auto;
    auto=false;
    const initial=pending||plan[0];
    if(initial?.id&&!plan.some(x=>x.id===initial.id))plan.unshift(initial);
    pending=null;
    root.innerHTML=`<h2>Build a session</h2>
      <form><div class="session-fields"><label>Revise from<select id="rs-source">
      ${plan.length?option("plan","Method timetable"):""}${SUBJECTS.map(d=>option(d.view,d.title)).join("")}</select></label>
      <label>Focus<select id="rs-topic"></select></label>
      <label>Minutes<input id="rs-min" type="number" min="5" max="180" required value="${initial?.min||25}"></label></div>
      <div id="rs-preview" aria-live="polite"></div><button class="primary">Start session</button></form>
      <details><summary>How timing works</summary>
      <p>Less confident topics get more time for notes. Confident topics get longer question sets. Your rating at the end guides your next session.</p></details>`;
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
        const blocks=stepsFor(s,n);
        steps.push(...blocks);
        const title=esc(s?s.name:item.topic);
        const meta=esc(s?RAG_LABEL[syl.ratings[s.key]]||"Unrated":"Vault")+" · "+n+" min";
        const track=`<div class="rs-track">${blocks.map(x=>`<span>${esc(x.title||x.name)} <strong>${x.time}m</strong></span>`).join("")}</div>`;
        return topics.length===1
          ? `<section><b>${title}</b><small>${meta}</small>${track}</section>`
          : `<section><details><summary>${title} <small> · ${meta}</small></summary>${track}</details></section>`;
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
      const current=run={steps,item,i:0,elapsed:0,seed:Date.now()>>>0,ratings:{},answers:{},positions:{}};
      root.textContent="Preparing your session…";
      try{
        if(steps[0].s)await loadNotes([steps[0].s.topic.def.view]);
        if(run===current)show();
      }catch(err){
        if(run===current){run=null;remember();mount();toast("Couldn’t load the material. Try again.");}
      }
    };
    if(immediate)$("form").requestSubmit();
  }
  function stop(){
    clearInterval(clock);
    if(run?.start){run.elapsed=Math.min(run.limit,run.elapsed+Math.max(0,Date.now()-run.start));run.start=0;remember();}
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
  function show(restored=false){
    const {steps,i,item}=run,{s,name,time}=steps[i];
    const step=steps[i];
    if(!restored)run.limit=run.elapsed+time*60000;
    remember();
    root.innerHTML=`<header><b>Step ${i+1} of ${steps.length}</b><strong id="rs-time"></strong><button id="rs-pause" data-run="pause">Pause</button>${button("end","Exit")}</header>
      <progress max="${steps.length}" value="${i+1}"></progress>
      <small class="mt-context">${esc(s?s.name:item.topic)} · ${time} min</small>
      <h2>${esc(step.title||name)}</h2>
      ${s?`<div class="method-guide"><p>${esc(step.task)}</p><details><summary>Hint</summary>${esc(step.hint)}</details></div>`:""}
      <article></article><footer>${i<steps.length-1?`<small>Next · ${esc(steps[i+1].title||steps[i+1].name)}</small>`:""}${button("next",i===steps.length-1?"Finish session":"Continue →")}</footer>`;
    $("header").append(full);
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
    else if(name==="Notes")box.innerHTML=plainNotes(s);
    else if(name==="Correct"){
      const answers=Object.values(run.answers).filter(a=>a.key===s.key && a.question);
      box.innerHTML=answers.length?answers.map(a=>`<section><b>${esc(a.prompt)}</b><p>${esc(a.text||"Check your paper answer.")}</p>${scheme({...a.question,ms:a.question.ms.map(esc)},s)}</section>`).join(""):plainNotes(s);
    }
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
      const bank=recall?[]:orbitPractice.fullBank(s,run.seed).slice().sort((a,b)=>step.hardFirst?b.m-a.m:a.m-b.m);
      let j=run.positions[i]||0;
      if(j>=(cards.length||bank.length))j=0;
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
        run.positions[i]=j;
        const prompt=card?esc(card.front):q.q;
        const answer=card?esc(card.back+" "+card.why):scheme(q,s);
        const graded=card && card.id;
        const count=cards.length||bank.length||1;
        box.innerHTML=`<small>${j+1} / ${count} ${q?`<strong class="rs-marks">${marks(q)}</strong>`:""}</small><div>${prompt}</div>${graded?recallChoices(makeQuestion(card)):""}
        <textarea placeholder="Type here or answer on paper" rows="${recall?2:5}" aria-label="Your answer"></textarea>
        <details><summary>${recall?"Reveal answer":"Check mark scheme"}</summary>${answer}
        <p>Cover the answer and retry anything you missed.</p>${graded?button("again","Again")+button("got","Got it"):count>1?button("more",j+1<count?"Another":"Repeat set"):""}</details>`;
        const field=box.querySelector("textarea"),id=i+"-"+(card?.id||j);
        field.value=run.answers[id]?.text||"";
        function record(){
          run.answers[id]={key:s.key,prompt:stripHTML(prompt),text:field.value,question:q?{q:stripHTML(q.q),m:q.m,est:q.est,note:q.note,ms:q.ms.map(stripHTML)}:null};
          remember();
        }
        field.oninput=record;
        record();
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
    const visible=document.body.dataset.view==="sessions";
    if(visible){ if(focus.open)focus.scrollTop=0;else window.scrollTo(0,0); }
    if(name==="Review" && run.ratings[s.key])box.querySelector(`[data-run="${run.ratings[s.key]}"]`)?.setAttribute("aria-pressed","true");
    if(visible && !restored)resume();
    else {
      const sec=Math.ceil((run.limit-run.elapsed)/1000);
      $("#rs-time").textContent=Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
      $("#rs-pause").textContent="Resume";
    }
  }
  root.addEventListener("click",async e=>{
    const b=e.target.closest("[data-run]"),k=b?.dataset.run;
    if(!k||!run||run.saving)return;
    if(k==="end"){
      if(confirm("Exit without logging this session?")){stop();run=null;remember();mount();}
    }else if(k==="pause"){
      if(run.start){stop();b.textContent="Resume";}
      else{resume();b.textContent="Pause";}
    }else if(["red","amber","green"].includes(k)){
      run.ratings[run.steps[run.i].s.key]=k;remember();
      $("article [role=alert]")?.remove();
      $("article").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    }else if(k==="next"){
      const current=run.steps[run.i];
      if(current.name==="Review" && !run.ratings[current.s.key]){
        if(!$("article [role=alert]"))$("article").insertAdjacentHTML("beforeend",'<p role="alert">Choose your confidence to continue.</p>');
        return;
      }
      stop();
      if(run.i+1<run.steps.length){run.i++;show();return;}
      const {steps,ratings,item}=run;
      const minutes=Math.round(run.elapsed/60000);
      const topics=steps.filter(x=>x.name==="Review").map(x=>x.s);
      const subject=item?.subject||topics[0].topic.def.subject||topics[0].topic.def.title;
      run.saving=true;
      b.disabled=true;
      try{
        await addSession({date:todayISO(),subject,topic:topics.map(s=>s.name).join(", ")||item.topic,
          minutes,seconds:Math.round(run.elapsed/1000),rag:topics.length===1?ratings[topics[0].key]||"":"",note:"Method guided session",createdAt:Date.now(),planId:item?.id||""});
      }catch{
        run.saving=false;b.disabled=false;toast("Couldn’t log your session. Try again.");return;
      }
      Object.entries(ratings).forEach(([key,r])=>setRating(key,r));
      if(item?.id)orbitFinishPlan(item.id);
      run=null;remember();
      panel.querySelector(".mt-top").append(full);
      root.innerHTML='<h2>Session complete</h2><p>'+esc(subject)+' · '+(minutes?minutes+' min':'Under 1 min')+' logged</p>'+button("new","New session")+' <a href="#plan">Back to Method</a> <a href="#study-log">Study log</a>';
      $("button").onclick=mount;
    }
  });
  syncSessions();
  restore();
})();
