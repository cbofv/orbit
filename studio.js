// Tutor and the focused tutor share the same topic and notes.
(() => {
  window.orbitCommands = ["Mr Orbit","Sessions"];
  SEARCH_IX = null;
  const page=document.getElementById("view-tutor");
  const dlg=document.getElementById("studio");
  const modal=document.createElement("dialog");
  modal.id="topic-tutor";
  modal.setAttribute("aria-label","Mr Orbit");
  document.body.append(modal);
  const identity = '<img class="mr-logo" src="icon-192.png?v=o6" alt="" width="40" height="40">Mr Orbit';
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
  let def, sub, generation = 0, level = 1, question;
  const btn = (id,label) => '<button data-do="'+id+'">'+esc(label)+'</button>';
  const ranked = () => reviseNext(ALL_SUBS.length).filter(p=>p.def === def);
  function openTutor(id, key, focused=false) {
    def = SUBJECTS.find(d=>d.id===id || d.view===location.hash.slice(1) && !id) || def || SUBJECTS[0];
    sub = def.subs.find(s=>s.key===key) || ranked()[0]?.s || def.subs[0];
    if(focused){
      dlg.hidden=false;
      modal.append(dlg);
      if (matchMedia("(min-width:900px)").matches) modal.show();
      else modal.showModal();
    } else {
      if(modal.open) modal.close();
      page.append(dlg);
      if(document.body.dataset.view!=="tutor"){
        location.hash="tutor";
        return;
      }
    }
    draw(focused);
  }
  window.orbitStudio = command => { location.hash=command==="Sessions"?"sessions":"tutor"; };
  document.addEventListener("click",e=>{
    const s = subByKey(e.target.closest("[data-tutor]")?.dataset.tutor);
    if (s) openTutor(s.topic.def.id,s.key,true);
  });
  modal.addEventListener("close",()=>{
    if(!modal.contains(dlg))return;
    generation++;
    dlg.replaceChildren();
    page.append(dlg);
  });
  modal.addEventListener("keydown",e=>{
    e.stopPropagation();
    if(e.key==="Escape") modal.close();
  });
  const content = () => dlg.querySelector("article");
  function draw(focused=false) {
    const token = ++generation;
    if(focused){
      dlg.innerHTML=`<header><strong class="mr-name">${identity}</strong>${btn("close","Close")}</header>
        <small>${esc(def.title)} · ${esc(sub.topic.name)}</small>
        <h2>${esc(sub.name)}</h2><article>Loading notes…</article>`;
      dlg.scrollTop=0;
      loadNotes([def.view]).then(()=>{
        if(token!==generation)return;
        content().innerHTML=questionBox();
        const practice=orbitPractice.fullBank(sub).find(item=>item.q && !/<(img|svg|table)/i.test(item.q));
        if(practice){
          const prompt=stripHTML(practice.q).trim();
          dlg.querySelector("#st-chat").insertAdjacentHTML("afterend",
            `<section class="reading-try"><h3>Try it yourself</h3><p>${esc(prompt)}</p>
            <button data-do="practice-hint" data-prompt="${esc(prompt)}">Show hint</button></section>`);
        }
        renderChat();
        dlg.querySelector("textarea").focus();
      });
      return;
    }
    dlg.innerHTML = `<section><h2 class="mr-name">${identity}</h2>
      <select aria-label="Subject" id="st-sub">${SUBJECTS.map(d=>`<option value="${d.id}" ${d===def?"selected":""}>${esc(d.title)}</option>`).join("")}</select>
      </section><article>Loading study material…</article>`;
    loadNotes([def.view]).then(()=>{
      if(token===generation) tutor();
    });
  }
  let historyKey, history={};
  window.orbitAuth?.me().then(me=>{
    if(!me?.id)return;
    historyKey="orbit-chat-"+me.id;
    try{history=JSON.parse(localStorage.getItem(historyKey)||"{}");}catch{}
    if(dlg.querySelector("#st-chat"))renderChat();
  }).catch(()=>{});
  function renderChat(){
    const turns=history[sub.key]||[];
    dlg.querySelector("#st-chat").innerHTML=turns.map(([q,a])=>`<div><b>${esc(q)}</b><p>${esc(a)}</p></div>`).join("");
    const list=dlg.querySelector("#st-history");
    if(list)list.innerHTML='<option value="">Saved chats on this device</option>'+SUBJECTS.map(d=>{
      const items=d.subs.filter(s=>history[s.key]?.length);
      return items.length?`<optgroup label="${esc(d.title)}">${items.map(s=>`<option value="${esc(s.key)}">${esc(s.name)}</option>`).join("")}</optgroup>`:"";
    }).join("");
    const chat=dlg.querySelector("#st-chat");
    if(list) list.hidden=list.options.length<2;
    dlg.querySelector('[data-do="clear"]').hidden=!turns.length;
    chat.scrollTop=chat.scrollHeight;
  }
  function saveChat(){
    renderChat();
    try{if(historyKey)localStorage.setItem(historyKey,JSON.stringify(history));}catch{toast("Chat is available until you reload.");}
  }
  function questionBox(){
    const sample=orbitPractice.fullBank(sub)[0];
    const prompt=sample?stripHTML(sample.q).trim():"";
    return `${modal.open?"":'<select id="st-history" aria-label="Saved conversations"></select>'}
      <div id="st-chat" role="log" aria-label="Chat with Mr Orbit"></div>
      <textarea rows="2" aria-label="Ask Mr Orbit" placeholder="Ask about ${esc(sub.name)}…"></textarea>
      <div class="mr-actions">${btn("ask","Send")}${btn("hint","Hint")}${btn("simple","Rephrase")}${btn("clear","Clear chat")}</div>
      <p id="st-feedback" aria-live="polite">Uses your notes and on-device AI when available.</p>
      <details class="mr-extra"><summary>Suggested questions</summary>
      ${btn("summary","What matters most in "+sub.name+"?")}${btn("example","Show me an example")}${prompt?'<button data-do="suggest" data-prompt="'+esc(prompt)+'">'+esc(prompt.slice(0,100)+(prompt.length>100?"…":""))+'</button>':""}
      </details>`;}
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
      openTutor(chosen.topic.def.id,chosen.key);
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
    const previous=orbitPracticeMarks().get(sub.key);
    level=previous?Math.round(2*previous.got/previous.total):1;
    content().innerHTML=`<div class="topic-picker">
      <input id="st-topic" type="search" role="combobox" autocomplete="off" aria-label="Search topics across all subjects" aria-autocomplete="list" aria-controls="st-matches" aria-expanded="false" placeholder="Search topics across all subjects">
      <small id="st-count" role="status"></small>
      <div id="st-matches" role="listbox" aria-label="Topics" hidden></div>
      </div>
      <h3 id="st-current">${esc(sub.name)}</h3><p>${esc(sub.topic.name)} · ${esc(sub.group)}</p>
      ${questionBox()}
      <details class="mr-extra" id="mr-practice"><summary>Practice question</summary><div id="st-quiz"></div></details>
      <div class="mr-actions">${btn("notes","Open topic notes")}</div>`;
    renderChat();
    bindTopicSearch();
    nextQuestion();
  }
  const notes=()=>stripHTML(plainNotes(sub)).replace(/\s+/g," ");
  const terms=t=>new Set(t.toLowerCase().match(/[\p{L}\d]{4,}/gu)||[]);
  async function explain(mode,prompt=""){
    const field=dlg.querySelector("textarea"),output=dlg.querySelector("#st-feedback");
    if(output.ariaBusy==="true")return;
    const turns=history[sub.key]||[],previous=turns.at(-1);
    const text=({summary:"What matters most in "+sub.name+"?",example:"Show me an example of "+sub.name,
      simple:"Explain differently. "+(field.value.trim()||previous?.[0]||sub.name),
      hint:"Hint only. "+(prompt||field.value.trim()||stripHTML(dlg.querySelector("#st-quiz")?question?.q||sub.name:sub.name))})[mode]||field.value.trim();
    if(!text){output.textContent="Write a question or pick a suggestion.";field.focus();return;}
    const token=generation;
    const words=terms(text+" "+(previous?.[0]||""));
    const nodes=document.createElement("div"); nodes.innerHTML=plainNotes(sub);
    const lines=[...nodes.querySelectorAll("li,p")].map(el=>el.textContent.trim()).filter(Boolean);
    const matches=line=>[...terms(line)].filter(w=>words.has(w)).length;
    const ranked=lines.slice().sort((a,b)=>matches(b)-matches(a));
    output.textContent="Checking your notes…";
    output.ariaBusy="true";
    let answer,model;
    try{
      if(mode==="hint"||!window.LanguageModel || await LanguageModel.availability()!=="available") throw Error();
      model=await LanguageModel.create();
      answer="On-device AI · "+await model.prompt("Answer the latest GCSE question briefly from these notes. Say if unsupported. For a different explanation use a simple analogy. Notes "+notes().slice(0,3500)+" Recent chat "+JSON.stringify(turns.slice(-3)).slice(-1600)+" Question "+text.slice(0,500));
    }catch{
      const fresh=ranked.filter(l=>!previous?.[1].includes(l));
      let best=mode==="summary"||/what should i remember|summari[sz]e|key points/i.test(text)?lines.slice(0,3):mode==="example"?ranked.filter(l=>/example|such as|e\.g\.|for instance|=/.test(l.toLowerCase())).slice(0,2):
        mode==="simple"?[...(fresh.length?fresh:ranked)].sort((a,b)=>matches(b)-matches(a)||a.length-b.length).slice(0,2):
        ranked.filter(matches).slice(0,3);
      answer="Notes lookup · "+(best.join(" ")||(mode==="example"?"No worked example found here. Try the practice question.":"Try a term from the notes."));
      if(mode==="hint")answer="Hint · "+(/calculat|solve|work out/i.test(text)?"List the known values and units. Which rule links them to the unknown?":/compare/i.test(text)?"Pick one shared feature and describe how each side differs.":"Think about "+sub.topic.name+". Which idea from this topic would explain the first step? Write that down, then ask yourself why it matters.");
    }finally{model?.destroy();}
    if(token!==generation)return;
    history[sub.key]=[...turns,[text,answer]].slice(-20);
    if(mode==="ask" && field.value.trim()===text) field.value="";
    output.ariaBusy="false";
    output.textContent="Check against your notes. You can ask a follow-up.";
    saveChat();
  }
  function nextQuestion(){
    const bank=orbitPractice.fullBank(sub).sort((a,b)=>a.m-b.m);
    const options=bank.filter(q=>q!==question && q.q!==question?.q);
    const pool=options.length?options:bank;
    question=pool[Math.round((pool.length-1)*level/2)];
    dlg.querySelector("#mr-practice").hidden=!question;
    if(!question)return;
    dlg.querySelector("#st-quiz").innerHTML=`<h3>Practice · ${orbitSessions.marks(question)}</h3>${question.q}
      <textarea aria-label="Practice response" rows="3"></textarea>${btn("mark","Check keywords")}<div id="st-mark" role="status"></div><details><summary>Check your answer</summary>${orbitSessions.scheme(question,sub)}<p>How did you do?</p>${btn("wrong","Try easier")}${btn("right","Try harder")}</details>`;
  }
  dlg.addEventListener("keydown",e=>{
    if(e.target.matches('textarea[aria-label="Ask Mr Orbit"]') && e.key==="Enter" && !e.shiftKey && !e.isComposing){
      e.preventDefault();
      explain("ask");
    }
  });
  dlg.onchange=e=>{
    if(e.target.id==="st-history"&&e.target.value){const s=subByKey(e.target.value);openTutor(s.topic.def.id,s.key);}
    if(e.target.id==="st-sub") openTutor(e.target.value);
  };
  dlg.onclick=e=>{
    const k=e.target.closest("button")?.dataset.do;
    if(k==="practice-hint")return explain("hint",e.target.closest("button").dataset.prompt);
    if(k==="suggest"){
      const field=dlg.querySelector("textarea");
      field.value=e.target.closest("button").dataset.prompt;
      field.focus();
      return;
    }
    if(["ask","hint","simple","summary","example"].includes(k))return explain(k);
    if(k==="clear"){generation++;delete history[sub.key];saveChat();dlg.querySelector("#st-feedback").ariaBusy="false";dlg.querySelector("#st-feedback").textContent="Chat cleared.";return;}
    if(k==="mark"){
      const response=dlg.querySelector("#st-quiz textarea").value.trim();
      const tokens=t=>new Set(t.toLowerCase().match(/[\p{L}]{3,}|[0-9]+(?:\.[0-9]+)?/gu)||[]);
      const words=tokens(response);
      dlg.querySelector("#st-mark").innerHTML=response?"Keyword check only · Verify meaning and working against each marking point."+question.ms.map(line=>{
        const found=[...tokens(stripHTML(line))].filter(w=>words.has(w));
        return "<p><b>"+(found.length?"Shared words · "+esc(found.join(", ")):"Check this point")+"</b><br>"+line+"</p>";
      }).join(""):"Write your answer first.";
      return;
    }
    if(k==="right"||k==="wrong"){level=Math.max(0,Math.min(2,level+(k==="right"?1:-1)));return nextQuestion();}
    if(k==="close")return modal.close();
    if(k==="notes")goToSub(sub.key);
  };
  function syncPage(){
    if(modal.open)modal.close();
    if(document.body.dataset.view!=="tutor"){
      generation++;
      dlg.replaceChildren();
      return;
    }
    page.append(dlg);
    def ||= SUBJECTS[0];
    sub ||= ranked()[0]?.s || def.subs[0];
    draw();
  }
  addEventListener("hashchange",syncPage);
  syncPage();
})();
