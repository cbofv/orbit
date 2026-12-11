# Notes progress

The job: make every subject's revision notes complete, accurate and in depth across the whole AQA specification,
without changing the site's design. Agreed plan (30 November 2026):

- **Add, don't rewrite.** Existing subtopic names and points stay as they are (renaming a subtopic loses its
  red/amber/green rating; rewording a point resets that flashcard). New points and sections are added.
- **Where the new notes live:** `notes/<subject>.js`, loaded before `app.js`. Each file pushes
  `{ topic, groups?, notes }` onto `window.ORBIT_NOTES`; `app.js` merges them in (`addExtraSubtopics`,
  `applyExtraNotes`). Maths and Further Maths entries use `maths: true` and merge into the method notes (MXN).
  Every new `<b>Label:</b>` point and every new section also becomes flashcards automatically.
- **What goes in:** key terms worded as mark schemes expect, deeper explanations, equations and units, worked
  calculations (as a "Worked example" section), fuller required practicals, case-study facts and figures,
  "Common mistakes" (from AQA examiner reports), "(HT)" for Higher-only content, and missing spec points as new
  subtopics.
- **Left out on purpose:** exam-style practice questions (the Vault, Exam mixer, Blurt and Long answers tabs do
  that), English Language (not on the site), spec numbers and sources on the pages (they're kept here instead).
- **Order:** Biology, Chemistry, Physics, Maths, Further Maths, Geography, Psychology, RS, English Literature,
  Spanish. Commit after each topic. Work stays on branch `claude/clever-johnson-d0rkoi`; merge to `main` only when
  the owner says so.
- **How to carry on in a new session:** read this file, find the first topic not marked done below, read
  `notes/<subject>.js` for that subject and the matching section of `SPEC_CHECKLIST.md`, then continue. Run
  `python3 tools/stamp.py` after changing any notes file, and `npm test` now and then.

## Status by subject

| Subject | Site topic ids | Status |
|---|---|---|
| Biology (8461) | bcell, borg, binf, bbio, bhom, binh, beco, brp, bsk | done |
| Chemistry (8462) | catom, cbond, cquant, cchange, cenergy, crate, corg, canal, catmo, cres, crp, csk | done |
| Physics (8463) | fen, felec, fpart, fatom, fforce, fwave, fmag, fspace, feq, frp, fsk | done |
| Maths (8300) | mnum … mexam (method notes in MXN) | done |
| Further Maths (8365) | fnum … fexam (method notes in MXN) | done |
| Geography (8035) | ghaz, gliv, gcoast, griver, gglac, gurb, geco, gres, gissue, gfield, gskill | done |
| Psychology (8182) | pmem, pper, pdev, prm, psoc, plang, pbrain, pprob, psx (+ Named Studies tab, done) | done |
| Religious Studies (8062) | cbel, cpra, bbel, bpra, thA, thB, thD, thE, rsx | done |
| English Literature (8702) | macbeth, acc, aic, pc, unseen | done |
| Spanish (8692) | spcore, sp1–sp3, spt, spg, spl, sps, spr, spw | done |

## Log (newest last)

- Set up `notes/` loading, the stamp tool for `notes/*.js`, `SPEC_CHECKLIST.md` (from AQA's specifications) and this file.
- Biology 4.1 Cell biology (bcell): every subtopic deepened with ‘In more depth’, worked examples, units and common mistakes. Checked in the browser.
- Biology 4.2 Organisation (borg): digestion, enzymes (with the pH practical), heart, vessels, blood, CHD and treatments, health, cancer, plant tissues and transpiration deepened, with worked examples. Smoke test added: every extra note must match a real subtopic.
- Biology 4.3 Infection and response (binf) and 4.4 Bioenergetics (bbio): pathogens and named diseases, defences, immune system, vaccination, drugs and trials, monoclonal antibodies, plant disease; photosynthesis and respiration with equations, limiting factors, the light practical, inverse square law (HT), oxygen debt (HT), metabolism. Added tests/notes-check.mjs (quick check that notes match subtopics).
- Biology 4.5 Homeostasis and response (bhom): control systems, nervous system and reflexes, brain, eye and focusing, temperature control, hormones, blood glucose and diabetes, water balance, kidney and dialysis, adrenaline/thyroxine (HT), reproductive hormones, menstrual cycle (HT detail), contraception, IVF (HT), plant hormones.
- Biology 4.6 Inheritance, variation and evolution (binh): reproduction, meiosis, DNA and protein synthesis, mutations, genetic terms, Punnett squares with worked example, inherited disorders, variation, natural selection, selective breeding, genetic engineering (HT steps), cloning, history of evolution and genetics, speciation, fossils, extinction, resistance, classification.
- Biology 4.7 Ecology (beco), required practicals (brp) and exam skills (bsk) done. Biology complete: all 97 spec points ticked; full smoke tests pass; checked a notes page in the browser (tests/notes-shot.mjs). Sources in notes-progress/SOURCES.md.
- Chemistry 4.1 Atomic structure (catom), 4.2 Bonding (cbond), 4.3 Quantitative chemistry (cquant): atomic model history, isotopes and Ar, groups 0/1/7, transition metals; ionic, covalent, metallic bonding and properties, state symbols, carbon allotropes, nanoparticles; moles, limiting reactants, concentration, yield, atom economy, titration and gas volume calculations (HT), each with worked examples.
- Chemistry 4.4 Chemical changes (cchange) and 4.5 Energy changes (cenergy): reactivity, extraction, redox and ionic equations (HT), acids, salts, pH, strong/weak acids (HT), titration method, electrolysis (molten, aluminium, solutions, half equations HT); exo/endothermic, profiles, bond energy calculation (HT), cells, fuel cells.
- Chemistry 4.6 Rates and equilibrium (crate), 4.7 Organic (corg), 4.8 Analysis (canal): rate calculations and tangents (HT), collision theory, catalysts, reversible reactions, Le Chatelier (HT); crude oil, fractional distillation, cracking, alkenes, alcohols, carboxylic acids, addition/condensation polymers, amino acids, DNA; purity, formulations, chromatography with Rf, gas tests, flame tests, hydroxides, anion tests, flame emission spectroscopy.
- Chemistry 4.9 Atmosphere (catmo), 4.10 Using resources (cres), practicals (crp), exam skills (csk) done. Chemistry complete: all 124 spec points ticked; full smoke tests pass.
- Physics 4.1 Energy (fen), 4.2 Electricity (felec), 4.3 Particle model (fpart): equations with units and worked examples for every calculation (Ek, Ep, Ee, mcΔθ, P, efficiency, Q=It, V=IR, P=VI, P=I²R, E=Pt, E=QV, density, E=mL, pV), the SHC, resistance, I–V and density practicals, resources, mains, National Grid, static and fields.
- Physics 4.4 Atomic structure (fatom) and 4.5 Forces (fforce): atom and model history, decay types, nuclear equations, half-life with worked examples and ratios (HT), contamination, background, medical uses, fission, fusion; vectors, weight, resultants (HT), work, Hooke’s law practical, moments, gears, fluid pressure and upthrust (HT), motion equations and graphs (HT areas/tangents), terminal velocity, Newton’s laws with the acceleration practical, stopping distances, momentum (HT) with worked examples.
- Physics 4.6 Waves (fwave), 4.7 Magnetism (fmag), 4.8 Space (fspace), equation sheet, practicals and skills done. Physics complete: all 91 spec points ticked; full smoke tests pass.
- Maths (MXN, maths:true): app.js now shows extra sections on maths pages (moreHTML in the three maths renderers) and finds each subject's MXN through its definition. Number (mnum, mpow, macc, mfdp) and Algebra (malg, meq, mseq, mgr) done: written worked examples, facts and common mistakes.
- Maths Ratio/proportion (mrat, mprop, mpct, mcomp), Geometry (mang, mcons, mmens, mtri, mcirc, msim, mtrans, mvec), Probability and statistics (mprob, mstat) and exam mistakes done. Maths complete: all 97 spec codes ticked (the site's topics map to AQA’s strands).
- Further Maths (fnum … fexam) done: worked examples for counting, surds, binomial, factor theorem, cubics, indices, functions and domains, piecewise, sketching, three unknowns, inequalities, limits, coordinate geometry and circles, calculus (stationary points, optimisation), matrices, trig (ambiguous case, 3D, identities, equations), proof, exam mistakes.
- Geography 3.1.1 Natural hazards (ghaz) and 3.1.2 Living world (gliv): plate margin processes, extra case-study figures (Christchurch, Nepal, Haiyan, UK heatwave 2022), storm formation, climate evidence and causes, ecosystems, rainforest and cold environment depth, Malaysia and Svalbard figures.
- Geography 3.1.3 UK physical landscapes (gcoast, griver, gglac): processes and landforms deepened; new case-study subtopics Dorset coast, Lyme Regis, River Tees, Banbury, Lake District landforms; Lake District tourism added to the existing tourism note.
- Geography Paper 2 (gurb, geco, gres) and Paper 3 / skills (gissue, gfield, gskill) done. New subtopics: Nigeria (NEE), Tourism in Jamaica, Rural change in the UK, The UK in the wider world, Industry and the environment (Torr Quarry). Geography complete except the options the site doesn’t take (hot deserts, water, energy).
- Psychology (pmem … psx) done: memory types, capacity, interference, context, false memories; perception cues, illusions, perceptual set; brain development, nature/nurture, Piaget in education, praise; full research methods (hypotheses, variables, sampling, designs, BPS ethics, methods, observations, correlations, data, statistics, normal distribution, reliability and validity); social influence factors, bystanders, crowds; language, animal and non-verbal communication; nervous system, neurons, lobes, localisation, scanning, damage; mental health, diagnosis, treatments. Named studies and theories were already done in the Named Studies tab.
- RS Christianity (cbel, cpra) and Buddhism (bbel, bpra): every thinner subtopic given an ‘In more depth’ section with named sources and different views.
- RS Themes A, B, D and E deepened with named sources, divergent Christian and Buddhist views and examples. RS complete: all 160 checklist lines ticked.
- English Literature (macbeth, acc, aic, pc, unseen): thinner subtopics deepened with context, analysis, short exact quotations and AO1–AO4 guidance. English Literature complete.
- Spanish (spt, spg, spl, sps, spr, spw, spcore) deepened with examples, common mistakes and (HT) markers; Spanish complete. Final pass: checklist cleaned of stray web-page lines, full smoke tests pass, phone check of a new subtopic, README updated, summary written.

## Decisions to review

- **Checklist granularity:** sciences list each numbered spec point (e.g. 4.1.1.1), not every content bullet; Maths
  uses AQA's codes (N1, A1…); Geography, Psychology and RS list each content line; Spanish grammar lists AQA's
  grammar headings. English Literature is listed by set text and assessment objective.
- **Geography options:** the site already follows rainforests + cold environments, coasts/rivers/glacial and food,
  so hot deserts, water and energy aren't being written up.
- **RS:** the site covers Christianity, Buddhism and Themes A, B, D, E, so other religions and themes are left out.
- **Further Maths overlap:** spec points shared with GCSE Maths (1.1, 2.1, 2.6, 2.8, 2.10, 2.14, 2.18–2.22, 3.1–3.6,
  6.1, 6.3–6.4, 6.6, 6.8) are covered by the Maths notes; the Further Maths page only adds the Further-only content.
  Ticked on that basis.
- **Geography case studies:** the spec needs named examples that weren’t on the site. Added the ones most used with AQA
  textbooks: Dorset coast (landforms), Lyme Regis (coastal management), River Tees, Banbury flood scheme, Lake District,
  Nigeria (NEE), Jamaica (tourism), Torr Quarry, Cambridge Science Park, UK rural change. If the school teaches
  different examples, swap them in `notes/geography.js`.

## Summary (end of the first session, 30 November 2026)

**Complete:** all ten subjects. 1,115 of the 1,157 checklist lines are ticked; the 42 unticked lines are the Geography
options the site doesn't take (hot deserts, water, energy). About 410 KB of new notes (about 140 KB once compressed by
the browser), and the flashcard total rose from about 7,460 to about 9,440. Smoke tests pass, every extra note matches a
real subtopic, and sample pages were checked on a computer and a phone.

**Added as new subtopics:** Geography case studies (Dorset coast, Lyme Regis, River Tees, Banbury, Lake District
landforms, Nigeria, Jamaica, UK rural change, the UK in the wider world, industry and the environment).

**Worth double-checking:**
- Geography case studies, if the school teaches different ones (see Decisions above).
- Figures that vary between sources: Penfield’s patient numbers, Kaij’s sample and concordance rates, Gilchrist and
  Nesberg’s sample, Yuki’s sample (in the Psychology Named Studies tab), and case-study statistics such as Nigeria’s
  population, Jamaica’s visitor numbers and the Lake District’s visitor numbers, which change year to year.
- Further Maths relies on the Maths notes for the GCSE-overlap spec points.
- Spanish theme vocabulary subtopics were left as they were (the vocabulary lists are already there); grammar,
  tenses and the four papers were deepened.

**Not done on purpose:** exam-style practice questions inside the notes (the Vault, Exam mixer, Blurt and Long answers
tabs cover these); English Language (not on the site).

## Session 2 (night of 30 November – 1 December 2026)

Goals: better flashcards, exam-style questions, accuracy and Grade 9 polish.

- **Flashcards:** sections added by notes/*.js now make cards only from labelled points, “Common mistakes” and
  “Key terms” (worked examples and long sentences made poor “first words … rest” cards, which also became poor
  Exam mixer questions). Hand-written question cards go in `notes/cards-<subject>.js` as `cards: [[q, a], …]`
  (kind "qa" in buildCards).
- **Exam questions:** new Orbit practice papers go in `vault/papers/<subject>/` (own questions, mark schemes and
  topic tags), built with `python3 tools/vault_build.py`.

**Where Session 2 ended (1 December 2026):**
- Hand-written question cards for every content subject (Biology, Chemistry, Physics, Psychology, Geography, RS,
  English Literature, Spanish): about 1,700 cards. The deck is now about 9,600 cards.
- A Grade 9 insight on every subtopic of every subject (about 600 added; Maths uses the method-note tip).
- 15 new Orbit practice papers, so the Vault has 18 in all: Biology 1–2, Chemistry 1–2, Physics 1–2, Maths 1–2,
  Further Maths 1, Psychology 1–2, Geography 1–2, RS 1–2, English Literature 1–2, Spanish Reading. Every topic tag
  is real and every numerical answer was checked by computation.
- Evaluation sections for Psychology theories that only had description; 12-mark angles for six RS Themes issues.
- To check by hand: grade boundaries on practice papers are estimates; the English Literature unseen poems
  (Rossetti, Yeats) are public domain; Spanish texts are original.

### Session 2 log
- Card generator changed (labels only from extra sections; qa cards). Biology question cards for 4.1–4.4.
- Biology question cards for 4.5–4.7 (bhom, binh, beco).
- Chemistry question cards for every topic (notes/cards-chemistry.js).
- Physics question cards for every topic (notes/cards-physics.js).
- Exam questions: new Orbit practice papers in the Vault — Biology Paper 2 set A (33 marks), Chemistry Papers 1 and 2 set A (31 and 29 marks), with mark schemes, 6-mark level descriptors and topic tags (so they feed topic practice and Questions to redo).
- Physics Papers 1 and 2 set A (29 and 30 marks). tests/vault-check.mjs opens every Vault paper and the Check papers page: all 8 papers open, every topic tag is real.
- Psychology and Geography question cards (notes/cards-psychology.js, notes/cards-geography.js).
- Vault: Psychology Paper 2 set A (30 marks, with a 9-marker) and Geography Paper 1 set A (32 marks, 4-markers and a 9+3 SPaG question).
- Vault: Geography Paper 2 set A (27 marks), RS Paper 1 set A (Christianity and Buddhism, 49 marks with two 12-markers + SPaG) and RS Paper 2 set A (Themes B and D, 27 marks). 13 Vault papers in total; all open, all tags real.
- Vault: English Literature Paper 1 set A (Macbeth soliloquy + A Christmas Carol extract, 64 marks incl. AO4) and Paper 2 set A (An Inspector Calls, Remains comparison, unseen Rossetti/Yeats, 96 marks). Unseen poems are public domain. 15 Vault papers.
- Cards: hand-written question cards for Religious Studies (about 220 cards across every Christianity, Buddhism and Themes subtopic).
- Cards: hand-written question cards for English Literature (about 210 cards: plot by act/stave, characters with key quotations, themes, context, methods, all 15 Power and conflict poems).
- Cards: hand-written cards for Spanish (about 260: Spanish → English vocabulary for every theme, plus grammar and tense formation cards and festival facts).
- Vault: Maths Paper 2 set A (calculator, 41 marks: compound interest, reverse %, depreciation, SOHCAHTOA, sine and cosine rules, ½ab sin C, cone, quadratic formula, simultaneous equations, bounds, density, inverse proportion, iteration, tree diagram). Every answer checked by computation.
- Grade 9: insights for the 108 Biology subtopics that had none (notes/g9-biology.js).
- Grade 9: insights for the 115 Chemistry subtopics that had none (notes/g9-chemistry.js).
- Grade 9: insights for the 110 Physics subtopics that had none (notes/g9-physics.js).
- Grade 9: insights for the 101 Geography subtopics that had none (notes/g9-geography.js); case-study facts checked against the notes.
- Grade 9: insights for the remaining Psychology (68) and Spanish (89) subtopics. Every non-maths subtopic on the site now has a Grade 9 insight.
- Grade 9: tips for the eight Maths method notes that had none. Every Maths and Further Maths subtopic now has one.
- Psychology: Evaluation sections for the 12 theory subtopics that only had description (Bartlett, Piaget, Dweck, Willingham, agency theory, Sapir-Whorf, Darwin, Hebb, synaptic transmission), each pointing to its Named Studies write-up.
- RS: 12-mark angles (statement, for, against, conclusion idea, with sources) for Human sexuality, Origins of the universe, Abortion, Euthanasia, Death penalty and Reasons for crime.
- Vault: Further Maths Paper 1 set A (non-calculator, 37 marks: binomial, factor theorem, stationary points and second derivative, tangent, circle, matrices, trig equation, surds, three unknowns, limits, range). Answers checked with a computer algebra system. 17 Vault papers.
- Vault: Spanish Paper 3 (Reading, Higher) set A, 29 marks: three original Spanish texts (family and future plans, the Feria de Abril, young people and phones) with questions in English, and a translation into English. 18 Vault papers.
- Biology notes rewritten as one complete source (notes/biology.js): the "In more depth" sections are folded into the
  notes, every subtopic has key facts, explanations and an exam-style question or common mistakes, and about 100
  diagrams and tables (notes/figs-biology.js) sit in the notes. New subtopics: "The lungs and gas exchange" and
  "Impact of environmental change". Biology flashcard progress resets, because the card text changed.
- Chemistry notes rewritten as one complete source (notes/chemistry.js), as Biology was: the "In more depth" sections
  are folded in, every subtopic has key facts, explanations, worked examples, an exam-style question with mark-scheme
  answers or common mistakes, and a Grade 9 insight. 100 diagrams and tables (notes/figs-chemistry.js) sit in the
  notes. Chemistry flashcard progress resets, because the card text changed.
- Physics notes rewritten as one complete source (notes/physics.js), as Biology and Chemistry were: the "In more depth"
  sections are folded in, every subtopic has key facts, explanations, worked examples, an exam-style question with
  mark-scheme answers or common mistakes, and a Grade 9 insight. About 105 diagrams and tables (notes/figs-physics.js)
  sit in the notes. Equations are marked "(given)" where they are on the AQA equation sheet (T = 1/f and magnification
  included). Physics flashcard progress resets, because the card text changed.
- Maths and Further Maths notes rewritten as one complete source each (notes/maths.js, notes/further-maths.js), kept
  concise: every subtopic keeps its method steps and facts, and gains an exam-style question with mark-scheme ticks and
  common mistakes. 56 diagrams and tables (notes/figs-maths.js: graph shapes, transformations, circle theorems,
  trigonometry, statistics charts, matrices, calculus) sit in the notes. The formula-sheet notes match AQA's 2027
  Higher tier insert. No flashcard progress is lost.
- English Literature notes rewritten as one complete source (notes/english-literature.js) for Macbeth, A Christmas
  Carol, An Inspector Calls, Power and Conflict and unseen poetry: the "In more depth" sections are folded into the key
  points, and most subtopics gain an exam-style question with what earns AO1, AO2 and AO3 marks, plus common mistakes.
  27 diagrams and tables (notes/figs-english-literature.js: plot timelines, character maps and arcs, context timelines,
  the Great Chain of Being, the poem grid and best pairs, essay and timing plans) sit in the notes. Unseen timing now
  adds up to 45 minutes. Some English Literature flashcard progress may reset; the hand-written cards are unchanged.
- Flashcards synced with the rewritten Biology, Chemistry, Physics and English Literature notes. Exam-style questions
  and worked examples are now cards (question on the front, mark scheme on the back), each subtopic's common mistakes
  are a card, and short "Term: meaning" points in the notes become term cards: about 660 new cards. The hand-written
  English Literature cards now paraphrase An Inspector Calls and the post-1900 poems, as the notes do, and the unseen
  poetry timings agree everywhere (30 minutes for the 24-mark question including reading, 15 for the 8-mark one).
  Maths and Further Maths have no flashcards by design (they use Practice and Mastery), so they are unchanged.
- Geography notes rewritten as one complete source (notes/geography.js) for all 102 subtopics: the "In more depth"
  sections are folded into the key points, and every subtopic gains an exam-style question with AQA-style mark-scheme
  points (2 to 9 marks), common mistakes and, where useful, extra explanation. 63 diagrams and tables
  (notes/figs-geography.js: plate margins, atmospheric circulation, tropical storms, coastal, river and glacial
  landforms, hydrographs, the DTM, population pyramids, the UK energy mix, map skills, the enquiry process and exam
  plans) sit in the notes. Facts updated: UK population about 69 million (ONS, mid-2024), global warming about
  1.2–1.3 °C, Rio about 6.2 million (2022 census), the UK's 2024 electricity mix (DESNZ). The NEE case study label is
  gone, as Nigeria is in. Geography flashcards now include the exam questions and common mistakes (about 270 new
  cards); existing card progress is kept where the card text is unchanged.
- Psychology notes rewritten as one complete source (notes/psychology.js) for all 102 subtopics: the "In more depth"
  sections are folded into the key points, and every subtopic gains an exam-style question with AQA-style mark-scheme
  points (2 to 9 marks), common mistakes and, where useful, extra explanation. 74 diagrams and tables
  (notes/figs-psychology.js: the multi-store model, serial position curve, depth cues and illusions, Piaget's stages
  and tasks, research-methods tables, Asch, Milgram, the bystander effect, the waggle dance, the nervous system, neuron,
  synapse, brain lobes, CBT, Kaij and Wiles results, and exam plans) sit in the notes. Psychology flashcards now include
  the exam questions and common mistakes (about 210 new cards); existing card progress is kept where the card text is
  unchanged.
- Religious Studies notes rewritten as one complete source (notes/religious-studies.js) for all 105 subtopics: the
  "In more depth" sections are folded into the key points (near-duplicates removed), and every subtopic gains an
  exam-style question in AQA's 2026 format (1-mark multiple choice and short answer, 4-mark influence/different/similar,
  6-mark with a named and applied source, 12-mark evaluation) with mark-scheme points, and common mistakes. 75 diagrams
  and tables (notes/figs-religious-studies.js: the problem of evil, the Shield of the Trinity, Holy Week, salvation,
  sacraments, baptism, Communion, pilgrimage, the Wheel of Life, the Buddha's life, the Middle Way, the Four Noble
  Truths, the Eightfold Path wheel, Theravada and Mahayana, meditation, death rites, precepts and perfections, theme
  views tables, just war, punishment, and exam plans and levels). Exam technique now follows the 2026 specimen
  mark scheme (AQA, sample assessment materials v1.2). Facts updated: assisted dying bill fell in the Lords (April
  2026); abortion decriminalised for women in England and Wales (Crime and Policing Act 2026); no-fault divorce
  (2022); Sarah Mullally first woman Archbishop of Canterbury (2026). New points: whether causing suffering can be
  good, and the principle of utility. RS flashcards now include the exam questions and mistakes (about 225 new cards).
- Spanish notes rewritten as one complete source (notes/spanish.js) for all 60 subtopics, vocabulary included (the
  extra vocabulary that spanish.js used to merge at run time now sits in the notes, word for word, and g9-spanish.js
  is folded in). Every subtopic gains an exam-style question in the AQA 8692 Higher format (translations both ways,
  role-play and photo-card prompts, dictation spelling, 90- and 150-word plans) with model answers, and common
  mistakes; vocabulary topics gain useful sentences; grammar examples become Spanish-English pairs. 54 diagrams and
  tables (notes/figs-spanish.js: a tense timeline, conjugation tables, preterite v imperfect, the subjunctive and its
  triggers, si clauses, ser and estar, gustar, the boot, pronouns, por and para, the four papers, sound-spelling,
  stress rules, the photo card and writing plans). Exam details checked against AQA's 8692 specification; the old
  claims that Listening and Reading questions are partly in Spanish are gone. Fixes: la lengua is not "English";
  "viajamos por tren" replaced. About 440 new flashcards; existing card progress is kept where the card text is unchanged.
- 11 December 2026: site-wide gap audit. Biology and Chemistry (written first) lacked the "Exam-style question" and
  "Common mistakes" sections the later subjects have. Added `notes/exam-biology.js` (~95 subtopics) and
  `notes/exam-chemistry.js` (~60 subtopics), loaded after each subject's notes and merged by `applyExtraNotes()`.
  Psychology: extra labelled key facts for James-Lange, serotonin, negative schemas and genetics of addiction (Kaij).
