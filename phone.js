/* The Orchard: phone mode.
   Works out whether this is a phone (held upright or sideways) and, if so,
   gives it a compact header that tucks away as you scroll. (Pages are in the
   dock, dock.js.) Desktops and iPads are left
   exactly as they are: everything here is switched on by
   <html data-device="phone"> and styled in phone.css. */
(function () {
  "use strict";
  const root = document.documentElement;
  // Upright phone: narrow screen. Sideways phone: short screen with touch.
  // (iPads are at least 744px tall, so they never count as a sideways phone.)
  const UPRIGHT = matchMedia("(max-width: 600px)");
  const SIDEWAYS = matchMedia("(max-height: 500px) and (max-width: 1000px) and (pointer: coarse)");

  function detect() {
    const sideways = SIDEWAYS.matches, phone = sideways || UPRIGHT.matches;
    const device = phone ? "phone" : "wide", orient = sideways ? "landscape" : "portrait";
    if (root.dataset.device === device && root.dataset.orient === orient) return;
    root.dataset.device = device;
    root.dataset.orient = orient;
    dispatchEvent(new CustomEvent("orchard:device", { detail: { phone, sideways } }));
  }
  detect();
  [UPRIGHT, SIDEWAYS].forEach(q => (q.addEventListener ? q.addEventListener("change", detect) : q.addListener(detect)));
  addEventListener("orientationchange", () => setTimeout(detect, 120));
  addEventListener("resize", detect);
  window.orchardIsPhone = () => root.dataset.device === "phone";

  document.addEventListener("DOMContentLoaded", build); // build() does nothing outside the app page

  function build() {
    if (!document.querySelector(".topbar") || typeof TABS === "undefined") return;
    const $ = s => document.querySelector(s);
    const escH = OrchardUtil.esc;
    function currentId() { return (location.hash || "#home").slice(1).split("/")[0] || "home"; }
    function markActive() {
      // Title in the header (shown once the big page title has scrolled away)
      const id = currentId(), t = TABS.find(x => x.id === id);
      title.innerHTML = `<a class="o-pt-brand" href="#home" tabindex="-1"><i class="brand-mark"></i>The Orchard</a><span class="o-pt-page">${escH(t ? t.label : "The Orchard")}</span>`;
    }

    /* ---------- Header: page title + tuck away while scrolling ---------- */
    const title = document.createElement("div");
    title.className = "o-ptitle";
    title.setAttribute("aria-hidden", "true");
    const topbar = $(".topbar");
    topbar.insertBefore(title, topbar.querySelector(".dock"));

    let lastY = scrollY, ticking = false;
    function onScroll() {
      ticking = false;
      if (!window.orchardIsPhone()) { document.body.classList.remove("o-head-away", "o-scrolled"); return; }
      const y = Math.max(0, scrollY), dy = y - lastY;
      document.body.classList.toggle("o-scrolled", y > 72);
      const sheetOpen = document.body.classList.contains("o-dock-open");
      if (sheetOpen || y < 80) document.body.classList.remove("o-head-away");
      else if (dy > 6) document.body.classList.add("o-head-away");
      else if (dy < -6) document.body.classList.remove("o-head-away");
      if (Math.abs(dy) > 6 || y < 80) lastY = y;
    }
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener("hashchange", () => { markActive(); document.body.classList.remove("o-head-away"); lastY = 0; });

    // Swipe a sheet down to close it (the focus timer)
    function swipeToClose(wrap, close) {
      const p = wrap.querySelector(".sheet"); if (!p) return;
      let y0 = null, dy = 0;
      p.addEventListener("touchstart", e => {
        if (!window.orchardIsPhone() || p.scrollTop > 0 || e.touches.length !== 1) { y0 = null; return; }
        y0 = e.touches[0].clientY; dy = 0; p.style.transition = "none";
      }, { passive: true });
      p.addEventListener("touchmove", e => {
        if (y0 == null) return;
        dy = Math.max(0, e.touches[0].clientY - y0);
        if (dy > 0 && p.scrollTop <= 0) p.style.transform = `translateY(${dy}px)`;
      }, { passive: true });
      p.addEventListener("touchend", () => {
        if (y0 == null) return;
        p.style.transition = "transform .25s var(--o-ease, ease)";
        if (dy > 110) { p.style.transform = "translateY(100%)"; setTimeout(() => { close(); p.style.transform = ""; p.style.transition = ""; }, 200); }
        else p.style.transform = "";
        y0 = null;
      });
    }
    const focus = $("#focus");
    if (focus) swipeToClose(focus, () => focus.querySelector("[data-fclose]")?.click());

    addEventListener("orchard:device", onScroll);
    markActive();
  }
})();
