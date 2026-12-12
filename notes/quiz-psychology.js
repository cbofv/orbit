/* Orbit: hand-written flashcards for Psychology (AQA 8182).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('pmem', {
    'Encoding, storage and retrieval': [
      ['What is encoding?', 'Changing information into a form that can be stored', 'Holding information in memory over a long time', 'Getting stored information back out when needed', 'Losing information that has not been rehearsed', 'First stage of memory.'],
      ['What is semantic encoding?', 'Storing information by its meaning', 'Storing information by its sound', 'Storing information by how it looks', 'Storing information by repeating it', 'Common in LTM.'],
      ['What is acoustic encoding?', 'Storing information by its sound', 'Storing information by its meaning', 'Storing information by its shape', 'Storing information by its smell', 'Common in STM.'],
      ['What is retrieval?', 'Getting stored information back out', 'Changing information so it can be stored', 'Holding information over time', 'Grouping items into chunks', 'Final stage.'],
      ['How does recognition differ from recall?', 'Recognition picks out information that is shown', 'Recognition needs no stored information at all', 'Recall always gives you a list of choices', 'Recall only works for visual information', 'Recall has no cues.'],
      ['You weren’t paying attention in a lesson. Which stage failed?', 'Encoding', 'Storage', 'Retrieval', 'Rehearsal', 'Never got in.']
    ],
    'Types of long-term memory': [
      ['What is episodic memory?', 'Memory of personal events tied to a time and place', 'Memory of facts and general knowledge', 'Memory of how to do skills', 'Memory held for a few seconds', 'E.g. your tenth birthday.'],
      ['What is semantic memory?', 'Facts and knowledge', 'Personal experiences', 'Physical skills', 'Sensory impressions', 'E.g. Paris is the capital of France.'],
      ['Knowing how to ride a bike is which type of memory?', 'Procedural', 'Episodic', 'Semantic', 'Sensory', '“Knowing how”.'],
      ['What did Clive Wearing’s case show?', 'Types of LTM are separate: he lost episodic but kept procedural', 'STM and LTM are the same store', 'All memory is lost after brain damage', 'Procedural memory is the easiest to lose', 'He could still play piano.'],
      ['Which memory is hard to put into words?', 'Procedural', 'Semantic', 'Episodic', 'Short-term', 'Implicit.']
    ],
    'The multi-store model': [
      ['Who proposed the multi-store model?', 'Atkinson and Shiffrin', 'Bartlett', 'Murdock', 'Peterson and Peterson', '1968.'],
      ['What is the order of stores in the multi-store model?', 'Sensory store → STM → LTM', 'STM → sensory store → LTM', 'LTM → STM → sensory store', 'Sensory store → LTM → STM', 'Linear.'],
      ['How does information pass from STM to LTM?', 'Rehearsal', 'Attention', 'Forgetting', 'Interference', 'Repeating it.'],
      ['How does information move from the sensory store to STM?', 'Attention', 'Rehearsal', 'Retrieval', 'Chunking', 'Only what we notice.'],
      ['What happens to information that is not rehearsed?', 'It is lost', 'It goes straight to LTM', 'It returns to the sensory store', 'It becomes procedural memory', 'Forgotten.']
    ],
    'Capacity and duration of STM and LTM': [
      ['What is the capacity of STM according to Miller?', 'About 7 ± 2 items', 'About 3 ± 1 items', 'About 20 items', 'Unlimited', '1956.'],
      ['How long does STM last without rehearsal?', 'About 18–30 seconds', 'About 2 seconds', 'About 5 minutes', 'A lifetime', 'Peterson and Peterson.'],
      ['What is chunking?', 'Grouping items so STM can hold more', 'Repeating items to keep them in STM', 'Forgetting items in the middle of a list', 'Linking new items to schemas', 'E.g. phone numbers.'],
      ['Why did Peterson and Peterson’s participants count backwards in threes?', 'To stop them rehearsing', 'To test their maths', 'To increase capacity', 'To help them chunk', 'Recall fell to about 10%.'],
      ['What is the capacity of LTM?', 'Thought to be unlimited', 'About 7 items', 'About 1,000 items', 'About 30 seconds', 'Duration can be a lifetime.'],
      ['What does a digit span test measure?', 'The capacity of STM', 'The duration of LTM', 'Semantic encoding', 'Retrieval failure', 'Longest list recalled.']
    ],
    'Murdock (1962): the serial position effect': [
      ['What did participants do in Murdock’s study?', 'Heard word lists and recalled them in any order', 'Counted backwards in threes', 'Retold a folk tale several times', 'Learned words underwater', 'Free recall.'],
      ['Which words were recalled worst?', 'Words in the middle', 'Words at the start', 'Words at the end', 'All words equally', 'U-shaped curve.'],
      ['What explains the primacy effect?', 'Early words were rehearsed into LTM', 'Early words were still in STM', 'Early words were shorter', 'Early words were more emotional', 'Rehearsal.'],
      ['What explains the recency effect?', 'The last words were still in STM', 'The last words were rehearsed into LTM', 'The last words were repeated', 'The last words were easier', 'Still in STM.'],
      ['What did Murdock conclude?', 'STM and LTM are separate stores', 'Memory is reconstructive', 'Context cues recall', 'STM lasts 30 seconds', 'Supports the multi-store model.']
    ],
    'Bartlett’s reconstructive memory': [
      ['What is a schema?', 'A mental framework based on past experience', 'A store holding information for seconds', 'A list of words to recall', 'A part of the brain', 'Shapes memory.'],
      ['What is effort after meaning?', 'Making sense of unfamiliar information by fitting it to schemas', 'Rehearsing information to move it to LTM', 'Grouping information into chunks', 'Recalling without any cues', 'Bartlett.'],
      ['What does reconstructive memory suggest?', 'Memories shift to fit what we expect', 'Memories are perfect recordings', 'Memories last only 30 seconds', 'Memories are stored acoustically', 'Gaps filled by schemas.'],
      ['Why do eyewitnesses sometimes remember wrongly?', 'Schemas fill gaps in what they saw', 'STM has unlimited capacity', 'They always lie on purpose', 'Their memories are too detailed', 'Sincerely wrong.']
    ],
    'Bartlett (1932): War of the Ghosts': [
      ['Who were the participants in War of the Ghosts?', 'English participants', 'Native American participants', 'Young children', 'Deep-sea divers', 'Unfamiliar culture.'],
      ['How did the stories change?', 'Shorter and more English', 'Longer and more detailed', 'Exactly the same each time', 'More unfamiliar', '“Canoes” became “boats”.'],
      ['What is transformation in Bartlett’s study?', 'Details changed to more familiar ones', 'Details left out completely', 'Details added at random', 'Details remembered perfectly', 'Fits schemas.'],
      ['What is omission?', 'Unfamiliar details are left out', 'Details are changed', 'New details are added', 'Details are repeated', 'Dropped.'],
      ['What is a weakness of Bartlett’s study?', 'Not well controlled: no standard instructions', 'It used too many participants', 'It was a lab experiment', 'It used numbers instead of stories', 'Lacked control.']
    ],
    'Interference': [
      ['What is proactive interference?', 'Old learning disrupts new learning', 'New learning disrupts old memories', 'Context helps recall', 'Information decays over time', 'Forward.'],
      ['What is retroactive interference?', 'New learning disrupts old memories', 'Old learning disrupts new learning', 'Similar memories help each other', 'Leading questions change memory', 'Backward.'],
      ['You keep writing last year’s date in January. What is this?', 'Proactive interference', 'Retroactive interference', 'Context-dependent forgetting', 'False memory', 'Old disrupts new.'],
      ['When is interference strongest?', 'When the two memories are similar', 'When the two memories are very different', 'When you are in the same room', 'When you are tired only', 'Similarity.']
    ],
    'Context': [
      ['What did Godden and Baddeley (1975) study?', 'Divers learning and recalling on land or underwater', 'Hungry participants rating pictures', 'Children conserving counters', 'Participants hearing word lists', 'Context cues.'],
      ['What did Godden and Baddeley find?', 'Recall was better in the same context as learning', 'Recall was better in a different context', 'Context had no effect', 'Underwater recall was always best', 'Matching context.'],
      ['What is state-dependent memory?', 'Internal states such as mood act as cues', 'Memory depends on the room only', 'Memory depends on age', 'Memory depends on intelligence', 'Internal context.'],
      ['How can context help revision?', 'Revise in conditions similar to the exam', 'Revise in a different room each time', 'Revise only while listening to music', 'Avoid revising at all', 'Or mentally reinstate.']
    ],
    'False memories': [
      ['What is a false memory?', 'A memory of an event that didn’t happen', 'A memory that is forgotten', 'A memory stored acoustically', 'A memory of facts', 'Feels real.'],
      ['What did Loftus and Pickrell (1995) find?', 'About a quarter “remembered” being lost in a shopping mall', 'All participants rejected the false story', 'Most remembered the event perfectly', 'Nobody could recall childhood events', 'Implanted memory.'],
      ['What did Loftus and Palmer (1974) find?', 'The verb in a question changed speed estimates', 'Divers recalled better underwater', 'Hungry people rated food brighter', 'Stories became more English', '“Smashed” v “hit”.'],
      ['Why does this matter for police interviews?', 'Leading questions can change eyewitness memories', 'Witnesses always remember perfectly', 'Questions never affect memory', 'Only children are affected', 'Avoid leading questions.']
    ]
  });
  Q('pper', {
    'Sensation versus perception': [
      ['What is sensation?', 'Detecting information through the senses', 'The brain making sense of information', 'Remembering what we saw', 'Imagining an image', 'Light hitting the eye.'],
      ['What is perception?', 'The brain organising and interpreting sensory information', 'Light entering the eye and hitting the retina', 'Sound waves entering the ear and moving the eardrum', 'A nerve carrying signals from a sense organ', 'Making sense.'],
      ['Why can two people perceive the same thing differently?', 'Perception is an interpretation by the brain', 'Their eyes detect different light', 'Sensation is always different', 'One of them must be lying', 'Same sensation.']
    ],
    'Monocular depth cues': [
      ['What is occlusion?', 'Objects that block others seem closer', 'Smaller objects seem further away', 'Higher objects seem further away', 'Parallel lines seem to meet', 'Overlap.'],
      ['What is relative size?', 'Smaller objects seem further away', 'Objects that block others seem closer', 'Lines meet in the distance', 'Each eye sees a different image', 'Monocular.'],
      ['What is linear perspective?', 'Parallel lines seem to meet in the distance', 'Objects higher up seem further away', 'Each eye sees a different image', 'Eyes turn inwards for close objects', 'Railway tracks.'],
      ['What is height in plane?', 'Objects higher up in an image seem further away', 'Taller objects seem closer', 'Objects lower down seem further away', 'Objects in front block others', 'Horizon.'],
      ['How many eyes do monocular cues need?', 'One', 'Two', 'None', 'Only in bright light', 'Mono = one.']
    ],
    'Binocular depth cues': [
      ['What is retinal disparity?', 'Each eye sees a slightly different image', 'Eyes turn inwards for close objects', 'Objects block each other', 'Parallel lines converge', 'Bigger difference = closer.'],
      ['What is convergence?', 'Eyes turn inwards to focus on close objects', 'Each eye sees a different image', 'Lines meet in the distance', 'Smaller objects seem further', 'Muscle feedback.'],
      ['When do binocular cues work best?', 'For nearby objects', 'For very distant objects', 'In photographs', 'With one eye closed', 'Close range.']
    ],
    'Visual illusions': [
      ['What does Rubin’s vase show?', 'Ambiguity: two possible interpretations', 'Fiction: seeing something that isn’t there', 'Size constancy', 'Misinterpreted depth cues', 'Vase or faces.'],
      ['What does the Kanizsa triangle show?', 'Fiction: seeing a shape that isn’t there', 'Ambiguity between two images', 'Size constancy', 'Retinal disparity', 'Illusory contours.'],
      ['Which illusion exploits size constancy?', 'The Ames room', 'Rubin’s vase', 'The Kanizsa triangle', 'The Necker cube', 'People look different sizes.'],
      ['What explains the Müller-Lyer illusion?', 'Misinterpreted depth cues', 'Fiction (seeing what isn’t there)', 'Ambiguity of the figure', 'Convergence of the eyes', 'Arrow fins.'],
      ['In the Ebbinghaus illusion, when does a circle look bigger?', 'Surrounded by small circles', 'Surrounded by big circles', 'On its own', 'Viewed with one eye', 'Context.']
    ],
    'Gibson’s direct theory': [
      ['What does Gibson’s direct theory say?', 'We perceive directly from sensory information', 'We use past experience to make inferences', 'Perception is mostly illusions', 'Perception depends on culture', 'Bottom-up.'],
      ['What is motion parallax?', 'Near objects pass quickly, far ones slowly as we move', 'Each eye sees a different image', 'Objects block others when close', 'Parallel lines meet in the distance', 'Depth from movement.'],
      ['Why does Gibson argue perception must be accurate?', 'It evolved to help us survive', 'We learn it at school', 'It is based on culture', 'It depends on motivation', 'Evolution.'],
      ['What is a weakness of Gibson’s theory?', 'It cannot explain visual illusions', 'It relies too much on past experience', 'It ignores sensory information', 'It was never tested', 'Illusions fool us.']
    ],
    'Gregory’s constructivist theory': [
      ['What does Gregory’s theory say?', 'The brain makes inferences to fill gaps', 'We perceive directly with no inference', 'Perception is innate and fixed', 'Only binocular cues matter', 'Top-down.'],
      ['How does Gregory explain illusions?', 'The brain’s inference is wrong', 'The eyes are faulty', 'Sensory information is complete', 'Illusions don’t exist', 'Wrong hypothesis.'],
      ['Gregory compares perception to what?', 'Testing a hypothesis', 'Taking a photograph', 'Recording a video', 'Reading a list', 'Best guess.'],
      ['What is a strength of Gregory’s theory?', 'It explains visual illusions', 'It explains how babies perceive depth instantly', 'It shows perception is always accurate', 'It ignores past experience', 'Illusions.']
    ],
    'Perceptual set: culture': [
      ['What is perceptual set?', 'A readiness to perceive things in a particular way', 'A group of visual illusions', 'A set of depth cues', 'The part of the eye that detects light', 'Bias.'],
      ['What did Hudson (1960) find?', 'Some people with little picture experience misread depth cues', 'Hungry people saw food as brighter', 'People saw B or 13 depending on context', 'Children were not egocentric', 'Culture.'],
      ['What did Segall et al. (1963) find?', '“Carpentered” Western people were more fooled by Müller-Lyer', 'Rural people were more fooled by Müller-Lyer', 'Culture had no effect', 'Children saw no illusions', 'Straight lines and corners.']
    ],
    'Perceptual set: motivation and emotion': [
      ['How does motivation affect perception?', 'We notice things that meet our needs', 'We ignore things we need', 'It has no effect', 'It makes us see illusions', 'E.g. food when hungry.'],
      ['What is perceptual defence?', 'Being slower to perceive upsetting things', 'Seeing threats faster than anything else', 'Ignoring all emotional stimuli', 'Seeing things that aren’t there', 'Emotion.'],
      ['Which study supports motivation affecting perception?', 'Gilchrist and Nesberg (1952)', 'Bruner and Minturn (1955)', 'Hughes (1975)', 'Murdock (1962)', 'Hunger.']
    ],
    'Perceptual set: expectation': [
      ['How does expectation affect perception?', 'We see what context leads us to expect', 'We always see what is really there', 'It only affects hearing', 'It has no effect', 'Context.'],
      ['Why might you miss a typo?', 'You expect the correct word', 'Your STM is full', 'You have a fixed mindset', 'Your eyes converge', 'Expectation.'],
      ['Which study shows expectation affects perception?', 'Bruner and Minturn (1955)', 'Gilchrist and Nesberg (1952)', 'Godden and Baddeley (1975)', 'Bartlett (1932)', 'B or 13.']
    ],
    'Gilchrist and Nesberg (1952)': [
      ['What was the aim of Gilchrist and Nesberg?', 'To see if hunger affects perception', 'To see if expectation affects perception', 'To see if culture affects depth cues', 'To test STM capacity', 'Motivation.'],
      ['What did participants rate?', 'The brightness of pictures of food', 'The size of coins', 'The length of lines', 'The colour of letters', 'Pictures.'],
      ['What were the results?', 'Hungry participants rated food as brighter', 'Hungry participants rated food as dimmer', 'There was no difference', 'Fed participants rated food brighter', 'Grew with hunger.'],
      ['What is a weakness of this study?', 'Small sample and an artificial task', 'It was a field experiment', 'It used children', 'It used thousands of participants', 'Low ecological validity.']
    ],
    'Bruner and Minturn (1955)': [
      ['What ambiguous figure was used?', 'A shape that could be B or 13', 'A vase or two faces', 'A duck or a rabbit', 'A young or old woman', 'Context decides.'],
      ['What did participants see after a list of letters?', 'A B', 'A 13', 'Nothing', 'A vase', 'Expectation.'],
      ['What did participants see after a list of numbers?', 'A 13', 'A B', 'An A', 'A 31', 'Expectation.'],
      ['What did Bruner and Minturn conclude?', 'Expectation creates a perceptual set', 'Hunger affects perception', 'Culture affects depth perception', 'Memory is reconstructive', 'Context.']
    ]
  });
  Q('pdev', {
    'How the brain develops': [
      ['Which part of the brain develops first?', 'Brain stem', 'Cortex', 'Cerebellum', 'Thalamus', 'Controls breathing and heart rate.'],
      ['What does the thalamus do?', 'Relays sensory information to the cortex', 'Controls balance and coordination', 'Controls breathing', 'Responsible for planning', 'Relay station.'],
      ['What does the cerebellum control?', 'Balance and coordination', 'Vision and colour', 'Language and speech', 'Hearing and memory', 'Movement.'],
      ['Which part of the brain develops last?', 'Cortex', 'Brain stem', 'Thalamus', 'Spinal cord', 'Into adolescence.'],
      ['What happens to unused neural connections?', 'They are pruned', 'They multiply', 'They become stronger', 'They move to the cortex', 'Use it or lose it.'],
      ['When does the neural tube form?', 'About three weeks after conception', 'Shortly after birth', 'At about age two', 'During early adolescence', 'Becomes brain and spinal cord.']
    ],
    'Nature and nurture': [
      ['What is the nature view?', 'Development is driven by genes and biology', 'Development is shaped by experience', 'Development depends on schooling only', 'Development is random', 'Maturation.'],
      ['What is the nurture view?', 'Development is shaped by environment and experience', 'Development is controlled by genes', 'Development stops at birth', 'Development happens only in the womb', 'Learning.'],
      ['What do most psychologists believe?', 'Nature and nurture interact', 'Only nature matters', 'Only nurture matters', 'Neither matters', 'Genes give potential.']
    ],
    'Schemas, assimilation and accommodation': [
      ['What is assimilation?', 'Fitting new information into an existing schema', 'Changing a schema to fit new information', 'Forgetting a schema', 'Copying another person’s schema', 'Calling a cow a “doggy”.'],
      ['What is accommodation?', 'Changing a schema when information doesn’t fit', 'Fitting information into a schema', 'Storing information in STM', 'Seeing from another’s view', 'New or altered schema.'],
      ['What is equilibrium?', 'Balance when information fits our schemas', 'Imbalance that drives learning', 'A stage of development', 'A type of conservation', 'Piaget.'],
      ['What drives learning in Piaget’s theory?', 'Imbalance (disequilibrium)', 'Rewards and praise', 'Copying adults', 'Genes alone', 'Need to restore balance.']
    ],
    'The four stages': [
      ['What is the order of Piaget’s stages?', 'Sensorimotor, pre-operational, concrete, formal', 'Pre-operational, sensorimotor, formal, concrete', 'Concrete, formal, sensorimotor, pre-operational', 'Sensorimotor, concrete, pre-operational, formal', 'Fixed order.'],
      ['What develops in the sensorimotor stage?', 'Object permanence', 'Conservation', 'Abstract thinking', 'Logical reasoning about real objects', '0–2 years.'],
      ['What is a feature of the pre-operational stage?', 'Egocentrism', 'Abstract thinking', 'Ability to conserve', 'Hypothesis testing', '2–7 years.'],
      ['At which stage can children conserve?', 'Concrete operational', 'Pre-operational', 'Sensorimotor', 'Formal operational only', '7–11 years.'],
      ['What can children do in the formal operational stage?', 'Think abstractly and test hypotheses', 'Only think about real objects', 'Understand object permanence for the first time', 'Use language for the first time', '11+ years.'],
      ['What is object permanence?', 'Knowing an object exists when out of sight', 'Knowing quantity stays the same', 'Seeing from another’s viewpoint', 'Thinking about abstract ideas', 'Sensorimotor.']
    ],
    'Conservation and egocentrism': [
      ['What is conservation?', 'Knowing quantity stays the same when appearance changes', 'Seeing from only your own viewpoint', 'Knowing objects exist when hidden', 'Grouping objects by colour', 'Counters task.'],
      ['What is egocentrism?', 'Only seeing the world from your own viewpoint', 'Knowing quantity stays the same', 'Thinking abstractly', 'Imitating others', 'Three mountains.'],
      ['What did young children do in the three mountains task?', 'Picked their own view, not the doll’s', 'Picked the doll’s view correctly', 'Refused to choose', 'Picked a random view', 'About age 4.'],
      ['In Piaget’s counters task, what did young children say when a row was spread out?', 'The longer row had more', 'Both rows had the same', 'The shorter row had more', 'They didn’t know', 'Couldn’t conserve.']
    ],
    'McGarrigle and Donaldson (1974)': [
      ['What was “Naughty Teddy”?', 'A puppet that “accidentally” messed up the counters', 'A doll hiding from policemen', 'A toy used in the three mountains task', 'A reward for correct answers', 'Accidental change.'],
      ['About what percentage conserved in the Naughty Teddy condition?', 'About 62%', 'About 16%', 'About 90%', 'About 5%', 'v 16% when the adult did it.'],
      ['What did McGarrigle and Donaldson conclude?', 'Piaget underestimated children', 'Piaget overestimated children', 'Children can’t conserve before 7', 'Conservation is innate', 'Method misled them.'],
      ['How many children took part?', '80 children aged 4–6', '8 children aged 7–11', '200 adults', '30 babies', 'Sample.']
    ],
    'Hughes (1975)': [
      ['What task did Hughes use?', 'Hiding a boy doll from policeman dolls', 'Three mountains with a doll', 'Counters spread by Naughty Teddy', 'Rating pictures of food', 'Policeman task.'],
      ['About what percentage hid the boy correctly?', 'About 90%', 'About 50%', 'About 16%', 'About 30%', 'Ages 3½–5.'],
      ['What did Hughes conclude?', 'Young children aren’t egocentric when the task makes sense', 'Children stay egocentric until about age seven', 'Children cannot understand hiding games before five', 'Piaget’s three mountains task was completely accurate', 'Human sense.']
    ],
    'Applying Piaget to education': [
      ['What is readiness?', 'Teaching a concept only when the child is at the right stage', 'Teaching all concepts as early as possible', 'Testing children before lessons', 'Grouping children by age', 'Piaget.'],
      ['What is discovery learning?', 'Children learn by actively exploring', 'Children learn by listening to lectures', 'Children learn by copying notes', 'Children learn by rote repetition', 'Hands-on.'],
      ['What is the teacher’s role in Piaget’s approach?', 'Facilitator who sets up tasks', 'Lecturer who tells children answers', 'Examiner only', 'Disciplinarian', 'Guides.'],
      ['Why use counting blocks in primary school?', 'They suit concrete operational thinking', 'They suit abstract thinking', 'They improve egocentrism', 'They develop object permanence', 'Real objects.']
    ],
    'Dweck’s mindset theory': [
      ['What is a fixed mindset?', 'Believing ability is set and can’t change', 'Believing ability grows with effort', 'Believing effort is pointless only in maths', 'Believing intelligence is learned from parents', 'Dweck.'],
      ['How do people with a growth mindset see failure?', 'As a chance to learn', 'As proof they lack ability', 'As something to avoid', 'As someone else’s fault', 'Persist longer.'],
      ['Which praise encourages a growth mindset?', 'Praise for effort and strategy', 'Praise for intelligence', 'No praise at all', 'Praise for speed only', 'Process praise.']
    ],
    'Willingham’s learning theory': [
      ['What does Willingham say about learning styles?', 'There is little evidence for them', 'They are the key to good teaching', 'Every child has one fixed style', 'Visual learners do best', 'Myth.'],
      ['How should teachers teach according to Willingham?', 'In the way that suits the content', 'In each pupil’s learning style', 'Always using videos', 'Always using discovery learning', 'Content decides.'],
      ['Why is practice important according to Willingham?', 'It makes knowledge automatic', 'It changes learning styles', 'It reduces STM capacity', 'It creates false memories', 'Frees thinking.'],
      ['What does Willingham say is needed before higher-level thinking?', 'Factual knowledge', 'A growth mindset only', 'A visual learning style', 'Formal operational stage', 'Knowledge first.']
    ],
    'Praise and self-efficacy': [
      ['What is self-efficacy?', 'Belief in your ability to succeed at a task', 'Your actual ability at a task', 'How much praise you receive', 'Your IQ score', 'Bandura.'],
      ['How does high self-efficacy affect behaviour?', 'More effort and persistence', 'Less effort and giving up', 'No effect on behaviour', 'More anxiety', 'Keep going.'],
      ['Which raises self-efficacy?', 'Past success and seeing others succeed', 'Repeated failure', 'Vague praise', 'Comparing yourself to the best', 'Sources.'],
      ['Which type of praise builds self-efficacy most?', 'Specific praise for effort', 'Vague general praise', 'Praise for being clever', 'Praise for finishing first', 'Specific.']
    ]
  });
  Q('prm', {
    'Hypotheses': [
      ['What does a null hypothesis predict?', 'No difference or relationship', 'A difference in a stated direction', 'A difference in either direction', 'A cause-and-effect link', 'Tested against.'],
      ['What is a directional hypothesis?', 'One that predicts the direction of the difference', 'One that predicts no difference', 'One that predicts any difference', 'One based on a case study', 'One-tailed.'],
      ['When would you use a non-directional hypothesis?', 'When past research doesn’t suggest a direction', 'When past research clearly suggests a direction', 'When there is no IV', 'Only in observations', 'Two-tailed.'],
      ['What makes a good hypothesis?', 'Both variables stated in measurable terms', 'It is long and detailed', 'It describes the method', 'It names the participants', 'Operationalised.']
    ],
    'Variables': [
      ['What is the independent variable?', 'What the researcher changes', 'What the researcher measures', 'What is kept the same', 'Any variable that spoils results', 'IV.'],
      ['What is the dependent variable?', 'What is measured', 'What is changed', 'What is controlled', 'A participant’s age', 'DV.'],
      ['What is an extraneous variable?', 'Any other variable that could affect the DV', 'The variable the researcher changes', 'The variable being measured', 'A variable defined so it can be measured', 'Must be controlled.'],
      ['What is a confounding variable?', 'An extraneous variable that has affected the DV', 'A variable that is controlled', 'The IV in a field experiment', 'A variable in a correlation', 'Spoils conclusions.'],
      ['What is operationalisation?', 'Defining variables so they can be measured', 'Keeping procedures the same', 'Choosing a sample', 'Debriefing participants', 'E.g. number of words recalled.'],
      ['Which is a situational variable?', 'Noise or temperature in the room', 'A participant’s age', 'A participant’s mood', 'A participant’s intelligence', 'Environment.']
    ],
    'Sampling methods': [
      ['What is random sampling?', 'Everyone has an equal chance of being picked', 'Using whoever is available', 'Picking every nth person', 'Matching subgroup proportions', 'E.g. names from a hat.'],
      ['What is opportunity sampling?', 'Using whoever is available at the time', 'Picking every nth person on a list', 'Everyone has an equal chance', 'Volunteers answering an advert', 'Quick but biased.'],
      ['What is systematic sampling?', 'Choosing every nth person from a list', 'Choosing people at random', 'Matching subgroups', 'Using available people', 'Regular intervals.'],
      ['What is stratified sampling?', 'Sample has the same proportions of subgroups as the population', 'Choosing every 10th person from a list of the population', 'Using people who reply to an advert asking for volunteers', 'Using whoever is available, such as friends and family', 'Most representative.'],
      ['What is a weakness of opportunity sampling?', 'It is unlikely to be representative', 'It is very time-consuming', 'It needs a full list of the population', 'It is always biased towards older people', 'Biased.']
    ],
    'Experimental designs': [
      ['What is independent groups design?', 'Different participants in each condition', 'The same participants in every condition', 'Matched participants in each condition', 'One participant studied in depth', 'No order effects.'],
      ['What is a weakness of repeated measures?', 'Order effects such as practice or fatigue', 'Participant variables between groups', 'Needs twice as many participants', 'Matching is time-consuming', 'Use counterbalancing.'],
      ['What is counterbalancing?', 'Half do A then B, half do B then A', 'Using different participants in each condition', 'Matching participants on IQ', 'Randomly selecting participants', 'Balances order effects.'],
      ['What is matched pairs design?', 'Different participants matched on key features', 'Same participants in both conditions', 'Participants chosen at random', 'Participants who volunteer', 'E.g. age, IQ.'],
      ['What is a weakness of independent groups?', 'Participant variables between groups', 'Order effects', 'Demand characteristics from doing both', 'Practice effects', 'Use random allocation.']
    ],
    'Ethics': [
      ['What is informed consent?', 'Participants agree knowing what the study involves', 'Participants are misled about the aim', 'Participants can leave at any time', 'Personal information is kept private', 'Parents for under-16s.'],
      ['What is the right to withdraw?', 'Participants can leave at any time, with their data', 'Participants must finish the study', 'Researchers can remove participants', 'Participants can see others’ data', 'Any time.'],
      ['What is debriefing?', 'Explaining the true aims afterwards and offering support', 'Giving instructions before the study', 'Asking for consent', 'Keeping data private', 'After the study.'],
      ['What is confidentiality?', 'Personal information is kept private', 'Participants know the aims', 'Participants can leave', 'Participants are not harmed', 'Anonymity.'],
      ['What is protection from harm?', 'Participants leave no worse off than they arrived', 'Participants are paid for taking part', 'Participants are told the hypothesis', 'Participants choose the IV', 'Physical and psychological.']
    ],
    'Laboratory, field and natural experiments': [
      ['What is a laboratory experiment?', 'Controlled setting where the researcher changes the IV', 'Natural setting where the researcher changes the IV', 'The IV changes naturally', 'An in-depth study of one person', 'High control.'],
      ['What is a field experiment?', 'Natural setting where the researcher changes the IV', 'Controlled setting with the IV changed', 'IV that varies naturally', 'A questionnaire study', 'E.g. Piliavin.'],
      ['What is a natural experiment?', 'The IV changes naturally', 'The researcher changes the IV in a lab', 'The researcher changes the IV in a natural setting', 'There is no DV', 'E.g. comparing cultures.'],
      ['What is a weakness of laboratory experiments?', 'Low ecological validity', 'Low control of variables', 'Hard to replicate', 'Cannot establish cause and effect', 'Artificial.'],
      ['What is a strength of field experiments?', 'Behaviour is more realistic', 'Very high control of variables', 'Always ethical', 'Easy to replicate exactly', 'Natural setting.']
    ],
    'Interviews and questionnaires': [
      ['What is a structured interview?', 'Set questions in a fixed order', 'Questions develop with the conversation', 'Only open questions', 'Observing behaviour', 'Easy to compare.'],
      ['What do closed questions produce?', 'Quantitative data', 'Qualitative data', 'Secondary data', 'Observational data', 'Fixed choices.'],
      ['What do open questions produce?', 'Qualitative data', 'Quantitative data', 'Correlational data', 'Numerical scores only', 'Own words.'],
      ['What is social desirability bias?', 'Answering to look good rather than truthfully', 'Choosing the first answer', 'Agreeing with every question', 'Forgetting the answer', 'Threat to validity.'],
      ['What is a strength of unstructured interviews?', 'Richer, more detailed data', 'Easy to compare answers', 'Quick to analyse', 'No interviewer needed', 'Flexible.']
    ],
    'Case studies': [
      ['What is a case study?', 'An in-depth study of one person or small group', 'A large survey of many people', 'A lab experiment with two groups', 'A correlation between two variables', 'E.g. HM.'],
      ['What is a strength of case studies?', 'Rich detail on rare cases', 'Easy to generalise', 'High control of variables', 'Quick and cheap', 'E.g. Clive Wearing.'],
      ['What is a weakness of case studies?', 'Findings cannot be generalised', 'Data lacks detail', 'Only uses numbers', 'Too many participants', 'Unique cases.']
    ],
    'Observations': [
      ['What is a covert observation?', 'Participants don’t know they are observed', 'Participants know they are observed', 'The researcher joins in', 'It takes place in a lab', 'Ethical issues.'],
      ['What is participant observation?', 'The researcher joins in the group', 'The researcher watches from outside', 'The researcher sets up the environment', 'Participants record themselves', 'Insider.'],
      ['What are behavioural categories?', 'Clear, defined behaviours to record', 'Groups of participants', 'Types of experiment', 'Ethical guidelines', 'E.g. “smiles”.'],
      ['How is inter-rater reliability checked?', 'Two observers record separately and compare', 'One observer records twice', 'Participants check the results', 'Using a larger sample', 'High agreement.'],
      ['What is a naturalistic observation?', 'Behaviour observed in its usual setting', 'Behaviour in a set-up environment', 'Behaviour in a lab experiment', 'Behaviour reported in a questionnaire', 'Natural.']
    ],
    'Correlations': [
      ['What is a positive correlation?', 'As one variable increases, so does the other', 'As one increases, the other decreases', 'No relationship', 'One variable causes the other', 'Both up.'],
      ['What is a negative correlation?', 'As one increases, the other decreases', 'Both variables increase', 'No relationship', 'Both variables decrease', 'Opposite directions.'],
      ['Why can’t correlations show cause?', 'A third variable may be responsible', 'They use too few participants', 'They are always negative', 'They don’t use data', 'Co-variables.'],
      ['How are correlations displayed?', 'Scatter diagram', 'Bar chart', 'Histogram', 'Pie chart', 'Each point is a pair.']
    ],
    'Types of data': [
      ['What is qualitative data?', 'Descriptive data in words', 'Numerical data', 'Data from someone else', 'Data from a scatter diagram', 'Rich detail.'],
      ['What is secondary data?', 'Collected by someone else for another purpose', 'Collected by the researcher for this study', 'Numerical data', 'Data from interviews only', 'E.g. government statistics.'],
      ['What is a weakness of quantitative data?', 'It lacks detail', 'It is hard to analyse', 'It is very subjective', 'It cannot be compared', 'Numbers only.']
    ],
    'Descriptive statistics': [
      ['What is a weakness of the mean?', 'Distorted by extreme scores', 'Ignores most of the data', 'Can have more than one value', 'Only works for words', 'Use median.'],
      ['What is the median?', 'The middle score in order', 'The most common score', 'Total divided by number of scores', 'Highest minus lowest', 'Not affected by extremes.'],
      ['What is the range of 4, 7, 9, 15?', '11', '8.75', '8', '35', '15 − 4.'],
      ['What is the mean of 2, 4, 6, 8?', '5', '4', '6', '20', '20 ÷ 4.'],
      ['What is a normal distribution?', 'A symmetrical bell curve where mean, median and mode are equal', 'A curve with most scores bunched at the low end', 'A straight line rising steadily across a graph', 'Data that has two separate peaks or modes', 'Bell-shaped.']
    ],
    'Graphs and tables': [
      ['When should you use a bar chart?', 'For separate categories', 'For continuous data', 'For a correlation', 'For a single score', 'Bars don’t touch.'],
      ['When should you use a histogram?', 'For continuous data', 'For separate categories', 'For correlations', 'For qualitative data', 'Bars touch.'],
      ['Which variable goes on the x-axis?', 'The IV', 'The DV', 'An extraneous variable', 'The sample size', 'DV on y.'],
      ['What does a frequency table show?', 'How often each score occurs', 'A correlation between variables', 'The mean and range only', 'The ethical issues', 'Tally.']
    ],
    'Maths skills': [
      ['What is 18 out of 24 as a percentage?', '75%', '18%', '66%', '24%', '18 ÷ 24 × 100.'],
      ['What is 0.00045 in standard form?', '4.5 × 10⁻⁴', '4.5 × 10⁴', '45 × 10⁻⁵', '0.45 × 10⁻³', 'One digit before the point.'],
      ['Why show your workings?', 'Method marks are available even if the answer is wrong', 'Examiners only mark the workings, not the answer', 'It is required or you get zero for the whole question', 'It makes you more likely to get the answer right', 'Marks.'],
      ['What is 3.456 to 2 significant figures?', '3.5', '3.4', '3.46', '35', 'Round up.']
    ],
    'Reliability and validity': [
      ['What is reliability?', 'Consistency of findings', 'Accuracy of what is measured', 'How well results apply to real life', 'Whether the study is ethical', 'Repeat it.'],
      ['What is validity?', 'Whether a study measures what it claims to', 'Whether results are consistent', 'Whether the sample is large', 'Whether consent was gained', 'Accuracy.'],
      ['What is ecological validity?', 'How well findings apply to real life', 'How consistent results are', 'How large the sample is', 'How fast the study was', 'Real-world.'],
      ['What is a pilot study?', 'A small trial run to spot problems', 'The main study', 'A repeat of a previous study', 'A study of one person', 'Before the real thing.'],
      ['What are demand characteristics?', 'Participants guess the aim and change behaviour', 'Researchers changing the IV', 'Variables that are controlled', 'Ethical guidelines', 'Threat to validity.']
    ]
  });
  Q('psoc', {
    'Asch (1951)': [
      ['What did participants judge in Asch’s study?', 'Which line matched a standard line', 'How bright pictures of food were', 'Whether a figure was B or 13', 'How long a shock to give', 'Line lengths.'],
      ['On what proportion of critical trials did participants conform?', 'About a third', 'About two-thirds', 'About 5%', 'All of them', 'Obviously wrong answer.'],
      ['About what percentage conformed at least once?', 'About 75%', 'About 25%', 'About 5%', '100%', 'Group pressure.'],
      ['Who were the confederates?', 'People working for the researcher', 'Other real participants', 'Teachers', 'Police officers', 'Gave wrong answers.'],
      ['What is a weakness of Asch’s study?', 'Only male students, an artificial task', 'Too many female participants', 'It was a field experiment', 'No control of variables', 'Generalisability.']
    ],
    'Factors affecting conformity': [
      ['How does group size affect conformity?', 'Rises up to 3–4 people, then levels off', 'Keeps rising with every extra person', 'Falls as the group grows', 'Has no effect', 'Social factor.'],
      ['How does anonymity affect conformity?', 'People conform less when answers are private', 'People conform more when private', 'No effect', 'Only children are affected', 'Social factor.'],
      ['How does task difficulty affect conformity?', 'People conform more on harder tasks', 'People conform less on harder tasks', 'No effect', 'Only easy tasks cause conformity', 'Informational influence.'],
      ['Which is a dispositional factor in conformity?', 'Personality', 'Group size', 'Anonymity', 'Task difficulty', 'Within the person.'],
      ['What is normative influence?', 'Conforming to be accepted', 'Conforming because others seem right', 'Obeying an authority figure', 'Helping someone in need', 'Fitting in.']
    ],
    'Milgram (1963)': [
      ['What were participants told the study was about?', 'Learning', 'Obedience', 'Memory capacity', 'Perception', 'Deception.'],
      ['What percentage went to the maximum 450 volts?', '65%', '100%', '35%', '10%', 'All went to 300 V.'],
      ['How many participants took part?', '40 men', '40 women', '100 students', '12 children', 'Volunteers.'],
      ['What did Milgram conclude?', 'People obey legitimate authority even against conscience', 'People rarely obey harmful orders', 'Only cruel people obey', 'Conformity is stronger than obedience', 'Authority.'],
      ['Which ethical issue did Milgram’s study raise?', 'Deception and psychological harm', 'Too much confidentiality', 'Too few participants', 'No IV', 'Distress.']
    ],
    'Agency theory': [
      ['What is the agentic state?', 'Acting for an authority who you see as responsible', 'Acting on your own free will', 'Conforming to a group', 'Helping others', 'Agent of authority.'],
      ['What is the autonomous state?', 'Acting on your own free will and feeling responsible', 'Acting for an authority figure', 'Losing identity in a crowd', 'Obeying orders automatically', 'Self-directed.'],
      ['What happened when Milgram gave orders by phone?', 'Obedience fell', 'Obedience rose', 'Obedience stayed the same', 'All participants stopped', 'Proximity.'],
      ['What did Bickman (1974) find?', 'People obeyed more when the stranger wore a guard’s uniform', 'People obeyed less when the stranger wore a uniform', 'Clothing made no difference to how people obeyed', 'People obeyed a milkman more than a security guard', 'Uniform.'],
      ['What happened when Milgram moved to a run-down office?', 'Obedience fell to about 48%', 'Obedience rose to 100%', 'Obedience stayed at 65%', 'No one obeyed', 'Location.']
    ],
    'Adorno’s authoritarian personality': [
      ['What is the authoritarian personality?', 'Very respectful of authority, hostile to “inferiors”', 'Rebellious towards all authority', 'Highly helpful to strangers', 'Easily influenced by crowds', 'Dispositional.'],
      ['What causes it, according to Adorno?', 'A strict childhood with harsh discipline', 'A relaxed, permissive childhood', 'Genes alone', 'Watching violent films', 'Conditional love.'],
      ['What did Adorno use to measure it?', 'The F-scale', 'A digit span test', 'Inter-rater reliability', 'The three mountains task', 'Questionnaire.']
    ],
    'The bystander effect': [
      ['What is diffusion of responsibility?', 'The more people present, the less responsible each feels', 'Helping because others are watching', 'Losing identity in a crowd', 'Obeying an authority figure', 'Bystander effect.'],
      ['What is prosocial behaviour?', 'Acting to benefit others', 'Acting to harm others', 'Conforming to a group', 'Obeying orders', 'Helping.'],
      ['How does the cost of helping affect behaviour?', 'People help less when helping is risky', 'People help more when it is risky', 'No effect', 'Only experts are affected', 'Costs and rewards.'],
      ['Who is more likely to help?', 'People with relevant skills such as first aid', 'People in large crowds', 'People in a hurry', 'People who are different to the victim', 'Expertise.']
    ],
    'Piliavin et al (1969)': [
      ['Where did Piliavin’s study take place?', 'On a New York subway train', 'In a university laboratory', 'In a hospital', 'In a school', 'Field experiment.'],
      ['How often was the ill (cane) victim helped?', '95% of trials', '50% of trials', '20% of trials', '100% of trials', 'Drunk about 50%.'],
      ['How often was the drunk victim helped?', 'About 50% of trials', 'About 95%', 'About 5%', 'Never', 'Less deserving.'],
      ['What did Piliavin conclude?', 'Cost of helping and how deserving the victim seems affect helping', 'Diffusion of responsibility always happens', 'People never help strangers', 'Only women help', 'Cost-reward.']
    ],
    'Deindividuation': [
      ['What is deindividuation?', 'Losing your sense of identity in a crowd', 'Obeying an authority figure', 'Conforming to fit in', 'Putting in less effort in a group', 'Anonymity.'],
      ['What did Zimbardo (1969) find?', 'Hooded participants gave longer shocks', 'Name-tagged participants gave longer shocks', 'No difference', 'Nobody gave shocks', 'Anonymity.'],
      ['What causes deindividuation?', 'Anonymity, group size and arousal', 'Being alone and calm', 'Wearing a name tag', 'Small groups of friends', 'Masks, darkness.'],
      ['Can crowds be prosocial?', 'Yes, e.g. helping after a disaster', 'No, crowds are always antisocial', 'Only in sports stadiums', 'Only when anonymous', 'Both.']
    ],
    'Factors affecting collective behaviour': [
      ['What is social loafing?', 'Putting in less effort in a group', 'Working harder in a group', 'Losing identity in a crowd', 'Obeying the group leader', 'Effort hidden.'],
      ['How might culture affect social loafing?', 'Collectivist cultures may loaf less', 'Individualist cultures loaf less', 'Culture has no effect', 'Only children loaf', 'Group values.'],
      ['Which is a dispositional factor in collective behaviour?', 'Morality', 'Social loafing', 'Group size', 'Anonymity', 'Sense of right and wrong.']
    ]
  });
  Q('plang', {
    'Piaget: thought comes before language': [
      ['What did Piaget say about language and thought?', 'Thought comes before language', 'Language determines thought', 'They are unrelated', 'Language comes first', 'Concepts first.'],
      ['When can a child use “bigger” correctly, according to Piaget?', 'Once they understand the concept', 'As soon as they hear the word', 'Only after age 11', 'Never before school', 'Thought first.'],
      ['What type of speech appears in the pre-operational stage?', 'Egocentric speech', 'Abstract speech', 'Formal speech', 'No speech', 'Talking to self.']
    ],
    'The Sapir-Whorf hypothesis': [
      ['What does the strong version of Sapir-Whorf say?', 'Language determines thought', 'Language influences thought', 'Thought determines language', 'Language and thought are unrelated', 'Can’t think without words.'],
      ['What does the weak version say?', 'Language influences how we think', 'Language determines all thought', 'Thought comes first', 'Language has no effect', 'Influences.'],
      ['Which example is often used for Sapir-Whorf?', 'Inuit words for snow', 'Bees’ waggle dance', 'Naughty Teddy', 'The three mountains task', 'Criticised.'],
      ['Why has the snow example been criticised?', 'English also has many snow words', 'Inuit people have no words for snow', 'It was never studied', 'Snow doesn’t exist there', 'Overstated.']
    ],
    'Language and our view of the world': [
      ['How can language affect recall of events?', 'Words used to describe an event change memory of it', 'Language has no effect on memory', 'Only written language affects memory', 'Recall is perfect if you speak two languages', 'E.g. Loftus.'],
      ['What did research on the Berinmo show?', 'They split colours differently and distinguish them differently', 'They see no colours', 'They have more colour words than English', 'Colour perception is the same everywhere', 'Papua New Guinea.'],
      ['How might language affect colour recognition?', 'Colours are easier to tell apart if your language names them separately', 'Colours look exactly the same to everyone, whatever language they speak', 'Only people who speak two languages can tell similar colours apart', 'Language affects hearing and memory but never how we see colour', 'Labels.']
    ],
    'Von Frisch’s bee study': [
      ['What does the round dance tell other bees?', 'Food is close to the hive', 'Food is far away in a direction', 'There is a predator nearby', 'The queen is leaving', 'Close.'],
      ['What does the waggle dance show?', 'Direction and distance of food further away', 'That food is very close to the hive', 'A warning that a predator is near', 'Where the queen bee is in the hive', 'Angle to the sun.'],
      ['How did von Frisch study bees?', 'Observed marked bees in glass-walled hives', 'Interviewed beekeepers', 'Lab experiment with no hive', 'Questionnaires', 'Observation.']
    ],
    'Functions of animal communication': [
      ['Which is a survival function of animal communication?', 'Alarm calls warning of predators', 'Courtship displays', 'Scent marking territory', 'Bee dances showing food', 'Vervet monkeys.'],
      ['Which is a reproductive function?', 'Birdsong to attract a mate', 'Alarm calls', 'Waggle dance', 'Scent marking', 'Peacock tail.'],
      ['Which is a territorial function?', 'Scent marking an area', 'Waggle dance', 'Alarm calls', 'Courtship display', 'Robins sing too.']
    ],
    'Properties of human communication': [
      ['What is displacement?', 'Talking about things not present', 'Making endless new sentences', 'Using a fixed set of signals', 'Copying another’s posture', 'Past, future, abstract.'],
      ['What is creativity in language?', 'Making endless new sentences from limited words', 'Talking about things in the past or future', 'Using a few fixed calls for survival', 'Planning ahead using spoken language', 'Productivity.'],
      ['How does animal communication usually differ?', 'A fixed set of signals about the here and now', 'Animals produce unlimited new signals', 'Animals often talk about the future', 'Animals use written symbols to communicate', 'Limited.']
    ],
    'Eye contact': [
      ['How does eye contact regulate conversation?', 'It signals whose turn it is to speak', 'It stops people talking', 'It shows anger only', 'It has no role', 'Turn-taking.'],
      ['What did Kendon (1967) find?', 'Speakers look away at the start and back at the end', 'Speakers stare constantly', 'Listeners never look at speakers', 'Eye contact causes anger', 'Turn-taking.'],
      ['What happens to pupils when we are interested?', 'They widen', 'They narrow', 'They close', 'They don’t change', 'Attraction.']
    ],
    'Body language': [
      ['What does an open posture signal?', 'Openness and warmth', 'Defensiveness', 'High status', 'Boredom', 'Uncrossed arms.'],
      ['What is postural echo?', 'Copying another person’s posture', 'Crossing your arms', 'Standing closer to someone', 'Avoiding eye contact', 'Rapport.'],
      ['What does touch often reflect?', 'Status: who touches whom', 'Only anger', 'Nothing at all', 'Only hunger', 'Context matters.']
    ],
    'Personal space': [
      ['How does culture affect personal space?', '“Contact” cultures stand closer', '“Non-contact” cultures stand closer', 'Culture has no effect', 'Everyone uses the same distance', 'E.g. Arab, Latin American.'],
      ['How does status affect personal space?', 'More distance from higher-status people', 'Less distance from higher-status people', 'No effect', 'Only children are affected', 'Respect.'],
      ['How does gender affect personal space on average?', 'Women stand closer to each other than men do', 'Men stand closer to each other', 'No difference', 'Only children differ', 'Average.']
    ],
    'Darwin’s evolutionary theory': [
      ['What did Darwin argue about expressions?', 'They evolved because they helped survival', 'They are learned from parents', 'They differ in every culture', 'They have no purpose', 'Natural selection.'],
      ['What is a serviceable habit?', 'A behaviour that once had a practical use', 'A habit learned at school', 'A modern gesture', 'A cultural custom', 'E.g. baring teeth.'],
      ['If expressions evolved, what should be true?', 'They should be the same in every culture', 'They should differ in every culture', 'They should be learned', 'Babies shouldn’t show them', 'Universal.']
    ],
    'Is non-verbal behaviour innate or learned?': [
      ['What does research on people blind from birth suggest?', 'Expressions are innate', 'Expressions are learned by watching', 'Blind people show no expressions', 'Expressions depend on culture only', 'Same expressions.'],
      ['Which evidence suggests non-verbal behaviour is learned?', 'Gestures vary between cultures', 'Newborns smile early', 'Blind people show expressions', 'Expressions are universal', 'Culture.'],
      ['What do most psychologists conclude?', 'Basic expressions are innate; their use is learned', 'All non-verbal behaviour is learned', 'All is innate', 'Neither nature nor nurture matters', 'Both.']
    ],
    'Yuki (2007)': [
      ['What did Yuki study?', 'Whether culture affects how faces are read', 'Whether hunger affects perception', 'How bees communicate', 'Whether children conserve', 'Emoticons.'],
      ['Where did Japanese participants focus?', 'The eyes', 'The mouth', 'The nose', 'The whole face equally', 'Americans focused on the mouth.'],
      ['What did Yuki conclude?', 'Reading facial expressions is partly learned through culture', 'Facial expressions are entirely innate', 'Culture has no effect', 'Only adults read faces', 'Learned.']
    ]
  });
  Q('pbrain', {
    'Central and peripheral nervous systems': [
      ['What makes up the central nervous system?', 'The brain and spinal cord', 'All nerves outside the brain', 'The heart and lungs', 'The somatic and autonomic systems', 'CNS.'],
      ['What does the somatic nervous system control?', 'Voluntary movement', 'Heart rate', 'Digestion', 'Hormone release', 'Part of the PNS.'],
      ['What does the autonomic nervous system control?', 'Automatic functions such as heart rate', 'Voluntary movement of the arms', 'Conscious thought and decisions', 'Language and speech production', 'Not under control.'],
      ['What is the peripheral nervous system?', 'All nerves outside the CNS', 'The brain only', 'The spinal cord only', 'The cerebellum', 'Carries messages.']
    ],
    'The autonomic nervous system and fight or flight': [
      ['What does the sympathetic branch do?', 'Prepares the body for action', 'Calms the body down', 'Controls voluntary movement', 'Stores memories', 'Fight or flight.'],
      ['What does the parasympathetic branch do?', 'Calms the body down (rest and digest)', 'Prepares the body for action', 'Releases adrenaline', 'Speeds up the heart', 'Recovery.'],
      ['Which hormone is released under threat?', 'Adrenaline', 'Serotonin', 'Insulin', 'Melatonin', 'From the adrenal glands.'],
      ['Which is an effect of fight or flight?', 'Wider pupils and faster heart rate', 'Slower, deeper breathing', 'Faster digestion of food', 'Narrower pupils in the eyes', 'Ready for action.'],
      ['Why can fight or flight be harmful today?', 'It can be triggered by everyday stress for long periods', 'It never switches on when we are in danger', 'It slows the heart down to dangerous levels', 'It only works while we are fast asleep', 'Chronic stress.']
    ],
    'The James-Lange theory of emotion': [
      ['What is the sequence in James-Lange theory?', 'Event → arousal → interpretation → emotion', 'Event → emotion → arousal', 'Emotion → event → arousal', 'Arousal → event → emotion', 'Body first.'],
      ['In James-Lange theory, why do we feel afraid of a bear?', 'Because we are trembling', 'Because we know bears are dangerous', 'Because others are afraid', 'Because of past experience', 'Physical first.'],
      ['What does James-Lange predict if there is no physical change?', 'No emotion', 'A stronger emotion', 'A random emotion', 'The same emotion', 'Key prediction.']
    ],
    'Neuron structure and function': [
      ['What does a sensory neuron do?', 'Carries messages from the senses to the CNS', 'Carries messages to muscles', 'Connects neurons within the CNS', 'Stores memories', 'Receptors.'],
      ['What does a motor neuron do?', 'Carries messages from the CNS to muscles and glands', 'Carries messages from the senses', 'Connects sensory neurons', 'Releases adrenaline', 'Effectors.'],
      ['What does a relay neuron do?', 'Connects sensory and motor neurons in the CNS', 'Carries messages to muscles', 'Detects light and sound', 'Insulates the axon', 'Middle.'],
      ['What does the myelin sheath do?', 'Insulates the axon and speeds up the impulse', 'Receives signals from other neurons', 'Releases neurotransmitters', 'Stores the nucleus', 'Faster.'],
      ['What do dendrites do?', 'Receive signals from other neurons', 'Carry the impulse away', 'Release neurotransmitters', 'Insulate the axon', 'Inputs.']
    ],
    'Synaptic transmission': [
      ['What is a synapse?', 'The gap between two neurons', 'The cell body of a neuron', 'A type of neurotransmitter', 'The myelin sheath', 'Chemical transmission.'],
      ['What do vesicles release?', 'Neurotransmitters', 'Electrical impulses', 'Hormones into the blood', 'Myelin', 'Into the gap.'],
      ['What is excitation?', 'Making the next neuron more likely to fire', 'Making the next neuron less likely to fire', 'Stopping all signals', 'Insulating the axon', 'Inhibition is the opposite.'],
      ['Where do neurotransmitters bind?', 'Receptors on the next neuron', 'The myelin sheath', 'The cell nucleus', 'The axon of the same neuron', 'Post-synaptic.']
    ],
    'Hebb’s theory of learning': [
      ['What does Hebb’s theory say?', 'Neurons that fire together repeatedly strengthen their connection', 'Neurons never change after childhood', 'Learning happens only in the cerebellum', 'Memories are stored in one neuron', 'Fire together, wire together.'],
      ['What are cell assemblies?', 'Groups of neurons that fire together', 'Single neurons storing memories', 'Areas of the cortex', 'Types of neurotransmitter', 'Represent learning.'],
      ['What does “plastic” mean for the brain?', 'It changes with experience', 'It cannot change', 'It is damaged easily', 'It is made of fat', 'Plasticity.']
    ],
    'The four lobes and the cerebellum': [
      ['Which lobe processes vision?', 'Occipital', 'Temporal', 'Parietal', 'Frontal', 'Back of the brain.'],
      ['Which lobe handles hearing and memory?', 'Temporal', 'Occipital', 'Parietal', 'Frontal', 'Side of the brain.'],
      ['Which lobe processes touch?', 'Parietal', 'Frontal', 'Temporal', 'Occipital', 'Somatosensory.'],
      ['Which lobe is involved in planning and decisions?', 'Frontal', 'Occipital', 'Temporal', 'Parietal', 'Also motor area.'],
      ['What does the cerebellum control?', 'Coordination and balance', 'Vision and colour', 'Language and speech', 'Hearing and memory', 'Motor skills.'],
      ['Which side of the body does the left hemisphere control?', 'The right side', 'The left side', 'Both sides equally', 'Only the face', 'Opposite.']
    ],
    'Localisation of function': [
      ['Where is Broca’s area?', 'Left frontal lobe', 'Left temporal lobe', 'Right occipital lobe', 'Cerebellum', 'Speech production.'],
      ['What happens after damage to Broca’s area?', 'Slow, effortful speech', 'Fluent but meaningless speech', 'Loss of vision', 'Loss of balance', 'Understanding is fine.'],
      ['What does Wernicke’s area do?', 'Understands language', 'Produces speech', 'Controls movement', 'Processes touch', 'Left temporal lobe.'],
      ['What happens after damage to Wernicke’s area?', 'Fluent but meaningless speech', 'Slow, effortful speech', 'Paralysis', 'Blindness', 'Comprehension.'],
      ['What was Broca’s patient known as?', '“Tan”', '“HM”', '“Clive”', '“Little Albert”', 'Only said “tan”.']
    ],
    'Penfield’s study of the interpretive cortex': [
      ['Why were Penfield’s patients having surgery?', 'To treat epilepsy', 'To remove tumours', 'To treat depression', 'To study memory only', 'Awake during surgery.'],
      ['What did stimulating the temporal lobes trigger?', 'Vivid memories or experiences', 'Muscle movements only', 'Loss of vision', 'Nothing at all', 'Interpretive cortex.'],
      ['What did Penfield conclude?', 'The temporal lobe is involved in memory and interpretation', 'Memory is stored in the cerebellum', 'The frontal lobe controls vision', 'The brain has no specialised areas', 'Localisation.']
    ],
    'Brain scanning: CT, PET and fMRI': [
      ['What does a CT scan show?', 'Brain structure, using X-rays', 'Brain activity, using a tracer', 'Blood oxygen changes', 'Electrical activity', 'No activity.'],
      ['What does a PET scan use?', 'A radioactive tracer', 'X-rays only', 'Magnetic fields only', 'Sound waves', 'Shows function.'],
      ['What does fMRI measure?', 'Changes in blood oxygen', 'Radioactive glucose', 'X-ray absorption', 'Skull thickness', 'No radiation.'],
      ['What is a weakness of PET scans?', 'Invasive, using radioactive material', 'Show only structure', 'Use X-rays', 'Are never detailed', 'Injection.'],
      ['Which scan shows activity without radiation?', 'fMRI', 'PET', 'CT', 'X-ray', 'Magnetic.']
    ],
    'Tulving’s gold memory study (1989)': [
      ['What was the aim of Tulving’s study?', 'To see if episodic and semantic memories use different areas', 'To test STM capacity', 'To see if hunger affects perception', 'To map the motor cortex', 'Memory types.'],
      ['What scan did Tulving use?', 'PET', 'CT', 'fMRI', 'EEG', 'Radioactive gold.'],
      ['Where did episodic memories produce more activity?', 'The front of the brain', 'The back of the brain', 'The cerebellum', 'The brain stem', 'Semantic: back.'],
      ['What is a weakness of Tulving’s study?', 'Only six participants, including Tulving', 'Too many participants to analyse in detail', 'No brain scanning was used at all', 'It was a field study with no control', 'Small sample.']
    ],
    'Neurological damage': [
      ['What is a stroke?', 'Blood supply to part of the brain is cut off', 'A virus attacking neurons', 'An increase in neurotransmitters', 'A broken bone in the skull', 'Neurons die.'],
      ['Damage to the left motor area affects which side?', 'The right side of the body', 'The left side', 'Both sides', 'Neither side', 'Opposite.'],
      ['What can frontal lobe damage change?', 'Personality and behaviour', 'Vision only', 'Hearing only', 'Balance only', 'Phineas Gage.'],
      ['Why can some function recover after damage?', 'The brain is plastic', 'Neurons always regrow', 'The cerebellum takes over all functions', 'Damage is always temporary', 'Rehabilitation.']
    ]
  });
  Q('pprob', {
    'Characteristics of mental health': [
      ['Which is a characteristic of good mental health?', 'Resistance to stress', 'Inaccurate perception of reality', 'Dependence on others', 'Low self-esteem', 'Coping.'],
      ['What is self-actualisation?', 'Reaching your potential', 'Seeing reality accurately', 'Coping with stress', 'Being independent', 'Growth.'],
      ['What is autonomy?', 'Independence and making your own decisions', 'Coping well with daily life and relationships', 'Having positive self-esteem and identity', 'Reaching your full potential as a person', 'Self-direction.'],
      ['Why do views of mental health vary?', 'Beliefs differ between cultures', 'Everyone has the same symptoms', 'Mental health is only biological', 'Culture has no effect', 'Cultural variation.']
    ],
    'Incidence over time': [
      ['What is incidence?', 'The number of new cases over a period', 'The total number of cases ever', 'The severity of a disorder', 'The cost of treatment', 'New cases.'],
      ['Why might reported rates have risen?', 'Better recognition and less stigma', 'Fewer doctors diagnosing', 'More stigma', 'Less awareness', 'More seek help.'],
      ['Which modern factor may increase real rates?', 'Social media and financial pressure', 'More access to green space', 'Less time spent on screens', 'Better sleep for teenagers', 'Modern living.']
    ],
    'Effects on individuals and society': [
      ['How can mental health problems affect individuals?', 'Damage to relationships and work', 'Better physical health', 'More free time', 'Higher income', 'Daily life.'],
      ['How can mental health problems affect society?', 'Costs to the NHS and lost working days', 'Lower NHS spending overall', 'More people working full-time', 'Lower spending on benefits', 'Economic.']
    ],
    'Changing social attitudes': [
      ['What has reduced stigma?', 'Campaigns and public figures speaking out', 'Hiding mental illness', 'Fewer diagnoses', 'Less discussion in schools', 'Openness.'],
      ['Does stigma still exist?', 'Yes, especially around some conditions', 'No, it has disappeared', 'Only in schools', 'Only for physical illness', 'Partly.']
    ],
    'Characteristics and diagnosis': [
      ['What is unipolar depression?', 'Persistent low mood without mania', 'Depression alternating with mania', 'Short-term sadness after loss', 'Addiction to a substance', 'One pole.'],
      ['What is bipolar depression?', 'Depression alternating with mania', 'Persistent low mood only', 'Fear of open spaces', 'Memory loss', 'Two poles.'],
      ['What is used to diagnose depression?', 'The ICD', 'The F-scale', 'A PET scan', 'A digit span test', 'International Classification of Diseases.'],
      ['How long must key symptoms last for diagnosis?', 'At least two weeks', 'At least one day', 'At least two years', 'At least one hour', 'ICD.'],
      ['Which is a key symptom of depression?', 'Loss of interest', 'Very high mood', 'Increased energy', 'Better concentration', 'Plus low mood and energy.']
    ],
    'Biological explanation: serotonin': [
      ['Which neurotransmitter is linked to depression?', 'Serotonin', 'Adrenaline', 'Insulin', 'Testosterone', 'Low levels.'],
      ['What does serotonin help regulate?', 'Mood', 'Balance', 'Vision', 'Hearing', 'Also sleep.'],
      ['Is the serotonin explanation nature or nurture?', 'Nature', 'Nurture', 'Neither', 'Both equally', 'Biological.']
    ],
    'Psychological explanation: negative schemas and attribution': [
      ['What is Beck’s negative triad?', 'Negative views of self, world and future', 'Low serotonin, genes and stress', 'Mania, depression and anxiety', 'Internal, external and stable', 'Cognitive.'],
      ['What attributions do depressed people tend to make?', 'Internal, stable and global', 'External, unstable and specific', 'External and global', 'Internal and unstable', 'Blame self.'],
      ['Is the negative schema explanation nature or nurture?', 'Nurture', 'Nature', 'Neither', 'Genetic', 'Learned thinking.']
    ],
    'Antidepressants': [
      ['What do SSRIs do?', 'Block the reuptake of serotonin', 'Remove serotonin from synapses', 'Block adrenaline', 'Replace neurons', 'More serotonin available.'],
      ['How long do SSRIs usually take to work?', 'A few weeks', 'A few minutes', 'A few years', 'Instantly', 'Delay.'],
      ['What is a weakness of antidepressants?', 'Side effects such as nausea', 'They are very expensive', 'They need weekly therapy', 'They tackle the cause of thinking', 'Side effects.'],
      ['Why are antidepressants called reductionist?', 'They treat depression as a chemical imbalance only', 'They treat the whole person, mind and body', 'They use talking to change how people think', 'They change thoughts rather than brain chemistry', 'Narrow.']
    ],
    'Cognitive behavioural therapy': [
      ['What does CBT do?', 'Identifies and challenges negative thoughts', 'Increases serotonin', 'Pairs a substance with sickness', 'Uses brain surgery', 'Talking therapy.'],
      ['What is a strength of CBT?', 'Tackles the cause and has no side effects', 'Works instantly', 'Needs no effort from the client', 'Is the cheapest option', 'Long-lasting.'],
      ['What role does homework play in CBT?', 'Practising new ways of thinking', 'Taking medication', 'Writing essays', 'Avoiding situations', 'Between sessions.']
    ],
    'Wiles et al (2013)': [
      ['How many patients took part in Wiles et al?', '469', '40', '80', '6', 'Large sample.'],
      ['What were the two groups?', 'Usual care, or usual care plus CBT', 'CBT only, or medication only', 'Placebo, or SSRIs', 'Aversion therapy, or AA', 'Add CBT.'],
      ['What percentage of the CBT group improved by at least half?', '46%', '22%', '65%', '95%', 'v 22%.'],
      ['What did Wiles conclude?', 'CBT plus medication works better than medication alone', 'Medication alone works better than adding CBT', 'CBT does not help patients who take medication', 'Neither CBT nor medication improves depression', 'Combined.']
    ],
    'Characteristics of addiction': [
      ['What is tolerance?', 'Needing more to get the same effect', 'Unpleasant symptoms when stopping', 'Using a substance as prescribed', 'Avoiding a substance', 'Increase dose.'],
      ['What is withdrawal?', 'Unpleasant symptoms when stopping', 'Needing more for the same effect', 'Losing interest in a substance', 'Craving food', 'Stopping.'],
      ['What is substance misuse?', 'Using a substance in a way it is not intended', 'Using a substance as prescribed', 'Any use of medication', 'Not using any substance', 'E.g. more than prescribed.']
    ],
    'Biological explanation: genetics': [
      ['What is a concordance rate?', 'The percentage of twin pairs who both have a characteristic', 'The number of twin pairs who took part in a study', 'The rate of new cases of a disorder in a population', 'How successful a treatment is for people with twins', 'Twins.'],
      ['What do twin studies suggest about addiction?', 'Genes raise the risk', 'Genes have no effect', 'Addiction is entirely genetic', 'Only DZ twins share it', 'Vulnerability.'],
      ['Why isn’t addiction purely genetic?', 'MZ concordance is not 100%', 'DZ twins share more genes', 'No twins were studied', 'Genes cannot affect behaviour', 'Environment matters.']
    ],
    'Psychological explanation: peer influence': [
      ['Which theory explains peer influence on addiction?', 'Social learning theory', 'Agency theory', 'James-Lange theory', 'Hebb’s theory', 'Imitation.'],
      ['Why might peers influence substance use?', 'Wanting to fit in', 'Genes shared with friends', 'Low serotonin', 'Classical conditioning', 'Peer pressure.'],
      ['How do group norms affect substance use?', 'They can make it seem normal', 'They always stop it', 'They have no effect', 'They only affect adults', 'Normalising.']
    ],
    'Kaij (1960)': [
      ['What did Kaij study?', 'Whether alcohol abuse has a genetic basis', 'Whether CBT works', 'Whether hunger affects perception', 'Whether children conserve', 'Twins.'],
      ['What was the MZ concordance rate?', '54%', '28%', '100%', '10%', 'Identical twins.'],
      ['What was the DZ concordance rate?', '28%', '54%', '75%', '0%', 'Non-identical.'],
      ['What did Kaij conclude?', 'Genes play a part, but not the whole part', 'Alcohol abuse is entirely genetic', 'Genes play no part', 'Only the environment matters', 'Not 100%.']
    ],
    'Aversion therapy': [
      ['What is aversion therapy based on?', 'Classical conditioning', 'Social learning', 'Cognitive therapy', 'Genetics', 'Pairing.'],
      ['How does Antabuse work?', 'It makes the person sick if they drink alcohol', 'It removes cravings completely', 'It increases serotonin', 'It replaces alcohol', 'Unpleasant.'],
      ['What is a weakness of aversion therapy?', 'Ethical issues and effects may not last', 'It is very slow', 'It is too pleasant', 'It needs no medical help', 'Relapse.']
    ],
    'Self-management programmes': [
      ['Which is an example of a twelve-step programme?', 'Alcoholics Anonymous', 'CBT', 'Aversion therapy', 'SSRIs', 'Self-help group.'],
      ['What is a strength of self-management programmes?', 'Free and supportive', 'They work for everyone', 'They need no motivation', 'They are run by doctors', 'Long term.'],
      ['What is a weakness of self-management programmes?', 'They rely on motivation', 'They are very expensive', 'They have severe side effects', 'They are unethical', 'Drop-out.']
    ]
  });
  Q('psx', {
    'Multiple-choice and short-answer questions': [
      ['What should you do before choosing a multiple-choice answer?', 'Read every option', 'Pick the first one that looks right', 'Pick the longest option', 'Skip it', 'Some ask for two boxes.'],
      ['What does “identify” need?', 'A word or phrase', 'A full paragraph', 'An evaluation', 'A calculation', 'Brief.'],
      ['How long should a short answer be?', 'Matched to the marks', 'As long as possible', 'Always one word', 'Always a paragraph', 'Marks guide.']
    ],
    'Extended writing': [
      ['If there is a scenario, what should you do?', 'Refer to it throughout', 'Mention it once at the start', 'Ignore it', 'Copy it out', 'Application.'],
      ['What makes a good evaluation point?', 'Specific, explaining why it matters', 'A vague statement', 'A list of studies', 'A description of the method only', 'Developed.'],
      ['What should you do before writing?', 'Spend a minute planning', 'Start immediately', 'Write the conclusion', 'Copy the question', 'Plan.']
    ],
    'Describing and evaluating studies': [
      ['What should a study description include?', 'Aim, method, results, conclusion', 'Only the results', 'Only the evaluation', 'The researcher’s biography', 'AMRC.'],
      ['Which is the most specific evaluation of a sample?', '“40 American men”', '“A small sample”', '“Some people”', '“Not many”', 'Be specific.'],
      ['Which is an evaluation angle?', 'Ecological validity', 'The researcher’s name', 'The year of the study', 'The title', 'Also ethics, sample.']
    ],
    'Maths and data questions': [
      ['Why show your workings?', 'Method marks are given even if the answer is wrong', 'Examiners only mark the workings, not the answer', 'It is required or you get zero for the whole question', 'It makes you more likely to get the answer right', 'Marks.'],
      ['What should you check after a calculation?', 'The answer makes sense', 'The colour of the graph', 'The study date', 'The researcher’s name', 'Sense-check.'],
      ['What should you read carefully on graphs?', 'Axes and headings', 'Only the title', 'Nothing', 'Only the key', 'Units.']
    ],
    'Command words': [
      ['What does “outline” mean?', 'Give the main points briefly', 'Give full reasons', 'Weigh up strengths and weaknesses', 'Work out a number', 'Brief.'],
      ['What does “discuss” mean?', 'Describe and evaluate', 'Name something', 'Calculate', 'Draw a graph', 'Both.'],
      ['What does “evaluate” mean?', 'Weigh strengths and weaknesses and judge', 'Describe without reasons', 'Give a single word', 'List the method', 'Judgement.']
    ],
    'Timing': [
      ['Roughly how long per mark?', 'About a minute', 'About 10 seconds', 'About 5 minutes', 'About 30 seconds', 'Pacing.'],
      ['How long for a 9-mark question?', 'About 10 minutes, including planning', 'About 2 minutes, with no plan', 'About 30 minutes, to be thorough', 'About 1 minute per paragraph', 'Plan first.'],
      ['How long per section?', 'About 25 minutes', 'About 10 minutes', 'About 45 minutes', 'About 5 minutes', 'Four sections.']
    ]
  });
  Q('pper', {
    'Sensation versus perception': [
      ['Which is an example of sensation rather than perception?', 'Light hitting the retina', 'Recognising a friend’s face', 'Judging how far away a car is', 'Seeing a shape as a word', 'Raw input.']
    ],
    'Binocular depth cues': [
      ['Why are binocular cues so called?', 'They need both eyes', 'They work with one eye', 'They are found in pictures', 'They only work far away', 'Two eyes.']
    ],
    'Perceptual set: culture': [
      ['What illusion did Segall et al. use?', 'The Müller-Lyer illusion', 'The Ponzo illusion', 'The Ames room', 'The Necker cube', 'Carpentered world.']
    ],
    'Perceptual set: motivation and emotion': [
      ['What did Gilchrist and Nesberg find about hungry participants?', 'They rated food pictures as brighter', 'They ignored pictures of food', 'They saw everything as darker', 'They could not recall any pictures', 'Motivation.']
    ],
    'Perceptual set: expectation': [
      ['In Bruner and Minturn’s study, what was the ambiguous figure?', 'A shape seen as “B” or “13”', 'A duck that looks like a rabbit', 'A vase that looks like two faces', 'A cube that flips direction', 'Context.']
    ]
  });
  Q('pdev', {
    'Nature and nurture': [
      ['Which is an example of a nurture influence?', 'Parenting style', 'Genes', 'Hormones', 'Brain structure', 'Environment.']
    ],
    'Hughes (1975)': [
      ['Which theorist did Hughes challenge?', 'Piaget', 'Dweck', 'Willingham', 'Bandura', 'Egocentrism.']
    ],
    'Dweck’s mindset theory': [
      ['What is a growth mindset?', 'Believing ability can improve with effort', 'Believing talent is fixed at birth', 'Avoiding challenges to protect pride', 'Believing intelligence never changes', 'Effort.']
    ]
  });
  Q('prm', {
    'Case studies': [
      ['Which famous case study is used in psychology?', 'HM, who lost the ability to form new memories', 'Milgram’s obedience study', 'Asch’s line study', 'Bandura’s Bobo doll study', 'Memory.']
    ],
    'Types of data': [
      ['What is primary data?', 'Data collected by the researcher for this study', 'Data taken from government records', 'Data from another researcher’s study', 'Data found in newspapers', 'First-hand.']
    ]
  });
  Q('psoc', {
    'Adorno’s authoritarian personality': [
      ['What does the F in F-scale stand for?', 'Fascism', 'Fear', 'Family', 'Freedom', 'Prejudice.']
    ],
    'Factors affecting collective behaviour': [
      ['What is deindividuation?', 'Losing your sense of identity in a crowd', 'Taking full responsibility in a group', 'Refusing to follow orders', 'Working harder in a team', 'Anonymity.']
    ]
  });
  Q('plang', {
    'Piaget: thought comes before language': [
      ['What does Piaget’s theory suggest language depends on?', 'Cognitive development', 'Social class', 'Vocabulary taught at school', 'Imitating parents only', 'Stages.']
    ],
    'Language and our view of the world': [
      ['What is the Sapir-Whorf hypothesis?', 'Language shapes how we think', 'Thought comes before language', 'Language is innate', 'Animals use language', 'Linguistic relativity.']
    ],
    'Von Frisch’s bee study': [
      ['What does the angle of the waggle dance show?', 'Direction of food relative to the sun', 'How much food there is', 'The type of flower', 'The hive’s location', 'Orientation.']
    ],
    'Functions of animal communication': [
      ['Which is a food-related function?', 'Bees dancing to show where nectar is', 'Birds singing to attract mates', 'Dogs scent-marking territory', 'Monkeys giving alarm calls', 'Food.']
    ],
    'Properties of human communication': [
      ['Which property do animals usually lack?', 'Displacement', 'Signals', 'Sounds', 'Responses', 'Here and now.']
    ],
    'Eye contact': [
      ['How does eye contact signal attraction?', 'More mutual gaze and widened pupils', 'Looking away and narrowed pupils', 'Staring at the floor', 'Blinking rapidly', 'Interest.']
    ],
    'Body language': [
      ['What does a closed posture signal?', 'Defensiveness or rejection', 'Warmth and openness', 'Attraction', 'Confidence', 'Crossed arms.']
    ],
    'Personal space': [
      ['What is personal space?', 'The area around us we feel is our own', 'Our bedroom at home', 'A seat we sit on', 'The distance we can see', 'Invisible bubble.']
    ],
    'Darwin’s evolutionary theory': [
      ['Why did Darwin argue expressions are universal?', 'They evolved as useful signals', 'They are taught in schools', 'They are copied from parents only', 'They are random', 'Adaptive.']
    ],
    'Is non-verbal behaviour innate or learned?': [
      ['Why do studies of newborns support innateness?', 'Babies show expressions before learning them', 'Babies copy every adult expression', 'Babies show no expressions', 'Babies learn gestures from TV', 'No time to learn.']
    ],
    'Yuki (2007)': [
      ['Where did American participants focus?', 'The mouth', 'The eyes', 'The eyebrows', 'The nose', 'Culture.']
    ]
  });
  Q('pbrain', {
    'The James-Lange theory of emotion': [
      ['What is a weakness of the James-Lange theory?', 'Similar arousal occurs in different emotions', 'It ignores physical arousal', 'It has never been tested', 'It explains all emotions perfectly', 'Cannon-Bard.']
    ],
    'Hebb’s theory of learning': [
      ['How does Hebb explain why practice helps learning?', 'Repeated firing strengthens connections', 'Neurons are destroyed', 'The brain grows new lobes', 'Memories move to the spine', 'Plasticity.']
    ],
    'Penfield’s study of the interpretive cortex': [
      ['How did Penfield stimulate the brain?', 'With a mild electric current', 'With magnetic waves', 'With drugs', 'With sound', 'Patients awake.']
    ]
  });
  Q('pprob', {
    'Incidence over time': [
      ['Why can comparing rates over time be difficult?', 'Diagnosis and reporting have changed', 'Mental health problems did not exist before', 'Records are always perfectly accurate', 'Only one country keeps records', 'Methods differ.']
    ],
    'Effects on individuals and society': [
      ['How can mental health problems affect relationships?', 'They can put strain on family and friends', 'They always improve relationships', 'They have no effect on others', 'They only affect work', 'Social.'],
      ['Which is a cost to society?', 'Lost working days', 'Lower NHS spending', 'More people in work', 'Fewer benefit claims', 'Economy.']
    ],
    'Changing social attitudes': [
      ['Which campaign aimed to reduce mental health stigma in England?', 'Time to Change', 'Change4Life', 'Movember', 'Stoptober', 'Ended 2021.'],
      ['Why might stigma stop people seeking help?', 'They fear being judged', 'Treatment is unavailable', 'Doctors refuse to help', 'There are no symptoms', 'Barrier.']
    ],
    'Biological explanation: serotonin': [
      ['Which drugs increase serotonin levels?', 'SSRIs', 'Antabuse', 'Antibiotics', 'Painkillers', 'Antidepressants.']
    ],
    'Psychological explanation: negative schemas and attribution': [
      ['What is an internal attribution?', 'Blaming yourself for events', 'Blaming the situation', 'Blaming luck', 'Blaming other people', 'Depression.']
    ],
    'Cognitive behavioural therapy': [
      ['What is a weakness of CBT?', 'It needs motivation and hard work', 'It changes brain chemistry', 'It has dangerous side effects', 'It ignores thoughts', 'Commitment.']
    ],
    'Characteristics of addiction': [
      ['What is dependence?', 'Needing a substance to function normally', 'Using a substance once', 'Disliking a substance', 'Avoiding all substances', 'Physical or psychological.']
    ],
    'Biological explanation: genetics': [
      ['What would show addiction is partly genetic?', 'Higher concordance in MZ than DZ twins', 'Equal concordance in MZ and DZ twins', 'No concordance in any twins', 'Higher concordance in DZ twins', 'Shared genes.']
    ],
    'Psychological explanation: peer influence': [
      ['What is vicarious reinforcement?', 'Seeing others rewarded for a behaviour', 'Being punished for a behaviour', 'Being rewarded yourself', 'Ignoring a behaviour', 'Social learning.']
    ],
    'Aversion therapy': [
      ['In aversion therapy, what is the substance paired with?', 'An unpleasant response such as sickness', 'A reward such as money', 'A relaxing activity', 'A favourite food', 'New association.']
    ],
    'Self-management programmes': [
      ['How do twelve-step programmes support people?', 'Group meetings and a sponsor', 'Prescribing medicine', 'Electric shocks', 'Hospital stays', 'Peer support.']
    ]
  });
  Q('psx', {
    'Multiple-choice and short-answer questions': [
      ['What does “state” require?', 'A brief fact with no explanation', 'A detailed evaluation', 'A full essay', 'A diagram', 'Short.']
    ],
    'Extended writing': [
      ['What does a top-band extended answer show?', 'Accurate knowledge and effective evaluation', 'Lots of facts with no link to the question', 'Detailed description with no evaluation', 'Personal opinions without evidence', 'Balance.']
    ],
    'Describing and evaluating studies': [
      ['What does ecological validity mean?', 'Whether findings apply to real life', 'Whether the study can be repeated', 'Whether the sample is large', 'Whether ethics were followed', 'Real-world.']
    ],
    'Maths and data questions': [
      ['What is 12 out of 48 as a percentage?', '25%', '12%', '40%', '4%', '12 ÷ 48 × 100.']
    ],
    'Command words': [
      ['What does “explain” mean?', 'Say why or how, with reasons', 'Name one thing', 'List points', 'Draw a graph', 'Reasons.']
    ],
    'Timing': [
      ['How long is each Psychology paper?', '1 hour 45 minutes', '1 hour', '2 hours 30 minutes', '45 minutes', 'Two papers.']
    ]
  });
})();
