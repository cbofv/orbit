/* Orbit: extra settings (reading, motion and behaviour).
   Loaded in <head> so choices apply before the page draws. Works with the app's
   own settings: everything lives in the same "orbit-prefs" store, and the
   Settings page's buttons use the same data-pref / data-val pattern.
   One look, Glass (glass.css, glass.js): the old Original look has been removed. */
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
  const DEFAULTS = { logo: "on", revisionMode: "off", revisionMinutes: "20", sky: "Day", density:"spacious", dailyGoal:"auto", quiet: "off", bold: "off", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", start: "home", keys: "on" };
  // Saved as <html data-*> so the styles can follow them (left off when default)
  const ATTRS = { logo: "on", bold: "off", leading: "normal", contrast: "standard", rag: "classic", celebrate: "on", keys: "on" };
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } }
  // Settings from the old Original look and its dock are gone: tidy them out of saved settings once
  try { const p = read(); if (["ui", "dockopen", "dockshow", "docknames", "dockv"].some(k => k in p)) { ["ui", "dockopen", "dockshow", "docknames", "dockv"].forEach(k => delete p[k]); localStorage.setItem(KEY, JSON.stringify(p)); } } catch (e) {}

  // Keep the appearance choices saved by earlier versions of Studio.
  try {
    const old = JSON.parse(localStorage.getItem("studio-look"));
    if (old) {
      const current = read();
      current.sky ??= old.sky || "Day";
      current.quiet ??= old.quiet ? "on" : "off";
      localStorage.setItem(KEY, JSON.stringify(current));
      localStorage.removeItem("studio-look");
    }
  } catch {}
  window.orbitApplyExtras = function (p) {

    p = p || read();
    root.dataset.sky = p.sky === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "Midnight" : "Day") : p.sky || "Day";
    root.dataset.density = p.density || "spacious";
    document.body?.classList.toggle("quiet-study", p.quiet === "on");
    const restore = document.getElementById("exit-quiet");
    if (restore) restore.hidden = p.quiet !== "on";
    root.dataset.ui = "glass"; root.dataset.palette = "glass"; root.dataset.tone = "paper";
    if (FONTS[p.font] && FONTS[p.font].q) { root.dataset.font = p.font; loadFont(p.font); } else root.removeAttribute("data-font");
    // One look: flat, still and simple
    p.fx3d = "off";
    root.dataset.style = "basic";
    Object.entries(ATTRS).forEach(([k, def]) => {
      const v = p[k] || def;
      if (v === def) root.removeAttribute("data-" + k); else root.setAttribute("data-" + k, v);
    });
    // Ratings in the traffic-light colours of a Mac window (prefs.css), unless another set was chosen
    if ((p.rag || "classic") === "classic") root.setAttribute("data-rag", "classic");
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
  const PAGES = [["home", "Home"], ["last", "Where I left off"], ["study-log", "Study log"], ["calendar", "Calendar"], ["exams", "Exams"]];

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
    add(group("Font", chips("font", Object.entries(FONTS).map(([k, f]) => [k, f.name])), "Easy reading and Hyperlegible are designed to be easier to read, including with dyslexia."));
    gSize?.insertAdjacentHTML("beforeend", `<div class="pp-sub"><h4>Bold text</h4>${chips("bold", [["off", "Off"], ["on", "On"]])}</div>`);
    add(group("Line spacing", chips("leading", [["tight", "Tight"], ["normal", "Normal"], ["relaxed", "Relaxed"], ["airy", "Extra"]]), "Extra adds space between lines, letters and words."));
    add(group("Contrast", chips("contrast", [["standard", "Standard"], ["high", "High"]]), "Makes faint text and borders stronger."));
    add(group("Spacing", chips("density",[["spacious","Spacious"],["compact","Compact"]])));
    add(group("Daily goal", chips("dailyGoal",[["auto","From weekly goal"],...["15","30","45","60","90","120"].map(n=>[n,n+" min"])])));
    add(group("Wallpaper", chips("sky", [["auto","Automatic"], ["Day","Day"], ["Aurora","Aurora"], ["Midnight","Midnight"]])));
    add(group("Distraction-free study", chips("quiet", [["off","Off"], ["on","On"]]), "Hide navigation and quick tools. Select Show navigation to bring them back."));
    const restore = document.createElement("button");
    restore.id = "exit-quiet";
    restore.hidden = true;
    restore.textContent = "Show navigation";
    restore.onclick = () => sheet.querySelector('[data-pref="quiet"][data-val="off"]').click();
    document.body.appendChild(restore);
    add(group("Rating colours", `${chips("rag", [["classic", "Red, amber, green"], ["cb", "Colour-blind safe"], ["mono", "Shades of one colour"]])}<div class="pp-ragdemo"><span><i class="dot red"></i>Struggled</span><span><i class="dot amber"></i>Getting there</span><span><i class="dot green"></i>Confident</span></div>`, "Colour-blind safe uses orange, yellow and blue."));
    gMotion?.insertAdjacentHTML("afterend", group("Celebrations", chips("celebrate", [["on", "On"], ["off", "Off"]]), "Confetti when you finish quests or find a Golden Apple."));
    add(group("Orbit logo", chips("logo", [["on","On"],["off","Off"]]), "Show Orbit branding in the header, on Home and in the tutor."));
    add(group("Revision Mode", chips("revisionMode", [["off","Off"],["on","On"]]) + '<a class="chip" href="#home">Open Home</a>', "Show Today’s Revision on Home. Progress stays on this device."));
    add(group("Daily revision time", chips("revisionMinutes", [10,20,30,45,60].map(n => [String(n), n + " min"])), "Default session length, including breaks. You can change it before starting."));
    add(group("Start page", chips("start", PAGES), "Where Orbit opens when you visit the site."));
    add(group("Keyboard shortcuts", chips("keys", [["on", "On"], ["off", "Off"]]), "Single-key shortcuts like G then H, and / to search. Press ? to see them all."));
    add(group("Ratings from the Vault", `<div class="chips"><button type="button" class="chip" data-vault-rate="on" aria-pressed="true">On</button><button type="button" class="chip" data-vault-rate="off" aria-pressed="false">Off</button></div>`, "When you hand in a Vault paper, your topic ratings change to match your marks: 80% or more is Confident, 50% or more is Getting there, below that is Struggled."));
    add(`<div class="pref-group pp-x"><h3>Reset</h3><button type="button" class="chip" data-pp-reset>Reset all settings</button><p class="pref-hint">Puts every setting back to how it started. Your study data isn’t touched.</p></div>`);

    add(group("Offline revision", `<button type="button" class="chip" data-download-notes>Save all notes</button><p class="pref-hint" role="status" data-download-state></p>`, "Save revision notes and quizzes on this device. Refresh the download after an Orbit update."));
    sheet.querySelector("[data-download-notes]").addEventListener("click", async e => {
      const btn = e.currentTarget, status = sheet.querySelector("[data-download-state]");
      if (!navigator.serviceWorker?.controller || !window.caches) {
        status.textContent = "Offline storage isn’t ready. Reload Orbit once while online and try again.";
        return;
      }
      btn.disabled = true;
      try {
        const files = noteScripts().map(el => el.getAttribute("src"));
        let count = 0;
        for (const src of files) {
          status.textContent = "Saving " + (count + 1) + " of " + files.length;
          const response = await fetch(src);
          if (!response.ok || !(await caches.match(src))) throw Error("Missing notes");
          count++;
        }
        status.textContent = "All notes saved on this device.";
      } catch {
        status.textContent = "Some notes couldn’t be saved. Check your connection and available storage, then try again.";
      } finally { btn.disabled = false; }
    });

    // Sections, each a grid of cards
    const SECTIONS = [
      ["acct", "You", ["Account"]],
      ["look", "Appearance", ["Orbit logo", "Wallpaper", "Spacing", "Distraction-free study", "Rating colours"]],
      ["reading", "Reading", ["Font", "Text size", "Line spacing", "Contrast"]],
      ["motion", "Motion", ["Motion", "Celebrations"]],
      ["general", "General", ["Revision Mode", "Daily goal", "Daily revision time", "Start page", "Keyboard shortcuts", "Ratings from the Vault", "Reset"]],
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
