/* The Orchard: Mock Reflection data (mock.js shows it).
   Each mock lists its sections in paper order with the score for each. Every section has:
   - verdict: one line on how it went
   - learn:   "I can..." checks, each linked to a subtopic in the subject's notes (sub)
   - quiz:    quick recall questions with answers
   - exam:    exam-style questions with mark-scheme points (self-marked, one mark per point up to the total)
   - mistakes and tricks: what loses marks, and ways to remember
   A mock's plan is a list of weeks of tasks that can be ticked off.
   papers: ids of Vault papers that belong to this mock. They are uploaded privately on
   The Vault → Manage papers, shown only here (not in the Vault's lists), and open in the Vault's paper view.
   Each mock gets its own subject tab. Optional: noun ("section" or "paper"), retestEg (placeholder for a
   re-test's name), split as [label, %] pairs instead of per-section ids, and a third item on a learn check
   naming its notes topic, for mocks whose sections cover more than one topic.
   topics (optional): when the scored sections are whole papers that test everything (like Maths), the
   revision is by topic instead. Each topic is shaped like a section without a score, plus pri (its
   priority label) and about (its share of the marks); plan tasks then name topic ids. */
const MOCKS = [
  {
    id: "psy-mock-2026",
    subject: "Psychology",
    view: "psychology",
    title: "Psychology mock",
    when: "Autumn 2026",
    pct: 58,
    grade: "5",
    split: { brain: 45, rm: 30, per: 15, mem: 10 },
    papers: ["psy-mock-reflection"],
    sections: [
      {
        id: "mem", name: "Memory", topic: "pmem", score: 20, out: 25,
        verdict: "Your strongest section. Keep it fresh with short quizzes so it stays at 20+.",
        learn: [
          ["I can explain encoding, storage and retrieval, and the acoustic, visual and semantic types of encoding.", "Encoding, storage and retrieval"],
          ["I can describe episodic, semantic and procedural memory with an example of each.", "Types of long-term memory"],
          ["I can draw the multi-store model from memory and give two strengths and two weaknesses.", "The multi-store model"],
          ["I can give the capacity and duration of STM and LTM.", "Capacity and duration of STM and LTM"],
          ["I can describe Murdock’s study and explain primacy and recency using the multi-store model.", "Murdock (1962): the serial position effect"],
          ["I can explain reconstructive memory and describe and evaluate War of the Ghosts.", "Bartlett (1932): War of the Ghosts"],
          ["I can explain proactive and retroactive interference, context and false memories with examples.", "Interference"]
        ],
        quiz: [
          ["What are the three stages of memory?", "Encoding (putting information in), storage (keeping it) and retrieval (getting it back out)."],
          ["Which type of encoding is based on meaning?", "Semantic encoding. Acoustic is by sound, visual is by how it looks."],
          ["Give the capacity and duration of short-term memory.", "About 7 ± 2 items (Miller), for about 18 to 30 seconds without rehearsal."],
          ["In the serial position effect, why are the first words remembered well?", "The primacy effect: the first words were rehearsed most, so they passed into long-term memory."],
          ["Why are the last words remembered well?", "The recency effect: they are still in short-term memory when recall starts."],
          ["What happened to the War of the Ghosts story when it was retold?", "It got shorter, and unfamiliar details were changed to fit English culture (e.g. canoes became boats). Memory is reconstructed using schemas."],
          ["Proactive or retroactive? You keep writing last year’s date in January.", "Proactive interference: old learning gets in the way of new learning."],
          ["What did Godden and Baddeley (1975) find?", "Divers recalled words better when tested in the same place they learned them (underwater or on land). Context acts as a retrieval cue."],
          ["Which type of long-term memory holds how to ride a bike?", "Procedural memory."]
        ],
        exam: [
          { q: "Evaluate the multi-store model of memory.", m: 4, p: [
            "Strength: supported by the serial position effect (Murdock): primacy shows LTM and recency shows STM are separate stores.",
            "Strength: case studies of brain damage (e.g. patients with LTM loss but working STM) suggest separate stores.",
            "Weakness: too simple. LTM is not one store: there are episodic, semantic and procedural memories.",
            "Weakness: rehearsal is not the only way into LTM; we remember some things without rehearsing them (e.g. shocking events)."
          ], tip: "Each evaluation point needs three parts: the point, the evidence or example, and what it means for the model." },
          { q: "Describe Murdock’s serial position effect study.", m: 4, p: [
            "Aim: to see whether a word’s position in a list affects how likely it is to be recalled.",
            "Method: participants were given lists of words and recalled them in any order (free recall).",
            "Results: words at the start (primacy) and end (recency) were recalled best; words in the middle were recalled least.",
            "Conclusion: supports separate STM and LTM stores, as in the multi-store model."
          ] },
          { q: "Ellie learned Spanish last year and has started French. When she tries to say French words, Spanish ones come out. Identify and explain the type of interference.", m: 2, p: [
            "Proactive interference.",
            "Old learning (Spanish) is disrupting new learning (French), and it is strong because the two are similar."
          ] }
        ],
        mistakes: [
          "Mixing up primacy and recency. Primacy = first = long-term memory; recency = recent = short-term memory.",
          "Mixing up proactive and retroactive. PRO = previous gets in the way; RETRO = the new one rewrites the old.",
          "Evaluating with “it’s a good model”. Always back a point with a study or example."
        ],
        tricks: [
          "STM is the 7-Up store: about 7 items, about 18–30 seconds.",
          "Bartlett = Bending stories to fit what you know (schemas)."
        ]
      },
      {
        id: "per", name: "Perception", topic: "pper", score: 18, out: 25,
        verdict: "Solid. The marks you dropped are usually in explaining illusions and in evaluating the two theories. Sharpen those.",
        learn: [
          ["I can explain the difference between sensation and perception.", "Sensation versus perception"],
          ["I can name and explain the four monocular depth cues: height in plane, relative size, occlusion, linear perspective.", "Monocular depth cues"],
          ["I can explain retinal disparity and convergence.", "Binocular depth cues"],
          ["I can explain illusions by ambiguity, misinterpreted depth cues, size constancy and fiction, with an example of each.", "Visual illusions"],
          ["I can describe and evaluate Gibson’s direct theory (bottom-up).", "Gibson’s direct theory"],
          ["I can describe and evaluate Gregory’s constructivist theory (top-down).", "Gregory’s constructivist theory"],
          ["I can explain how culture, motivation, emotion and expectation affect perceptual set.", "Perceptual set: culture"],
          ["I can describe and evaluate Gilchrist and Nesberg and Bruner and Minturn.", "Gilchrist and Nesberg (1952)"]
        ],
        quiz: [
          ["What is the difference between sensation and perception?", "Sensation is detecting information through the senses; perception is the brain making sense of it."],
          ["Name the four monocular depth cues.", "Height in plane, relative size, occlusion and linear perspective."],
          ["What is retinal disparity?", "Each eye sees a slightly different image. The bigger the difference, the closer the object."],
          ["Which illusion is an example of fiction?", "The Kanizsa triangle: we see a white triangle that isn’t there."],
          ["Which illusions come from misinterpreted depth cues?", "The Müller-Lyer and Ponzo illusions."],
          ["Which illusion is about ambiguity?", "Rubin’s vase (a vase or two faces) or the Necker cube."],
          ["Is Gibson’s theory top-down or bottom-up?", "Bottom-up: everything we need is in the sensory information. Gregory’s is top-down."],
          ["What is motion parallax?", "When we move, near objects seem to pass quickly and far ones slowly. Gibson said this gives us depth."],
          ["What did Bruner and Minturn find?", "An ambiguous figure was seen as a B after letters and as 13 after numbers: expectation affects perception."],
          ["What did Gilchrist and Nesberg find?", "Hungry participants rated pictures of food as brighter in colour than people who had eaten: motivation affects perception."],
          ["What did Hudson (1960) show?", "Some participants with little experience of pictures did not use depth cues the same way, so thought the hunter was aiming at the elephant. Culture affects perceptual set."]
        ],
        exam: [
          { q: "Use Gregory’s constructivist theory to explain the Müller-Lyer illusion.", m: 4, p: [
            "The two lines are the same length, but the one with outward fins looks longer.",
            "Outward fins look like the inside corner of a room (further away); inward fins look like the outside corner of a building (nearer).",
            "The brain applies size constancy, so the line it judges further away is seen as longer.",
            "This shows perception is constructed from past experience (top-down), and the inference here is wrong."
          ] },
          { q: "Evaluate Gibson’s direct theory of perception.", m: 4, p: [
            "Strength: explains how perception can be fast and accurate in the real world, which helps survival.",
            "Strength: supported by motion parallax, e.g. pilots using cues in the light to land planes.",
            "Weakness: cannot explain visual illusions, where the brain gets it wrong.",
            "Weakness: cannot explain perceptual set: culture and expectation change what people perceive, so past experience must matter."
          ] },
          { q: "Explain how culture can affect perceptual set. Refer to research in your answer.", m: 3, p: [
            "Perceptual set: a readiness to perceive things in a certain way, shaped by past experience.",
            "Hudson showed participants a picture of a hunter, an antelope and an elephant; some with little experience of pictures thought the hunter was aiming at the elephant.",
            "They didn’t use the depth cues (relative size, occlusion) as Western viewers do, so culture shapes perception."
          ] }
        ],
        mistakes: [
          "Naming a depth cue without explaining how it shows depth.",
          "Putting Müller-Lyer under ambiguity. It is misinterpreted depth cues.",
          "Swapping Gibson and Gregory. Gibson = Given (bottom-up), Gregory = Guesses (top-down)."
        ],
        tricks: [
          "Gibson is Given everything in the light; Gregory Guesses from experience.",
          "Perceptual set factors: Culture, Motivation, Emotion, Expectation = “Can My Eyes Expect?”"
        ]
      },
      {
        id: "rm", name: "Research methods", topic: "prm", score: 15, out: 25,
        verdict: "Ten marks are within reach. Research methods turns up on both papers, so every mark gained here counts twice.",
        learn: [
          ["I can write a directional, a non-directional and a null hypothesis for any study, with the DV operationalised.", "Hypotheses"],
          ["I can pick out the IV and DV in a scenario, operationalise them, and explain how to control extraneous variables.", "Variables"],
          ["I can describe random, opportunity, systematic and stratified sampling with a strength and weakness of each.", "Sampling methods"],
          ["I can explain independent groups, repeated measures and matched pairs, order effects and counterbalancing.", "Experimental designs"],
          ["I can name and explain the ethical issues: consent, deception, confidentiality, right to withdraw, protection from harm, debriefing.", "Ethics"],
          ["I can compare laboratory, field and natural experiments.", "Laboratory, field and natural experiments"],
          ["I can explain open and closed questions and structured and unstructured interviews.", "Interviews and questionnaires"],
          ["I can explain positive, negative and no correlation, and why correlation doesn’t show cause.", "Correlations"],
          ["I can calculate mean, median, mode and range, and say when each is best.", "Descriptive statistics"],
          ["I can choose the right graph (bar chart, histogram, scatter diagram) and describe a normal distribution.", "Graphs and tables"],
          ["I can work out percentages, fractions, ratios, standard form and significant figures.", "Maths skills"],
          ["I can explain reliability and validity and how to improve each.", "Reliability and validity"]
        ],
        quiz: [
          ["What is the difference between the IV and the DV?", "The IV is what the researcher changes; the DV is what is measured."],
          ["One group revises with music, one in silence, then both do a 20-word test. What are the IV and DV?", "IV: music or silence. DV: number of words recalled out of 20."],
          ["What does a directional hypothesis do?", "Predicts which way the difference will go, e.g. “People who revise in silence will recall more words out of 20 than people who revise with music.”"],
          ["What is a null hypothesis?", "It says there will be no difference (or relationship), and any difference found is due to chance."],
          ["What is an opportunity sample, and its main weakness?", "Using people who are available at the time. Quick, but biased, so it may not represent the target population."],
          ["How do you take a random sample?", "Give everyone in the target population an equal chance, e.g. names in a hat or a random number generator."],
          ["What is a stratified sample?", "Subgroups are sampled in the same proportions as in the target population. Most representative, but slow."],
          ["What problem does repeated measures cause, and how is it fixed?", "Order effects (practice, boredom or tiredness). Counterbalancing: half do A then B, half do B then A."],
          ["What problem does independent groups cause?", "Participant variables: differences between the people in each group. Random allocation or matched pairs reduce it."],
          ["What makes a natural experiment different?", "The IV happens naturally; the researcher doesn’t change it."],
          ["Reliability or validity: does the test measure what it claims to?", "Validity. Reliability means getting consistent results if repeated."],
          ["Which average is distorted by an extreme score?", "The mean. Use the median when there is an outlier."],
          ["Scores: 4, 7, 7, 8, 9, 11, 12. Find the mean, median, mode and range.", "Mean 58 ÷ 7 = 8.29 (8.3 to 2 s.f.); median 8; mode 7; range 12 − 4 = 8."],
          ["18 of 24 people conformed. Give the percentage, the fraction and the ratio of conformed to didn’t.", "75%; 3/4; 18:6 = 3:1."],
          ["Write 0.00045 in standard form.", "4.5 × 10⁻⁴"],
          ["Bar chart or histogram for continuous data?", "Histogram (bars touch). Bar charts are for separate categories (gaps between bars)."],
          ["What is a pilot study?", "A small trial run before the real study, to find and fix problems."],
          ["How should a researcher deal with deception?", "Debrief at the end: explain the true aim and offer to withdraw their data."],
          ["Why can’t a correlation show cause and effect?", "It only shows two things are related; a third variable could cause both."]
        ],
        exam: [
          { q: "A psychologist wants to find out whether caffeine affects reaction time. Write a directional hypothesis for this study.", m: 2, p: [
            "Names both conditions (e.g. drinking a cup of coffee vs drinking water).",
            "Predicts the direction with a measurable DV, e.g. “…will have faster reaction times, in milliseconds, on a computer test.”"
          ], tip: "“Caffeine affects reaction time” gets 0: it has no direction and nothing is measured." },
          { q: "The psychologist asked students in the school canteen to take part. Explain one strength and one weakness of this sampling method.", m: 4, p: [
            "Identifies it as an opportunity sample; strength: quick and easy.",
            "Explains the strength in context: the researcher just asks whoever is in the canteen, so no list of the population is needed.",
            "Weakness: biased and not representative.",
            "Explains in context: only people in the canteen at that time, so results can’t be generalised to all students."
          ] },
          { q: "The study used a repeated measures design. Explain why counterbalancing is needed and how it would be done.", m: 4, p: [
            "In repeated measures every participant does both conditions.",
            "This causes order effects: better second time from practice, or worse from boredom or tiredness.",
            "Counterbalancing: half do the caffeine condition first, half do the water condition first.",
            "Order effects are then spread equally across both conditions."
          ] },
          { q: "Ten participants scored: 3, 5, 5, 6, 7, 8, 8, 8, 9, 21. Calculate the median and explain why it is better than the mean here.", m: 3, p: [
            "Median = 7.5 (the middle two scores are 7 and 8).",
            "21 is an extreme score (an outlier).",
            "The mean (8.0) is pulled up by the outlier; the median is not affected, so it is more representative."
          ], tip: "Show your working. A wrong answer with the right method can still pick up a mark." },
          { q: "Participants were told the study tested reaction time, but they were then given a surprise memory test. Identify two ethical issues and explain how each should be dealt with.", m: 4, p: [
            "Deception: participants were misled about the real aim.",
            "Deal with it: a full debrief at the end explaining the true aim, offering to withdraw their data.",
            "Informed consent: they couldn’t agree to the real study because they didn’t know what it was.",
            "Deal with it: tell them at the start they can withdraw at any time, and ask for consent again after the debrief."
          ] },
          { q: "Evaluate the use of laboratory experiments in psychology.", m: 4, p: [
            "Strength: high control of extraneous variables, so cause and effect can be established.",
            "Strength: standardised procedures make it easy to repeat, so reliability can be checked.",
            "Weakness: artificial setting, so low ecological validity: people may act differently in real life.",
            "Weakness: demand characteristics: participants know they’re being studied and may change their behaviour."
          ] },
          { q: "Explain what is meant by a negative correlation, and why a correlation cannot show cause and effect.", m: 3, p: [
            "As one co-variable increases, the other decreases.",
            "A suitable example, e.g. the more hours of TV watched, the lower the test score.",
            "It only shows a relationship; a third variable may cause both."
          ] }
        ],
        mistakes: [
          "Hypotheses that aren’t operationalised. Say how the DV is measured.",
          "Mixing up the IV and DV. I change the IV; the DV is the Data.",
          "Naming a sampling method or design but not applying it to the study in the question. Use the scenario’s people and place.",
          "Calling it “random” when the researcher stopped people in the street. That is opportunity sampling.",
          "Dropping marks in calculations: show working, and give the decimal places or significant figures asked for.",
          "Saying a study is “unethical” without naming the issue and how to deal with it."
        ],
        tricks: [
          "IV = I Vary it. DV = Data Value.",
          "Reliability = Repeatable. Validity = Valid (measures what it should).",
          "Sampling: ROSS = Random, Opportunity, Systematic, Stratified."
        ]
      },
      {
        id: "brain", name: "Brain and neuropsychology", topic: "pbrain", score: 5, out: 25,
        verdict: "This is where the grade went: 20 of the 42 marks you lost. It is mostly facts and diagrams, so it is the quickest section to fix.",
        learn: [
          ["I can draw the nervous system: CNS (brain, spinal cord) and PNS (somatic, autonomic: sympathetic and parasympathetic).", "Central and peripheral nervous systems"],
          ["I can explain fight or flight step by step, including adrenaline and what the parasympathetic branch does afterwards.", "The autonomic nervous system and fight or flight"],
          ["I can describe the James-Lange theory in the right order and give a strength and a weakness.", "The James-Lange theory of emotion"],
          ["I can label a neuron (dendrites, cell body, axon, myelin sheath, axon terminal) and name sensory, relay and motor neurons.", "Neuron structure and function"],
          ["I can explain synaptic transmission using vesicles, neurotransmitters, synapse and receptors, and excitation and inhibition.", "Synaptic transmission"],
          ["I can describe and evaluate Hebb’s theory of learning and neuronal growth.", "Hebb’s theory of learning"],
          ["I can label the four lobes and the cerebellum and give each one’s job.", "The four lobes and the cerebellum"],
          ["I can name the motor, somatosensory, visual, auditory and language (Broca’s and Wernicke’s) areas and the lobe each is in.", "Localisation of function"],
          ["I can give the aim, method, results and conclusion of Penfield’s study, with two evaluation points.", "Penfield’s study of the interpretive cortex"],
          ["I can explain how CT, PET and fMRI scans work, with a strength and weakness of each.", "Brain scanning: CT, PET and fMRI"],
          ["I can describe and evaluate Tulving’s gold memory study.", "Tulving’s gold memory study (1989)"],
          ["I can explain how damage to one area (e.g. a stroke) affects behaviour, including the opposite side of the body.", "Neurological damage"]
        ],
        quiz: [
          ["What makes up the central nervous system?", "The brain and the spinal cord."],
          ["What are the two parts of the peripheral nervous system?", "The somatic nervous system (voluntary movement and the senses) and the autonomic nervous system (automatic functions like heart rate)."],
          ["Which branch of the autonomic nervous system produces fight or flight?", "The sympathetic branch. The parasympathetic branch calms the body back down (“rest and digest”)."],
          ["Which hormone do the adrenal glands release in fight or flight?", "Adrenaline."],
          ["Give three body changes in fight or flight.", "Any three: faster heart rate, faster breathing, pupils dilate, more sweating, digestion slows, less saliva, muscles tense."],
          ["James-Lange: what comes first, the emotion or the body’s arousal?", "The arousal. Event → physical arousal → brain interprets the arousal → emotion. “We are afraid because we tremble.”"],
          ["Name the three types of neuron and what each does.", "Sensory: from receptors to the CNS. Relay: between neurons inside the CNS. Motor: from the CNS to muscles and glands."],
          ["What does the myelin sheath do?", "Insulates the axon and speeds up the electrical impulse."],
          ["What crosses the synapse?", "Chemicals called neurotransmitters, released from vesicles in the axon terminal. The electrical impulse does not jump across."],
          ["Excitatory or inhibitory: which makes the next neuron more likely to fire?", "Excitatory. Inhibitory makes it less likely. Whether it fires depends on the total (summation)."],
          ["Hebb’s theory in one sentence?", "Neurons that fire together wire together: learning strengthens connections, forming cell assemblies, so the brain physically changes (plasticity)."],
          ["Which lobe holds the motor area?", "The frontal lobe. It controls voluntary movement."],
          ["Which lobe holds the somatosensory area, and what does it do?", "The parietal lobe. It processes touch, temperature and pain."],
          ["Where are the visual and auditory areas?", "Visual: occipital lobe (back). Auditory: temporal lobe (sides, by the ears)."],
          ["What does the cerebellum do?", "Balance and coordination of movement."],
          ["Broca’s area or Wernicke’s area: which is for producing speech?", "Broca’s area (left frontal lobe). Wernicke’s area (left temporal lobe) is for understanding language."],
          ["Damage to the left motor area affects which side of the body?", "The right side. Each hemisphere controls the opposite side (contralateral)."],
          ["Which scan uses X-rays, which a radioactive tracer, and which a magnetic field?", "CT uses X-rays; PET uses a radioactive tracer; fMRI uses a magnetic field to track oxygenated blood flow."],
          ["What did Penfield do?", "Electrically stimulated the temporal lobes of conscious epilepsy patients during surgery. Some reported vivid memories, like hearing a song: the interpretive cortex."],
          ["What did Tulving find?", "Thinking of episodic memories increased blood flow to the frontal lobe; semantic memories to the back of the cortex. Different memories, different areas."]
        ],
        exam: [
          { q: "Describe the fight or flight response.", m: 4, p: [
            "The brain (hypothalamus) detects a threat and activates the sympathetic branch of the autonomic nervous system.",
            "The adrenal glands release adrenaline into the bloodstream.",
            "One body change, e.g. heart rate and breathing rate increase to get oxygen to the muscles.",
            "A second change, e.g. pupils dilate or digestion slows; when the threat passes the parasympathetic branch returns the body to normal."
          ] },
          { q: "Explain how a message is passed from one neuron to the next.", m: 4, p: [
            "An electrical impulse travels down the axon to the axon terminal.",
            "Vesicles release neurotransmitters into the synapse (the synaptic gap).",
            "The neurotransmitters cross the gap and bind to receptors on the dendrites of the next neuron.",
            "Excitatory neurotransmitters make the next neuron more likely to fire; inhibitory ones make it less likely."
          ], tip: "Use the key words: impulse, axon terminal, vesicles, neurotransmitters, synapse, receptors." },
          { q: "Jas had a stroke on the left side of her brain. She understands what people say but struggles to speak, and her right arm is weak. Use localisation of function to explain her problems.", m: 4, p: [
            "Broca’s area, in the left frontal lobe, is responsible for producing speech, so it is likely damaged.",
            "Wernicke’s area (understanding language) is probably undamaged, because she understands speech.",
            "The motor area in the frontal lobe controls voluntary movement, so it is likely damaged.",
            "The brain controls the opposite side of the body, so damage on the left affects her right arm."
          ], tip: "Application questions: name the area, its lobe, its job, and link it to the person’s symptom." },
          { q: "Evaluate the James-Lange theory of emotion.", m: 4, p: [
            "Strength: matches experience: we often react first (jump at a noise) and feel fear afterwards.",
            "Explains this: shows physical arousal can come before the feeling.",
            "Weakness (Cannon): the same arousal (racing heart, sweating) happens in different emotions like fear and excitement, so arousal alone can’t tell us which emotion we feel.",
            "Weakness: emotions can be felt very quickly, faster than the body’s physical changes happen."
          ] },
          { q: "Outline one difference between PET scans and fMRI scans.", m: 2, p: [
            "PET uses a radioactive tracer injected into the body; fMRI uses a magnetic field to detect changes in oxygenated blood flow.",
            "So fMRI involves no radiation and is safer to repeat (or fMRI gives a clearer, more detailed image)."
          ] },
          { q: "Describe and evaluate Tulving’s gold memory study.", m: 6, p: [
            "Aim: to see whether episodic and semantic memories are linked to different areas of the brain.",
            "Method: six participants (including Tulving) were injected with radioactive gold and given PET scans while thinking about episodic or semantic memories.",
            "Results: episodic memories showed more activity in the frontal lobe; semantic memories in the back of the cortex.",
            "Conclusion: different types of long-term memory are stored in different areas, supporting the idea of separate LTM types.",
            "Weakness: tiny sample (only three of the six showed a clear difference), so it’s hard to generalise.",
            "Weakness: Tulving was a participant and knew the aim, which could bias the results. Strength: brain scans give objective, scientific data."
          ] },
          { q: "Describe and evaluate Hebb’s theory of learning and neuronal growth.", m: 9, p: [
            "When we learn, neurons fire together and form cell assemblies.",
            "Repeated use strengthens the synaptic connections between them (“neurons that fire together wire together”).",
            "The more something is practised, the stronger and quicker the pathway becomes.",
            "The brain is plastic: it physically changes with experience as new connections grow.",
            "Strength: explains learning in physical, scientific terms, and later research on brain plasticity supports it (e.g. taxi drivers’ larger hippocampus, Maguire).",
            "Strength: useful for education: repetition and practice strengthen learning.",
            "Weakness: reductionist: reduces learning to neurons and ignores motivation, emotion and social factors.",
            "Weakness: hard to observe cell assemblies directly in living people.",
            "Balanced judgement: e.g. a useful biological explanation, but not a complete one."
          ], tip: "In a 9-marker, aim for about half description and half evaluation, and end with a judgement." }
        ],
        mistakes: [
          "Swapping sympathetic and parasympathetic. Sympathetic = Stress; Parasympathetic = Peace.",
          "Writing James-Lange the wrong way round. Always write the arrow chain: event → arousal → interpretation → emotion.",
          "Saying the electrical impulse jumps across the synapse. It becomes a chemical message (neurotransmitters).",
          "Vague answers like “the frontal lobe controls things”. Name the area and the lobe: “the motor area in the frontal lobe controls voluntary movement”.",
          "Forgetting that the brain controls the opposite side of the body.",
          "Swapping Tulving’s results. Episodic = frontal; semantic = back.",
          "Long answers that only describe. In 6- and 9-mark questions, half the marks are for evaluation."
        ],
        tricks: [
          "Lobes: Frontal = Forward movement (motor); Parietal = Physical feelings (touch); Occipital = Optics (vision); Temporal = Tunes (hearing, by your temples).",
          "Neurons in order: Sensory → Relay → Motor = “Senses Reach Muscles”.",
          "Scans: CT = Camera (X-ray picture); PET = Particles (radioactive tracer); fMRI = Magnet.",
          "Tulving: Episodes up front (frontal), Semantics at the back.",
          "Broca = Broken speech (can’t produce it); Wernicke = Words don’t make sense (can’t understand them)."
        ]
      }
    ],
    plan: [
      { title: "Week 1: Rebuild Brain and neuropsychology", note: "Most of the lost marks are here, so start here. 30–40 minutes a day.", tasks: [
        ["brain", "Nervous system and fight or flight: read the notes, then draw the nervous system from memory."],
        ["brain", "Neurons and synaptic transmission: label a neuron and write the four-step synapse chain from memory."],
        ["brain", "Lobes and localisation: label a blank brain three times, until it’s perfect."],
        ["brain", "James-Lange and Hebb: write the description and two evaluation points for each."],
        ["brain", "Penfield, Tulving, brain scans and neurological damage."],
        ["brain", "Brain quick quiz: keep going until you get 16 of 20 right."],
        ["brain", "Brain exam questions 1–3. Mark them with the mark scheme."]
      ] },
      { title: "Week 2: Research methods, and lock in Brain", note: "Research methods is on both papers, so these marks count twice.", tasks: [
        ["rm", "Hypotheses, variables, sampling and designs: do the first half of the quiz."],
        ["rm", "Maths skills: do every calculation question and show your working."],
        ["rm", "Ethics, methods, correlations, reliability and validity: finish the quiz."],
        ["rm", "Research methods exam questions. Mark them honestly."],
        ["brain", "Brain: redo only the quiz questions you missed, then exam questions 4–5."],
        ["brain", "Brain: write everything you know on a blank page, then check it against your notes. Then do the 6- and 9-mark questions."]
      ] },
      { title: "Week 3: Polish, then re-test", note: "Keep the strong sections strong and check the weak ones have moved.", tasks: [
        ["per", "Perception quiz and exam questions."],
        ["mem", "Memory quiz, to keep it fresh."],
        ["brain", "Timed: answer every Brain exam question in 25 minutes, as in the real exam."],
        ["", "Re-test: do a Psychology paper in the Vault or the Exam mixer, then log your section scores below."]
      ] }
    ]
  }  ,
  {
    id: "maths-mock-2026",
    subject: "Maths",
    view: "maths",
    title: "Maths mock",
    when: "Autumn 2026",
    pct: 86,
    grade: "8",
    noun: "paper",
    retestEg: "e.g. June 2023 Paper 1",
    split: [
      ["The last third of each paper", 40],
      ["Timed full papers", 30],
      ["Checking for slips", 15],
      ["Quick recall", 15]
    ],
    papers: ["maths-mock-p1", "maths-mock-p2"],
    /* The scores are per paper. Every paper can test any topic, so the revision is by topic area
       (topics below), aimed at the content that separates a grade 8 from a grade 9. */
    sections: [
      { id: "p1", name: "Paper 1 (non-calculator)", score: 68, out: 80 },
      { id: "p2", name: "Paper 2 (calculator)", score: 53, out: 60 }
    ],
    topics: [
      {
        id: "alg", name: "Algebra", pri: "Most marks", about: "About 30% of every paper",
        verdict: "The biggest strand and the one in most of the last questions. Grade 9 algebra is proof, algebraic fractions, functions and quadratics.",
        learn: [
          ["I can write an algebraic proof with n, 2n and 2n + 1, and finish with a sentence that says what it proves.", "Identities and algebraic proof", "malg"],
          ["I can add, subtract and simplify algebraic fractions, factorising first.", "Simplifying algebraic fractions", "malg"],
          ["I can find composite and inverse functions.", "Composite and inverse functions", "mseq"],
          ["I can find the nth term of a quadratic sequence.", "Quadratic sequences", "mseq"],
          ["I can complete the square and use it to find a turning point.", "Completing the square", "meq"],
          ["I can solve a linear and a quadratic equation simultaneously by substitution.", "Linear and quadratic simultaneous equations", "meq"],
          ["I can use an iteration formula on my calculator and give the answer to the accuracy asked.", "Iteration", "meq"]
        ],
        quiz: [
          ["f(x) = 2x + 1 and g(x) = x². What is fg(x)?", "fg(x) = f(x²) = 2x² + 1. Do g first, then f."],
          ["Find the inverse of f(x) = (x − 4)/3.", "f⁻¹(x) = 3x + 4. Write y = (x − 4)/3 and rearrange for x."],
          ["How do you show a number is even in a proof?", "Write it as 2n (or 2 × something) for an integer n. Odd numbers are 2n + 1."],
          ["Factorise 2x² + 7x + 3.", "(2x + 1)(x + 3)."],
          ["Write x² + 6x + 2 in the form (x + a)² + b. What is the turning point?", "(x + 3)² − 7. The turning point is (−3, −7)."],
          ["Find the nth term of 2, 9, 20, 35, …", "Second difference 4, so 2n². Take that away to leave 0, 1, 2, 3, which is n − 1. So 2n² + n − 1."],
          ["Using xₙ₊₁ = ∛(5 − xₙ) with x₀ = 1, find x₁.", "∛4 = 1.587… Use ANS on the calculator so you can keep pressing =."],
          ["Solving simultaneous equations with a circle gives x = 2 and x = −3. What else do you need?", "The y-value for each x. The answers are pairs of coordinates."]
        ],
        exam: [
          { q: "Paper 1 style. Prove that the sum of any three consecutive integers is a multiple of 3.", m: 3, p: [
            "Writes the integers as n, n + 1 and n + 2.",
            "Adds them to get 3n + 3.",
            "Writes 3n + 3 = 3(n + 1) and says this is a multiple of 3."
          ], tip: "The last mark is for the conclusion. Factorise to show the 3, and say it in words." },
          { q: "Paper 1 style. Simplify fully: (x² − 9)/(2x² + 5x − 3).", m: 3, p: [
            "Factorises the top: (x − 3)(x + 3).",
            "Factorises the bottom: (2x − 1)(x + 3).",
            "Cancels to get (x − 3)/(2x − 1)."
          ], tip: "If nothing cancels after factorising, check your factorising: these questions are written to cancel." },
          { q: "Solve the simultaneous equations y = x + 1 and x² + y² = 13.", m: 5, p: [
            "Substitutes: x² + (x + 1)² = 13.",
            "Expands and simplifies to 2x² + 2x − 12 = 0 (or x² + x − 6 = 0).",
            "Factorises: (x + 3)(x − 2) = 0.",
            "x = 2, y = 3.",
            "x = −3, y = −2."
          ], tip: "Give the answers as pairs. Each x needs its own y." }
        ],
        mistakes: [
          "Proofs that check a few numbers instead of using n. Examples never prove anything.",
          "Not showing every step on “show that” questions: the answer is given, so all the marks are for the working.",
          "Expanding (x + 1)² as x² + 1. Write it out as (x + 1)(x + 1).",
          "Doing fg(x) in the wrong order: g goes first.",
          "Stopping at the x-values in simultaneous equations and losing the last mark."
        ],
        tricks: [
          "Composite functions: fg(x) means “g first”. Read it from the inside out, like brackets.",
          "Completing the square: halve the x-coefficient for the bracket, then take its square away.",
          "Proof checklist: define n, write the expression, simplify, factorise, then a sentence."
        ]
      },
      {
        id: "geo", name: "Geometry and trigonometry", pri: "Next", about: "About 20% of every paper",
        verdict: "Lots of grade 9 marks: exact trig values, circle theorems with reasons, the sine and cosine rules, 3D trig and vectors.",
        learn: [
          ["I can give the exact values of sin, cos and tan of 0°, 30°, 45°, 60° and 90°.", "Exact trig values", "mtri"],
          ["I can name the circle theorems and give a reason for every angle I work out.", "Angle theorems", "mcirc"],
          ["I can use the sine rule and the cosine rule, and choose the right one from what I’m given.", "Cosine rule", "mtri"],
          ["I can use ½ab sin C to find the area of any triangle.", "Area of a triangle (½ab sin C)", "mtri"],
          ["I can find lengths and angles in 3D shapes with Pythagoras and trigonometry.", "3D Pythagoras and trigonometry", "mtri"],
          ["I can write vector paths and prove that points lie on a straight line.", "Vector geometry and proof", "mvec"],
          ["I can use similar shapes with area and volume scale factors.", "Similar shapes: area and volume", "msim"]
        ],
        quiz: [
          ["What are sin 30°, cos 30° and tan 45°?", "sin 30° = 1/2, cos 30° = √3/2, tan 45° = 1."],
          ["The angle at the centre is ____ the angle at the circumference.", "Twice. Angles in the same segment are equal, and the angle in a semicircle is 90°."],
          ["What is the angle between a tangent and a radius?", "90°."],
          ["When do you use the cosine rule to find a side?", "When you know two sides and the angle between them. a² = b² + c² − 2bc cos A."],
          ["When do you use the sine rule?", "When you know a side and its opposite angle, plus one more side or angle. a/sin A = b/sin B."],
          ["What is the area of a triangle with sides 8 cm and 11 cm and 40° between them?", "½ × 8 × 11 × sin 40° = 28.3 cm² (3 s.f.)."],
          ["Two shapes are similar with a length scale factor of 3. What is the volume scale factor?", "27 (3³). The area scale factor is 9 (3²)."],
          ["How do you show three points A, B and C lie on a straight line with vectors?", "Show AB is a multiple of BC (or AC), and say they share point B."]
        ],
        exam: [
          { q: "Paper 1 style. A, B, C and D are points on a circle. Angle ABC = 108°. Work out angle ADC. Give a reason for your answer.", m: 2, p: [
            "Angle ADC = 72°.",
            "Reason: opposite angles in a cyclic quadrilateral add up to 180°."
          ], tip: "Write the theorem in full. “Cyclic quad” alone can lose the reason mark." },
          { q: "Paper 1 style. Work out the exact value of sin 60° × tan 30°.", m: 2, p: [
            "Uses sin 60° = √3/2 and tan 30° = 1/√3 (or √3/3).",
            "Answer: 1/2."
          ] },
          { q: "Calculator. In triangle ABC, AB = 9 cm, AC = 14 cm and angle BAC = 52°. Work out the length of BC to 3 significant figures.", m: 3, p: [
            "Uses the cosine rule: BC² = 9² + 14² − 2 × 9 × 14 × cos 52°.",
            "BC² = 121.85… (allow 121 to 122).",
            "BC = 11.0 cm."
          ], tip: "Write down the unrounded value before you square root. Rounding too early loses the accuracy mark." },
          { q: "OA = a and OB = b. M is the midpoint of AB. Find OM in terms of a and b, in its simplest form.", m: 3, p: [
            "AB = b − a.",
            "AM = ½(b − a).",
            "OM = a + ½(b − a) = ½a + ½b, or ½(a + b)."
          ] }
        ],
        mistakes: [
          "Calculator in radians or gradians: check for a small D on the screen before any trigonometry.",
          "Circle theorem answers with no reasons, or reasons in your own words instead of the theorem’s.",
          "Rounding in the middle of a calculation. Keep the full value (use ANS) and only round at the end.",
          "Using the length scale factor for an area or volume."
        ],
        tricks: [
          "Exact trig values: draw the triangles. An equilateral triangle of side 2 cut in half gives 30° and 60°; a right isosceles triangle with sides 1 and 1 gives 45°.",
          "Sine or cosine rule? If you have a matching pair (a side and its opposite angle), it’s the sine rule. If not, it’s the cosine rule.",
          "Scale factors: length k, area k², volume k³."
        ]
      },
      {
        id: "num", name: "Number, ratio and proportion", pri: "Tighten", about: "About 35% with ratio",
        verdict: "Mostly secure at grade 8. The marks to win are exact answers on Paper 1 and bounds and growth on the calculator papers.",
        learn: [
          ["I can simplify surds, expand brackets with surds and rationalise a denominator, including ones like 1/(2 + √3).", "Rationalising the denominator", "mpow"],
          ["I can work out negative and fractional indices without a calculator, e.g. (27/8)^(−2/3).", "Negative and fractional indices", "mpow"],
          ["I can convert a recurring decimal to a fraction and show the algebra.", "Recurring decimals", "mfdp"],
          ["I can use upper and lower bounds in a calculation and say what accuracy the answer can be given to.", "Calculating with bounds", "macc"],
          ["I can do compound growth and decay with a multiplier, and work back to an original amount.", "Compound interest and depreciation", "mpct"],
          ["I can solve direct and inverse proportion problems, including ones like y ∝ 1/x².", "Inverse proportion", "mprop"]
        ],
        quiz: [
          ["Simplify √75.", "5√3, because 75 = 25 × 3."],
          ["Rationalise 6/√3.", "6√3/3 = 2√3."],
          ["Work out 16^(−3/4).", "1/8. The fourth root of 16 is 2, 2³ = 8, and the negative power gives the reciprocal."],
          ["Write 0.454545… as a fraction.", "x = 0.4545…, 100x = 45.4545…, so 99x = 45 and x = 45/99 = 5/11."],
          ["Work out 2⅔ ÷ 1⅗.", "8/3 ÷ 8/5 = 8/3 × 5/8 = 5/3 = 1⅔."],
          ["£2000 is invested at 3.5% compound interest a year. What is it worth after 4 years?", "2000 × 1.035⁴ = £2295.05."],
          ["A length is 7.4 cm to 1 decimal place. What are its bounds?", "7.35 ≤ length < 7.45. Half of 0.1 either side."],
          ["To get the largest possible value of a ÷ b, which bounds do you use?", "The upper bound of a and the lower bound of b."],
          ["y is inversely proportional to x². y = 4 when x = 3. Find y when x = 6.", "y = k/x², so k = 4 × 9 = 36, and y = 36/36 = 1."]
        ],
        exam: [
          { q: "Paper 1 style. Rationalise the denominator and simplify fully: (5 + √3)/(2 − √3).", m: 3, p: [
            "Multiplies the top and bottom by (2 + √3).",
            "Denominator: (2 − √3)(2 + √3) = 4 − 3 = 1.",
            "Numerator expanded: 10 + 5√3 + 2√3 + 3 = 13 + 7√3, so the answer is 13 + 7√3."
          ] },
          { q: "Calculator. The value of a house rises by 4% each year. It is worth £312 000 after 3 years. What was it worth at the start? Give your answer to the nearest £100.", m: 3, p: [
            "Uses the multiplier 1.04.",
            "Divides: 312 000 ÷ 1.04³.",
            "£277 400 (from 277 366.…)."
          ], tip: "Working backwards means dividing by the multiplier, not taking 12% off." },
          { q: "Calculator. x = 8.6 correct to 1 decimal place and y = 2.3 correct to 1 decimal place. Work out the upper bound of x/y. Give all the figures on your calculator display.", m: 3, p: [
            "Upper bound of x: 8.65.",
            "Lower bound of y: 2.25.",
            "8.65 ÷ 2.25 = 3.844444…"
          ] }
        ],
        mistakes: [
          "Leaving surds or fractions unsimplified when the question says “simplify fully” or “exact”.",
          "Giving decimals instead of exact answers on Paper 1. Keep π, surds and fractions as they are.",
          "Using the wrong bound: to make a fraction as big as possible, divide the upper bound by the lower bound.",
          "Compound interest done as simple interest, or a reverse percentage done by taking the percentage off.",
          "Arithmetic slips in long non-calculator working. Check each line as you go."
        ],
        tricks: [
          "Fractional powers: root first, then power. It keeps the numbers small.",
          "Multipliers: 4% up is × 1.04, 15% down is × 0.85, and n years is the multiplier to the power n.",
          "Bounds: half the unit of accuracy either way, and the upper bound is written with “<”, not “≤”."
        ]
      },
      {
        id: "ps", name: "Probability and statistics", pri: "Tighten", about: "About 15% of every paper",
        verdict: "A smaller strand, but the grade 9 questions here are predictable: histograms, conditional probability and “without replacement”.",
        learn: [
          ["I can draw and read a histogram using frequency density.", "Histograms", "mstat"],
          ["I can read the median and IQR from a cumulative frequency graph and compare two box plots in context.", "Cumulative frequency", "mstat"],
          ["I can solve probability problems without replacement using a tree diagram.", "Tree diagrams", "mprob"],
          ["I can use Venn diagrams and set notation (∪, ∩, A′, ξ).", "Venn diagrams and set notation", "mprob"],
          ["I can work out a conditional probability from a tree, a Venn diagram or a two-way table.", "Conditional probability", "mprob"],
          ["I can estimate a population with capture-recapture.", "Sampling and capture-recapture", "mstat"]
        ],
        quiz: [
          ["What does the height of a histogram bar show?", "Frequency density = frequency ÷ class width. The area of the bar is the frequency."],
          ["A bag has 5 red and 3 blue counters. Two are taken without replacement. P(both red)?", "5/8 × 4/7 = 20/56 = 5/14."],
          ["What do A ∩ B and A′ mean?", "A ∩ B is “A and B” (in both). A′ is “not A”."],
          ["A cumulative frequency graph has a total of 80. Where do you read the quartiles?", "At 20 (lower quartile) and 60 (upper quartile). The IQR is the difference."],
          ["Comparing two box plots: what two things do you compare?", "An average (the median) and a spread (the IQR), each in the context of the question."],
          ["30 fish are tagged. Later 40 are caught and 6 of them are tagged. Estimate the population.", "30 × 40 ÷ 6 = 200."],
          ["P(A) = 0.3 and P(B given A) = 0.5. What is P(A and B)?", "0.3 × 0.5 = 0.15."]
        ],
        exam: [
          { q: "A histogram has a bar for the class 20 < t ≤ 35 with a frequency density of 2.4. How many people are in this class?", m: 2, p: [
            "Class width is 15.",
            "Frequency = 2.4 × 15 = 36."
          ] },
          { q: "A bag has 6 green and 4 yellow sweets. Sam takes a sweet at random and eats it. He then takes another. Work out the probability that the sweets are different colours.", m: 4, p: [
            "P(green then yellow) = 6/10 × 4/9 = 24/90.",
            "P(yellow then green) = 4/10 × 6/9 = 24/90.",
            "Adds the two outcomes.",
            "48/90 = 8/15."
          ], tip: "“Different colours” can happen two ways. Draw the tree and add both branches." },
          { q: "In a class of 30, 18 study French, 12 study Spanish and 5 study both. A student who studies French is chosen at random. What is the probability they also study Spanish?", m: 2, p: [
            "Uses the 18 French students as the denominator.",
            "5/18."
          ], tip: "“Given that” or “a student who…” shrinks the denominator to that group." }
        ],
        mistakes: [
          "Histograms read as if the bar height were the frequency.",
          "Without replacement: forgetting to take one off the top and bottom of the second fraction.",
          "Conditional probability with the whole total as the denominator instead of the group you’re given.",
          "Comparing distributions with numbers only. Say what it means in context."
        ],
        tricks: [
          "Histogram: “frequency density” has “density” in it, so it’s per unit, like people per minute. Multiply by the width to get people.",
          "“Given that” means look only at that group: it becomes the bottom of the fraction.",
          "Venn diagrams: fill in the middle (both) first, then work outwards."
        ]
      }
    ],
    plan: [
      { title: "Week 1: Algebra and geometry", note: "The two biggest strands, and where most grade 9 questions are. 30–40 minutes a day.", tasks: [
        ["alg", "Proof and algebraic fractions: Algebra exam questions 1 and 2. Mark them with the mark scheme."],
        ["alg", "Functions, quadratic sequences and completing the square: do the Algebra quiz until you get every one right."],
        ["geo", "Circle theorems: write every theorem word for word from memory, then do Geometry exam question 1."],
        ["geo", "Sine rule, cosine rule and ½ab sin C: write when to use each from memory, then do Geometry exam question 3."],
        ["alg", "Simultaneous equations with a quadratic: Algebra exam question 3."]
      ] },
      { title: "Week 2: Number, probability and the last questions", note: "Most of the 24 lost marks will be in the last third of each paper. Practise starting those questions fresh.", tasks: [
        ["num", "Surds, indices and recurring decimals: the Number quiz without a calculator."],
        ["num", "Bounds and reverse percentages: Number exam questions 2 and 3."],
        ["ps", "Histograms, trees and conditional probability: all the Probability and statistics exam questions."],
        ["geo", "Vectors and 3D trigonometry: the rest of the Geometry quiz and exam question 4."],
        ["", "Do the last 6 questions of a past Paper 1 and a past Paper 2 in the Vault, timed at 1 minute per mark."]
      ] },
      { title: "Week 3: Full papers, then re-test", note: "At grade 8, time to check is worth as many marks as a new topic.", tasks: [
        ["num", "Read every list of mistakes, then do a full non-calculator paper and leave 10 minutes to check."],
        ["geo", "Do a full calculator paper. Check your calculator is in degrees first."],
        ["", "Go through every mark you lost and write down whether it was a slip or a gap. Redo the gaps here."],
        ["", "Re-test: do a Paper 1 and a Paper 2 in the Vault or the Exam mixer, then log your scores below."]
      ] }
    ]
  },
  {
    id: "chem-mock-2026",
    subject: "Chemistry",
    view: "chemistry",
    title: "Chemistry mock",
    when: "Autumn 2026",
    pct: 54,
    grade: "7",
    noun: "paper",
    /* One overall score so far. Add sections here (id, name, score, out) to see where the marks went. */
    split: [
      ["Calculations (moles, rates, energy)", 30],
      ["Six-mark answers", 25],
      ["Required practicals", 25],
      ["Quick recall", 20]
    ],
    sections: [
      { id: "mock", name: "Mock paper", score: 54, out: 100 }
    ]
  }
];
