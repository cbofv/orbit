/* The Orchard: hand-written flashcards for Psychology (AQA 8182). The named studies have their own cards
   in the Named Studies tab; these cover the rest of the specification. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });

  C('pmem', {
    'Encoding, storage and retrieval': [['Name three types of encoding.', 'Acoustic, visual and semantic.'], ['Define retrieval.', 'Recovering information from storage.'], ['What is the difference between recall and recognition?', 'Recall: retrieving without cues. Recognition: identifying from options.']],
    'Types of long-term memory': [['Define episodic memory.', 'Memory of personal experiences, linked to a time and place.'], ['Define semantic memory.', 'Memory of facts and knowledge.'], ['Define procedural memory.', 'Memory of skills and how to do things, recalled without conscious effort.']],
    'The multi-store model': [['Name the three stores in the multi-store model.', 'Sensory memory, short-term memory and long-term memory.'], ['What moves information from STM to LTM?', 'Rehearsal.']],
    'Capacity and duration of STM and LTM': [['What is the capacity of STM?', 'About 7 ± 2 items (Miller).'], ['What is the duration of STM without rehearsal?', 'About 18–30 seconds.'], ['What is chunking?', 'Grouping items into meaningful units to increase STM capacity.']],
    'Interference': [['Define proactive interference.', 'Old information disrupts the recall of new information.'], ['Define retroactive interference.', 'New information disrupts the recall of old information.']],
    'Context': [['Why does context affect recall?', 'The context acts as a retrieval cue, so recall is better when it matches the context at learning.'], ['What did Godden and Baddeley find?', 'Divers recalled words better in the same environment they learned them in.']],
    'False memories': [['Define a false memory.', 'A memory of an event that did not happen, or a distorted memory of one that did.'], ['What did Loftus and Palmer find?', 'The verb in a question (smashed v hit) changed speed estimates and created false memories of broken glass.']],
  });
  C('pper', {
    'Sensation versus perception': [['What is the difference between sensation and perception?', 'Sensation: detecting information with the sense organs. Perception: the brain interpreting that information.']],
    'Monocular depth cues': [['Name four monocular depth cues.', 'Height in plane, relative size, occlusion, linear perspective.'], ['What is occlusion?', 'Nearer objects partly block (overlap) further ones.']],
    'Binocular depth cues': [['What is retinal disparity?', 'Each eye sees a slightly different image; the bigger the difference, the closer the object.'], ['What is convergence?', 'The eyes turn inwards to focus on near objects; muscle tension tells the brain the distance.']],
    'Visual illusions': [['Name four explanations for visual illusions.', 'Ambiguity, misinterpreted depth cues, fiction, size constancy.'], ['Which illusion is explained by fiction?', 'The Kanizsa triangle.'], ['Give an example of an ambiguous figure.', 'The Necker cube or Rubin’s vase.']],
    'Perceptual set: culture': [['What is perceptual set?', 'A readiness to perceive things in a particular way.'], ['What did Hudson find?', 'People from some cultures interpreted depth cues in pictures differently.']],
    'Perceptual set: motivation and emotion': [['Which study shows motivation affects perception?', 'Gilchrist and Nesberg (1952).']],
    'Perceptual set: expectation': [['Which study shows expectation affects perception?', 'Bruner and Minturn (1955).']],
  });
  C('pdev', {
    'How the brain develops': [['Which brain area develops first and what does it control?', 'The brain stem; autonomic functions such as breathing and heart rate.'], ['What does the cerebellum control?', 'Movement and balance.'], ['What does the thalamus do?', 'Relays sensory information.']],
    'Nature and nurture': [['Define nature in psychology.', 'Behaviour determined by genes and biology.'], ['Define nurture.', 'Behaviour shaped by experience and environment.']],
    'Schemas, assimilation and accommodation': [['Define assimilation.', 'Fitting new information into an existing schema.'], ['Define accommodation.', 'Changing a schema, or making a new one, to fit new information.']],
    'The four stages': [['Name Piaget’s four stages with ages.', 'Sensorimotor (0–2), pre-operational (2–7), concrete operational (7–11), formal operational (11+).']],
    'Applying Piaget to education': [['What is discovery learning?', 'Children learn by actively exploring and doing.'], ['What is readiness?', 'Not teaching a concept until the child is at the right stage.']],
    'Praise and self-efficacy': [['What is self-efficacy?', 'Belief in your ability to succeed at a task.'], ['What type of praise encourages a growth mindset?', 'Praise for effort and strategy.']],
  });
  C('prm', {
    'Hypotheses': [['What is a null hypothesis?', 'A prediction that there will be no difference or relationship.'], ['What is a directional hypothesis?', 'One that predicts the direction of the difference.']],
    'Variables': [['Define the independent variable.', 'The variable the researcher changes.'], ['Define the dependent variable.', 'The variable that is measured.'], ['What is an extraneous variable?', 'Any other variable that could affect the DV if not controlled.']],
    'Sampling methods': [['Describe random sampling.', 'Every member of the target population has an equal chance of being chosen.'], ['Describe opportunity sampling.', 'Using whoever is available at the time.'], ['Describe stratified sampling.', 'The sample has the same proportions of subgroups as the target population.'], ['Describe systematic sampling.', 'Choosing every nth person from a list.']],
    'Experimental designs': [['Give one strength of repeated measures.', 'Participant variables are controlled.'], ['Give one weakness of independent groups.', 'Participant variables may differ between groups.'], ['What is counterbalancing?', 'Half the participants do condition A then B; half do B then A, to reduce order effects.']],
    'Ethics': [['Name five ethical issues in the BPS code.', 'Informed consent, deception, confidentiality, right to withdraw, protection from harm (and debriefing).'], ['What is debriefing?', 'Explaining the true aims after the study and checking participants are okay.']],
    'Laboratory, field and natural experiments': [['What is a field experiment?', 'An experiment in a natural setting where the researcher manipulates the IV.'], ['What is a natural experiment?', 'The IV varies naturally and is not manipulated by the researcher.']],
    'Interviews and questionnaires': [['Compare open and closed questions.', 'Open: detailed qualitative answers, harder to analyse. Closed: fixed choices, quantitative and easy to analyse.'], ['What is social desirability bias?', 'Answering in a way that makes you look good.']],
    'Case studies': [['Give one strength and one weakness of case studies.', 'Rich, detailed data; but can’t be generalised.']],
    'Observations': [['What is inter-rater reliability?', 'Agreement between two or more observers recording the same behaviour.'], ['Compare overt and covert observation.', 'Overt: participants know they are observed. Covert: they don’t.']],
    'Correlations': [['Why can’t correlations show cause and effect?', 'A third variable could explain the relationship.']],
    'Types of data': [['Define quantitative data.', 'Numerical data.'], ['Define secondary data.', 'Data collected by someone else, not for this study.']],
    'Descriptive statistics': [['Which average is affected by extreme scores?', 'The mean.'], ['How do you calculate the range?', 'Highest score minus lowest score.']],
    'Reliability and validity': [['Define reliability.', 'Consistency of findings.'], ['Define ecological validity.', 'How well findings generalise to real-life settings.'], ['What are demand characteristics?', 'Cues that make participants guess the aim and change their behaviour.']],
  });
  C('psoc', {
    'Factors affecting conformity': [['Name three social factors affecting conformity.', 'Group size, anonymity, task difficulty.'], ['Name two dispositional factors affecting conformity.', 'Personality and expertise.'], ['What is normative social influence?', 'Conforming to fit in and be accepted.']],
    'The bystander effect': [['What is diffusion of responsibility?', 'The more bystanders, the less responsible each person feels to help.'], ['Name two dispositional factors affecting bystander intervention.', 'Similarity to the victim and expertise.']],
    'Deindividuation': [['Define deindividuation.', 'Losing your sense of personal identity in a crowd, leading to behaviour you wouldn’t normally show.'], ['Name two causes of deindividuation.', 'Anonymity and group size (also arousal).']],
    'Factors affecting collective behaviour': [['What is social loafing?', 'Putting in less effort in a group because individual effort isn’t identifiable.'], ['Name two dispositional factors affecting collective behaviour.', 'Personality and morality.']],
  });
  C('plang', {
    'Functions of animal communication': [['Name four functions of animal communication.', 'Survival, reproduction, territory and food.']],
    'Properties of human communication': [['Give one property of human communication not found in animals.', 'Planning ahead and discussing future (or past) events.']],
    'Eye contact': [['Give three functions of eye contact.', 'Regulating the flow of conversation, signalling attraction, expressing emotion.']],
    'Body language': [['What is postural echo?', 'Copying the posture of someone you like, signalling rapport.'], ['What can a closed posture signal?', 'Defensiveness or discomfort.']],
    'Personal space': [['Give three factors affecting personal space.', 'Culture, status and gender.']],
  });
  C('pbrain', {
    'Central and peripheral nervous systems': [['What makes up the peripheral nervous system?', 'The somatic and autonomic nervous systems.'], ['What does the somatic nervous system control?', 'Voluntary movement and sensory information.']],
    'The autonomic nervous system and fight or flight': [['Which branch of the ANS triggers fight or flight?', 'The sympathetic branch.'], ['Give three effects of adrenaline.', 'Increased heart rate, faster breathing, dilated pupils (also slowed digestion).']],
    'Neuron structure and function': [['Name the three types of neuron.', 'Sensory, relay and motor.'], ['What does the myelin sheath do?', 'Insulates the axon and speeds up the impulse.']],
    'Synaptic transmission': [['What is excitation?', 'A neurotransmitter makes the next neuron more likely to fire.'], ['What is inhibition?', 'A neurotransmitter makes the next neuron less likely to fire.']],
    'The four lobes and the cerebellum': [['Which lobe contains the visual area?', 'Occipital lobe.'], ['Which lobe contains the auditory area?', 'Temporal lobe.'], ['Which lobe contains the motor area?', 'Frontal lobe.'], ['Which lobe processes touch?', 'Parietal lobe (somatosensory area).']],
    'Localisation of function': [['What is localisation of function?', 'Specific areas of the brain have specific functions.'], ['What does Broca’s area do?', 'Speech production.'], ['What does Wernicke’s area do?', 'Understanding language.']],
    'Brain scanning: CT, PET and fMRI': [['Which scan shows brain activity using a radioactive tracer?', 'PET.'], ['How does fMRI show activity?', 'It detects changes in blood oxygen in active areas.'], ['What does a CT scan show?', 'Brain structure, using X-rays.']],
    'Neurological damage': [['Define a stroke.', 'A blockage or bleed cuts off blood supply to part of the brain, killing neurons.']],
  });
  C('pprob', {
    'Characteristics of mental health': [['Give two characteristics of good mental health.', 'Positive engagement with society; coping effectively with challenges.']],
    'Effects on individuals and society': [['Give two effects of mental health problems on society.', 'Need for more social care; implications for the economy (lost work days).']],
    'Characteristics and diagnosis': [['What is the difference between unipolar and bipolar depression?', 'Unipolar: persistent low mood. Bipolar: depression alternating with mania.'], ['Name four ICD symptoms of depression.', 'Low mood, reduced energy, changes in sleep, changes in appetite (also decreased self-confidence).']],
    'Antidepressants': [['How do SSRIs work?', 'They block the reuptake of serotonin, increasing its level in the synapse.'], ['Give two weaknesses of antidepressants.', 'Side effects; take weeks to work; don’t treat the cause.']],
    'Cognitive behavioural therapy': [['What does CBT do?', 'Identifies and challenges negative thoughts and replaces them with more rational ones.'], ['Why is CBT seen as more holistic than drugs?', 'It treats thinking and behaviour, not just brain chemistry.']],
    'Characteristics of addiction': [['Give three ICD characteristics of dependence.', 'Strong desire to use despite harm; difficulty controlling use; higher priority given to the substance.'], ['What is the difference between addiction and substance misuse?', 'Addiction involves dependence; misuse is harmful use without dependence.']],
    'Aversion therapy': [['What principle is aversion therapy based on?', 'Classical conditioning.'], ['Give one weakness of aversion therapy.', 'Ethical issues (unpleasant); effects may not last; doesn’t treat the cause.']],
    'Self-management programmes': [['Give an example of a self-management programme.', 'Self-help groups such as Alcoholics Anonymous (12-step programmes).']],
  });
})();
