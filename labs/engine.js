/* The Orchard · Practicals lab: the stage.
   Draws the 3D bench (Three.js), lets you look around, and runs each practical in one
   of four ways (the practical's `kind`):
     measure  change one thing (the independent variable), take repeat readings, table, mean, graph
     series   each run gives a set of readings over time (or voltage...), drawn as lines
     test     choose a sample and a test, watch what happens, write down the observation
     steps    put the method in the right order, one step at a time
   The practicals themselves are in rp-biology.js, rp-chemistry.js and rp-physics.js. */
import * as K from "./kit.js";
import BIO from "./rp-biology.js";
import CHEM from "./rp-chemistry.js";
import PHYS from "./rp-physics.js";
const { THREE } = K;

const ALL = [...BIO, ...CHEM, ...PHYS];
const SCI = { biology: "Biology", chemistry: "Chemistry", physics: "Physics" };
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (x, dp) => x == null || Number.isNaN(x) ? "" : (typeof x === "number" ? x.toFixed(dp ?? 1) : String(x));
const sleep = ms => new Promise(r => setTimeout(r, ms));
window.LAB = { ALL };

/* ---------- look: follow The Orchard's colours when it is open inside the site ---------- */
(function theme() {
  const r = document.documentElement.style;
  try {
    if (parent !== window && parent.document) {
      const cs = parent.getComputedStyle(parent.document.body);
      [["--bg", "--bg"], ["--ink", "--ink"], ["--ink-soft", "--ink-soft"], ["--ink-faint", "--ink-faint"], ["--acc", "--acc"], ["--acc-ink", "--acc-ink"]].forEach(([a, b]) => {
        const v = cs.getPropertyValue(a).trim(); if (v) r.setProperty(b, v);
      });
      const pf = getComputedStyle(parent.document.documentElement).colorScheme; if (pf) r.colorScheme = pf;
      parent.document.querySelectorAll('link[rel="stylesheet"][href*="fonts.css"]').forEach(l => { const c = document.createElement("link"); c.rel = "stylesheet"; c.href = l.href; document.head.appendChild(c); });
    }
  } catch (e) {}
})();

/* ---------- done list (saved by the site when inside it, else on this device) ---------- */
const DONE_KEY = "orchard-lab-done";
let done = {};
try { done = JSON.parse(localStorage.getItem(DONE_KEY) || "{}"); } catch (e) {}
addEventListener("message", e => { if (e.origin === location.origin && e.data && e.data.orchardLab === "state") { done = Object.assign({}, e.data.done || {}); if (!cur) drawList(); } });
function markDone(id) {
  if (done[id]) return;
  done[id] = Date.now();
  try { localStorage.setItem(DONE_KEY, JSON.stringify(done)); } catch (e) {}
  try { if (parent !== window) parent.postMessage({ orchardLab: "done", id }, location.origin); } catch (e) {}
}

/* ================= 3D ================= */
const canvas = $("#c");
/* No WebGL (very old device, or switched off)? The practicals still work: tables, graphs and
   questions run as normal, just without the 3D bench. */
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
} catch (e) { renderer = null; document.getElementById("hint").textContent = "This device can't show the 3D bench, but everything else works."; }
const camera = new THREE.PerspectiveCamera(40, 1, 1, 3000);
let scene = null, frames = [], speed = 1, view = { r: 110, th: .5, ph: 1.1, at: new THREE.Vector3() }, home = null;

const envTex = !renderer ? null : (() => {
  const s = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  s.add(new THREE.Mesh(new THREE.BoxGeometry(100, 100, 100), new THREE.MeshBasicMaterial({ color: 0x2a2622, side: THREE.BackSide })));
  [[0, 45, 0, 60, 4, 30, 3], [-48, 10, 0, 4, 30, 60, 1.2], [48, 15, -10, 4, 25, 40, .9], [0, 10, 48, 50, 20, 4, .7]].forEach(([x, y, z, w, h, d, k]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .97, .9).multiplyScalar(k) })); m.position.set(x, y, z); s.add(m);
  });
  const t = pm.fromScene(s, .04).texture; pm.dispose(); return t;
})();

function newScene(def) {
  frames = [];
  if (scene) scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
  scene = new THREE.Scene();
  const bg = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#0b0a09");
  const dark = bg.getHSL({}).l < .4;
  scene.background = dark ? new THREE.Color(0x0d0c0b) : bg.clone().multiplyScalar(.9);
  const far = Math.hypot(...(def.cam ? def.cam.pos : [0, 60, 100]));
  scene.fog = new THREE.Fog(scene.background, Math.max(260, far * 1.6), Math.max(900, far * 5));
  scene.environment = envTex;
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x3a342c, 1.1));
  const key = new THREE.DirectionalLight(0xfff3e2, 2.4); key.position.set(60, 120, 70); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, near: 10, far: 400 }); key.shadow.bias = -.0004; key.shadow.normalBias = .4;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xcfe0ff, .5); fill.position.set(-80, 50, -40); scene.add(fill);
  const cam = def.cam || { pos: [0, 60, 100], at: [0, 10, 0] };
  const at = new THREE.Vector3(...cam.at), off = new THREE.Vector3(...cam.pos).sub(at);
  const sp = new THREE.Spherical().setFromVector3(off);
  // A narrow stage (the panel takes space, or a phone) needs the camera further back to fit the bench in
  const fit = K.clamp(1.55 / Math.max(.3, camera.aspect), 1, 1.9);
  view = { r: sp.radius * fit, th: sp.theta, ph: sp.phi, at };
  home = { ...view, at: at.clone() };
  place();
}
function place() {
  view.ph = K.clamp(view.ph, .15, 1.52); view.r = K.clamp(view.r, 15, Math.max(420, home ? home.r * 2.2 : 420));
  camera.position.setFromSpherical(new THREE.Spherical(view.r, view.ph, view.th)).add(view.at);
  camera.lookAt(view.at);
}
function size() {
  const b = canvas.parentElement.getBoundingClientRect();
  if (renderer) renderer.setSize(b.width, b.height, false);
  camera.aspect = b.width / Math.max(1, b.height); camera.updateProjectionMatrix();
}
new ResizeObserver(size).observe(canvas.parentElement);
let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000) * speed; last = now;
  if (scene && !document.hidden && !$("#stage").hidden) {
    const t = now / 1000;
    frames.forEach(f => { try { f(dt, t); } catch (e) { console.error(e); } });
    if (renderer) renderer.render(scene, camera);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* look around: drag to turn, wheel or pinch to zoom, right-drag or two fingers to slide */
(() => {
  const pts = new Map(); let pinch = 0, mid = null;
  canvas.addEventListener("pointerdown", e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button }); $("#hint").classList.add("gone"); });
  canvas.addEventListener("pointermove", e => {
    const p = pts.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (pinch) view.r *= pinch / d;
      if (mid) pan(m.x - mid.x, m.y - mid.y);
      pinch = d; mid = m;
    } else if (p.b === 2 || e.shiftKey) pan(dx, dy);
    else { view.th -= dx * .008; view.ph -= dy * .006; }
    place();
  });
  const up = e => { pts.delete(e.pointerId); pinch = 0; mid = null; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("contextmenu", e => e.preventDefault());
  canvas.addEventListener("wheel", e => { e.preventDefault(); view.r *= Math.exp(e.deltaY * .0012); place(); }, { passive: false });
  canvas.addEventListener("dblclick", () => { if (home) { view = { ...home, at: home.at.clone() }; place(); } });
  function pan(dx, dy) {
    const s = view.r * .0016, right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0), upv = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
    view.at.addScaledVector(right, -dx * s).addScaledVector(upv, dy * s);
  }
})();

/* What a practical's scene gets to work with */
function stageKit() {
  const S = {
    THREE, K,
    add: o => { scene.add(o); return o; },
    frame: f => { frames.push(f); return f; },
    wait: ms => sleep(ms / speed),
    tween(ms, fn) {
      return new Promise(res => {
        let t = 0; const dur = ms / 1000;
        const f = dt => { t = Math.min(1, t + dt / dur); fn(t); if (t >= 1) { frames.splice(frames.indexOf(f), 1); res(); } };
        fn(0); frames.push(f);
      });
    },
    say: (text, kind) => hud(text, kind),
    look(pos, at, ms = 900) {
      const to = new THREE.Spherical().setFromVector3(new THREE.Vector3(...pos).sub(new THREE.Vector3(...at)));
      const from = { ...view, at: view.at.clone() }, A = new THREE.Vector3(...at);
      let dth = to.theta - from.th; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
      return S.tween(ms, t => { const e = K.ease(t); view.r = K.lerp(from.r, to.radius, e); view.th = from.th + dth * e; view.ph = K.lerp(from.ph, to.phi, e); view.at.lerpVectors(from.at, A, e); place(); });
    },
    eyepiece: (draw, caption) => showEyepiece(draw, caption),
    get speed() { return speed; }
  };
  return S;
}

/* ================= UI ================= */
let cur = null, ctl = null, st = null, busy = false;
const rngNormal = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const noise = sd => rngNormal() * sd;

function hud(text, kind) {
  const h = $("#hud");
  if (!text) { h.hidden = true; return; }
  h.hidden = false; h.className = "hud" + (kind ? " " + kind : ""); h.innerHTML = text;
}
function showEyepiece(draw, caption) {
  const box = $("#eyepiece");
  if (!draw) { box.hidden = true; return; }
  box.hidden = false;
  const c = box.querySelector("canvas"), g = c.getContext("2d");
  g.save(); g.clearRect(0, 0, c.width, c.height); g.beginPath(); g.arc(c.width / 2, c.height / 2, c.width / 2 - 2, 0, 7); g.clip();
  draw(g, c.width, c.height); g.restore();
  box.querySelector("figcaption").innerHTML = caption || "";
}
$("#eyepiece").addEventListener("click", e => { if (e.target.closest("[data-close]")) $("#eyepiece").hidden = true; });

/* ---------- the list of practicals ---------- */
function drawList() {
  cur = null; $("#stage").hidden = true; $("#panel").hidden = true; $("#list").hidden = false;
  $("#title").textContent = "Required practicals"; $("#back").hidden = true; $("#tools").hidden = true;
  document.title = "Required practicals";
  const n = ALL.filter(d => done[d.id]).length;
  $("#list").innerHTML = `<div class="intro"><h1>Required practicals</h1>
    <p>All 28 AQA GCSE required practicals for Biology (8461), Chemistry (8462) and Physics (8463), set up on a 3D bench. Plan it, do it, record and graph your results, then try the exam questions.</p>
    <p class="count">${n} of ${ALL.length} done <span class="muted">(rates of reaction is in two parts)</span></p></div>` +
    Object.keys(SCI).map(s => `<section class="sci"><h2>${SCI[s]}</h2><div class="cards">${ALL.filter(d => d.sci === s).map(d => `
      <a class="card${done[d.id] ? " done" : ""}" href="#${d.id}"><span class="num">${d.num}</span><span class="t"><b>${esc(d.title)}</b><small>${esc(d.short || d.aim)}</small></span>
      <span class="tags">${d.triple ? '<i title="Separate (triple) science only">Triple</i>' : ""}${done[d.id] ? '<i class="ok">✓ Done</i>' : ""}</span></a>`).join("")}</div></section>`).join("");
}

/* ---------- open one practical ---------- */
function open(def) {
  cur = def; busy = false; speed = 1; frames = []; $("#ff").setAttribute("aria-pressed", "false");
  $("#list").hidden = true; $("#stage").hidden = false; $("#panel").hidden = false; $("#back").hidden = false; $("#tools").hidden = false;
  $("#title").innerHTML = `<span class="sci-tag">${SCI[def.sci]} ${def.num}</span> ${esc(def.title)}`;
  document.title = def.title + " · Required practicals";
  hud(""); showEyepiece(null);
  size(); newScene(def);
  const S = stageKit();
  if (def.bench !== false) K.bench(S, def.bench);
  ctl = def.scene(S) || {};
  st = freshState(def);
  tab(def.kind === "steps" ? "do" : "plan");
  $("#hint").classList.remove("gone");
}
function freshState(def) {
  if (def.kind === "measure") {
    // Now and then one repeat goes wrong (a mis-timed stopwatch, a misread scale): an anomalous result to spot
    const bad = new Map(), n = def.repeats || 3;
    if (!def.interactive && def.anomaly !== false && n >= 3) { const vs = def.iv.values.slice(1); const v = vs[Math.floor(Math.random() * vs.length)]; if (v !== undefined && Math.random() < .85) bad.set(v, 1 + Math.floor(Math.random() * (n - 1))); }
    return { data: new Map(def.iv.values.map(v => [v, []])), sel: def.iv.values[0], extra: new Map(), badTrial: bad };
  }
  if (def.kind === "series") return { runs: new Map(), sel: def.iv.values[0] };
  if (def.kind === "test") return { obs: {}, sample: def.samples[0].id, test: def.tests[0].id, guess: {} };
  if (def.kind === "steps") return { at: 0, order: [] };
  return {};
}

/* ---------- panel tabs ---------- */
const TABS = [["plan", "Plan"], ["do", "Experiment"], ["exam", "Exam questions"]];
function tab(which) {
  $("#tabs").innerHTML = TABS.map(([k, l]) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${k === which}">${l}</button>`).join("");
  const body = $("#body"); body.scrollTop = 0;
  body.innerHTML = which === "plan" ? planHTML(cur) : which === "exam" ? examHTML(cur) : doHTML(cur);
  if (which === "do") afterDo();
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("[data-tab]"); if (b) tab(b.dataset.tab); });

function planHTML(d) {
  const v = d.vars || {};
  return `<p class="aim"><b>Aim</b> ${esc(d.aim)}</p>
    ${v.iv ? `<div class="vars"><div><b>Independent variable</b><span>${esc(v.iv)}</span><small>what you change</small></div><div><b>Dependent variable</b><span>${esc(v.dv)}</span><small>what you measure</small></div>
      <div class="cv"><b>Control variables</b><small>kept the same, so it is a fair test</small><ul>${(v.cv || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>` : ""}
    ${d.kit ? `<h3>Equipment</h3><p class="kit">${d.kit.map(esc).join(" · ")}</p>` : ""}
    <h3>Method</h3><ol class="method">${d.method.map(m => `<li>${esc(m)}</li>`).join("")}</ol>
    ${d.hazards ? `<h3>Risk assessment</h3><table class="risk"><thead><tr><th>Hazard</th><th>Risk</th><th>How to reduce it</th></tr></thead><tbody>${d.hazards.map(h => `<tr><td>${esc(h[0])}</td><td>${esc(h[1])}</td><td>${esc(h[2])}</td></tr>`).join("")}</tbody></table>` : ""}
    <button type="button" class="go" data-tab="do">Start the experiment →</button>`;
}
function examHTML(d) {
  return `<p class="muted">Try each one, then open the mark scheme. Each point is one mark unless it says otherwise.</p>` +
    d.qs.map((q, i) => `<div class="q"><p><b>${i + 1}.</b> ${q.q} <span class="marks">[${q.m} mark${q.m > 1 ? "s" : ""}]</span></p>
      <textarea rows="${Math.min(6, 1 + q.m)}" placeholder="Your answer"></textarea>
      <details><summary>Mark scheme</summary><ul>${q.a.map(a => `<li>${a}</li>`).join("")}</ul></details></div>`).join("") +
    (d.tips ? `<h3>Where marks are lost</h3><ul class="tips">${d.tips.map(t => `<li>${t}</li>`).join("")}</ul>` : "");
}
$("#body").addEventListener("click", e => { const b = e.target.closest(".go[data-tab]"); if (b) tab(b.dataset.tab); });

/* ---------- the experiment tab ---------- */
function doHTML(d) {
  const help = d.how ? `<p class="how">${d.how}</p>` : "";
  if (d.kind === "measure") return `${help}<div class="ctl"><span class="lbl">${esc(d.iv.label)}${d.iv.unit ? ` (${esc(d.iv.unit)})` : ""}</span><div class="chips" id="ivs"></div>
      <div class="row"><button type="button" class="pri" id="run">${esc(d.runLabel || "Take a reading")}</button><button type="button" id="all"${d.interactive ? " hidden" : ""}>Do all the rest</button><button type="button" id="reset">Start again</button></div></div>
    <div id="table"></div><div id="graph"></div><div id="after"></div>`;
  if (d.kind === "series") return `${help}<div class="ctl"><span class="lbl">${esc(d.iv.label)}${d.iv.unit ? ` (${esc(d.iv.unit)})` : ""}</span><div class="chips" id="ivs"></div>
      <div class="row"><button type="button" class="pri" id="run">${esc(d.runLabel || "Start this run")}</button><button type="button" id="all">Do all the rest</button><button type="button" id="reset">Start again</button></div></div>
    <div id="table"></div><div id="graph"></div><div id="after"></div>`;
  if (d.kind === "test") return `${help}<div class="ctl"><span class="lbl">${esc(d.sampleLabel || "Sample")}</span><div class="chips" id="samples"></div>
      <span class="lbl">${esc(d.testLabel || "Test")}</span><div class="chips" id="tests"></div>
      <div class="row"><button type="button" class="pri" id="run">Do this test</button><button type="button" id="reset">Start again</button></div></div>
    <div id="table"></div><div id="after"></div>`;
  if (d.kind === "steps") return `${help}<ol class="done-steps" id="steps-done"></ol><div class="ctl"><span class="lbl" id="next-lbl">What do you do first?</span><div class="opts" id="opts"></div></div><div id="after"></div>`;
  return "";
}
function afterDo() {
  const d = cur;
  const B = $("#body");
  B.querySelector("#reset")?.addEventListener("click", () => { if (busy) return; st = freshState(d); ctl.reset?.(); hud(""); showEyepiece(null); tab("do"); });
  if (d.kind === "measure" || d.kind === "series") {
    B.querySelector("#ivs").addEventListener("click", e => { const c = e.target.closest("[data-v]"); if (!c || busy) return; st.sel = d.iv.values[+c.dataset.v]; ctl.set?.(st.sel); drawDo(); });
    B.querySelector("#run").addEventListener("click", () => runOne());
    B.querySelector("#all").addEventListener("click", () => runAll());
    ctl.set?.(st.sel);
  }
  if (d.kind === "test") {
    B.querySelector("#samples").addEventListener("click", e => { const c = e.target.closest("[data-s]"); if (!c || busy) return; st.sample = c.dataset.s; ctl.pick?.(st.sample); drawDo(); });
    B.querySelector("#tests").addEventListener("click", e => { const c = e.target.closest("[data-t]"); if (!c || busy) return; st.test = c.dataset.t; drawDo(); });
    B.querySelector("#run").addEventListener("click", () => runTest());
    ctl.pick?.(st.sample);
  }
  if (d.kind === "steps") B.querySelector("#opts").addEventListener("click", e => { const c = e.target.closest("[data-step]"); if (c) pickStep(c.dataset.step); });
  drawDo();
}

/* ----- measure ----- */
function measureDone(v) { return (st.data.get(v) || []).length >= (cur.repeats || 3); }
function nextOpen() { return cur.iv.values.find(v => !measureDone(v)); }
function anomalies(arr) {
  if (cur.anomaly === false || arr.length < 3) return new Set();
  const s = arr.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]), med = s[Math.floor(s.length / 2)][0];
  const tol = Math.max(Math.abs(med) * (cur.anomTol ?? .15), cur.dv.minTol ?? 0);
  return new Set(arr.map((x, i) => Math.abs(x - med) > tol ? i : -1).filter(i => i >= 0));
}
function meanOf(v) {
  const arr = st.data.get(v) || []; if (!arr.length) return null;
  const bad = anomalies(arr), ok = arr.filter((x, i) => !bad.has(i));
  return ok.reduce((a, b) => a + b, 0) / ok.length;
}
async function runOne(fast) {
  if (busy) return;
  const d = cur;
  if (d.kind === "series") return runSeries(st.sel, fast);
  let v = st.sel;
  if (measureDone(v)) { const n = nextOpen(); if (n === undefined) { hud("Every reading is done. Look at your graph and the conclusion below."); return; } v = st.sel = n; ctl.set?.(v); }
  busy = true; drawDo();
  try {
    const arr = st.data.get(v), trial = arr.length;
    let val, extra;
    if (d.interactive || d.sceneValue) {
      const r = await ctl.run(v, null, trial, !!fast);
      if (r == null) { busy = false; drawDo(); return; }
      if (typeof r === "object") { val = r.value; extra = r.cols; } else val = r;
    } else {
      val = d.model(v, noise, trial);
      if (d.anomaly !== false && trial === (st.badTrial?.get(v) ?? -1)) val *= Math.random() < .5 ? 1.32 : .7;
      if (d.snap) val = d.snap(val);
      val = +val.toFixed(d.dv.dp ?? 1);
      if (d.extraCols) extra = d.extraCols(v, val, noise);
      await ctl.run?.(v, val, trial, !!fast, extra);
    }
    val = +(+val).toFixed(d.dv.dp ?? 1);
    arr.push(val); if (extra) st.extra.set(v + "#" + trial, extra);
    hud(`${esc(d.iv.label)} ${esc(fmt(v, d.iv.dp ?? 0))}${d.iv.unit ? " " + esc(d.iv.unit) : ""}, trial ${trial + 1}: <b>${fmt(val, d.dv.dp)} ${esc(d.dv.unit || "")}</b>`);
  } finally { busy = false; }
  if (measureDone(v) && !fast) { const n = nextOpen(); if (n !== undefined) { st.sel = n; ctl.set?.(n); } }
  drawDo();
}
async function runAll() {
  if (busy) return;
  const d = cur, mine = st, was = speed; speed = Math.max(speed, 6);
  const still = () => cur === d && st === mine;
  if (d.kind === "series") { for (const v of d.iv.values) if (still() && !st.runs.has(v)) { st.sel = v; ctl.set?.(v); await runSeries(v, true); } }
  else { while (still() && nextOpen() !== undefined) { await runOne(true); await sleep(10); } }
  if (!still()) return;
  speed = was; drawDo();
}
/* ----- series ----- */
async function runSeries(v, fast) {
  const d = cur;
  if (st.runs.has(v)) { const n = d.iv.values.find(x => !st.runs.has(x)); if (n === undefined) { hud("All runs done. Compare the lines on the graph."); return; } v = st.sel = n; ctl.set?.(v); }
  busy = true; drawDo();
  const xs = d.series.x.valuesFor ? d.series.x.valuesFor(v) : d.series.x.values, ys = [], pairs = [];
  st.runs.set(v, pairs);
  try {
    await ctl.start?.(v, !!fast);
    for (let i = 0; i < xs.length; i++) {
      const y = +d.model(v, xs[i], noise, ys).toFixed(d.series.y.dp ?? 1);
      await ctl.step?.(v, xs[i], y, i, !!fast);
      ys.push(y); pairs.push([xs[i], y]); drawTable(); drawGraph();
      hud(`${esc(d.series.x.label)} ${fmt(xs[i], d.series.x.dp ?? 0)} ${esc(d.series.x.unit || "")}: <b>${fmt(y, d.series.y.dp)} ${esc(d.series.y.unit || "")}</b>`);
    }
    await ctl.end?.(v, !!fast);
  } finally { busy = false; }
  if (!fast) { const n = d.iv.values.find(x => !st.runs.has(x)); if (n !== undefined) { st.sel = n; ctl.set?.(n); } }
  drawDo();
}
/* ----- test ----- */
async function runTest() {
  if (busy) return;
  const d = cur, s = st.sample, t = st.test;
  const r = d.result(s, t);
  busy = true; drawDo();
  try { await ctl.test?.(s, t, r); } finally { busy = false; }
  st.obs[s + "|" + t] = r;
  hud(`<b>${esc(d.samples.find(x => x.id === s).label)} · ${esc(d.tests.find(x => x.id === t).label)}</b><br>${esc(r.obs)}`);
  drawDo();
}
/* ----- steps ----- */
async function pickStep(id) {
  if (busy) return;
  const d = cur, want = d.steps[st.at];
  if (id !== want.id) {
    const s = d.steps.find(x => x.id === id);
    hud(`Not yet. ${esc(s.notYet || want.hint || "Think about what has to happen before that.")}`, "warn");
    return;
  }
  busy = true; drawDo(); hud(esc(want.why || want.label));
  try { await ctl.step?.(want.id); } finally { busy = false; }
  st.at++; st.order.push(want.id);
  drawDo();
}

/* ----- drawing the experiment tab ----- */
function drawDo() {
  const d = cur, B = $("#body");
  if (!B.querySelector("#after")) return;
  B.querySelectorAll("button").forEach(b => { if (!b.closest("#tabs")) b.disabled = busy && b.id !== "reset" ? true : false; });
  if (d.kind === "measure" || d.kind === "series") {
    const isDone = v => d.kind === "series" ? st.runs.has(v) : measureDone(v);
    B.querySelector("#ivs").innerHTML = d.iv.values.map((v, i) => `<button type="button" class="chip${v === st.sel ? " on" : ""}${isDone(v) ? " ok" : ""}" data-v="${i}">${esc(fmt(v, d.iv.dp ?? 0))}</button>`).join("");
    const rb = B.querySelector("#run");
    if (d.kind === "measure") { const n = (st.data.get(st.sel) || []).length; rb.textContent = measureDone(st.sel) ? (nextOpen() === undefined ? "All done" : "Next value") : `${d.runLabel || "Take a reading"}${(d.repeats || 3) > 1 ? ` (trial ${n + 1} of ${d.repeats || 3})` : ""}`; }
    else rb.textContent = st.runs.has(st.sel) ? (d.iv.values.every(v => st.runs.has(v)) ? "All done" : "Next run") : (d.runLabel || "Start this run");
    drawTable(); drawGraph(); drawAfter();
  }
  if (d.kind === "test") {
    B.querySelector("#samples").innerHTML = d.samples.map(s => `<button type="button" class="chip${s.id === st.sample ? " on" : ""}" data-s="${s.id}">${esc(s.label)}</button>`).join("");
    B.querySelector("#tests").innerHTML = d.tests.map(t => `<button type="button" class="chip${t.id === st.test ? " on" : ""}${st.obs[st.sample + "|" + t.id] ? " ok" : ""}" data-t="${t.id}">${esc(t.label)}</button>`).join("");
    drawTable(); drawAfter();
  }
  if (d.kind === "steps") {
    B.querySelector("#steps-done").innerHTML = st.order.map(id => `<li>${esc(d.steps.find(s => s.id === id).label)}</li>`).join("");
    const left = d.steps.slice(st.at);
    B.querySelector("#next-lbl").textContent = st.at === 0 ? "What do you do first?" : left.length ? "What comes next?" : "Method complete";
    const shuffled = left.map(s => [s, (s.id.charCodeAt(0) * 7919 + s.id.length * 31 + st.at * 13) % 97]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    B.querySelector("#opts").closest(".ctl").hidden = !left.length;
    B.querySelector("#opts").innerHTML = shuffled.map(s => `<button type="button" data-step="${s.id}"${busy ? " disabled" : ""}>${esc(s.label)}</button>`).join("");
    drawAfter();
  }
}
function drawTable() {
  const d = cur, T = $("#table"); if (!T) return;
  if (d.kind === "measure") {
    const n = d.repeats || 3, cols = d.cols || [];
    const head = `<tr><th>${esc(d.iv.label)}${d.iv.unit ? `<small>${esc(d.iv.unit)}</small>` : ""}</th>${n > 1 ? Array.from({ length: n }, (_, i) => `<th>Trial ${i + 1}<small>${esc(d.dv.unit || "")}</small></th>`).join("") : cols.map(c => `<th>${esc(c[0])}<small>${esc(c[1] || "")}</small></th>`).join("") + `<th>${esc(d.dv.short || d.dv.label)}<small>${esc(d.dv.unit || "")}</small></th>`}${n > 1 ? `<th>Mean<small>${esc(d.dv.unit || "")}</small></th>` : ""}</tr>`;
    const rows = d.iv.values.map(v => {
      const arr = st.data.get(v), bad = anomalies(arr), m = meanOf(v);
      if (n === 1) { const ex = st.extra.get(v + "#0") || []; return `<tr${v === st.sel ? ' class="sel"' : ""}><th>${esc(fmt(v, d.iv.dp ?? 0))}</th>${cols.map((c, i) => `<td>${ex[i] != null ? esc(fmt(ex[i], c[2] ?? 2)) : ""}</td>`).join("")}<td>${arr.length ? fmt(arr[0], d.dv.dp) : ""}</td></tr>`; }
      return `<tr${v === st.sel ? ' class="sel"' : ""}><th>${esc(fmt(v, d.iv.dp ?? 0))}</th>${Array.from({ length: n }, (_, i) => `<td class="${bad.has(i) ? "anom" : ""}">${arr[i] != null ? fmt(arr[i], d.dv.dp) : ""}</td>`).join("")}<td class="mean">${m != null && arr.length >= n ? fmt(m, (d.dv.dp ?? 1) + (d.dv.meanExtra ?? 0)) : ""}</td></tr>`;
    }).join("");
    const anyBad = d.iv.values.some(v => anomalies(st.data.get(v)).size);
    T.innerHTML = `<h3>Results</h3><div class="tw"><table class="res"><thead>${head}</thead><tbody>${rows}</tbody></table></div>${anyBad ? `<p class="note"><span class="anom-key"></span> Anomalous result: it doesn't fit the pattern of the other repeats, so it's left out of the mean.</p>` : ""}`;
  }
  if (d.kind === "series") {
    const runs = d.iv.values.filter(v => st.runs.has(v));
    const xs = [...new Set([...(d.series.x.valuesFor ? [] : d.series.x.values), ...runs.flatMap(v => st.runs.get(v).map(p => p[0]))])].sort((a, b) => a - b);
    const cell = (v, x) => { const p = st.runs.get(v).find(p => p[0] === x); return p ? fmt(p[1], d.series.y.dp) : ""; };
    T.innerHTML = `<h3>Results</h3><div class="tw"><table class="res"><thead><tr><th>${esc(d.series.x.label)}<small>${esc(d.series.x.unit || "")}</small></th>${runs.map(v => `<th>${esc(fmt(v, d.iv.dp ?? 0))}<small>${esc(d.series.y.unit || "")}</small></th>`).join("")}</tr></thead>
      <tbody>${xs.map(x => `<tr><th>${fmt(x, d.series.x.dp ?? 0)}</th>${runs.map(v => `<td>${cell(v, x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
      ${runs.length ? "" : `<p class="muted">Each run fills a column here.</p>`}`;
  }
  if (d.kind === "test") {
    T.innerHTML = `<h3>Observations</h3><div class="tw"><table class="res obs"><thead><tr><th></th>${d.tests.map(t => `<th>${esc(t.label)}</th>`).join("")}</tr></thead>
      <tbody>${d.samples.map(s => `<tr${s.id === st.sample ? ' class="sel"' : ""}><th>${esc(s.label)}</th>${d.tests.map(t => { const r = st.obs[s.id + "|" + t.id]; return `<td>${r ? `<span${r.colour ? ` style="--sw:${r.colour}" class="sw"` : ""}>${esc(r.short || r.obs)}</span>` : ""}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
}

/* ----- graph (drawn on a canvas, no library) ----- */
function drawGraph() {
  const d = cur, G = $("#graph"); if (!G) return;
  if (d.graph === false) { G.innerHTML = ""; return; }
  let sets = [], cat = false, xl, yl;
  if (d.kind === "measure") {
    const pts = d.iv.values.map(v => [v, measureDone(v) ? meanOf(v) : null]).filter(p => p[1] != null);
    if (pts.length < 2) { G.innerHTML = `<p class="muted">The graph appears once you have means for two values.</p>`; return; }
    cat = d.iv.values.some(v => typeof v !== "number");
    sets = [{ pts, fit: d.fit || "line" }];
    xl = `${d.iv.label}${d.iv.unit ? ` (${d.iv.unit})` : ""}`; yl = `Mean ${d.dv.label.toLowerCase()}${d.dv.unit ? ` (${d.dv.unit})` : ""}`;
    if (d.graphY) { sets = [{ pts: pts.map(([x, y]) => [x, d.graphY.f(y, x)]), fit: d.fit || "line" }]; yl = d.graphY.label; }
  } else {
    const runs = d.iv.values.filter(v => st.runs.has(v) && st.runs.get(v).length > 1);
    if (!runs.length) { G.innerHTML = ""; return; }
    sets = runs.map(v => ({ name: fmt(v, d.iv.dp ?? 0), pts: st.runs.get(v), fit: d.fit || "join" }));
    xl = `${d.series.x.label}${d.series.x.unit ? ` (${d.series.x.unit})` : ""}`; yl = `${d.series.y.label}${d.series.y.unit ? ` (${d.series.y.unit})` : ""}`;
  }
  G.innerHTML = `<h3>Graph</h3><canvas width="720" height="440" aria-label="Graph of the results"></canvas>${sets.length > 1 ? `<div class="legend">${sets.map((s, i) => `<span style="--c:${PAL[i % PAL.length]}">${esc(s.name)}${d.iv.unit ? " " + esc(d.iv.unit) : ""}</span>`).join("")}</div>` : ""}`;
  plot(G.querySelector("canvas"), sets, { cat, xl, yl, cats: d.iv.values, origin: d.origin !== false, yZero: d.yZero !== false });
}
const PAL = ["#e0a458", "#6cc3d5", "#c98bdb", "#8fd18b", "#f07b6e", "#e6e07a"];
function plot(c, sets, o) {
  const g = c.getContext("2d"), W = c.width, H = c.height, L = 78, R = 18, T = 18, Bm = 62;
  const css = getComputedStyle(document.documentElement), ink = css.getPropertyValue("--ink").trim() || "#eee", faint = "rgba(127,127,127,.35)";
  g.clearRect(0, 0, W, H); g.font = "15px Inter, system-ui, sans-serif"; g.fillStyle = ink; g.strokeStyle = ink;
  const all = sets.flatMap(s => s.pts);
  const ys = all.map(p => p[1]);
  let y0 = Math.min(0, ...ys), y1 = Math.max(0, ...ys);
  if (!o.yZero && !o.cat) { const lo = Math.min(...ys), hi = Math.max(...ys); y0 = lo - (hi - lo) * .15; y1 = hi; }
  const span = (y1 - y0) || 1; y1 += span * .08; if (y0 < 0) y0 -= span * .08;
  let xs, x0, x1;
  if (o.cat) { xs = o.cats; } else { const xv = all.map(p => p[0]); x0 = o.origin ? Math.min(0, ...xv) : Math.min(...xv); x1 = Math.max(...xv); if (x1 === x0) x1 = x0 + 1; }
  const px = x => o.cat ? L + (W - L - R) * (xs.indexOf(x) + .5) / xs.length : L + (W - L - R) * (x - x0) / (x1 - x0);
  const py = y => T + (H - T - Bm) * (1 - (y - y0) / (y1 - y0));
  // grid + ticks
  const step = nice((y1 - y0) / 6);
  g.lineWidth = 1; g.textAlign = "right"; g.textBaseline = "middle";
  for (let y = Math.ceil(y0 / step) * step; y <= y1 + 1e-9; y += step) { g.strokeStyle = faint; g.beginPath(); g.moveTo(L, py(y)); g.lineTo(W - R, py(y)); g.stroke(); g.fillText(+y.toFixed(6) + "", L - 8, py(y)); }
  g.textAlign = "center"; g.textBaseline = "top";
  if (o.cat) xs.forEach(x => g.fillText(String(x).slice(0, 16), px(x), H - Bm + 8));
  else { const xstep = nice((x1 - x0) / 7); for (let x = Math.ceil(x0 / xstep) * xstep; x <= x1 + 1e-9; x += xstep) { g.strokeStyle = faint; g.beginPath(); g.moveTo(px(x), T); g.lineTo(px(x), H - Bm); g.stroke(); g.fillText(+x.toFixed(6) + "", px(x), H - Bm + 8); } }
  g.strokeStyle = ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(L, T); g.lineTo(L, H - Bm); g.lineTo(W - R, H - Bm); g.stroke();
  if (y0 < 0) { g.beginPath(); g.moveTo(L, py(0)); g.lineTo(W - R, py(0)); g.stroke(); }
  g.font = "600 15px Inter, system-ui, sans-serif"; g.fillText(o.xl, (L + W - R) / 2, H - 26);
  g.save(); g.translate(18, (T + H - Bm) / 2); g.rotate(-Math.PI / 2); g.textBaseline = "middle"; g.fillText(o.yl, 0, 0); g.restore();
  sets.forEach((s, si) => {
    const colr = PAL[si % PAL.length];
    if (o.cat) { const bw = (W - L - R) / xs.length * .56; s.pts.forEach(([x, y]) => { g.fillStyle = colr; g.fillRect(px(x) - bw / 2, py(Math.max(0, y)), bw, Math.abs(py(y) - py(0))); }); return; }
    g.strokeStyle = colr; g.lineWidth = 2.4;
    const P = s.pts.slice().sort((a, b) => a[0] - b[0]);
    if (s.fit === "line" && P.length > 1) {
      const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n;
      const m = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / (P.reduce((a, p) => a + (p[0] - mx) ** 2, 0) || 1), b = my - m * mx;
      g.setLineDash([]); g.beginPath(); g.moveTo(px(P[0][0]), py(m * P[0][0] + b)); g.lineTo(px(P[n - 1][0]), py(m * P[n - 1][0] + b)); g.stroke();
    } else if (s.fit === "curve" && P.length > 1) {
      g.beginPath(); g.moveTo(px(P[0][0]), py(P[0][1]));
      for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
        for (let k = 1; k <= 12; k++) { const t = k / 12, t2 = t * t, t3 = t2 * t;
          const f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
          g.lineTo(px(f(p0[0], p1[0], p2[0], p3[0])), py(f(p0[1], p1[1], p2[1], p3[1]))); } }
      g.stroke();
    } else if (s.fit === "join") { g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(px(x), py(y)) : g.moveTo(px(x), py(y))); g.stroke(); }
    g.lineWidth = 2; g.strokeStyle = ink;
    P.forEach(([x, y]) => { const X = px(x), Y = py(y); g.beginPath(); g.moveTo(X - 5, Y - 5); g.lineTo(X + 5, Y + 5); g.moveTo(X + 5, Y - 5); g.lineTo(X - 5, Y + 5); g.stroke(); });
  });
}
function nice(x) { const p = Math.pow(10, Math.floor(Math.log10(x || 1))), f = x / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; }

/* ----- conclusion, calculation, identification ----- */
function complete() {
  const d = cur;
  if (d.kind === "measure") return d.iv.values.every(measureDone);
  if (d.kind === "series") return d.iv.values.every(v => st.runs.has(v));
  if (d.kind === "test") return (d.identify && st.checked && d.samples.every(s => st.guess[s.id] === d.identify.answer[s.id])) ||
    d.samples.every(s => d.tests.every(t => st.obs[s.id + "|" + t.id] || (d.optional && d.optional(s.id, t.id))));
  if (d.kind === "steps") return st.at >= d.steps.length;
}
function drawAfter() {
  const d = cur, A = $("#after"); if (!A) return;
  const ok = complete();
  let h = "";
  if (d.summary) { const s = d.summary(api()); if (s) h += `<div class="summary">${s}</div>`; }
  if (d.identify && d.kind === "test") {
    const tried = Object.keys(st.obs).length;
    if (tried) h += `<h3>${esc(d.identify.prompt)}</h3><div class="ident">${d.samples.map(s => `<label><span>${esc(s.label)}</span><select data-g="${s.id}"><option value="">Choose…</option>${d.identify.options.map(o => `<option${st.guess[s.id] === o ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>${st.checked ? (st.guess[s.id] === d.identify.answer[s.id] ? '<b class="right">✓</b>' : `<b class="wrong">✗ ${esc(d.identify.answer[s.id])}</b>`) : ""}</label>`).join("")}</div>
      <button type="button" id="check-id">Check my answers</button>`;
  }
  if (ok) {
    if (d.conclusion) h += `<div class="concl"><h3>Conclusion</h3>${d.conclusion}</div>`;
    if (d.calc) { const c = d.calc, ans = typeof c.answer === "function" ? c.answer(api()) : c.answer;
      h += `<div class="calc"><h3>Your turn: calculate</h3><p>${typeof c.q === "function" ? c.q(api()) : c.q}</p><div class="row"><input type="number" step="any" id="calc-in" inputmode="decimal" placeholder="Answer"><span>${esc(c.unit || "")}</span><button type="button" id="calc-go">Check</button></div><p id="calc-out" class="muted"></p>
        <details><summary>Show working</summary>${typeof c.working === "function" ? c.working(api(), ans) : c.working || ""}</details></div>`; }
    h += `<div class="fin"><b>Practical complete.</b> Now try the <button type="button" class="link go" data-tab="exam">exam questions</button>.</div>`;
    markDone(d.id);
  }
  A.innerHTML = h;
  A.querySelector("#check-id")?.addEventListener("click", () => { A.querySelectorAll("select[data-g]").forEach(s => st.guess[s.dataset.g] = s.value); st.checked = true; drawAfter(); });
  A.querySelectorAll("select[data-g]").forEach(s => s.addEventListener("change", () => { st.guess[s.dataset.g] = s.value; st.checked = false; }));
  A.querySelector("#calc-go")?.addEventListener("click", () => {
    const c = d.calc, ans = typeof c.answer === "function" ? c.answer(api()) : c.answer, x = parseFloat(A.querySelector("#calc-in").value);
    const out = A.querySelector("#calc-out");
    if (Number.isNaN(x)) { out.textContent = "Type a number first."; return; }
    const good = Math.abs(x - ans) <= Math.max(Math.abs(ans) * (c.tol ?? .03), c.abs ?? 0);
    out.className = good ? "right" : "wrong";
    out.textContent = good ? `Correct: ${fmt(ans, c.dp ?? 2)} ${c.unit || ""}` : `Not quite. Have another go, or open the working.`;
  });
}
/* What summary/calc functions can read */
function api() {
  const d = cur;
  return {
    mean: v => meanOf(v), readings: v => (st.data?.get(v) || []).slice(), extra: (v, i = 0) => st.extra?.get(v + "#" + i), run: v => st.runs?.get(v), obs: (s, t) => st.obs?.[s + "|" + t],
    values: d.iv?.values, xs: d.series?.x.values, complete: complete(), fmt
  };
}

/* ---------- top bar ---------- */
$("#back").addEventListener("click", () => { location.hash = ""; });
$("#ff").addEventListener("click", e => { speed = speed > 1 ? 1 : 4; e.currentTarget.setAttribute("aria-pressed", String(speed > 1)); });
$("#recentre").addEventListener("click", () => { if (home) { view = { ...home, at: home.at.clone() }; place(); } });
$("#sheet").addEventListener("click", () => document.body.classList.toggle("sheet-up"));
addEventListener("keydown", e => { if (e.key === "Escape" && cur && !e.defaultPrevented && document.activeElement?.tagName !== "TEXTAREA") { /* let the site close the frame */ } });

function route() {
  const id = location.hash.slice(1), def = ALL.find(d => d.id === id);
  if (def) { try { open(def); } catch (e) { console.error(e); hud("Something went wrong setting up this practical.", "warn"); } }
  else drawList();
}
addEventListener("hashchange", route);
route();
try { if (parent !== window) parent.postMessage({ orchardLab: "ready" }, location.origin); } catch (e) {}
