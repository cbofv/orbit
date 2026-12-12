/* Orbit: checks the hand-written flashcards in notes/quiz-*.js (run: node tests/quiz-check.mjs).
   No browser needed. Every question must:
     - be a real question (ends in "?" or has one before a quotation), with no gaps (____);
     - have one right answer and three different wrong ones, with no "all/none of the above";
     - not give itself away by length: the right answer is never far longer or shorter than the rest.
   It also reports, per subject, how often the right answer is the longest option (it should be
   near 1 in 4). Given a subtopic list it also lists subtopics with fewer than MIN questions and
   questions whose subtopic doesn't exist:
     node tests/quiz-check.mjs [subs.json]   (subs.json: [{id, noCards, topics: [{id, subs: [{name}]}]}])
   The smoke tests make the same coverage check in the browser, so the list is optional. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MIN = 4;
const files = fs.readdirSync(path.join(ROOT, "notes")).filter(f => /^quiz-.+\.js$/.test(f)).sort();
const problems = [], warn = [], stand = [];
const bank = new Map(); // topic -> sub -> items
let total = 0;
for (const f of files) {
  const win = { ORBIT_NOTES: [] };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "notes", f), "utf8"), { window: win });
  let n = 0, longest = 0, q = 0;
  for (const x of win.ORBIT_NOTES) for (const [sub, v] of Object.entries(x.notes)) {
    const items = v.quiz || [];
    if (!bank.has(x.topic)) bank.set(x.topic, new Map());
    const b = bank.get(x.topic); b.set(sub, (b.get(sub) || []).concat(items));
    const seenQ = new Set();
    items.forEach(it => {
      n++;
      const where = `${f} · ${x.topic} · ${sub}: ${String(it[0]).slice(0, 70)}`;
      if (!Array.isArray(it) || it.length < 5 || it.length > 6 || it.some(s => typeof s !== "string" || !s.trim())) { problems.push("format: " + where); return; }
      const [ask, right, ...rest] = it, wrong = rest.slice(0, 3), opts = [right, ...wrong];
      if (seenQ.has(ask)) problems.push("same question twice: " + where); seenQ.add(ask);
      if (!/\?(\s*\([^)]*\))?$/.test(ask) && !/^(Balance|Complete):|…$/.test(ask) && !/\?\s+[“"]/.test(ask) && !/:\s+[“"]/.test(ask)) problems.push("not a question: " + where);
      if (/____/.test(ask + opts.join(""))) problems.push("a gap: " + where);
      if (new Set(opts.map(o => o.replace(/\s+/g, " ").replace(/[.!]+$/, "").trim())).size !== 4) problems.push("options repeat: " + where);
      if (opts.some(o => /\b(all|none) of the above\b/i.test(o))) problems.push("all/none of the above: " + where);
      const L = wrong.map(w => w.length), r = right.length;
      if (r > Math.max(...L) * 1.5 + 8 || r < Math.min(...L) / 1.5 - 8) warn.push(`length gives it away (${r} vs ${L.join("/")}): ${where}`);
      q++; if (r > Math.max(...L)) { longest++; if (r > Math.max(...L) * 1.25 + 4) stand.push(`right answer clearly longest (${r} vs ${L.join("/")}): ${where}`); }
    });
  }
  total += n;
  console.log(`${f.padEnd(34)} ${String(n).padStart(5)} questions · right answer longest ${q ? Math.round(longest / q * 100) : 0}%`);
}
console.log(`${"total".padEnd(34)} ${String(total).padStart(5)}`);
const subsFile = process.argv[2];
if (subsFile) {
  const data = JSON.parse(fs.readFileSync(subsFile, "utf8"));
  data.filter(d => !d.noCards).forEach(d => d.topics.forEach(t => t.subs.forEach(s => {
    const n = ((bank.get(t.id) || new Map()).get(s.name) || []).length;
    if (n < MIN) problems.push(`only ${n} questions: ${d.id} · ${t.id} · ${s.name}`);
  })));
  const real = new Set(data.flatMap(d => d.topics.flatMap(t => t.subs.map(s => t.id + "|" + s.name))));
  bank.forEach((m, t) => m.forEach((_, s) => { if (!real.has(t + "|" + s)) problems.push(`no such subtopic: ${t} · ${s}`); }));
}
if (process.env.LONG && stand.length) console.log(`\n${stand.length} where the right answer is clearly the longest:\n  ` + stand.join("\n  "));
if (warn.length) console.log(`\n${warn.length} warnings:\n  ` + warn.slice(0, 60).join("\n  "));
if (problems.length) { console.log(`\n${problems.length} problems:\n  ` + problems.join("\n  ")); process.exit(1); }
console.log("\nAll questions pass.");
