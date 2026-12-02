/* The Orchard: Mock Reflection data (mock.js shows it).
   One entry per mock, each with its own subject tab. sections: the score for each paper
   or section ({ id, name, score, out }). split: how to share revision time, either as
   [label, %] pairs or as { sectionId: % }. pct and grade are the overall result.
   papers: ids of privately uploaded Vault papers for this mock; the Vault keeps them out of its lists. */
const MOCKS = [
  {
    "id": "psy-mock-2026",
    "papers": ["psy-mock-reflection"],
    "subject": "Psychology",
    "view": "psychology",
    "title": "Psychology mock",
    "when": "Autumn 2026",
    "pct": 58,
    "grade": "5",
    "split": {
      "brain": 45,
      "rm": 30,
      "per": 15,
      "mem": 10
    },
    "sections": [
      {
        "id": "mem",
        "name": "Memory",
        "score": 20,
        "out": 25
      },
      {
        "id": "per",
        "name": "Perception",
        "score": 18,
        "out": 25
      },
      {
        "id": "rm",
        "name": "Research methods",
        "score": 15,
        "out": 25
      },
      {
        "id": "brain",
        "name": "Brain and neuropsychology",
        "score": 5,
        "out": 25
      }
    ]
  },
  {
    "id": "maths-mock-2026",
    "papers": ["maths-mock-p1", "maths-mock-p2"],
    "subject": "Maths",
    "view": "maths",
    "title": "Maths mock",
    "when": "Autumn 2026",
    "pct": 76,
    "grade": "7",
    "noun": "paper",
    "split": [
      [
        "The last third of each paper",
        40
      ],
      [
        "Timed full papers",
        30
      ],
      [
        "Checking for slips",
        15
      ],
      [
        "Quick recall",
        15
      ]
    ],
    "sections": [
      {
        "id": "p1",
        "name": "Paper 1 (non-calculator)",
        "score": 68,
        "out": 80
      },
      {
        "id": "p2",
        "name": "Paper 2 (calculator)",
        "score": 53,
        "out": 80
      }
    ]
  },
  {
    "id": "chem-mock-2026",
    "subject": "Chemistry",
    "view": "chemistry",
    "title": "Chemistry mock",
    "when": "Autumn 2026",
    "pct": 54,
    "grade": "7",
    "noun": "paper",
    "split": [
      [
        "Calculations (moles, rates, energy)",
        30
      ],
      [
        "Six-mark answers",
        25
      ],
      [
        "Required practicals",
        25
      ],
      [
        "Quick recall",
        20
      ]
    ],
    "sections": [
      {
        "id": "mock",
        "name": "Mock paper",
        "score": 54,
        "out": 100
      }
    ]
  }
];
