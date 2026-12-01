/* The Orchard: extra settings (fonts, accent colour, layout, reading and behaviour).
   Loaded in <head> so choices apply before the page draws. Works with the app's
   own settings: everything lives in the same "orchard-prefs" store, and the
   Settings sheet's buttons use the same data-pref / data-val pattern. */
(function () {
  "use strict";
  const KEY = "orchard-prefs", root = document.documentElement;
  const GF = "https://fonts.googleapis.com/css2?";

  /* ---------- fonts ---------- */
  const FONTS = {
    default: { name: "Default", desc: "Geist throughout", d: "Geist" },
    editorial: { name: "Editorial", desc: "Playfair headings, Inter text", d: "Playfair Display", b: "Inter" },
    clean: { name: "Clean", desc: "Inter throughout", d: "Inter" },
    rounded: { name: "Rounded", desc: "Soft and friendly (Nunito)", d: "Nunito", q: "family=Nunito:wght@400;500;600;700" },
    lexend: { name: "Easy reading", desc: "Lexend, built for reading speed", d: "Lexend", q: "family=Lexend:wght@300;400;500;600;700" },
    atkinson: { name: "Hyperlegible", desc: "Atkinson, clear letter shapes", d: "Atkinson Hyperlegible", q: "family=Atkinson+Hyperlegible:wght@400;700" },
    book: { name: "Book", desc: "Literata, made for long reading", d: "Literata", q: "family=Literata:opsz,wght@7..72,400;7..72,500;7..72,600" },
    classic: { name: "Classic", desc: "Garamond headings, Source Sans text", d: "EB Garamond", b: "Source Sans 3", q: "family=EB+Garamond:wght@400;500;600&family=Source+Sans+3:wght@400;500;600;700" },
    modern: { name: "Modern", desc: "DM Serif headings, DM Sans text", d: "DM Serif Display", b: "DM Sans", q: "family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700" },
    geometric: { name: "Geometric", desc: "Outfit, clean circles", d: "Outfit", q: "family=Outfit:wght@300;400;500;600;700" },
    grotesk: { name: "Techy", desc: "Space Grotesk", d: "Space Grotesk", q: "family=Space+Grotesk:wght@400;500;600;700" },
    mono: { name: "Typewriter", desc: "JetBrains Mono throughout", d: "JetBrains Mono", q: "family=JetBrains+Mono:wght@400;500;600;700" },
    notebook: { name: "Notebook", desc: "Handwritten headings (Caveat)", d: "Caveat", b: "Nunito", q: "family=Caveat:wght@500;600;700&family=Nunito:wght@400;500;600;700" },
  };
  window.ORCHARD_FONTS = FONTS;
  function loadFont(key) {
    const f = FONTS[key]; if (!f || !f.q) return;
    const id = "font-" + key;
    if (document.getElementById(id)) return;
    const l = document.createElement("link"); l.rel = "stylesheet"; l.id = id; l.href = GF + f.q + "&display=swap";
    document.head.appendChild(l);
  }

  /* ---------- the extra settings ---------- */
  const DEFAULTS = { layout: "default", subj: "default", sidehover: "off", style: "glow", depth: "on", accent: "theme", bold: "off", radius: "default", bg: "grain", density: "default", width: "full", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", start: "home", keys: "on" };
  const ATTRS = { layout: "default", subj: "default", sidehover: "off", depth: "on", accent: "theme", bold: "off", radius: "default", bg: "grain", density: "default", width: "full", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", keys: "on" };
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }

  // Which kind each theme-type theme is (themes.css styles <html data-kind>)
  const THEME_KINDS = {"aurora": "mesh", "sunset": "mesh", "deep-sea": "mesh", "candy": "mesh", "lagoon": "mesh", "synthwave": "neon", "cyber": "neon", "tokyo": "neon", "phosphor": "terminal", "amber-crt": "terminal", "ice-term": "terminal", "brutal": "brutal", "brutal-blue": "brutal", "brutal-night": "brutal", "clay": "clay", "cloud": "clay", "peach-clay": "clay", "clay-night": "clay", "newsprint": "print", "blueprint": "blueprint", "chalkboard": "chalk", "graph": "graph", "spring": "mesh", "summer": "mesh", "autumn": "mesh", "winter": "mesh", "lava": "living", "drift": "living", "prism": "living", "duo-forest": "duo", "duo-ink": "duo", "duo-berry": "duo", "duo-sun": "duo"};
  window.orchardApplyExtras = function (p) {
    p = p || read();
    // The Peek layout became Settings → Sidebar → Hide until hover
    if (p.layout === "peek") { p.layout = "default"; p.sidehover = "on"; }
    const kind = THEME_KINDS[p.theme];
    if (kind) root.dataset.kind = kind; else root.removeAttribute("data-kind");
    if (kind === "terminal" && (!p.font || p.font === "default")) loadFont("mono");
    if (FONTS[p.font] && FONTS[p.font].q) { root.dataset.font = p.font; loadFont(p.font); }
    // One switch for all 3D (the app's older 3D charts follow it too)
    p.fx3d = p.depth === "off" ? "off" : "on";
    // Style: Glow (the homepage look, default) or Basic
    root.dataset.style = p.style === "basic" ? "basic" : "glow";
    if (root.dataset.style === "glow" && (!p.font || p.font === "default") && !document.getElementById("font-glow")) {
      const l = document.createElement("link"); l.rel = "stylesheet"; l.id = "font-glow";
      l.href = GF + "family=Inter+Tight:wght@300;400;500;600;700;800&display=swap"; document.head.appendChild(l);
    }
    Object.entries(ATTRS).forEach(([k, def]) => {
      const v = p[k] || def;
      if (v === def) root.removeAttribute("data-" + k); else root.setAttribute("data-" + k, v);
    });
  };
  window.orchardApplyExtras();

  // Start page: where the app opens when you go to the site with no page chosen
  try {
    const p = read(), start = p.start || "home";
    if (!location.hash && /\/(index\.html)?$/.test(location.pathname)) {
      const want = start === "last" ? localStorage.getItem("orchard-last-page") : start;
      if (want && want !== "home" && /^[a-z-]+$/.test(want)) history.replaceState(null, "", "#" + want);
    }
  } catch (e) {}
  addEventListener("hashchange", () => { try { const h = (location.hash || "").slice(1); if (/^[a-z-]+$/.test(h)) localStorage.setItem("orchard-last-page", h); } catch (e) {} });

  // Keyboard shortcuts can be switched off (typing in boxes always works)
  addEventListener("keydown", e => {
    if (root.dataset.keys !== "off") return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
    const single = e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
    const cmdK = (e.ctrlKey || e.metaKey) && /^k$/i.test(e.key);
    if (single || cmdK) e.stopImmediatePropagation();
  }, true);

  /* ---------- Settings sheet ---------- */
  const THEMES_LIGHT = [
    ["sage", "Sage", "Pale sage with forest green"], ["rose", "Rose Paper", "Blush paper, plum ink"],
    ["lavender", "Lavender", "Soft lilac with violet"], ["apricot", "Apricot", "Warm cream with orange"],
    ["sky", "Sky", "Cool white with blue"], ["paper", "Paper", "Pure white, black ink"],
    ["butter", "Butter", "Soft yellow with mustard"], ["seafoam", "Seafoam", "Misty green with teal"],
    ["terracotta", "Terracotta", "Clay pink with burnt orange"],
  ];
  const THEMES_DARK = [
    ["oak", "Oak", "Pure black and white"], ["midnight", "Midnight", "Deep navy with sky blue"],
    ["forest", "Forest", "Dark pine with fern"], ["plum", "Plum", "Dark purple with orchid"],
    ["ember", "Ember", "Charcoal with glowing orange"], ["slate", "Slate", "Blue-grey and steel"],
    ["navy", "Navy", "Deep navy and white"], ["indigo", "Indigo", "Ink blue with periwinkle"],
    ["rosewood", "Rosewood", "Near-black with blush pink"], ["mint-noir", "Mint Noir", "Black with cool mint"],
  ];
  // Theme types: themes that change more than colour (see themes.css). [label, hint, themes]
  const THEME_GROUPS = [
    ["Gradient", "The whole page in blended colour, with see-through cards on top.", [
      ["aurora", "Aurora", "Northern lights: teal, violet, green"],
      ["sunset", "Sunset", "Plum, coral and rose"],
      ["deep-sea", "Deep Sea", "Navy, ocean blue and cyan"],
      ["candy", "Candy", "Pastel pink, lilac and peach"],
      ["lagoon", "Lagoon", "Pale mint, sky and lime"],
    ]],
    ["Neon", "Glowing edges and lit-up headings on a dark night.", [
      ["synthwave", "Synthwave", "Hot pink and electric cyan"],
      ["cyber", "Cyber", "Acid lime on black"],
      ["tokyo", "Tokyo", "Neon red and violet signs"],
    ]],
    ["Retro terminal", "An old computer screen: monospace text, square corners and scanlines.", [
      ["phosphor", "Phosphor", "Green screen"],
      ["amber-crt", "Amber CRT", "Amber monitor glow"],
      ["ice-term", "Ice Console", "Cold blue console"],
    ]],
    ["Brutalist", "Thick black outlines, hard shadows and flat, loud colour.", [
      ["brutal", "Brutal", "Cream, black lines, orange"],
      ["brutal-blue", "Brutal Blue", "Bold blue and pink"],
      ["brutal-night", "Brutal Night", "Black with yellow and white lines"],
    ]],
    ["Soft clay", "Puffy, pillowy cards that look pressed out of the page.", [
      ["clay", "Clay", "Soft lilac"],
      ["cloud", "Cloud", "Pale blue"],
      ["peach-clay", "Peach Clay", "Warm peach"],
      ["clay-night", "Clay Night", "Dark and squishy"],
    ]],
    ["Paper and board", "Things you write on: newsprint, blueprints, chalkboards and graph paper.", [
      ["newsprint", "Newsprint", "Serif headlines, ruled lines, red ink"],
      ["blueprint", "Blueprint", "White grid on architect blue"],
      ["chalkboard", "Chalkboard", "Chalk on a green board"],
      ["graph", "Graph Paper", "Blue squares on white"],
    ]],
    ["Seasons", "Soft colour washes for each time of year.", [
      ["spring", "Spring", "Blossom pink and new leaves"],
      ["summer", "Summer", "Sunshine and sea"],
      ["autumn", "Autumn", "Maple, rust and bonfire"],
      ["winter", "Winter", "Frost and icy blue"],
    ]],
    ["Living", "The colours slowly drift and change while you work. Still with Reduced motion.", [
      ["lava", "Lava Lamp", "Molten red, orange and magenta"],
      ["drift", "Drift", "Night sky that shifts blue to violet"],
      ["prism", "Prism", "Pastel rainbow on white"],
    ]],
    ["Two-tone", "A bold coloured sidebar next to a light page.", [
      ["duo-forest", "Forest Duo", "Deep green sidebar, cream page"],
      ["duo-ink", "Ink Duo", "Navy sidebar, white page"],
      ["duo-berry", "Berry Duo", "Berry sidebar, blush page"],
      ["duo-sun", "Sun Duo", "Sunflower sidebar, warm page"],
    ]],
  ];
  const ACCENTS = [["theme", "Theme", ""], ["blue", "Blue", "#4f8cff"], ["teal", "Teal", "#22a99a"], ["green", "Green", "#3fae62"], ["lime", "Lime", "#97c03a"], ["amber", "Amber", "#e3a21c"], ["orange", "Orange", "#f07a3a"], ["red", "Red", "#e2504f"], ["pink", "Pink", "#e8559a"], ["purple", "Purple", "#8f63e8"], ["indigo", "Indigo", "#5b66e6"], ["mono", "Mono", "#8a8a8a"]];
  const PAGES = [["home", "Home"], ["last", "Where I left off"], ["study-log", "Study log"], ["calendar", "Calendar"], ["exams", "Exams"], ["longshot", "Long Shot"], ["social", "Social"]];

  const chips = (key, opts) => `<div class="chips">${opts.map(([v, l]) => `<button type="button" class="chip" data-pref="${key}" data-val="${v}" aria-pressed="false">${l}</button>`).join("")}</div>`;
  const group = (id, title, body, hint) => `<div class="pref-group pp-x" id="pp-${id}"><h3>${title}</h3>${body}${hint ? `<p class="pref-hint">${hint}</p>` : ""}</div>`;
  const section = (id, title) => `<h2 class="pp-sec" id="pp-sec-${id}" tabindex="-1">${title}</h2>`;

  function build() {
    const sheet = document.querySelector("#prefs .prefs-sheet");
    if (!sheet || sheet.dataset.ppDone || typeof prefs === "undefined") return;
    sheet.dataset.ppDone = "1";
    Object.entries(DEFAULTS).forEach(([k, v]) => { if (!(k in prefs)) prefs[k] = v; });

    // More themes
    const lists = sheet.querySelectorAll(".theme-cards");
    const card = ([v, n, d]) => `<button type="button" class="theme-card" data-pref="theme" data-val="${v}" aria-pressed="false"><span class="sw sw-${v}"></span><b>${n}</b><span>${d}</span></button>`;
    if (lists[0]) lists[0].insertAdjacentHTML("beforeend", THEMES_LIGHT.map(card).join(""));
    if (lists[1]) lists[1].insertAdjacentHTML("beforeend", THEMES_DARK.map(card).join(""));
    if (lists[1]) lists[1].insertAdjacentHTML("afterend", THEME_GROUPS.map(([label, hint, list]) =>
      `<p class="theme-group-label">${label}</p><p class="pref-hint pp-type-hint">${hint}</p><div class="theme-cards theme-cards-type">${list.map(card).join("")}</div>`).join(""));

    // More fonts (each previewed in its own typeface)
    const fontList = sheet.querySelector(".font-cards");
    if (fontList) fontList.insertAdjacentHTML("beforeend", Object.entries(FONTS).filter(([k]) => FONTS[k].q).map(([k, f]) =>
      `<button type="button" class="font-card" data-pref="font" data-val="${k}" aria-pressed="false"><span class="fc-big" style="font-family:'${f.d}'">Aa</span><b>${f.name}</b><span>${f.desc}</span></button>`).join(""));

    // Find the existing groups so the new ones can sit beside them
    const groups = [...sheet.querySelectorAll(".pref-group")];
    const byTitle = t => groups.find(g => (g.querySelector("h3")?.textContent || "").trim() === t);
    const gTheme = byTitle("Theme"), gFont = byTitle("Font"), gSize = byTitle("Text size"), gMotion = byTitle("Motion"), g3d = byTitle("3D effects"), gSide = byTitle("Sidebar");

    // Appearance
    gTheme?.insertAdjacentHTML("beforebegin", section("look", "Appearance") + group("style", "Style",
      `<div class="pp-styles">
        <button type="button" class="pp-style glow" data-pref="style" data-val="glow" aria-pressed="false"><span class="pp-style-pic" aria-hidden="true"><i></i><i></i><i></i></span><b>Glow</b><span>Glass, light and motion, like the homepage</span></button>
        <button type="button" class="pp-style basic" data-pref="style" data-val="basic" aria-pressed="false"><span class="pp-style-pic" aria-hidden="true"><i></i><i></i><i></i></span><b>Basic</b><span>Flat, simple and still</span></button>
      </div>`));
    gTheme?.insertAdjacentHTML("afterend", group("accent", "Accent colour",
      `<div class="pp-swatches">${ACCENTS.map(([v, l, c]) => `<button type="button" class="pp-sw" data-pref="accent" data-val="${v}" aria-pressed="false" title="${l}" aria-label="${l} accent"${c ? ` style="--c:${c}"` : ""}><i></i><span>${l}</span></button>`).join("")}</div>`,
      "Changes buttons, highlights and links. “Theme” uses the theme’s own colour."));
    gSize?.insertAdjacentHTML("beforeend", `<div class="pp-sub"><h4>Bold text</h4>${chips("bold", [["off", "Off"], ["on", "On"]])}</div>`);
    gSize?.insertAdjacentHTML("afterend",
      group("radius", "Corners", chips("radius", [["sharp", "Sharp"], ["default", "Default"], ["round", "Round"], ["pill", "Extra round"]])) +
      group("bg", "Background", chips("bg", [["plain", "Plain"], ["grain", "Fine grain"], ["dots", "Dots"], ["grid", "Grid"], ["lines", "Ruled paper"], ["glow", "Soft glow"]]), "A subtle texture behind every page."));

    // Layout
    const LAYOUTS = [
      ["default", "Default", "Sidebar on the left, top bar above the page"],
      ["right", "Right sidebar", "The menu sits on the right instead"],
      ["rail", "Icon rail", "A slim strip of icons that opens when you hover"],
      ["float", "Floating", "Sidebar and top bar float as rounded panels"],
      ["top", "Top menu", "No sidebar; the menu runs along the top"],
      ["dock", "Dock", "App icons in a floating bar at the bottom"],
      ["bottom", "Bottom toolbar", "The top bar moves to the bottom of the screen"],
      ["centre", "Centred", "One calm column in the middle of the screen"],
    ];
    const SUBJ_LAYOUTS = [
      ["default", "Default", "Big header, tabs underneath"],
      ["compact", "Compact", "Slim header; the tabs stick to the top as you scroll"],
      ["row", "One row", "Title and tabs side by side in one line"],
      ["side", "Side tabs", "The tabs become a list down the left"],
    ];
    const layout = section("layout", "Layout") +
      group("subj", "Subject pages", `<div class="pp-layouts">${SUBJ_LAYOUTS.map(([v, n, d]) => `<button type="button" class="pp-lay" data-pref="subj" data-val="${v}" aria-pressed="false"><span class="pp-lay-pic" aria-hidden="true"><i class="s"></i><i class="t"></i><i class="m"></i></span><b>${n}</b><span>${d}</span></button>`).join("")}</div>`, "Where a subject’s title and tabs (Topics, Flashcards, Mistakes and so on) go. Compact, One row and Side tabs keep the tabs on screen as you scroll.") +
      group("layout", "Page layout", `<div class="pp-layouts">${LAYOUTS.map(([v, n, d]) => `<button type="button" class="pp-lay" data-pref="layout" data-val="${v}" aria-pressed="false"><span class="pp-lay-pic" aria-hidden="true"><i class="s"></i><i class="t"></i><i class="m"></i></span><b>${n}</b><span>${d}</span></button>`).join("")}</div>`, "How the whole site is arranged on a computer or iPad. Phones keep their own layout.") +
      group("density", "Density", chips("density", [["compact", "Compact"], ["default", "Comfortable"], ["spacious", "Spacious"]]), "How much space there is around cards, lists and buttons.") +
      group("width", "Content width", chips("width", [["full", "Use the full screen"], ["comfortable", "Comfortable"], ["narrow", "Narrow"]]), "On wide screens, keep pages narrower and centred for easier reading.");
    sheet.querySelector("#pp-bg")?.insertAdjacentHTML("afterend", layout);

    // Reading and accessibility
    gMotion?.insertAdjacentHTML("beforebegin", section("reading", "Reading and accessibility") +
      group("leading", "Line spacing", chips("leading", [["tight", "Tight"], ["normal", "Normal"], ["relaxed", "Relaxed"], ["airy", "Extra (dyslexia friendly)"]]), "Extra adds space between lines, letters and words. Try it with the Easy reading or Hyperlegible font.") +
      group("contrast", "Contrast", chips("contrast", [["standard", "Standard"], ["high", "High"]]), "Makes faint text and borders stronger.") +
      group("rag", "Rating colours", `${chips("rag", [["classic", "Red, amber, green"], ["cb", "Colour-blind safe"], ["mono", "Shades of one colour"]])}<div class="pp-ragdemo"><span><i class="dot red"></i>Struggled</span><span><i class="dot amber"></i>Getting there</span><span><i class="dot green"></i>Confident</span></div>`, "Colour-blind safe uses orange, yellow and blue, which stay distinct with the common types of colour blindness."));
    if (g3d) {
      g3d.querySelectorAll('[data-pref="fx3d"]').forEach(b => { b.dataset.pref = "depth"; });
      const hint = g3d.querySelector(".pref-hint");
      if (hint) hint.textContent = "Cards that tilt towards your pointer, pages that swing into view, the moving 3D floor and orbiting rings behind the page, and charts drawn in perspective. Off, or Reduced motion, keeps everything flat and still.";
    }
    g3d?.insertAdjacentHTML("afterend", group("celebrate", "Celebrations", chips("celebrate", [["on", "On"], ["off", "Off"]]), "Confetti and sparkles when you finish quests or find a Golden Apple."));

    // General
    gSide?.insertAdjacentHTML("beforebegin", section("general", "General") +
      group("start", "Start page", chips("start", PAGES), "Where The Orchard opens when you visit the site.") +
      group("keys", "Keyboard shortcuts", chips("keys", [["on", "On"], ["off", "Off"]]), "Single-key shortcuts like G then H, and / to search. Press ? to see them all.") +
      group("vaultrate", "Ratings from the Vault", `<div class="chips"><button type="button" class="chip" data-vault-rate="on" aria-pressed="true">On</button><button type="button" class="chip" data-vault-rate="off" aria-pressed="false">Off</button></div>`, "When you hand in a Vault paper, your red, amber and green topic ratings change to match your marks: 80% or more is Confident, 50% or more is Getting there, below that is Struggled. Saved to your account."));
    gSide?.querySelector("h3")?.insertAdjacentHTML("afterend", `<div class="pp-sub" style="margin:0 0 14px"><h4>Hide until hover</h4>${chips("sidehover", [["off", "Off"], ["on", "On"]])}<p class="pref-hint">On: the sidebar tucks away off the edge of the screen and slides out when you move the pointer there, so pages get the full width. Works with the Default, Right sidebar, Floating, Centred and Bottom toolbar layouts.</p></div>`);
    gSide?.insertAdjacentHTML("afterend", `<div class="pref-group pp-x"><h3>Reset</h3><button type="button" class="chip" data-pp-reset>Reset all settings to default</button><p class="pref-hint">Puts every setting on this page back to how it started. Your study data isn’t touched.</p></div>`);

    // Organise everything into sections, each a grid of cards (two or more columns on wide screens)
    const SECTIONS = [
      ["look", "Appearance", "Appearance", ["Style", "Theme", "Accent colour", "Font", "Text size", "Corners", "Background"]],
      ["layout", "Layout", "Layout", ["Page layout", "Subject pages", "Sidebar", "Density", "Content width", "iPad mode"]],
      ["reading", "Reading", "Reading and accessibility", ["Line spacing", "Contrast", "Rating colours"]],
      ["motion", "Motion", "Motion and effects", ["Motion", "3D effects", "Celebrations"]],
      ["general", "General", "General", ["Start page", "Keyboard shortcuts", "Ratings from the Vault", "Reset"]],
      ["acct", "Account", "Account", ["Account"]],
    ];
    const WIDE = new Set(["Style", "Theme", "Accent colour", "Font", "Page layout", "Subject pages", "Account"]);
    const allGroups = [...sheet.querySelectorAll(".pref-group")];
    const titleOf = g => (g.querySelector(":scope > h3")?.textContent || "").trim();
    sheet.querySelectorAll(".pp-sec").forEach(h => h.remove());
    const used = new Set();
    const sections = SECTIONS.map(([id, , title, names]) => {
      const sec = document.createElement("section");
      sec.className = "pp-section"; sec.id = "pp-sec-" + id;
      sec.innerHTML = `<h2 class="pp-sec" tabindex="-1">${title}</h2><div class="pp-grid"></div>`;
      const grid = sec.lastElementChild;
      names.forEach(n => { const g = allGroups.find(x => !used.has(x) && titleOf(x) === n); if (g) { used.add(g); g.classList.toggle("pp-wide", WIDE.has(n)); grid.appendChild(g); } });
      return sec;
    });
    // Anything not listed above still shows, under General
    allGroups.filter(g => !used.has(g)).forEach(g => sections[4].lastElementChild.insertBefore(g, sections[4].lastElementChild.lastElementChild));
    sheet.append(...sections);

    // Section tabs: along the top, or down the left on wide screens
    const head = sheet.querySelector(".prefs-head");
    if (head) {
      head.insertAdjacentHTML("afterend", `<nav class="pp-tabs" aria-label="Settings sections">${SECTIONS.map(([id, l]) => `<button type="button" data-pp-go="${id}">${l}</button>`).join("")}</nav>`);
    }
    const tabsEl = sheet.querySelector(".pp-tabs");
    const sideTabs = () => tabsEl && getComputedStyle(tabsEl).flexDirection === "column";
    const markTab = () => {
      if (!tabsEl || !sheet.closest(".prefs-page") || document.getElementById("prefs")?.hidden) return;
      const line = (document.querySelector(".topbar")?.offsetHeight || 0) + (sideTabs() ? 0 : tabsEl.offsetHeight) + 60;
      let cur = sections[0];
      sections.forEach(sec => { if (sec.getBoundingClientRect().top <= line) cur = sec; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = sections[sections.length - 1];
      tabsEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", String("pp-sec-" + b.dataset.ppGo === cur.id)));
    };
    addEventListener("scroll", () => requestAnimationFrame(markTab), { passive: true });
    addEventListener("hashchange", () => setTimeout(markTab, 50));
    setTimeout(markTab, 300);
    sheet.addEventListener("click", e => {
      const go = e.target.closest("[data-pp-go]");
      if (go) {
        const id = go.dataset.ppGo, el = document.getElementById("pp-sec-" + id);
        if (el) {
          const behavior = root.classList.contains("reduce-motion") ? "auto" : "smooth", tabs = sideTabs() ? 0 : (tabsEl?.offsetHeight || 0);
          if (sheet.closest(".prefs-page")) {
            // Settings page: the page scrolls, under the fixed header
            const head = document.querySelector(".topbar")?.offsetHeight || 0;
            window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - head - tabs - 18, behavior });
          } else sheet.scrollTo({ top: el.offsetTop - tabs - 18, behavior });
        }
        return;
      }
      if (e.target.closest("[data-pp-reset]")) {
        if (!confirm("Reset all settings to default?")) return;
        Object.keys(prefs).forEach(k => delete prefs[k]);
        Object.assign(prefs, { theme: "olive-noir", size: "m", motion: "auto", fx3d: "off", font: "default", ipad: "on", sidebar: "standard" }, DEFAULTS);
        try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (err) {}
        applyPrefs();
        if (typeof toast === "function") toast("Settings reset.");
      }
    });
    // Load a tiny "Aa" preview of every font when the sheet opens
    const preview = () => {
      if (document.getElementById("font-previews")) return;
      const fams = Object.values(FONTS).filter(f => f.q).map(f => f.q).join("&");
      const l = document.createElement("link"); l.rel = "stylesheet"; l.id = "font-previews"; l.href = GF + fams + "&text=Aa&display=swap";
      document.head.appendChild(l);
    };
    document.getElementById("prefs-btn")?.addEventListener("click", preview);
    new MutationObserver(() => { if (!document.getElementById("prefs").hidden) preview(); }).observe(document.getElementById("prefs"), { attributes: true, attributeFilter: ["hidden"] });

    applyPrefs();
  }
  document.addEventListener("DOMContentLoaded", build);
  // Menu links get a tooltip with their name, for layouts that show only icons
  document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("nav");
    if (!nav) return;
    const label = () => nav.querySelectorAll("a").forEach(a => { const t = a.querySelector("span")?.textContent.trim(); if (t && a.title !== t) a.title = t; });
    label(); new MutationObserver(label).observe(nav, { childList: true, subtree: true });
  });
})();
