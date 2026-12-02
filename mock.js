/* The Orchard: Mock Reflection.
   For each mock (one tab per subject) it shows the four boxes: the score with a bar
   for each paper or section, where the marks went, what fixing it is worth, and how
   to split your time. Data is in mock-data.js. #mock-reflection/<view> opens a subject. */
(function () {
  "use strict";
  const root = document.getElementById("view-mock-reflection");
  if (!root || typeof MOCKS === "undefined" || !MOCKS.length) return;
  const H = OrchardUtil.esc;
  const shown = () => location.hash.split("/")[0] === "#mock-reflection";
  const pc = (a, b) => Math.round(a / b * 100);
  const band = p => p >= 75 ? "green" : p >= 55 ? "amber" : "red";
  const UI = "orchard-mock-ui";
  let M = null, byNeed = [];
  let ui = { mock: MOCKS[0].id };
  try { ui = { ...ui, ...JSON.parse(localStorage.getItem(UI) || "{}") }; } catch (e) {}
  const saveUI = () => { try { localStorage.setItem(UI, JSON.stringify(ui)); } catch (e) {} };
  function useMock(m) {
    M = m; ui.mock = m.id;
    byNeed = M.sections.slice().sort((a, b) => a.score / a.out - b.score / b.out);
  }
  const fromHash = () => { const v = location.hash.split("/")[1]; return v && MOCKS.find(m => m.view === v); };
  useMock(fromHash() || MOCKS.find(m => m.id === ui.mock) || MOCKS[0]);

  const noun = () => M.noun || "section";
  const allSame = () => M.sections.every(s => s.score * M.sections[0].out === M.sections[0].score * s.out);
  const share = f => f === 1 ? "all" : f === .5 ? "half" : f === .25 ? "one quarter" : Math.abs(f - 1 / 3) < .01 ? "one third" : `${Math.round(f * 100)}%`;

  function render() {
    const total = M.sections.reduce((a, s) => a + s.score, 0), out = M.sections.reduce((a, s) => a + s.out, 0);
    const lost = out - total, worst = byNeed[0], second = byNeed[1];
    // The weakest part brought up to the next one's level (as a share of its own marks)
    const lifted = second ? total - worst.score + Math.max(worst.score, Math.round(second.score / second.out * worst.out)) : total;
    const both = second ? total - worst.score - second.score + Math.round(worst.out * 0.72) + Math.round(second.out * 0.8) : total;
    const half = total + M.sections.reduce((a, s) => a + Math.ceil((s.out - s.score) / 2), 0);
    const split = Array.isArray(M.split) ? M.split.map(([l, p]) => [l, p, ""]) : byNeed.map(s => [s.name, (M.split || {})[s.id] || 0, band(pc(s.score, s.out))]);
    root.innerHTML = `
      <div class="page-head mr-head">
        <div><p class="eyebrow">Revision · ${H(M.when)}</p><h1 class="page-title">Mock Reflection</h1>
        <p class="page-sub">What your ${H(M.title.toLowerCase())} says: your score, where the marks went and where to spend your time.</p></div>
      </div>
      ${MOCKS.length > 1 ? `<div class="mr-mocks" role="tablist" aria-label="Mocks">${MOCKS.map(m => `<button type="button" role="tab" data-mock="${H(m.id)}" aria-selected="${m === M}">${H(m.subject)}<span>${m.pct}% · ${H(m.grade)}</span></button>`).join("")}</div>` : ""}

      <section class="glass mr-sum">
        <div class="mr-score">
          <span class="mr-ring" style="--p:${M.pct}"><b>${M.pct}%</b></span>
          <div><p class="mr-grade">Grade ${H(M.grade)}</p><p class="muted">${total} of ${out} marks</p></div>
        </div>
        <div class="mr-bars">
          ${M.sections.map(s => { const p = pc(s.score, s.out); return `
            <div class="mr-bar" role="img" aria-label="${H(s.name)}: ${s.score} out of ${s.out}">
              <span class="mr-bar-l"><b>${H(s.name)}</b><span>${s.score}/${s.out}</span></span>
              <span class="mr-track"><i class="${band(p)}" style="width:${p}%"></i></span>
            </div>`; }).join("")}
        </div>
      </section>

      <section class="mr-insights">
        <div class="glass mr-card"><p class="eyebrow">Where the marks went</p>
          <p class="mr-big">${M.sections.length === 1 ? lost : allSame() && M.sections.length > 1 ? `${worst.out - worst.score} each` : `${worst.out - worst.score} of ${lost}`}</p>
          <p>${M.sections.length === 1 ? `marks dropped out of ${out} on the mock.` : allSame() && M.sections.length > 1
            ? `marks lost on each ${noun()}, ${lost} in all. The same on ${M.sections.length === 2 ? "both" : "every one"}, so ${M.view === "maths" ? "the calculator isn’t the problem" : "no one part is the problem"}. At this grade the marks usually go on the last few questions and on slips.`
            : `lost marks were in <b>${H(worst.name)}</b>. That is ${pc(worst.out - worst.score, lost)}% of everything you dropped, from ${share(worst.out / out)} of the marks.`}</p>
          <div class="mr-lost" aria-hidden="true">${byNeed.map(s => `<i class="${band(pc(s.score, s.out))}" style="flex:${s.out - s.score}" title="${H(s.name)}: ${s.out - s.score} lost"></i>`).join("")}</div>
          <p class="mr-legend">${byNeed.map(s => `<span><i class="${band(pc(s.score, s.out))}"></i>${H(s.name)} ${s.out - s.score}</span>`).join("")}</p>
        </div>
        <div class="glass mr-card"><p class="eyebrow">What fixing it is worth</p>
          ${second && worst.score / worst.out < second.score / second.out ? `<p class="mr-big">${pc(lifted, out)}%</p>
          <p>if ${H(worst.name)} only matched your ${H(second.name)} ${worst.out === second.out ? `score (${second.score}/${second.out})` : `percentage (${pc(second.score, second.out)}%)`}.${Math.round(worst.out * 0.72) > worst.score && Math.round(second.out * 0.8) > second.score ? ` Get ${H(worst.name)} to ${Math.round(worst.out * 0.72)} and ${H(second.name)} to ${Math.round(second.out * 0.8)}, and it’s <b>${pc(both, out)}%</b>.` : ""}</p>`
          : `<p class="mr-big">${pc(half, out)}%</p>
          <p>if you win back half the marks you lost on each ${noun()}: ${M.sections.map(s => `${H(s.name)} to ${s.score + Math.ceil((s.out - s.score) / 2)}/${s.out}`).join(", ")}. That’s ${half} of ${out}.</p>`}
        </div>
        <div class="glass mr-card"><p class="eyebrow">How to split your ${H(M.subject)} time</p>
          <ul class="mr-split">${split.map(([l, p, b]) => `<li><span>${H(l)}</span><span class="mr-track"><i class="${b}" style="width:${p}%"></i></span><b>${p}%</b></li>`).join("")}</ul>
        </div>
      </section>

`;
  }

  root.addEventListener("click", e => {
    const b = e.target.closest("button[data-mock]");
    if (!b || !root.contains(b)) return;
    const m = MOCKS.find(x => x.id === b.dataset.mock);
    if (!m || m === M) return;
    history.replaceState(null, "", "#mock-reflection/" + m.view);
    useMock(m); saveUI(); render();
  });
  addEventListener("hashchange", () => { if (!shown()) return; const m = fromHash(); if (m) { useMock(m); saveUI(); } render(); });
  if (shown()) setTimeout(render, 0);
})();
