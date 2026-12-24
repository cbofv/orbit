// Method guides for Orbit syllabus entries.
(() => {
// Each example supplies a recall cue, a concrete exercise and a checking cue.
const bank = {
  Maths: {
    "Quadratic equations": [
      "Write the quadratic formula",
      "Solve x² − 5x + 6 = 0 by factorising, then 2x² + 4x − 3 = 0 using the formula",
      "Substitute both roots into each original equation",
    ],
    Trigonometry: [
      "Sketch a right triangle and label opposite, adjacent and hypotenuse",
      "Find the height of a tree from 12 m away at 35° elevation. Reverse the problem for a 10 m tree",
      "Check degree mode and your choice of ratio",
    ],
    "Simultaneous equations": [
      "Describe elimination",
      "Solve 2x + 3y = 13 and x − y = 4 by two methods",
      "Test your pair in both equations",
    ],
  },
  "Further Maths": {
    Differentiation: [
      "State the power rule",
      "Find both stationary points of y = x³ − 12x + 5 and classify them",
      "Check the sign of the gradient around each point",
    ],
    Matrices: [
      "Draw the identity matrix",
      "Multiply [[1,2],[3,4]] by [[0,1],[1,0]] in both orders",
      "Check each row against the corresponding column",
    ],
  },
  Biology: {
    Osmosis: [
      "Define osmosis and sketch water crossing a partially permeable membrane",
      "Plan a potato cylinder experiment. Calculate percentage change from 4.0 g to 3.6 g and explain the direction of water movement",
      "Check water potential, controlled variables and the sign of the mass change",
    ],
    "Enzyme activity": [
      "Draw the active site and substrate",
      "Plan a starch and amylase pH experiment. Compare rates for 30 s and 75 s using 1/time",
      "Check temperature control and the iodine endpoint",
    ],
    "Cell division": [
      "Sketch the stages of mitosis",
      "Explain how a root tip slide shows growth. Estimate the mitotic index for 18 dividing cells out of 120",
      "Check chromosome numbers and the denominator",
    ],
  },
  Chemistry: {
    "Rates of reaction": [
      "Explain collision theory",
      "Design a gas syringe experiment. Calculate the mean rate for 42 cm³ in 35 s and predict the effect of heating",
      "Check units and distinguish rate from final yield",
    ],
    "Quantitative chemistry": [
      "Write the relationship between mass and moles",
      "Plan how to prepare a solution. Calculate the concentration of 5.85 g NaCl in 250 cm³ (Mr 58.5)",
      "Check conversion to dm³ and safe use of glassware",
    ],
  },
  Physics: {
    "Electric circuits": [
      "Sketch a circuit to measure resistance",
      "Plan an I–V investigation. Calculate resistance for 6 V and 0.3 A and predict the graph for a filament lamp",
      "Check meter positions and temperature effects",
    ],
    "Energy transfers": [
      "List energy stores for a moving trolley",
      "Design a ramp investigation. Calculate kinetic energy for 2 kg at 3 m/s and explain losses",
      "Check squared speed and identify a control variable",
    ],
  },
  "English Literature": {
    "Macbeth · Ambition": [
      "Recall two quotations about ambition and name each speaker",
      "Write a paragraph on how Shakespeare presents ambition. Zoom in on one verb and connect it to the ending",
      "Verify exact wording and link language to audience response",
    ],
    "A Christmas Carol · Redemption": [
      "Recall one quotation each from Staves 1 and 5",
      "Analyse how Dickens contrasts Scrooge’s early and final treatment of others. Explore a structural choice",
      "Check quotation accuracy and explain the reader’s reaction",
    ],
  },
  Spanish: {
    "Free time": [
      "Say five leisure verbs aloud in the present and past",
      "Translate aloud then write ‘Yesterday I played football but tomorrow I will read.’ Give a spoken opinion with a reason",
      "Check tense endings and pronunciation against your notes",
    ],
    "My town": [
      "Name six places aloud with articles",
      "Translate ‘There used to be a park here.’ Record or say a short comparison of your town then and now",
      "Check the imperfect tense and agreements",
    ],
  },
  Geography: {
    "Coastal erosion": [
      "Sketch hydraulic action and abrasion",
      "Draw the stages from crack to stack and explain how rock type affects retreat",
      "Check the sequence and label wave processes",
    ],
    "Urban change": [
      "Recall two push and pull factors",
      "Use a studied city to explain one opportunity and one challenge of migration",
      "Verify two place-specific facts",
    ],
  },
  Psychology: {
    "Memory models": [
      "Draw the multi-store model",
      "Apply the model to remembering a phone number. Evaluate it with one study",
      "Check the difference between rehearsal and retrieval",
    ],
    "Social influence": [
      "Define conformity and obedience",
      "Explain a classroom example of conformity and evaluate a supporting study",
      "Check sample limitations and definitions",
    ],
  },
  "Religious Studies": {
    "Christian beliefs": [
      "Recall two teachings on resurrection",
      "Explain two ways belief in resurrection could affect daily choices, using a source of authority",
      "Verify the source and distinguish interpretations",
    ],
    "Religion and peace": [
      "Define pacifism and just war",
      "Argue for and against religious participation in conflict. Give a justified judgement",
      "Check each view against a religious teaching",
    ],
  },
};
function guide(s, duration, rating) {
  const subject = s.topic.def.subject || s.topic.def.title;
  const topic = s.name;
  const level = {red:1, amber:3, green:5}[rating] || 3;
  const examples = bank[subject] || {};
  const match = Object.keys(examples).find(key => topic.toLowerCase().includes(key.toLowerCase()));
  const [recall, exercise, check] = examples[match] || [
    "Recall three key ideas about " + topic,
    "Answer the question below on " + topic,
    "Check each point against the model answer and identify a missing detail"
  ];
  const weak = level <= 2,
    strong = level >= 4;
  const weights = weak
    ? [0.16, 0.21, 0.35, 0.18, 0.1]
    : strong
      ? [0.12, 0.08, 0.55, 0.15, 0.1]
      : [0.17, 0.16, 0.4, 0.17, 0.1];
  let used = 0;
  const times = weights.map((_, i) => {
    const end = Math.round(
      duration * weights.slice(0, i + 1).reduce((a, b) => a + b),
    );
    const boundary = Math.min(duration - (4-i), Math.max(used+1,end));
    const n = boundary - used;
    used = boundary;
    return n;
  });
  const practice = {
    Maths: "Problem solving",
    "Further Maths": "Problem solving",
    Spanish: "Speaking & translation",
    "English Literature": "Analytical writing",
    Geography: "Case application",
    Psychology: "Apply & evaluate",
    "Religious Studies": "Build an argument",
  };
  const recallTitles = {
    "English Literature": "Quotation recall",
    Spanish: "Spoken recall",
    Maths: "Recall the method",
    "Further Maths": "Recall the method",
  };
  const prompts = {
    Maths: "Show each line of working and check one answer independently.",
    "Further Maths": "Write each transformation and justify the final result.",
    "English Literature":
      "Use a short quotation as evidence and analyse a specific word.",
    Spanish: "Repeat the sentence aloud without reading it.",
    Biology: "Link each observation to a biological mechanism.",
    Physics: "Show your working and include SI units.",
    Chemistry: "Show each conversion and label every quantity.",
    Geography: "Annotate your answer with precise geographical vocabulary.",
    Psychology: "Explain how the evidence supports or challenges the theory.",
    "Religious Studies": "Include a contrasting interpretation.",
  };
  return [
    [
      recallTitles[subject] ?? "Active recall",
      recall + " from memory. Write down any gaps.",
      "Start with key words or a labelled sketch.",
    ],
    [
      weak ? "Worked example" : "Check understanding",
      weak
        ? "Read one worked example in your notes. Cover it and reconstruct the hardest part."
        : "Compare with your notes. Correct missing details, then close the book.",
      check + ".",
    ],
    [
      practice[subject] ?? "Exam practice",
      exercise +
        ". " +
        prompts[subject] +
        " " +
        (strong
          ? "Work unaided and justify every choice."
          : weak
            ? "Use your example to get started, then finish independently."
            : "Work without notes.") +
        (duration >= 40
          ? " Try another question if time allows."
          : ""),
      check + ".",
    ],
    [
      "Mark & correct",
      check + ". Compare with your notes or mark scheme and redo one error.",
      "Use a different pen. Explain why the correction works.",
    ],
    [
      "Final recap",
      "Explain " +
        topic +
        " aloud without prompts. Name one detail to revisit.",
      recall + ".",
    ],
  ].map(([title, task, hint], i) => ({ title, task, hint, min: times[i] }));
}
window.methodGuide = guide;
})();
