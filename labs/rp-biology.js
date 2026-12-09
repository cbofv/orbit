/* The Orchard · Practicals lab: AQA GCSE Biology (8461) required practicals 1–10. */
import * as K from "./kit.js";
const { THREE } = K;

/* ---------- 1. Microscopy ---------- */
const FOV = { "×40": 4500, "×100": 1800, "×400": 450 }, CELL = 250; // field of view diameter and onion cell length, µm
function onionView(g, W, H, mag, stained) {
  g.fillStyle = stained ? "#f3e2b0" : "#eef1ea"; g.fillRect(0, 0, W, H);
  const px = W / FOV[mag]; // pixels per µm
  const cl = CELL * px, cw = CELL * .38 * px;
  g.save(); g.translate(W / 2, H / 2); g.rotate(-.12);
  g.strokeStyle = stained ? "#9a6b2a" : "#9aa39a"; g.lineWidth = Math.max(1, cl / 60);
  for (let r = -40; r <= 40; r++) {
    const off = (r % 2) * cl / 2;
    for (let c = -40; c <= 40; c++) {
      const x = c * cl + off - cl / 2, y = r * cw - cw / 2;
      if (Math.abs(x) > W || Math.abs(y) > H) continue;
      g.strokeRect(x, y, cl, cw);
      if (cl > 30) { g.fillStyle = stained ? "#6b3f12" : "#b9c0b5"; g.beginPath(); g.ellipse(x + cl * (.3 + ((r * 7 + c * 3) % 5) * .08), y + cw / 2, cw * .18, cw * .14, 0, 0, 7); g.fill(); }
    }
  }
  g.restore();
}
const microscopy = {
  id: "b-microscopy", sci: "biology", num: 1, title: "Microscopy", kind: "measure",
  short: "Look at onion cells under a light microscope and estimate their size.",
  aim: "Use a light microscope to observe, draw and label onion epidermis cells, and estimate their size.",
  vars: { iv: "Magnification (objective lens)", dv: "Number of cells across the field of view", cv: ["Same slide and the same part of the onion", "Same eyepiece lens (×10)"] },
  kit: ["Light microscope", "Onion", "Forceps and scalpel", "Microscope slide and coverslip", "Iodine solution", "Dropping pipette", "Ruler (or eyepiece graticule)"],
  method: ["Peel a thin layer of epidermis from the inside of an onion layer with forceps.", "Lay it flat on a drop of water on a slide. Add a drop of iodine solution to stain it.",
    "Lower a coverslip at an angle with a mounted needle, so no air bubbles are trapped.", "Put the slide on the stage. Start with the lowest-power objective (×4) and focus with the coarse focusing wheel, then the fine one.",
    "Switch to higher-power objectives and refocus with the fine focusing wheel only.", "Count how many cells fit across the field of view, and use the diameter of the field of view to estimate the size of one cell. Draw a few cells with a sharp pencil and label them."],
  hazards: [["Scalpel", "Cuts", "Cut away from your fingers, on a tile"], ["Iodine solution", "Irritant; stains", "Wear eye protection; wash off skin"], ["Glass slides and coverslips", "Cuts if broken", "Handle carefully; tell the teacher about breakages"]],
  iv: { label: "Total magnification", values: ["×40", "×100", "×400"] },
  dv: { label: "Cells across the field of view", short: "Cells across", unit: "", dp: 0, minTol: 2 },
  repeats: 3, anomaly: false, interactive: true,
  runLabel: "Look down the microscope",
  how: "The eyepiece is ×10, so the ×4, ×10 and ×40 objectives give ×40, ×100 and ×400. Choose a magnification, then <b>focus it yourself</b> with the focusing wheel and count the cells across the view (three different places on the slide). Hover over the apparatus to see what each part is.",
  model(m, n) { return Math.max(1, FOV[m] / CELL + n(FOV[m] / CELL * .08)); },
  summary(A) {
    const r = this.iv.values.map(m => A.readings(m).length >= 3 ? `<li>${m}: field of view ${(FOV[m] / 1000).toFixed(2)} mm = ${FOV[m]} µm, ÷ ${A.mean(m).toFixed(1)} cells = about <b>${Math.round(FOV[m] / A.mean(m))} µm</b> per cell</li>` : "").filter(Boolean);
    return r.length ? `<h3>Estimated length of one cell</h3><ul>${r.join("")}</ul>` : "";
  },
  graph: false,
  conclusion: `<p>The higher the magnification, the fewer cells you can see, because the field of view is smaller. Each estimate of a cell's length comes out at about <b>250 µm (0.25 mm)</b>. The ×40 count is the most reliable, because you can count many cells.</p><p>You can see the cell wall, cytoplasm and nucleus (stained by iodine). You can't see chloroplasts (onion bulb cells don't photosynthesise) or ribosomes (too small for a light microscope).</p>`,
  calc: { q: "In a drawing, an onion cell is 30 mm long. The magnification is ×400. Calculate the real length of the cell in µm.", unit: "µm", answer: 75, tol: .01, dp: 0,
    working: `<p>Real size = image size ÷ magnification = 30 mm ÷ 400 = 0.075 mm.</p><p>× 1000 to change mm to µm = <b>75 µm</b>.</p>` },
  qs: [
    { q: "Give the equation that links magnification, image size and real size.", m: 1, a: ["magnification = size of image ÷ size of real object"] },
    { q: "Why is iodine solution added to the onion cells?", m: 1, a: ["To stain the cells / make the nucleus and cell structures visible"] },
    { q: "Why is the coverslip lowered at an angle?", m: 1, a: ["To stop air bubbles being trapped"] },
    { q: "Why do you start with the lowest power objective lens?", m: 2, a: ["It has the largest field of view, so it's easier to find the cells (1)", "Less risk of the lens hitting / breaking the slide (1)"] },
    { q: "Convert 0.25 mm to micrometres.", m: 1, a: ["250 µm"] }
  ],
  tips: ["1 mm = 1000 µm; get the unit conversion right.", "Drawings: sharp pencil, clear single lines, no shading, label lines with a ruler.", "Total magnification = eyepiece × objective."],
  cam: { pos: [26, 40, 52], at: [0, 16, 0] },
  scene(S) {
    const mic = K.microscope(); S.add(mic);
    const onion = K.mesh(new THREE.SphereGeometry(6, 24, 16, 0, Math.PI), K.mat(0xd9c38f, { roughness: .6, side: THREE.DoubleSide }), -22, 4, 10); onion.rotation.x = -Math.PI / 2; S.add(onion);
    const bottle = K.mesh(new THREE.CylinderGeometry(1.6, 1.6, 6, 16), K.mat(0x6b3f12, { roughness: .2 }), 18, 3, 10); S.add(bottle);
    const ang = { "×40": 0, "×100": -2.09, "×400": 2.09 };
    // A blurred view: draw small, then stretch it back up (works in every browser)
    const small = document.createElement("canvas");
    const view = (m, blur) => (g, W, H) => {
      if ("filter" in g) { g.filter = blur > .3 ? `blur(${(blur * .45).toFixed(1)}px)` : "none"; onionView(g, W, H, m, true); g.filter = "none"; return; }
      const k = 1 + blur / 3, w = Math.max(8, Math.round(W / k)), h = Math.max(8, Math.round(H / k));
      small.width = w; small.height = h; const sg = small.getContext("2d"); sg.save(); sg.scale(w / W, h / H); onionView(sg, W, H, m, true); sg.restore();
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(small, 0, 0, W, H);
      if (blur > 1) { g.fillStyle = `rgba(243,226,176,${Math.min(.55, blur / 60)})`; g.fillRect(0, 0, W, H); }
    };
    const show = (m, blur = 0) => { mic.turret.rotation.y = ang[m]; S.eyepiece(view(m, blur), `Onion cells stained with iodine, ${m}${blur > 2 ? " (out of focus)" : ""}`); };
    const count = m => Math.round(Math.max(1, FOV[m] / CELL * (1 + (Math.random() - .5) * .16)));
    return {
      set: m => show(m),
      async run(m, val, trial, fast) {
        if (val != null) { show(m); await S.wait(fast ? 100 : 900); return; }
        const target = 15 + Math.random() * 70; let f = target + (Math.random() < .5 ? -1 : 1) * (28 + Math.random() * 14); f = Math.max(0, Math.min(100, f));
        const blurOf = x => Math.abs(x - target) * .7;
        show(m, blurOf(f));
        return new Promise(res => {
          const hud = document.getElementById("hud"); hud.hidden = false; hud.className = "hud";
          hud.innerHTML = `<b>${m}</b>: turn the ${m === "×40" ? "coarse" : "fine"} focusing wheel until the cells are sharp.<div><input type="range" min="0" max="100" step="0.5" value="${f}" aria-label="Focusing wheel" data-f></div><div data-st class="muted">Blurry…</div><div class="row catch" style="justify-content:center"><button type="button" class="pri" data-count disabled>Count the cells across</button></div>`;
          const rng = hud.querySelector("[data-f]"), stt = hud.querySelector("[data-st]"), btn = hud.querySelector("[data-count]");
          rng.addEventListener("input", () => {
            const x = +rng.value, b = blurOf(x); show(m, b);
            mic.knobs?.forEach(k => { k.rotation.x = x / 8; });
            const sharp = b < 2.2; btn.disabled = !sharp;
            stt.className = sharp ? "ok" : "muted"; stt.textContent = sharp ? "In focus ✓" : b < 8 ? "Nearly…" : "Blurry…";
          });
          btn.addEventListener("click", () => { const n = count(m); hud.innerHTML = `In focus. You count about <b>${n} cells</b> across the field of view at ${m}.`; res(n); });
        });
      },
      reset() { show("×40"); }
    };
  }
};

/* ---------- 2. Microbiology ---------- */
const ZONE = { "Water (control)": 0, "Antiseptic A": 18, "Antiseptic B": 11, "Antiseptic C": 25 };
const DISC_POS = { "Water (control)": [-2.2, -2.2], "Antiseptic A": [2.2, -2.2], "Antiseptic B": [-2.2, 2.2], "Antiseptic C": [2.2, 2.2] };
const microbio = {
  id: "b-microbiology", sci: "biology", num: 2, triple: true, title: "Microbiology", kind: "measure",
  short: "Compare antiseptics by measuring the clear zones they leave on a lawn of bacteria.",
  aim: "Investigate the effect of antiseptics on bacterial growth, using agar plates and measuring zones of inhibition.",
  vars: { iv: "Type of antiseptic", dv: "Diameter (and so area) of the clear zone of inhibition", cv: ["Size of the paper discs", "Volume of antiseptic soaked into each disc", "Incubation temperature (25 °C) and time (48 hours)", "Same bacteria spread on the same agar"] },
  kit: ["Agar plates", "Culture of bacteria (e.g. E. coli, a safe strain)", "Sterile spreader", "Paper discs soaked in antiseptics (and water)", "Sterile forceps", "Bunsen burner", "Tape", "Incubator", "Ruler"],
  method: ["Wash your hands and disinfect the bench. Work near a lit Bunsen burner, so rising air carries microbes away from the plate.",
    "Use a sterile pipette and spreader to spread bacteria evenly over the agar.", "With sterile forceps, place paper discs soaked in each antiseptic (and one in sterile water, as a control) on the agar, spaced apart.",
    "Tape the lid on with two strips (not all the way round) and label the base.", "Incubate upside down at 25 °C for 48 hours.", "Measure the diameter of each clear zone and work out its area with πr²."],
  hazards: [["Bacteria could cause disease", "Infection", "Use aseptic technique; tape the lid on; never open the plate after incubating; incubate at 25 °C, not 37 °C, so human pathogens don't grow"], ["Bunsen burner", "Burns", "Keep hair tied back; put it on the safety flame when not in use"]],
  iv: { label: "Disc soaked in", values: Object.keys(ZONE) },
  dv: { label: "Diameter of clear zone", short: "Diameter", unit: "mm", dp: 0, minTol: 3 },
  repeats: 3,
  runLabel: "Incubate and measure the zone",
  model(a, n) { return ZONE[a] ? ZONE[a] + n(1) : 0; },
  summary(A) { const r = this.iv.values.map(a => A.mean(a) != null && A.readings(a).length >= 3 ? `<li>${a}: area = π × (${(A.mean(a) / 2).toFixed(1)})² = <b>${Math.round(Math.PI * (A.mean(a) / 2) ** 2)} mm²</b></li>` : "").filter(Boolean); return r.length ? `<h3>Area of each clear zone</h3><ul>${r.join("")}</ul>` : ""; },
  conclusion: `<p><b>Antiseptic C</b> made the biggest clear zone, so it was the most effective at killing (or stopping the growth of) these bacteria. The water disc had no clear zone: it is the <b>control</b>, showing it is the antiseptic, not the paper disc, that affects the bacteria.</p>`,
  calc: { q: "Use your mean diameter for Antiseptic C to calculate the area of its clear zone in mm². (Area = πr²)", unit: "mm²", tol: .03, dp: 0, answer(A) { return Math.PI * (A.mean("Antiseptic C") / 2) ** 2; }, working(A, ans) { return `<p>r = ${A.mean("Antiseptic C").toFixed(1)} ÷ 2 = ${(A.mean("Antiseptic C") / 2).toFixed(2)} mm.</p><p>Area = π × ${(A.mean("Antiseptic C") / 2).toFixed(2)}² = <b>${Math.round(ans)} mm²</b>.</p>`; } },
  qs: [
    { q: "Why are the plates incubated at 25 °C and not 37 °C in school?", m: 1, a: ["To reduce the chance of growing pathogens (that grow at body temperature)"] },
    { q: "Give two aseptic techniques used and explain why.", m: 4, a: ["Sterilise equipment / flame the loop or forceps (1), to kill unwanted microorganisms (1)", "Tape the lid on / don't fully open the lid (1), so microbes from the air don't get in / contaminate (1)", "Work near a Bunsen flame (1), convection currents carry microbes away (1)"] },
    { q: "Why is the lid taped with two strips rather than sealed all the way round?", m: 1, a: ["So oxygen can get in and stop harmful anaerobic bacteria growing"] },
    { q: "A clear zone has a diameter of 14 mm. Calculate its area.", m: 2, a: ["r = 7 mm (1)", "π × 7² = 154 mm² (1)"] },
    { q: "Why is a disc soaked in sterile water included?", m: 1, a: ["As a control, to show any effect is due to the antiseptic"] }
  ],
  tips: ["Use the radius, not the diameter, in πr².", "Explain each aseptic step: what it does and why.", "Bigger clear zone = more effective antiseptic."],
  cam: { pos: [0, 34, 26], at: [0, 0, 0] },
  scene(S) {
    const p = K.petri({ r: 5 }); p.scale.setScalar(2.2); S.add(p);
    const discs = {}; Object.entries(DISC_POS).forEach(([a, [x, z]]) => discs[a] = p.disc(x, z));
    const bn = K.at(K.bunsen(), -26, 0, -10); bn.flame(true); S.add(bn); S.frame((dt, t) => bn.tick(t));
    const tl = S.add(K.label("", { size: 2.6 })); tl.visible = false;
    const zones = {};
    const draw = () => p.setZones(Object.entries(zones).map(([a, d]) => ({ x: DISC_POS[a][0], z: DISC_POS[a][1], R: d / 18 })));
    return {
      set(a) { tl.visible = false; Object.values(discs).forEach(d => d.scale.set(1, 1, 1)); discs[a].scale.set(1.3, 1, 1.3); },
      async run(a, d, trial, fast) {
        this.set(a); const from = zones[a] || 0;
        await S.tween(fast ? 200 : 1300, t => { zones[a] = K.lerp(from * .5, d, t); draw(); });
        zones[a] = d; draw();
        tl.position.set(DISC_POS[a][0] * 2.2, 8, DISC_POS[a][1] * 2.2); tl.set(d ? `${d} mm` : "No clear zone"); tl.visible = true;
        await S.wait(fast ? 100 : 800);
      },
      reset() { Object.keys(zones).forEach(k => delete zones[k]); draw(); tl.visible = false; }
    };
  }
};

/* ---------- 3. Osmosis ---------- */
const osmo = c => -28 * Math.tanh(2.2 * (c - .28));
const osmosis = {
  id: "b-osmosis", sci: "biology", num: 3, title: "Osmosis", kind: "measure",
  short: "Put potato cylinders in sugar solutions and measure the percentage change in mass.",
  aim: "Investigate the effect of different concentrations of sugar solution on the mass of potato tissue.",
  vars: { iv: "Concentration of sucrose solution", dv: "Percentage change in mass of the potato cylinder", cv: ["Size and shape of the cylinders (same cork borer, cut to 3 cm)", "Volume of solution (10 cm³)", "Time in solution (24 hours)", "Temperature", "Same potato"] },
  kit: ["Potato", "Cork borer and ruler", "Scalpel and tile", "Sucrose solutions (0.0 to 1.0 mol/dm³)", "Boiling tubes and rack", "Balance", "Paper towels"],
  method: ["Use a cork borer to cut potato cylinders, and trim them all to 3 cm.", "Blot each one dry, weigh it and record its starting mass.",
    "Put each cylinder in a boiling tube with 10 cm³ of a different concentration of sucrose solution.", "Leave them for 24 hours.",
    "Remove the cylinders, gently blot them dry with a paper towel and reweigh them.", "Work out the percentage change in mass: (final − initial) ÷ initial × 100. Repeat three times for each concentration."],
  hazards: [["Scalpel and cork borer", "Cuts", "Cut downwards onto a tile, away from your fingers"]],
  iv: { label: "Sucrose concentration", unit: "mol/dm³", values: [0, .2, .4, .6, .8, 1.0], dp: 1 },
  dv: { label: "Change in mass", unit: "%", dp: 1, minTol: 3.5 },
  repeats: 3,
  runLabel: "Weigh after 24 hours",
  model(c, n) { return osmo(c) + n(.9); },
  extra: null, fit: "curve", origin: true,
  conclusion: `<p>In <b>water and weak solutions</b> the potato gained mass: water moved <b>into</b> the cells by osmosis, from a dilute solution outside to the more concentrated solution inside the cells. In <b>strong solutions</b> it lost mass, as water moved out.</p><p>Where the line crosses 0 % there is no overall change: the solution has the same concentration as the potato cells (about 0.3 mol/dm³).</p>`,
  calc: { q: "Use your graph to estimate the concentration of the solution inside the potato cells (where the change in mass is 0 %). Give your answer in mol/dm³.", unit: "mol/dm³", tol: 0, abs: .06, dp: 2,
    answer(A) { const v = A.values; for (let i = 1; i < v.length; i++) { const a = A.mean(v[i - 1]), b = A.mean(v[i]); if (a >= 0 && b < 0) return v[i - 1] + (v[i] - v[i - 1]) * a / (a - b); } return .28; },
    working(A, ans) { return `<p>Read across from 0 % on the y-axis to the line, then down to the x-axis: about <b>${ans.toFixed(2)} mol/dm³</b>.</p>`; } },
  qs: [
    { q: "Why is the percentage change in mass calculated, rather than the change in mass?", m: 2, a: ["The cylinders had different starting masses (1)", "Percentage change allows a fair comparison (1)"] },
    { q: "Why are the cylinders blotted dry before reweighing?", m: 1, a: ["To remove surface solution, which would add to the mass (so only water taken in is measured)"] },
    { q: "Explain why the potato in 1.0 mol/dm³ sucrose lost mass.", m: 3, a: ["The solution outside was more concentrated than inside the cells (1)", "Water moved out of the cells by osmosis (1)", "From a dilute solution to a more concentrated solution, through a partially permeable membrane (1)"] },
    { q: "A cylinder's mass changed from 2.40 g to 2.10 g. Calculate the percentage change.", m: 2, a: ["(2.10 − 2.40) ÷ 2.40 × 100 (1)", "= −12.5 % (1)"] }
  ],
  tips: ["Osmosis is the movement of WATER, through a partially permeable membrane, from a dilute to a more concentrated solution.", "Keep the minus sign for a loss in mass.", "Say 'water moves into the cells', not 'sugar moves out'."],
  cam: { pos: [0, 40, 62], at: [0, 8, 0] },
  scene(S) {
    const rack = K.rack(44, 6); rack.position.set(0, 0, 0); S.add(rack);
    const tubes = [0, .2, .4, .6, .8, 1].map((c, i) => { const t = K.boilingTube({ r: 1.5, h: 16, liquid: 0xf2f4ef, opacity: .3 + c * .15, level: 9 }); t.position.set(-17.5 + i * 7, 1, 0); S.add(t);
      const pot = K.mesh(new THREE.CylinderGeometry(.6, .6, 3, 16), K.mat(0xeadba6, { roughness: .8 }), -17.5 + i * 7, 3.5, 0); S.add(pot);
      const tl = S.add(K.label(`${c.toFixed(1)}`, { size: 1.8 })); tl.position.set(-17.5 + i * 7, 20, 0); return { t, pot }; });
    const bal = K.at(K.balance(), 30, 0, 12); S.add(bal);
    const idx = c => Math.round(c * 5);
    const pot = K.mesh(new THREE.CylinderGeometry(.6, .6, 3, 16), K.mat(0xeadba6, { roughness: .8 }), 30, 5.3, 14.5); pot.rotation.z = Math.PI / 2; S.add(pot);
    return {
      set(c) { tubes.forEach((x, i) => x.t.scale.setScalar(i === idx(c) ? 1.08 : 1)); },
      async run(c, pct, trial, fast) {
        this.set(c); const m0 = 2.3 + Math.random() * .4, m1 = m0 * (1 + pct / 100);
        bal.set(m0.toFixed(2)); pot.scale.set(1, 1, 1);
        S.say(`Before: <b>${m0.toFixed(2)} g</b>`);
        await S.wait(fast ? 80 : 700);
        await S.tween(fast ? 100 : 700, t => { pot.scale.set(1 + pct / 100 * t * .6, 1 + pct / 100 * t, 1 + pct / 100 * t); });
        bal.set(m1.toFixed(2));
        S.say(`Before ${m0.toFixed(2)} g, after 24 h ${m1.toFixed(2)} g: (${m1.toFixed(2)} − ${m0.toFixed(2)}) ÷ ${m0.toFixed(2)} × 100 = <b>${pct.toFixed(1)} %</b>`);
        await S.wait(fast ? 100 : 1200);
      },
      reset() { bal.set("0.00"); }
    };
  }
};

/* ---------- 4. Food tests ---------- */
const FOODS = {
  glucose: { label: "Glucose solution", c: 0xf2f4ef, b: 1, s: 0, p: 0, l: 0 },
  starch: { label: "Starch solution", c: 0xf0efe8, b: 0, s: 1, p: 0, l: 0 },
  egg: { label: "Egg white", c: 0xf3f1e3, b: 0, s: 0, p: 1, l: 0 },
  oil: { label: "Vegetable oil", c: 0xf2d76b, b: 0, s: 0, p: 0, l: 1 },
  milk: { label: "Milk", c: 0xfbfaf6, b: .7, s: 0, p: 1, l: 1 }
};
const FT = {
  ben: { label: "Benedict's (heat)", pos: [0xc2461f, "Brick-red precipitate: reducing sugar present"], mid: [0xe0912e, "Orange precipitate: some reducing sugar"], neg: [0x2f6fd6, "Stays blue: no reducing sugar"] },
  iod: { label: "Iodine", pos: [0x1c1a3a, "Turns blue-black: starch present"], neg: [0xc9781e, "Stays orange-brown: no starch"] },
  biu: { label: "Biuret", pos: [0x7a3fb5, "Turns purple (lilac): protein present"], neg: [0x2f6fd6, "Stays blue: no protein"] },
  sud: { label: "Sudan III", pos: [0xd23c33, "A red-stained oily layer floats on top: lipid present"], neg: [0xe58a7c, "No separate red layer: no lipid"] }
};
const foodtests = {
  id: "b-food", sci: "biology", num: 4, title: "Food tests", kind: "test",
  short: "Test foods for sugar, starch, protein and lipid with Benedict's, iodine, Biuret and Sudan III.",
  aim: "Use qualitative reagents to test a range of foods for reducing sugars, starch, protein and lipids.",
  vars: null,
  kit: ["Test tubes and rack", "Food samples (ground up with distilled water and filtered)", "Benedict's solution", "Iodine solution", "Biuret reagent", "Sudan III stain", "Water bath at about 75 °C", "Pipettes"],
  method: ["Grind the food with a pestle and mortar, mix it with distilled water and filter it.", "Reducing sugars: add 10 drops of Benedict's solution to 2 cm³ of food solution. Heat in a water bath at about 75 °C for 5 minutes. Blue → green → yellow → brick-red shows increasing sugar.",
    "Starch: add a few drops of iodine solution. Orange-brown → blue-black means starch.", "Protein: add 2 cm³ of Biuret solution. Blue → purple (lilac) means protein.",
    "Lipids: add a few drops of Sudan III and shake gently. A red-stained oily layer on top means lipid. (Or the ethanol emulsion test: a cloudy white emulsion.)"],
  hazards: [["Hot water bath", "Scalds", "Use tongs or a test-tube holder"], ["Biuret reagent (contains sodium hydroxide)", "Corrosive/irritant", "Wear eye protection"], ["Sudan III and ethanol", "Flammable; stains", "No naked flames nearby"], ["Iodine", "Irritant", "Wear eye protection"]],
  samples: Object.entries(FOODS).map(([id, o]) => ({ id, label: o.label })),
  tests: Object.entries(FT).map(([id, o]) => ({ id, label: o.label })),
  sampleLabel: "Food", testLabel: "Test",
  how: "Pick a food and a test, and watch the colour change. Fill in the whole table.",
  result(s, t) {
    const f = FOODS[s], key = { ben: "b", iod: "s", biu: "p", sud: "l" }[t], v = f[key], T = FT[t];
    const r = v >= 1 ? T.pos : v > 0 ? (T.mid || T.pos) : T.neg;
    return { obs: r[1], short: r[1].split(":")[0], colour: "#" + r[0].toString(16).padStart(6, "0"), col: r[0] };
  },
  conclusion: `<p>Glucose is a reducing sugar; starch is a carbohydrate made of glucose units (iodine test); egg white is mostly protein; vegetable oil is lipid. Milk contains reducing sugar (lactose), protein and fat, but no starch.</p><p>These tests are <b>qualitative</b>: they show whether a substance is there, not exactly how much (though Benedict's gives a rough idea).</p>`,
  qs: [
    { q: "Describe how to test a food for reducing sugars.", m: 3, a: ["Add Benedict's solution to the food solution (1)", "Heat in a water bath (at about 75 °C) for a few minutes (1)", "Positive: colour changes from blue to green / yellow / brick-red (1)"] },
    { q: "What colour change shows protein is present, and which reagent is used?", m: 2, a: ["Biuret (1)", "Blue to purple / lilac (1)"] },
    { q: "A student uses a Bunsen flame to heat a Sudan III test. Why is this a hazard if the ethanol test is used instead?", m: 1, a: ["Ethanol is flammable"] },
    { q: "Why are these tests described as qualitative?", m: 1, a: ["They show whether a substance is present, not how much"] }
  ],
  tips: ["Benedict's needs heating; the others don't.", "Iodine goes blue-black (not just 'black').", "Biuret goes purple or lilac (not 'pink')."],
  cam: { pos: [0, 34, 48], at: [0, 8, 0] },
  scene(S) {
    const rack = K.rack(30, 6); rack.position.set(-6, 0, 0); S.add(rack);
    const tubes = Object.keys(FOODS).map((k, i) => { const t = K.testTube({ r: 1.2, h: 13, liquid: FOODS[k].c, opacity: .55, level: 4 }); t.position.set(-16 + i * 5, 1, 0); S.add(t); return t; });
    const wb = K.at(K.waterBath({ w: 16, d: 12 }), 22, 0, 0); wb.set("75 °C"); S.add(wb);
    const layer = K.mesh(new THREE.CylinderGeometry(1.05, 1.05, .8, 16), K.liquidMat(0xd23c33, .9), 0, 0, 0); layer.visible = false; S.add(layer);
    const drop = K.mesh(new THREE.CylinderGeometry(.35, .2, 8, 10), K.glassMat(), 0, 20, 0); drop.add(K.mesh(new THREE.SphereGeometry(.7, 10, 8), K.mat(0xd23c33), 0, 4.2, 0)); drop.visible = false; S.add(drop);
    const keys = Object.keys(FOODS);
    let cur = 0;
    const pick = s => { tubes.forEach((t, i) => { t.position.set(-16 + i * 5, 1, 0); t.setColor(FOODS[keys[i]].c, .55); t.setLevel(4); }); cur = keys.indexOf(s); layer.visible = false; tubes[cur].position.y = 3; };
    return {
      pick,
      async test(s, t, r) {
        pick(s); const tb = tubes[cur], x = tb.position.x;
        drop.position.set(x, 22, 0); drop.visible = true; await S.tween(500, k => drop.position.y = K.lerp(24, 18, k));
        const base = new THREE.Color(FOODS[s].c), first = t === "ben" ? 0x2f6fd6 : t === "biu" ? 0x2f6fd6 : t === "iod" ? 0xc9781e : 0xe58a7c;
        await S.tween(400, k => { tb.setColor(base.clone().lerp(new THREE.Color(first), k), .7); tb.setLevel(4 + k * 1.5); });
        drop.visible = false;
        if (t === "ben") { await S.tween(700, k => tb.position.set(K.lerp(x, 22, k), 3 + Math.sin(k * Math.PI) * 10, 0)); await S.wait(400); }
        if (t === "sud" && FOODS[s].l) { layer.position.set(tb.position.x, tb.position.y + 5.2, 0); layer.visible = true; }
        await S.tween(1300, k => tb.setColor(new THREE.Color(first).lerp(new THREE.Color(t === "sud" ? 0xf0c0b8 : r.col), k), .8));
        await S.wait(500);
        if (t === "ben") await S.tween(500, k => tb.position.set(K.lerp(22, x, k), 3 + Math.sin(k * Math.PI) * 10, 0));
      },
      reset() { pick("glucose"); }
    };
  }
};

/* ---------- 5. Enzymes ---------- */
const enzTime = pH => 30 * Math.exp(((pH - 6.8) / 1.5) ** 2);
const enzymes = {
  id: "b-enzymes", sci: "biology", num: 5, title: "Enzymes", kind: "measure",
  short: "How does pH affect how quickly amylase breaks down starch?",
  aim: "Investigate the effect of pH on the rate of reaction of amylase, by timing how long it takes to break down starch.",
  vars: { iv: "pH (buffer solution)", dv: "Time until starch is no longer present (iodine stays orange-brown)", cv: ["Temperature (water bath at 35 °C)", "Concentration and volume of amylase and starch", "Interval between samples (10 s)"] },
  kit: ["Spotting tile", "Iodine solution", "Amylase solution", "Starch solution", "pH buffer solutions", "Test tubes", "Water bath at 35 °C", "Pipettes", "Stopwatch"],
  method: ["Put a drop of iodine solution in each well of a spotting tile.", "Put 2 cm³ of amylase, 2 cm³ of starch and 1 cm³ of a pH buffer in separate tubes in a 35 °C water bath for 5 minutes, so they reach the right temperature.",
    "Mix them and start the stopwatch.", "Every 10 seconds, put a drop of the mixture into the next well of iodine.", "When the iodine stays orange-brown, all the starch has been broken down. Record the time.",
    "Repeat at each pH. Rate = 1000 ÷ time."],
  hazards: [["Iodine solution", "Irritant to eyes", "Wear eye protection"], ["Amylase", "Can cause allergic reactions", "Avoid skin contact; wash hands"], ["Hot water bath", "Scalds", "Take care when moving tubes"]],
  iv: { label: "pH", values: [5, 6, 7, 8, 9] },
  dv: { label: "Time for starch to be broken down", short: "Time", unit: "s", dp: 0, minTol: 15 },
  repeats: 3,
  runLabel: "Mix and test every 10 s",
  model(pH, n) { return Math.ceil(enzTime(pH) * (1 + n(.06)) / 10) * 10; },
  graphY: { label: "Rate of reaction (1000 ÷ time) (/s)", f: y => 1000 / y },
  fit: "curve", origin: false, snap: v => Math.ceil(v / 10) * 10,
  conclusion: `<p>Amylase works fastest at about <b>pH 7</b>: its optimum pH. Above and below that, the reaction is slower. At extreme pH the shape of the enzyme's <b>active site</b> changes (it becomes denatured), so starch no longer fits and fewer enzyme–substrate complexes form.</p><p>The 10-second sampling interval limits how precise each time can be: the starch could have gone at any point in those 10 seconds.</p>`,
  calc: { q: "Calculate the rate of reaction at pH 7 using rate = 1000 ÷ time, from your mean time.", unit: "/s", tol: .03, dp: 1, answer(A) { return 1000 / A.mean(7); }, working(A, ans) { return `<p>Rate = 1000 ÷ ${A.mean(7).toFixed(0)} = <b>${ans.toFixed(1)} /s</b>.</p>`; } },
  qs: [
    { q: "Explain why the rate of reaction is low at pH 9.", m: 3, a: ["The pH changes the shape of the active site / the enzyme is denatured (1)", "Starch (substrate) no longer fits the active site (1)", "Fewer enzyme–substrate complexes form (1)"] },
    { q: "Why were the solutions left in the water bath before mixing?", m: 1, a: ["So they are at the same (correct) temperature when they react / temperature is controlled"] },
    { q: "Suggest how to make the time measurements more precise.", m: 1, a: ["Take samples more often, e.g. every 5 s / use a colorimeter"] },
    { q: "What does it mean when the iodine stays orange-brown?", m: 1, a: ["There's no starch left: it has all been broken down (to sugars/maltose)"] }
  ],
  tips: ["Say 'active site changes shape' and 'substrate no longer fits'.", "Don't say the enzyme is 'killed': it is denatured.", "Rate is inversely related to time: rate = 1000 ÷ time."],
  cam: { pos: [-8, 36, 52], at: [0, 6, 0] },
  scene(S) {
    const tile = K.at(K.spottingTile(12), -6, 0, 6); S.add(tile);
    const wb = K.at(K.waterBath({ w: 22, d: 14 }), 18, 0, -6); wb.set("35 °C"); S.add(wb);
    const tube = K.testTube({ r: 1.2, h: 14, liquid: 0xeeefe8, opacity: .5, level: 7 }); tube.position.set(16, 6, -6); S.add(tube);
    const clock = K.at(K.stopclock(), -24, 0, 12); S.add(clock);
    const pip = K.mesh(new THREE.CylinderGeometry(.3, .15, 7, 10), K.glassMat(), 0, 12, 0); pip.add(K.mesh(new THREE.SphereGeometry(.6, 10, 8), K.mat(0x2f8f4f), 0, 3.7, 0)); S.add(pip);
    const wellPos = i => { const w = tile.wells[i].position; return new THREE.Vector3(w.x - 6, 6, w.z + 6); };
    const clear = () => tile.wells.forEach((w, i) => tile.setWell(i, 0xc9781e));
    clear();
    return {
      set() { clear(); clock.set("0"); },
      async run(pH, time, trial, fast) {
        clear(); const n = Math.min(12, time / 10 + 1);
        for (let i = 0; i < 12; i++) {
          const t = (i + 1) * 10, p = wellPos(i);
          await S.tween(fast ? 25 : 160, k => pip.position.set(K.lerp(16, p.x, k), 9 + Math.sin(k * Math.PI) * 4, K.lerp(-6, p.z, k)));
          const starch = t < time;
          tile.setWell(i, starch ? 0x1c1a3a : 0xc9781e); clock.set(String(t));
          if (!starch) break;
          if (i === 11) { S.say("Still blue-black after 120 s on this tile: keep going on a fresh tile…"); }
        }
        clock.set(String(time));
        await S.wait(fast ? 80 : 700);
      },
      reset() { clear(); }
    };
  }
};

/* ---------- 6. Photosynthesis ---------- */
const bubblesAt = d => { const I = 1e4 / (d * d); return 60 * I / (I + 40); };
const photosynthesis = {
  id: "b-photosynthesis", sci: "biology", num: 6, title: "Photosynthesis", kind: "measure",
  short: "Count pondweed bubbles with a lamp at different distances.",
  aim: "Investigate the effect of light intensity on the rate of photosynthesis, using pondweed and counting bubbles of oxygen.",
  vars: { iv: "Distance of the lamp from the pondweed (light intensity)", dv: "Number of bubbles of oxygen per minute", cv: ["Temperature (LED lamp, or a beaker of water as a heat shield)", "Carbon dioxide concentration (add the same amount of sodium hydrogencarbonate)", "Same piece of pondweed", "Same lamp; room lights off"] },
  kit: ["Pondweed (e.g. Cabomba)", "Boiling tube of water with sodium hydrogencarbonate", "Lamp (LED)", "Metre ruler", "Stopwatch", "Clamp stand"],
  method: ["Put a piece of pondweed, cut end up, in a boiling tube of water with a little sodium hydrogencarbonate (to supply carbon dioxide).",
    "Place the lamp 10 cm from the pondweed. Turn off other lights. Leave it for 5 minutes to adjust.", "Count the bubbles given off in one minute.",
    "Repeat three times at each distance: 10, 20, 30, 40 and 50 cm.", "Light intensity ∝ 1 ÷ distance² (the inverse square law)."],
  hazards: [["Lamp gets hot", "Burns", "Use an LED lamp; don't touch the bulb"], ["Water near electrics", "Electric shock", "Keep water away from the lamp's plug and cable"]],
  iv: { label: "Distance from lamp", unit: "cm", values: [10, 20, 30, 40, 50] },
  dv: { label: "Bubbles per minute", unit: "", dp: 0, minTol: 4 },
  repeats: 3,
  runLabel: "Count bubbles for one minute",
  model(d, n) { return Math.max(0, bubblesAt(d) * (1 + n(.06))); },
  fit: "curve",
  conclusion: `<p>The closer the lamp, the more bubbles: as light intensity increases, the rate of photosynthesis increases. Close to the lamp the increase levels off, because something else (carbon dioxide concentration or temperature) becomes the <b>limiting factor</b>.</p><p>Light intensity follows the inverse square law: halving the distance makes the light four times as intense.</p>`,
  calc: { q: "The lamp is moved from 20 cm to 10 cm from the pondweed. By what factor does the light intensity increase? (light intensity ∝ 1 ÷ distance²)", unit: "times", answer: 4, tol: .001, dp: 0,
    working: `<p>At 20 cm: 1 ÷ 20² = 1 ÷ 400. At 10 cm: 1 ÷ 10² = 1 ÷ 100.</p><p>(1 ÷ 100) ÷ (1 ÷ 400) = <b>4 times</b>.</p>` },
  qs: [
    { q: "Why is counting bubbles not a very accurate way to measure the rate of photosynthesis?", m: 2, a: ["Bubbles may be different sizes (1)", "Some oxygen dissolves in the water / bubbles may be missed (1)", "(Better: collect the gas in a measuring cylinder or gas syringe and measure the volume)"] },
    { q: "Why is an LED lamp or a beaker of water used?", m: 2, a: ["A normal lamp heats the water (1)", "Temperature would change too, so it would not be a fair test / temperature must be controlled (1)"] },
    { q: "Explain why the rate levels off at high light intensity.", m: 2, a: ["Light is no longer the limiting factor (1)", "Another factor such as CO₂ concentration or temperature limits the rate (1)"] },
    { q: "Why is sodium hydrogencarbonate added to the water?", m: 1, a: ["To provide carbon dioxide, so it is not a limiting factor"] }
  ],
  tips: ["Name the limiting factor in your explanation.", "Light intensity ∝ 1 ÷ distance², not 1 ÷ distance.", "Leave the pondweed to adjust after moving the lamp."],
  cam: { pos: [-6, 40, 70], at: [-8, 8, 0] },
  scene(S) {
    const st = K.stand(30); st.position.set(0, 0, 4); S.add(st); st.clamp(14, 5);
    const bt = K.boilingTube({ r: 2, h: 18, liquid: 0xbfe0d0, opacity: .4, level: 15 }); bt.position.set(0, 2, 0); S.add(bt);
    const weed = K.plant({ stems: 5, h: 11, spread: 1.4 }); weed.position.set(0, 2.5, 0); S.add(weed);
    const bb = K.bubbles(S, { from: () => new THREE.Vector3((Math.random() - .5) * 1.2, 11 + Math.random() * 2, (Math.random() - .5) * 1.2), speed: 5, top: 17, size: .22 }); S.add(bb);
    const ruler = K.at(K.ruler(60, { w: 3 }), -30, .15, 10); S.add(ruler);
    const lp = K.lamp(); lp.rotation.y = Math.PI; S.add(lp);
    const tl = S.add(K.label("", { size: 3 })); tl.position.set(0, 26, 0); tl.visible = false;
    const place = d => { lp.position.set(-d - 4, 0, 0); bb.setRate(bubblesAt(d) / 12); };
    return {
      set(d) { place(d); tl.visible = false; },
      async run(d, val, trial, fast) {
        place(d); tl.visible = true; bb.setRate(val / 12);
        const dur = fast ? 300 : 2500; await S.tween(dur, t => tl.set(`${Math.round(val * t)} bubbles · ${Math.round(60 * t)} s`));
      },
      reset() { place(10); }
    };
  }
};

/* ---------- 7. Reaction time ---------- */
const reaction = {
  id: "b-reaction", sci: "biology", num: 7, title: "Reaction time", kind: "measure",
  short: "Catch a falling ruler yourself and work out your reaction time.",
  aim: "Plan and carry out an investigation into the effect of a factor on human reaction time, using the ruler-drop test.",
  vars: { iv: "Hand used (dominant or non-dominant)", dv: "Distance the ruler falls before it is caught (converted to reaction time)", cv: ["Same ruler, dropped from the same starting position (0 cm level with the top of the thumb)", "Same person catching", "Same gap between thumb and finger", "No warning before dropping"] },
  kit: ["Metre rule (or a 30 cm ruler)", "A partner", "Conversion table or t = √(2d ÷ g)"],
  method: ["Sit with your forearm resting on the edge of a table, hand over the edge.", "Your partner holds the ruler vertically with the 0 cm mark level with the top of your thumb.",
    "Without warning, your partner drops the ruler. Catch it as quickly as you can.", "Record the distance at the top of your thumb. Repeat several times, then with your other hand.",
    "Convert distances to reaction times: t = √(2d ÷ g), with d in metres and g = 9.8 m/s²."],
  hazards: [["Falling ruler", "Minor injury", "Low risk: use a plastic ruler and keep feet away"]],
  iv: { label: "Hand", values: ["Dominant hand", "Non-dominant hand"] },
  dv: { label: "Distance fallen", short: "Distance", unit: "cm", dp: 1 },
  repeats: 3, interactive: true, anomaly: false,
  runLabel: "Get ready to catch",
  how: "This one is really you! Press <b>Get ready to catch</b> and watch your partner's fingers at the top of the metre rule. The moment it drops, press the <b>space bar</b>, click anywhere on the bench, or tap <b>Catch!</b>. Use your other hand for the non-dominant runs. (A screen and mouse add a few hundredths of a second, so your distances will be a bit longer than with a real ruler.)",
  summary(A) { const r = this.iv.values.map(h => A.readings(h).length >= 3 ? `<li>${h}: mean ${A.mean(h).toFixed(1)} cm → t = √(2 × ${(A.mean(h) / 100).toFixed(3)} ÷ 9.8) = <b>${Math.sqrt(2 * A.mean(h) / 100 / 9.8).toFixed(3)} s</b></li>` : "").filter(Boolean); return r.length ? `<h3>Reaction times</h3><ul>${r.join("")}</ul>` : ""; },
  graph: false,
  conclusion: `<p>With a real ruler most people catch it after 10–25 cm, a reaction time of about 0.15–0.25 s; on a screen it's usually a bit further, because the screen and mouse add a short delay. Many people are a little quicker with their dominant hand, from practice. Reaction time involves a nerve pathway: receptors in the eye → sensory neurone → brain (CNS) → motor neurone → muscles in the hand. It isn't a reflex, because it involves a conscious decision.</p>`,
  calc: { q: "The ruler falls 20.0 cm before it is caught. Use t = √(2d ÷ g), with g = 9.8 m/s², to calculate the reaction time.", unit: "s", answer: Math.sqrt(2 * .2 / 9.8), tol: .01, dp: 3, working: `<p>d = 0.200 m. t = √(2 × 0.200 ÷ 9.8) = √0.0408 = <b>0.202 s</b>.</p>` },
  qs: [
    { q: "Why must the person dropping the ruler not give a warning?", m: 1, a: ["The catcher would anticipate it, so it wouldn't measure true reaction time"] },
    { q: "Give two variables that should be controlled.", m: 2, a: ["Same starting position of the ruler / 0 cm at the top of the thumb (1)", "Same hand / same person / same gap between finger and thumb / same distractions (1)"] },
    { q: "Suggest how to test the effect of caffeine on reaction time and one ethical or practical problem.", m: 3, a: ["Measure reaction times before and after a caffeinated drink, with repeats (1)", "Control the time after drinking / the dose (1)", "Problem: caffeine affects people differently / ethics of giving a drug / people used to caffeine (1)"] },
    { q: "Why is a reaction to a falling ruler not a reflex?", m: 1, a: ["It involves a conscious decision in the brain / is not automatic"] }
  ],
  tips: ["Repeat and work out a mean; the first few tries are often slower.", "A longer distance means a slower reaction.", "Practice can improve your results: think about that when comparing hands."],
  cam: { pos: [-85, 62, 205], at: [0, 52, 52] },
  scene(S) {
    const L = 100, Z = 53, topY = 9; // the top of your thumb is at topY, just past the front edge of the bench
    const ruler = K.ruler(L, { w: 3.4 }); ruler.rotation.z = Math.PI / 2; S.add(ruler); // 0 cm at the bottom, numbers going up
    const place = d => ruler.position.set(0, topY + L / 2 - d, Z);
    const skin = K.mat(0xd9a07a, { roughness: .62 }), sleeve = K.mat(0x2f4f7a, { roughness: .8 });
    const cap = (r, l, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 12), m);
    // your forearm resting on the bench, hand over the edge, thumb and finger either side of the ruler
    const arm = cap(3.6, 26, sleeve); arm.rotation.x = Math.PI / 2; arm.position.set(-6, 4, 28); S.add(arm);
    const palm = K.mesh(new THREE.SphereGeometry(4, 20, 14), skin, -5.5, 7, Z - 4); palm.scale.set(.9, 1, 1.15); S.add(palm);
    const thumb = cap(.95, 4.5, skin), finger = cap(.9, 5.5, skin);
    [thumb, finger].forEach(f => { f.rotation.x = Math.PI / 2; S.add(f); });
    const open = g => { thumb.position.set(-1 - g, topY - .95, Z - .3); finger.position.set(1 + g, topY - .5, Z - .2); };
    // your partner's hand holding the top of the ruler
    const pThumb = cap(.95, 4, skin), pFinger = cap(.9, 5, skin), pPalm = K.mesh(new THREE.SphereGeometry(3.6, 18, 12), skin, 0, topY + L + 4, Z - 6);
    [pThumb, pFinger].forEach(f => { f.rotation.x = Math.PI / 2; S.add(f); }); S.add(pPalm);
    const pOpen = g => { pThumb.position.set(-1 - g, topY + L - 3, Z - .4); pFinger.position.set(1 + g, topY + L - 3, Z - .4); };
    const tl = S.add(K.label("", { size: 3.4 })); tl.visible = false;
    const set = () => { place(0); open(2.2); pOpen(0); tl.visible = false; };
    set();
    return {
      set,
      run(h) {
        return new Promise(res => {
          set(); document.activeElement?.blur?.();
          const hud = document.getElementById("hud"); hud.hidden = false; hud.className = "hud";
          hud.innerHTML = `<b>${h}</b>: watch your partner's fingers at the top of the ruler…<div class="row catch" style="justify-content:center"><button type="button" class="pri" data-catch>Catch!</button></div><div class="muted">or press the space bar, or click the bench</div>`;
          const dropAt = performance.now() + 1300 + Math.random() * 2600;
          let done = false, raf = 0;
          const finish = (val, msg, kind) => { if (done) return; done = true; cancelAnimationFrame(raf); removeEventListener("keydown", key, true); document.getElementById("c").removeEventListener("pointerdown", grab, true); hud.className = "hud" + (kind ? " " + kind : ""); hud.innerHTML = msg; res(val); };
          const fallen = now => { const t = Math.max(0, now - dropAt) / 1000; return { t, d: 100 * .5 * 9.8 * t * t }; };
          const catchIt = () => {
            const now = performance.now();
            if (now < dropAt) return finish(null, "Too early! You moved before the ruler dropped. Press <b>Get ready to catch</b> to try again.", "warn");
            const { t, d } = fallen(now);
            if (d > L) return finish(null, "Missed it: it fell right through your fingers. Try again.", "warn");
            place(d); open(0); tl.position.set(-9, topY + 1, Z); tl.set(`${d.toFixed(1)} cm`); tl.visible = true;
            finish(Math.round(d * 10) / 10, `Caught at <b>${d.toFixed(1)} cm</b>: a reaction time of <b>${t.toFixed(3)} s</b>.`);
          };
          const key = e => { if (e.code === "Space" || e.key === " ") { e.preventDefault(); e.stopPropagation(); catchIt(); } };
          const grab = e => { e.stopPropagation(); e.preventDefault(); catchIt(); };
          addEventListener("keydown", key, true); document.getElementById("c").addEventListener("pointerdown", grab, true);
          hud.querySelector("[data-catch]").addEventListener("pointerdown", e => { e.preventDefault(); catchIt(); });
          const fall = now => {
            if (done) return;
            if (now >= dropAt) { pOpen(1.6); const { d } = fallen(now); place(Math.min(d, L + 2)); if (d > L + 2) return finish(null, "Missed it: it fell right through your fingers. Try again.", "warn"); }
            raf = requestAnimationFrame(fall);
          };
          raf = requestAnimationFrame(fall);
        });
      },
      reset() { set(); }
    };
  }
};

/* ---------- 8. Plant responses ---------- */
const GROW = { "Light from above": [42, 0, "Shoots grow straight up, green."], "Light from one side": [40, -.55, "Shoots bend towards the light (positive phototropism)."], "Dark (in a box)": [64, 0, "Shoots are tall, thin and yellow (pale): they grow fast looking for light."] };
const plants = {
  id: "b-plants", sci: "biology", num: 8, triple: true, title: "Plant responses", kind: "measure",
  short: "Grow cress seedlings with light from different directions and measure them.",
  aim: "Investigate the effect of light on the growth of newly germinated seedlings (cress).",
  vars: { iv: "Direction of light (from above, from one side, none)", dv: "Mean height of the seedlings after 5 days (and the direction they grow)", cv: ["Same number of cress seeds in each dish", "Same volume of water each day", "Temperature", "Same type of seeds and the same number of days"] },
  kit: ["Petri dishes with cotton wool", "Cress seeds", "Lamp", "Cardboard boxes (one with a slit cut in the side)", "Ruler", "Water"],
  method: ["Put cotton wool in three petri dishes, add the same volume of water and 10 cress seeds to each.", "Leave them to germinate in the same conditions.",
    "Put one dish in full light from above, one in a box with a slit so light only comes from one side, and one in a box in complete darkness.", "Water each with the same volume every day.",
    "After 5 days, measure the height of each seedling and work out the mean for each dish. Note the direction of growth and the colour.",
    "(To test gravity, put germinating seeds on damp cotton wool in a clinostat, or in dishes on their side.)"],
  hazards: [["Lamp", "Burns; electric shock near water", "Don't touch the bulb; keep water away from the plug"], ["Mould growing on wet seeds", "Allergic reaction", "Don't open old dishes; wash hands"]],
  iv: { label: "Condition", values: Object.keys(GROW) },
  dv: { label: "Mean seedling height", short: "Height", unit: "mm", dp: 0, minTol: 6 },
  repeats: 3,
  runLabel: "Grow for 5 days and measure",
  model(c, n) { return GROW[c][0] + n(2.5); },
  conclusion: `<p>Light from one side made the shoots bend <b>towards</b> the light. <b>Auxin</b> moves to the shaded side of the shoot tip and makes the cells there grow (elongate) faster, so the shoot curves towards the light: <b>positive phototropism</b>.</p><p>Seedlings in the dark were the <b>tallest</b> but thin and yellow: with no light they can't photosynthesise and use their stored food to grow upwards quickly, without making chlorophyll.</p>`,
  qs: [
    { q: "Explain how auxin causes a shoot to grow towards light.", m: 3, a: ["Auxin moves to the shaded side (1)", "Cells on the shaded side elongate / grow faster (1)", "So the shoot bends towards the light (1)"] },
    { q: "Why are the seedlings grown in the dark yellow rather than green?", m: 1, a: ["They have not made chlorophyll (no light)"] },
    { q: "Why use 10 seeds in each dish and calculate a mean?", m: 2, a: ["Individual seedlings vary (1)", "A mean is more representative / reduces the effect of anomalies (1)"] },
    { q: "Describe how roots respond to gravity, and name this response.", m: 2, a: ["Roots grow downwards / towards gravity (1)", "Positive gravitropism (geotropism) (1)"] }
  ],
  tips: ["In shoots, auxin makes cells grow MORE; in roots it makes them grow LESS.", "Tropism words: photo = light, gravi/geo = gravity; positive = towards.", "Give a mean, and say how many seedlings it's from."],
  cam: { pos: [0, 30, 48], at: [0, 6, 0] },
  scene(S) {
    const dish = K.seedlings(); S.add(dish);
    const lp = K.lamp(); S.add(lp);
    const box = K.mesh(new THREE.BoxGeometry(16, 14, 16), K.mat(0xa8835a, { roughness: 1, transparent: true, opacity: .9, side: THREE.DoubleSide }), 0, 7, 0); S.add(box);
    const day = S.add(K.label("Day 0", { size: 3 })); day.position.set(0, 22, 0);
    const set = c => { dish.grow(.1); box.visible = c !== "Light from above"; box.material.opacity = c === "Dark (in a box)" ? .95 : .5;
      if (c === "Light from above") { lp.position.set(0, 26, -6); lp.head.rotation.z = Math.PI / 2; lp.visible = true; lp.position.y = 6; } else { lp.position.set(26, 0, 0); lp.head.rotation.z = 0; lp.visible = c !== "Dark (in a box)"; } day.set("Day 0"); };
    return {
      set,
      async run(c, h, trial, fast) {
        set(c); const [, bend] = GROW[c], col = c.startsWith("Dark") ? 0xe8df8a : 0xb9d77d;
        await S.tween(fast ? 250 : 2200, t => { dish.grow(.1 + h / 10 * t * .9, bend * t, col); day.set(`Day ${Math.round(t * 5)}`); });
        S.say(`Mean height ${h} mm. ${GROW[c][2]}`);
        await S.wait(fast ? 80 : 700);
      },
      reset() { set("Light from above"); }
    };
  }
};

/* ---------- 9. Field investigations ---------- */
const AREA = { "Open lawn (sunny)": 1, "Under the tree (shade)": 0 };
const field = {
  id: "b-field", sci: "biology", num: 9, title: "Field investigations", kind: "measure",
  short: "Use random quadrats to compare daisies in sun and shade, and estimate the population.",
  aim: "Use random sampling with quadrats to estimate the population size of daisies, and compare their distribution in sunny and shaded areas.",
  vars: { iv: "Area sampled (sunny lawn or shade under a tree)", dv: "Number of daisies in each quadrat", cv: ["Same size quadrat (0.25 m²)", "Same number of quadrats in each area", "Random placement (random number coordinates)", "Same rule for counting plants on the edge"] },
  kit: ["0.5 m × 0.5 m quadrat", "Two tape measures (to make a grid)", "Random number table or generator", "Tally counter"],
  method: ["Lay two tape measures at right angles along two edges of the area to make a grid.", "Use random numbers to choose coordinates, and place the quadrat there. Random sampling avoids bias.",
    "Count the daisies inside the quadrat (count those touching two chosen sides, but not the others).", "Repeat for at least 10 quadrats in each area (6 here), and work out the mean number per quadrat.",
    "Estimated population = mean per quadrat × (total area ÷ area of one quadrat).", "(For a transect: lay a tape from the tree into the sunny area and place a quadrat at regular intervals along it, to see how the number changes with distance.)"],
  hazards: [["Uneven ground, stinging plants", "Trips, stings", "Wear sensible shoes; look where you're going"], ["Weather", "Sunburn or cold", "Dress for the weather"]],
  bench: false,
  iv: { label: "Area", values: Object.keys(AREA) },
  dv: { label: "Daisies per quadrat", short: "Daisies", unit: "", dp: 0 },
  repeats: 6, anomaly: false, sceneValue: true,
  runLabel: "Throw a random quadrat",
  how: "Each quadrat is placed at random coordinates and the daisies inside it are counted for you. The sunny lawn is 600 m² in total.",
  summary(A) { const m = A.readings("Open lawn (sunny)").length >= 6 ? A.mean("Open lawn (sunny)") : null; return m != null ? `<p>Sunny lawn: mean ${m.toFixed(2)} daisies per 0.25 m² quadrat.</p>` : ""; },
  calc: { q: "The sunny lawn has an area of 600 m². Each quadrat is 0.25 m². Use your mean for the sunny lawn to estimate the total number of daisies there.", unit: "daisies", tol: .02, dp: 0,
    answer(A) { return A.mean("Open lawn (sunny)") * 600 / .25; }, working(A, ans) { return `<p>Number of quadrats that would fit = 600 ÷ 0.25 = 2400.</p><p>Population ≈ ${A.mean("Open lawn (sunny)").toFixed(2)} × 2400 = <b>${Math.round(ans)}</b>.</p>`; } },
  conclusion: `<p>There were many more daisies per quadrat on the sunny lawn. Daisies are small plants that need plenty of light for photosynthesis; under the tree, its leaves block the light (and it competes for water and minerals).</p><p>Sampling at random and taking a mean of many quadrats gives a <b>representative</b> estimate, without counting every plant.</p>`,
  qs: [
    { q: "Why should quadrats be placed randomly?", m: 1, a: ["To avoid bias / so the sample is representative"] },
    { q: "A field is 200 m² and the mean number of buttercups is 6 per 0.25 m² quadrat. Estimate the population.", m: 2, a: ["200 ÷ 0.25 = 800 quadrats (1)", "6 × 800 = 4800 buttercups (1)"] },
    { q: "How would you investigate how the number of daisies changes with distance from the tree?", m: 3, a: ["Lay a tape measure (transect) from the tree out into the open (1)", "Place a quadrat at regular intervals along it (e.g. every 1 m) and count the daisies (1)", "Measure an abiotic factor too, e.g. light intensity with a light meter (1)"] },
    { q: "Why does taking more quadrats improve the estimate?", m: 1, a: ["The mean is more representative / reduces the effect of unusual quadrats"] }
  ],
  tips: ["Population = mean per quadrat × total area ÷ quadrat area.", "Random sampling compares two areas; a transect shows change across a habitat.", "Name an abiotic factor (light, moisture, pH) to explain the distribution."],
  cam: { pos: [0, 520, 560], at: [0, 0, 0] },
  scene(S) {
    const grass = K.canvasTex(512, 512, g => { g.fillStyle = "#4e8a35"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() < .5 ? "#5c9a3e" : "#467d2f"; g.fillRect(Math.random() * 512, Math.random() * 512, 2, 4); } });
    grass.tex.wrapS = grass.tex.wrapT = THREE.RepeatWrapping; grass.tex.repeat.set(6, 4);
    const W = 1200, D = 700;
    const ground = K.mesh(new THREE.PlaneGeometry(W, D), K.mat(0xffffff, { map: grass.tex, roughness: 1 }), 0, 0, 0); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; S.add(ground);
    const sky = K.mesh(new THREE.PlaneGeometry(6000, 6000), K.mat(0x3b5d2a, { roughness: 1 }), 0, -1, 0); sky.rotation.x = -Math.PI / 2; S.add(sky);
    const tree = new THREE.Group(); tree.add(K.mesh(new THREE.CylinderGeometry(16, 22, 220, 12), K.mat(0x5a3e28), 0, 110, 0)); tree.add(K.mesh(new THREE.SphereGeometry(170, 18, 14), K.mat(0x2f6b2c, { roughness: .9 }), 0, 300, 0));
    tree.position.set(330, 0, 0); tree.traverse(o => { if (o.isMesh) o.castShadow = true; }); S.add(tree);
    const shade = K.mesh(new THREE.CircleGeometry(230, 40), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .22, depthWrite: false }), 330, .5, 0); shade.rotation.x = -Math.PI / 2; S.add(shade);
    const pts = [];
    const add = (x, z) => pts.push([x, z]);
    for (let i = 0; i < 1500; i++) { const x = -580 + Math.random() * 640, z = -330 + Math.random() * 660; add(x, z); }
    for (let i = 0; i < 95; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 220; add(330 + Math.cos(a) * r, Math.sin(a) * r); }
    const head = new THREE.InstancedMesh(new THREE.CylinderGeometry(4, 4, 1.4, 10), K.mat(0xffffff, { roughness: .6 }), pts.length), eye = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.6, 1.6, 1.8, 8), K.mat(0xf2c11b), pts.length);
    const m4 = new THREE.Matrix4(); pts.forEach(([x, z], i) => { m4.makeTranslation(x, 1.5, z); head.setMatrixAt(i, m4); m4.makeTranslation(x, 1.8, z); eye.setMatrixAt(i, m4); });
    S.add(head); S.add(eye);
    const q = new THREE.Group(); const qm = K.mat(0xe8e2d0, { roughness: .5 });
    [[0, -25, 50, 2], [0, 25, 50, 2], [-25, 0, 2, 50], [25, 0, 2, 50]].forEach(([x, z, w, d]) => q.add(K.mesh(new THREE.BoxGeometry(w, 2, d), qm, x, 2, z)));
    S.add(q);
    const tl = S.add(K.label("", { size: 34 })); tl.visible = false;
    return {
      set() {},
      async run(area, _, trial, fast) {
        const sunny = AREA[area] === 1;
        let cx, cz;
        if (sunny) { cx = -560 + Math.random() * 600; cz = -310 + Math.random() * 620; } else { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 190; cx = 330 + Math.cos(a) * r; cz = Math.sin(a) * r; }
        const from = q.position.clone();
        await S.tween(fast ? 150 : 900, t => q.position.set(K.lerp(from.x, cx, t), Math.sin(t * Math.PI) * 120, K.lerp(from.z, cz, t)));
        const n = pts.filter(([x, z]) => Math.abs(x - cx) < 25 && Math.abs(z - cz) < 25).length;
        tl.position.set(cx, 70, cz); tl.set(`${n} daisies`); tl.visible = true;
        await S.wait(fast ? 80 : 800);
        return n;
      },
      reset() { tl.visible = false; }
    };
  }
};

/* ---------- 10. Decay ---------- */
const decayTime = T => { const rate = T <= 40 ? Math.pow(2, (T - 10) / 10) : Math.pow(2, 3) * Math.exp(-(T - 40) / 9); return 480 / rate; };
const decay = {
  id: "b-decay", sci: "biology", num: 10, triple: true, title: "Decay", kind: "measure",
  short: "How does temperature affect how fast milk breaks down? Watch the pink indicator fade.",
  aim: "Investigate the effect of temperature on the rate of decay of fresh milk, by measuring the pH change as lipase breaks down fat.",
  vars: { iv: "Temperature of the water bath", dv: "Time for the indicator to change from pink to colourless", cv: ["Volume of milk (5 cm³), sodium carbonate (7 cm³) and lipase (1 cm³)", "Volume of phenolphthalein (5 drops)", "Same type of milk"] },
  kit: ["Test tubes", "Fresh full-fat milk", "Sodium carbonate solution", "Phenolphthalein indicator", "Lipase solution", "Water baths", "Thermometer", "Stopwatch", "Measuring cylinders and pipettes"],
  method: ["Put 5 drops of phenolphthalein in a test tube with 5 cm³ of milk and 7 cm³ of sodium carbonate solution. The solution is alkaline, so it turns pink.",
    "Put the tube and a tube of lipase in a water bath at the chosen temperature for 10 minutes to warm up.", "Add 1 cm³ of lipase, stir and start the stopwatch.",
    "Stop the clock when the solution loses its pink colour. Lipase breaks the fat into fatty acids and glycerol, and the fatty acids lower the pH.", "Repeat at different temperatures. Rate = 1000 ÷ time."],
  hazards: [["Phenolphthalein (in ethanol)", "Flammable; irritant", "No naked flames; wear eye protection"], ["Lipase", "Allergic reaction", "Avoid contact; wash hands"], ["Hot water baths", "Scalds", "Use a thermostatic water bath; don't exceed 60 °C"]],
  iv: { label: "Temperature", unit: "°C", values: [10, 20, 30, 40, 50] },
  dv: { label: "Time to turn colourless", short: "Time", unit: "s", dp: 0, minTol: 15 },
  repeats: 3,
  runLabel: "Add lipase and start timing",
  model(T, n) { return decayTime(T) * (1 + n(.05)); },
  graphY: { label: "Rate of decay (1000 ÷ time) (/s)", f: y => 1000 / y }, fit: "curve",
  conclusion: `<p>The rate of decay increases with temperature up to about <b>40 °C</b>: particles have more kinetic energy, so enzyme and substrate collide more often. Above that, the rate falls, because the lipase starts to <b>denature</b>.</p><p>The same is true of the microorganisms that cause decay: warmth (but not too hot), water and oxygen speed decay up, which is why compost heaps are kept warm and moist and food is kept in a fridge.</p>`,
  calc: { q: "Calculate the rate of decay at 30 °C using rate = 1000 ÷ time, from your mean time.", unit: "/s", tol: .03, dp: 2, answer(A) { return 1000 / A.mean(30); }, working(A, ans) { return `<p>Rate = 1000 ÷ ${A.mean(30).toFixed(0)} = <b>${ans.toFixed(2)} /s</b>.</p>`; } },
  qs: [
    { q: "Explain why the pink colour disappears.", m: 3, a: ["Lipase breaks down fat (lipids) into fatty acids and glycerol (1)", "Fatty acids lower the pH (1)", "Phenolphthalein is colourless below about pH 8.3 / in neutral or acidic solution (1)"] },
    { q: "Why is sodium carbonate added?", m: 1, a: ["To make the solution alkaline at the start (so the indicator is pink)"] },
    { q: "Why are the milk and lipase put in the water bath separately before mixing?", m: 1, a: ["So both start at the chosen temperature / the reaction doesn't start before the temperature is reached"] },
    { q: "Suggest why the rate falls at 50 °C.", m: 2, a: ["The enzyme is denatured / active site changes shape (1)", "Substrate no longer fits, fewer enzyme–substrate complexes (1)"] }
  ],
  tips: ["Link decay to enzymes: temperature affects both microbes and their enzymes.", "Judging when pink disappears is subjective: compare with a colour standard or use a pH probe.", "Don't say the enzyme 'dies'."],
  cam: { pos: [6, 36, 54], at: [0, 8, 0] },
  scene(S) {
    const wb = K.at(K.waterBath({ w: 24, d: 14 }), 0, 0, 0); S.add(wb);
    const tube = K.testTube({ r: 1.3, h: 15, liquid: 0xff6fbf, opacity: .85, level: 9 }); tube.position.set(-3, 5, 0); S.add(tube);
    const th = K.at(K.thermometer({ len: 18 }), 5, 6, 0); S.add(th);
    const clock = K.at(K.stopclock(), 20, 0, 10); S.add(clock);
    const lip = K.testTube({ r: 1, h: 12, liquid: 0xeeeedd, opacity: .5, level: 3 }); lip.position.set(-10, 6, 0); S.add(lip);
    return {
      set(T) { wb.set(T + " °C"); th.set(T); tube.setColor(0xff6fbf, .85); clock.set("0"); },
      async run(T, t, trial, fast) {
        this.set(T);
        await S.tween(fast ? 120 : 500, k => { lip.position.set(K.lerp(-10, -4.5, k), 6 + Math.sin(k * Math.PI) * 12 + k * 10, 0); lip.rotation.z = -k * 2.2; });
        lip.position.set(-10, 6, 0); lip.rotation.z = 0;
        await S.tween(fast ? 300 : Math.min(3500, t * 8), k => { tube.setColor(new THREE.Color(0xff6fbf).lerp(new THREE.Color(0xfbf8f0), Math.pow(k, 2)), .85); clock.set(String(Math.round(t * k))); });
        await S.wait(fast ? 80 : 600);
      },
      reset() { this.set(10); }
    };
  }
};

export default [microscopy, microbio, osmosis, foodtests, enzymes, photosynthesis, reaction, plants, field, decay];
