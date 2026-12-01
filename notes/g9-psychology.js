/* The Orchard: Grade 9 insights for Psychology subtopics that did not have one (AQA 8182).
   Added by applyExtraNotes(); an existing insight is never replaced. */
(function () {
  const G = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { g9: v }])) });

  G('pper', {
    'Binocular depth cues': 'Binocular cues only work at close range, because at a distance the two retinal images are almost identical and the eyes hardly converge. That is why monocular cues matter for judging far distances — a neat link between the two sets of cues.',
    'Gibson’s direct theory': 'Gibson is bottom-up (perception comes straight from the sensory information), Gregory is top-down (past experience shapes perception). The strongest answers argue that each explains different situations: Gibson real-world motion, Gregory illusions and ambiguous figures.',
    'Perceptual set: culture': 'Culture shows nurture shaping perception, supporting Gregory’s constructivist theory. Evaluate Hudson’s method: the pictures and interviews may have been unfamiliar, so the participants’ answers may reflect the test rather than their perception.',
    'Perceptual set: motivation and emotion': 'Motivation (e.g. hunger) makes us notice things linked to our needs. Evaluate with ethics and sample (Gilchrist and Nesberg used a small sample of students) and with ecological validity.',
    'Perceptual set: expectation': 'Context creates expectation: the same ambiguous figure is seen as a B among letters and 13 among numbers. This supports Gregory’s top-down theory.',
    'Gilchrist and Nesberg (1952)': 'Hungry participants rated food pictures as brighter, supporting the effect of motivation on perception. Evaluate: a lab study with high control but low ecological validity, and the ethics of depriving people of food.',
    'Bruner and Minturn (1955)': 'The ambiguous “B/13” figure was perceived according to context. Evaluate: high control, but artificial task, so it may not represent everyday perception.',
  });
  G('pdev', {
    'Schemas, assimilation and accommodation': 'Learning is a balance: equilibrium is reached when a new experience fits a schema, and disequilibrium drives accommodation. Use the word “equilibration” for top marks.',
    'McGarrigle and Donaldson (1974)': '“Naughty Teddy” showed that 62% of children could conserve when the change seemed accidental, against 16% when the adult changed it deliberately. It challenges Piaget by suggesting children understand conservation earlier than he said.',
    'Hughes (1975)': 'The policeman doll task showed that children could take another person’s perspective by around age 4 when the task made sense to them. It challenges Piaget’s three mountains task by suggesting egocentrism disappears earlier.',
    'Praise and self-efficacy': 'Link Dweck’s mindset theory and Willingham’s learning theory: praise effort and strategy rather than intelligence to encourage persistence.',
  });
  G('prm', {
    'Sampling methods': 'Every method trades off representativeness against practicality: random is fair but hard to achieve, opportunity is quick but biased. Always link the method to whether the results can be generalised.',
    'Experimental designs': 'Independent groups avoid order effects but have participant variables; repeated measures control participant variables but suffer from order effects (counterbalancing helps); matched pairs reduce both but take time.',
    'Laboratory, field and natural experiments': 'Lab experiments have high control but low ecological validity; field experiments are more natural but less controlled; natural experiments study variables that can’t be manipulated ethically.',
    'Interviews and questionnaires': 'Closed questions give quantitative data that is easy to analyse; open questions give rich qualitative data. Social desirability bias is a problem for both.',
    'Case studies': 'Case studies give in-depth, rich data on unique cases (e.g. HM, Phineas Gage) but cannot be generalised and may involve researcher bias.',
    'Observations': 'Use behavioural categories and inter-rater reliability. Covert observations reduce participant effects but raise ethical issues.',
    'Correlations': 'A correlation shows a relationship but not cause and effect; a third variable may be responsible.',
    'Types of data': 'Primary data is collected for the study; secondary data already exists. Quantitative data is numerical; qualitative data is descriptive.',
    'Descriptive statistics': 'Mean uses all scores but is affected by extreme values; median is not affected; mode is useful for categories. Range shows spread.',
    'Graphs and tables': 'Use bar charts for categories, histograms for continuous data, and scatter graphs for correlations.',
    'Maths skills': 'Practise percentages, fractions, ratios, standard form, significant figures and estimating results.',
    'Reliability and validity': 'Reliability is consistency; validity is accuracy. A test can be reliable but not valid.',
  });
  G('psoc', {
    'Asch (1951)': 'About 75% of participants conformed at least once, but overall about a third of answers conformed and 25% never conformed. Evaluate: a lab task with a trivial judgement, carried out in 1950s America (a conformist culture).',
    'Factors affecting conformity': 'Situational factors (group size, unanimity, task difficulty) and dispositional factors (personality, expertise). The interaction between them gives the best explanation.',
    'Milgram (1963)': '65% went to 450 V; all went to 300 V. Evaluate ethics (deception, protection from harm, right to withdraw) and validity (did participants believe it was real?).',
    'Adorno’s authoritarian personality': 'Explain how a harsh upbringing leads to obedience to authority and hostility to lower-status groups. Evaluate: it ignores situational factors and relies on questionnaires (the F-scale).',
    'Piliavin et al (1969)': 'The “subway Samaritan” study found people helped quickly, especially when the victim seemed ill rather than drunk. It challenges the bystander effect but used a field experiment with ethical issues.',
    'Deindividuation': 'Loss of personal identity in a crowd or when anonymous reduces responsibility and can increase antisocial behaviour. Zimbardo and Diener are key studies.',
    'Factors affecting collective behaviour': 'Social loafing, culture, diffusion of responsibility and personality (e.g. morality) all affect collective behaviour.',
  });
  G('plang', {
    'Language and our view of the world': 'The weak version of the Sapir-Whorf hypothesis (language influences thought) is more widely accepted than the strong version (language determines thought).',
    'Von Frisch’s bee study': 'Bees communicate food location through the waggle dance. Evaluate: carried out in a controlled field environment, but animal studies may not generalise to humans.',
    'Functions of animal communication': 'Survival, reproduction, territory and food. Animal communication is limited compared with human language.',
    'Properties of human communication': 'Human language can refer to the past and the future (displacement) and can create new meanings (plan-ahead and creativity).',
    'Eye contact': 'Eye contact regulates conversation, signals attraction and expresses emotion.',
    'Body language': 'Open posture signals acceptance; closed posture signals rejection. Postural echo shows rapport.',
    'Personal space': 'Personal space depends on culture, status and gender.',
    'Darwin’s evolutionary theory': 'Non-verbal behaviour evolved because it helped survival and reproduction. Evaluate: universal expressions support evolution, but culture also affects them.',
    'Is non-verbal behaviour innate or learned?': 'Evidence for both: neonates show facial expressions (innate) but culture shapes gestures (learned).',
  });
  G('pbrain', {
    'Central and peripheral nervous systems': 'The CNS (brain and spinal cord) processes information; the PNS sends information between the CNS and the body. The autonomic nervous system controls fight or flight.',
    'The James-Lange theory of emotion': 'Physiological arousal comes first, then the emotion. Evaluate: it doesn’t explain how different emotions feel distinct when arousal is similar.',
    'Neuron structure and function': 'Sensory, relay and motor neurons. At the synapse, neurotransmitters cross the gap; they can be excitatory or inhibitory.',
    'The four lobes and the cerebellum': 'Frontal (thinking, planning, motor), parietal (touch), occipital (vision), temporal (hearing and memory); cerebellum (coordination and balance).',
    'Localisation of function': 'Specific areas control specific functions. Evaluate: brain plasticity shows that functions can move after damage.',
    'Penfield’s study of the interpretive cortex': 'Electrical stimulation of the temporal lobe triggered memories. Evaluate: epileptic patients may not be representative.',
    'Brain scanning: CT, PET and fMRI': 'CT shows structure; PET and fMRI show activity. fMRI has no radiation and good spatial resolution.',
    'Tulving’s gold memory study (1989)': 'Episodic memories showed more activity in the frontal lobe; semantic memories in the back of the brain. Evaluate: a very small sample (Tulving and his colleagues).',
    'Neurological damage': 'Strokes and injuries can damage motor and visual areas, affecting behaviour. Use examples to explain the effects.',
  });
  G('pprob', {
    'Characteristics of mental health': 'Mental health includes positive self-attitude, personal growth, autonomy, accurate perception of reality, resistance to stress and environmental mastery (Jahoda).',
    'Effects on individuals and society': 'Mental health problems affect relationships, work and wellbeing, and cost society money through treatment and lost productivity.',
    'Changing social attitudes': 'Reduced stigma and more awareness have increased the number of people seeking help.',
    'Characteristics and diagnosis': 'Diagnosis uses the ICD (International Classification of Diseases); symptoms must last at least two weeks for depression.',
    'Biological explanation: serotonin': 'Low serotonin is linked to depression. Evaluate: correlation, not causation.',
    'Psychological explanation: negative schemas and attribution': 'Beck’s negative triad and Seligman’s learned helplessness explain depression. Evaluate: these explain maintenance more than cause.',
    'Antidepressants': 'SSRIs increase serotonin. Evaluate: effective for many but side effects and they don’t address the cause.',
    'Cognitive behavioural therapy': 'CBT challenges negative thoughts and changes behaviour. Evaluate: effective, but needs motivation and time.',
    'Wiles et al (2013)': 'Adding CBT to antidepressants was more effective than antidepressants alone. Evaluate: large sample but self-report measures.',
    'Characteristics of addiction': 'Addiction involves dependence, tolerance and withdrawal. ICD criteria include strong desire, difficulty controlling use and continued use despite harm.',
    'Biological explanation: genetics': 'Twin and adoption studies (e.g. Kaij) suggest a genetic predisposition. Evaluate: environmental factors also play a role.',
    'Psychological explanation: peer influence': 'Peer pressure and social learning increase the risk of addiction. Evaluate: not everyone influenced by peers becomes addicted.',
    'Kaij (1960)': 'Higher concordance for alcohol abuse in identical twins than in non-identical twins suggests a genetic link. Evaluate: twins also share an environment.',
    'Aversion therapy': 'Pairs the addictive substance with an unpleasant stimulus. Evaluate: ethical concerns and relapse.',
    'Self-management programmes': 'Self-help groups and programmes like Alcoholics Anonymous provide support and structure. Evaluate: depend on motivation.',
  });
  G('psx', {
    'Multiple-choice and short-answer questions': 'Read every option before choosing and look for keywords.',
    'Describing and evaluating studies': 'Use APRC (aim, procedure, results, conclusion) and evaluate strengths and weaknesses.',
    'Maths and data questions': 'Show your working, and check percentages and ratios.',
    'Command words': '“Describe” means say what; “explain” means give reasons; “evaluate” means weigh up.',
    'Timing': 'Spend about a minute per mark.',
  });
})();
