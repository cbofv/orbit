// Derive reviews from counted attempts so edits, deletions and sync need no second store.
window.orbitReviews = (() => {
  function schedule(runs) {
    const pending = new Map();
    for (const run of runs.filter(r=>r && Array.isArray(r.qs) && Number.isFinite(r.at) && r.c!==false).sort((a,b)=>a.at-b.at)) {
      const day = iso(new Date(run.at));
      for (const q of run.qs) {
        if (!q || q.g == null || !q.m) continue;
        // Generated numbers change each time. Review that skill with a fresh problem.
        const id = q.i || "generated:"+q.s;
        const old = pending.get(id);
        if (q.g < q.m) {
          pending.set(id,{key:q.s,id:q.i,due:addDays(day,1),stage:0,lost:q.m-q.g});
        } else if (old && day>=old.due) {
          if (++old.stage===3) pending.delete(id);
          else old.due=addDays(day,old.stage===1?3:7);
        }
      }
    }
    return [...pending.values()].sort((a,b)=>a.due.localeCompare(b.due));
  }

  function queue() {
    const topics = new Map();
    for (const row of schedule(orbitPractice.runs())) {
      if (!topics.has(row.key)) topics.set(row.key,row);
    }
    for (const hit of orbitVault.missed()) {
      for (const key of hit.topics || []) {
        if (!topics.has(key) || topics.get(key).due>todayISO())
          topics.set(key,{key,due:todayISO(),paper:true});
      }
    }
    return topics;
  }

  const topic = (s, caption) => `<button class="desk-link" data-note-key="${esc(s.key)}">
    <b>${esc(s.name)}</b><small>${esc(s.topic.def.title)} · ${esc(caption)} · Open notes</small></button>`;
  const tryButton = (s,id="",label="Try a question",mode="") => `<button class="chip sm" data-mode="${mode}" data-review="${esc(s.key)}" data-question="${esc(id||"")}">${label}</button>`;
  const box = (heading,html) => `<section class="desk-box glass"><h3>${heading}</h3>${html}</section>`;
  const technique = [
    ["Calculate","Write the relationship, convert units, substitute values and show the unrounded result before rounding. For 150 m in 12 s, speed = distance ÷ time = 150 ÷ 12 = 12.5 m/s."],
    ["Explain","Connect the cause to the outcome. For example, exercise increases respiration in muscle cells, so more oxygen is needed. A faster heart rate delivers it in the blood."],
    ["Compare","Use the same feature on both sides. Both mitosis and meiosis involve cell division. Mitosis maintains chromosome number, whereas meiosis halves it."],
    ["Evaluate","Weigh evidence against a criterion and justify a judgement. A large sample can improve precision, but recruiting only volunteers may bias the result. Explain which limitation matters more for this claim."],
    ["Analyse a quotation","Select a short phrase and explain how a specific choice shapes meaning. In Macbeth, ‘vaulting ambition’ suggests a rider who jumps too far. The image makes ambition itself a cause of failure."],
    ["Assessment objectives","Check the objective for your subject and paper. In GCSE sciences, AO1 covers knowledge and understanding, AO2 application and AO3 analysis and evaluation. In English Literature, AO2 concerns language, form and structure. Use the question’s mark scheme to check what earns credit."]
  ];
  // Alternative AQA options stay out of coverage totals for the configured course.
  const options = [
    ["Hot deserts", "3.1.2.3",
      "Descending dry air limits cloud and rainfall. Sparse cover exposes soil to wind erosion. Short bursts of rain trigger flowering and supply insects, which in turn feed reptiles. Water stored in succulent stems and a waxy cuticle reduce drought stress. Nocturnal animals avoid daytime heat. Low productivity limits food webs, so damage to slow-growing vegetation can persist for years.",
      "In the Thar Desert, the Indira Gandhi Canal supports irrigated farming. Strong sunshine supports solar power, gypsum mining provides jobs and camel tours generate income. High evaporation can leave salts in irrigated soils. Remote settlements face high transport costs and construction workers must cope with extreme heat.",
      "At the desert margin, drought and rising demand for farmland and fuelwood can strip vegetation. Overgrazing and repeated cultivation leave bare soil. Runoff removes fertile topsoil and reduces future plant growth. Stone lines slow runoff, planting pits collect water and manure, and windbreaks trap soil.",
      "Explain why tree planting alone may fail to reverse desertification.",
      "Seedlings may die before their roots reach water. Low-cost planting pits retain rainfall around the roots. Reducing grazing while trees establish protects the new cover. Combining measures tackles both water stress and loss of vegetation."],
    ["Water security", "3.2.3.3",
      "Humid equatorial regions often have physical surpluses, whereas North Africa has widespread deficits. Available water also depends on permeable rock storing groundwater, pollution, pumping rates and the ability to fund treatment and pipes. Population growth and rising demand for manufactured goods and irrigated food increase consumption.",
      "Shortages reduce crop yields and industrial output. Unsafe substitutes spread disease. Dams store seasonal flows, but flooding valleys displaces people. China’s South–North Water Transfer Project moves water from the wetter Yangtze basin towards northern cities, increasing reliability while creating costs for resettled communities. Diversion may also intensify downstream disputes.",
      "Desalination supplies coastal areas but needs energy and produces brine. Fixing leaks, limiting pumping to recharge rates, treating wastewater and reusing grey water for suitable non-drinking purposes conserve supplies. In Rajasthan’s Alwar district, small earthen dams called johads slow runoff and recharge local wells.",
      "Why might a small local scheme be more sustainable than a transfer?",
      "Johads store rain underground, limiting evaporation and reducing reliance on long pipelines. Local repair can keep costs low. Their success depends on monsoon rainfall, so a transfer may still be more reliable for a large city during drought."],
    ["Energy security", "3.2.3.4",
      "Energy security means reliable access at an affordable price. Industrialisation, population growth and higher incomes raise demand. Oil-rich exporters may have a surplus while importers such as Japan rely heavily on trade. Geology, technology, extraction cost, climate, politics and infrastructure shape access. Scarcity can raise bills, disrupt industry and encourage conflict over supplies.",
      "Coal, oil, gas and nuclear fuels are finite. Biomass can be renewable if replaced. Wind and solar output varies, tides are predictable, and hydroelectric and wave power depend on suitable sites. In Alaska, Prudhoe Bay oil brought jobs and tax revenue, but roads and pipelines fragment tundra and spills threaten fragile ecosystems.",
      "Insulation reduces heating demand. Efficient equipment, public transport and recovering waste heat cut the fuel needed per unit of useful output. A carbon footprint includes indirect emissions from goods. In rural Nepal, micro-hydro schemes divert part of a stream through a turbine to power homes and small businesses.",
      "Assess whether micro-hydro is a reliable alternative to fossil fuels.",
      "Local generation reduces dependence on transported diesel and can power mills as well as lighting. Dry-season flow may limit output. Where a perennial stream and trained maintenance group exist, it can meet routine demand, but a backup supply may be necessary for peak loads."]
  ];
  function optionalNotes() {
    const selected=location.hash.split("/")[2];
    return `<details ${selected?"open":""}><summary>Geography options · AQA 8035</summary>
      <p>Use the options taught by your school. These are outside the main topic totals.</p>
      ${options.map(([name,code,idea,example,response,prompt,answer])=>`<details ${code===selected?"open":""}>
        <summary>${code} · ${name}</summary><p>${idea}</p><b>Case study</b><p>${example}</p>
        <b>Strategies</b><p>${response}</p><b>${prompt}</b>
        <details><summary>Compare your answer</summary><p>${answer}</p></details></details>`).join("")}</details>`;
  }
  function historyHTML(index) {
    const rows = schedule(orbitPractice.runs());
    const due = rows.filter(r=>r.due<=todayISO()).length;
    const misses = index ? orbitVault.missed() : [];
    const renderRow = row => {
      const s = subByKey(row.key);
      if (!s) return "";
      const q = notesReady(s.topic.def.view) && orbitPractice.bankFor(s).find(x=>x.id===row.id);
      return `<article>${topic(s,(row.due<=todayISO()?"Due now":"Due "+row.due)+" · "+row.stage+"/3 checks")}
        ${q?`<p>${esc(stripHTML(q.q))}</p>`:""}
        <nav class="desk-actions">${tryButton(s,row.id,q?"Retry":"Fresh question",row.id?"":"generated")}${q && orbitPractice.bankFor(s).length>1?tryButton(s,q.id,"Similar practice","another"):""}</nav></article>`;
    };
    const cards=SUBJECTS.map(d=>{
      const n=missCards(d.id).length;
      return n?`<button class="chip sm" data-retry-cards="miss:${d.id}">${esc(d.title)} · ${n}</button>`:"";
    }).join("");
    const papers = misses.map(hit=>{
      const s = (hit.topics||[]).map(subByKey).find(Boolean);
      return `<article><b>${esc(hit.m.subject)} · ${esc(hit.m.paper)} · ${esc(hit.pid)}</b>
        <p>${hit.lost} marks to recover</p>${s?topic(s,"Past paper")+tryButton(s):""}</article>`;
    }).join("");
    return `${box("Mistake bank · "+due+" due",`<details><summary>How reviews work</summary><p>Missed quiz questions return tomorrow. Get full marks on the due date or later to advance to a 3-day gap, then a 7-day gap. Early practice is optional.</p></details>
        ${rows.length ? rows.slice(0,5).map(renderRow).join("") : "<p>No quiz reviews scheduled. Mark a topic question to get started.</p>"}
        ${rows.length>5?`<details><summary>All other reviews (${rows.length-5})</summary>${rows.slice(5).map(renderRow).join("")}</details>`:""}`)}
      ${cards?box("Flashcard mistakes",`<p>Get each one right twice in a row.</p><nav class="desk-actions">${cards}</nav>`):""}
      ${box("Paper corrections",index===undefined?"<p>Checking past papers… You can practise a topic while they load.</p>":!index?"<p>Paper catalogue unavailable. Open Past papers to retry.</p>":papers?
        `<a class="chip" href="#vault/redo">Retry missed questions · ${misses.length}</a><details><summary>Topics to revisit</summary>${papers}</details>`:
        '<p>No outstanding corrections from completed papers.</p><a href="#vault">Open the Vault</a>')}`;
  }

  function practice() {
    return `<header class="page-head"><h1 class="page-title">Practice</h1>
      <nav class="desk-actions"><a class="chip" href="#vault">Past papers</a><a class="chip" href="#sessions">Build a session</a>
      <a class="chip" href="#tutor">Ask the tutor</a><button class="chip" data-quiet>Focus mode</button></nav></header>
      <div class="review-grid"><div class="desk-stack">
      ${box("Topic practice",`<label>Subject<select class="input" data-course>${SUBJECTS.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join("")}</select></label>
        <label>Topic<select class="input" data-topic></select></label><nav class="desk-actions" data-start></nav><div data-tip></div>${optionalNotes()}`)}
      ${box("Exam technique",technique.map(([title,body])=>`<details><summary>${title}</summary><p>${body}</p></details>`).join(""))}
      </div><div class="desk-stack" data-history></div></div>`;
  }

  function readiness(index) {
    const marks = orbitPracticeMarks(), reviews = queue();
    return `<header class="page-head"><h1 class="page-title">Readiness</h1>
      <details><summary>How to read your results</summary><p>Confidence comes from your ratings. Quiz marks cover counted attempts in the last 28 days. Paper marks use completed papers with recorded marks. These are separate measures, not grade predictions.</p></details></header>
      <div class="desk-grid">${SUBJECTS.map(def=>{
        const c=ragCounts(def.subs);
        let got=0,total=0,tested=0,pg=0,pt=0;
        const weak=[];
        for (const s of def.subs) {
          const m=marks.get(s.key);
          if (m) { got+=m.got; total+=m.total; tested++; }
          if (reviews.has(s.key) || (m && m.got<m.total*.8) || syl.ratings[s.key]==="red") weak.push(s);
        }
        for (const paper of index||[]) {
          const a=orbitVault.attempts()[paper.id];
          if (paper.subject!==def.subject || a?.status!=="completed" || paper.virtual) continue;
          for (const part of paper.parts) {
            const g=a.answers?.[part.id]?.mark?.awarded;
            if (Number.isFinite(g)) {pg+=g;pt+=part.marks;}
          }
        }
        const score=(g,t)=>t?Math.round(100*g/t)+"% · "+g+"/"+t:"No marks yet";
        return box(`<a href="#${def.view}">${orbitSubjectIcon(def.view)}${esc(def.title)}</a>`,`
          <div class="desk-line">Confidence <b>${c.rated?c.score+"%":"Unrated"}</b></div>
          <div class="desk-line">Quiz marks <b>${score(got,total)}</b></div>
          <div class="desk-line">Paper marks <b>${index?score(pg,pt):"Unavailable"}</b></div>
          <p>${tested} of ${c.total} topics tested in quizzes · ${c.rated} rated</p>
          <progress aria-label="Quiz coverage" max="${c.total}" value="${tested}"></progress>
          ${weak.length?`<details><summary>Revisit · ${weak.length}</summary>${weak.map(s=>topic(s,reviews.has(s.key)?"Review "+reviews.get(s.key).due:marks.has(s.key)?marks.get(s.key).got+"/"+marks.get(s.key).total+" marks":"Rated red")).join("")}</details>`:""}
          <a class="desk-link" href="#practice/${def.id}">Practise ${esc(def.title)} →</a>`);
      }).join("")}</div>`;
  }

  function picker(el) {
    const course=el.querySelector("[data-course]"), select=el.querySelector("[data-topic]");
    const wanted=location.hash.split("/")[1];
    if (SUBJECTS.some(d=>d.id===wanted)) course.value=wanted;
    course.onchange=()=>{
      const def=SUBJECTS.find(d=>d.id===course.value);
      select.replaceChildren(...def.subs.map(s=>new Option(s.topic.name+" · "+s.name,s.key)));
      select.onchange();
    };
    select.onchange=()=>{
      const s=subByKey(select.value);
      const view=s.topic.def.view;
      if (!notesReady(view)) {
        el.querySelector("[data-tip]").textContent="";
        el.querySelector("[data-start]").innerHTML='<span role="status">Loading questions…</span>';
        const slow=setTimeout(()=>{
          if (select.isConnected && select.value===s.key && !notesReady(view))
            el.querySelector("[data-start]").innerHTML='<p>Questions are taking longer than usual. Try another subject or reload.</p><button class="chip" data-reload>Reload</button>';
        },12000);
        orbitNotes.load([view]).then(()=>{
          clearTimeout(slow);
          if (select.isConnected && select.value===s.key) select.onchange();
        });
        return;
      }
      const n=orbitPractice.notesOf(s);
      if (!n) {
        el.querySelector("[data-tip]").textContent="";
        el.querySelector("[data-start]").innerHTML='<p>These notes could not load. Check your connection and reload.</p><button class="chip" data-reload>Reload</button>';
        return;
      }
      const tip=n?.g9 || n?.tip;
      el.querySelector("[data-tip]").innerHTML=tip ? `<details><summary>Grade 9 insight</summary><p>${tip}</p></details>` : "";
      const stretch=orbitPractice.fullBank(s,1).some(q=>q.lv===5 || q.kind==="nine");
      el.querySelector("[data-start]").innerHTML=tryButton(s)+(stretch?tryButton(s,"","Stretch question","stretch"):"")+`<button class="chip sm" data-note-key="${esc(s.key)}">Read notes</button>`;
    };
    course.onchange();
  }

  // Practice must remain usable before the private catalogue or other subjects arrive.
  let catalogue;
  function refreshHistory() {
    const view=document.body.dataset.view;
    if (view==="practice") {
      const history=document.querySelector("#view-practice [data-history]");
      if (!history) return;
      try { history.innerHTML=historyHTML(catalogue); }
      catch (error) {
        console.error("Practice history",error);
        history.innerHTML=box("Mistake bank","Your history could not load. You can still practise a topic.");
      }
    } else if (view==="readiness") {
      document.getElementById("view-readiness").innerHTML=readiness(catalogue);
    }
  }

  function updatePapers() {
    orbitVault.loadIndex().then(index=>{
      catalogue=index;
      refreshHistory();
      if (document.body.dataset.view==="home") document.dispatchEvent(new Event("orbit-planets"));
    });
  }

  function render() {
    const view=document.body.dataset.view;
    if (!["practice","readiness"].includes(view)) return;
    if (view==="practice") {
      const el=document.getElementById("view-practice");
      el.innerHTML=practice();
      picker(el);
      // Load only subjects with saved mistakes as well as the current selection.
      const views=schedule(orbitPractice.runs()).map(row=>subByKey(row.key)?.topic.def.view).filter(Boolean);
      if (Object.keys(syl.miss||{}).length) orbitNotes.all();
      else if (views.length) orbitNotes.load(views);
    }
    refreshHistory();
    updatePapers();
  }
  document.addEventListener("orbit:notes",()=>{
    if (document.body.dataset.view==="practice") refreshHistory();
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("button");
    if (!b) return;
    if (b.dataset.retryCards) startStudy(b.dataset.retryCards,"quiz","all");
    if (b.hasAttribute("data-reload")) location.reload();
    if (b.dataset.review && b.closest("#view-practice")) {
      const s=subByKey(b.dataset.review);
      const route=location.hash;
      if (s) orbitNotes.load([s.topic.def.view]).then(()=>{
        if (location.hash===route && document.body.dataset.view==="practice")
          orbitPractice.review(s.key,b.dataset.question,b.dataset.mode);
      });
    }
    if (b.hasAttribute("data-quiet")) document.querySelector('[data-pref="quiet"][data-val="on"]').click();
  });
  function flashcard(card) {
    const dlg=document.createElement("dialog");
    dlg.className="review-card";
    dlg.innerHTML=`<form method="dialog"><button class="chip">Close</button></form><p>${esc(card.ctx)}</p>
      <h2>${esc(card.front)}</h2><details><summary>Reveal answer</summary><p>${esc(card.back)}</p><p>${esc(card.why)}</p></details>
      <button class="chip" data-note-key="${esc(card.subKeys[0])}">Open topic</button>`;
    dlg.querySelector("[data-note-key]").onclick=()=>dlg.close();
    dlg.onclose=()=>dlg.remove();
    document.body.append(dlg);
    dlg.showModal();
  }
  document.addEventListener("orbit:history",()=>{
    refreshHistory();
    if (document.body.dataset.view==="home") document.dispatchEvent(new Event("orbit-planets"));
    if (Object.values(orbitVault.attempts()).some(a=>a?.status==="completed")) updatePapers();
  });
  addEventListener("hashchange",render);
  setTimeout(render,0);
  return {queue,schedule,flashcard,options};
})();
