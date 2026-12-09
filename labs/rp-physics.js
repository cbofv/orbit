/* The Orchard · Practicals lab: AQA GCSE Physics (8463) required practicals 1–10.
   Each entry: what the practical is (plan, method, risks, exam questions) and scene(S),
   which builds it on the bench and animates each reading. Numbers come from the
   physics (with a little random noise, as real readings have). */
import * as K from "./kit.js";
const { THREE } = K;
const r1 = x => Math.round(x * 10) / 10;

/* Linear regression over [x, y] points: { m, c } */
export function fitLine(pts) {
  const n = pts.length; if (n < 2) return { m: NaN, c: NaN };
  const mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n;
  const m = pts.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / pts.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  return { m, c: my - m * mx };
}

/* ---------- 1. Specific heat capacity ---------- */
const SHC = { Aluminium: [900, 0xc9ced6, 4.5], Copper: [385, 0xc77b4a, 3.0], Steel: [450, 0x8e959e, 3.2] };
const shc = {
  id: "p-shc", sci: "physics", num: 1, title: "Specific heat capacity", kind: "series",
  short: "Heat a 1 kg block and use the temperature rise to find its specific heat capacity.",
  aim: "Find the specific heat capacity of a metal by heating a 1 kg block and measuring how much its temperature rises for the energy put in.",
  vars: { iv: "Energy transferred (from the joulemeter)", dv: "Temperature of the block", cv: ["Mass of the block (1.00 kg)", "Power of the heater", "Block wrapped in the same insulation", "Thermometer in the same place in its hole"] },
  kit: ["1 kg metal block with two holes", "Immersion heater (12 V)", "Thermometer", "Joulemeter (or ammeter, voltmeter and stopwatch)", "Power supply", "Insulation", "Pipette of water"],
  method: ["Measure the mass of the block on a balance (1.00 kg).", "Wrap the block in insulation to reduce heat loss to the surroundings.",
    "Put the heater in the large hole and the thermometer in the small one. Add a drop of water to the thermometer hole so it makes good thermal contact.",
    "Record the starting temperature, and reset the joulemeter to zero.", "Switch on the heater. Every minute, record the temperature and the joulemeter reading for 10 minutes.",
    "Plot temperature (y) against energy (x). The gradient is 1 ÷ (mass × specific heat capacity), so c = 1 ÷ (m × gradient)."],
  hazards: [["Hot heater and block", "Burns", "Don't touch them while on; let them cool before moving them"], ["Water near electrics", "Electric shock", "Use only a drop of water, and keep the supply low voltage (12 V)"]],
  iv: { label: "Metal", values: ["Aluminium", "Copper", "Steel"] },
  series: { x: { label: "Energy transferred", unit: "kJ", values: [0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30] }, y: { label: "Temperature", unit: "°C", dp: 1 } },
  runLabel: "Switch on the heater",
  how: "Choose a metal and switch on the heater. Each reading is taken after another 3 kJ (one minute at 50 W). The gradient of your line gives the specific heat capacity.",
  model(v, E, n) { const J = E * 1000, c = SHC[v][0] * 1.07; const lag = 1200 * (1 - Math.exp(-J / 2500)); return 20 + Math.max(0, J - lag) / (1 * c) + n(.08); },
  fit: "join",
  summary(A) {
    const rows = this.iv.values.map(v => { const r = A.run(v); if (!r || r.length < 6) return ""; const g = fitLine(r.filter(p => p[0] >= 9).map(p => [p[0] * 1000, p[1]])).m;
      return `<li><b>${v}</b>: gradient = ${g.toExponential(2)} °C/J, so c = 1 ÷ (1.00 × ${g.toExponential(2)}) = <b>${Math.round(1 / g)} J/kg °C</b> (data book: ${SHC[v][0]})</li>`; }).filter(Boolean);
    return rows.length ? `<h3>Your values</h3><ul>${rows.join("")}</ul><p class="muted">Gradient taken from the straight part (after the heater has warmed up).</p>` : "";
  },
  conclusion: `<p>The temperature rises steadily as energy goes in. Copper heats up fastest, so it has the lowest specific heat capacity: it needs the least energy to raise 1 kg by 1 °C.</p><p>Your values are a little <b>higher</b> than the data book values. Some energy heats the surroundings (and the heater and thermometer) instead of the block, so the temperature rise is smaller than it should be. Better insulation brings the value closer.</p>`,
  qs: [
    { q: "Give the equation that links change in thermal energy, mass, specific heat capacity and temperature change.", m: 1, a: ["ΔE = m c Δθ"] },
    { q: "A 1.00 kg aluminium block is heated with 18 000 J and its temperature rises from 20.0 °C to 39.6 °C. Calculate its specific heat capacity.", m: 3, a: ["Δθ = 19.6 °C (1)", "c = ΔE ÷ (m Δθ) = 18 000 ÷ (1.00 × 19.6) (1)", "= 918 J/kg °C (1)"] },
    { q: "Explain why the value found in this experiment is usually higher than the true value.", m: 2, a: ["Energy is transferred to the surroundings / not all the energy heats the block (1)", "So the temperature rise is smaller than expected, so the calculated c is bigger (1)"] },
    { q: "Suggest two ways to improve the accuracy of this investigation.", m: 2, a: ["Insulate the block / add more insulation (1)", "Put water or oil in the thermometer hole for better thermal contact (1)", "Use a joulemeter rather than timing / take readings from the straight part of the graph (1)"] }
  ],
  tips: ["Plot temperature against energy, not time, unless the question tells you to; with time you also need P = IV.", "The graph is curved at the start because the heater has to warm up first: use the straight part for the gradient.", "Say 'energy is lost to the surroundings', not 'heat escapes'."],
  cam: { pos: [-20, 48, 70], at: [2, 8, 0] },
  scene(S) {
    const blockG = new THREE.Group(); S.add(blockG);
    const ins = K.mesh(new THREE.CylinderGeometry(6.6, 6.6, 9, 32, 1, true), K.mat(0xd8d2c4, { roughness: 1, side: THREE.DoubleSide }), 0, 4.5, 0);
    S.add(ins);
    const block = K.mesh(new THREE.CylinderGeometry(5, 5, 8, 36), K.metalMat(0xc9ced6, .35), 0, 4.2, 0); S.add(block);
    const heater = K.mesh(new THREE.CylinderGeometry(.9, .9, 12, 16), K.metalMat(0x6a6e75, .4), -1.6, 9, 0); S.add(heater);
    const therm = K.at(K.thermometer({ len: 24, T: 20 }), 2.2, 4, 0); S.add(therm);
    const jm = K.at(K.meter({ w: 12, h: 5, d: 10, color: 0x2f5d9e, unit: "J", text: "0", tag: "Joulemeter" }), -26, 0, 4); S.add(jm);
    const pp = K.at(K.powerPack(), -26, 0, -16); S.add(pp);
    S.add(K.wire([[-1.6, 15, 0], [-6, 22, 0], [-20, 12, -8], [-22, 4, -10.5]], 0xd23c33));
    S.add(K.wire([[-1.2, 15, .4], [-8, 18, 6], [-24, 6, 6], [-26, 5, 8]], 0x222222));
    const tl = S.add(K.label("20.0 °C", { size: 4 })); tl.position.set(4, 30, 0);
    let T = 20;
    const look = v => { const [, c, r] = SHC[v]; block.material.color.set(c); block.scale.set(r / 5, 1, r / 5); };
    return {
      set(v) { look(v); T = 20; therm.set(20); jm.set("0"); tl.set("20.0 °C"); },
      async start(v) { look(v); T = 20; therm.set(20); jm.set("0"); },
      async step(v, E, y) { const from = T; await S.tween(E ? 650 : 100, t => { const now = K.lerp(from, y, t); therm.set(now); tl.set(now.toFixed(1) + " °C"); jm.set(Math.round(K.lerp(Math.max(0, E - 3), E, t) * 1000)); }); T = y; },
      reset() { this.set("Aluminium"); }
    };
  }
};

/* ---------- 2. Thermal insulation ---------- */
const INS = { "No insulation": [.035, null], Newspaper: [.022, 0xb9b4a8], "Bubble wrap": [.016, 0xdbe9f2], "Cotton wool": [.012, 0xf6f4ef] };
const insulation = {
  id: "p-insulation", sci: "physics", num: 2, triple: true, title: "Thermal insulation", kind: "series",
  short: "Compare how quickly hot water cools in beakers wrapped in different materials.",
  aim: "Investigate how well different materials insulate, by measuring how fast hot water cools inside a wrapped beaker.",
  vars: { iv: "Insulating material", dv: "Temperature of the water (and so how fast it cools)", cv: ["Volume of water (80 cm³)", "Starting temperature (80 °C)", "Thickness of insulation", "Same size beaker with a lid", "Room temperature"] },
  kit: ["Small beaker inside a large beaker (or one beaker)", "Kettle", "Thermometer", "Stopclock", "Cardboard lid with a hole", "Insulating materials"],
  method: ["Wrap the beaker in the first material, using the same thickness each time.", "Pour 80 cm³ of hot water from the kettle into the beaker and put on the lid.",
    "Put the thermometer through the hole in the lid. Start the stopclock when the water is at 80 °C.", "Record the temperature every minute for 10 minutes.",
    "Repeat with each material (and once with no insulation as a control).", "Plot cooling curves of temperature against time for each material on the same axes."],
  hazards: [["Hot water from the kettle", "Scalds", "Stand up to pour, don't overfill, and mop spills straight away"], ["Glass thermometer", "Cuts if it breaks", "Don't use it to stir; lay it where it can't roll"]],
  iv: { label: "Material", values: Object.keys(INS) },
  series: { x: { label: "Time", unit: "min", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }, y: { label: "Temperature", unit: "°C", dp: 1 } },
  runLabel: "Pour in the hot water",
  how: "Choose a material, pour in the hot water and watch the temperature each minute. The steeper the curve, the worse the insulator.",
  model(v, t, n) { return 20 + 60 * Math.exp(-INS[v][0] * t) + (t ? n(.15) : 0); },
  summary(A) { const r = this.iv.values.map(v => { const p = A.run(v); return p && p.length === 11 ? `<li>${v}: fell by <b>${(p[0][1] - p[10][1]).toFixed(1)} °C</b> in 10 minutes</li>` : ""; }).filter(Boolean); return r.length ? `<ul>${r.join("")}</ul>` : ""; },
  conclusion: `<p>The water with <b>no insulation</b> cooled fastest. <b>Cotton wool</b> was the best insulator: its temperature fell least. Good insulators trap air, and air is a poor conductor, so energy is transferred to the surroundings more slowly.</p><p>All the curves get less steep over time, because the rate of cooling depends on the temperature difference between the water and the room.</p>`,
  qs: [
    { q: "Explain why the cooling curves get less steep as time goes on.", m: 2, a: ["The temperature difference between the water and the surroundings gets smaller (1)", "So the rate of energy transfer to the surroundings decreases (1)"] },
    { q: "Why was a lid put on the beaker for every material?", m: 2, a: ["To reduce energy loss by evaporation / convection from the top (1)", "So the only difference is the insulating material / fair test (1)"] },
    { q: "Name the control in this investigation and say why it is used.", m: 2, a: ["The beaker with no insulation (1)", "To compare each material against / to see how much difference insulation makes (1)"] },
    { q: "A student uses different thicknesses of material for each test. Explain why this is a problem.", m: 2, a: ["Thickness also affects the rate of cooling (1)", "So you cannot tell if a difference is due to the material or the thickness / not a fair test (1)"] }
  ],
  tips: ["Talk about the rate of energy transfer, not 'keeping the cold out'.", "Draw smooth curves through cooling data, not dot-to-dot lines.", "A good insulator has the smallest temperature drop in the same time."],
  cam: { pos: [10, 42, 62], at: [0, 9, 0] },
  scene(S) {
    const b = K.beaker({ r: 4, h: 10, liquid: 0xb7dcf2, level: 6.5 }); S.add(b);
    const wrap = K.mesh(new THREE.CylinderGeometry(5.1, 5.1, 10, 32, 1, true), K.mat(0xffffff, { roughness: 1, side: THREE.DoubleSide }), 0, 5, 0); S.add(wrap);
    const lid = K.mesh(new THREE.CylinderGeometry(5.3, 5.3, .4, 32), K.mat(0x9c7b52, { roughness: 1 }), 0, 10.6, 0); S.add(lid);
    const th = K.at(K.thermometer({ len: 22, T: 20 }), 1.4, 1.5, 0); S.add(th);
    const clock = K.at(K.stopclock(), 15, 0, 8); S.add(clock);
    const kettle = new THREE.Group(); kettle.add(K.mesh(new THREE.CylinderGeometry(5, 6, 13, 28), K.mat(0xe7e4dc, { roughness: .3 }), 0, 6.5, 0)); kettle.add(K.mesh(new THREE.BoxGeometry(2, 9, 2), K.mat(0x2a2a2a), -6, 8, 0)); kettle.position.set(-22, 0, -8); S.add(kettle);
    const steam = K.bubbles(S, { origin: new THREE.Vector3(0, 11, 0), spread: 2, speed: 4, top: 20, size: .35, max: 30 }); S.add(steam);
    const tl = S.add(K.label("20.0 °C", { size: 3.5 })); tl.position.set(3, 27, 0);
    const look = v => { const c = INS[v][1]; wrap.visible = c != null; if (c != null) { wrap.material.color.set(c); wrap.material.transparent = v === "Bubble wrap"; wrap.material.opacity = v === "Bubble wrap" ? .7 : 1; wrap.scale.set(v === "Cotton wool" ? 1.15 : 1, 1, v === "Cotton wool" ? 1.15 : 1); } };
    return {
      set(v) { look(v); th.set(20); tl.set("20.0 °C"); steam.setRate(0); clock.set("0:00"); },
      async start(v) { look(v); await S.tween(500, t => { kettle.rotation.z = Math.sin(t * Math.PI) * -.5; kettle.position.x = -22 + Math.sin(t * Math.PI) * 10; }); steam.setRate(6); },
      async step(v, t, y) { await S.tween(t ? 520 : 120, k => { const now = t ? K.lerp(y + 2, y, k) : K.lerp(20, y, k); th.set(now); tl.set(now.toFixed(1) + " °C"); }); clock.set(`${t}:00`); steam.setRate(Math.max(0, (y - 40) / 6)); },
      async end() { steam.setRate(0); },
      reset() { this.set("No insulation"); }
    };
  }
};

/* ---------- 3. Resistance of a wire ---------- */
const OHM_PER_CM = .063, CLIPS = .15;
const resistance = {
  id: "p-resistance", sci: "physics", num: 3, title: "Resistance of a wire", kind: "measure",
  short: "How does the length of a wire affect its resistance?",
  aim: "Investigate how the length of a wire affects its resistance, using an ammeter and a voltmeter.",
  vars: { iv: "Length of wire", dv: "Resistance (calculated from V ÷ I)", cv: ["Material of the wire (constantan)", "Diameter (thickness) of the wire", "Temperature of the wire (keep the current low and switch off between readings)", "Supply voltage"] },
  kit: ["Constantan wire taped to a metre ruler", "Crocodile clips", "Ammeter", "Voltmeter", "Low-voltage power supply", "Connecting leads"],
  method: ["Tape the wire to a metre ruler. Connect one crocodile clip at 0 cm.", "Connect the ammeter in series with the wire and the voltmeter in parallel across the length being tested.",
    "Put the second clip at 20 cm. Switch on, read the ammeter and voltmeter, then switch off straight away so the wire doesn't heat up.",
    "Work out the resistance with R = V ÷ I.", "Repeat for lengths of 40, 60, 80 and 100 cm, taking three readings of each.", "Plot resistance (y) against length (x) and draw a line of best fit."],
  hazards: [["Wire gets hot at short lengths / high currents", "Burns", "Use a low voltage, switch off between readings, don't touch the wire"]],
  iv: { label: "Length", unit: "cm", values: [20, 40, 60, 80, 100] },
  dv: { label: "Resistance", unit: "Ω", dp: 2, minTol: .12 },
  repeats: 3,
  runLabel: "Switch on and read the meters",
  model(L, n) { return OHM_PER_CM * L + CLIPS + n(.03); },
  conclusion: `<p>The resistance is <b>directly proportional</b> to the length: double the length, double the resistance. The longer the wire, the more collisions electrons have with the ions in the metal.</p><p>The line doesn't quite go through the origin: the crocodile clips and the contacts have a little resistance of their own. That is a <b>systematic error</b>, the same in every reading.</p>`,
  calc: { q: "Use the gradient of your line to work out the resistance of 1.00 m of this wire.", unit: "Ω", dp: 2, tol: .06,
    answer(A) { return fitLine(A.values.map(v => [v, A.mean(v)])).m * 100; },
    working(A, ans) { return `<p>Gradient = change in R ÷ change in length, from your line of best fit = ${(ans / 100).toFixed(4)} Ω/cm.</p><p>For 100 cm: ${(ans / 100).toFixed(4)} × 100 = <b>${ans.toFixed(2)} Ω</b>.</p>`; } },
  qs: [
    { q: "Draw (describe) the circuit you would use.", m: 3, a: ["Wire in series with the power supply and ammeter (1)", "Voltmeter in parallel across the length of wire being tested (1)", "Correct circuit symbols / crocodile clips to change length (1)"] },
    { q: "Explain why the current should be kept low and the circuit switched off between readings.", m: 2, a: ["A large current heats the wire (1)", "Which increases its resistance, so temperature would not be controlled (1)"] },
    { q: "When the length is 0 cm the student still measures a resistance of 0.15 Ω. Suggest why and name this type of error.", m: 2, a: ["Resistance of the crocodile clips / contacts / leads (1)", "Systematic error / zero error (1)"] },
    { q: "Describe the relationship shown by a straight line through the origin.", m: 1, a: ["Resistance is directly proportional to length"] }
  ],
  tips: ["Read the voltmeter and ammeter at the same time and work out R = V ÷ I for each reading.", "Say 'directly proportional' only if the line goes through the origin.", "The wire heating up is the main source of error in this practical."],
  cam: { pos: [0, 70, 75], at: [0, 2, 4] },
  scene(S) {
    const ruler = K.at(K.ruler(100, { w: 4 }), 0, .15, 8); S.add(ruler);
    S.add(K.mesh(new THREE.CylinderGeometry(.1, .1, 100, 6), K.metalMat(0xd9b38c, .3), 0, .5, 8)).rotation.z = Math.PI / 2;
    const clipA = K.mesh(new THREE.BoxGeometry(1.6, 1.2, 2.2), K.mat(0x222222), -50, 1, 8), clipB = K.mesh(new THREE.BoxGeometry(1.6, 1.2, 2.2), K.mat(0xd23c33), -30, 1, 8);
    S.add(clipA); S.add(clipB);
    const am = K.at(K.meter({ unit: "A", tag: "Ammeter" }), -30, 0, -16), vm = K.at(K.meter({ unit: "V", tag: "Voltmeter", color: 0x3e7cc9 }), 20, 0, -16), pp = K.at(K.powerPack(), -58, 0, -16);
    S.add(am); S.add(vm); S.add(pp);
    S.add(K.wire([[-52, 4, -12], [-52, 2, -2], [-50, 1.5, 8]], 0x222222));
    S.add(K.wire([[-58, 4, -10], [-44, 3, -14], [-34, 3, -13]], 0xd23c33));
    let wB = null, wV = null;
    const lead = L => { const x = -50 + L; if (wB) { wB.geometry.dispose(); clipB.parent.remove(wB); } if (wV) { wV.geometry.dispose(); clipB.parent.remove(wV); }
      wB = S.add(K.wire([[-26, 3, -12], [x - 4, 6, -4], [x, 1.5, 8]], 0xd23c33)); wV = S.add(K.wire([[16, 3, -12], [x + 2, 8, -2], [x, 1.5, 9]], 0x3e7cc9)); };
    S.add(K.wire([[24, 3, -12], [-40, 10, 2], [-50, 1.5, 9]], 0x222222));
    const set = L => { clipB.position.x = -50 + L; lead(L); am.set("0.00"); vm.set("0.00"); };
    return {
      set,
      async run(L, R, trial, fast) {
        set(L); await S.wait(fast ? 60 : 300);
        const V = 1.5 + Math.random() * .05 - .025, I = V / R;
        vm.set(V.toFixed(2)); am.set(I.toFixed(2));
        S.say(`V = ${V.toFixed(2)} V, I = ${I.toFixed(2)} A, so R = V ÷ I = <b>${R.toFixed(2)} Ω</b>`);
        await S.wait(fast ? 150 : 1200);
      },
      reset() { set(20); }
    };
  }
};

/* ---------- 4. I–V characteristics ---------- */
const comps = {
  "Resistor": V => V / 10,
  "Filament lamp": V => Math.sign(V) * .5 * Math.pow(Math.abs(V) / 6, .55),
  "Diode": V => V <= 0 ? 0 : 3.2e-8 * (Math.exp(V / .0511) - 1)
};
const iv = {
  id: "p-iv", sci: "physics", num: 4, title: "I–V characteristics", kind: "series",
  short: "Plot current against potential difference for a resistor, a filament lamp and a diode.",
  aim: "Use a circuit to plot I–V graphs for a resistor at constant temperature, a filament lamp and a diode.",
  vars: { iv: "Potential difference across the component", dv: "Current through the component", cv: ["The component being tested", "Temperature of the resistor (keep the current low)"] },
  kit: ["Power supply", "Variable resistor", "Ammeter", "Voltmeter", "Resistor, filament lamp, diode (with a protective resistor)", "Leads"],
  method: ["Set up the component in series with the ammeter and the variable resistor; put the voltmeter in parallel across the component.",
    "Use the variable resistor to change the potential difference across the component in steps. Record the p.d. and the current each time.",
    "Swap the connections to the supply to get negative values, and repeat.", "Repeat for each component and plot current (y) against potential difference (x)."],
  hazards: [["Filament lamp gets hot", "Burns", "Don't touch it while it's on; let it cool"], ["Diode/resistor overheating", "Burns, damage", "Use a protective resistor with the diode and keep currents low"]],
  iv: { label: "Component", values: Object.keys(comps) },
  series: { x: { label: "Potential difference", unit: "V", dp: 2,
    values: [-6, -4, -2, 0, 2, 4, 6],
    valuesFor: v => v === "Diode" ? [-6, -3, 0, .3, .5, .6, .65, .7, .75, .8] : [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6] },
    y: { label: "Current", unit: "A", dp: 3 } },
  runLabel: "Take readings",
  how: "Choose a component, then take readings from negative to positive potential differences. Compare the shapes of the three graphs.",
  model(v, V, n) { const I = comps[v](V); return I + (I ? n(Math.abs(I) * .008) : 0); },
  fit: "curve",
  conclusion: `<p><b>Resistor</b>: a straight line through the origin, so current is directly proportional to p.d. and the resistance is constant (an ohmic conductor at constant temperature).</p>
    <p><b>Filament lamp</b>: an S-shaped curve. As the current increases the filament gets hotter, the ions vibrate more, and the resistance increases, so the graph gets less steep.</p>
    <p><b>Diode</b>: current flows in one direction only. In reverse the resistance is very high, so the current is zero; forwards, current starts to flow at about 0.6 V.</p>`,
  qs: [
    { q: "Explain the shape of the I–V graph for a filament lamp.", m: 3, a: ["As current increases the temperature of the filament increases (1)", "Ions vibrate more, so electrons collide with them more often (1)", "So resistance increases, and the gradient decreases (1)"] },
    { q: "Describe the I–V graph of a diode.", m: 2, a: ["No current flows in the reverse direction / very high resistance in reverse (1)", "Current increases sharply once the forward p.d. passes about 0.6–0.7 V (1)"] },
    { q: "Why is a variable resistor included in the circuit?", m: 1, a: ["To change the potential difference across (and current through) the component"] },
    { q: "Calculate the resistance of the resistor when the p.d. is 4.0 V and the current is 0.40 A.", m: 2, a: ["R = V ÷ I = 4.0 ÷ 0.40 (1)", "= 10 Ω (1)"] }
  ],
  tips: ["Current goes on the y-axis and p.d. on the x-axis.", "For the lamp, link higher temperature → more vibration of ions → more collisions → more resistance.", "An ohmic conductor only has a straight line if its temperature stays the same."],
  cam: { pos: [0, 66, 62], at: [0, 2, -2] },
  scene(S) {
    const pp = K.at(K.powerPack(), -40, 0, -18), am = K.at(K.meter({ unit: "A", tag: "Ammeter" }), -12, 0, -20), vm = K.at(K.meter({ unit: "V", tag: "Voltmeter", color: 0x3e7cc9 }), 26, 0, -20);
    const rh = new THREE.Group(); rh.add(K.mesh(new THREE.CylinderGeometry(2, 2, 22, 20), K.mat(0x7b5a34), 0, 3, 0)); rh.children[0].rotation.z = Math.PI / 2; const slider = K.mesh(new THREE.BoxGeometry(2, 2, 5), K.mat(0x222222), 0, 6, 0); rh.add(slider); rh.position.set(-30, 0, 10); S.add(rh);
    S.add(pp); S.add(am); S.add(vm);
    const board = K.mesh(new THREE.BoxGeometry(18, 1, 10), K.mat(0x3a5f3a), 10, .5, 6); S.add(board);
    const res = new THREE.Group(); res.add(K.mesh(new THREE.CylinderGeometry(.8, .8, 4, 16), K.mat(0xd9c49a))); res.children[0].rotation.z = Math.PI / 2;
    [[-1, 0x8b4513], [0, 0x000000], [1, 0x000000]].forEach(([x, c]) => { const band = K.mesh(new THREE.CylinderGeometry(.84, .84, .4, 16), K.mat(c), x, 0, 0); band.rotation.z = Math.PI / 2; res.add(band); });
    res.position.set(10, 2, 6);
    const lampB = K.at(K.bulb(), 10, 1, 6);
    const dio = new THREE.Group(); dio.add(K.mesh(new THREE.CylinderGeometry(.6, .6, 3, 16), K.mat(0x111111))); dio.children[0].rotation.z = Math.PI / 2; const band = K.mesh(new THREE.CylinderGeometry(.64, .64, .4, 16), K.mat(0xdddddd), 1, 0, 0); band.rotation.z = Math.PI / 2; dio.add(band); dio.position.set(10, 2, 6);
    [res, lampB, dio].forEach(o => S.add(o));
    S.add(K.wire([[-36, 6, -12], [-38, 3, 4], [-41, 3, 10]], 0xd23c33)); S.add(K.wire([[-19, 3, 10], [-14, 4, -10], [-14, 4, -16]], 0xd23c33));
    S.add(K.wire([[-8, 4, -16], [0, 3, 2], [6, 1.5, 6]], 0xd23c33)); S.add(K.wire([[14, 1.5, 6], [28, 3, 8], [40, 3, 0], [-44, 6, -12]], 0x222222));
    S.add(K.wire([[22, 4, -16], [8, 5, 2], [7, 2, 6]], 0x3e7cc9)); S.add(K.wire([[30, 4, -16], [16, 5, 2], [13, 2, 6]], 0x3e7cc9));
    const pick = v => { res.visible = v === "Resistor"; lampB.visible = v === "Filament lamp"; dio.visible = v === "Diode"; lampB.glow(0); am.set("0.000"); vm.set("0.00"); };
    return {
      set: pick, async start(v) { pick(v); },
      async step(v, V, I, i, fast) { slider.position.x = (V / 6) * 9; vm.set(V.toFixed(2)); am.set(I.toFixed(3)); if (v === "Filament lamp") lampB.glow(Math.min(1, Math.abs(I) / .5) ** 2); await S.wait(fast ? 90 : 520); },
      async end() { lampB.glow(0); }, reset() { pick("Resistor"); }
    };
  }
};

/* ---------- 5. Density ---------- */
const OBJ = {
  cube: { label: "Aluminium cube", rho: 2.70, V: 27.0, dims: "3.0 cm × 3.0 cm × 3.0 cm", shape: "cube", c: 0xc9ced6 },
  cyl: { label: "Brass cylinder", rho: 8.50, V: 12.6, dims: "diameter 2.0 cm, height 4.0 cm", shape: "cyl", c: 0xc9a84b },
  stone: { label: "Irregular stone", rho: 2.65, V: 18.0, shape: "stone", c: 0x8b8378 },
  water: { label: "Salt water (liquid)", rho: 1.10, V: 50.0, shape: "liquid", c: 0x9fd0ea }
};
const density = {
  id: "p-density", sci: "physics", num: 5, title: "Density", kind: "test",
  short: "Find the density of regular and irregular solids and a liquid.",
  aim: "Measure the mass and volume of regular solids, an irregular solid and a liquid, and work out each one's density.",
  vars: { iv: "The object or liquid", dv: "Its mass and volume (density = mass ÷ volume)", cv: ["Use the same balance (zeroed) each time", "Read the measuring cylinder at eye level, from the bottom of the meniscus"] },
  kit: ["Top-pan balance", "Ruler (or vernier callipers)", "Eureka (displacement) can", "Measuring cylinder", "Objects to test", "Water"],
  method: ["Regular solid: measure its mass on a balance. Measure its length, width and height with a ruler and work out the volume (l × w × h).",
    "Irregular solid: measure its mass. Fill a eureka can with water up to the spout. Lower the object in gently on a thread; collect the water that overflows in a measuring cylinder. Its volume is the volume of the object.",
    "Liquid: measure the mass of an empty measuring cylinder, pour in 50 cm³ of liquid, and measure the mass again. The difference is the mass of the liquid.",
    "Work out density = mass ÷ volume for each one."],
  hazards: [["Water spilt on the floor", "Slipping", "Mop up spills straight away"], ["Heavy objects dropped", "Injury to feet", "Lower objects gently on a thread; keep them away from the edge of the bench"]],
  samples: Object.entries(OBJ).map(([id, o]) => ({ id, label: o.label })),
  tests: [{ id: "mass", label: "Measure the mass" }, { id: "vol", label: "Measure the volume" }],
  sampleLabel: "Object", testLabel: "Measurement",
  how: "Pick an object, then measure its mass and its volume. Once both are done, its density is worked out below.",
  result(s, t) {
    const o = OBJ[s];
    if (t === "mass") return s === "water" ? { obs: `Empty cylinder 62.4 g, with 50.0 cm³ of liquid 117.4 g, so the liquid's mass = 55.0 g`, short: "55.0 g", value: 55.0 } : { obs: `Balance reads ${(o.rho * o.V).toFixed(1)} g`, short: `${(o.rho * o.V).toFixed(1)} g`, value: +(o.rho * o.V).toFixed(1) };
    if (s === "water") return { obs: "Read the bottom of the meniscus at eye level: 50.0 cm³", short: "50.0 cm³", value: 50 };
    if (o.shape === "stone") return { obs: `Eureka can: ${o.V.toFixed(1)} cm³ of water overflows into the measuring cylinder, so the stone's volume is ${o.V.toFixed(1)} cm³`, short: `${o.V.toFixed(1)} cm³`, value: o.V };
    return { obs: `Ruler: ${o.dims}, so volume = ${o.V.toFixed(1)} cm³`, short: `${o.V.toFixed(1)} cm³`, value: o.V };
  },
  summary(A) {
    const rows = Object.entries(OBJ).map(([id, o]) => { const m = A.obs(id, "mass"), v = A.obs(id, "vol"); return m && v ? `<li><b>${o.label}</b>: ${m.value.toFixed(1)} g ÷ ${v.value.toFixed(1)} cm³ = <b>${(m.value / v.value).toFixed(2)} g/cm³</b> (${Math.round(m.value / v.value * 1000)} kg/m³)</li>` : ""; }).filter(Boolean);
    return rows.length ? `<h3>Densities</h3><ul>${rows.join("")}</ul>` : "";
  },
  conclusion: `<p>Brass is the densest: its particles are heavy and closely packed. To compare, water is 1.00 g/cm³ (1000 kg/m³). To change g/cm³ to kg/m³, multiply by 1000.</p>`,
  calc: { q: "A different stone has a mass of 63.6 g and pushes 24.0 cm³ of water out of the eureka can. Calculate its density in kg/m³.", unit: "kg/m³", answer: 2650, tol: .01, dp: 0,
    working: `<p>ρ = m ÷ V = 63.6 ÷ 24.0 = 2.65 g/cm³.</p><p>× 1000 = <b>2650 kg/m³</b>.</p>` },
  qs: [
    { q: "Describe how to find the volume of an irregular object using a eureka can.", m: 3, a: ["Fill the eureka can with water up to the spout (1)", "Lower the object in and collect the water that overflows in a measuring cylinder (1)", "Volume of water displaced = volume of the object (1)"] },
    { q: "A cube has sides of 2.0 cm and a mass of 21.6 g. Calculate its density.", m: 3, a: ["V = 2.0 × 2.0 × 2.0 = 8.0 cm³ (1)", "ρ = 21.6 ÷ 8.0 (1)", "= 2.7 g/cm³ (1)"] },
    { q: "Give one reason why the volume measured with a eureka can may be too small.", m: 1, a: ["Some water stays on the spout / in the can / drips are not collected, or the can wasn't filled exactly to the spout"] },
    { q: "Why should you read a measuring cylinder at eye level?", m: 1, a: ["To avoid parallax error"] }
  ],
  tips: ["Density = mass ÷ volume; check your units (g/cm³ or kg/m³).", "Wait until the eureka can has stopped dripping before you fill it to the spout and before you read the cylinder.", "Read from the bottom of the meniscus."],
  cam: { pos: [0, 52, 66], at: [0, 6, 0] },
  scene(S) {
    const bal = K.at(K.balance(), -24, 0, 0); S.add(bal);
    const can = new THREE.Group(); can.add(K.vessel([[.001, 0], [4.5, 0], [4.5, 14], [4.7, 14.2]], { material: K.metalMat(0xd9dce0, .25), liquid: 0x9fd0ea, level: 11.4, bottom: .3, wall: .3 }));
    const spout = K.mesh(new THREE.CylinderGeometry(.5, .5, 6, 10), K.metalMat(0xd9dce0, .25), 6, 11, 0); spout.rotation.z = Math.PI / 2 + .35; can.add(spout); can.position.set(18, 0, -2); S.add(K.tag(can, "Eureka (displacement) can", "Fill it to the spout. The water pushed out by the object is its volume."));
    const mc = K.at(K.cylinder({ r: 1.6, h: 24, liquid: 0x9fd0ea }), 28, 0, -2); S.add(mc);
    const ruler = K.at(K.ruler(30, { w: 3 }), 0, .15, 16); S.add(ruler);
    const drip = K.bubbles(S, { from: () => new THREE.Vector3(26.5 + Math.random() * .4, 9.2, -2), speed: -10, top: 99, size: .25, max: 20 }); S.add(drip);
    const objs = {
      cube: K.mesh(new THREE.BoxGeometry(3, 3, 3), K.metalMat(0xc9ced6, .3)),
      cyl: K.mesh(new THREE.CylinderGeometry(1, 1, 4, 24), K.metalMat(0xc9a84b, .3)),
      stone: K.mesh(new THREE.DodecahedronGeometry(1.8, 0), K.mat(0x8b8378, { roughness: .95 })),
      water: K.cylinder({ r: 1.4, h: 18, liquid: 0x9fd0ea })
    };
    objs.stone.scale.set(1.2, .8, 1);
    const home = { cube: [0, 1.5, 4], cyl: [0, 2, 4], stone: [0, 1.4, 4], water: [0, 0, 4] };
    Object.entries(objs).forEach(([k, o]) => { o.position.set(...home[k]); o.castShadow = true; S.add(o); });
    const tl = S.add(K.label("", { size: 3.4 })); tl.visible = false;
    let cur = "cube";
    const pick = s => { cur = s; Object.entries(objs).forEach(([k, o]) => { o.visible = k === s; o.position.set(...home[k]); }); objs.water.setLevel(1.3); tl.visible = false; bal.set("0.0"); mc.setLevel(0); };
    return {
      pick,
      async test(s, t, r) {
        pick(s); const o = objs[s];
        if (t === "mass") {
          if (s === "water") { await S.tween(600, k => o.position.set(K.lerp(0, -24, k), 4.7 + Math.sin(k * Math.PI) * 6, K.lerp(4, 2.5, k))); bal.set("62.4"); await S.wait(500); await S.tween(800, k => o.setLevel(K.lerp(1.3, 12.3, k))); bal.set("117.4"); }
          else { await S.tween(700, k => o.position.set(K.lerp(0, -24, k), K.lerp(home[s][1], 4.7 + home[s][1], k) + Math.sin(k * Math.PI) * 6, K.lerp(4, 2.5, k))); bal.set(r.value.toFixed(1)); }
        } else if (s === "water") { await S.tween(700, k => o.setLevel(K.lerp(1.3, 12.3, k))); tl.position.set(0, 22, 4); tl.set("50.0 cm³"); tl.visible = true; }
        else if (OBJ[s].shape === "stone") {
          await S.tween(900, k => o.position.set(K.lerp(0, 18, k), 1.4 + Math.sin(k * Math.PI) * 16 + k * 6, K.lerp(4, -2, k)));
          drip.setRate(14); await S.tween(1500, k => { o.position.y = K.lerp(7.4, 3, k); mc.setLevel(K.lerp(1.3, 1.3 + 18 / (Math.PI * 1.35 ** 2), k)); }); drip.setRate(0);
          tl.position.set(28, 30, -2); tl.set("18.0 cm³"); tl.visible = true;
        } else { tl.position.set(0, 12, 4); tl.set(OBJ[s].dims.replace(/ cm/g, "").replace("diameter", "d").replace("height", "h") + " cm"); tl.visible = true; await S.tween(500, k => { ruler.position.z = K.lerp(16, 7, k); }); await S.wait(600); ruler.position.z = 16; }
        await S.wait(300);
      },
      reset() { pick("cube"); }
    };
  }
};

/* ---------- 6. Force and extension ---------- */
const K_SPRING = 25; // N/m
const extOf = F => { const lim = 5; const e = F <= lim ? F / K_SPRING * 100 : (lim / K_SPRING * 100) + (F - lim) / K_SPRING * 100 * 1.7; return e; };
const spring = {
  id: "p-spring", sci: "physics", num: 6, title: "Force and extension", kind: "measure",
  short: "Hang weights on a spring and plot force against extension.",
  aim: "Investigate the relationship between the force on a spring and its extension, and find the spring constant.",
  vars: { iv: "Force (weight) on the spring", dv: "Extension of the spring", cv: ["The same spring throughout", "Read the ruler at eye level, using the same pointer"] },
  kit: ["Clamp stand, boss and clamp", "Spring", "Metre ruler (clamped vertically)", "Pointer (fixed to the bottom of the spring)", "Hanger and 1 N slotted masses"],
  method: ["Hang the spring from the clamp and fix the ruler vertically beside it.", "Attach a pointer to the bottom of the spring and record its position on the ruler with no weight added.",
    "Add 1 N at a time. After each, read the new position of the pointer at eye level.", "Extension = new length − original length. Record it for each weight up to 6 N.", "Plot force (y) against extension (x)."],
  hazards: [["Masses falling", "Injury to feet", "Clamp the stand to the bench, stand up, and keep feet clear; don't overload the spring"], ["Spring snapping back", "Eye injury", "Wear eye protection"]],
  iv: { label: "Force", unit: "N", values: [0, 1, 2, 3, 4, 5, 6] },
  dv: { label: "Extension", unit: "cm", dp: 1 },
  repeats: 1, anomaly: false,
  runLabel: "Add the weight and read the pointer",
  model(F, n) { return F ? extOf(F) + n(.1) : 0; },
  extraCols: F => [10 + extOf(F)], cols: [["Length", "cm", 1]],
  fit: "curve", graphNote: true,
  conclusion: `<p>Up to 5 N, the extension is <b>directly proportional</b> to the force (Hooke's law): a straight line through the origin. After that the line curves: the spring has gone past its <b>limit of proportionality</b>.</p><p>The spring constant is the force ÷ extension on the straight part: about 1 N ÷ 0.04 m = 25 N/m.</p>`,
  calc: { q: "Use your reading for 4 N to work out the spring constant k, in N/m. (Remember to change the extension to metres.)", unit: "N/m", tol: .05, dp: 1,
    answer(A) { return 4 / (A.mean(4) / 100); }, working(A, ans) { return `<p>F = k e, so k = F ÷ e = 4 ÷ ${(A.mean(4) / 100).toFixed(3)} = <b>${ans.toFixed(1)} N/m</b>.</p>`; } },
  qs: [
    { q: "State Hooke's law.", m: 1, a: ["The extension of an elastic object is directly proportional to the force applied, up to the limit of proportionality"] },
    { q: "A spring has a spring constant of 40 N/m. Calculate the energy stored in it when it is stretched by 5.0 cm.", m: 3, a: ["e = 0.050 m (1)", "E = ½ k e² = 0.5 × 40 × 0.050² (1)", "= 0.050 J (1)"] },
    { q: "Explain why a pointer is attached to the bottom of the spring.", m: 2, a: ["To mark the exact position of the bottom of the spring against the ruler (1)", "So readings are more accurate / to reduce parallax error (1)"] },
    { q: "How can you tell from the graph that the limit of proportionality has been passed?", m: 1, a: ["The line stops being straight / starts to curve"] }
  ],
  tips: ["Extension is the increase in length, not the total length: subtract the original length.", "Convert cm to m before using F = k e.", "Read the ruler at eye level, level with the pointer."],
  cam: { pos: [26, 36, 66], at: [0, 26, 0] },
  scene(S) {
    const st = K.stand(60); S.add(st);
    const cl = st.clamp(54, 7);
    const top = new THREE.Vector3(0, 54, 1);
    const sp = K.spring(10, { r: 1.1, turns: 22 }); sp.position.copy(top); S.add(sp);
    const ruler = K.ruler(50, { w: 3 }); ruler.rotation.z = Math.PI / 2; ruler.rotation.y = Math.PI / 2; ruler.position.set(4.5, 29, 1); S.add(ruler);
    const masses = new THREE.Group(); S.add(masses);
    const pointer = K.mesh(new THREE.BoxGeometry(4, .15, .3), K.mat(0xd23c33), 2, 0, 1); S.add(pointer);
    const tl = S.add(K.label("", { size: 3 })); tl.position.set(14, 30, 1);
    let cur = 0;
    const draw = (e, F) => { sp.setLength(10 + e); const yb = 54 - 10 - e; pointer.position.y = yb; masses.position.set(0, yb, 1);
      if (masses.userData.F !== F) { masses.clear(); masses.add(K.slottedMasses(Math.max(0, F - 1))); masses.userData.F = F; masses.visible = F > 0; } tl.position.y = yb; tl.set(`${(10 + e).toFixed(1)} cm`); };
    return {
      set(F) { },
      async run(F, e, trial, fast) { const from = cur; await S.tween(fast ? 200 : 900, t => draw(K.lerp(from, e, K.ease(t)), F)); cur = e; },
      reset() { cur = 0; draw(0, 0); }
    };
  }
};

/* ---------- 7. Acceleration ---------- */
const MASS = 1.0;
const accel = {
  id: "p-accel", sci: "physics", num: 7, title: "Acceleration", kind: "measure",
  short: "How does the force on a trolley affect its acceleration?",
  aim: "Investigate the effect of varying the force on the acceleration of an object of constant mass.",
  vars: { iv: "Resultant force (weight on the hanger)", dv: "Acceleration of the trolley", cv: ["Total mass of the system (move masses from the trolley to the hanger, so none are added or taken away)", "The same runway, tilted slightly to cancel out friction", "Distance between the light gates"] },
  kit: ["Trolley", "Runway", "Pulley clamped to the bench", "String", "Hanger and 0.1 N slotted masses", "Two light gates and a data logger (or ticker timer)"],
  method: ["Tilt the runway slightly so the trolley just keeps moving at a steady speed after a push: this cancels out friction.",
    "Attach the trolley to the hanger with a string over the pulley. Put all the slotted masses on the trolley.",
    "Move one mass from the trolley to the hanger. Release the trolley; the light gates measure its speed at two points and the time between them, giving its acceleration.",
    "Repeat three times for each force, moving one more mass to the hanger each time.", "Plot acceleration (y) against force (x)."],
  hazards: [["Trolley running off the bench", "Injury, damage", "Put a stop or cushion at the end of the runway"], ["Falling masses", "Injury to feet", "Put a box of padding under the hanger"]],
  iv: { label: "Force", unit: "N", values: [.2, .4, .6, .8, 1.0], dp: 1 },
  dv: { label: "Acceleration", unit: "m/s²", dp: 2, minTol: .06 },
  repeats: 3,
  runLabel: "Release the trolley",
  model(F, n) { return F / MASS * .96 + n(.02); },
  conclusion: `<p>The acceleration is <b>directly proportional</b> to the resultant force (a straight line through the origin), as Newton's second law F = m a says. Doubling the force doubles the acceleration.</p><p>The gradient is 1 ÷ mass, so a gradient of about 1 means the total mass is about 1 kg.</p>`,
  calc: { q: "Use the gradient of your graph to work out the total mass being accelerated, in kg.", unit: "kg", tol: .06, dp: 2,
    answer(A) { return 1 / fitLine(A.values.map(v => [v, A.mean(v)])).m; }, working(A, ans) { return `<p>F = m a, so a = F ÷ m: the gradient of a against F is 1 ÷ m = ${(1 / ans).toFixed(3)}.</p><p>m = 1 ÷ ${(1 / ans).toFixed(3)} = <b>${ans.toFixed(2)} kg</b>.</p>`; } },
  qs: [
    { q: "Explain why masses are moved from the trolley to the hanger rather than added to the hanger.", m: 2, a: ["To keep the total mass of the system constant (1)", "So only the force changes / mass is a control variable (1)"] },
    { q: "Why is the runway tilted slightly?", m: 1, a: ["To compensate for friction, so the resultant force is just the weight on the hanger"] },
    { q: "Give one advantage of using light gates rather than a stopwatch.", m: 1, a: ["Removes human reaction time / more accurate / more precise readings"] },
    { q: "A force of 0.60 N gives a trolley an acceleration of 0.75 m/s². Calculate the mass.", m: 2, a: ["m = F ÷ a = 0.60 ÷ 0.75 (1)", "= 0.80 kg (1)"] }
  ],
  tips: ["The weight of the hanger is the resultant force only if friction has been compensated for.", "Keep the total mass constant when you change the force (and vice versa).", "Link your conclusion to F = m a."],
  cam: { pos: [6, 70, 120], at: [8, 2, 0] },
  scene(S) {
    const tilt = .03, len = 120;
    const runway = K.mesh(new THREE.BoxGeometry(len, 1.2, 14), K.mat(0x8a6a48, { roughness: .8 }), 0, 3, 0); runway.rotation.z = -tilt; S.add(runway);
    S.add(K.mesh(new THREE.BoxGeometry(3, 2.4, 14), K.mat(0x555555), -58, 1.2, 0));
    const tr = K.trolley(); S.add(tr);
    const pul = K.mesh(new THREE.CylinderGeometry(2, 2, 1, 24), K.metalMat(), 72, 6, 0); pul.rotation.x = Math.PI / 2; S.add(pul);
    S.add(K.mesh(new THREE.BoxGeometry(4, 6, 2), K.mat(0x333333), 72, 3, 0));
    [-10, 30].forEach(x => { const g = K.lightGate(); g.position.set(x, 3.5 + Math.tan(-tilt) * x, 0); g.rotation.z = -tilt; S.add(g); });
    const hanger = new THREE.Group(); S.add(hanger);
    const s1 = K.ray(S, [0, 0, 0], [1, 0, 0], 0xf2f2f2), s2 = K.ray(S, [0, 0, 0], [0, 1, 0], 0xf2f2f2); [s1, s2].forEach(s => { s.material = K.mat(0xf2f2f2); s.scale.x = s.scale.z = .3; S.add(s); });
    const timer = K.at(K.meter({ unit: "m/s²", tag: "Data logger", color: 0x2c2f33 }), 40, 0, -24); S.add(timer);
    let pos = -45;
    const place = (x, drop, F) => { tr.position.set(x, 3.6 + Math.tan(-tilt) * x, 0); tr.rotation.z = -tilt;
      const hx = 74, hy = 6 - 10 - drop; hanger.position.set(hx, hy, 0);
      s1.set([x + 8, 9.2 + Math.tan(-tilt) * x, 0], [72, 8, 0]); s2.set([74, 6, 0], [74, hy + .4, 0]);
      if (hanger.userData.F !== F) { hanger.clear(); hanger.add(K.slottedMasses(Math.round(F / .2))); hanger.userData.F = F; } };
    return {
      set(F) { pos = -45; place(pos, 0, F); timer.set("0.00"); },
      async run(F, a, trial, fast) {
        place(-45, 0, F); await S.wait(fast ? 50 : 300);
        const dist = 95, scale = 1.4, T = Math.sqrt(2 * dist / 100 / Math.max(.05, a)) / scale;
        await S.tween(T * 1000, t => { const d = .5 * a * (t * T * scale) ** 2 * 100; place(-45 + Math.min(dist, d), Math.min(dist, d) * .6, F); });
        timer.set(a.toFixed(2));
        await S.wait(fast ? 100 : 500); place(-45, 0, F);
      },
      reset() { place(-45, 0, .2); }
    };
  }
};

/* ---------- 8. Waves in a ripple tank ---------- */
const V_WAVE = 18; // cm/s
const waves = {
  id: "p-waves", sci: "physics", num: 8, title: "Waves", kind: "measure",
  short: "Measure the wavelength of water waves in a ripple tank and work out their speed.",
  aim: "Measure the frequency, wavelength and speed of waves in a ripple tank, and see how wavelength changes with frequency.",
  vars: { iv: "Frequency of the motor (signal generator)", dv: "Wavelength", cv: ["Depth of water in the tank", "Same ripple tank"] },
  kit: ["Ripple tank with water", "Motor and dipper bar (signal generator)", "Lamp above the tank, white card below", "Metre ruler", "Stroboscope (or a phone camera)"],
  method: ["Set up the ripple tank with water about 5 mm deep, the lamp above and white paper below to show the waves.",
    "Set the signal generator to a frequency so you can see clear waves.", "Use a stroboscope (or a photo) to 'freeze' the waves. Measure across 10 waves with a ruler and divide by 10 to get one wavelength.",
    "Work out the wave speed with v = f λ.", "Repeat for different frequencies, taking three readings each time.",
    "(The other part of this practical uses a vibrating string: measure the length of half a wavelength between the nodes, with a vibration generator and a signal generator.)"],
  hazards: [["Water near the lamp and mains electrics", "Electric shock", "Keep water away from the plugs; mop spills"], ["Stroboscope flashing", "Can trigger epilepsy", "Check no one in the room is affected; use a camera instead"]],
  iv: { label: "Frequency", unit: "Hz", values: [6, 8, 10, 12, 15] },
  dv: { label: "Wavelength", unit: "cm", dp: 2, minTol: .12 },
  repeats: 3,
  runLabel: "Freeze the waves and measure 10",
  model(f, n) { return V_WAVE / f + n(.04); },
  extra: null, fit: "curve",
  conclusion: `<p>As the frequency increases, the wavelength <b>decreases</b>. Frequency × wavelength stays about the same, because the wave speed only depends on the water's depth: v = f λ ≈ ${(V_WAVE / 100).toFixed(2)} m/s.</p><p>Measuring across 10 waves and dividing by 10 makes the wavelength more accurate, because each wave is small and hard to measure on its own.</p>`,
  calc: { q: "Use your mean wavelength at 10 Hz to work out the speed of the waves in m/s.", unit: "m/s", tol: .05, dp: 3,
    answer(A) { return 10 * A.mean(10) / 100; }, working(A, ans) { return `<p>λ = ${A.mean(10).toFixed(2)} cm = ${(A.mean(10) / 100).toFixed(4)} m.</p><p>v = f λ = 10 × ${(A.mean(10) / 100).toFixed(4)} = <b>${ans.toFixed(3)} m/s</b>.</p>`; } },
  qs: [
    { q: "Explain why the student measures the length of 10 waves rather than one.", m: 2, a: ["One wavelength is very small, so hard to measure accurately (1)", "Measuring 10 and dividing by 10 reduces the (percentage) uncertainty / more accurate (1)"] },
    { q: "The waves have a frequency of 12 Hz and a wavelength of 1.5 cm. Calculate their speed in m/s.", m: 3, a: ["λ = 0.015 m (1)", "v = f λ = 12 × 0.015 (1)", "= 0.18 m/s (1)"] },
    { q: "Describe how to measure the frequency of the waves without a signal generator.", m: 2, a: ["Count the number of waves passing a point in a measured time, e.g. 10 s (1)", "Frequency = number of waves ÷ time (1)"] },
    { q: "Why is a lamp placed above the ripple tank?", m: 1, a: ["To project the waves onto the paper / screen so they can be seen and measured"] }
  ],
  tips: ["Wavelength is from one point on a wave to the same point on the next wave (crest to crest).", "Change cm to m before using v = f λ.", "Wave speed depends on the medium (here, the water depth), not on the frequency."],
  cam: { pos: [0, 70, 58], at: [0, 4, 0] },
  scene(S) {
    const W = 64, D = 40;
    const frame = K.mesh(new THREE.BoxGeometry(W + 4, 4, D + 4), K.mat(0x30343a, { metalness: .3 }), 0, 6, 0); S.add(frame);
    [-1, 1].forEach(sx => [-1, 1].forEach(sz => S.add(K.mesh(new THREE.CylinderGeometry(.6, .6, 6, 8), K.metalMat(), sx * (W / 2), 2, sz * (D / 2)))));
    const geo = new THREE.PlaneGeometry(W, D, 420, 2); geo.rotateX(-Math.PI / 2);
    const water = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0x5aa6d6, roughness: .08, metalness: .1, transparent: true, opacity: .85, clearcoat: 1 }));
    water.position.y = 8.2; S.add(water);
    const dip = K.mesh(new THREE.BoxGeometry(1.2, 1.2, D - 4), K.mat(0x222222), -W / 2 + 3, 9, 0); S.add(dip);
    const motor = K.mesh(new THREE.BoxGeometry(4, 3, 5), K.mat(0x444444), -W / 2 + 3, 11.5, 0); S.add(motor);
    const ruler = K.at(K.ruler(30, { w: 3 }), -10, 8.6, D / 2 - 2); S.add(ruler);
    const lampHead = K.mesh(new THREE.SphereGeometry(2.5, 16, 12), new THREE.MeshBasicMaterial({ color: 0xfff1cf }), 0, 48, 0); S.add(lampHead);
    const tl = S.add(K.label("", { size: 3.4 })); tl.position.set(0, 24, D / 2); tl.visible = false;
    let f = 6, frozen = false, phase = 0, lam = V_WAVE / 6, shown = V_WAVE / 6;
    const pos = geo.attributes.position;
    S.frame((dt) => {
      if (!frozen) phase += dt * 2 * Math.PI * 0.6;
      shown += (lam - shown) * Math.min(1, dt * 6);
      const k = 2 * Math.PI / shown;
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + W / 2; pos.setY(i, Math.sin(k * x - phase) * .35 * Math.exp(-x / 120)); }
      pos.needsUpdate = true; geo.computeVertexNormals();
      dip.position.y = 9 + Math.sin(phase) * .3;
    });
    return {
      set(v) { f = v; lam = V_WAVE / v; frozen = false; tl.visible = false; },
      async run(v, lmb, trial, fast) {
        f = v; lam = lmb; frozen = true; tl.visible = true; tl.set(`10 waves = ${(lmb * 10).toFixed(1)} cm`);
        await S.wait(fast ? 150 : 1500); frozen = false; tl.visible = false;
      },
      reset() { this.set(6); }
    };
  }
};

/* ---------- 9. Reflection and refraction ---------- */
const N_GLASS = 1.5;
const light = {
  id: "p-light", sci: "physics", num: 9, triple: true, title: "Reflection and refraction", kind: "measure",
  short: "Shine a ray into a glass block and measure the angles of reflection and refraction.",
  aim: "Investigate the reflection of light by a surface and the refraction of light by a glass block.",
  vars: { iv: "Angle of incidence", dv: "Angle of refraction (and angle of reflection)", cv: ["The same glass block", "Narrow ray from the same ray box", "Angles measured from the normal"] },
  kit: ["Ray box with a single slit", "Rectangular glass block", "A4 paper", "Protractor", "Ruler and sharp pencil"],
  method: ["Draw round the glass block on paper. Draw a normal (a line at 90° to the surface) where the ray will go in.",
    "Shine a narrow ray from the ray box at the normal, at an angle of incidence of 10°.", "Mark the reflected ray and the ray coming out of the other side with small crosses. Remove the block and join the points to draw the rays.",
    "Measure the angle of reflection and the angle of refraction from the normal with a protractor.", "Repeat for angles of incidence from 10° to 70°."],
  hazards: [["Ray box gets hot", "Burns", "Don't touch the bulb housing; switch off when not in use"], ["Working in a dim room", "Tripping", "Keep bags and stools out of the way"]],
  iv: { label: "Angle of incidence", unit: "°", values: [10, 20, 30, 40, 50, 60, 70] },
  dv: { label: "Angle of refraction", short: "Refraction", unit: "°", dp: 0 },
  repeats: 1, anomaly: false,
  cols: [["Reflection", "°", 0]],
  extraCols: (i, r, n) => [Math.round(i + n(.6))],
  runLabel: "Shine the ray and measure",
  model(i, n) { return Math.asin(Math.sin(i * Math.PI / 180) / N_GLASS) * 180 / Math.PI + n(.6); },
  fit: "curve",
  conclusion: `<p>The angle of reflection always equals the angle of incidence (law of reflection).</p><p>The angle of refraction is always <b>smaller</b> than the angle of incidence: light slows down when it goes from air into glass, so it bends <b>towards the normal</b>. The bigger the angle of incidence, the bigger the angle of refraction, but it isn't proportional.</p>`,
  qs: [
    { q: "Explain why light changes direction when it enters a glass block at an angle.", m: 2, a: ["Light slows down in glass / glass is more optically dense (1)", "One side of the wavefront slows first, so the ray bends towards the normal (1)"] },
    { q: "What is the normal?", m: 1, a: ["A line at 90° to the surface where the ray meets it"] },
    { q: "Why should a narrow ray be used, and why mark the rays with crosses far apart?", m: 2, a: ["A narrow ray makes the centre of the ray easier to mark / more accurate angles (1)", "Points far apart make the drawn line (and so the angle) more accurate (1)"] },
    { q: "What happens to a ray that hits the block along the normal?", m: 1, a: ["It passes straight through without changing direction (but it still slows down)"] }
  ],
  tips: ["Measure every angle from the normal, never from the surface.", "Use a sharp pencil and a narrow ray.", "Refraction is caused by the change in speed."],
  cam: { pos: [0, 80, 40], at: [0, 0, 0] },
  scene(S) {
    const paper = K.mesh(new THREE.PlaneGeometry(42, 30), K.mat(0xfafaf7, { roughness: 1 }), 0, .05, 0); paper.rotation.x = -Math.PI / 2; S.add(paper);
    const blk = K.block(16, 3, 10, 0xffffff, { glass: true }); blk.position.set(0, .1, 4); S.add(blk);
    const normal = new THREE.Group(); for (let i = 0; i < 12; i++) normal.add(K.mesh(new THREE.BoxGeometry(.12, .05, .9), K.mat(0x333333), 0, .12, -14 + i * 2)); S.add(normal);
    const box = new THREE.Group(); box.add(K.mesh(new THREE.BoxGeometry(5, 4, 8), K.mat(0x2b2d31), 0, 2, 0)); S.add(box);
    const inc = K.ray(S, [0, 1, 0], [1, 1, 0]), refl = K.ray(S, [0, 1, 0], [1, 1, 0], 0xff7a6e), refr = K.ray(S, [0, 1, 0], [1, 1, 0]), out = K.ray(S, [0, 1, 0], [1, 1, 0]);
    [inc, refl, refr, out].forEach(r => { r.scale.x = r.scale.z = .9; S.add(r); });
    const la = S.add(K.label("", { size: 2.6 })), lb = S.add(K.label("", { size: 2.6 }));
    const draw = (i, rDeg, show) => {
      const a = i * Math.PI / 180, b = rDeg * Math.PI / 180, y = 1.2, z0 = -1; // the block's top face is at z = -1
      const start = [-Math.sin(a) * 18, y, z0 - Math.cos(a) * 18];
      inc.set(start, [0, y, z0]); box.position.set(start[0] - Math.sin(a) * 3, 0, start[2] - Math.cos(a) * 3); box.rotation.y = a;
      refl.visible = refr.visible = out.visible = show;
      refl.set([0, y, z0], [Math.sin(a) * 14, y, z0 - Math.cos(a) * 14]); refl.material.opacity = .45;
      const xb = Math.tan(b) * 10; refr.set([0, y, z0], [xb, y, z0 + 10]); out.set([xb, y, z0 + 10], [xb + Math.sin(a) * 12, y, z0 + 10 + Math.cos(a) * 12]);
      la.position.set(-6, 4, -8); la.set(`i = ${i}°`); lb.position.set(xb + 4, 4, 8); lb.set(show ? `r = ${rDeg}°` : ""); lb.visible = show;
    };
    return {
      set(i) { draw(i, Math.round(Math.asin(Math.sin(i * Math.PI / 180) / N_GLASS) * 180 / Math.PI), false); },
      async run(i, r, t, fast) { draw(i, r, false); await S.wait(fast ? 60 : 300); draw(i, r, true); await S.wait(fast ? 150 : 1200); },
      reset() { this.set(10); }
    };
  }
};

/* ---------- 10. Infrared radiation ---------- */
const SURF = { "Matt black": [92, 0x151515, .95], "Matt white": [78, 0xf2f0ea, .95], "Shiny black": [74, 0x0c0c0c, .12], "Shiny silver": [18, 0xe8eaee, .08] };
const ir = {
  id: "p-ir", sci: "physics", num: 10, title: "Infrared radiation", kind: "measure",
  short: "Which surface emits the most infrared? Use a Leslie cube and an IR detector.",
  aim: "Investigate how the amount of infrared radiation emitted by a surface depends on the nature of that surface.",
  vars: { iv: "Type of surface (colour and texture)", dv: "Reading on the infrared detector", cv: ["Distance from the detector to the surface", "Temperature of the water in the cube", "Same detector pointing straight at the surface"] },
  kit: ["Leslie cube (four different faces)", "Kettle of hot water", "Infrared detector", "Ruler", "Heatproof mat"],
  method: ["Put the Leslie cube on a heatproof mat and fill it with hot water from the kettle. Put the lid on.",
    "Place the infrared detector 10 cm from one face, pointing straight at it.", "Record the reading. Turn the cube and repeat for each face, at the same distance.",
    "Repeat the readings three times and work out a mean for each face.", "(Absorption can be tested too: stick pins with wax to the back of a black and a shiny plate an equal distance from a heater, and time how long until each pin falls.)"],
  hazards: [["Hot water and hot cube", "Burns and scalds", "Handle the cube by its base, using a cloth; don't move it while full"]],
  iv: { label: "Surface", values: Object.keys(SURF) },
  dv: { label: "Infrared detector reading", short: "IR reading", unit: "W/m²", dp: 0, minTol: 6 },
  repeats: 3,
  runLabel: "Point the detector and read",
  model(s, n) { return SURF[s][0] * 4.6 + n(5); },
  conclusion: `<p><b>Matt black</b> emits the most infrared radiation and <b>shiny silver</b> the least, even though every face is at the same temperature. Matt (dull) surfaces emit more than shiny ones, and dark surfaces emit more than light ones.</p><p>Good emitters are also good absorbers. Shiny surfaces are good reflectors of infrared.</p>`,
  qs: [
    { q: "Why must the detector be the same distance from each face?", m: 1, a: ["The reading depends on distance, so it's a control variable / to make it a fair test"] },
    { q: "Explain why all four faces are at the same temperature.", m: 1, a: ["They are all heated by the same water inside the cube"] },
    { q: "Explain why a firefighter's suit is shiny silver.", m: 2, a: ["Shiny surfaces are poor absorbers / good reflectors of infrared (1)", "So less infrared is absorbed from the fire, keeping them cooler (1)"] },
    { q: "Why use an infrared detector rather than putting your hand near each face?", m: 1, a: ["It gives a measurement / numbers that can be compared (not an opinion); and it's safer"] }
  ],
  tips: ["Black and matt = good emitter and good absorber; shiny and light = poor emitter, good reflector.", "All objects emit infrared; hotter objects emit more.", "Make sure you name the control variables: distance, temperature, same detector."],
  cam: { pos: [-10, 40, 60], at: [0, 8, 0] },
  scene(S) {
    const mats = Object.values(SURF).map(([, c, r]) => K.mat(c, { roughness: r, metalness: r < .2 && c > 0x888888 ? .9 : .1 }));
    const cube = K.mesh(new THREE.BoxGeometry(12, 12, 12), [mats[0], mats[2], K.mat(0x555555), K.mat(0x555555), mats[1], mats[3]], 0, 7, 0); cube.castShadow = true; K.tag(cube, "Leslie cube", "A hollow cube of hot water with four different surfaces: matt black, shiny black, matt white and shiny silver."); S.add(cube);
    S.add(K.mesh(new THREE.BoxGeometry(16, 1, 16), K.mat(0x5a5a5a, { roughness: 1 }), 0, .5, 0));
    const steam = K.bubbles(S, { origin: new THREE.Vector3(0, 13, 0), spread: 3, speed: 4, top: 24, size: .4, max: 25 }); steam.setRate(4); S.add(steam);
    const det = K.at(K.meter({ w: 6, h: 6, d: 8, color: 0x2c2f33, unit: "W/m²", tag: "IR detector" }), 26, 0, 0); det.rotation.y = -Math.PI / 2; S.add(det);
    const cone = K.mesh(new THREE.ConeGeometry(3, 10, 20, 1, true), K.glowMat(0xff5a2a, .12), 17, 7, 0); cone.rotation.z = Math.PI / 2; S.add(cone);
    const face = { "Matt black": 0, "Shiny black": Math.PI, "Matt white": Math.PI / 2, "Shiny silver": -Math.PI / 2 };
    let rot = 0;
    return {
      async set(s) { const from = rot, to = face[s]; rot = to; det.set("0"); cone.material.opacity = .05; await S.tween(500, t => cube.rotation.y = K.lerp(from, to, K.ease(t))); },
      async run(s, val, trial, fast) { if (rot !== face[s]) await this.set(s); cone.material.opacity = .05 + SURF[s][0] / 92 * .25; await S.wait(fast ? 80 : 500); det.set(String(Math.round(val))); await S.wait(fast ? 100 : 800); },
      reset() { this.set("Matt black"); }
    };
  }
};

export default [shc, insulation, resistance, iv, density, spring, accel, waves, light, ir];
