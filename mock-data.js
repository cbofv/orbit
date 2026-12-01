/* The Orchard: Mock Reflection data (mock.js shows it).
   Each mock gets its own subject tab and lists its sections (or papers) in order with the score for each,
   for the breakdown. Optional: noun ("section" or "paper").
   papers: ids of Vault papers that belong to this mock. They are uploaded privately on
   The Vault → Manage papers, shown only here (not in the Vault's lists), and open in the Vault's paper view.
   redo (optional): questions to redo from one of those papers, those tagged with one notes topic,
   each shown with its own mark scheme. If the paper has been marked in the Vault, only the questions
   that lost marks are shown. */
const MOCKS = [
  {
    id: "psy-mock-2026",
    subject: "Psychology",
    view: "psychology",
    title: "Psychology mock",
    when: "Autumn 2026",
    pct: 58,
    grade: "5",
    papers: ["psy-mock-reflection"],
    redo: { paper: "psy-mock-reflection", topic: "pbrain", name: "Brain and neuropsychology" },
    sections: [
      { id: "mem", name: "Memory", topic: "pmem", score: 20, out: 25 },
      { id: "per", name: "Perception", topic: "pper", score: 18, out: 25 },
      { id: "rm", name: "Research methods", topic: "prm", score: 15, out: 25 },
      { id: "brain", name: "Brain and neuropsychology", topic: "pbrain", score: 5, out: 25 }
    ]
  },
  {
    id: "maths-mock-2026",
    subject: "Maths",
    view: "maths",
    title: "Maths mock",
    when: "Autumn 2026",
    pct: 85,
    grade: "8",
    noun: "paper",
    papers: ["maths-mock-p1", "maths-mock-p2"],
    sections: [
      { id: "p1", name: "Paper 1 (non-calculator)", score: 68, out: 80 },
      { id: "p2", name: "Paper 2 (calculator)", score: 68, out: 80 }
    ]
  }
];
