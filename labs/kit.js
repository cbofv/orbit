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

/* ---------- the room ---------- */
export function bench(S, o = {}) {
  const w = o.w || 170, d = o.d || 90;
  const top = mesh(new THREE.BoxGeometry(w, 4, d), mat(o.color || 0x2b2723, { roughness: .82 }), 0, -2, 0);
  top.receiveShadow = true;
  const edge = mesh(new THREE.BoxGeometry(w + .6, 1, d + .6), mat(0x16130f, { roughness: .6 }), 0, -4.4, 0);
  const g = group(top, edge);
  const floor = mesh(new THREE.PlaneGeometry(1200, 1200), mat(0x141210, { roughness: 1 }), 0, -92, 0);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor);
  const cab = mesh(new THREE.BoxGeometry(w - 6, 86, d - 8), mat(0x34302b, { roughness: .9 }), 0, -48, -2);
  g.add(cab);
  S.add(g);
  return g;
}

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
export const beaker = (o = {}) => { const r = o.r || 4, h = o.h || 9; return vessel([[.001, 0], [r, 0], [r, h], [r + .35, h + .3]], Object.assign({ bottom: .3 }, o)); };
export const testTube = (o = {}) => vessel(tubeProf(o.r || 1, o.h || 12), Object.assign({ bottom: 0, wall: .15 }, o));
export const boilingTube = (o = {}) => vessel(tubeProf(o.r || 1.4, o.h || 15), Object.assign({ bottom: 0, wall: .15 }, o));
export const flask = (o = {}) => { const r = o.r || 5, h = o.h || 13, n = o.neck || 1.4;
  return vessel([[.001, 0], [r, 0], [r, .6], [n, h * .68], [n, h], [n + .3, h + .2]], Object.assign({ bottom: .3 }, o)); };
export const cylinder = (o = {}) => { const r = o.r || 1.6, h = o.h || 24;
  const v = vessel([[.001, 1], [r, 1], [r, h], [r + .35, h + .3]], Object.assign({ bottom: 1.3 }, o));
  v.add(mesh(new THREE.CylinderGeometry(r + 1.5, r + 1.8, 1, 6), glassMat(), 0, .5, 0));
  return v; };
export const basin = (o = {}) => { const r = o.r || 5;
  return vessel([[.001, 0], [r * .55, .2], [r * .85, 1], [r, 2.6], [r + .2, 2.8]], Object.assign({ material: mat(0xf1ede6, { roughness: .3, side: THREE.DoubleSide }), bottom: .2, wall: .2 }, o)); };
export const cup = (o = {}) => { const r = o.r || 3.6, h = o.h || 9;
  const c = vessel([[.001, 0], [r * .78, 0], [r, h], [r + .25, h + .2]], Object.assign({ material: mat(0xf7f6f2, { roughness: .95, side: THREE.DoubleSide }), bottom: .4, wall: .4 }, o));
  return c; };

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
  return shadow(g);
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
  return shadow(g);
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
  return shadow(g);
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
  return shadow(g);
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
  return g;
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
  return shadow(g);
}
export function balance(o = {}) {
  const g = meter({ w: 14, h: 4, d: 16, color: 0xe7e4dc, unit: "g", text: "0.00" });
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
  return shadow(group(r));
}
export function stopclock() {
  const g = meter({ w: 6, h: 2, d: 6, color: 0x2c2f33, text: "0.0", unit: "s" });
  return g;
}

/* ---------- electrics ---------- */
export function powerPack() {
  const g = group(mesh(new THREE.BoxGeometry(16, 8, 11), mat(0x3a3d42, { roughness: .45 }), 0, 4, 0));
  const face = canvasTex(256, 128, (c, W, H) => { c.fillStyle = "#3a3d42"; c.fillRect(0, 0, W, H); c.fillStyle = "#ddd"; c.font = "bold 22px Inter, sans-serif"; c.fillText("POWER SUPPLY 0–12 V", 14, 30);
    c.beginPath(); c.arc(70, 82, 26, 0, 7); c.fillStyle = "#222"; c.fill(); c.fillStyle = "#d33"; c.beginPath(); c.arc(170, 82, 10, 0, 7); c.fill(); c.fillStyle = "#222"; c.beginPath(); c.arc(220, 82, 10, 0, 7); c.fill(); });
  g.add(mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: face.tex }), 0, 4, 5.52));
  return shadow(g);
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
  return g;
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
  return shadow(g);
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
  return g;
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
  return shadow(g);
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
  g.turret = turret;
  return shadow(g);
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
  return g;
}
export function slottedMasses(n) {
  const g = group(mesh(new THREE.CylinderGeometry(.18, .18, 8, 8), metalMat(0x8d939b), 0, -4, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.8, 1.8, .4, 24), metalMat(0x8d939b), 0, -8, 0));
  for (let i = 0; i < n; i++) g.add(mesh(new THREE.CylinderGeometry(1.8, 1.8, .9, 24), metalMat(0x9b7b3c, .35), 0, -7.3 + i * .95, 0));
  const hook = mesh(new THREE.TorusGeometry(.5, .12, 6, 12, Math.PI * 1.5), metalMat(), 0, .3, 0); g.add(hook);
  return shadow(g);
}
export function trolley() {
  const g = group(mesh(new THREE.BoxGeometry(16, 3, 9), mat(0x2f6bb3, { roughness: .4 }), 0, 3, 0));
  g.add(mesh(new THREE.BoxGeometry(14, .4, 7), mat(0x1d2f4a), 0, 4.7, 0));
  [[-5.5, 4.6], [5.5, 4.6], [-5.5, -4.6], [5.5, -4.6]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(1.5, 1.5, 1, 20), mat(0x151515), x, 1.5, z); w.rotation.x = Math.PI / 2; g.add(w); });
  const card = mesh(new THREE.BoxGeometry(5, 4, .2), mat(0x111111), 0, 6.8, 0); g.add(card);
  return shadow(g);
}
export function lightGate() {
  const g = group(), m = mat(0x222429, { roughness: .4 });
  g.add(mesh(new THREE.BoxGeometry(2, 14, 2), m, 0, 7, -6.5), mesh(new THREE.BoxGeometry(2, 14, 2), m, 0, 7, 6.5), mesh(new THREE.BoxGeometry(2, 2, 15), m, 0, 14, 0));
  const beam = mesh(new THREE.CylinderGeometry(.05, .05, 13, 6), glowMat(0xff3333, .7), 0, 8, 0); beam.rotation.x = Math.PI / 2; g.add(beam);
  return shadow(g);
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
  const wood = mat(0x8a6a48, { roughness: .8 });
  const g = group(mesh(new THREE.BoxGeometry(w, .8, d), wood, 0, 10, 0), mesh(new THREE.BoxGeometry(w, .6, d), wood, 0, .3, 0),
    mesh(new THREE.BoxGeometry(.8, 10, d), wood, -w / 2 + .4, 5, 0), mesh(new THREE.BoxGeometry(.8, 10, d), wood, w / 2 - .4, 5, 0));
  return shadow(g);
}
