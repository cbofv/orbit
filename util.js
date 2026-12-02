/* The Orchard: small helpers shared by every script. index.html loads this first.
   esc(s): makes text safe to put inside HTML, including inside attributes in
   either kind of quotes. null and undefined become "". */
(function () {
  "use strict";
  const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => MAP[c]);
  /* Two-letter initials for a profile picture: "Charlie Orchard" → "CO", "Charlie" → "CH" */
  const initials = name => {
    const w = String(name ?? "").trim().split(/\s+/).filter(Boolean);
    const s = w.length >= 2 ? (w[0][0] || "") + (w[1][0] || "") : (w[0] || "").slice(0, 2);
    return s.toUpperCase() || "?";
  };
  window.OrchardUtil = Object.freeze({ esc, initials });
})();
