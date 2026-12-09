/* The Orchard · Practicals lab: AQA GCSE Chemistry (8462) required practicals 1–8
   (rates of reaction is split into its two parts, 5a and 5b). */
import * as K from "./kit.js";
import { fitLine } from "./rp-physics.js";
const { THREE } = K;

/* a little pile of powder, crystals or precipitate */
function pile(color, n = 40, r = 1.6, h = .6, size = .22) {
  const g = new THREE.Group(), m = K.mat(color, { roughness: .9 });
  const geo = new THREE.IcosahedronGeometry(size, 0);
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * r; const p = K.mesh(geo, m, Math.cos(a) * d, Math.random() * h * (1 - d / r), Math.sin(a) * d); p.rotation.set(Math.random() * 3, Math.random() * 3, 0); g.add(p); }
  return g;
}
function hudButtons(html) { const h = document.getElementById("hud"); h.hidden = false; h.className = "hud"; h.innerHTML = html; return h; }

/* ---------- 1. Making salts ---------- */
const salts = {
  id: "c-salts", sci: "chemistry", num: 1, title: "Making salts", kind: "steps",
  short: "Make pure, dry copper sulfate crystals from copper oxide and sulfuric acid.",
  aim: "Prepare a pure, dry sample of a soluble salt (copper(II) sulfate) from an insoluble base (copper(II) oxide) and a dilute acid.",
  vars: null,
  kit: ["Dilute sulfuric acid", "Copper(II) oxide powder", "Beaker", "Bunsen burner, tripod and gauze", "Spatula and glass rod", "Filter funnel and paper", "Conical flask", "Evaporating basin", "Water bath (beaker of water)"],
  method: ["Measure 40 cm³ of dilute sulfuric acid into a beaker and warm it gently (don't boil).", "Add copper(II) oxide a spatula at a time, stirring, until no more dissolves and some black solid is left: the copper oxide is now in excess.",
    "Filter the mixture to remove the excess copper oxide. The blue filtrate is copper sulfate solution.", "Heat the solution in an evaporating basin over a water bath until crystals start to form at the edge (the crystallisation point).",
    "Leave it in a warm place to cool and crystallise.", "Pat the crystals dry between filter papers.", "CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l)"],
  hazards: [["Sulfuric acid", "Irritant to eyes and skin", "Wear eye protection; wash off spills with plenty of water"], ["Copper(II) oxide and copper sulfate", "Harmful if swallowed; irritant", "Don't eat in the lab; wash hands afterwards"], ["Hot apparatus and spitting solution", "Burns", "Heat gently using a water bath; don't boil to dryness"]],
  how: "Put the method in the right order. Choose a step: if it is the right one, you'll see it happen on the bench.",
  steps: [
    { id: "acid", label: "Measure 40 cm³ of dilute sulfuric acid into a beaker", why: "40 cm³ of dilute sulfuric acid goes into the beaker.", hint: "You need something to react the copper oxide with first." },
    { id: "warm", label: "Warm the acid gently over a Bunsen burner", why: "Warming the acid makes the reaction faster. Don't let it boil.", hint: "The acid reacts faster if it's warm: do that before adding the solid." },
    { id: "add", label: "Add copper(II) oxide a spatula at a time, stirring, until no more dissolves", why: "The solution turns blue. When black solid is left over, the copper oxide is in excess, so all the acid has reacted.", hint: "The solid has to react with the warm acid first." },
    { id: "filter", label: "Filter the mixture to remove the excess copper oxide", why: "Excess black copper oxide stays in the filter paper. The blue filtrate is copper sulfate solution.", hint: "There's still black solid in the mixture to get rid of." },
    { id: "evap", label: "Heat the filtrate in an evaporating basin until crystals start to form", why: "Heat over a water bath to evaporate some of the water, but stop at the crystallisation point. Don't evaporate to dryness.", hint: "You can only evaporate a solution once the solid has been removed." },
    { id: "cool", label: "Leave it to cool and crystallise", why: "As the solution cools, blue copper sulfate crystals form.", hint: "The crystals form as the hot, concentrated solution cools." },
    { id: "dry", label: "Pat the crystals dry with filter paper", why: "Pure, dry copper sulfate crystals.", hint: "This is the very last step." }
  ],
  conclusion: `<p>Copper(II) oxide is a base: it neutralises sulfuric acid to make the salt copper(II) sulfate and water. Adding the base <b>in excess</b> makes sure all the acid is used up, and filtering then removes the leftover solid, so only the salt is left in solution.</p><p>Stopping at the crystallisation point (rather than evaporating to dryness) gives bigger, purer crystals and stops the salt losing its water of crystallisation.</p>`,
  qs: [
    { q: "Why is copper(II) oxide added until it is in excess?", m: 2, a: ["To make sure all the acid has reacted / is neutralised (1)", "So the salt is not contaminated with acid (1)"] },
    { q: "How can you tell when the copper oxide is in excess?", m: 1, a: ["Black solid remains / no more dissolves"] },
    { q: "Write a balanced equation for the reaction, with state symbols.", m: 2, a: ["CuO + H₂SO₄ → CuSO₄ + H₂O (1)", "(s), (aq), (aq), (l) (1)"] },
    { q: "Name the salt formed when zinc carbonate reacts with hydrochloric acid, and say what else you would see.", m: 2, a: ["Zinc chloride (1)", "Fizzing / bubbles of carbon dioxide (1)"] },
    { q: "Describe how to obtain pure, dry crystals from the copper sulfate solution.", m: 3, a: ["Heat in an evaporating basin (over a water bath) until crystals start to form / to the crystallisation point (1)", "Leave to cool so crystals form (1)", "Filter off the crystals and dry them between filter papers / in a warm oven (1)"] }
  ],
  tips: ["'Excess' is the key word: say what it makes sure of (all the acid reacts).", "The filtrate is the solution that passes through; the residue is the solid left in the paper.", "Don't heat to dryness: you'd get a powder, not crystals."],
  cam: { pos: [0, 55, 75], at: [0, 12, 0] },
  scene(S) {
    const tp = K.at(K.tripod(18), -20, 0, 0); S.add(tp);
    const bn = K.at(K.bunsen(), -20, 0, 0); S.add(bn); S.frame((dt, t) => bn.tick(t));
    const bk = K.beaker({ r: 4, h: 9, liquid: 0xe9f3f7, opacity: .4 }); bk.position.set(-20, tp.top, 0); S.add(bk);
    const cuo = pile(0x161616, 50, 1.8, .9); cuo.position.set(0, 0, 14); S.add(cuo);
    S.add(K.mesh(new THREE.CylinderGeometry(2.6, 2.4, .3, 24), K.glassMat(), 0, .15, 14));
    const rod = K.mesh(new THREE.CylinderGeometry(.2, .2, 16, 8), K.glassMat(), -20, tp.top + 9, 0); rod.visible = false; S.add(rod);
    const excess = pile(0x111111, 30, 2.6, .4, .2); excess.position.set(-20, tp.top + .4, 0); excess.visible = false; S.add(excess);
    const fl = K.at(K.flask({ r: 4.5, h: 12, liquid: 0x2b7bd6, opacity: .65 }), 10, 0, 0); S.add(fl);
    const funnel = K.mesh(new THREE.ConeGeometry(4, 5, 24, 1, true), K.glassMat(), 10, 15.5, 0); funnel.rotation.x = Math.PI; S.add(funnel);
    const paper = K.mesh(new THREE.ConeGeometry(3.6, 4.4, 24, 1, true), K.mat(0xf7f5ef, { side: THREE.DoubleSide, roughness: 1 }), 10, 15.8, 0); paper.rotation.x = Math.PI; S.add(paper);
    const residue = pile(0x111111, 20, .9, .3, .18); residue.position.set(10, 14, 0); residue.visible = false; S.add(residue);
    const wb = K.beaker({ r: 5, h: 7, liquid: 0xbfe3ff, level: 5, opacity: .4 }); wb.position.set(32, 0, 0); S.add(wb);
    const bas = K.basin({ r: 5.5, liquid: 0x2b7bd6, opacity: .8 }); bas.position.set(32, 7, 0); S.add(bas);
    const crystals = new THREE.Group(); for (let i = 0; i < 26; i++) { const c = K.mesh(new THREE.BoxGeometry(.7, .35, .5), K.mat(0x1f6fe0, { roughness: .15, metalness: .1 }), (Math.random() - .5) * 6, .5, (Math.random() - .5) * 6); c.rotation.y = Math.random() * 3; c.scale.setScalar(.5 + Math.random()); crystals.add(c); }
    crystals.position.set(32, 7, 0); crystals.visible = false; S.add(crystals);
    const steam = K.bubbles(S, { origin: new THREE.Vector3(32, 9.5, 0), spread: 5, speed: 5, top: 22, size: .4, max: 30 }); S.add(steam);
    return {
      async step(id) {
        if (id === "acid") await S.tween(900, t => bk.setLevel(t * 5));
        if (id === "warm") { bn.flame(true); await S.wait(1000); }
        if (id === "add") { rod.visible = true; for (let i = 0; i < 6; i++) { await S.tween(260, t => { rod.rotation.z = Math.sin(t * Math.PI * 2) * .2; cuo.scale.setScalar(1 - (i + t) / 7); }); bk.setColor(new THREE.Color(0xe9f3f7).lerp(new THREE.Color(0x2b7bd6), (i + 1) / 6), .4 + i * .05); } excess.visible = true; rod.visible = false; bn.flame(false); }
        if (id === "filter") { await S.tween(700, t => { bk.position.set(K.lerp(-20, 6, t), K.lerp(tp.top, 22, t) + Math.sin(t * Math.PI) * 4, 0); bk.rotation.z = -t * 1.5; });
          residue.visible = true; excess.visible = false; await S.tween(1100, t => { bk.setLevel(5 * (1 - t)); fl.setLevel(t * 4); }); await S.tween(500, t => { bk.rotation.z = -1.5 * (1 - t); bk.position.set(K.lerp(6, -20, t), K.lerp(22, tp.top, t), 0); }); }
        if (id === "evap") { bas.setLevel(2); steam.setRate(10); fl.setLevel(0); await S.tween(1800, t => bas.setLevel(2 - t * .9)); crystals.visible = true; crystals.scale.setScalar(.35); steam.setRate(0); }
        if (id === "cool") await S.tween(1500, t => { crystals.scale.setScalar(.35 + t * .65); bas.setLevel(1.1 - t * .5); });
        if (id === "dry") { bas.setLevel(0); await S.wait(500); }
      },
      reset() { bk.setLevel(0); bk.setColor(0xe9f3f7, .4); cuo.scale.setScalar(1); excess.visible = residue.visible = crystals.visible = false; fl.setLevel(0); bas.setLevel(0); bn.flame(false); }
    };
  }
};

/* ---------- 2. Titration ---------- */
const ENDPOINT = 23.45 + (Math.random() - .5) * .3;
const titration = {
  id: "c-titration", sci: "chemistry", num: 2, triple: true, title: "Titration", kind: "measure",
  short: "Find the exact volume of acid that neutralises 25.0 cm³ of sodium hydroxide.",
  aim: "Find the volume of 0.100 mol/dm³ hydrochloric acid that exactly neutralises 25.0 cm³ of sodium hydroxide solution, and use it to work out the alkali's concentration.",
  vars: { iv: "(Repeat titrations: rough, then accurate ones)", dv: "Titre: volume of acid added at the end point", cv: ["25.0 cm³ of alkali, measured with a pipette", "Same indicator, same amount (phenolphthalein)", "Same concentration of acid"] },
  kit: ["Burette", "25.0 cm³ pipette and filler", "Conical flask", "White tile", "Phenolphthalein indicator", "0.100 mol/dm³ hydrochloric acid", "Sodium hydroxide solution", "Funnel"],
  method: ["Use a pipette and filler to put exactly 25.0 cm³ of sodium hydroxide solution into a conical flask. Add a few drops of phenolphthalein: it turns pink.",
    "Fill the burette with hydrochloric acid (remove the funnel) and record the starting reading at eye level, from the bottom of the meniscus.",
    "Stand the flask on a white tile. Add acid from the burette while swirling the flask.", "Near the end point, add the acid drop by drop. Stop as soon as the pink colour disappears and the solution stays colourless.",
    "Record the final reading. Titre = final reading − starting reading.", "Do a rough titration first, then repeat until you have concordant results (within 0.10 cm³ of each other). Take the mean of the concordant titres."],
  hazards: [["Sodium hydroxide", "Irritant / corrosive to eyes", "Wear eye protection; use a pipette filler, never your mouth"], ["Hydrochloric acid", "Irritant", "Wear eye protection; fill the burette below eye level using a funnel"]],
  iv: { label: "Titration", values: ["Rough", "1", "2", "3"] },
  dv: { label: "Titre", unit: "cm³", dp: 2 },
  repeats: 1, interactive: true, anomaly: false, graph: false,
  cols: [["Start reading", "cm³", 2], ["Final reading", "cm³", 2]],
  runLabel: "Start the titration",
  how: "Hold <b>Pour</b> to let acid run in quickly, then use <b>One drop</b> near the end. Stop when the pink just disappears and press <b>Read the burette</b>. Aim for concordant titres (within 0.10 cm³).",
  summary(A) {
    const t = ["1", "2", "3"].map(v => A.readings(v)[0]).filter(x => x != null);
    if (t.length < 2) return "";
    let best = null;
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) if (Math.abs(t[i] - t[j]) <= .101 && (!best || Math.abs(t[i] - t[j]) < best.d)) best = { d: Math.abs(t[i] - t[j]), v: [t[i], t[j]] };
    if (!best) return `<p>Your accurate titres aren't within 0.10 cm³ of each other yet. <b>Start again</b> and be more careful near the end point.</p>`;
    const conc = t.filter(x => Math.abs(x - best.v[0]) <= .101 && Math.abs(x - best.v[1]) <= .101);
    const mean = conc.reduce((a, b) => a + b, 0) / conc.length;
    this._mean = mean;
    return `<p>Concordant titres: <b>${conc.map(x => x.toFixed(2)).join(", ")} cm³</b>. Mean titre = <b>${mean.toFixed(2)} cm³</b>.</p>`;
  },
  calc: { q: "Use your mean titre to work out the concentration of the sodium hydroxide in mol/dm³. HCl + NaOH → NaCl + H₂O", unit: "mol/dm³", tol: .015, dp: 3,
    answer(A) { const t = ["1", "2", "3"].map(v => A.readings(v)[0]); const m = titration._mean || t.reduce((a, b) => a + b, 0) / t.length; return .1 * m / 25; },
    working(A, ans) { const m = ans * 25 / .1; return `<p>Moles of HCl = 0.100 × ${m.toFixed(2)} ÷ 1000 = ${(ans * .025).toFixed(5)} mol.</p><p>The ratio is 1 : 1, so moles of NaOH = ${(ans * .025).toFixed(5)} mol.</p><p>Concentration = ${(ans * .025).toFixed(5)} ÷ 0.0250 = <b>${ans.toFixed(3)} mol/dm³</b>.</p>`; } },
  conclusion: `<p>At the end point the acid has exactly neutralised the alkali: H⁺ + OH⁻ → H₂O. Phenolphthalein is pink in alkali and colourless in acid, so the colour change shows the end point.</p><p>Concordant titres show your results are <b>repeatable</b>. Leaving out the rough titre (and any that aren't concordant) makes the mean more accurate.</p>`,
  qs: [
    { q: "Why is a white tile placed under the conical flask?", m: 1, a: ["To see the colour change (end point) more clearly"] },
    { q: "Why is the acid added drop by drop near the end point?", m: 1, a: ["So you don't overshoot / add too much acid past the end point"] },
    { q: "What are concordant results?", m: 1, a: ["Titres within 0.10 cm³ of each other"] },
    { q: "25.0 cm³ of sodium hydroxide is neutralised by 20.00 cm³ of 0.150 mol/dm³ sulfuric acid. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Calculate the concentration of the sodium hydroxide.", m: 4, a: ["Moles H₂SO₄ = 0.150 × 0.02000 = 0.00300 mol (1)", "Moles NaOH = 2 × 0.00300 = 0.00600 mol (1)", "Concentration = 0.00600 ÷ 0.0250 (1)", "= 0.240 mol/dm³ (1)"] },
    { q: "Why is a pipette used to measure the alkali, not a measuring cylinder?", m: 1, a: ["A pipette is more accurate / measures exactly 25.0 cm³"] }
  ],
  tips: ["Record burette readings to 2 decimal places, ending in 0 or 5 (e.g. 23.45).", "Leave the rough titration out of the mean.", "Don't forget the mole ratio from the balanced equation, and to divide cm³ by 1000."],
  cam: { pos: [18, 40, 58], at: [0, 22, 0] },
  scene(S) {
    const st = K.stand(62); st.position.set(-1, 0, 0); S.add(st); st.clamp(44, 6);
    const bur = K.cylinder({ r: .8, h: 50, liquid: 0xeef6ff, opacity: .3 }); bur.children.at(-1).visible = false; bur.position.set(0, 17, 0); S.add(K.tag(bur, "Burette", "Adds acid a drop at a time and measures the volume added, to 0.05 cm³. Read the bottom of the meniscus."));
    const tip = K.mesh(new THREE.CylinderGeometry(.25, .1, 3, 10), K.glassMat(), 0, 16.5, 0); S.add(tip);
    const tap = K.mesh(new THREE.BoxGeometry(2.6, .5, .5), K.mat(0x2a6ac9), 0, 18.5, 0); S.add(K.tag(tap, "Burette tap", "Open it fully to run acid in quickly, then a drop at a time near the end point."));
    const tile = K.mesh(new THREE.BoxGeometry(14, .6, 14), K.mat(0xffffff, { roughness: .2 }), 0, .3, 0); S.add(K.tag(tile, "White tile", "Makes the colour change of the indicator easier to see."));
    const fl = K.flask({ r: 4.5, h: 12, liquid: 0xff4fb5, opacity: .55, level: 2.6 }); fl.position.set(0, .6, 0); S.add(fl);
    const dropS = K.bubbles(S, { from: () => new THREE.Vector3(0, 15, 0), speed: -22, top: 99, size: .18, max: 30 }); S.add(dropS);
    const scale = S.add(K.label("0.00", { size: 3.2 })); scale.position.set(5, 44, 0);
    let added = 0, start = 0;
    const show = () => { const lvl = 67 - (start + added) * 1.0; bur.setLevel(Math.max(18, lvl)); scale.set((start + added).toFixed(2) + " cm³"); scale.position.y = Math.max(18, lvl) + 17;
      const pink = added < ENDPOINT - .06 ? 1 : added < ENDPOINT ? .4 : 0; fl.setColor(new THREE.Color(0xf2f6ff).lerp(new THREE.Color(0xff4fb5), pink), .3 + pink * .3); fl.setLevel(2.6 + added * .06); };
    return {
      set() {},
      run(v) {
        return new Promise(res => {
          start = Math.round((Math.random() * 1.2) * 20) / 20; added = 0; show();
          const rough = v === "Rough";
          const h = hudButtons(`<b>${rough ? "Rough titration" : "Titration " + v}</b>: start reading <b>${start.toFixed(2)} cm³</b><div class="row catch" style="justify-content:center"><button type="button" class="pri" data-pour>Hold to pour</button><button type="button" data-drop>One drop</button><button type="button" data-read>Read the burette</button><button type="button" data-cancel>Cancel</button></div>`);
          let pouring = false, raf = 0, last = 0;
          const tick = now => { if (!pouring) return; const dt = Math.min(.05, (now - last) / 1000); last = now; added += dt * 2.2 * S.speed; dropS.setRate(25); show(); raf = requestAnimationFrame(tick); };
          const stop = () => { pouring = false; cancelAnimationFrame(raf); dropS.setRate(0); };
          const pb = h.querySelector("[data-pour]");
          pb.addEventListener("pointerdown", e => { e.preventDefault(); pouring = true; last = performance.now(); raf = requestAnimationFrame(tick); });
          ["pointerup", "pointerleave", "pointercancel"].forEach(ev => pb.addEventListener(ev, stop));
          h.querySelector("[data-drop]").addEventListener("click", () => { added += .05; dropS.burst(1); show(); });
          h.querySelector("[data-cancel]").addEventListener("click", () => { stop(); h.hidden = true; added = 0; show(); res(null); });
          h.querySelector("[data-read]").addEventListener("click", () => {
            stop(); if (added < 1) { S.say("Add some acid first.", "warn"); setTimeout(() => res(null), 900); return; }
            const end = Math.round((start + added) * 20) / 20, titre = +(end - start).toFixed(2);
            const over = added - ENDPOINT;
            S.say(`Final reading ${end.toFixed(2)} cm³, titre <b>${titre.toFixed(2)} cm³</b>${over > .15 ? `. You overshot the end point (the pink went some drops ago).` : over < -.01 ? `. Still pink: you stopped before the end point.` : `. Spot on.`}`);
            res({ value: titre, cols: [start, end] });
            setTimeout(() => { added = 0; show(); }, 1200);
          });
        });
      },
      reset() { added = 0; start = 0; show(); }
    };
  }
};

/* ---------- 3. Electrolysis ---------- */
const ELEC = {
  cucl2: { label: "Copper(II) chloride", c: 0x4aa3c8, cat: "cu", an: "cl" },
  nacl: { label: "Sodium chloride", c: 0xeaf2f6, cat: "h", an: "cl" },
  cuso4: { label: "Copper(II) sulfate", c: 0x2b7bd6, cat: "cu", an: "o" },
  na2so4: { label: "Sodium sulfate", c: 0xeaf2f6, cat: "h", an: "o" }
};
const PROD = {
  cu: { obs: "A pink-brown coating of copper forms on the electrode.", short: "Copper (pink-brown coating)", name: "Copper" },
  h: { obs: "Bubbles of colourless gas. A lighted splint gives a squeaky pop: hydrogen.", short: "Hydrogen (squeaky pop)", name: "Hydrogen" },
  cl: { obs: "Bubbles of pale green gas with a sharp smell. Damp blue litmus paper turns red, then is bleached white: chlorine.", short: "Chlorine (bleaches litmus)", name: "Chlorine" },
  o: { obs: "Bubbles of colourless gas. A glowing splint relights: oxygen.", short: "Oxygen (relights splint)", name: "Oxygen" }
};
const electrolysis = {
  id: "c-electrolysis", sci: "chemistry", num: 3, title: "Electrolysis", kind: "test",
  short: "Electrolyse solutions with inert electrodes and identify the product at each electrode.",
  aim: "Investigate what is formed at each electrode when different aqueous solutions are electrolysed using inert (graphite) electrodes.",
  vars: { iv: "The solution being electrolysed", dv: "The product at each electrode (identified with tests)", cv: ["Same graphite electrodes", "Same voltage (and time)", "Same concentration and volume of solution"] },
  kit: ["Beaker (or petri dish)", "Two graphite rods held in a lid", "Low-voltage power supply (or 6 V)", "Leads and crocodile clips", "Solutions", "Test tubes, splints, damp blue litmus paper"],
  method: ["Pour about 50 cm³ of the solution into the beaker. Put the lid on with the two graphite electrodes dipping in; they must not touch.",
    "Connect the electrodes to the d.c. supply and switch on (about 4 V).", "Watch each electrode. Collect any gas in a small test tube over the electrode, or hold damp litmus paper near the anode.",
    "Test the gases: hydrogen gives a squeaky pop with a lighted splint; oxygen relights a glowing splint; chlorine bleaches damp litmus paper.", "Switch off after a few minutes. Wash the electrodes and repeat with the next solution."],
  hazards: [["Chlorine gas", "Toxic; irritates lungs", "Use a well-ventilated room, run for a short time only, and don't sniff the gas"], ["Copper(II) salts", "Harmful; irritant", "Wear eye protection and wash hands"]],
  samples: Object.entries(ELEC).map(([id, o]) => ({ id, label: o.label })),
  tests: [{ id: "cat", label: "Cathode (−)" }, { id: "an", label: "Anode (+)" }],
  sampleLabel: "Solution", testLabel: "Watch and test the product at",
  how: "Pick a solution, switch on and watch each electrode. Use the tests to identify each product, then fill in the table below.",
  result(s, t) { const e = ELEC[s], p = PROD[t === "cat" ? e.cat : e.an]; return { obs: p.obs, short: p.short }; },
  identify: { prompt: "What forms at the cathode (−)?", options: ["Copper", "Hydrogen"], answer: { cucl2: "Copper", nacl: "Hydrogen", cuso4: "Copper", na2so4: "Hydrogen" } },
  conclusion: `<p><b>At the cathode</b>: the metal forms if it is less reactive than hydrogen (copper). Otherwise hydrogen gas forms (sodium is more reactive than hydrogen).</p><p><b>At the anode</b>: if the solution contains halide ions (chloride), the halogen forms (chlorine). Otherwise oxygen forms, from hydroxide ions in the water (sulfate ions are not discharged).</p><p>Half equations: Cu²⁺ + 2e⁻ → Cu &nbsp;·&nbsp; 2H⁺ + 2e⁻ → H₂ &nbsp;·&nbsp; 2Cl⁻ → Cl₂ + 2e⁻ &nbsp;·&nbsp; 4OH⁻ → O₂ + 2H₂O + 4e⁻</p>`,
  qs: [
    { q: "Explain why hydrogen, not sodium, is produced at the cathode when sodium chloride solution is electrolysed.", m: 2, a: ["Sodium is more reactive than hydrogen (1)", "So H⁺ ions (from water) are discharged / gain electrons instead (1)"] },
    { q: "Describe the test for chlorine and its result.", m: 2, a: ["Damp (blue) litmus paper (1)", "Is bleached / turns white (1)"] },
    { q: "Write the half equation for the reaction at the anode when copper chloride solution is electrolysed.", m: 2, a: ["2Cl⁻ → Cl₂ + 2e⁻ (correct formulae 1, balanced 1)"] },
    { q: "Why are graphite electrodes used?", m: 1, a: ["They are inert / don't react with the products, and they conduct electricity"] },
    { q: "Predict the products of electrolysing potassium bromide solution.", m: 2, a: ["Cathode: hydrogen (1)", "Anode: bromine (1)"] }
  ],
  tips: ["Cathode = negative, anode = positive (PANIC: Positive Anode, Negative Is Cathode).", "Oxidation Is Loss, Reduction Is Gain (of electrons): reduction happens at the cathode.", "Learn the three gas tests word for word."],
  cam: { pos: [0, 40, 58], at: [0, 10, 0] },
  scene(S) {
    const bk = K.beaker({ r: 6, h: 11, liquid: 0x4aa3c8, level: 8, opacity: .55 }); S.add(bk);
    S.add(K.mesh(new THREE.BoxGeometry(14, .8, 5), K.mat(0x2b2b2b), 0, 11.8, 0));
    const cat = K.mesh(new THREE.CylinderGeometry(.6, .6, 12, 16), K.mat(0x3a3a3c, { roughness: .6 }), -2.6, 8, 0), an = K.mesh(new THREE.CylinderGeometry(.6, .6, 12, 16), K.mat(0x3a3a3c, { roughness: .6 }), 2.6, 8, 0);
    S.add(cat); S.add(an);
    const pp = K.at(K.powerPack(), -24, 0, -10); S.add(pp);
    S.add(K.wire([[-2.6, 14, 0], [-6, 22, -2], [-20, 12, -6], [-22, 4, -4.5]], 0x222222)); S.add(K.wire([[2.6, 14, 0], [4, 24, -4], [-20, 14, -10], [-26, 4, -4.5]], 0xd23c33));
    const bc = K.bubbles(S, { from: () => new THREE.Vector3(-2.6 + (Math.random() - .5) * 1.2, 3 + Math.random() * 5, (Math.random() - .5) * 1.2), speed: 5, top: 8.3, size: .14 }), ba = K.bubbles(S, { from: () => new THREE.Vector3(2.6 + (Math.random() - .5) * 1.2, 3 + Math.random() * 5, (Math.random() - .5) * 1.2), speed: 5, top: 8.3, size: .14 });
    S.add(bc); S.add(ba);
    const lc = S.add(K.label("Cathode (−)", { size: 2.4 })), la = S.add(K.label("Anode (+)", { size: 2.4 })); lc.position.set(-9, 18, 0); la.position.set(9, 18, 0);
    const gas = K.mesh(new THREE.SphereGeometry(3, 16, 12), new THREE.MeshBasicMaterial({ color: 0xc9e86a, transparent: true, opacity: 0, depthWrite: false }), 2.6, 14, 0); S.add(gas);
    const litmus = K.mesh(new THREE.BoxGeometry(1.2, 4, .1), K.mat(0x3d6fd6), 5, 17, 0); litmus.visible = false; S.add(litmus);
    const pick = s => { bk.setColor(ELEC[s].c, ELEC[s].c === 0xeaf2f6 ? .35 : .55); cat.material.color.set(0x3a3a3c); bc.setRate(0); ba.setRate(0); gas.material.opacity = 0; litmus.visible = false; };
    return {
      pick,
      async test(s, t) {
        pick(s); const e = ELEC[s];
        if (e.cat === "cu") { await S.tween(1600, k => cat.material.color.set(new THREE.Color(0x3a3a3c).lerp(new THREE.Color(0xb5673f), k))); } else bc.setRate(30);
        if (e.an === "cl") { ba.setRate(26); await S.tween(1400, k => gas.material.opacity = k * .18); } else ba.setRate(14);
        if (t === "an" && e.an === "cl") { litmus.visible = true; litmus.material.color.set(0x3d6fd6); await S.tween(900, k => litmus.material.color.set(new THREE.Color(0x3d6fd6).lerp(new THREE.Color(k < .5 ? 0xd94a4a : 0xf6f3ee), k))); }
        await S.wait(900);
      },
      reset() { pick("cucl2"); }
    };
  }
};

/* ---------- 4. Temperature changes ---------- */
const tempModel = V => { const n = Math.min(V * 1.2e-3, .030); return 20 + 57100 * n / ((30 + V) * 4.18) * .92; };
const temperature = {
  id: "c-temperature", sci: "chemistry", num: 4, title: "Temperature changes", kind: "measure",
  short: "Add sodium hydroxide to acid in a polystyrene cup and track the temperature.",
  aim: "Investigate how the volume of sodium hydroxide solution added to hydrochloric acid affects the temperature change.",
  vars: { iv: "Volume of sodium hydroxide added", dv: "Highest temperature reached", cv: ["Volume (30 cm³) and concentration of the hydrochloric acid", "Concentration of the sodium hydroxide", "Same polystyrene cup with a lid"] },
  kit: ["Polystyrene cup and lid, in a beaker for support", "Thermometer", "Measuring cylinders", "Dilute hydrochloric acid (1.0 mol/dm³)", "Sodium hydroxide solution"],
  method: ["Measure 30 cm³ of dilute hydrochloric acid into a polystyrene cup standing in a beaker. Record its temperature.",
    "Add 5 cm³ of sodium hydroxide solution, put the lid on, stir with the thermometer, and record the highest temperature.",
    "Keep adding 5 cm³ portions, recording the highest temperature after each, until 40 cm³ has been added.", "Repeat the whole experiment and work out mean temperatures.", "Plot the highest temperature (y) against the volume of sodium hydroxide (x) and draw two lines of best fit."],
  hazards: [["Sodium hydroxide and hydrochloric acid", "Irritant to eyes and skin", "Wear eye protection; wash off spills"]],
  iv: { label: "Volume of NaOH added", unit: "cm³", values: [5, 10, 15, 20, 25, 30, 35, 40] },
  dv: { label: "Highest temperature", unit: "°C", dp: 1 },
  repeats: 2, anomaly: false,
  runLabel: "Add 5 cm³ and stir",
  model(V, n) { return tempModel(V) + n(.12); },
  fit: "join", yZero: false,
  conclusion: `<p>Neutralisation is <b>exothermic</b>: the temperature rises as sodium hydroxide reacts with the acid. It is highest at about <b>25 cm³</b>, when all the acid has been neutralised.</p><p>After that, adding more sodium hydroxide doesn't react; it just cools and dilutes the mixture, so the temperature falls. Where the two lines of best fit cross shows the volume needed for neutralisation.</p>`,
  calc: { q: "The acid was 30.0 cm³ of 1.00 mol/dm³ HCl. Use the volume of sodium hydroxide at the highest temperature to work out its concentration in mol/dm³.", unit: "mol/dm³", tol: .03, dp: 2,
    answer(A) { const best = A.values.reduce((b, v) => (A.mean(v) ?? -1) > (A.mean(b) ?? -1) ? v : b, A.values[0]); return 30 / best; },
    working(A, ans) { const V = 30 / ans; return `<p>Moles HCl = 1.00 × 0.0300 = 0.0300 mol. Ratio 1 : 1, so moles NaOH = 0.0300 mol in ${V} cm³.</p><p>Concentration = 0.0300 ÷ ${(V / 1000).toFixed(3)} = <b>${ans.toFixed(2)} mol/dm³</b>.</p>`; } },
  qs: [
    { q: "Why is a polystyrene cup used rather than a glass beaker?", m: 2, a: ["Polystyrene is a (good) thermal insulator (1)", "Reduces energy transfer to the surroundings, so the temperature change is more accurate (1)"] },
    { q: "Explain why the temperature falls after 25 cm³ of sodium hydroxide has been added.", m: 2, a: ["All the acid has reacted, so no more energy is released (1)", "Extra (cooler) sodium hydroxide absorbs energy / dilutes the mixture (1)"] },
    { q: "Is this reaction exothermic or endothermic? Give a reason.", m: 1, a: ["Exothermic, because the temperature increases"] },
    { q: "Suggest one improvement to make the results more accurate.", m: 1, a: ["Use a lid / insulate the cup / use smaller portions near the end point / use a digital thermometer or data logger"] }
  ],
  tips: ["Use two straight lines of best fit and read off where they cross.", "Name the cup and the lid as the ways to reduce energy transfer to the surroundings.", "Exothermic = temperature of the surroundings goes up."],
  cam: { pos: [6, 36, 52], at: [0, 9, 0] },
  scene(S) {
    const bk = K.beaker({ r: 4.8, h: 9 }); S.add(bk);
    const cup = K.cup({ r: 3.8, h: 10, liquid: 0xe6f0f5, opacity: .5, level: 3.5 }); S.add(cup);
    const lid = K.mesh(new THREE.CylinderGeometry(4.3, 4.3, .5, 28), K.mat(0xf2f1ec, { roughness: 1 }), 0, 10.3, 0); S.add(lid);
    const th = K.at(K.thermometer({ len: 24, T: 20 }), .8, 1, 0); S.add(th);
    const mc = K.at(K.cylinder({ r: 1.6, h: 22, liquid: 0xeef3f6, opacity: .45, level: 16 }), -16, 0, 6); S.add(mc);
    const tl = S.add(K.label("20.0 °C", { size: 3.4 })); tl.position.set(4, 30, 0);
    let T = 20, vol = 0;
    return {
      set(V) { },
      async run(V, y, trial, fast) {
        if (V === 5) { T = 20; th.set(20); cup.setLevel(3.5); }
        await S.tween(fast ? 150 : 600, t => { mc.position.set(K.lerp(-16, -5, t), Math.sin(t * Math.PI) * 6 + t * 10, K.lerp(6, 0, t)); mc.rotation.z = -t * 1.6; });
        await S.tween(fast ? 150 : 500, t => cup.setLevel(3.5 + (V - 5 + 5 * t) * .14));
        await S.tween(fast ? 100 : 400, t => { mc.position.set(K.lerp(-5, -16, t), K.lerp(10, 0, t), K.lerp(0, 6, t)); mc.rotation.z = -1.6 * (1 - t); });
        const from = T; await S.tween(fast ? 200 : 900, t => { const now = K.lerp(from, y, t); th.set(now); tl.set(now.toFixed(1) + " °C"); }); T = y;
      },
      reset() { T = 20; th.set(20); cup.setLevel(3.5); tl.set("20.0 °C"); }
    };
  }
};

/* ---------- 5a. Rates: disappearing cross ---------- */
const cross = {
  id: "c-rates-cross", sci: "chemistry", num: "5a", title: "Rates of reaction: disappearing cross", kind: "measure",
  short: "How does concentration affect the rate of the thiosulfate and acid reaction?",
  aim: "Investigate how the concentration of sodium thiosulfate affects the rate of its reaction with hydrochloric acid, by timing how long a cross takes to disappear.",
  vars: { iv: "Concentration of sodium thiosulfate", dv: "Time for the cross to disappear", cv: ["Volume (10 cm³) and concentration of hydrochloric acid", "Total volume of thiosulfate solution (50 cm³)", "Temperature", "Same cross, same person watching from above"] },
  kit: ["Conical flask", "Paper with a black cross", "Measuring cylinders", "Sodium thiosulfate solution (40 g/dm³) and water", "Dilute hydrochloric acid", "Stopwatch"],
  method: ["Measure 50 cm³ of sodium thiosulfate solution into a conical flask standing on a cross drawn on paper.", "Add 10 cm³ of dilute hydrochloric acid, swirl, and start the stopwatch.",
    "Look down through the flask. Stop the clock when you can no longer see the cross, and record the time.", "Repeat with lower concentrations, made by mixing the thiosulfate with water (e.g. 40 cm³ + 10 cm³ water for 32 g/dm³), keeping the total volume 50 cm³.",
    "Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + S(s) + SO₂(g) + H₂O(l): the sulfur precipitate makes it cloudy."],
  hazards: [["Sulfur dioxide gas", "Can trigger asthma", "Ventilate the room; pour the mixture away into a fume cupboard or sink with plenty of water straight away"], ["Hydrochloric acid", "Irritant", "Wear eye protection"]],
  iv: { label: "Concentration of thiosulfate", unit: "g/dm³", values: [8, 16, 24, 32, 40] },
  dv: { label: "Time for the cross to disappear", short: "Time", unit: "s", dp: 1 },
  repeats: 3, interactive: true,
  runLabel: "Add the acid and start the clock",
  how: "You're the one watching! Add the acid, then look down through the flask. Press <b>Stop the clock</b> (or the space bar) the moment you can no longer see the cross. The clock runs fast so you don't wait so long. <b>Do all the rest</b> finishes the readings for you.",
  model(c, n) { const t = 700 / c; return t * (1 + n(.03)); },
  fit: "curve",
  graphY: null,
  conclusion: `<p>The higher the concentration, the <b>shorter</b> the time, so the faster the reaction. Rate is proportional to 1 ÷ time.</p><p>At a higher concentration there are more particles in the same volume, so there are <b>more frequent collisions</b> between reacting particles, and so more successful collisions each second.</p>`,
  calc: { q: "Work out the rate of reaction (1 ÷ time) for 40 g/dm³, using your mean time. Give your answer in /s.", unit: "/s", tol: .04, dp: 3, answer(A) { return 1 / A.mean(40); }, working(A, ans) { return `<p>Rate = 1 ÷ ${A.mean(40).toFixed(1)} s = <b>${ans.toFixed(3)} /s</b>.</p>`; } },
  qs: [
    { q: "Explain, in terms of particles, why increasing the concentration increases the rate of reaction.", m: 3, a: ["More particles in the same volume (1)", "More frequent collisions (1)", "So more successful collisions per second (1)"] },
    { q: "Why must the same person watch the cross every time?", m: 1, a: ["People judge when the cross disappears differently, so it keeps the end point the same / reduces error"] },
    { q: "Why is the total volume kept at 50 cm³?", m: 1, a: ["So the depth of liquid you look through is the same / the only variable changing is concentration"] },
    { q: "Suggest a more accurate way of measuring when the cross disappears.", m: 1, a: ["Use a light sensor and data logger (measures cloudiness/light level)"] }
  ],
  tips: ["Higher concentration → shorter time → faster rate: don't mix up time and rate.", "Say 'more frequent collisions', not just 'more collisions'.", "The other method measures gas: see part 5b."],
  cam: { pos: [0, 48, 46], at: [0, 6, 0] },
  scene(S) {
    const paper = K.canvasTex(256, 256, c => { c.fillStyle = "#fbfaf6"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#111"; c.lineWidth = 18; c.lineCap = "round"; c.beginPath(); c.moveTo(60, 60); c.lineTo(196, 196); c.moveTo(196, 60); c.lineTo(60, 196); c.stroke(); });
    const pp = K.mesh(new THREE.PlaneGeometry(16, 16), K.mat(0xffffff, { map: paper.tex, roughness: 1 }), 0, .05, 0); pp.rotation.x = -Math.PI / 2; S.add(pp);
    const fl = K.flask({ r: 5, h: 13, liquid: 0xf3f4f0, opacity: .1, level: 4 }); fl.position.y = .1; S.add(fl);
    const clock = K.at(K.stopclock(), 15, 0, 6); S.add(clock);
    const acid = K.at(K.cylinder({ r: 1.3, h: 16, liquid: 0xeef3f6, opacity: .4, level: 6 }), -14, 0, 4); S.add(acid);
    const CLEAR = new THREE.Color(0xf3f4f0), CLOUDY = new THREE.Color(0xf2e6a6);
    const cloud = k => fl.setColor(CLEAR.clone().lerp(CLOUDY, Math.min(1, k)), Math.min(.985, .1 + Math.pow(Math.max(0, k), 1.4) * .885));
    const pour = async fast => {
      await S.tween(fast ? 150 : 500, k => { acid.position.set(K.lerp(-14, -4, k), Math.sin(k * Math.PI) * 5 + k * 14, 4 - k * 4); acid.rotation.z = -k * 1.8; acid.setLevel(6 - k * 4.5); });
      acid.position.set(-14, 0, 4); acid.rotation.z = 0; acid.setLevel(6);
    };
    const RATE = 6; // the clock runs 6 times faster than real time
    return {
      set() { cloud(0); clock.set("0.0"); },
      async run(c, t, trial, fast) {
        cloud(0); clock.set("0.0");
        if (t != null) { // done for you
          await pour(fast);
          const dur = Math.min(4000, t * 45);
          await S.tween(fast ? Math.min(600, dur) : dur, k => { cloud(k); clock.set((t * k).toFixed(1)); });
          await S.wait(fast ? 80 : 600);
          return;
        }
        // hands-on: you decide when the cross has gone
        const T = 700 / c * (1 + (Math.random() + Math.random() + Math.random() - 1.5) * .05);
        await pour(false);
        await S.look([0, 44, 3], [0, 0, 0], 700);
        return new Promise(res => {
          const hud = document.getElementById("hud"); hud.hidden = false; hud.className = "hud";
          hud.innerHTML = `Look down through the flask at the cross…<div class="big" data-t>0.0 s</div><div class="row catch" style="justify-content:center"><button type="button" class="pri" data-stop>Stop the clock</button></div>`;
          const out = hud.querySelector("[data-t]");
          let s = 0, done = false;
          const finish = (val, msg, kind) => {
            if (done) return; done = true; S.unframe(f); removeEventListener("keydown", key, true);
            hud.className = "hud" + (kind ? " " + kind : ""); hud.innerHTML = msg;
            S.home(700); res(val);
          };
          const stop = () => {
            if (s < T * .55) return finish(null, "Too soon: you could still see the cross clearly. Try that one again.", "warn");
            finish(Math.round(s * 10) / 10, `You stopped the clock at <b>${s.toFixed(1)} s</b>.`);
          };
          const key = e => { if (e.code === "Space" || e.key === " ") { e.preventDefault(); e.stopPropagation(); stop(); } };
          addEventListener("keydown", key, true); document.activeElement?.blur?.();
          hud.querySelector("[data-stop]").addEventListener("click", stop);
          const f = S.frame(dt => {
            s += dt * RATE; cloud(s / T); clock.set(s.toFixed(1)); out.textContent = s.toFixed(1) + " s";
            if (s > T * 1.9 + 10) finish(null, "The cross vanished a long time ago! Stop the clock as soon as you can't see it. Try again.", "warn");
          });
        });
      },
      reset() { this.set(); }
    };
  }
};

/* ---------- 5b. Rates: gas collection ---------- */
const gas = {
  id: "c-rates-gas", sci: "chemistry", num: "5b", title: "Rates of reaction: gas collection", kind: "series",
  short: "Measure the volume of hydrogen made by magnesium and acid of different concentrations.",
  aim: "Investigate how the concentration of hydrochloric acid affects the rate of its reaction with magnesium, by measuring the volume of hydrogen given off.",
  vars: { iv: "Concentration of hydrochloric acid", dv: "Volume of hydrogen gas collected", cv: ["Mass and length of magnesium ribbon (0.04 g, 3 cm)", "Volume of acid (50 cm³)", "Temperature"] },
  kit: ["Conical flask with bung and delivery tube", "Gas syringe (or upturned measuring cylinder in a water trough)", "Magnesium ribbon", "Hydrochloric acid at different concentrations", "Stopwatch"],
  method: ["Measure 50 cm³ of hydrochloric acid into the conical flask and connect the gas syringe.", "Add a 3 cm strip of magnesium ribbon, quickly put the bung in and start the stopwatch.",
    "Record the volume of gas in the syringe every 10 seconds until the reaction stops.", "Repeat with acid of different concentrations.", "Plot volume of gas (y) against time (x) for each concentration. Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)"],
  hazards: [["Hydrochloric acid", "Irritant", "Wear eye protection"], ["Hydrogen gas", "Flammable", "No flames nearby"], ["Gas syringe plunger can be pushed out", "Damage", "Use small pieces of magnesium so the volume stays below the syringe's maximum"]],
  iv: { label: "Acid concentration", unit: "mol/dm³", values: [.5, 1, 1.5, 2], dp: 1 },
  series: { x: { label: "Time", unit: "s", values: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120] }, y: { label: "Volume of gas", unit: "cm³", dp: 0 } },
  runLabel: "Add the magnesium",
  how: "Choose a concentration and add the magnesium. The syringe is read every 10 seconds.",
  model(c, t, n) { return t ? Math.max(0, 40 * (1 - Math.exp(-.025 * c * t)) + n(.5)) : 0; },
  fit: "curve",
  summary(A) { const r = this.iv.values.map(v => { const p = A.run(v); return p && p.length > 2 ? `<li>${v} mol/dm³: ${(p[2][1] / 20).toFixed(2)} cm³/s over the first 20 s</li>` : ""; }).filter(Boolean); return r.length ? `<h3>Mean rate at the start</h3><ul>${r.join("")}</ul>` : ""; },
  conclusion: `<p>The more concentrated the acid, the <b>steeper</b> the line at the start, so the faster the reaction. Each line levels off when the magnesium is used up.</p><p>The lines all level off at the same volume (about 40 cm³) because the same mass of magnesium was used each time and the acid was in excess.</p>`,
  qs: [
    { q: "How can you tell from the graph which reaction was fastest?", m: 1, a: ["Steepest line / greatest gradient at the start"] },
    { q: "Why do all the lines level off at the same volume?", m: 2, a: ["The same mass of magnesium was used (1)", "The magnesium is the limiting reactant / acid is in excess, so the same amount of hydrogen is made (1)"] },
    { q: "Calculate the mean rate of reaction if 30 cm³ of gas is collected in the first 20 s.", m: 2, a: ["Rate = 30 ÷ 20 (1)", "= 1.5 cm³/s (1)"] },
    { q: "Describe how to find the rate at a particular time from the graph.", m: 2, a: ["Draw a tangent to the curve at that time (1)", "Rate = gradient of the tangent (change in y ÷ change in x) (1)"] }
  ],
  tips: ["Mean rate = quantity of product ÷ time taken.", "Use a tangent for the rate at a particular time (Higher).", "Name the limiting reactant when explaining why the lines level off."],
  cam: { pos: [4, 38, 60], at: [10, 10, 0] },
  scene(S) {
    const fl = K.flask({ r: 4.5, h: 12, liquid: 0xeef3f6, opacity: .35, level: 4 }); S.add(fl);
    S.add(K.mesh(new THREE.CylinderGeometry(1.5, 1.3, 2, 16), K.mat(0xd8572a), 0, 13, 0));
    S.add(K.wire([[0, 14, 0], [0, 18, 0], [6, 19, 0], [12, 16, 0]], 0xeef3f6, .3));
    const st = K.stand(28); st.position.set(22, 0, 6); S.add(st);
    const barrel = K.mesh(new THREE.CylinderGeometry(1.6, 1.6, 22, 20, 1, true), K.glassMat(), 23, 16, 0); barrel.rotation.z = Math.PI / 2; S.add(barrel);
    const plunger = new THREE.Group(); plunger.add(K.mesh(new THREE.CylinderGeometry(1.5, 1.5, .8, 20), K.mat(0xdedede), 0, 0, 0)); plunger.add(K.mesh(new THREE.CylinderGeometry(.3, .3, 22, 8), K.glassMat(), 0, 11, 0)); plunger.add(K.mesh(new THREE.CylinderGeometry(1.4, 1.4, .5, 20), K.mat(0xdedede), 0, 22, 0));
    plunger.rotation.z = -Math.PI / 2; S.add(plunger);
    const bb = K.bubbles(S, { from: () => new THREE.Vector3((Math.random() - .5) * 3, 1, (Math.random() - .5) * 3), speed: 5, top: 4, size: .15 }); S.add(bb);
    const rib = K.mesh(new THREE.BoxGeometry(3, .1, .6), K.metalMat(0xd7dbe0, .3), 0, .6, 0); S.add(rib);
    const clock = K.at(K.stopclock(), -14, 0, 8); S.add(clock);
    const tl = S.add(K.label("0 cm³", { size: 3 })); tl.position.set(23, 24, 0);
    const setV = V => { plunger.position.set(13 + V * .45, 16, 0); tl.set(Math.round(V) + " cm³"); };
    setV(0);
    let last = 0;
    return {
      set() { setV(0); rib.visible = true; rib.scale.set(1, 1, 1); bb.setRate(0); clock.set("0.0"); },
      async start() { this.set(); last = 0; },
      async step(c, t, V, i, fast) { const from = last; bb.setRate(V - from > .5 ? 40 * c : 2); await S.tween(t ? (fast ? 120 : 420) : 60, k => { setV(K.lerp(from, V, k)); clock.set((t - 10 + 10 * k).toFixed(0)); rib.scale.x = Math.max(.02, 1 - K.lerp(from, V, k) / 40); }); last = V; },
      async end() { bb.setRate(0); rib.visible = false; },
      reset() { this.set(); }
    };
  }
};

/* ---------- 6. Chromatography ---------- */
const DYES = [
  { name: "A", spots: [[6.0, "#d23c33"]] }, { name: "B", spots: [[2.4, "#2f5fd0"]] }, { name: "C", spots: [[3.6, "#e2b40e"]] },
  { name: "X", spots: [[3.6, "#e2b40e"], [6.0, "#d23c33"]] }
];
const FRONT = 8.0;
const chroma = {
  id: "c-chromatography", sci: "chemistry", num: 6, title: "Chromatography", kind: "steps",
  short: "Separate food colourings on paper and work out their Rf values.",
  aim: "Use paper chromatography to separate coloured substances, identify the dyes in an unknown mixture, and calculate Rf values.",
  vars: null,
  kit: ["Chromatography paper", "Pencil and ruler", "Beaker", "Water (the solvent)", "Capillary tubes", "Food colourings A, B, C and an unknown X", "Lid or watch glass"],
  method: ["Draw a pencil line about 2 cm from the bottom of the paper (the start line).", "Put a small spot of each colouring on the line, spaced apart.",
    "Pour water into the beaker to a depth of about 1 cm, below the start line.", "Hang the paper so its bottom dips in the water but the spots stay above it. Put a lid on.",
    "When the solvent has nearly reached the top, take the paper out and mark the solvent front with a pencil.", "Let it dry. Measure how far each spot and the solvent moved from the start line.",
    "Rf = distance moved by substance ÷ distance moved by solvent."],
  hazards: [["Solvent (if not water, e.g. ethanol)", "Flammable", "Keep away from flames"], ["Dyes", "Stain skin", "Wear gloves if needed"]],
  how: "Put the method in the right order. When the chromatogram is finished, use it to work out Rf values.",
  steps: [
    { id: "line", label: "Draw a start line in pencil about 2 cm from the bottom of the paper", why: "Pencil is used because it's insoluble: it won't run with the solvent like ink would.", hint: "You need a line to put the spots on." },
    { id: "spot", label: "Put a small spot of each colouring on the line", why: "Small, concentrated spots give clear, separate spots on the chromatogram.", hint: "The paper needs its start line first." },
    { id: "solvent", label: "Pour water into a beaker to about 1 cm deep", why: "The level must be below the start line, or the dyes would dissolve into the water in the beaker.", hint: "Get the paper ready before the solvent." },
    { id: "hang", label: "Hang the paper so it dips into the water, spots above the surface, and put on a lid", why: "The lid stops the solvent evaporating. The water soaks up the paper, carrying the dyes with it.", hint: "There needs to be solvent in the beaker first." },
    { id: "wait", label: "Wait, then remove the paper and mark the solvent front", why: "Each dye moves a different distance, depending on how soluble it is in the water and how strongly it's attracted to the paper.", hint: "The paper has to be in the solvent first." },
    { id: "measure", label: "Let it dry and measure the distances from the start line", why: "Measure to the centre of each spot, and to the solvent front.", hint: "You need a finished chromatogram first." }
  ],
  summary(A) {
    if (!A.complete) return "";
    return `<h3>Measurements</h3><div class="tw"><table class="res"><thead><tr><th>Sample</th><th>Spot distance<small>cm</small></th><th>Rf</th></tr></thead><tbody>${DYES.map(d => d.spots.map(([y, c], i) => `<tr><th>${i ? "" : d.name}</th><td><span class="sw" style="--sw:${c}">${y.toFixed(1)}</span></td><td>${(y / FRONT).toFixed(2)}</td></tr>`).join("")).join("")}</tbody></table></div><p class="muted">Solvent front: ${FRONT.toFixed(1)} cm from the start line.</p>`;
  },
  calc: { q: "Dye B moved 2.4 cm and the solvent front moved 8.0 cm. Calculate the Rf value of dye B.", answer: .3, tol: .01, dp: 2, unit: "", working: `<p>Rf = 2.4 ÷ 8.0 = <b>0.30</b>.</p>` },
  conclusion: `<p>Unknown <b>X</b> is a <b>mixture</b>: it separated into two spots, and they match <b>A</b> (Rf 0.75) and <b>C</b> (Rf 0.45), with the same Rf values. A, B and C each gave one spot, so each could be a pure substance in this solvent.</p><p>Different substances have different Rf values in the same solvent because they are attracted differently to the stationary phase (the paper) and the mobile phase (the water).</p>`,
  qs: [
    { q: "Why is the start line drawn in pencil, not pen?", m: 1, a: ["Pencil (graphite) is insoluble, so it won't move with the solvent / ink would separate too"] },
    { q: "Why must the solvent level be below the start line?", m: 1, a: ["Otherwise the dyes would dissolve into the solvent in the beaker instead of moving up the paper"] },
    { q: "A spot moves 4.2 cm and the solvent front moves 6.0 cm. Calculate the Rf value.", m: 2, a: ["Rf = 4.2 ÷ 6.0 (1)", "= 0.70 (1)"] },
    { q: "How does chromatography show whether a substance is pure?", m: 2, a: ["A pure substance gives one spot (in all solvents) (1)", "A mixture gives more than one spot (1)"] },
    { q: "Name the stationary phase and the mobile phase in paper chromatography.", m: 2, a: ["Stationary: the paper (1)", "Mobile: the solvent / water (1)"] }
  ],
  tips: ["Rf is always less than 1 and has no units.", "Measure from the start line, not from the bottom of the paper.", "Matching Rf values (in the same solvent) means the same substance."],
  cam: { pos: [0, 30, 50], at: [0, 14, 0] },
  scene(S) {
    const bk = K.beaker({ r: 7, h: 18, liquid: 0xcfe6f5, opacity: .35 }); S.add(bk);
    const rod = K.mesh(new THREE.CylinderGeometry(.25, .25, 18, 8), K.glassMat(), 0, 19.5, 0); rod.rotation.z = Math.PI / 2; S.add(rod);
    let line = false, spots = false, run = 0, front = false;
    const tex = K.canvasTex(256, 512, (c, W, H) => {
      c.fillStyle = "#fbfaf6"; c.fillRect(0, 0, W, H);
      const cm = H / 20, y0 = H - 2 * cm;
      if (run > 0) { c.fillStyle = "rgba(160,190,220,.18)"; c.fillRect(0, y0 - run * FRONT * cm - cm * 2, W, run * FRONT * cm + cm * 2 + 2 * cm); }
      if (line) { c.strokeStyle = "#555"; c.lineWidth = 2; c.beginPath(); c.moveTo(10, y0); c.lineTo(W - 10, y0); c.stroke(); c.fillStyle = "#333"; c.font = "18px sans-serif"; DYES.forEach((d, i) => c.fillText(d.name, 30 + i * 58 - 5, y0 + 26)); }
      if (spots) DYES.forEach((d, i) => d.spots.forEach(([y, col]) => { c.fillStyle = col; c.globalAlpha = .85; c.beginPath(); c.ellipse(30 + i * 58, y0 - y * cm * run, 9 + run * 4, 9 + run * 2, 0, 0, 7); c.fill(); c.globalAlpha = 1; }));
      if (front) { c.strokeStyle = "#555"; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(10, y0 - FRONT * cm); c.lineTo(W - 10, y0 - FRONT * cm); c.stroke(); c.setLineDash([]); }
    });
    const paper = K.mesh(new THREE.PlaneGeometry(10, 20), new THREE.MeshStandardMaterial({ map: tex.tex, side: THREE.DoubleSide, roughness: 1 }), 0, 30, 6); S.add(paper);
    const place = (y, z) => paper.position.set(0, y, z);
    return {
      async step(id) {
        if (id === "line") { line = true; tex.redraw(); await S.wait(500); }
        if (id === "spot") { spots = true; tex.redraw(); await S.wait(500); }
        if (id === "solvent") await S.tween(900, t => bk.setLevel(t * 1.2));
        if (id === "hang") await S.tween(900, t => place(K.lerp(30, 9.6, t), K.lerp(6, 0, t)));
        if (id === "wait") { await S.tween(3200, t => { run = t; tex.redraw(); }); front = true; tex.redraw(); await S.tween(700, t => place(K.lerp(9.6, 24, t), K.lerp(0, 6, t))); }
        if (id === "measure") { await S.look([0, 30, 52], [0, 22, 6]); }
      },
      reset() { line = spots = front = false; run = 0; tex.redraw(); bk.setLevel(0); place(30, 6); }
    };
  }
};

/* ---------- 7. Identifying ions ---------- */
const IONS = {
  A: { name: "Copper(II) sulfate", c: 0x4a9fe0, flame: ["Blue-green flame", 0x2fd39a], naoh: ["Blue precipitate", 0x2f7fe0], carb: null, hal: null, sulf: ["White precipitate", 0xffffff] },
  B: { name: "Iron(III) chloride", c: 0xd8a54a, flame: ["No distinctive flame colour", null], naoh: ["Orange-brown precipitate", 0xb5531c], carb: null, hal: ["White precipitate", 0xffffff], sulf: null },
  C: { name: "Sodium carbonate", c: 0xeef3f6, flame: ["Yellow flame", 0xffb000], naoh: null, carb: ["Fizzes; gas turns limewater milky", 0xffffff], hal: null, sulf: null },
  D: { name: "Potassium iodide", c: 0xeef3f6, flame: ["Lilac flame", 0xb07cff], naoh: null, carb: null, hal: ["Yellow precipitate", 0xf2dc3a], sulf: null },
  E: { name: "Calcium bromide", c: 0xeef3f6, flame: ["Orange-red flame", 0xff5a1f], naoh: ["White precipitate (stays in excess)", 0xffffff], carb: null, hal: ["Cream precipitate", 0xf1e3b8], sulf: null },
  F: { name: "Aluminium sulfate", c: 0xeef3f6, flame: ["No distinctive flame colour", null], naoh: ["White precipitate that dissolves in excess", 0xffffff], carb: null, hal: null, sulf: ["White precipitate", 0xffffff] }
};
const ION_TESTS = { flame: "Flame test", naoh: "Sodium hydroxide", carb: "Dilute acid (+ limewater)", hal: "Nitric acid + silver nitrate", sulf: "HCl + barium chloride" };
const NONE = { flame: "No distinctive flame colour", naoh: "No precipitate", carb: "No fizzing", hal: "No precipitate", sulf: "No precipitate" };
const ions = {
  id: "c-ions", sci: "chemistry", num: 7, triple: true, title: "Identifying ions", kind: "test",
  short: "Use flame tests and precipitate tests to identify six unknown compounds.",
  aim: "Use chemical tests to identify the positive ions (cations) and negative ions (anions) in unknown ionic compounds.",
  vars: null,
  kit: ["Nichrome wire loop", "Bunsen burner", "Test tubes and rack", "Dropping pipettes", "Sodium hydroxide solution", "Dilute hydrochloric acid and nitric acid", "Silver nitrate solution", "Barium chloride solution", "Limewater", "Unknown solutions A–F"],
  method: ["Flame test: dip a clean nichrome loop in the solution and hold it in the edge of a blue Bunsen flame. Note the colour. Clean the loop in acid between tests.",
    "Metal hydroxides: add a few drops of sodium hydroxide solution and note any precipitate's colour. For a white precipitate, add excess to see if it dissolves.",
    "Carbonates: add dilute acid. If it fizzes, bubble the gas through limewater: carbon dioxide turns it milky.",
    "Halides: add dilute nitric acid, then silver nitrate solution. White = chloride, cream = bromide, yellow = iodide.",
    "Sulfates: add dilute hydrochloric acid, then barium chloride solution. A white precipitate means sulfate."],
  hazards: [["Silver nitrate", "Stains skin; irritant", "Wear gloves and eye protection"], ["Barium chloride", "Toxic", "Use small amounts; wash hands"], ["Sodium hydroxide", "Corrosive/irritant", "Wear eye protection"], ["Bunsen flame", "Burns", "Tie hair back; use the blue flame and a heatproof mat"]],
  samples: Object.keys(IONS).map(id => ({ id, label: "Solution " + id })),
  tests: Object.entries(ION_TESTS).map(([id, label]) => ({ id, label })),
  sampleLabel: "Unknown solution", testLabel: "Test",
  how: "Test each unknown, then name each compound below. You don't need to do every test: choose the ones that tell you what you need.",
  result(s, t) { const r = IONS[s][t]; return r ? { obs: r[0], short: r[0], colour: r[1] != null ? "#" + r[1].toString(16).padStart(6, "0") : null } : { obs: NONE[t], short: NONE[t] }; },
  identify: { prompt: "Name each compound", options: Object.values(IONS).map(o => o.name).concat(["Iron(II) sulfate", "Lithium chloride", "Magnesium bromide"]).sort(), answer: Object.fromEntries(Object.entries(IONS).map(([k, o]) => [k, o.name])) },
  conclusion: `<p>Flame colours: lithium crimson, sodium yellow, potassium lilac, calcium orange-red, copper green. Hydroxide precipitates: copper(II) blue, iron(II) green, iron(III) brown; aluminium, calcium and magnesium are white, and only aluminium hydroxide dissolves in excess.</p><p>Anions: carbonate fizzes (CO₂ turns limewater milky); chloride/bromide/iodide give white/cream/yellow precipitates with silver nitrate; sulfate gives a white precipitate with barium chloride.</p>`,
  qs: [
    { q: "Why is nitric acid added before silver nitrate when testing for halide ions?", m: 1, a: ["To remove carbonate ions, which would also form a precipitate (false positive)"] },
    { q: "Why is hydrochloric acid, not sulfuric acid, used in the sulfate test?", m: 1, a: ["Sulfuric acid contains sulfate ions, so it would always give a positive result"] },
    { q: "A solution gives a crimson flame and a cream precipitate with acidified silver nitrate. Name it.", m: 2, a: ["Lithium (1)", "bromide (1)"] },
    { q: "Explain why a mixture of ions can make flame tests hard to interpret.", m: 1, a: ["Some colours mask others (e.g. sodium's yellow hides other colours)"] },
    { q: "Write an ionic equation for the formation of the blue precipitate with copper(II) ions.", m: 2, a: ["Cu²⁺ + 2OH⁻ → Cu(OH)₂ (correct formulae 1, balanced 1)"] }
  ],
  tips: ["Learn the colours exactly: 'cream', not 'off-white'; 'lilac', not 'purple'.", "Say which acid goes with which test and why.", "Clean the loop between flame tests so you don't carry over ions."],
  cam: { pos: [0, 40, 56], at: [0, 12, 0] },
  scene(S) {
    const rack = K.rack(22, 5); rack.position.set(12, 0, 0); S.add(rack);
    const tube = K.testTube({ r: 1.2, h: 14, liquid: 0xeef3f6, opacity: .45, level: 5 }); tube.position.set(12, 1, 0); S.add(tube);
    const ppt = K.mesh(new THREE.CylinderGeometry(1, .9, 2.2, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0, roughness: 1 }), 12, 3.2, 0); S.add(ppt);
    const fizz = K.bubbles(S, { from: () => new THREE.Vector3(12 + (Math.random() - .5) * 1.5, 1.5, (Math.random() - .5) * 1.5), speed: 6, top: 6, size: .12 }); S.add(fizz);
    const lime = K.testTube({ r: 1.2, h: 14, liquid: 0xf1f4f6, opacity: .35, level: 6 }); lime.position.set(18, 1, 0); lime.visible = false; S.add(lime);
    const bn = K.at(K.bunsen(), -14, 0, 0); S.add(bn); S.frame((dt, t) => bn.tick(t));
    const loop = new THREE.Group(); loop.add(K.mesh(new THREE.CylinderGeometry(.08, .08, 14, 6), K.metalMat(), 0, 7, 0)); loop.add(K.mesh(new THREE.TorusGeometry(.5, .08, 6, 14), K.metalMat(), 0, 0, 0)); loop.position.set(-6, 12, 4); loop.rotation.z = .9; S.add(loop);
    const drop = K.mesh(new THREE.CylinderGeometry(.35, .2, 8, 10), K.glassMat(), 12, 20, 0); drop.add(K.mesh(new THREE.SphereGeometry(.7, 10, 8), K.mat(0xd23c33), 0, 4.2, 0)); drop.visible = false; S.add(drop);
    const tl = S.add(K.label("", { size: 3 })); tl.position.set(4, 26, 0); tl.visible = false;
    const pick = s => { tube.setColor(IONS[s].c, IONS[s].c === 0xeef3f6 ? .35 : .6); ppt.material.opacity = 0; fizz.setRate(0); lime.visible = false; bn.flame(false); loop.position.set(-6, 12, 4); tl.visible = false; };
    return {
      pick,
      async test(s, t, r) {
        pick(s); const o = IONS[s];
        if (t === "flame") { bn.flame(true); await S.tween(700, k => loop.position.set(K.lerp(-6, -12.6, k), K.lerp(12, 15.6, k), K.lerp(4, 0, k))); if (o.flame[1] != null) bn.flame(true, o.flame[1]); await S.wait(1500); }
        else {
          drop.visible = true; await S.tween(500, k => drop.position.y = K.lerp(24, 18, k)); await S.wait(300);
          if (t === "carb" && o.carb) { fizz.setRate(40); lime.visible = true; await S.tween(1400, k => lime.setColor(new THREE.Color(0xf1f4f6).lerp(new THREE.Color(0xffffff), k), .35 + k * .55)); }
          else if (o[t]) { ppt.material.color.set(o[t][1]); await S.tween(1200, k => ppt.material.opacity = k * .92); if (s === "F" && t === "naoh") { await S.wait(400); await S.tween(1000, k => ppt.material.opacity = .92 * (1 - k)); } }
          else await S.wait(900);
          drop.visible = false;
        }
        tl.set(r.short.length > 34 ? r.short.slice(0, 32) + "…" : r.short); tl.visible = true;
        await S.wait(700);
      },
      reset() { pick("A"); }
    };
  }
};

/* ---------- 8. Water purification ---------- */
const WATERS = {
  tap: { label: "Tap water", pH: 7, ui: 0x3fae49, solid: .02 },
  sea: { label: "Sea water", pH: 8, ui: 0x2e8f87, solid: 1.75 },
  pond: { label: "Pond water", pH: 6, ui: 0x9cc23a, solid: .06 },
  dist: { label: "Distilled water", pH: 7, ui: 0x3fae49, solid: 0 }
};
const water = {
  id: "c-water", sci: "chemistry", num: 8, title: "Water purification", kind: "test",
  short: "Test water samples for pH and dissolved solids, and purify sea water by distillation.",
  aim: "Analyse samples of water for pH and dissolved solids, and purify a sample of salt water by distillation.",
  vars: null,
  kit: ["Universal indicator paper (or a pH meter)", "Evaporating basin", "Balance", "Bunsen burner, tripod, gauze", "Round-bottomed flask, condenser, thermometer, beaker (distillation)", "Water samples"],
  method: ["pH: dip a glass rod in the sample, touch it on universal indicator paper and compare the colour with the chart (or use a pH meter).",
    "Dissolved solids: weigh an empty evaporating basin. Add 50 cm³ of the sample and heat until all the water has evaporated. Weigh again; the difference is the mass of dissolved solids.",
    "Distillation: heat salt water in a flask with a thermometer at the side arm. Water boils, the steam is cooled in the condenser and drips into a beaker as pure water. Check it boils at 100 °C."],
  hazards: [["Hot apparatus and steam", "Burns", "Let it cool before touching; keep the cold water running through the condenser"], ["Boiling liquid bumping", "Scalds", "Add anti-bumping granules; don't heat the flask dry"]],
  samples: Object.entries(WATERS).map(([id, o]) => ({ id, label: o.label })),
  tests: [{ id: "ph", label: "pH" }, { id: "solid", label: "Dissolved solids (evaporate 50 cm³)" }, { id: "distil", label: "Distil it" }],
  optional: (s, t) => t === "distil" && s !== "sea",
  sampleLabel: "Water sample", testLabel: "Test",
  how: "Test the pH and the dissolved solids of each sample, then distil the sea water.",
  result(s, t) {
    const w = WATERS[s];
    if (t === "ph") return { obs: `Universal indicator turns ${w.pH === 7 ? "green" : w.pH > 7 ? "blue-green" : "yellow-green"}: pH ${w.pH}`, short: `pH ${w.pH}`, colour: "#" + w.ui.toString(16).padStart(6, "0") };
    if (t === "solid") return { obs: `Basin before 48.31 g, after evaporating ${(48.31 + w.solid).toFixed(2)} g: ${w.solid.toFixed(2)} g of dissolved solids in 50 cm³ (${(w.solid * 20).toFixed(1)} g/dm³)`, short: `${w.solid.toFixed(2)} g in 50 cm³` };
    return s === "sea" ? { obs: "The thermometer reads 100 °C while the water boils off; colourless pure water collects in the beaker and salt is left in the flask.", short: "Boils at 100 °C; pure water collected" } : { obs: "Distils at 100 °C, leaving very little behind.", short: "Boils at 100 °C" };
  },
  conclusion: `<p>Sea water has by far the most dissolved solids (mainly salt, about 35 g/dm³). Distilled water leaves no residue and boils at exactly 100 °C, which shows it's pure water. Tap water is <b>potable</b> (safe to drink) but not pure: it still contains small amounts of dissolved substances.</p><p>Distillation separates water from salt because water has a much lower boiling point; it is used to make drinking water in some dry countries, but it needs a lot of energy.</p>`,
  qs: [
    { q: "What is the difference between pure water and potable water?", m: 2, a: ["Pure water contains only water molecules / no dissolved substances (1)", "Potable water is safe to drink but can contain dissolved substances (1)"] },
    { q: "How could you show that the distilled water is pure?", m: 1, a: ["It boils at exactly 100 °C / leaves no residue when evaporated"] },
    { q: "Give one reason why distillation is not usually used to make drinking water in the UK.", m: 1, a: ["It needs a lot of energy (so is expensive); the UK has plenty of fresh water"] },
    { q: "Describe how to find the mass of dissolved solids in a sample of water.", m: 3, a: ["Weigh an empty evaporating basin (1)", "Add a measured volume of water and heat to evaporate all the water (1)", "Reweigh; the increase in mass is the mass of dissolved solids (1)"] }
  ],
  tips: ["Potable ≠ pure.", "Say why the thermometer is at the side arm: it measures the temperature of the vapour being collected.", "Cold water goes into the condenser at the bottom and out at the top."],
  cam: { pos: [4, 44, 68], at: [6, 12, 0] },
  scene(S) {
    const tp = K.at(K.tripod(16), -20, 0, 0); S.add(tp);
    const bn = K.at(K.bunsen(), -20, 0, 0); S.add(bn); S.frame((dt, t) => bn.tick(t));
    const bas = K.basin({ r: 5, liquid: 0xcfe6f5, opacity: .5 }); bas.position.set(-20, tp.top, 0); S.add(bas);
    const salt = K.mesh(new THREE.CylinderGeometry(3, 3.2, .3, 24), K.mat(0xffffff, { roughness: 1 }), -20, tp.top + .45, 0); salt.visible = false; S.add(salt);
    const bal = K.at(K.balance(), -40, 0, 10); S.add(bal);
    const ui = K.mesh(new THREE.BoxGeometry(5, .1, 2), K.mat(0xf2d16b), 0, .2, 16); S.add(ui);
    // distillation
    const rb = K.vessel([[.001, 0], [3, .5], [4.5, 3], [4.6, 5], [3, 8], [1.2, 9.4], [1.2, 13], [1.4, 13.2]], { liquid: 0xcfe6f5, level: 3.5, opacity: .45 }); rb.position.set(14, 17, 0); S.add(K.tag(rb, "Round-bottomed flask", "Heated to boil the sea water; the steam goes into the condenser."));
    const tp2 = K.at(K.tripod(16), 14, 0, 0); S.add(tp2); const bn2 = K.at(K.bunsen(), 14, 0, 0); S.add(bn2); S.frame((dt, t) => bn2.tick(t));
    const cond = K.mesh(new THREE.CylinderGeometry(1.4, 1.4, 26, 16), K.glassMat(), 26, 26, 0); cond.rotation.z = Math.PI / 2 + .35; S.add(cond);
    const inner = K.mesh(new THREE.CylinderGeometry(.5, .5, 30, 10), K.glassMat(), 26, 26, 0); inner.rotation.z = Math.PI / 2 + .35; S.add(inner);
    const th = K.at(K.thermometer({ len: 14 }), 14, 26, 0); S.add(th);
    const col = K.beaker({ r: 3.5, h: 8, liquid: 0xe8f2f8, opacity: .35 }); col.position.set(40, 0, 0); S.add(col);
    const drips = K.bubbles(S, { from: () => new THREE.Vector3(38.4, 19, 0), speed: -14, top: 99, size: .2, max: 15 }); S.add(drips);
    const steam = K.bubbles(S, { origin: new THREE.Vector3(-20, tp.top + 2, 0), spread: 5, speed: 5, top: 36, size: .4, max: 30 }); S.add(steam);
    const tl = S.add(K.label("", { size: 3 })); tl.visible = false;
    const pick = s => { bas.setLevel(0); salt.visible = false; bn.flame(false); bn2.flame(false); tl.visible = false; ui.material.color.set(0xf2d16b); drips.setRate(0); steam.setRate(0); th.set(20); bal.set("0.00"); };
    return {
      pick,
      async test(s, t, r) {
        pick(s); const w = WATERS[s];
        if (t === "ph") { await S.tween(1000, k => ui.material.color.set(new THREE.Color(0xf2d16b).lerp(new THREE.Color(w.ui), k))); tl.position.set(0, 8, 16); }
        if (t === "solid") { bal.set("48.31"); bas.setLevel(1.8); bn.flame(true); steam.setRate(12); await S.tween(2200, k => bas.setLevel(1.8 * (1 - k))); steam.setRate(0); bn.flame(false); salt.visible = w.solid > .01; salt.scale.y = Math.max(.2, w.solid); bal.set((48.31 + w.solid).toFixed(2)); tl.position.set(-30, 26, 8); }
        if (t === "distil") { bn2.flame(true); await S.tween(1000, k => th.set(K.lerp(20, 100, k))); drips.setRate(6); await S.tween(2200, k => { col.setLevel(k * 3); rb.setLevel(3.5 - k * 1.5); }); drips.setRate(0); bn2.flame(false); tl.position.set(26, 38, 0); }
        tl.set(r.short); tl.visible = true; await S.wait(600);
      },
      reset() { pick("tap"); col.setLevel(0); rb.setLevel(3.5); }
    };
  }
};

export default [salts, titration, electrolysis, temperature, cross, gas, chroma, ions, water];
