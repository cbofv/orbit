/* The Orchard · Practicals lab: the apparatus kit.
   Every piece of lab equipment the practicals use, built from simple shapes.
   Sizes are in centimetres (1 unit = 1 cm) and the bench top is at y = 0.
   Each builder returns a THREE.Group; some add methods (setLevel, set, ...) for the
   practical to animate. The stage (engine.js) passes `S`, which has:
     S.add(obj)            put it in the scene
     S.frame(fn)           run fn(dt, time) every frame until the practical closes
     S.tween(ms, fn)       animate fn(t) for t from 0 to 1, returns a Promise
     S.wait(ms)            a Promise that waits (faster when fast-forward is on) */
import * as THREE from "./three.min.js";
export { THREE };

const V2 = (x, y) => new THREE.Vector2(x, y);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const col = c => new THREE.Color(c);
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

/* ---------- materials ---------- */
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .55, metalness: 0 }, o));
export const glassMat = () => new THREE.MeshPhysicalMaterial({ color: 0xeaf4ff, roughness: .04, metalness: 0, transparent: true, opacity: .2,
  side: THREE.DoubleSide, depthWrite: false, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.6 });
export const liquidMat = (color, opacity = .8) => new THREE.MeshPhysicalMaterial({ color, roughness: .12, transparent: true, opacity,
  depthWrite: false, clearcoat: .6, envMapIntensity: 1.1 });
export const metalMat = (color = 0xb9bec6, rough = .32) => mat(color, { metalness: .85, roughness: rough });
export const glowMat = (color, opacity = .9) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false });

function shadow(o) { o.traverse(m => { if (m.isMesh && !(m.material && m.material.transparent)) { m.castShadow = true; m.receiveShadow = true; } }); return o; }
export const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); return o; };
export const group = (...kids) => { const g = new THREE.Group(); kids.forEach(k => k && g.add(k)); return g; };
export const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
/* Name a piece of apparatus: hover over it (or tap it) on the bench to see what it is and what it's for */
export const tag = (o, name, info = "") => { o.userData.tag = { name, info }; return o; };
const INFO = {
  "Beaker": "Holds and mixes liquids. The scale on the side is only rough: use a measuring cylinder to measure volumes.",
  "Conical flask": "Its narrow neck means you can swirl the contents without spilling.",
  "Test tube": "For small-scale reactions and tests.",
  "Boiling tube": "A wider, thicker test tube: safer for heating and for larger volumes.",
  "Measuring cylinder": "Measures a volume of liquid. Read the bottom of the meniscus at eye level.",
  "Evaporating basin": "Heated gently to evaporate the water from a solution and leave crystals.",
  "Polystyrene cup": "A good thermal insulator, so less energy is lost to the surroundings.",
  "Water bath": "Keeps the contents at a constant, set temperature.",
  "Clamp stand": "Holds apparatus steady. Clamp it near the top of a tube and don't overtighten glass.",
  "Bunsen burner": "Blue flame (air hole open) for heating; yellow safety flame when it's not in use.",
  "Tripod and gauze": "Supports what you're heating over the Bunsen; the gauze spreads the heat out.",
  "Thermometer": "Read it at eye level. Resolution here is 1 °C.",
  "Ammeter": "Measures current in amps. It goes in series with the component.",
  "Voltmeter": "Measures potential difference in volts. It goes in parallel across the component.",
  "Joulemeter": "Measures the energy transferred to the heater directly, in joules.",
  "IR detector": "Measures how much infrared radiation reaches it.",
  "Data logger": "Records readings from sensors automatically: no reaction-time errors.",
  "Top-pan balance": "Measures mass. Press tare to zero it with the container on first.",
  "Stopwatch": "Times the experiment. Human reaction time adds a small random error.",
  "Power supply": "Gives an adjustable potential difference. Switch off before changing the circuit.",
  "Filament lamp": "Its resistance rises as the filament gets hotter.",
  "Lamp": "A light source. It also gives off heat, which can affect results.",
  "Agar plate": "A Petri dish of agar gel: nutrients for the bacteria to grow on. Tape the lid; never open it after incubating.",
  "Spotting tile": "White, so colour changes are easy to see. Several tests side by side.",
  "Light microscope": "Start on the lowest-power objective, focus with the coarse wheel, then use the fine wheel.",
  "Spring": "Stretches as force is added. Extension is proportional to force up to the limit of proportionality.",
  "Slotted masses": "Each 100 g mass has a weight of about 1 N.",
  "Trolley": "Runs along the runway; the card on top breaks the light gate beams.",
  "Light gate": "Times how long the card blocks the beam, so a data logger can work out speed.",
  "Test-tube rack": "Holds the tubes upright so they don't spill.",
  "Ruler": "Read it at eye level, straight on, to avoid parallax error.",
  "Metre rule": "100 cm long, with millimetre markings.",
  "Gas tap": "Connect the Bunsen's rubber tubing here. Turn it off at the end.",
  "Electric socket": "Keep water well away from sockets and plugs.",
  "Fume cupboard": "Draws harmful gases (like chlorine or sulfur dioxide) out of the room. Work behind the glass sash.",
  "Sink": "Wash apparatus and dilute small spills with plenty of water.",
  "Eye wash station": "If anything gets in your eye, rinse it with plenty of water for at least 10 minutes.",
  "Fire extinguisher": "A CO₂ extinguisher: safe for electrical fires.",
  "Fire blanket": "Smothers small fires, or someone whose clothes have caught fire.",
  "Safety glasses": "Wear eye protection whenever chemicals, heating or springs are involved.",
  "Reagent bottles": "Stock solutions. Always check the label and the hazard symbols.",
  "Whiteboard": "Today's practical.",
  "Periodic table": "Groups go down, periods go across."
};
export const named = (o, name, info) => tag(o, name, info ?? INFO[name] ?? "");

/* ---------- text: a canvas texture ---------- */
export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"), t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const redraw = (...a) => { g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; };
  redraw();
  return { tex: t, canvas: c, ctx: g, redraw };
}
function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* A floating label that always faces the camera (and is never hidden behind things) */
export function label(text, o = {}) {
  const W = 512, H = 128;
  let cur = text;
  const ct = canvasTex(W, H, (g, w, h) => {
    const t = String(cur);
    g.font = `600 ${o.big ? 64 : 52}px Inter, system-ui, sans-serif`;
    const tw = Math.min(w - 20, g.measureText(t).width + 56);
    rrect(g, (w - tw) / 2, 14, tw, h - 28, 30);
    g.fillStyle = o.bg || "rgba(14,13,12,.82)"; g.fill();
    g.strokeStyle = o.edge || "rgba(232,226,217,.35)"; g.lineWidth = 3; g.stroke();
    g.fillStyle = o.color || "#f3eee6"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(t, w / 2, h / 2 + 2, w - 60);
  });
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct.tex, depthTest: false, transparent: true }));
  const s = o.size || 6; sp.scale.set(s * 4, s, 1); sp.renderOrder = 999;
  sp.set = t => { if (String(t) === String(cur)) return; cur = t; ct.redraw(); };
  sp.show = v => { sp.visible = v; };
  return sp;
}

/* ---------- surfaces: textures drawn once in code (no image files to download) ---------- */
const canvases = new Map();
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/* A repeating texture. The drawing is cached; each call makes a fresh texture, because a scene's textures are thrown away when it closes */
export function surface(key, size, draw, repeat = [1, 1], colour = true) {
  let c = canvases.get(key);
  if (!c) { c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size, rnd(key.length * 7919 + 17)); canvases.set(key, c); }
  const t = new THREE.CanvasTexture(c);
  if (colour) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); t.anisotropy = 8;
  return t;
}
function speckle(g, n, S, r, light, dark, max = 1.8) {
  for (let i = 0; i < n; i++) { const x = r() * S, y = r() * S, z = r() * max + .4; g.fillStyle = r() < .5 ? `rgba(${light},${.05 + r() * .12})` : `rgba(${dark},${.08 + r() * .16})`; g.fillRect(x, y, z, z); }
}
function blotches(g, n, S, r, rgb, a) {
  // drawn wrapped round the edges, so the texture repeats without seams
  for (let i = 0; i < n; i++) { const x0 = r() * S, y0 = r() * S, R = 20 + r() * S * .12, al = r() * a;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { const x = x0 + ox, y = y0 + oy; if (x + R < 0 || x - R > S || y + R < 0 || y - R > S) continue;
      const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, `rgba(${rgb},${al})`); gr.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); } }
}
const DRAW = {
  // black epoxy-resin bench top, flecked
  resin(g, S, r) { g.fillStyle = "#232427"; g.fillRect(0, 0, S, S); blotches(g, 80, S, r, "255,255,255", .03); speckle(g, 16000, S, r, "210,214,220", "0,0,0", 1.6); },
  // where it's been wiped: smoother patches (roughness map: lighter = rougher)
  resinRough(g, S, r) { g.fillStyle = "#9a9a9a"; g.fillRect(0, 0, S, S); blotches(g, 50, S, r, "40,40,40", .5); blotches(g, 30, S, r, "230,230,230", .3); speckle(g, 4000, S, r, "255,255,255", "0,0,0", 2); },
  wood(g, S, r) {
    g.fillStyle = "#b5895c"; g.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y++) { const v = Math.sin(y * .11 + Math.sin(y * .017) * 5) * .5 + .5; g.fillStyle = `rgba(90,50,20,${v * .16})`; g.fillRect(0, y, S, 1); }
    for (let i = 0; i < 380; i++) { const y = r() * S, a = r() * 6, f = .004 + r() * .01; g.strokeStyle = `rgba(70,38,14,${.05 + r() * .13})`; g.lineWidth = .4 + r() * 1.4;
      g.beginPath(); for (let x = 0; x <= S; x += 8) g.lineTo(x, y + Math.sin(x * f + a) * 4); g.stroke(); }
    blotches(g, 30, S, r, "255,230,190", .07);
  },
  // grey-blue vinyl floor tiles, 4 × 4 per texture
  floor(g, S, r) {
    const n = 4, t = S / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = r() * 10 - 5; g.fillStyle = `rgb(${120 + k},${128 + k},${134 + k})`; g.fillRect(i * t, j * t, t, t); }
    speckle(g, 22000, S, r, "235,238,240", "40,44,50", 2.2); blotches(g, 40, S, r, "0,0,0", .05);
    g.fillStyle = "rgba(40,44,48,.55)"; for (let i = 0; i <= n; i++) { g.fillRect(i * t - 1, 0, 2, S); g.fillRect(0, i * t - 1, S, 2); }
  },
  wall(g, S, r) { g.fillStyle = "#e4e2dc"; g.fillRect(0, 0, S, S); blotches(g, 60, S, r, "160,150,135", .05); speckle(g, 9000, S, r, "255,255,255", "120,115,105", 1.4); },
  tiles(g, S, r) {
    const n = 8, t = S / n; g.fillStyle = "#c9cdd0"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const k = r() * 8; const gr = g.createLinearGradient(0, j * t, 0, j * t + t); gr.addColorStop(0, `rgb(${246 - k},${247 - k},${246 - k})`); gr.addColorStop(1, `rgb(${232 - k},${235 - k},${236 - k})`); g.fillStyle = gr; g.fillRect(i * t + 2, j * t + 2, t - 4, t - 4); }
  },
  ceiling(g, S, r) { const n = 4, t = S / n; g.fillStyle = "#f1f0ec"; g.fillRect(0, 0, S, S); speckle(g, 12000, S, r, "255,255,255", "170,165,155", 1.6); g.fillStyle = "rgba(150,150,150,.7)"; for (let i = 0; i <= n; i++) { g.fillRect(i * t - 2, 0, 4, S); g.fillRect(0, i * t - 2, S, 4); } },
  laminate(g, S, r) { g.fillStyle = "#d8d6cf"; g.fillRect(0, 0, S, S); speckle(g, 6000, S, r, "255,255,255", "120,118,110", 1.2); blotches(g, 20, S, r, "0,0,0", .03); },
  brushed(g, S, r) { g.fillStyle = "#9da3aa"; g.fillRect(0, 0, S, S); for (let i = 0; i < 1400; i++) { const y = r() * S; g.fillStyle = r() < .5 ? `rgba(255,255,255,${r() * .12})` : `rgba(0,0,0,${r() * .12})`; g.fillRect(0, y, S, .6 + r()); } }
};
export const woodMat = (tint = 0xffffff, rep = [1, 1]) => mat(tint, { map: surface("wood", 512, DRAW.wood, rep), roughness: .62 });
export const resinMat = (rep = [2, 1]) => mat(0xffffff, { map: surface("resin", 1024, DRAW.resin, rep), roughnessMap: surface("resinRough", 512, DRAW.resinRough, rep, false), roughness: .9, metalness: 0 });
const laminateMat = (tint = 0xffffff) => mat(tint, { map: surface("laminate", 256, DRAW.laminate), roughness: .5 });
const steelMat = () => mat(0xffffff, { map: surface("brushed", 256, DRAW.brushed), metalness: .9, roughness: .38 });

/* ---------- the lab ---------- */
/* An island lab bench: resin top, a service spine at the back with gas taps and sockets, cupboards below */
function islandBench(w, d, o = {}) {
  const g = group(), F = -92;
  const top = mesh(new THREE.BoxGeometry(w, 4, d), resinMat([w / 90, d / 90]), 0, -2, 0); top.receiveShadow = true; g.add(top);
  // service spine behind the work top
  const spine = group(mesh(new THREE.BoxGeometry(w, 22, 10), laminateMat(0xc9ccd1), 0, 7, 0), mesh(new THREE.BoxGeometry(w + .4, 1.2, 10.6), resinMat([w / 90, .2]), 0, 18.6, 0));
  spine.position.z = -d / 2 - 5; g.add(spine);
  const nTap = Math.max(2, Math.round(w / 85));
  for (let i = 0; i < nTap; i++) {
    const x = (i - (nTap - 1) / 2) * (w / nTap);
    // gas tap: brass body and a yellow lever
    const tap = group(mesh(new THREE.CylinderGeometry(.9, .9, 4, 14), metalMat(0xc9a046, .3), 0, 0, 2), mesh(new THREE.CylinderGeometry(.55, .4, 3, 12), metalMat(0xc9a046, .3), 0, -.5, 4.8), mesh(new THREE.BoxGeometry(5, 1, 1), mat(0xf2c218, { roughness: .4 }), 1.8, 1.4, 2.4));
    tap.children[0].rotation.x = Math.PI / 2; tap.children[1].rotation.x = Math.PI / 2;
    tap.position.set(x - 9, 9, 5); spine.add(named(tap, "Gas tap"));
    // a pair of sockets
    const sock = canvasTex(256, 128, (c, W, H) => { c.fillStyle = "#f4f3ef"; c.fillRect(0, 0, W, H); [0, 1].forEach(k => { const ox = 18 + k * 120; c.fillStyle = "#2a2a2a"; c.fillRect(ox + 30, 34, 10, 22); c.fillRect(ox + 58, 34, 10, 22); c.fillRect(ox + 44, 70, 10, 16); c.fillStyle = "#d23c33"; c.fillRect(ox + 82, 30, 14, 26); }); });
    spine.add(named(mesh(new THREE.BoxGeometry(14, 7, 1), [mat(0xf4f3ef), mat(0xf4f3ef), mat(0xf4f3ef), mat(0xf4f3ef), mat(0xffffff, { map: sock.tex, roughness: .4 }), mat(0xf4f3ef)], x + 9, 9, 5.4), "Electric socket"));
  }
  // cupboards and drawers on both long sides
  const body = mesh(new THREE.BoxGeometry(w - 4, 84, d - 8), laminateMat(0xbfc3c8), 0, -46, 0); g.add(body);
  g.add(mesh(new THREE.BoxGeometry(w - 8, 8, d - 14), mat(0x2b2d31, { roughness: .7 }), 0, F + 4, 0));
  const front = woodMat(0xd9cfc4, [1, 1]), handle = metalMat(0xc4c8cd, .25);
  const cols = Math.max(2, Math.round(w / 45)), cw = (w - 6) / cols;
  [1, -1].forEach(side => {
    const z = side * (d / 2 - 3.4);
    for (let i = 0; i < cols; i++) {
      const x = -w / 2 + 3 + cw * (i + .5);
      const dr = mesh(new THREE.BoxGeometry(cw - 1.4, 13, 1.2), front, x, -12.5, z); g.add(dr);
      const dh = mesh(new THREE.BoxGeometry(9, .9, 1.4), handle, x, -10, z + side * 1.1); g.add(dh);
      const door = mesh(new THREE.BoxGeometry(cw - 1.4, 60, 1.2), front, x, -51, z); g.add(door);
      const kh = mesh(new THREE.BoxGeometry(.9, 9, 1.4), handle, x + (i % 2 ? -1 : 1) * (cw / 2 - 5), -30, z + side * 1.1); g.add(kh);
    }
  });
  g.traverse(m => { if (m.isMesh) { m.castShadow = !o.noShadow; m.receiveShadow = true; } });
  return g;
}
function stool(x, z, rot = 0) {
  const g = group(mesh(new THREE.CylinderGeometry(17, 16, 4, 28), mat(0x2f3a4a, { roughness: .55 }), 0, -27, 0));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, leg = mesh(new THREE.CylinderGeometry(1.1, 1.1, 64, 8), metalMat(0x5c6168, .4), Math.cos(a) * 12, -60, Math.sin(a) * 12); leg.rotation.z = Math.cos(a) * .08; leg.rotation.x = -Math.sin(a) * .08; g.add(leg); }
  g.add(at(new THREE.Mesh(new THREE.TorusGeometry(12, .7, 6, 30), metalMat(0x5c6168, .4)), 0, -70, 0)); g.children.at(-1).rotation.x = Math.PI / 2;
  g.position.set(x, 0, z); g.rotation.y = rot; return g;
}
function bottle(colour, text, r) {
  const g = group(), h = 9 + r() * 6, rad = 2.4 + r() * 1.4;
  const glass = new THREE.MeshPhysicalMaterial({ color: colour, roughness: .15, transparent: true, opacity: colour === 0xf2f4f5 ? .45 : .82, clearcoat: 1 });
  g.add(mesh(new THREE.CylinderGeometry(rad, rad, h, 18), glass, 0, h / 2, 0), mesh(new THREE.CylinderGeometry(rad * .45, rad, 2, 18), glass, 0, h + 1, 0), mesh(new THREE.CylinderGeometry(rad * .5, rad * .5, 1.8, 14), mat(r() < .5 ? 0x1c1c1c : 0xe6e2d8), 0, h + 2.6, 0));
  const lab = canvasTex(256, 128, (c, W, H) => { c.fillStyle = "#f7f3e8"; c.fillRect(0, 0, W, H); c.fillStyle = "#222"; c.font = "bold 30px Inter, sans-serif"; c.textAlign = "center"; c.fillText(text, W / 2, 52, W - 20); c.font = "22px Inter, sans-serif"; c.fillText((r() * 1.9 + .1).toFixed(1) + " mol/dm³", W / 2, 92); c.strokeStyle = "#c33"; c.lineWidth = 4; c.strokeRect(4, 4, W - 8, H - 8); });
  g.add(mesh(new THREE.CylinderGeometry(rad + .03, rad + .03, h * .45, 18, 1, true, -.9, 1.8), mat(0xffffff, { map: lab.tex, roughness: .8 }), 0, h * .5, 0));
  return g;
}
function poster(w, h, draw, x, y, z, ry = 0) { const t = canvasTex(Math.round(w * 6), Math.round(h * 6), draw); t.tex.anisotropy = 8; const m = mesh(new THREE.PlaneGeometry(w, h), mat(0xffffff, { map: t.tex, roughness: .7 }), x, y, z); m.rotation.y = ry; return m; }
function periodicTable(c, W, H) {
  c.fillStyle = "#fbfaf5"; c.fillRect(0, 0, W, H); c.fillStyle = "#1d2a3a"; c.font = `bold ${H * .07}px Inter, sans-serif`; c.textAlign = "center"; c.fillText("The Periodic Table of the Elements", W / 2, H * .1);
  const cols = 18, cw = W * .9 / cols, ch = H * .1, ox = W * .05, oy = H * .16;
  const SYM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
  const pos = []; pos.push([0, 0], [17, 0]); for (let p = 1; p <= 2; p++) { pos.push([0, p], [1, p]); for (let g = 12; g < 18; g++) pos.push([g, p]); } for (let p = 3; p <= 6; p++) for (let g = 0; g < 18; g++) pos.push([g, p]);
  const tint = (g, p) => g === 0 && p ? "#f6b26b" : g === 1 ? "#ffd966" : g >= 2 && g <= 11 ? "#f4cccc" : g === 17 ? "#b4a7d6" : g === 16 ? "#a4c2f4" : "#b6d7a8";
  pos.forEach(([g, p], i) => { if (i >= SYM.length) return; const x = ox + g * cw, y = oy + p * ch; c.fillStyle = i === 0 ? "#cfe2f3" : tint(g, p); c.fillRect(x + 1, y + 1, cw - 2, ch - 2); c.fillStyle = "#222"; c.font = `bold ${ch * .42}px Inter, sans-serif`; c.fillText(SYM[i], x + cw / 2, y + ch * .66); });
}
function safetySign(c, W, H) {
  c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = "#1f5fb4"; c.beginPath(); c.arc(W / 2, H * .38, H * .28, 0, 7); c.fill();
  c.fillStyle = "#fff"; c.strokeStyle = "#fff"; c.lineWidth = H * .03; [-1, 1].forEach(s => { c.beginPath(); c.ellipse(W / 2 + s * H * .1, H * .38, H * .08, H * .06, 0, 0, 7); c.stroke(); });
  c.beginPath(); c.moveTo(W / 2 - H * .02, H * .38); c.lineTo(W / 2 + H * .02, H * .38); c.stroke(); c.beginPath(); c.moveTo(W / 2 - H * .18, H * .36); c.lineTo(W / 2 - H * .25, H * .33); c.moveTo(W / 2 + H * .18, H * .36); c.lineTo(W / 2 + H * .25, H * .33); c.stroke();
  c.fillStyle = "#1f5fb4"; c.fillRect(0, H * .74, W, H * .26); c.fillStyle = "#fff"; c.font = `bold ${H * .08}px Inter, sans-serif`; c.textAlign = "center"; c.fillText("EYE PROTECTION", W / 2, H * .84); c.fillText("MUST BE WORN", W / 2, H * .94);
}
function eyewashSign(c, W, H) { c.fillStyle = "#1e8a4c"; c.fillRect(0, 0, W, H); c.fillStyle = "#fff"; c.font = `bold ${H * .2}px Inter, sans-serif`; c.textAlign = "center"; c.fillText("EYE WASH", W / 2, H * .45); c.font = `${H * .12}px Inter, sans-serif`; c.fillText("rinse for 10 minutes", W / 2, H * .75); }
function skyView(c, W, H) {
  const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#8fb8e0"); gr.addColorStop(.62, "#dbe8f1"); gr.addColorStop(.63, "#7d9a6a"); gr.addColorStop(1, "#5f7a4f"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
  const r = rnd(5); c.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < 9; i++) { const x = r() * W, y = r() * H * .35; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x + k * 14, y + Math.sin(k) * 5, 12 + r() * 12, 0, 7); c.fill(); } }
  c.fillStyle = "#4b6b3c"; for (let i = 0; i < 14; i++) { const x = r() * W, s = 30 + r() * 50; c.beginPath(); c.arc(x, H * .62 - s * .4, s, 0, 7); c.fill(); }
  c.fillStyle = "#a9a39a"; c.fillRect(W * .55, H * .45, W * .3, H * .18); c.fillStyle = "#8a4a3a"; c.beginPath(); c.moveTo(W * .53, H * .45); c.lineTo(W * .7, H * .36); c.lineTo(W * .87, H * .45); c.fill();
}
function whiteboard(title) {
  return (c, W, H) => {
    c.fillStyle = "#fbfbf9"; c.fillRect(0, 0, W, H); const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(220,226,232,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = "#1d3c8f"; c.font = `${H * .1}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`; c.textAlign = "left"; c.fillText("Required practical:", W * .06, H * .2);
    c.fillStyle = "#b32626"; c.font = `bold ${H * .13}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`; c.fillText(title || "", W * .06, H * .4, W * .88);
    c.fillStyle = "#1d3c8f"; c.font = `${H * .075}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
    ["✓ eye protection on", "✓ bags under the bench", "✓ repeat & find the mean", "✓ spot the anomalies!"].forEach((t, i) => c.fillText(t, W * .08, H * (.58 + i * .1)));
  };
}
/* The whole room. Bench top at y = 0, floor at y = −92 (a 92 cm bench), ceiling about 3 m up. */
export function lab(S, o = {}) {
  const w = o.w || 170, d = o.d || 90, F = -92, X = 470, ZB = -200, ZF = 560, Y = 208;
  const room = group();
  room.add(islandBench(w, d));
  // floor, walls and ceiling face inwards only, so they never block the view from outside
  const plane = (W, H, m, x, y, z, rx, ry) => { const p = mesh(new THREE.PlaneGeometry(W, H), m, x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; room.add(p); return p; };
  plane(2 * X, ZF - ZB, mat(0xffffff, { map: surface("floor", 1024, DRAW.floor, [2 * X / 120, (ZF - ZB) / 120]), roughness: .55 }), 0, F, (ZF + ZB) / 2, -Math.PI / 2, 0);
  const wallM = rep => mat(0xffffff, { map: surface("wall", 512, DRAW.wall, rep), roughness: .92 });
  plane(2 * X, Y - F, wallM([4, 1.5]), 0, (Y + F) / 2, ZB, 0, 0);
  plane(2 * X, Y - F, wallM([4, 1.5]), 0, (Y + F) / 2, ZF, 0, Math.PI);
  plane(ZF - ZB, Y - F, wallM([4, 1.5]), -X, (Y + F) / 2, (ZF + ZB) / 2, 0, Math.PI / 2);
  plane(ZF - ZB, Y - F, wallM([4, 1.5]), X, (Y + F) / 2, (ZF + ZB) / 2, 0, -Math.PI / 2);
  plane(2 * X, ZF - ZB, mat(0xffffff, { map: surface("ceiling", 512, DRAW.ceiling, [2 * X / 240, (ZF - ZB) / 240]), roughness: 1 }), 0, Y, (ZF + ZB) / 2, Math.PI / 2, 0);
  // skirting
  [[0, ZB + .6, 2 * X, 0], [0, ZF - .6, 2 * X, 0], [-X + .6, (ZF + ZB) / 2, ZF - ZB, Math.PI / 2], [X - .6, (ZF + ZB) / 2, ZF - ZB, Math.PI / 2]].forEach(([x, z, L, ry]) => { const k = mesh(new THREE.BoxGeometry(L, 10, 1.2), mat(0x3a3f46, { roughness: .6 }), x, F + 5, z); k.rotation.y = ry; room.add(k); });
  // ceiling lights
  for (let i = -1; i <= 1; i++) for (let j = 0; j < 3; j++) room.add(at(new THREE.Mesh(new THREE.BoxGeometry(120, 1.5, 30), new THREE.MeshBasicMaterial({ color: 0xfdfcf6 })), i * 260, Y - .8, -60 + j * 220));

  // along the back wall: a worktop with a sink, a tiled splashback and reagent shelves
  const cz = ZB + 30;
  room.add(mesh(new THREE.BoxGeometry(420, 4, 60), resinMat([4.6, .7]), 40, -2, cz));
  room.add(mesh(new THREE.BoxGeometry(416, 84, 56), laminateMat(0xbfc3c8), 40, -46, cz - 1));
  for (let i = 0; i < 9; i++) { const x = -165 + i * 46; room.add(mesh(new THREE.BoxGeometry(44.6, 80, 1.2), woodMat(0xd9cfc4), x, -48, cz + 27.4), mesh(new THREE.BoxGeometry(.9, 9, 1.4), metalMat(0xc4c8cd, .25), x + 18, -20, cz + 28.4)); }
  plane(420, 44, mat(0xffffff, { map: surface("tiles", 512, DRAW.tiles, [420 / 120, 44 / 120 * 1]), roughness: .2 }), 40, 22, ZB + .4, 0, 0);
  const sink = group(mesh(new THREE.BoxGeometry(46, .6, 38), steelMat(), 0, .4, 0), mesh(new THREE.BoxGeometry(38, 1, 30), mat(0x2c3035, { metalness: .8, roughness: .3 }), 0, .5, 0));
  const neck = new THREE.CatmullRomCurve3([V3(0, 0, -16), V3(0, 22, -16), V3(0, 30, -10), V3(0, 22, -2)]);
  sink.add(mesh(new THREE.TubeGeometry(neck, 30, .9, 10), metalMat(0xd8dce0, .15)));
  [-6, 6].forEach(x => sink.add(mesh(new THREE.BoxGeometry(1.2, 1.2, 6), mat(0x1e5fc0), x, 6, -15)));
  sink.position.set(170, 0, cz); room.add(named(sink, "Sink"));
  // open shelves of reagent bottles
  const shelves = group(), NAMES = ["Copper sulfate", "Sodium chloride", "Hydrochloric acid", "Sodium hydroxide", "Iodine solution", "Universal indicator", "Silver nitrate", "Barium chloride", "Biuret reagent", "Benedict's", "Ethanol", "Limewater", "Sulfuric acid", "Potassium iodide", "Iron(II) sulfate", "Calcium chloride"];
  const sr = rnd(23), COLS = [0x5a3511, 0x6b3a12, 0xf2f4f5, 0xf2f4f5, 0x2f5c3a];
  [60, 92].forEach((y, row) => {
    shelves.add(mesh(new THREE.BoxGeometry(200, 2, 30), woodMat(0xe0d3c2, [2, .4]), 0, y, 0));
    for (let i = 0; i < 9; i++) { const b = bottle(COLS[Math.floor(sr() * COLS.length)], NAMES[(i + row * 9) % NAMES.length], sr); b.position.set(-88 + i * 22, y + 1, (sr() - .5) * 8); shelves.add(b); }
  });
  shelves.add(mesh(new THREE.BoxGeometry(2, 50, 30), woodMat(0xe0d3c2), -100, 80, 0), mesh(new THREE.BoxGeometry(2, 50, 30), woodMat(0xe0d3c2), 100, 80, 0));
  shelves.position.set(130, 0, ZB + 16); room.add(named(shelves, "Reagent bottles"));
  room.add(named(poster(110, 66, periodicTable, -60, 90, ZB + .6), "Periodic table"));
  room.add(named(poster(30, 40, safetySign, 30, 92, ZB + .6), "Safety glasses", "Eye protection must be worn: chemicals, heating and springs can all hurt eyes."));
  // fume cupboard in the back corner
  const fc = group(), fw = 120, fd = 80;
  fc.add(mesh(new THREE.BoxGeometry(fw, 92, fd), laminateMat(0xbfc3c8), 0, -46, 0), mesh(new THREE.BoxGeometry(fw, 4, fd), resinMat([1.2, .8]), 0, -2, 0));
  const shell = mat(0xe8e6e1, { roughness: .45 });
  fc.add(mesh(new THREE.BoxGeometry(6, 120, fd), shell, -fw / 2 + 3, 60, 0), mesh(new THREE.BoxGeometry(6, 120, fd), shell, fw / 2 - 3, 60, 0), mesh(new THREE.BoxGeometry(fw, 30, fd), shell, 0, 135, 0), mesh(new THREE.BoxGeometry(fw, 120, 2), mat(0x9aa0a6, { roughness: .8 }), 0, 60, -fd / 2 + 1));
  fc.add(at(new THREE.Mesh(new THREE.BoxGeometry(fw - 14, 1, fd - 10), new THREE.MeshBasicMaterial({ color: 0xfffbea })), 0, 119.4, 0));
  const sash = mesh(new THREE.PlaneGeometry(fw - 12, 70), glassMat(), 0, 75, fd / 2 - 2); fc.add(sash, mesh(new THREE.BoxGeometry(fw - 12, 3, 3), metalMat(0x8d939b), 0, 40, fd / 2 - 2));
  fc.add(mesh(new THREE.CylinderGeometry(9, 9, 60, 20), mat(0xd6d4cf), 0, 180, -10));
  const fcl = new THREE.PointLight(0xfff6e0, 600, 140, 2); fcl.position.set(0, 100, 0); fc.add(fcl);
  fc.position.set(-X + 110, 0, ZB + fd / 2 + 2); room.add(named(fc, "Fume cupboard"));
  // left wall: whiteboard, eye wash, extinguisher, fire blanket
  room.add(named(poster(240, 110, whiteboard(o.title), -X + .8, 85, 160, Math.PI / 2), "Whiteboard", o.title ? `Today: ${o.title}.` : ""));
  room.add(mesh(new THREE.BoxGeometry(2, 116, 246), mat(0xb9bdc2, { metalness: .5, roughness: .4 }), -X + .2, 85, 160));
  room.add(mesh(new THREE.BoxGeometry(8, 3, 200), mat(0xb9bdc2, { metalness: .5, roughness: .4 }), -X + 4, 27, 160));
  const ew = group(mesh(new THREE.PlaneGeometry(28, 16), mat(0xffffff, { map: canvasTex(280, 160, eyewashSign).tex }), 0, 0, 0)); ew.position.set(-X + .7, 60, 20); ew.rotation.y = Math.PI / 2; room.add(named(ew, "Eye wash station"));
  const ext = group(mesh(new THREE.CylinderGeometry(7, 7, 55, 20), mat(0xc4231c, { roughness: .35 }), 0, 27.5, 0), mesh(new THREE.CylinderGeometry(7.2, 7.2, 10, 20), mat(0x111111), 0, 40, 0), mesh(new THREE.CylinderGeometry(2, 2, 6, 12), mat(0x222222), 0, 58, 0));
  ext.position.set(-X + 12, F, -40); room.add(named(ext, "Fire extinguisher"));
  const fb = group(mesh(new THREE.BoxGeometry(4, 30, 22), mat(0xc4231c, { roughness: .5 }), 0, 0, 0)); fb.position.set(-X + 2.5, 60, -40); room.add(named(fb, "Fire blanket"));
  // right wall: windows onto the playing field
  for (let i = 0; i < 3; i++) {
    const z = -40 + i * 180, win = group();
    win.add(mesh(new THREE.PlaneGeometry(140, 100), new THREE.MeshBasicMaterial({ map: canvasTex(560, 400, skyView).tex })));
    [[0, 51, 146, 4], [0, -51, 146, 4], [-71, 0, 4, 106], [71, 0, 4, 106], [0, 0, 3, 100]].forEach(([x, y, W, H]) => win.add(mesh(new THREE.BoxGeometry(W, H, 4), mat(0xf4f4f2, { roughness: .4 }), x, y, 1)));
    win.add(mesh(new THREE.BoxGeometry(150, 3, 14), mat(0xf4f4f2, { roughness: .4 }), 0, -53, 6));
    win.position.set(X - .6, 100, z); win.rotation.y = -Math.PI / 2; room.add(win);
  }
  // other benches and stools, so it's a whole class lab
  if (o.others !== false) {
    [[-270, 40], [270, 40], [-270, 280], [270, 280], [0, 300]].forEach(([x, z]) => { const b = islandBench(170, 90, { noShadow: true }); b.position.set(x, 0, z); room.add(b); });
    [[-300, 100], [-240, 100], [240, 100], [300, 100], [-30, 360], [40, 360]].forEach(([x, z], i) => room.add(stool(x, z, i)));
  }
  room.traverse(m => { if (m.isMesh && m.castShadow === false && !m.material.transparent) m.receiveShadow = true; });
  S.add(room);
  return room;
}
/* Old name, still used by the engine */
export const bench = lab;

/* ---------- glassware: one profile makes the glass and the liquid inside it ---------- */
/* prof: [[r, y], ...] from the bottom up (outer surface). */
function radiusAt(prof, y) {
  for (let i = 1; i < prof.length; i++) {
    const [r0, y0] = prof[i - 1], [r1, y1] = prof[i];
    if (y <= y1 && y1 !== y0) return lerp(r0, r1, clamp((y - y0) / (y1 - y0), 0, 1));
  }
  return prof[prof.length - 1][0];
}
export function vessel(prof, o = {}) {
  const pts = prof.map(([r, y]) => V2(r, y));
  const glass = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), o.material || glassMat());
  glass.renderOrder = 2;
  const g = group(glass);
  const thick = o.wall ?? .25, bottom = o.bottom ?? prof[0][1] + .25;
  const liq = new THREE.Mesh(new THREE.BufferGeometry(), liquidMat(o.liquid ?? 0xbfe3ff, o.opacity ?? .55));
  liq.renderOrder = 1; g.add(liq);
  const top = prof[prof.length - 1][1];
  let level = 0;
  g.liquid = liq; g.glass = glass; g.height = top; g.radiusAt = y => radiusAt(prof, y);
  g.setLevel = h => {
    level = clamp(h, 0, top - .3);
    liq.visible = level > bottom + .05;
    if (!liq.visible) return g;
    const lp = [V2(0, bottom)];
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const y = lerp(bottom, level, i / steps);
      lp.push(V2(Math.max(.05, radiusAt(prof, y) - thick), y));
    }
    lp.push(V2(0, level));
    liq.geometry.dispose(); liq.geometry = new THREE.LatheGeometry(lp, 40);
    return g;
  };
  g.level = () => level;
  g.setColor = (c, opacity) => { liq.material.color.set(c); if (opacity != null) liq.material.opacity = opacity; return g; };
  g.setLevel(o.level ?? 0);
  return g;
}
/* Round-bottomed tube profile */
function tubeProf(r, h) {
  const p = [];
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * Math.PI / 2; p.push([Math.max(.001, r * Math.cos(a)), r + r * Math.sin(a)]); }
  p.push([r, h], [r + .25, h + .1]);
  p[0][0] = .001;
  return p;
}
export const beaker = (o = {}) => { const r = o.r || 4, h = o.h || 9; return named(vessel([[.001, 0], [r, 0], [r, h], [r + .35, h + .3]], Object.assign({ bottom: .3 }, o)), o.name || "Beaker"); };
export const testTube = (o = {}) => named(vessel(tubeProf(o.r || 1, o.h || 12), Object.assign({ bottom: 0, wall: .15 }, o)), o.name || "Test tube");
export const boilingTube = (o = {}) => named(vessel(tubeProf(o.r || 1.4, o.h || 15), Object.assign({ bottom: 0, wall: .15 }, o)), o.name || "Boiling tube");
export const flask = (o = {}) => { const r = o.r || 5, h = o.h || 13, n = o.neck || 1.4;
  return named(vessel([[.001, 0], [r, 0], [r, .6], [n, h * .68], [n, h], [n + .3, h + .2]], Object.assign({ bottom: .3 }, o)), o.name || "Conical flask"); };
export const cylinder = (o = {}) => { const r = o.r || 1.6, h = o.h || 24;
  const v = vessel([[.001, 1], [r, 1], [r, h], [r + .35, h + .3]], Object.assign({ bottom: 1.3 }, o));
  v.add(mesh(new THREE.CylinderGeometry(r + 1.5, r + 1.8, 1, 6), glassMat(), 0, .5, 0));
  // graduation marks
  const marks = canvasTex(64, 512, (c, W, H) => { c.fillStyle = "rgba(255,255,255,0)"; c.clearRect(0, 0, W, H); c.fillStyle = "rgba(20,30,40,.85)"; for (let i = 0; i <= 50; i++) { const y = H - 8 - i / 50 * (H - 16); c.fillRect(0, y, i % 10 ? (i % 5 ? 18 : 28) : 44, i % 10 ? 2 : 3); } });
  const sc = mesh(new THREE.CylinderGeometry(r + .02, r + .02, h - 3, 24, 1, true, -.5, 1), new THREE.MeshBasicMaterial({ map: marks.tex, transparent: true, depthWrite: false }), 0, (h + 1) / 2 + .5, 0);
  sc.renderOrder = 3; v.add(sc);
  return named(v, o.name || "Measuring cylinder"); };
export const basin = (o = {}) => { const r = o.r || 5;
  return named(vessel([[.001, 0], [r * .55, .2], [r * .85, 1], [r, 2.6], [r + .2, 2.8]], Object.assign({ material: mat(0xf1ede6, { roughness: .3, side: THREE.DoubleSide }), bottom: .2, wall: .2 }, o)), o.name || "Evaporating basin"); };
export const cup = (o = {}) => { const r = o.r || 3.6, h = o.h || 9;
  const c = vessel([[.001, 0], [r * .78, 0], [r, h], [r + .25, h + .2]], Object.assign({ material: mat(0xf7f6f2, { roughness: .95, side: THREE.DoubleSide }), bottom: .4, wall: .4 }, o));
  return named(c, o.name || "Polystyrene cup"); };

/* A beaker of water sitting in a water bath */
export function waterBath(o = {}) {
  const w = o.w || 30, d = o.d || 18, h = o.h || 9;
  const g = group();
  const shell = mesh(new THREE.BoxGeometry(w, h, d), mat(0xd9d6cf, { roughness: .4 }), 0, h / 2, 0);
  g.add(shell);
  const water = mesh(new THREE.BoxGeometry(w - 1.5, .2, d - 1.5), liquidMat(0x8fc6e8, .75), 0, h + .02, 0);
  g.add(water);
  const panel = canvasTex(256, 96, (c, W, H, t = "37 °C") => { c.fillStyle = "#11161a"; c.fillRect(0, 0, W, H); c.fillStyle = "#7df0b0"; c.font = "bold 54px monospace"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, W / 2, H / 2); });
  const lcd = mesh(new THREE.PlaneGeometry(7, 2.6), new THREE.MeshBasicMaterial({ map: panel.tex }), w / 2 - 5, h / 2, d / 2 + .02);
  g.add(lcd);
  g.set = t => panel.redraw(t);
  return named(shadow(g), "Water bath");
}

/* ---------- stands, clamps, heating ---------- */
export function stand(h = 45) {
  const g = group();
  g.add(mesh(new THREE.BoxGeometry(14, 1.2, 20), mat(0x26282b, { roughness: .5, metalness: .4 }), 0, .6, 0));
  g.add(mesh(new THREE.CylinderGeometry(.5, .5, h, 16), metalMat(), 0, h / 2, -6));
  g.clamp = (y, reach = 8) => {
    const c = group(mesh(new THREE.BoxGeometry(2, 2, 2), metalMat(0x6c7178), 0, 0, 0),
      mesh(new THREE.CylinderGeometry(.35, .35, reach, 10), metalMat(), 0, 0, reach / 2));
    c.children[1].rotation.x = Math.PI / 2;
    c.add(mesh(new THREE.BoxGeometry(3, 1.4, 1.4), mat(0xa0663e), 0, 0, reach));
    c.position.set(0, y, -6); g.add(c); return c;
  };
  return named(shadow(g), "Clamp stand");
}
export function bunsen() {
  const g = group();
  g.add(mesh(new THREE.CylinderGeometry(3.2, 3.6, 1.2, 28), mat(0x1d1f22, { metalness: .5, roughness: .4 }), 0, .6, 0));
  g.add(mesh(new THREE.CylinderGeometry(.8, .8, 11, 20), metalMat(0xc7ccd3, .25), 0, 6.5, 0));
  g.add(mesh(new THREE.CylinderGeometry(1, 1, 1.8, 20), metalMat(0x8a9099, .3), 0, 2.6, 0));
  const outer = mesh(new THREE.ConeGeometry(1.1, 7, 20, 1, true), glowMat(0x4a7dff, .35), 0, 15.5, 0);
  const inner = mesh(new THREE.ConeGeometry(.6, 3, 20, 1, true), glowMat(0x7fd1ff, .7), 0, 13.5, 0);
  const light = new THREE.PointLight(0x6f9bff, 0, 40, 2); light.position.set(0, 15, 0);
  g.add(outer, inner, light);
  let on = false, base = 0x4a7dff, hot = 0x7fd1ff;
  g.flame = (state, colour) => {
    on = !!state;
    if (colour === "yellow") { base = 0xffb347; hot = 0xffe08a; } else if (colour) { base = colour; hot = colour; } else { base = 0x4a7dff; hot = 0x7fd1ff; }
    outer.material.color.set(base); inner.material.color.set(hot); light.color.set(base);
    outer.visible = inner.visible = on;
    outer.scale.set(1, colour === "yellow" ? 1.5 : 1, 1); outer.position.y = colour === "yellow" ? 17.2 : 15.5;
    light.intensity = on ? 250 : 0;
    return g;
  };
  g.tick = t => { if (!on) return; const f = 1 + Math.sin(t * 31) * .04 + Math.sin(t * 17) * .05; outer.scale.x = outer.scale.z = f; inner.scale.y = 2 - f; };
  g.flame(false);
  return named(shadow(g), "Bunsen burner");
}
export function tripod(h = 18) {
  const g = group();
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3, leg = mesh(new THREE.CylinderGeometry(.35, .35, h, 8), metalMat(0x50555c), Math.cos(a) * 5.2, h / 2, Math.sin(a) * 5.2);
    leg.rotation.z = Math.cos(a) * .12; leg.rotation.x = -Math.sin(a) * .12; g.add(leg);
  }
  const ring = mesh(new THREE.TorusGeometry(5.6, .35, 8, 30), metalMat(0x50555c), 0, h, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
  const gauze = mesh(new THREE.BoxGeometry(13, .2, 13), mat(0x9aa0a6, { metalness: .6, roughness: .6 }), 0, h + .4, 0);
  gauze.add(mesh(new THREE.CylinderGeometry(3.5, 3.5, .25, 24), mat(0xe8e3d8, { roughness: 1 }), 0, 0, 0));
  g.add(gauze); g.top = h + .55;
  return named(shadow(g), "Tripod and gauze");
}

/* ---------- measuring ---------- */
export function thermometer(o = {}) {
  const len = o.len || 26, min = o.min ?? -10, max = o.max ?? 110;
  const g = group();
  g.add(mesh(new THREE.CylinderGeometry(.42, .42, len, 14), glassMat(), 0, len / 2, 0));
  const bulb = mesh(new THREE.SphereGeometry(.6, 16, 12), mat(0xd23c33, { roughness: .2 }), 0, .2, 0);
  const col = mesh(new THREE.CylinderGeometry(.16, .16, 1, 8), mat(0xd23c33, { roughness: .2 }), 0, 0, 0);
  g.add(bulb, col);
  const scale = canvasTex(32, 512, (c, W, H) => { c.fillStyle = "#f4f2ec"; c.fillRect(0, 0, W, H); c.fillStyle = "#222";
    for (let i = 0; i <= 120; i += 2) { const y = H - (i / 120) * H; c.fillRect(i % 10 ? 18 : 8, y, W, i % 10 ? 1 : 2); } });
  g.add(mesh(new THREE.PlaneGeometry(.55, len - 2), new THREE.MeshBasicMaterial({ map: scale.tex }), 0, len / 2 + 1, -.43));
  const usable = len - 2.2;
  g.set = T => { const f = clamp((T - min) / (max - min), .01, 1); col.scale.y = f * usable; col.position.y = 1 + f * usable / 2; return g; };
  g.set(o.T ?? 20);
  return named(g, "Thermometer");
}
/* A box with a digital display: ammeter, voltmeter, balance, timer, IR detector... */
export function meter(o = {}) {
  const w = o.w || 9, h = o.h || 5, d = o.d || 11;
  const g = group();
  g.add(mesh(new THREE.BoxGeometry(w, h, d), mat(o.color || 0xe9b82a, { roughness: .5 }), 0, h / 2, 0));
  let text = o.text || "0.00";
  const lcd = canvasTex(320, 128, (c, W, H) => {
    c.fillStyle = "#b8c4a6"; c.fillRect(0, 0, W, H); c.fillStyle = "#1c2216"; c.font = "bold 72px monospace";
    c.textAlign = "right"; c.textBaseline = "middle"; c.fillText(text, W - 18, H / 2 + 4);
    if (o.unit) { c.font = "bold 30px Inter, sans-serif"; c.textAlign = "left"; c.fillText(o.unit, 12, 30); }
  });
  const screen = mesh(new THREE.PlaneGeometry(w * .82, w * .82 * .4), new THREE.MeshBasicMaterial({ map: lcd.tex }), 0, h + .02, -d * .18);
  screen.rotation.x = -Math.PI / 2; g.add(screen);
  if (o.tag) { const tg = label(o.tag, { size: 2.6 }); tg.position.set(0, h + 4, 0); g.add(tg); }
  g.set = t => { text = String(t); lcd.redraw(); return g; };
  return named(shadow(g), o.name || o.tag || "Meter");
}
export function balance(o = {}) {
  const g = meter({ w: 14, h: 4, d: 16, color: 0xe7e4dc, unit: "g", text: "0.00", name: "Top-pan balance" });
  g.add(mesh(new THREE.CylinderGeometry(5, 5, .5, 30), metalMat(0xd6d9dd, .2), 0, 4.4, 2.5));
  g.top = 4.7; g.plate = V3(0, 4.7, 2.5);
  return g;
}
export function ruler(len = 30, o = {}) {
  const w = o.w || 3;
  const tex = canvasTex(Math.round(len * 40), 120, (c, W, H) => {
    c.fillStyle = o.color || "#f2e7c9"; c.fillRect(0, 0, W, H); c.fillStyle = "#1b1b1b"; c.font = "26px sans-serif";
    for (let mm = 0; mm <= len * 10; mm++) { const x = (mm / (len * 10)) * (W - 8) + 4; const l = mm % 10 ? (mm % 5 ? 18 : 30) : 44; c.fillRect(x, 0, mm % 10 ? 1.5 : 2.5, l);
      if (!(mm % 10) && mm) { c.textAlign = "center"; c.fillText(String(mm / 10), x, 76); } }
  });
  const m = [mat(0xd8cba9), mat(0xd8cba9), mat(0xffffff, { map: tex.tex, roughness: .6 }), mat(0xd8cba9), mat(0xd8cba9), mat(0xd8cba9)];
  const r = mesh(new THREE.BoxGeometry(len, .25, w), m);
  return named(shadow(group(r)), len >= 100 ? "Metre rule" : "Ruler");
}
export function stopclock() {
  const g = meter({ w: 6, h: 2, d: 6, color: 0x2c2f33, text: "0.0", unit: "s", name: "Stopwatch" });
  return g;
}

/* ---------- electrics ---------- */
export function powerPack() {
  const g = group(mesh(new THREE.BoxGeometry(16, 8, 11), mat(0x3a3d42, { roughness: .45 }), 0, 4, 0));
  const face = canvasTex(256, 128, (c, W, H) => { c.fillStyle = "#3a3d42"; c.fillRect(0, 0, W, H); c.fillStyle = "#ddd"; c.font = "bold 22px Inter, sans-serif"; c.fillText("POWER SUPPLY 0–12 V", 14, 30);
    c.beginPath(); c.arc(70, 82, 26, 0, 7); c.fillStyle = "#222"; c.fill(); c.fillStyle = "#d33"; c.beginPath(); c.arc(170, 82, 10, 0, 7); c.fill(); c.fillStyle = "#222"; c.beginPath(); c.arc(220, 82, 10, 0, 7); c.fill(); });
  g.add(mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: face.tex }), 0, 4, 5.52));
  return named(shadow(g), "Power supply");
}
export function wire(points, color = 0xd23c33, r = .22) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => V3(...p)));
  const m = mesh(new THREE.TubeGeometry(curve, Math.max(20, points.length * 12), r, 8, false), mat(color, { roughness: .4 }));
  m.castShadow = true; return m;
}
export function bulb() {
  const g = group(mesh(new THREE.CylinderGeometry(1, 1, 1.4, 16), metalMat(0xc9a84b, .3), 0, .7, 0));
  const glass = mesh(new THREE.SphereGeometry(1.6, 20, 16), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .25, roughness: .05, emissive: 0xffc46b, emissiveIntensity: 0 }), 0, 2.8, 0);
  const light = new THREE.PointLight(0xffc46b, 0, 30, 2); light.position.set(0, 3, 0);
  g.add(glass, light);
  g.glow = f => { glass.material.emissiveIntensity = f * 2.2; glass.material.opacity = .25 + f * .55; light.intensity = f * 220; };
  return named(g, "Filament lamp");
}

/* ---------- light ---------- */
export function lamp(o = {}) {
  const g = group();
  g.add(mesh(new THREE.CylinderGeometry(4, 4.6, 1.2, 24), mat(0x222429, { metalness: .4 }), 0, .6, 0));
  g.add(mesh(new THREE.CylinderGeometry(.45, .45, 16, 10), metalMat(), 0, 8.5, 0));
  const head = group();
  head.add(mesh(new THREE.ConeGeometry(4.4, 6, 24, 1, true), mat(0x2b2e33, { side: THREE.DoubleSide, metalness: .4 })));
  head.children[0].rotation.z = Math.PI / 2;
  const glow = mesh(new THREE.CircleGeometry(4.2, 24), new THREE.MeshBasicMaterial({ color: 0xfff1cf }), -3, 0, 0); glow.rotation.y = -Math.PI / 2;
  head.add(glow);
  const sp = new THREE.SpotLight(0xfff1cf, 0, 160, .55, .5, 1.2); sp.position.set(-2, 0, 0); sp.target.position.set(-30, -4, 0); head.add(sp, sp.target);
  sp.castShadow = true; sp.shadow.mapSize.set(512, 512);
  head.position.set(0, 17, 0); g.add(head);
  g.on = (v, power = 1) => { glow.material.color.set(v ? 0xfff1cf : 0x3a3833); sp.intensity = v ? 9000 * power : 0; };
  g.head = head;
  g.on(o.on ?? true);
  return named(shadow(g), "Lamp");
}

/* ---------- bubbles, cloudiness, particles ---------- */
/* Little rising bubbles. origin: where they start; spread: how wide; top: height to vanish at */
export function bubbles(S, o = {}) {
  const N = o.max || 60, size = o.size || .18;
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(size, 8, 6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .55, roughness: 0, depthWrite: false }), N);
  im.renderOrder = 3; im.frustumCulled = false;
  const ps = Array.from({ length: N }, () => ({ alive: false, x: 0, y: 0, z: 0, v: 0, s: 1 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
  let rate = o.rate || 0, acc = 0;
  const origin = o.origin || V3(0, 0, 0);
  const g = group(im);
  im.count = N;
  const spawn = () => { const p = ps.find(p => !p.alive); if (!p) return; const f = typeof o.from === "function" ? o.from() : null;
    p.alive = true; p.x = f ? f.x : origin.x + (Math.random() - .5) * (o.spread || 1); p.y = f ? f.y : origin.y; p.z = f ? f.z : origin.z + (Math.random() - .5) * (o.spread || 1);
    p.v = (o.speed || 6) * (.7 + Math.random() * .6); p.s = .6 + Math.random() * .8; };
  S.frame(dt => {
    acc += rate * dt; while (acc > 1) { spawn(); acc--; }
    ps.forEach((p, i) => {
      if (p.alive) { p.y += p.v * dt; p.x += Math.sin((p.y + i) * 3) * dt * .3; if (p.y > (o.top ?? 10)) p.alive = false; }
      sc.setScalar(p.alive ? p.s : 0); m4.compose(V3(p.x, p.y, p.z), q, sc); im.setMatrixAt(i, m4);
    });
    im.instanceMatrix.needsUpdate = true;
  });
  g.setRate = r => { rate = r; };
  g.burst = n => { for (let i = 0; i < n; i++) spawn(); };
  return g;
}

/* ---------- biology ---------- */
export function petri(o = {}) {
  const r = o.r || 4.5;
  const g = group();
  g.add(mesh(new THREE.CylinderGeometry(r + .25, r + .25, 1.3, 40, 1, true), glassMat(), 0, .65, 0));
  g.add(mesh(new THREE.CylinderGeometry(r + .25, r + .25, .12, 40), glassMat(), 0, .06, 0));
  const agarTex = canvasTex(512, 512, (c, W, H) => {
    c.fillStyle = "#e4d28f"; c.fillRect(0, 0, W, H);
    if (o.lawn !== false) { const n = c.createImageData(W, H); for (let i = 0; i < n.data.length; i += 4) { const v = 222 + Math.random() * 25; n.data[i] = v; n.data[i + 1] = v - 6; n.data[i + 2] = v - 40; n.data[i + 3] = 255; } c.putImageData(n, 0, 0); }
  });
  const agar = mesh(new THREE.CylinderGeometry(r, r, .6, 40), [mat(0xd9c67c), mat(0xffffff, { map: agarTex.tex, roughness: .35 }), mat(0xd9c67c)], 0, .45, 0);
  g.add(agar);
  // Clear zones are flat discs just above the agar (simpler than drawing on the texture)
  const zoneMeshes = [], zoneMat = mat(0xcbb978, { roughness: .3 });
  g.setZones = list => {
    zoneMeshes.forEach(m => { g.remove(m); m.geometry.dispose(); }); zoneMeshes.length = 0;
    list.forEach(z => { if (z.R <= 0) return; const m = mesh(new THREE.CircleGeometry(z.R, 32), zoneMat, z.x, .76, z.z); m.rotation.x = -Math.PI / 2; g.add(m); zoneMeshes.push(m); });
  };
  g.disc = (x, z, colour = 0xffffff) => { const d = mesh(new THREE.CylinderGeometry(.45, .45, .08, 20), mat(colour, { roughness: .9 }), x, .8, z); g.add(d); return d; };
  return named(g, "Agar plate");
}
export function spottingTile(n = 12) {
  const cols = 4, rows = Math.ceil(n / cols);
  const g = group(mesh(new THREE.BoxGeometry(cols * 3.2 + 1, 1, rows * 3.2 + 1), mat(0xf5f4f0, { roughness: .25 }), 0, .5, 0));
  const wells = [];
  for (let i = 0; i < n; i++) {
    const x = (i % cols - (cols - 1) / 2) * 3.2, z = (Math.floor(i / cols) - (rows - 1) / 2) * 3.2;
    g.add(mesh(new THREE.CircleGeometry(1.15, 24), mat(0xdedcd6, { roughness: .3 }), x, 1.005, z)).children.at(-1).rotation.x = -Math.PI / 2;
    const d = mesh(new THREE.CircleGeometry(.95, 24), liquidMat(0xc9781e, .95), x, 1.02, z); d.rotation.x = -Math.PI / 2; d.visible = false;
    g.add(d); wells.push(d);
  }
  g.wells = wells;
  g.setWell = (i, c) => { const w = wells[i]; if (!w) return; w.visible = c != null; if (c != null) w.material.color.set(c); };
  return named(shadow(g), "Spotting tile");
}
export function microscope() {
  const g = group();
  const black = mat(0x24262a, { roughness: .35, metalness: .3 }), white = mat(0xe9e6df, { roughness: .4 });
  g.add(mesh(new THREE.BoxGeometry(14, 2, 18), white, 0, 1, 0));
  const arm = mesh(new THREE.BoxGeometry(3, 26, 4), white, 0, 14, -6); arm.rotation.x = .12; g.add(arm);
  g.add(mesh(new THREE.BoxGeometry(11, .8, 10), black, 0, 12, 1));
  g.add(mesh(new THREE.CylinderGeometry(1.4, 1.4, 1, 20), glowMat(0xfff2c8, .8), 0, 12.5, 1));
  const tube = mesh(new THREE.CylinderGeometry(1.5, 1.5, 12, 20), white, 0, 25, 0); tube.rotation.x = .45; g.add(tube);
  const ep = mesh(new THREE.CylinderGeometry(1.1, 1.1, 3, 20), black, 0, 31, -2.7); ep.rotation.x = .45; g.add(ep);
  const turret = group(); turret.position.set(0, 19, 1.2);
  turret.add(mesh(new THREE.CylinderGeometry(3, 3, 1.2, 24), black));
  [[0, 3.2, 0x7a1f1f], [2.1, 4.2, 0xd7b334], [-2.1, 5.2, 0x2f5fd0]].forEach(([x, l, c]) => turret.add(mesh(new THREE.CylinderGeometry(.7, .45, l, 16), metalMat(0xd0d4d9), x * .8, -l / 2 - .5, x * .1)).children.at(-1).add(mesh(new THREE.TorusGeometry(.72, .12, 6, 16), mat(c), 0, l / 4, 0)));
  g.add(turret);
  [-1, 1].forEach(s => g.add(mesh(new THREE.CylinderGeometry(2, 2, 1, 20), black, s * 4, 9, -5)).children.at(-1).rotation.z = Math.PI / 2);
  const slide = mesh(new THREE.BoxGeometry(7.5, .15, 2.5), glassMat(), 0, 12.5, 1); g.add(slide);
  g.turret = turret; g.knobs = g.children.filter(m => m.geometry?.parameters?.radiusTop === 2 && m.geometry.parameters.height === 1);
  return named(shadow(g), "Light microscope");
}
export function plant(o = {}) {
  const g = group(), green = mat(0x3e8b3a, { roughness: .6 });
  const n = o.stems || 7, h = o.h || 10;
  for (let i = 0; i < n; i++) {
    const s = group(); const len = h * (.7 + Math.random() * .5);
    s.add(mesh(new THREE.CylinderGeometry(.12, .18, len, 6), green, 0, len / 2, 0));
    for (let j = 1; j < 6; j++) { const leaf = mesh(new THREE.SphereGeometry(.7, 8, 6), green, (j % 2 ? .5 : -.5), len * j / 6, 0); leaf.scale.set(1.2, .25, .6); s.add(leaf); }
    s.position.set((Math.random() - .5) * (o.spread || 1.2), 0, (Math.random() - .5) * (o.spread || 1.2)); s.rotation.z = (Math.random() - .5) * .3;
    g.add(s);
  }
  return g;
}
export function seedlings(o = {}) {
  const g = group(), dish = mesh(new THREE.CylinderGeometry(4.5, 4.2, 1.2, 30), mat(0x6b4a2f, { roughness: 1 }), 0, .6, 0);
  g.add(dish);
  const stems = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 1 + (i % 3) * 1.1, s = group();
    const stem = mesh(new THREE.CylinderGeometry(.1, .12, 1, 6), mat(0xb9d77d), 0, .5, 0); s.add(stem);
    const tip = group(mesh(new THREE.SphereGeometry(.35, 8, 6), mat(0x8fbf4a), .25, 0, 0), mesh(new THREE.SphereGeometry(.35, 8, 6), mat(0x8fbf4a), -.25, 0, 0)); tip.children.forEach(m => m.scale.set(1, .4, .7)); s.add(tip);
    s.position.set(Math.cos(a) * r, 1.2, Math.sin(a) * r); g.add(s); stems.push({ s, stem, tip, k: .85 + Math.random() * .3 });
  }
  g.grow = (h, bend = 0, colour = 0xb9d77d) => stems.forEach(({ s, stem, tip, k }) => {
    const L = Math.max(.1, h * k); stem.scale.y = L; stem.position.y = L / 2; tip.position.y = L; s.rotation.z = bend * k; stem.material.color.set(colour); tip.children.forEach(m => m.material.color.set(colour === 0xe8df8a ? 0xe8df8a : 0x8fbf4a));
  });
  g.grow(.1);
  return shadow(g);
}

/* ---------- physics ---------- */
export function spring(len = 10, o = {}) {
  const turns = o.turns || 22, r = o.r || 1.1;
  const pts = []; for (let i = 0; i <= turns * 16; i++) { const t = i / (turns * 16); pts.push(V3(Math.cos(t * turns * Math.PI * 2) * r, -t, Math.sin(t * turns * Math.PI * 2) * r)); }
  const coil = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 16, .09, 6, false), metalMat(0xc0c4ca, .2));
  const g = group(coil);
  g.setLength = L => { coil.scale.y = L; return g; };
  g.setLength(len);
  return named(g, "Spring");
}
export function slottedMasses(n) {
  const g = group(mesh(new THREE.CylinderGeometry(.18, .18, 8, 8), metalMat(0x8d939b), 0, -4, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.8, 1.8, .4, 24), metalMat(0x8d939b), 0, -8, 0));
  for (let i = 0; i < n; i++) g.add(mesh(new THREE.CylinderGeometry(1.8, 1.8, .9, 24), metalMat(0x9b7b3c, .35), 0, -7.3 + i * .95, 0));
  const hook = mesh(new THREE.TorusGeometry(.5, .12, 6, 12, Math.PI * 1.5), metalMat(), 0, .3, 0); g.add(hook);
  return named(shadow(g), "Slotted masses");
}
export function trolley() {
  const g = group(mesh(new THREE.BoxGeometry(16, 3, 9), mat(0x2f6bb3, { roughness: .4 }), 0, 3, 0));
  g.add(mesh(new THREE.BoxGeometry(14, .4, 7), mat(0x1d2f4a), 0, 4.7, 0));
  [[-5.5, 4.6], [5.5, 4.6], [-5.5, -4.6], [5.5, -4.6]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(1.5, 1.5, 1, 20), mat(0x151515), x, 1.5, z); w.rotation.x = Math.PI / 2; g.add(w); });
  const card = mesh(new THREE.BoxGeometry(5, 4, .2), mat(0x111111), 0, 6.8, 0); g.add(card);
  return named(shadow(g), "Trolley");
}
export function lightGate() {
  const g = group(), m = mat(0x222429, { roughness: .4 });
  g.add(mesh(new THREE.BoxGeometry(2, 14, 2), m, 0, 7, -6.5), mesh(new THREE.BoxGeometry(2, 14, 2), m, 0, 7, 6.5), mesh(new THREE.BoxGeometry(2, 2, 15), m, 0, 14, 0));
  const beam = mesh(new THREE.CylinderGeometry(.05, .05, 13, 6), glowMat(0xff3333, .7), 0, 8, 0); beam.rotation.x = Math.PI / 2; g.add(beam);
  return named(shadow(g), "Light gate");
}
export function block(w, h, d, color, o = {}) { return shadow(group(mesh(new THREE.BoxGeometry(w, h, d), o.glass ? glassMat() : mat(color, o), 0, h / 2, 0))); }
export function ray(S, from, to, color = 0xff3b30) {
  const geo = new THREE.BufferGeometry();
  const line = new THREE.Mesh(new THREE.CylinderGeometry(.12, .12, 1, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .95 }));
  line.set = (a, b) => { const A = V3(...a), B = V3(...b), d = B.clone().sub(A); line.position.copy(A).addScaledVector(d, .5); line.scale.set(1, d.length(), 1); line.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  line.set(from, to); geo.dispose();
  return line;
}

/* A test-tube rack: a top shelf with the tubes through it and a base, so the bottoms of the tubes show */
export function rack(w = 24, d = 5) {
  const wood = woodMat(0xb08458);
  const g = group(mesh(new THREE.BoxGeometry(w, .8, d), wood, 0, 10, 0), mesh(new THREE.BoxGeometry(w, .6, d), wood, 0, .3, 0),
    mesh(new THREE.BoxGeometry(.8, 10, d), wood, -w / 2 + .4, 5, 0), mesh(new THREE.BoxGeometry(.8, 10, d), wood, w / 2 - .4, 5, 0));
  return named(shadow(g), "Test-tube rack");
}
