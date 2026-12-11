/* Orbit: extra settings (reading, motion, dock and behaviour).
   Loaded in <head> so choices apply before the page draws. Works with the app's
   own settings: everything lives in the same "orbit-prefs" store, and the
   Settings page's buttons use the same data-pref / data-val pattern.
   One theme: Obsidian (deep black and light grey). There are no colour, accent or layout settings. */
(function () {
  "use strict";
  const KEY = "orbit-prefs", root = document.documentElement;

  /* ---------- fonts: the default plus two made for easier reading ---------- */
  const FONTS = {
    default: { name: "Default", desc: "Geist", d: "Geist" },
    lexend: { name: "Easy reading", desc: "Lexend, built for reading speed", d: "Lexend", q: "family=Lexend:wght@300;400;500;600;700" },
    atkinson: { name: "Hyperlegible", desc: "Atkinson, clear letter shapes", d: "Atkinson Hyperlegible", q: "family=Atkinson+Hyperlegible:wght@400;700" },
  };
  window.ORBIT_FONTS = FONTS;
  /* Every font is declared in fonts.css (kept on this site); a font's file only
     downloads once the page uses it, so there's nothing to load here. */
  function loadFont() {}

  /* ---------- the extra settings ---------- */
  // Dock names: under the icons on touch screens (no hover there), on hover with a mouse
  const NAMES_DEFAULT = matchMedia("(hover: none)").matches ? "below" : "hover";
  const DEFAULTS = { ui: "nova", novatheme: "aurora", novafx: "full", palette: "obsidian", dockopen: "line", dockshow: "always", docknames: NAMES_DEFAULT, bold: "off", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", start: "home", keys: "on" };
  // Saved as <html data-*> so the styles can follow them (left off when default)
  const ATTRS = { palette: "stone", dockopen: "line", dockshow: "tap", bold: "off", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", keys: "on" };
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  // The dock now stays on screen by default: switch everyone over once (they can turn it back in Settings)
  try { const p = read(); if (!p.dockv) { p.dockshow = "always"; p.dockv = 2; localStorage.setItem(KEY, JSON.stringify(p)); } } catch (e) {}

  // Nova's colour palettes (the colours themselves are in nova.css)
  const NOVA_THEMES = { aurora: "Aurora", nebula: "Nebula", solar: "Solar flare", ocean: "Deep ocean", synth: "Synthwave", eclipse: "Eclipse" };
  window.ORBIT_NOVA_THEMES = NOVA_THEMES;
  window.orbitApplyExtras = function (p) {
    p = p || read();
    p.palette = "obsidian"; // the only theme
    if (FONTS[p.font] && FONTS[p.font].q) { root.dataset.font = p.font; loadFont(p.font); } else root.removeAttribute("data-font");
    // One look: flat, still and simple
    p.fx3d = "off";
    root.dataset.style = "basic";
    root.dataset.docknames = p.docknames === "below" || p.docknames === "hover" ? p.docknames : NAMES_DEFAULT;
    Object.entries(ATTRS).forEach(([k, def]) => {
      const v = p[k] || def;
      if (v === def) root.removeAttribute("data-" + k); else root.setAttribute("data-" + k, v);
    });
    // Interface: Nova, or Original (no attribute at all, so the page is exactly as it was)
    if (p.ui === "original") ["data-ui", "data-nvtheme", "data-nvfx"].forEach(a => root.removeAttribute(a));
    else {
      root.dataset.ui = "nova";
      root.dataset.nvtheme = NOVA_THEMES[p.novatheme] ? p.novatheme : "aurora";
      root.dataset.nvfx = p.novafx === "calm" ? "calm" : "full";
    }
  };
  window.orbitApplyExtras();

  // Start page: where the app opens when you go to the site with no page chosen
  try {
    const p = read(), start = p.start || "home";
    if (!location.hash && /\/(index\.html)?$/.test(location.pathname)) {
      const want = start === "last" ? localStorage.getItem("orbit-last-page") : start;
      if (want && want !== "home" && /^[a-z-]+$/.test(want)) history.replaceState(null, "", "#" + want);
    }
  } catch (e) {}
  addEventListener("hashchange", () => { try { const h = (location.hash || "").slice(1); if (/^[a-z-]+$/.test(h)) localStorage.setItem("orbit-last-page", h); } catch (e) {} });

  // Keyboard shortcuts can be switched off (typing in boxes always works)
  addEventListener("keydown", e => {
    if (root.dataset.keys !== "off") return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
    const single = e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
    const cmdK = (e.ctrlKey || e.metaKey) && /^k$/i.test(e.key);
    if (single || cmdK) e.stopImmediatePropagation();
  }, true);

  /* ---------- Settings page ---------- */
  const PAGES = [["home", "Home"], ["last", "Where I left off"], ["study-log", "Study log"], ["calendar", "Calendar"], ["exams", "Exams"], ["social", "Social"]];

  const chips = (key, opts) => `<div class="chips">${opts.map(([v, l]) => `<button type="button" class="chip" data-pref="${key}" data-val="${v}" aria-pressed="false">${l}</button>`).join("")}</div>`;
  const group = (title, body, hint) => `<div class="pref-group pp-x"><h3>${title}</h3>${body}${hint ? `<p class="pref-hint">${hint}</p>` : ""}</div>`;

  function build() {
    const sheet = document.querySelector("#prefs .prefs-sheet");
    if (!sheet || sheet.dataset.ppDone || typeof prefs === "undefined") return;
    sheet.dataset.ppDone = "1";
    Object.entries(DEFAULTS).forEach(([k, v]) => { if (!(k in prefs)) prefs[k] = v; });

    const groups = [...sheet.querySelectorAll(".pref-group")];
    const byTitle = t => groups.find(g => (g.querySelector("h3")?.textContent || "").trim() === t);
    const gSize = byTitle("Text size"), gMotion = byTitle("Motion");

    const add = html => sheet.insertAdjacentHTML("beforeend", html);
    add(group("Interface",
      `<div class="pp-opener nv-pick">
        <button type="button" class="pp-op" data-pref="ui" data-val="nova" aria-pressed="false"><span class="pp-op-pic nv-pic-nova" aria-hidden="true"><i></i><i></i><i></i></span><b>Nova</b><span>The new look: colour, motion and a Home dashboard</span></button>
        <button type="button" class="pp-op" data-pref="ui" data-val="original" aria-pressed="false"><span class="pp-op-pic nv-pic-orig" aria-hidden="true"><i class="bar"></i></span><b>Original</b><span>Orbit exactly as it was before Nova</span></button>
      </div>`,
      "Switch whenever you like. Nothing you've saved changes, only how Orbit looks."));
    add(`<div class="pref-group pp-x nv-only"><h3>Nova colours</h3><div class="nv-swatches">${Object.entries(NOVA_THEMES).map(([k, n]) => `<button type="button" class="nv-sw" data-pref="novatheme" data-val="${k}" data-t="${k}" aria-pressed="false"><i aria-hidden="true"></i>${n}</button>`).join("")}</div><p class="pref-hint">Each palette repaints the whole of Nova: the sky, cards, buttons, the dock and the solar system.</p></div>`);
    add(group("Nova effects", chips("novafx", [["full", "Full"], ["calm", "Calm"]]), "Calm keeps the colours but turns off the cursor ring, sparks, light curtains, warp jumps and spinning edges.").replace('pp-x"', 'pp-x nv-only"'));
    add(group("Dock opener",
      `<div class="pp-opener">
        <button type="button" class="pp-op" data-pref="dockopen" data-val="line" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="line"></i></span><b>Line</b><span>A thin line at the bottom of the screen</span></button>
        <button type="button" class="pp-op" data-pref="dockopen" data-val="button" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="btn"></i></span><b>Button</b><span>A small round button instead</span></button>
      </div>`,
      "Click it to bring up the dock. Press Esc, click away or pick a page to put it away again."));
    add(group("Show the dock",
      `<div class="pp-opener">
        <button type="button" class="pp-op" data-pref="dockshow" data-val="tap" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="line"></i></span><b>When I open it</b><span>Tucked away until you click the opener</span></button>
        <button type="button" class="pp-op" data-pref="dockshow" data-val="always" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="bar"></i></span><b>Always</b><span>Always on screen at the bottom</span></button>
      </div>`,
      "With Always, the dock stays put: Esc and clicking away only close a folder. On a phone it's one row you can swipe along."));
    add(group("Dock names",
      `<div class="pp-opener">
        <button type="button" class="pp-op" data-pref="docknames" data-val="below" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="bar"></i></span><b>Underneath</b><span>Each icon's name always shows under it</span></button>
        <button type="button" class="pp-op" data-pref="docknames" data-val="hover" aria-pressed="false"><span class="pp-op-pic" aria-hidden="true"><i class="line"></i></span><b>On hover</b><span>Names pop up only when you point at an icon (or press it on a touch screen)</span></button>
      </div>`, "On hover keeps the dock smaller."));
    add(group("Font", chips("font", Object.entries(FONTS).map(([k, f]) => [k, f.name])), "Easy reading and Hyperlegible are designed to be easier to read, including with dyslexia."));
    gSize?.insertAdjacentHTML("beforeend", `<div class="pp-sub"><h4>Bold text</h4>${chips("bold", [["off", "Off"], ["on", "On"]])}</div>`);
    add(group("Line spacing", chips("leading", [["tight", "Tight"], ["normal", "Normal"], ["relaxed", "Relaxed"], ["airy", "Extra"]]), "Extra adds space between lines, letters and words."));
    add(group("Contrast", chips("contrast", [["standard", "Standard"], ["high", "High"]]), "Makes faint text and borders stronger."));
    add(group("Rating colours", `${chips("rag", [["classic", "Red, amber, green"], ["cb", "Colour-blind safe"], ["mono", "Shades of one colour"]])}<div class="pp-ragdemo"><span><i class="dot red"></i>Struggled</span><span><i class="dot amber"></i>Getting there</span><span><i class="dot green"></i>Confident</span></div>`, "Colour-blind safe uses orange, yellow and blue."));
    gMotion?.insertAdjacentHTML("afterend", group("Celebrations", chips("celebrate", [["on", "On"], ["off", "Off"]]), "Confetti when you finish quests or find a Golden Apple."));
    add(group("Start page", chips("start", PAGES), "Where Orbit opens when you visit the site."));
    add(group("Keyboard shortcuts", chips("keys", [["on", "On"], ["off", "Off"]]), "Single-key shortcuts like G then H, and / to search. Press ? to see them all."));
    add(group("Ratings from the Vault", `<div class="chips"><button type="button" class="chip" data-vault-rate="on" aria-pressed="true">On</button><button type="button" class="chip" data-vault-rate="off" aria-pressed="false">Off</button></div>`, "When you hand in a Vault paper, your topic ratings change to match your marks: 80% or more is Confident, 50% or more is Getting there, below that is Struggled."));
    add(`<div class="pref-group pp-x"><h3>Reset</h3><button type="button" class="chip" data-pp-reset>Reset all settings</button><p class="pref-hint">Puts every setting back to how it started. Your study data isn’t touched.</p></div>`);

    // Sections, each a grid of cards
    const SECTIONS = [
      ["acct", "You", ["Account"]],
      ["look", "Look", ["Interface", "Nova colours", "Nova effects"]],
      ["dock", "Dock", ["Show the dock", "Dock names", "Dock opener"]],
      ["reading", "Reading", ["Font", "Text size", "Line spacing", "Contrast", "Rating colours"]],
      ["motion", "Motion", ["Motion", "Celebrations"]],
      ["general", "General", ["Start page", "Keyboard shortcuts", "Ratings from the Vault", "Reset"]],
    ];
    const allGroups = [...sheet.querySelectorAll(".pref-group")];
    const titleOf = g => (g.querySelector(":scope > h3")?.textContent || "").trim();
    const used = new Set();
    const sections = SECTIONS.map(([id, title, names]) => {
      const sec = document.createElement("section");
      sec.className = "pp-section"; sec.id = "pp-sec-" + id;
      sec.innerHTML = `<h2 class="pp-sec" tabindex="-1">${title}</h2><div class="pp-grid"></div>`;
      const grid = sec.lastElementChild;
      names.forEach(n => { const g = allGroups.find(x => !used.has(x) && titleOf(x) === n); if (g) { used.add(g); g.classList.toggle("pp-wide", n === "Account"); grid.appendChild(g); } });
      return sec;
    });
    // Anything not listed above still shows, under General
    allGroups.filter(g => !used.has(g)).forEach(g => sections[sections.length - 1].lastElementChild.insertBefore(g, sections[sections.length - 1].lastElementChild.lastElementChild));
    sheet.append(...sections);
    // The account card may arrive after this runs
    new MutationObserver(() => {
      const stray = [...sheet.querySelectorAll(":scope > .pref-group")];
      stray.forEach(g => (titleOf(g) === "Account" ? sections[0] : sections[sections.length - 1]).lastElementChild.appendChild(g));
    }).observe(sheet, { childList: true });

    sheet.addEventListener("click", e => {
      if (!e.target.closest("[data-pp-reset]")) return;
      if (!confirm("Reset all settings?")) return;
      Object.keys(prefs).forEach(k => delete prefs[k]);
      Object.assign(prefs, { size: "m", motion: "auto", fx3d: "off", font: "default" }, DEFAULTS);
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (err) {}
      applyPrefs();
      if (typeof toast === "function") toast("Settings reset.");
    });

    applyPrefs();
  }
  document.addEventListener("DOMContentLoaded", build);
})();
