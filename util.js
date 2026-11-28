/* The Orchard: small helpers shared by every script. index.html loads this first.
   esc(s): makes text safe to put inside HTML, including inside attributes in
   either kind of quotes. null and undefined become "". */
(function () {
  "use strict";
  const MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => MAP[c]);
  window.OrchardUtil = Object.freeze({ esc });
})();
