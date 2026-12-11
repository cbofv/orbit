/* Orbit: Psychology notes (AQA GCSE Psychology 8182).
   This file is the single source for these notes: app.js starts each NOTES entry empty and applyExtraNotes()
   fills it from here. Each subtopic has a summary (s), key points (p), sections such as evaluation, an
   exam-style question with mark-scheme points, common mistakes, diagrams (figs, drawn in
   notes/figs-psychology.js) and a Grade 9 tip. The named studies and theories also have full write-ups in the
   Named Studies tab (psy-studies-data*.js). Hand-written flashcards are in notes/cards-psychology.js. */
(function () {
  const add = (topic, notes, groups) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes, groups });

  /* ============ Paper 1A: Memory ============ */
  add('pmem', {

    /* ---- Processes of memory ---- */
    'Encoding, storage and retrieval': {
      s: 'Memory works in three stages: information goes in, is kept, and is brought back out.',
      p: [
        '<b>Encoding:</b> changing information into a form that can be stored.',
        '<b>Acoustic encoding:</b> storing information by its sound.',
        '<b>Visual encoding:</b> storing information by how it looks.',
        '<b>Semantic encoding:</b> storing information by its meaning.',
        '<b>Storage:</b> holding information in memory over time.',
        '<b>Retrieval:</b> getting stored information back out when it is needed.',
        'Encoding: information is changed into a form that can be stored — acoustic (by sound), visual (by appearance) or semantic (by meaning).',
        'Storage: information is held in memory over time. Retrieval: information is recovered from storage, by recall (without cues) or recognition (picking out from options).',
        'Failure at any stage leads to forgetting: not encoded (not paying attention), not stored (decay), or not retrieved (no cue).',
        '<b>Recall:</b> retrieving information without cues, as in a free-recall test. <b>Recognition:</b> picking out the right answer from options, as in multiple choice: usually easier.',
      ],
      more: [
        ['Exam-style question', [
          'Rosa can remember a song’s tune but not its words. Using your knowledge of encoding, explain why. [3 marks]',
          '✓ Encoding is changing information into a form that can be stored (1)',
          '✓ The tune may have been encoded acoustically, by its sound (1)',
          '✓ The words may not have been encoded semantically (for meaning), or at all, so they were not stored (1)',
        ]],
        ['Common mistakes', [
          'Mixing up storage (keeping information) and retrieval (getting it back out).',
        ]],
      ],
      figs: [
        ['', 'p-esr', 'The three processes of memory.'],
      ],
      g9: 'STM mainly encodes acoustically and LTM mainly semantically. Use this to explain a scenario, such as mixing up words that sound alike straight after hearing them. Applying the idea is where many marks are.',
    },
    'Types of long-term memory': {
      s: 'Long-term memory is not one store: there are three types.',
      p: [
        '<b>Episodic memory:</b> memories of personal events, tied to a time and place, such as your last birthday.',
        '<b>Semantic memory:</b> facts and knowledge, such as the capital of France.',
        '<b>Procedural memory:</b> knowing how to do things, such as riding a bike; hard to put into words.',
        'Episodic and semantic memory are “knowing that”; procedural memory is “knowing how”.',
        'Brain damage can affect one type but not others: Clive Wearing lost most of his episodic memory but could still play the piano.',
        'Episodic: personal experiences linked to a time and place (your tenth birthday); explicit, takes effort to recall.',
        'Semantic: facts and knowledge (Paris is the capital of France); explicit, not tied to when it was learned.',
        'Procedural: skills and how to do things (riding a bike); implicit, recalled without conscious effort.',
        'Evidence that they are separate: Clive Wearing lost most episodic memory but could still play the piano (procedural).',
      ],
      more: [
        ['Exam-style question', [
          'Identify the type of long-term memory in each example: (a) remembering how to swim; (b) knowing that 7 × 8 = 56; (c) remembering your first day at secondary school. [3 marks]',
          '✓ (a) procedural (1)',
          '✓ (b) semantic (1)',
          '✓ (c) episodic (1)',
        ]],
        ['Common mistakes', [
          'Calling every fact you know “episodic”: episodic memories are tied to a time and place; facts are semantic.',
        ]],
      ],
      figs: [
        ['', 'p-ltm-types', 'The three types of long-term memory.'],
      ],
      g9: 'Questions often give a scenario and ask which type is shown. Quote a detail from the scenario in your answer rather than just giving the definition.',
    },

    /* ---- Structures of memory ---- */
    'The multi-store model': {
      s: 'Atkinson and Shiffrin (1968) described memory as three separate stores linked in a line.',
      p: [
        '<b>Sensory store:</b> holds information from the senses for a very short time; only what we pay attention to moves on.',
        '<b>Short-term memory (STM):</b> holds a small amount for a short time; rehearsal keeps it there and passes it to LTM.',
        '<b>Long-term memory (LTM):</b> holds a vast amount, potentially for a lifetime.',
        'Information not attended to or rehearsed is lost.',
        'Retrieval brings information from LTM back into STM to be used.',
      ],
      more: [
        ['Evaluation', [
          'Strength: Murdock’s serial position effect supports separate STM and LTM stores.',
          'Strength: the case of HM, who had working STM but could not form new long-term memories.',
          'Weakness: too simple, as we remember some things without rehearsing them.',
          'Weakness: treats LTM as one store, but there are three types.',
        ]],
        ['Exam-style question', [
          'Describe and evaluate the multi-store model of memory. [9 marks]',
          '✓ Level 3 (7–9): accurate, detailed description and well-developed evaluation, with clear use of terms',
          '✓ Description: sensory store, STM and LTM as separate stores; attention moves information to STM; rehearsal moves it to LTM; retrieval brings it back',
          '✓ Capacity and duration: STM about 7 ± 2 items, up to about 30 seconds; LTM unlimited and lasting',
          '✓ Evaluation: Murdock’s serial position effect supports separate stores; HM (and Clive Wearing) could not form new LTMs but had working STM',
          '✓ Evaluation: too simple: we remember some things without rehearsal; LTM is not one store (episodic, semantic, procedural)',
        ]],
        ['Common mistakes', [
          'Saying rehearsal is the only way into LTM: we remember some things without rehearsing them, which is a criticism of the model.',
          'Drawing the arrows one way only: retrieval moves information back from LTM to STM.',
        ]],
      ],
      figs: [
        ['', 'p-ms-model', 'The multi-store model.'],
      ],
      g9: 'Draw the model as a flow diagram with arrows labelled “attention”, “rehearsal” and “retrieval”. A labelled diagram can earn description marks quickly.',
    },
    'Capacity and duration of STM and LTM': {
      s: 'STM is small and brief; LTM is huge and lasting.',
      p: [
        '<b>STM capacity:</b> about 7 items, plus or minus 2 (Miller, 1956).',
        '<b>STM duration:</b> about 18 to 30 seconds without rehearsal.',
        '<b>LTM capacity:</b> thought to be unlimited.',
        '<b>LTM duration:</b> potentially a lifetime.',
        '<b>Digit span test:</b> lists of numbers get longer until the person makes mistakes; the longest list recalled correctly is their span.',
        '<b>Chunking:</b> grouping items, such as a phone number into three parts, so STM can hold more.',
        'STM capacity: Miller (1956) found about 7 ± 2 items; chunking (grouping items, e.g. 0-7-9-4 into 0794) increases it.',
        'STM duration: Peterson and Peterson (1959) found recall of trigrams fell to about 10% after 18 seconds when rehearsal was prevented.',
        'LTM: potentially unlimited capacity and lifetime duration (Bahrick: people recognised classmates’ faces 50 years later).',
        '<b>Peterson and Peterson (1959):</b> participants counted backwards in threes to stop rehearsal; after 18 seconds only about 10% of trigrams were recalled.',
      ],
      more: [
        ['Exam-style question', [
          'A researcher reads lists of digits of increasing length to participants. Explain how this tests the capacity of short-term memory. [3 marks]',
          '✓ This is a digit span test (1)',
          '✓ The list gets longer until the participant makes mistakes (1)',
          '✓ The longest list they recall correctly is their span, the capacity of their STM: usually about 7 ± 2 (1)',
        ]],
        ['Common mistakes', [
          'Mixing up capacity (how much) with duration (how long).',
        ]],
      ],
      figs: [
        ['', 'p-stm-ltm', 'Capacity, duration and encoding of the stores.'],
      ],
      g9: 'Be ready to design a capacity test as a research methods question: name the IV, DV and one control.',
    },
    'Murdock (1962): the serial position effect': {
      s: 'Where a word appears in a list affects how likely it is to be remembered.',
      p: [
        '<b>Aim:</b> to see whether a word’s position in a list affects recall.',
        '<b>Method:</b> participants heard lists of words and recalled them in any order (free recall).',
        '<b>Results:</b> words at the start and the end were recalled best; words in the middle were recalled least.',
        '<b>Primacy effect:</b> early words are rehearsed and pass into LTM.',
        '<b>Recency effect:</b> the last words are still in STM.',
        '<b>Conclusion:</b> STM and LTM are separate stores, supporting the multi-store model.',
      ],
      more: [
        ['Evaluation', [
          'Lab experiment with controlled variables, so it can be replicated.',
          'Low ecological validity: learning word lists is not how we use memory day to day.',
        ]],
        ['Exam-style question', [
          'Describe Murdock’s study of the serial position effect and explain what it shows about memory. [6 marks]',
          '✓ Participants heard lists of words and recalled them in any order (free recall)',
          '✓ Words at the start (primacy effect) and end (recency effect) were recalled best; the middle was recalled least',
          '✓ Primacy: early words were rehearsed and passed into LTM',
          '✓ Recency: the last words were still in STM',
          '✓ So STM and LTM are separate stores, supporting the multi-store model',
        ]],
        ['Common mistakes', [
          'Swapping primacy (the start, LTM) and recency (the end, STM).',
        ]],
      ],
      figs: [
        ['', 'p-serial', 'The serial position curve.'],
      ],
      g9: 'Picture the U-shaped curve: position on the x-axis, % recalled on the y-axis. Exam questions often show the graph and ask you to explain both ends.',
    },

    /* ---- Memory as an active process ---- */
    'Bartlett’s reconstructive memory': {
      s: 'Memory is not a recording: we rebuild it each time we recall it.',
      p: [
        '<b>Schema:</b> a mental framework of knowledge and expectations based on past experience.',
        'We fill gaps using schemas, so memories shift to fit what we expect.',
        '<b>Effort after meaning:</b> trying to make sense of unfamiliar information by fitting it to what we already know.',
        'This explains why eyewitnesses can sincerely remember things wrongly.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> explains real-world errors such as eyewitness mistakes, and is supported by Loftus and Palmer’s work on leading questions.',
          '<b>Weakness:</b> Bartlett’s War of the Ghosts study was poorly controlled: no standard instructions, and participants may have guessed rather than misremembered.',
          '<b>Weakness:</b> some memories are very accurate, especially for distinctive or emotional events, so not all memory is reconstructed.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Liam’s grandad describes a wedding from 50 years ago, adding details that did not happen. Use Bartlett’s theory of reconstructive memory to explain this. [4 marks]',
          '✓ Memory is not an exact recording; it is rebuilt each time it is recalled (1)',
          '✓ Gaps are filled using schemas: what we expect a wedding to be like (1)',
          '✓ Effort after meaning: making the memory make sense (1)',
          '✓ Applied: grandad may add details that fit his wedding schema, believing they happened (1)',
        ]],
        ['Common mistakes', [
          'Writing about the theory without referring to the scenario: application marks need the names and details from the question.',
        ]],
      ],
      figs: [
        ['', 'p-bartlett', 'How memory is reconstructed.'],
      ],
      g9: 'Link to real life: reconstructive memory is why courts treat eyewitness evidence with caution.',
    },
    'Bartlett (1932): War of the Ghosts': {
      s: 'Bartlett showed that memories change to fit our culture and expectations.',
      p: [
        '<b>Aim:</b> to see how memory of a story from an unfamiliar culture changes over time.',
        '<b>Method:</b> English participants read a Native American folk tale and retold it several times after different delays (repeated reproduction).',
        '<b>Results:</b> stories got shorter and more English; for example, “canoes” became “boats”.',
        '<b>Omission:</b> unfamiliar details were left out.',
        '<b>Transformation:</b> details were changed to more familiar ones.',
        '<b>Conclusion:</b> memory is reconstructive and shaped by schemas.',
      ],
      more: [
        ['Evaluation', [
          'Strength: a story is more like everyday memory than word lists.',
          'Weakness: not well controlled; instructions were vague, so people may have guessed rather than misremembered.',
          'Weakness: findings are qualitative, so harder to compare.',
        ]],
        ['Exam-style question', [
          'Evaluate Bartlett’s War of the Ghosts study. [4 marks]',
          '✓ Strength: a story is more like everyday memory than word lists, so higher ecological validity (1+1)',
          '✓ Weakness: poorly controlled; vague instructions, so participants may have guessed rather than misremembered (1+1)',
          '✓ Weakness: qualitative findings are hard to compare objectively (1)',
        ]],
        ['Common mistakes', [
          'Calling it a lab experiment with high control: Bartlett’s procedure was informal and not standardised.',
        ]],
      ],
      figs: [
        ['', 'p-bartlett', 'Omission and transformation.'],
      ],
      g9: 'Connect Bartlett to false memories and eyewitness testimony: three examples of the same idea make a strong extended answer.',
    },

    /* ---- Factors affecting accuracy ---- */
    'Interference': {
      s: 'Forgetting happens when one memory disrupts another.',
      p: [
        '<b>Proactive interference:</b> old learning disrupts new learning, such as writing last year’s date in January.',
        '<b>Retroactive interference:</b> new learning disrupts old memories, such as forgetting your old phone number after learning a new one.',
        'Interference is stronger when the two memories are similar.',
        'Proactive interference: old information disrupts recall of new information (calling a new teacher by an old teacher’s name).',
        'Retroactive interference: new information disrupts recall of old information (learning a new phone number makes you forget the old one).',
        'Interference is more likely when the two pieces of information are similar.',
      ],
      more: [
        ['Exam-style question', [
          'Mia learned French last year and Spanish this year. When she tries to speak French, Spanish words come out. Identify and explain the type of interference. [3 marks]',
          '✓ Retroactive interference (1)',
          '✓ New learning (Spanish) disrupts the recall of old learning (French) (1)',
          '✓ It is more likely because the two languages are similar (1)',
        ]],
        ['Common mistakes', [
          'Getting the direction wrong: proactive = old disrupts new; retroactive = new disrupts old.',
        ]],
      ],
      figs: [
        ['', 'p-interference', 'Proactive and retroactive interference.'],
      ],
      g9: 'Remember the direction: proactive works forwards (old blocks new); retroactive works backwards (new blocks old).',
    },
    'Context': {
      s: 'Recall is better in the same setting you learned in.',
      p: [
        'The surroundings act as a cue that triggers the memory.',
        'Godden and Baddeley (1975): divers recalled words better when tested where they learned them, either underwater or on land.',
        'Being in a different place can lead to retrieval failure.',
        'Recall is better when the context at recall matches the context at learning: context acts as a retrieval cue.',
        'State-dependent memory: internal states (mood, being drunk) can also act as cues.',
        'Application: revise in conditions similar to the exam; mentally reinstate the context.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how context can affect the accuracy of memory. Refer to research in your answer. [4 marks]',
          '✓ Context at learning acts as a retrieval cue (1)',
          '✓ Recall is better when the context at recall matches the context at learning (1)',
          '✓ Godden and Baddeley (1975): divers recalled more words when tested where they learned them, underwater or on land (1)',
          '✓ A different context can lead to retrieval failure (1)',
        ]],
        ['Common mistakes', [
          'Thinking context only means the room: internal states such as mood also act as cues.',
        ]],
      ],
      figs: [
        ['', 'p-context', 'Godden and Baddeley’s results.'],
      ],
      g9: 'Apply it to revision: practise in exam-like conditions, or picture the room where you learned something to help recall.',
    },
    'False memories': {
      s: 'A false memory is a memory of something that did not happen, or did not happen that way.',
      p: [
        'Leading questions and suggestion can create or change memories.',
        'Loftus and Pickrell (1995): about a quarter of participants came to “remember” being lost in a shopping centre as a child, an event that never happened.',
        'False memories can feel just as real as true ones.',
        'A false memory is a memory of an event that didn’t happen, or a distorted memory of an event that did.',
        'Loftus and Palmer (1974): the verb in a question (“smashed” v “hit”) affected speed estimates and created false memories of broken glass.',
        'Implications for eyewitness testimony: leading questions can change memories, so police use the cognitive interview.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why false memories are a problem for eyewitness testimony. [4 marks]',
          '✓ False memories can feel as real as true ones, so witnesses may be confident but wrong (1+1)',
          '✓ Leading questions can change memories: Loftus and Palmer found “smashed” led to higher speed estimates and false reports of broken glass (1+1)',
          '✓ This could lead to wrongful convictions, so police use the cognitive interview (1)',
        ]],
        ['Common mistakes', [
          'Saying a person with a false memory is lying: they genuinely believe it.',
        ]],
      ],
      g9: 'False memories are strong evidence that memory is reconstructive, so link them back to Bartlett.',
    },
  });

  /* ============ Paper 1B: Perception ============ */
  add('pper', {

    /* ---- Sensation and perception ---- */
    'Sensation versus perception': {
      s: 'Sensing and perceiving are different steps.',
      p: [
        '<b>Sensation:</b> detecting information through the senses, such as light reaching the eye.',
        '<b>Perception:</b> the brain making sense of that sensory information.',
        'Two people can receive the same sensation but perceive it differently.',
        'Sensation: detecting information from the environment with our sense organs (light hitting the retina).',
        'Perception: the brain organising and interpreting that sensory information to make sense of it (recognising a face).',
        'The same sensation can be perceived differently by different people.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the difference between sensation and perception. [2 marks]',
          '✓ Sensation is detecting information from the environment with the sense organs, e.g. light reaching the eye (1)',
          '✓ Perception is the brain organising and interpreting that information to make sense of it (1)',
        ]],
        ['Common mistakes', [
          'Using the two words as if they mean the same thing.',
        ]],
      ],
      figs: [
        ['', 'p-sens-perc', 'From stimulus to perception.'],
      ],
      g9: 'Illusions prove the difference: the sensation is the same, but the brain’s interpretation is wrong.',
    },
    'Monocular depth cues': {
      s: 'Depth cues that need only one eye.',
      p: [
        '<b>Height in plane:</b> objects higher up in an image seem further away.',
        '<b>Relative size:</b> smaller objects seem further away.',
        '<b>Occlusion:</b> objects that block others seem closer.',
        '<b>Linear perspective:</b> parallel lines seem to meet in the distance, like a railway track.',
        'Cues that need only one eye: height in plane (further objects appear higher up), relative size (smaller objects seem further away), occlusion (nearer objects block further ones), linear perspective (parallel lines seem to converge in the distance).',
      ],
      more: [
        ['Exam-style question', [
          'A drawing shows a road getting narrower towards the top of the page, with smaller cars higher up. Identify two monocular depth cues in the drawing and explain how each creates depth. [4 marks]',
          '✓ Linear perspective (1): the parallel edges of the road appear to meet in the distance (1)',
          '✓ Relative size (1): smaller cars are perceived as further away (1)',
          '✓ Or height in plane (1): objects higher in the picture seem further away (1)',
        ]],
        ['Common mistakes', [
          'Naming retinal disparity as a monocular cue: it needs both eyes.',
        ]],
      ],
      figs: [
        ['', 'p-mono-cues', 'Four monocular depth cues.'],
      ],
      g9: 'Practise spotting these in pictures: questions often give an image and ask you to name the cue it uses.',
    },
    'Binocular depth cues': {
      s: 'Depth cues that need both eyes.',
      p: [
        '<b>Retinal disparity:</b> each eye sees a slightly different image; the bigger the difference, the closer the object.',
        '<b>Convergence:</b> the eyes turn inwards to focus on close objects; the brain uses this to judge distance.',
        'Binocular cues work best for nearby objects.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how retinal disparity helps us judge distance. [2 marks]',
          '✓ Each eye receives a slightly different image because they are a few centimetres apart (1)',
          '✓ The brain compares them: the bigger the difference, the closer the object (1)',
        ]],
        ['Common mistakes', [
          'Confusing convergence (the eyes turning inwards) with disparity (the difference between the two images).',
        ]],
      ],
      figs: [
        ['', 'p-bino-cues', 'Convergence and retinal disparity.'],
      ],
      g9: 'Binocular cues only work at close range, because at a distance the two retinal images are almost identical and the eyes hardly converge. That is why monocular cues matter for judging far distances — a neat link between the two sets of cues.',
    },
    'Visual illusions': {
      s: 'Illusions happen when the brain misinterprets what the eyes see.',
      p: [
        '<b>Ambiguity:</b> an image can be seen in two ways, such as Rubin’s vase (a vase or two faces).',
        '<b>Misinterpreted depth cues:</b> the brain wrongly applies depth cues, as in the Müller-Lyer and Ponzo illusions.',
        '<b>Size constancy:</b> we assume objects stay the same size, which the Ames room exploits.',
        '<b>Fiction:</b> seeing something that is not there, such as the Kanizsa triangle.',
        'In the Ebbinghaus illusion, a circle looks bigger surrounded by small circles than by large ones.',
        'Explanations named in the specification: ambiguity (two possible interpretations: Necker cube, Rubin’s vase), misinterpreted depth cues (Müller-Lyer, Ponzo), fiction (perceiving something that isn’t there: Kanizsa triangle), size constancy (perceiving objects as a constant size: the Ames room, where people seem to change size as they walk across a distorted room).',
      ],
      more: [
        ['Exam-style question', [
          'Using the Müller-Lyer illusion as an example, explain how misinterpreted depth cues cause illusions. [3 marks]',
          '✓ The fins pointing out look like the inside corner of a room (further away); the fins pointing in look like an outside corner (nearer) (1)',
          '✓ The brain applies size constancy: something that seems further away must be bigger (1)',
          '✓ So the line with outward fins is perceived as longer, although both are the same length (1)',
        ]],
        ['Common mistakes', [
          'Writing “the eyes are fooled”: the eyes sense correctly; it is the brain’s interpretation that goes wrong.',
        ]],
      ],
      figs: [
        ['', 'p-illusions', 'Müller-Lyer, Ponzo and Kanizsa.'],
        ['', 'p-illusion-table', 'Explanations for illusions.'],
      ],
      g9: 'Gregory used illusions as evidence for his theory: the brain applies past experience and gets it wrong. Gibson’s theory struggles to explain them.',
    },

    /* ---- Theories of perception ---- */
    'Gibson’s direct theory': {
      s: 'Perception is “bottom-up”: the information in the light is enough.',
      p: [
        'We perceive the world directly from sensory information, without needing past experience.',
        '<b>Motion parallax:</b> when we move, near objects pass quickly and distant ones slowly, which signals depth.',
        'Perception evolved to help us survive, so it must be fast and accurate.',
      ],
      more: [
        ['Evaluation', [
          'Strength: explains how we perceive accurately in everyday life, such as pilots judging a landing.',
          'Strength: visual cliff studies suggest babies and young animals perceive depth with little experience.',
          'Weakness: cannot explain visual illusions.',
        ]],
        ['Exam-style question', [
          'Describe and evaluate Gibson’s direct theory of perception. [6 marks]',
          '✓ Description: bottom-up; perception comes directly from the information in the light; no need for past experience',
          '✓ Motion parallax: near objects pass quickly, distant ones slowly, giving depth; perception is innate and evolved for survival',
          '✓ Evaluation: explains fast, accurate everyday perception (e.g. pilots landing); visual cliff studies support innate depth perception',
          '✓ Evaluation: cannot explain illusions or why culture and expectation affect perception',
          '✓ Level 3 (5–6): accurate description with developed evaluation',
        ]],
        ['Common mistakes', [
          'Mixing up the direction: Gibson is bottom-up; Gregory is top-down.',
        ]],
      ],
      figs: [
        ['', 'p-gibson-gregory', 'Gibson and Gregory compared.'],
      ],
      g9: 'Gibson is bottom-up (perception comes straight from the sensory information), Gregory is top-down (past experience shapes perception). The strongest answers argue that each explains different situations: Gibson real-world motion, Gregory illusions and ambiguous figures.',
    },
    'Gregory’s constructivist theory': {
      s: 'Perception is “top-down”: the brain constructs it using past experience.',
      p: [
        'Sensory information is often incomplete, so the brain makes inferences to fill the gaps.',
        'Perception is like testing a hypothesis about what we are seeing.',
        'When the inference is wrong, we experience an illusion.',
      ],
      more: [
        ['Evaluation', [
          'Strength: explains illusions and cultural differences in perception.',
          'Weakness: hard to explain how newborns perceive anything without experience.',
          'Weakness: illusions are artificial; real-world perception is usually accurate.',
        ]],
        ['Exam-style question', [
          'Explain how Gregory’s constructivist theory accounts for visual illusions. [3 marks]',
          '✓ Perception is top-down: the brain uses past experience to make inferences (1)',
          '✓ It treats perception like testing a hypothesis about what we see (1)',
          '✓ In an illusion the inference is wrong, e.g. applying depth cues to a flat drawing (1)',
        ]],
        ['Common mistakes', [
          'Saying Gregory thinks perception is always wrong: inferences are usually correct; illusions are the exception.',
        ]],
      ],
      figs: [
        ['', 'p-gibson-gregory', 'Gibson and Gregory compared.'],
      ],
      g9: 'Many psychologists combine the theories: Gibson explains perception in clear conditions, Gregory when information is unclear or ambiguous.',
    },

    /* ---- Factors affecting perception ---- */
    'Perceptual set: culture': {
      s: 'Perceptual set is a readiness to notice and interpret things in a particular way. Culture shapes it.',
      p: [
        'People from different cultures can perceive the same image differently.',
        'Hudson (1960): some South African participants with little experience of pictures misread depth cues in a hunting scene, thinking the hunter was aiming at the elephant rather than the antelope.',
        'People raised with fewer straight lines and corners may be less affected by the Müller-Lyer illusion (the “carpentered world” idea).',
        'Perceptual set is a readiness to perceive things in a particular way.',
        'Hudson (1960): people from some African cultures with little experience of pictures interpreted depth cues in drawings differently, for example thinking the hunter was aiming at an elephant that was further away.',
        'Segall et al. (1963): people from “carpentered” Western environments were more fooled by the Müller-Lyer illusion.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how culture can affect perception. Use research evidence in your answer. [4 marks]',
          '✓ Perceptual set: a readiness to perceive things in a certain way, shaped by experience (1)',
          '✓ Hudson (1960): some participants with little experience of pictures did not use depth cues, so thought the hunter was aiming at the elephant (1+1)',
          '✓ People from less “carpentered” environments are less fooled by the Müller-Lyer illusion (1)',
        ]],
        ['Common mistakes', [
          'Describing Hudson’s participants as less intelligent: the difference was experience with pictures, not ability.',
        ]],
      ],
      figs: [
        ['', 'p-hudson', 'Hudson’s hunting picture.'],
      ],
      g9: 'Culture shows nurture shaping perception, supporting Gregory’s constructivist theory. Evaluate Hudson’s method: the pictures and interviews may have been unfamiliar, so the participants’ answers may reflect the test rather than their perception.',
    },
    'Perceptual set: motivation and emotion': {
      s: 'What we want and how we feel affect what we notice.',
      p: [
        '<b>Motivation:</b> we notice things that meet our needs, such as food when hungry.',
        '<b>Emotion:</b> we can be slower to perceive things that upset us (perceptual defence), yet quicker to spot threats.',
        'Motivation: needs such as hunger make relevant things more noticeable (Gilchrist and Nesberg).',
        'Emotion: emotionally threatening words may take longer to recognise (perceptual defence: McGinnies, 1949).',
      ],
      more: [
        ['Exam-style question', [
          'Explain how emotion can affect perception. [2 marks]',
          '✓ We may be slower to perceive things that upset us: perceptual defence (1)',
          '✓ e.g. emotionally threatening words take longer to recognise (McGinnies, 1949); but we may spot threats more quickly (1)',
        ]],
        ['Common mistakes', [
          'Mixing up motivation (needs such as hunger) and emotion (feelings such as fear).',
        ]],
      ],
      figs: [
        ['', 'p-set', 'Factors affecting perceptual set.'],
      ],
      g9: 'Motivation (e.g. hunger) makes us notice things linked to our needs. Evaluate with ethics and sample (Gilchrist and Nesberg used a small sample of students) and with ecological validity.',
    },
    'Perceptual set: expectation': {
      s: 'We perceive what we expect to see.',
      p: [
        'Context creates expectations: the same shape can be read as a letter or a number.',
        'Example: missing a typo because you expect the correct word.',
        'Expectation from context: we see what we expect, e.g. the ambiguous B/13 (Bruner and Minturn) or not noticing a repeated word in “Paris in the the spring”.',
      ],
      more: [
        ['Exam-style question', [
          'Read this: “Paris in the the spring.” Many people do not notice the repeated word. Explain why, using the idea of perceptual set. [2 marks]',
          '✓ We expect a familiar phrase, so we perceive what we expect (1)',
          '✓ Expectation creates a perceptual set, so the brain skips the unexpected second “the” (1)',
        ]],
        ['Common mistakes', [
          'Forgetting to name perceptual set when the question asks you to use it.',
        ]],
      ],
      figs: [
        ['', 'p-set', 'Factors affecting perceptual set.'],
      ],
      g9: 'Context creates expectation: the same ambiguous figure is seen as a B among letters and 13 among numbers. This supports Gregory’s top-down theory.',
    },
    'Gilchrist and Nesberg (1952)': {
      s: 'Hunger changes how we see food.',
      p: [
        '<b>Aim:</b> to see whether motivation (hunger) affects perception.',
        '<b>Method:</b> participants went without food for several hours, then rated the brightness of colour in pictures of food, compared with a group who had eaten.',
        '<b>Results:</b> the hungry group rated the food as brighter, and this grew the longer they went without food.',
        '<b>Conclusion:</b> motivation affects perception.',
      ],
      more: [
        ['Evaluation', [
          'Controlled lab procedure, so it can be replicated.',
          'Artificial task, so low ecological validity.',
          'Ethical issue: going without food could cause discomfort.',
        ]],
        ['Exam-style question', [
          'Describe the method and results of Gilchrist and Nesberg’s study of motivation and perception. [4 marks]',
          '✓ Participants went without food for several hours (1)',
          '✓ They rated the brightness of pictures of food, compared with a group who had eaten (1)',
          '✓ The hungry group rated the food as brighter (1)',
          '✓ The effect grew the longer they had gone without food (1)',
        ]],
        ['Common mistakes', [
          'Saying hungry people “saw more food”: they rated pictures of food as brighter.',
        ]],
      ],
      figs: [
        ['', 'p-set', 'Motivation as a factor in perceptual set.'],
      ],
      g9: 'Hungry participants rated food pictures as brighter, supporting the effect of motivation on perception. Evaluate: a lab study with high control but low ecological validity, and the ethics of depriving people of food.',
    },
    'Bruner and Minturn (1955)': {
      s: 'Expectation decides how we see an ambiguous figure.',
      p: [
        '<b>Aim:</b> to see whether expectation affects perception.',
        '<b>Method:</b> participants saw an ambiguous figure that could be a B or a 13, shown after a sequence of either letters or numbers.',
        '<b>Results:</b> after letters, most saw a B; after numbers, most saw 13.',
        '<b>Conclusion:</b> expectation creates a perceptual set.',
      ],
      more: [
        ['Evaluation', [
          'Standardised procedure, so it can be replicated.',
          'Artificial stimulus, so it may not reflect everyday perception.',
        ]],
        ['Exam-style question', [
          'Explain how Bruner and Minturn’s study shows that expectation affects perception. [3 marks]',
          '✓ Participants saw an ambiguous figure that could be read as B or 13 (1)',
          '✓ After a sequence of letters most saw a B; after numbers most saw 13 (1)',
          '✓ The context created an expectation, a perceptual set, which decided what they perceived (1)',
        ]],
        ['Common mistakes', [
          'Writing that the figure was changed between conditions: it was exactly the same; only the context changed.',
        ]],
      ],
      figs: [
        ['', 'p-b13', 'The ambiguous B or 13.'],
      ],
      g9: 'The ambiguous “B/13” figure was perceived according to context. Evaluate: high control, but artificial task, so it may not represent everyday perception.',
    },
  });

  /* ============ Paper 1C: Development ============ */
  add('pdev', {

    /* ---- Early brain development ---- */
    'How the brain develops': {
      s: 'The brain develops from the bottom up, starting in the womb.',
      p: [
        '<b>Brain stem:</b> develops first, in the womb; controls automatic functions such as breathing and heart rate.',
        '<b>Thalamus:</b> relays information from the senses to the cortex.',
        '<b>Cerebellum:</b> controls balance and coordination; develops quickly in the first years as babies learn to move.',
        '<b>Cortex:</b> responsible for thinking, language and planning; keeps developing through childhood and the teens.',
        'Connections between neurons form rapidly in early childhood; unused ones are pruned.',
        'A simple neural tube forms about three weeks after conception, developing into the brain and spinal cord.',
        'Thalamus: relays sensory information to the cortex (sensory processing).',
        'Cerebellum: controls movement and balance; develops through infancy.',
        'Cortex: develops last and continues developing into adolescence; responsible for higher cognition such as thinking and planning.',
      ],
      more: [
        ['Exam-style question', [
          'Outline how the brain develops from before birth into adolescence. [4 marks]',
          '✓ A neural tube forms about three weeks after conception (1)',
          '✓ The brain stem develops first, in the womb, controlling heart rate and breathing (1)',
          '✓ The cerebellum develops in infancy, controlling balance and movement (1)',
          '✓ The cortex develops last, into adolescence, for thinking and planning (1)',
        ]],
        ['Common mistakes', [
          'Saying the cortex develops first: the brain develops from the bottom (brain stem) up.',
        ]],
      ],
      figs: [
        ['', 'p-brain-dev', 'The order of brain development.'],
      ],
      g9: 'Link this to Piaget: the slow development of the cortex helps explain why abstract thinking appears last, in the formal operational stage.',
    },
    'Nature and nurture': {
      s: 'Is development driven by genes or by experience?',
      p: [
        '<b>Nature:</b> development is driven by genes and biology.',
        '<b>Nurture:</b> development is shaped by environment and experience.',
        'Most psychologists believe the two interact.',
        'Nature: development is determined by genes and biology (maturation). Nurture: development is shaped by experience and environment.',
        'Most psychologists believe both interact: genes provide potential; the environment affects how it develops (e.g. diet, stimulation, education).',
      ],
      more: [
        ['Exam-style question', [
          'Explain the difference between nature and nurture in development. Give an example of each. [4 marks]',
          '✓ Nature: development is driven by genes and biology (1), e.g. the brain stem developing in the womb (1)',
          '✓ Nurture: development is shaped by experience (1), e.g. learning from a stimulating environment or education (1)',
        ]],
        ['Common mistakes', [
          'Arguing it is all one or the other: most psychologists say they interact.',
        ]],
      ],
      g9: 'Piaget is a good example of interaction: stages unfold with biological maturation (nature), but children move through them by exploring the world (nurture).',
    },

    /* ---- Piaget’s stage theory ---- */
    'Schemas, assimilation and accommodation': {
      s: 'Piaget’s explanation of how children learn.',
      p: [
        '<b>Schema:</b> a mental structure holding knowledge about something.',
        '<b>Assimilation:</b> fitting new information into an existing schema, such as calling a cow a “dog”.',
        '<b>Accommodation:</b> changing a schema, or making a new one, when information does not fit.',
        '<b>Equilibrium:</b> balance when information fits our schemas; imbalance drives learning.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> explains why children make sensible “errors” (calling every animal a dog) — they are assimilating into the schema they have.',
          '<b>Weakness:</b> schemas cannot be observed or measured directly, so the theory is hard to test scientifically.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'A toddler calls a zebra “horse”, then learns it is a zebra. Use Piaget’s theory to explain this. [4 marks]',
          '✓ The child has a horse schema: four legs, hooves, mane (1)',
          '✓ Assimilation: the new animal is fitted into the existing schema (1)',
          '✓ Being told it is a zebra creates disequilibrium (1)',
          '✓ Accommodation: a new zebra schema is formed, restoring equilibrium (1)',
        ]],
        ['Common mistakes', [
          'Swapping assimilation (fitting into an existing schema) and accommodation (changing or making a schema).',
        ]],
      ],
      figs: [
        ['', 'p-assim', 'How schemas change.'],
      ],
      g9: 'Learning is a balance: equilibrium is reached when a new experience fits a schema, and disequilibrium drives accommodation. Use the word “equilibration” for top marks.',
    },
    'The four stages': {
      s: 'Piaget said all children pass through four stages in the same order.',
      p: [
        '<b>Sensorimotor (0–2 years):</b> learning through senses and movement; develops object permanence.',
        '<b>Pre-operational (2–7 years):</b> uses language and symbols, but is egocentric and cannot conserve.',
        '<b>Concrete operational (7–11 years):</b> can conserve and think logically about real objects.',
        '<b>Formal operational (11+ years):</b> can think abstractly and test hypotheses.',
        '<b>Object permanence:</b> knowing an object still exists when out of sight.',
        'The order is fixed; the ages are approximate.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> has had a huge influence on education (readiness, discovery learning).',
          '<b>Weakness:</b> McGarrigle and Donaldson and Hughes showed children can conserve and decentre earlier than Piaget claimed when tasks make sense to them.',
          '<b>Weakness:</b> development may be more continuous and gradual than fixed stages suggest; not everyone reaches formal operations.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Describe Piaget’s stage theory of cognitive development. [6 marks]',
          '✓ Four stages in a fixed order; the ages are approximate',
          '✓ Sensorimotor (0–2): learning through the senses; object permanence',
          '✓ Pre-operational (2–7): language and symbols; egocentric; cannot conserve',
          '✓ Concrete operational (7–11): can conserve and think logically about real objects',
          '✓ Formal operational (11+): abstract and hypothetical thinking',
          '✓ Level 3 (5–6): all stages accurate, with key terms',
        ]],
        ['Common mistakes', [
          'Getting the stages in the wrong order, or saying every child moves on at exactly the same age.',
        ]],
      ],
      figs: [
        ['', 'p-piaget-stages', 'Piaget’s four stages.'],
      ],
      g9: 'Comes up in both papers: Paper 2 asks how language changes through the stages. Learn one language example per stage.',
    },
    'Conservation and egocentrism': {
      s: 'Two abilities Piaget said pre-operational children lack.',
      p: [
        '<b>Conservation:</b> understanding that quantity stays the same when appearance changes.',
        'Piaget’s counters task: when one of two equal rows was spread out, young children said it had more.',
        '<b>Egocentrism:</b> only being able to see the world from your own point of view.',
        'Three mountains task: children aged about 4 picked their own view, not the doll’s.',
      ],
      more: [
        ['Evaluation', [
          '<b>Weakness:</b> the original tasks used unfamiliar situations and asked the same question twice, which may have made children think a different answer was wanted.',
          '<b>Strength:</b> the findings have been replicated many times with similar tasks, so the basic pattern is reliable.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Describe how Piaget tested conservation of number. [3 marks]',
          '✓ A child was shown two equal rows of counters and agreed they had the same number (1)',
          '✓ One row was then spread out while the child watched (1)',
          '✓ Pre-operational children usually said the longer row had more: they could not conserve (1)',
        ]],
        ['Common mistakes', [
          'Defining conservation as “saving things”: it means knowing that quantity stays the same when appearance changes.',
        ]],
      ],
      figs: [
        ['', 'p-counters', 'The counters task.'],
      ],
      g9: 'Critics argue Piaget’s tasks confused children, so they failed because of the task, not their thinking. This is exactly what McGarrigle and Donaldson, and Hughes, tested.',
    },
    'McGarrigle and Donaldson (1974)': {
      s: 'Children can conserve earlier than Piaget thought, if the task makes sense.',
      p: [
        '<b>Aim:</b> to see whether children conserve earlier when the change seems accidental.',
        '<b>Method:</b> 80 children aged 4 to 6 saw two equal rows of counters. Either the experimenter rearranged a row, or “Naughty Teddy” messed it up by accident.',
        '<b>Results:</b> about 62% conserved in the Naughty Teddy condition, compared with about 16% when the adult changed it.',
        '<b>Conclusion:</b> Piaget underestimated children because his method was misleading.',
      ],
      more: [
        ['Evaluation', [
          'Strength: controlled conditions, so the two versions can be compared fairly.',
          'Weakness: children may have been distracted by Teddy and not noticed the change.',
        ]],
        ['Exam-style question', [
          'Explain why McGarrigle and Donaldson’s findings challenge Piaget. [3 marks]',
          '✓ About 62% of 4–6-year-olds conserved when “Naughty Teddy” changed the row by accident, compared with about 16% when an adult did it (1+1)',
          '✓ So children can conserve earlier than Piaget claimed; his method made them think a different answer was wanted (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the two percentages: more children conserved in the Naughty Teddy condition.',
        ]],
      ],
      figs: [
        ['', 'p-dev-studies', 'Studies that challenged Piaget.'],
      ],
      g9: '“Naughty Teddy” showed that 62% of children could conserve when the change seemed accidental, against 16% when the adult changed it deliberately. It challenges Piaget by suggesting children understand conservation earlier than he said.',
    },
    'Hughes (1975)': {
      s: 'Young children are less egocentric than Piaget claimed.',
      p: [
        '<b>Aim:</b> to see whether young children can take another person’s viewpoint.',
        '<b>Method:</b> children aged about 3½ to 5 hid a boy doll so that one or two policeman dolls could not see him.',
        '<b>Results:</b> about 90% hid the boy correctly.',
        '<b>Conclusion:</b> children are not egocentric at this age when the task makes human sense.',
      ],
      more: [
        ['Evaluation', [
          'Strength: a meaningful task, unlike the three mountains.',
          'Weakness: practice trials corrected mistakes, which may have taught children what to do.',
        ]],
        ['Exam-style question', [
          'Evaluate Hughes’ policeman doll study. [4 marks]',
          '✓ Strength: a meaningful task that made “human sense” to children, unlike the three mountains (1+1)',
          '✓ Weakness: practice trials corrected mistakes, so children may have learned what to do (1+1)',
        ]],
        ['Common mistakes', [
          'Thinking Hughes supports Piaget on egocentrism: about 90% hid the boy correctly, so it challenges him.',
        ]],
      ],
      figs: [
        ['', 'p-dev-studies', 'Studies that challenged Piaget.'],
      ],
      g9: 'The policeman doll task showed that children could take another person’s perspective by around age 4 when the task made sense to them. It challenges Piaget’s three mountains task by suggesting egocentrism disappears earlier.',
    },
    'Applying Piaget to education': {
      s: 'Piaget’s ideas shaped how primary schools teach.',
      p: [
        '<b>Readiness:</b> only teach a concept when a child has reached the right stage.',
        '<b>Discovery learning:</b> children learn best by actively exploring, not by being told.',
        'The teacher sets up tasks and guides, rather than lecturing.',
        'Hands-on materials, such as counting blocks, suit concrete operational thinking.',
        'Readiness: don’t teach concepts before a child is at the right stage.',
        'Discovery learning: children learn by exploring and doing (sand, water and building blocks in early years).',
        'Concrete materials in primary school (counters, number lines); abstract reasoning in secondary school.',
        'Teacher as facilitator; mixed-ability groups can create disequilibrium that leads to accommodation.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how a primary school teacher could use Piaget’s ideas. [4 marks]',
          '✓ Readiness: only teach a concept when children have reached the right stage (1)',
          '✓ Discovery learning: let children explore and find things out actively (1)',
          '✓ Use concrete materials such as counters for concrete operational children (1)',
          '✓ Teacher as a guide who sets up tasks, rather than lecturing (1)',
        ]],
        ['Common mistakes', [
          'Describing the stages instead of saying how they would change teaching.',
        ]],
      ],
      g9: 'Readiness may hold children back: other researchers argue that guidance from an adult can move a child beyond their current level.',
    },

    /* ---- The effects of learning ---- */
    'Dweck’s mindset theory': {
      s: 'Beliefs about ability affect how hard we try.',
      p: [
        '<b>Fixed mindset:</b> believing ability is set and cannot change.',
        '<b>Growth mindset:</b> believing ability grows with effort and practice.',
        'People with a growth mindset see failure as a chance to learn and keep going for longer.',
        'Praising effort and strategy encourages a growth mindset; praising intelligence can encourage a fixed one.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> practical applications — praising effort and strategies can be used by teachers and parents.',
          '<b>Weakness:</b> large replications (e.g. a 2018 meta-analysis by Sisk and colleagues) found only small average effects of mindset interventions.',
          '<b>Weakness:</b> ignores other factors such as ability, teaching quality and home background.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Describe and evaluate Dweck’s mindset theory of learning. [9 marks]',
          '✓ Description: fixed mindset (ability set) v growth mindset (ability grows with effort)',
          '✓ Growth mindset leads to effort, persistence and learning from failure; praising effort and strategy encourages it; praising intelligence encourages a fixed mindset',
          '✓ Evaluation: practical uses for teachers and parents',
          '✓ Evaluation: large studies (e.g. Sisk et al, 2018) found only small average effects; ignores ability, teaching and home background',
          '✓ Level 3 (7–9): detailed, accurate description and well-developed, balanced evaluation',
        ]],
        ['Common mistakes', [
          'Saying a growth mindset means believing anyone can be good at anything instantly: it is about improving through effort over time.',
        ]],
      ],
      figs: [
        ['', 'p-mindset', 'Fixed and growth mindsets.'],
      ],
      g9: 'Evaluate: large studies show mindset interventions often have small effects, so mindset helps but is not a cure-all.',
    },
    'Willingham’s learning theory': {
      s: 'A cognitive psychologist’s evidence-based view of how we learn.',
      p: [
        'There is little evidence for learning styles (visual, auditory, kinaesthetic).',
        'Teach in the way that best suits the content, not the learner’s supposed style.',
        'Practice and repetition make knowledge automatic.',
        'Factual knowledge is needed before higher-level thinking.',
        'Both physical and mental activity help, but thinking about meaning is what makes learning stick.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> based on evidence from cognitive psychology, and it rejects learning styles, which research has not supported.',
          '<b>Weakness:</b> it is more a set of principles than a testable theory, and it may underplay motivation and emotion.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Explain why Willingham argues that teachers should not plan lessons around learning styles. [3 marks]',
          '✓ There is little evidence that teaching to a preferred style improves learning (1)',
          '✓ The best way to teach depends on the content, e.g. maps need to be seen (1)',
          '✓ What matters is that students think about meaning, which helps memory (1)',
        ]],
        ['Common mistakes', [
          'Saying Willingham supports learning styles: he argues against them.',
        ]],
      ],
      figs: [
        ['', 'p-willingham', 'Willingham’s main ideas.'],
      ],
      g9: 'Link to your own revision: active recall and spaced practice fit Willingham’s ideas, which is why they beat rereading.',
    },
    'Praise and self-efficacy': {
      s: 'Belief in yourself affects how well you learn.',
      p: [
        '<b>Self-efficacy:</b> belief in your ability to succeed at a task (Bandura).',
        'High self-efficacy increases effort and persistence.',
        'It grows from past success, seeing others succeed, encouragement and managing anxiety.',
        'Specific praise for effort builds self-efficacy more than vague praise.',
        'Praise for effort and strategies supports a growth mindset; praise for intelligence can make students avoid challenges.',
        'Self-efficacy (Bandura): belief in your ability to succeed at a task; raised by past success, seeing others succeed (modelling), encouragement and managing anxiety.',
      ],
      more: [
        ['Exam-style question', [
          'A teacher wants to improve a student’s self-efficacy in maths. Suggest two ways, and explain why each would work. [4 marks]',
          '✓ Give specific praise for effort and strategy (1), which builds belief that they can succeed (1)',
          '✓ Set achievable tasks so they experience success (1), as past success raises self-efficacy (1)',
          '✓ Or show a similar student succeeding (modelling) (1+1)',
        ]],
        ['Common mistakes', [
          'Confusing self-efficacy (belief you can do a task) with self-esteem (how you feel about yourself overall).',
        ]],
      ],
      g9: 'Link Dweck’s mindset theory and Willingham’s learning theory: praise effort and strategy rather than intelligence to encourage persistence.',
    },
  });

  /* ============ Research methods (both papers) ============ */
  add('prm', {

    /* ---- Planning research ---- */
    'Hypotheses': {
      s: 'A hypothesis is a testable prediction.',
      p: [
        '<b>Alternative hypothesis:</b> predicts a difference or relationship.',
        '<b>Null hypothesis:</b> predicts no difference or relationship.',
        'A good hypothesis states both variables in measurable terms.',
        'Directional (one-tailed) hypothesis: predicts the direction of the difference (“…will recall more…”). Non-directional (two-tailed): predicts a difference but not its direction.',
        'The null hypothesis states there will be no difference; if results show a clear difference, the null is rejected.',
      ],
      more: [
        ['Exam-style question', [
          'A psychologist wants to find out whether listening to music affects how many words people remember. Write a directional hypothesis for this study. [2 marks]',
          '✓ Names both variables, operationalised: number of words recalled; music v silence (1)',
          '✓ States the direction: e.g. “Participants who learn a list of 20 words in silence will recall more words than those who learn with music” (1)',
        ]],
        ['Common mistakes', [
          'Writing a vague hypothesis without operationalising the variables (e.g. “music affects memory”).',
          'Writing a prediction about “people” in general instead of what will happen in this study.',
        ]],
      ],
      figs: [
        ['', 'p-hypotheses', 'Directional, non-directional and null hypotheses.'],
      ],
      g9: 'Write it as a precise statement: “Participants who revise in silence will recall more words than those who revise with music.”',
    },
    'Variables': {
      s: 'What is changed, what is measured and what is controlled.',
      p: [
        '<b>Independent variable (IV):</b> what the researcher changes.',
        '<b>Dependent variable (DV):</b> what is measured.',
        '<b>Extraneous variable:</b> any other variable that could affect the DV if not controlled.',
        '<b>Operationalisation:</b> defining variables so they can be measured, such as “number of words recalled”.',
        '<b>Standardised procedure:</b> keeping everything the same for every participant.',
        'Extraneous variables include participant variables (age, intelligence, mood) and situational variables (noise, time of day, instructions).',
        'Confounding variable: an extraneous variable that has actually affected the DV, so the IV may not have caused the result.',
        'Controls: standardised procedures and instructions; random allocation to conditions.',
      ],
      more: [
        ['Exam-style question', [
          'In the music study, identify the independent variable and the dependent variable, and one extraneous variable the researcher should control. [3 marks]',
          '✓ IV: whether participants listen to music or work in silence (1)',
          '✓ DV: the number of words recalled (1)',
          '✓ Extraneous: e.g. time of day, noise, word difficulty, age (1)',
        ]],
        ['Common mistakes', [
          'Swapping the IV (what you change) and the DV (what you measure).',
        ]],
      ],
      figs: [
        ['', 'p-variables', 'How the variables fit together.'],
      ],
      g9: 'When asked for the IV, give its conditions, not just its name: “whether participants revised in silence or with music”.',
    },
    'Sampling methods': {
      s: 'The target population is the group being studied; the sample is who takes part.',
      p: [
        '<b>Random sampling:</b> everyone in the population has an equal chance of being picked, such as names from a hat.',
        '<b>Opportunity sampling:</b> using whoever is available at the time.',
        '<b>Systematic sampling:</b> choosing every nth person from a list.',
        '<b>Stratified sampling:</b> the sample has the same proportions of subgroups as the population.',
        'Evaluate each by asking: is it representative, and is it practical?',
      ],
      more: [
        ['Strengths and weaknesses', [
          'Random: unbiased, but hard to get a full list of the target population, and those chosen may refuse.',
          'Opportunity: quick and easy, but likely to be biased and unrepresentative.',
          'Systematic: unbiased once the list is chosen, but needs a full list and can still be unrepresentative.',
          'Stratified: most representative, but time-consuming and needs detailed knowledge of the population.',
          'Volunteer (self-selected): participants respond to an advert; easy, but volunteers may be more motivated (e.g. Milgram).',
        ]],
        ['Exam-style question', [
          'A researcher uses the first 20 students she meets in the canteen. Identify the sampling method and give one weakness of it. [2 marks]',
          '✓ Opportunity sampling (1)',
          '✓ Weakness: likely to be biased, e.g. only students who eat in the canteen at that time, so it may not represent the whole school (1)',
        ]],
        ['Common mistakes', [
          'Calling it random sampling because the researcher did not choose people deliberately: random means everyone has an equal chance.',
        ]],
      ],
      figs: [
        ['', 'p-sampling', 'Sampling methods compared.'],
      ],
      g9: 'Every method trades off representativeness against practicality: random is fair but hard to achieve, opportunity is quick but biased. Always link the method to whether the results can be generalised.',
    },
    'Experimental designs': {
      s: 'How participants are split between conditions.',
      p: [
        '<b>Independent groups:</b> different participants in each condition; no order effects, but participant differences.',
        '<b>Repeated measures:</b> the same participants do every condition; no participant differences, but order effects.',
        '<b>Matched pairs:</b> different participants matched on key features; fewer participant differences, but time-consuming.',
        '<b>Counterbalancing:</b> half do A then B, half B then A, to balance order effects.',
        '<b>Random allocation:</b> putting participants into conditions at random to spread out differences.',
        'Independent groups: different participants in each condition. No order effects, but participant variables may differ; use random allocation.',
        'Repeated measures: the same participants do all conditions. Controls participant variables, but order effects (practice, fatigue) and demand characteristics; use counterbalancing (half do A then B, half B then A).',
        'Matched pairs: different participants, matched on key variables (age, IQ). Controls some participant variables without order effects, but matching is time-consuming and never perfect.',
      ],
      more: [
        ['Exam-style question', [
          'Explain one advantage and one disadvantage of using a repeated measures design. [4 marks]',
          '✓ Advantage: the same people do both conditions (1), so participant variables are controlled (1)',
          '✓ Disadvantage: order effects (1): participants may improve with practice or get tired or bored, affecting the second condition (1)',
        ]],
        ['Common mistakes', [
          'Saying counterbalancing removes order effects: it balances them across the conditions.',
        ]],
      ],
      figs: [
        ['', 'p-designs', 'The three experimental designs.'],
      ],
      g9: 'Independent groups avoid order effects but have participant variables; repeated measures control participant variables but suffer from order effects (counterbalancing helps); matched pairs reduce both but take time.',
    },
    'Ethics': {
      s: 'Psychologists follow the British Psychological Society (BPS) guidelines.',
      p: [
        '<b>Informed consent:</b> participants agree knowing what the study involves.',
        '<b>Deception:</b> misleading participants; avoid unless necessary, and explain afterwards.',
        '<b>Right to withdraw:</b> participants can leave at any time, with their data.',
        '<b>Confidentiality:</b> personal information is kept private.',
        '<b>Protection from harm:</b> participants should leave no worse off than they arrived.',
        '<b>Debriefing:</b> explaining the true aims afterwards and offering support.',
        'BPS ethical issues: informed consent (participants agree knowing the aims; parental consent under 16), deception (only when necessary, followed by debriefing), confidentiality (personal data kept private; anonymous numbers), right to withdraw (at any time, including their data), protection from harm (no more risk than in everyday life), debriefing (explaining the true aims and checking wellbeing afterwards).',
        'Ways of dealing with issues: presumptive consent, prior general consent, debriefing, using numbers instead of names.',
      ],
      more: [
        ['Exam-style question', [
          'Identify two ethical issues in Milgram’s study and explain how each could have been dealt with. [4 marks]',
          '✓ Deception: told it was a learning study and the shocks were real (1); dealt with by a full debrief (1)',
          '✓ Right to withdraw: participants were told to continue (1); they should be told clearly they can leave at any time (1)',
          '✓ Or protection from harm: severe stress (1); stop the study and offer support (1)',
        ]],
        ['Common mistakes', [
          'Listing ethical issues without linking them to the study in the question.',
        ]],
      ],
      figs: [
        ['', 'p-ethics', 'BPS ethical issues and how to deal with them.'],
      ],
      g9: 'For “how could this be dealt with”, match the fix to the issue: deception → debrief; harm → right to withdraw and support.',
    },

    /* ---- Methods ---- */
    'Laboratory, field and natural experiments': {
      s: 'Three types of experiment, from most to least controlled.',
      p: [
        '<b>Laboratory experiment:</b> controlled setting, IV changed by the researcher; high control, but can be artificial.',
        '<b>Field experiment:</b> natural setting, IV changed by the researcher; more realistic, less control.',
        '<b>Natural experiment:</b> the IV changes naturally; allows research that would otherwise be unethical, but cause is harder to prove.',
        'Laboratory: controlled environment; high control and replicability, but low ecological validity and demand characteristics.',
        'Field: in a natural setting with the IV manipulated by the researcher (Piliavin); more natural behaviour, but less control and ethical issues (no consent).',
        'Natural: the IV varies naturally and is not manipulated (e.g. comparing cultures, twins in Kaij); can study things that would be unethical to manipulate, but no random allocation and confounding variables.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why Piliavin’s subway study is a field experiment, not a laboratory experiment. [2 marks]',
          '✓ It took place in a natural setting, a New York subway train (1)',
          '✓ The researchers still manipulated the IV (whether the victim seemed ill or drunk) (1)',
        ]],
        ['Common mistakes', [
          'Calling a study “natural” because it happened in a natural setting: in a natural experiment the IV is not changed by the researcher.',
        ]],
      ],
      figs: [
        ['', 'p-experiments', 'The three types of experiment.'],
      ],
      g9: 'Lab experiments have high control but low ecological validity; field experiments are more natural but less controlled; natural experiments study variables that can’t be manipulated ethically.',
    },
    'Interviews and questionnaires': {
      s: 'Asking people directly about their thoughts and behaviour.',
      p: [
        '<b>Structured interview:</b> set questions in a fixed order; easy to compare.',
        '<b>Unstructured interview:</b> questions develop with the conversation; richer detail.',
        '<b>Open questions:</b> answered in your own words, giving qualitative data.',
        '<b>Closed questions:</b> fixed choices, giving quantitative data.',
        '<b>Social desirability bias:</b> answering to look good rather than truthfully.',
        'Questionnaires: open questions (detailed qualitative data, harder to analyse) and closed questions (fixed choices, quantitative, easy to analyse but less depth); rating scales (Likert scales).',
        'Structured interviews: same questions in the same order; easy to compare. Unstructured interviews: like a conversation; rich data but hard to compare and may be affected by interviewer bias.',
        'Weaknesses: social desirability bias (answering to look good), leading questions, misunderstanding.',
      ],
      more: [
        ['Exam-style question', [
          'Explain one strength and one weakness of using closed questions in a questionnaire. [4 marks]',
          '✓ Strength: they give quantitative data (1), which is quick to analyse and compare (1)',
          '✓ Weakness: fixed choices may not match what people really think (1), so the data lacks detail and may be less valid (1)',
        ]],
        ['Common mistakes', [
          'Mixing up structured interviews (set questions) and unstructured ones (questions develop with the conversation).',
        ]],
      ],
      g9: 'Closed questions give quantitative data that is easy to analyse; open questions give rich qualitative data. Social desirability bias is a problem for both.',
    },
    'Case studies': {
      s: 'An in-depth study of one person or a small group.',
      p: [
        'Uses several methods, such as interviews and observation.',
        'Gives rich, detailed data, useful for rare cases such as HM or Clive Wearing.',
        'Cannot be generalised, and the researcher may be biased.',
        'An in-depth study of one person or a small group, often using several methods (interviews, observations, tests), e.g. HM, Clive Wearing.',
        'Strengths: rich, detailed data; can study rare cases. Weaknesses: can’t be generalised; researcher bias; often relies on memory of past events.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why case studies are useful for studying people with brain damage. [3 marks]',
          '✓ Brain damage like HM’s is rare, so large samples are not possible (1)',
          '✓ Case studies give rich, detailed data from several methods (1)',
          '✓ They can show what a damaged area does, e.g. HM could not form new long-term memories (1)',
        ]],
        ['Common mistakes', [
          'Saying case studies can be generalised: they usually cannot, as they study one person or a small group.',
        ]],
      ],
      g9: 'Case studies give in-depth, rich data on unique cases (e.g. HM, Phineas Gage) but cannot be generalised and may involve researcher bias.',
    },
    'Observations': {
      s: 'Watching and recording behaviour.',
      p: [
        '<b>Naturalistic observation:</b> behaviour in its usual setting.',
        '<b>Controlled observation:</b> behaviour in a set-up environment.',
        '<b>Participant observation:</b> the researcher joins in.',
        '<b>Non-participant observation:</b> the researcher watches from outside.',
        '<b>Behavioural categories:</b> clear, defined behaviours to record, such as “smiles”.',
        '<b>Inter-rater reliability:</b> two observers record separately and compare; high agreement means reliable.',
        'Naturalistic (in the natural environment) v controlled (set up by the researcher).',
        'Overt (participants know they are observed) v covert (they don’t; more natural but ethical issues).',
        'Behavioural categories (a checklist of operationalised behaviours) and time sampling improve objectivity.',
        'Inter-rater reliability: two observers record the same behaviour; if their results agree closely, the observation is reliable.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how a researcher could check the reliability of an observation. [3 marks]',
          '✓ Use two observers who watch the same behaviour separately (1)',
          '✓ Both use the same behavioural categories (1)',
          '✓ Compare their tallies: if they agree closely, inter-rater reliability is high (1)',
        ]],
        ['Common mistakes', [
          'Confusing covert (participants do not know) with participant observation (the researcher joins in).',
        ]],
      ],
      figs: [
        ['', 'p-observations', 'Types of observation.'],
      ],
      g9: 'Use behavioural categories and inter-rater reliability. Covert observations reduce participant effects but raise ethical issues.',
    },
    'Correlations': {
      s: 'A correlation measures the relationship between two co-variables.',
      p: [
        '<b>Positive correlation:</b> as one increases, so does the other.',
        '<b>Negative correlation:</b> as one increases, the other decreases.',
        '<b>No correlation:</b> no relationship.',
        'Shown on a scatter diagram.',
        'Correlation does not show cause: a third variable may be responsible.',
        'A correlation measures the relationship between two co-variables; shown on a scatter graph.',
        'Positive (both increase), negative (one increases as the other decreases) or no correlation.',
        'Strengths: shows relationships that can be studied further; can use existing data. Weakness: does not show cause and effect — a third variable could explain the link.',
      ],
      more: [
        ['Exam-style question', [
          'A study found that the more hours students spent on social media, the lower their test scores. Identify the type of correlation and explain why it does not show that social media causes lower scores. [3 marks]',
          '✓ Negative correlation (1)',
          '✓ Correlation does not show cause and effect (1)',
          '✓ A third variable could explain both, e.g. less time spent revising or tiredness (1)',
        ]],
        ['Common mistakes', [
          'Writing “social media causes lower scores”: a correlation only shows a relationship.',
        ]],
      ],
      figs: [
        ['', 'p-correlation', 'Positive, negative and no correlation.'],
      ],
      g9: 'A correlation shows a relationship but not cause and effect; a third variable may be responsible.',
    },

    /* ---- Data handling ---- */
    'Types of data': {
      s: 'Numbers or words; collected by you or by someone else.',
      p: [
        '<b>Quantitative data:</b> numerical; easy to analyse and compare.',
        '<b>Qualitative data:</b> descriptive; rich in detail but harder to analyse.',
        '<b>Primary data:</b> collected by the researcher for this study.',
        '<b>Secondary data:</b> collected by someone else, for another purpose.',
        'Quantitative: numerical (scores, times); easy to analyse and compare, but lacks detail.',
        'Qualitative: descriptive (words, opinions); rich detail, but harder to analyse and more open to interpretation.',
        'Primary data: collected by the researcher for the study. Secondary data: collected by someone else (government statistics, previous studies).',
      ],
      more: [
        ['Exam-style question', [
          'Give one strength of quantitative data and one strength of qualitative data. [2 marks]',
          '✓ Quantitative: easy to analyse statistically and compare (1)',
          '✓ Qualitative: rich detail; shows why people think or act as they do (1)',
        ]],
        ['Common mistakes', [
          'Mixing up primary (collected by you) and quantitative (numbers): they are different ideas.',
        ]],
      ],
      g9: 'Primary data is collected for the study; secondary data already exists. Quantitative data is numerical; qualitative data is descriptive.',
    },
    'Descriptive statistics': {
      s: 'Ways of summarising a set of scores.',
      p: [
        '<b>Mean:</b> add the scores and divide by how many there are; uses all data but is distorted by extreme scores.',
        '<b>Median:</b> the middle score in order; not affected by extreme scores.',
        '<b>Mode:</b> the most common score.',
        '<b>Range:</b> highest minus lowest, showing spread.',
        '<b>Normal distribution:</b> a symmetrical bell-shaped curve where mean, median and mode are the same.',
        'Mean: uses all scores but is affected by extreme values. Median: not affected by extremes. Mode: useful for categories but may be more than one.',
        'Range: simple measure of spread but affected by extremes.',
      ],
      more: [
        ['Worked example', [
          'Scores: 3, 5, 5, 6, 8, 9, 13. Mean = 49 ÷ 7 = 7. Median = 6. Mode = 5. Range = 13 − 3 = 10.',
        ]],
        ['Exam-style question', [
          'The recall scores in a study were 2, 4, 4, 5, 7, 8, 26. Explain why the median is a better average than the mean for these scores. [2 marks]',
          '✓ There is an extreme score (26) (1)',
          '✓ It would raise the mean (8), but the median (5) is not affected, so it better represents a typical score (1)',
        ]],
        ['Common mistakes', [
          'Forgetting to put scores in order before finding the median.',
        ]],
      ],
      figs: [
        ['', 'p-stats', 'Averages and range compared.'],
        ['', 'p-normal', 'A normal distribution.'],
      ],
      g9: 'Mean uses all scores but is affected by extreme values; median is not affected; mode is useful for categories. Range shows spread.',
    },
    'Graphs and tables': {
      s: 'Choose the right display for the data.',
      p: [
        '<b>Bar chart:</b> separate categories, such as the means of two conditions; bars do not touch.',
        '<b>Histogram:</b> continuous data; bars touch.',
        '<b>Scatter diagram:</b> shows a correlation.',
        '<b>Frequency table:</b> shows how often each score occurs.',
        'Always label both axes and give a clear title.',
        'Bar charts: for categories (separate bars). Histograms: for continuous data (bars touch). Scatter graphs: for correlations. Frequency tables summarise results.',
        'Label axes, include units and a title; the IV goes on the x-axis.',
      ],
      more: [
        ['Exam-style question', [
          'A study compared mean recall in two conditions. Identify the most suitable graph and explain why. [2 marks]',
          '✓ A bar chart (1)',
          '✓ Because the conditions are separate categories, not continuous data (1)',
        ]],
        ['Common mistakes', [
          'Drawing a histogram for separate conditions: histograms are for continuous data; bars touch.',
          'Forgetting a title and labels on both axes.',
        ]],
      ],
      figs: [
        ['', 'p-bar-hist', 'Bar chart v histogram.'],
      ],
      g9: 'Use bar charts for categories, histograms for continuous data, and scatter graphs for correlations.',
    },
    'Maths skills': {
      s: 'Some marks on both papers need calculations.',
      p: [
        'Percentages, fractions, ratios and decimals.',
        'Standard form and significant figures.',
        'Estimating results.',
        'Always show your workings: method marks are available even if the answer is wrong.',
      ],
      more: [
        ['Key skills', [
          'Fractions, percentages and ratios: 12 out of 40 = 30%; ratio 12 : 28 = 3 : 7.',
          'Standard form, significant figures, decimal places and estimates.',
          'Order of magnitude; calculating a percentage change.',
        ]],
        ['Exam-style question', [
          'In a study of 40 participants, 26 conformed at least once. Express this as a percentage and as a fraction in its simplest form. [2 marks]',
          '✓ 26 ÷ 40 × 100 = 65% (1)',
          '✓ 26/40 = 13/20 (1)',
        ]],
        ['Common mistakes', [
          'Leaving out the working: method marks can be awarded even if the final answer is wrong.',
        ]],
      ],
      g9: 'Practise percentages, fractions, ratios, standard form, significant figures and estimating results.',
    },
    'Reliability and validity': {
      s: 'Is the research consistent, and is it accurate?',
      p: [
        '<b>Reliability:</b> consistency; repeating the study gives similar results.',
        '<b>Validity:</b> accuracy; the study measures what it claims to.',
        '<b>Ecological validity:</b> how well findings apply to real life.',
        '<b>Replication:</b> repeating a study to check reliability.',
        '<b>Pilot study:</b> a small trial run to spot problems before the main study.',
        'Reliability: consistency of findings. Test–retest reliability: the same test gives similar results on another occasion. Inter-rater reliability: observers agree. Improved by standardised procedures and operationalised variables.',
        'Validity: whether a study measures what it intends to. Ecological validity: how well findings generalise to real-life settings.',
        'Threats to validity: demand characteristics (participants guess the aim and change behaviour) and investigator effects (the researcher influences results unintentionally); reduced by single-blind and double-blind procedures.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the difference between reliability and validity. [2 marks]',
          '✓ Reliability means consistency: repeating the study gives similar results (1)',
          '✓ Validity means accuracy: the study measures what it claims to measure (1)',
        ]],
        ['Common mistakes', [
          'Saying a study is valid because it is reliable: a study can be consistent but still measure the wrong thing.',
        ]],
      ],
      figs: [
        ['', 'p-rel-val', 'Reliability and validity.'],
      ],
      g9: 'Reliability is consistency; validity is accuracy. A test can be reliable but not valid.',
    },
  });

  /* ============ Paper 2A: Social influence ============ */
  add('psoc', {

    /* ---- Conformity ---- */
    'Asch (1951)': {
      s: 'People conform to a group even when it is clearly wrong.',
      p: [
        '<b>Aim:</b> to see whether people conform to a majority giving an obviously wrong answer.',
        '<b>Method:</b> male students judged which of three lines matched a standard line. Confederates gave the same wrong answer on most trials.',
        '<b>Results:</b> participants conformed on about a third of critical trials; about 75% conformed at least once; about 25% never did.',
        '<b>Conclusion:</b> group pressure strongly affects behaviour.',
      ],
      more: [
        ['Evaluation', [
          'Lab experiment with high control.',
          'Trivial task, so low ecological validity.',
          'Deception: participants did not know the others were confederates.',
          '1950s US culture may have been unusually conformist.',
        ]],
        ['Exam-style question', [
          'Describe and evaluate Asch’s study of conformity. [9 marks]',
          '✓ Description: male students judged which of three lines matched a standard line; confederates gave the same wrong answer on 12 critical trials',
          '✓ Results: conformity on about a third of critical trials; about 75% conformed at least once; about 25% never did',
          '✓ Evaluation: lab experiment with high control, so it can be replicated',
          '✓ Evaluation: trivial task, so low ecological validity; deception; 1950s American culture may have been unusually conformist',
          '✓ Level 3 (7–9): accurate procedure and findings with numbers; well-developed evaluation',
        ]],
        ['Common mistakes', [
          'Saying everyone conformed: about a quarter never did.',
        ]],
      ],
      figs: [
        ['', 'p-asch', 'Asch’s line task.'],
      ],
      g9: 'About 75% of participants conformed at least once, but overall about a third of answers conformed and 25% never conformed. Evaluate: a lab task with a trivial judgement, carried out in 1950s America (a conformist culture).',
    },
    'Factors affecting conformity': {
      s: 'Conformity means changing behaviour or beliefs to fit in with a group.',
      p: [
        '<b>Group size:</b> conformity rises as the group grows, levelling off after three or four.',
        '<b>Anonymity:</b> people conform less when answers are private.',
        '<b>Task difficulty:</b> people conform more when the task is harder.',
        '<b>Personality:</b> people with low self-esteem or a strong need to be liked conform more.',
        '<b>Expertise:</b> people who know about the task conform less.',
        'Group size, anonymity and difficulty are situational; personality and expertise are dispositional.',
        'Social factors: group size (conformity rises up to 3–4 people), anonymity (conformity falls when answers are private), task difficulty (more conformity when the task is harder, because of informational influence).',
        'Dispositional factors: personality (people with low self-esteem or high need for approval conform more), expertise (people with expertise in the task conform less).',
        'Normative influence: conforming to be accepted. Informational influence: conforming because others seem to know better.',
      ],
      more: [
        ['Exam-style question', [
          'Tom always agrees with his friends about films, but in an anonymous online poll he votes differently. Explain why, using your knowledge of factors affecting conformity. [3 marks]',
          '✓ Anonymity is a situational factor (1)',
          '✓ When answers are private, there is no pressure to fit in (normative influence) (1)',
          '✓ So Tom conforms less online than when his friends can see his answer (1)',
        ]],
        ['Common mistakes', [
          'Mixing up situational factors (group size, anonymity, difficulty) and dispositional ones (personality, expertise).',
        ]],
      ],
      figs: [
        ['', 'p-conformity', 'Factors affecting conformity.'],
      ],
      g9: 'Situational factors (group size, unanimity, task difficulty) and dispositional factors (personality, expertise). The interaction between them gives the best explanation.',
    },

    /* ---- Obedience ---- */
    'Milgram (1963)': {
      s: 'Ordinary people will harm others when told to by an authority figure.',
      p: [
        '<b>Aim:</b> to see whether people would obey orders to harm someone.',
        '<b>Method:</b> 40 men were told it was a learning study. As “teachers”, they were told to give rising electric shocks to a “learner” (a confederate) for wrong answers. The shocks were fake.',
        '<b>Results:</b> all 40 went to at least 300 volts; 65% went to the maximum 450 volts.',
        '<b>Conclusion:</b> people obey legitimate authority, even against their conscience.',
      ],
      more: [
        ['Evaluation', [
          'Participants believed it was real, so behaviour was genuine.',
          'Ethical issues: deception, severe stress, and pressure not to withdraw.',
          'All-male American sample, so hard to generalise.',
        ]],
        ['Exam-style question', [
          'Describe the procedure and findings of Milgram’s study of obedience. [6 marks]',
          '✓ 40 men from a newspaper advert, told it was a study of learning',
          '✓ As “teachers” they were told to give increasing shocks (15 to 450 volts) to a “learner”, a confederate, for wrong answers; the shocks were fake',
          '✓ The experimenter used verbal prods such as “The experiment requires that you continue”',
          '✓ All 40 went to at least 300 volts; 65% went to 450 volts; many showed great stress',
          '✓ Level 3 (5–6): detailed and accurate, with numbers',
        ]],
        ['Common mistakes', [
          'Saying the shocks were real.',
          'Writing that 65% went to 300 volts: 100% reached 300; 65% reached 450.',
        ]],
      ],
      figs: [
        ['', 'p-milgram', 'Obedience in the original study and two variations.'],
      ],
      g9: '65% went to 450 V; all went to 300 V. Evaluate ethics (deception, protection from harm, right to withdraw) and validity (did participants believe it was real?).',
    },
    'Agency theory': {
      s: 'Milgram’s explanation of why people obey.',
      p: [
        '<b>Autonomous state:</b> acting on your own free will and feeling responsible.',
        '<b>Agentic state:</b> acting for an authority figure, who you feel is responsible.',
        '<b>Agentic shift:</b> moving from autonomous to agentic when facing a legitimate authority.',
        '<b>Proximity:</b> obedience falls when the authority is not present; in Milgram’s phone variation it fell to about 21%.',
        '<b>Location:</b> obedience falls in a less prestigious place; about 48% in a run-down office.',
        '<b>Uniform:</b> Bickman (1974) found people obeyed a stranger more when he wore a guard’s uniform.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> supported by Milgram’s variations: obedience fell when the experimenter gave orders by phone or the setting was less prestigious.',
          '<b>Strength:</b> helps explain real events where people “followed orders”.',
          '<b>Weakness:</b> it doesn’t explain why some participants refused to obey; personality (Adorno) may be needed too.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'A shop assistant follows a manager’s order to be rude to a customer, saying “I was just doing what I was told.” Use agency theory to explain this. [4 marks]',
          '✓ In the autonomous state we feel responsible for our own actions (1)',
          '✓ Facing a legitimate authority (the manager), the assistant makes an agentic shift (1)',
          '✓ In the agentic state, they see the manager as responsible (1)',
          '✓ “Just doing what I was told” shows they have handed over responsibility (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the autonomous state (own free will) and the agentic state (acting for someone else).',
        ]],
      ],
      figs: [
        ['', 'p-agency', 'The agentic shift.'],
        ['', 'p-sit-disp', 'Situational and dispositional explanations.'],
      ],
      g9: 'Compare explanations: situational factors (agency theory) and personality both play a part, which is why not everyone obeyed.',
    },
    'Adorno’s authoritarian personality': {
      s: 'A dispositional explanation: obedience comes from the person, not the situation.',
      p: [
        '<b>Authoritarian personality:</b> very respectful of authority and hostile to those seen as lower status.',
        'Thought to come from a strict childhood with harsh discipline and conditional love.',
        '<b>F-scale:</b> Adorno’s questionnaire for measuring authoritarian traits.',
      ],
      more: [
        ['Evaluation', [
          'Explains why some individuals obey more than others.',
          'Based on correlations, so cannot prove upbringing causes it.',
          'Cannot explain why whole populations obey, as in Nazi Germany.',
        ]],
        ['Exam-style question', [
          'Evaluate Adorno’s authoritarian personality as an explanation of obedience. [4 marks]',
          '✓ Strength: explains why some individuals obey more than others in the same situation (1+1)',
          '✓ Weakness: based on correlations, so cannot prove that upbringing causes it (1)',
          '✓ Weakness: cannot explain obedience across whole societies, e.g. Nazi Germany, where too many people obeyed for it all to be personality (1)',
        ]],
        ['Common mistakes', [
          'Calling it a situational explanation: it is dispositional (the person).',
        ]],
      ],
      figs: [
        ['', 'p-sit-disp', 'Situational and dispositional explanations.'],
      ],
      g9: 'Explain how a harsh upbringing leads to obedience to authority and hostility to lower-status groups. Evaluate: it ignores situational factors and relies on questionnaires (the F-scale).',
    },

    /* ---- Prosocial behaviour ---- */
    'The bystander effect': {
      s: 'People are less likely to help when others are around.',
      p: [
        '<b>Prosocial behaviour:</b> acting to benefit others.',
        '<b>Diffusion of responsibility:</b> the more people present, the less responsible each feels.',
        '<b>Cost of helping:</b> people help less when helping is risky or costly.',
        '<b>Similarity:</b> people help those similar to themselves more.',
        '<b>Expertise:</b> people with relevant skills, such as first aid, help more.',
        'Social factors: presence of others (diffusion of responsibility: the more bystanders, the less each feels responsible — Darley and Latané, 1968); cost of helping (danger, time, embarrassment) v cost of not helping (guilt, blame).',
        'Dispositional factors: similarity to the victim (we help people like us — Piliavin’s same-race findings); expertise (people with relevant skills, e.g. first aid, are more likely to help).',
      ],
      more: [
        ['Exam-style question', [
          'Explain why people may be less likely to help in an emergency when others are present. [3 marks]',
          '✓ Diffusion of responsibility: each person feels less responsible as the number of bystanders rises (1)',
          '✓ People assume someone else will help (1)',
          '✓ Darley and Latané (1968): 85% helped when alone with the victim, but only 31% with four others (1)',
        ]],
        ['Common mistakes', [
          'Saying people do not help because they do not care: the presence of others changes how responsible they feel.',
        ]],
      ],
      figs: [
        ['', 'p-bystander', 'Darley and Latané’s findings.'],
      ],
      g9: 'The murder of Kitty Genovese (1964) sparked this research, but later investigation found newspapers exaggerated how many people saw and did nothing.',
    },
    'Piliavin et al (1969)': {
      s: 'A field experiment on helping strangers on the New York subway.',
      p: [
        '<b>Aim:</b> to see how the type of victim affects helping.',
        '<b>Method:</b> a confederate collapsed on a train, appearing either ill (carrying a cane) or drunk (carrying a bottle).',
        '<b>Results:</b> the ill victim was helped on 95% of trials; the drunk victim on about 50%. No diffusion of responsibility was found.',
        '<b>Conclusion:</b> the cost of helping and how deserving the victim seems affect helping.',
      ],
      more: [
        ['Evaluation', [
          'High ecological validity: a real setting.',
          'Ethical issues: no consent, no right to withdraw and no debrief.',
        ]],
        ['Exam-style question', [
          'Evaluate Piliavin’s study of helping behaviour. [4 marks]',
          '✓ Strength: a real subway setting, so behaviour was natural: high ecological validity (1+1)',
          '✓ Weakness: passengers did not consent, could not withdraw and were not debriefed (1+1)',
          '✓ Weakness: observers may have missed or disagreed about some behaviour (1)',
        ]],
        ['Common mistakes', [
          'Saying Piliavin found diffusion of responsibility: it did not; help was usually quick, even in busy carriages.',
        ]],
      ],
      figs: [
        ['', 'p-piliavin', 'Help for the “ill” and “drunk” victims.'],
      ],
      g9: 'The “subway Samaritan” study found people helped quickly, especially when the victim seemed ill rather than drunk. It challenges the bystander effect but used a field experiment with ethical issues.',
    },

    /* ---- Crowds and collective behaviour ---- */
    'Deindividuation': {
      s: 'Losing your sense of personal identity in a crowd.',
      p: [
        'Anonymity reduces feelings of personal responsibility.',
        'People may act in ways they normally would not, such as rioting.',
        'Zimbardo (1969): participants wearing hoods gave longer shocks than identifiable ones.',
        'Crowds can also be prosocial, such as people helping each other after a disaster.',
        'Deindividuation: losing your sense of personal identity in a crowd, leading to behaviour you wouldn’t normally show, often antisocial.',
        'Caused by anonymity (masks, uniforms, darkness), group size and arousal.',
        'Zimbardo (1969): hooded women gave longer shocks than those wearing name tags.',
        'Crowds can also be prosocial (e.g. charity events, crowds helping in emergencies).',
      ],
      more: [
        ['Exam-style question', [
          'Explain why people may behave antisocially in a crowd. [3 marks]',
          '✓ Deindividuation: people lose their sense of individual identity in a crowd (1)',
          '✓ Anonymity (masks, darkness, large numbers) lowers personal responsibility (1)',
          '✓ Zimbardo (1969): hooded participants gave longer shocks than those with name tags (1)',
        ]],
        ['Common mistakes', [
          'Assuming crowds are always antisocial: they can also be prosocial, e.g. charity runs.',
        ]],
      ],
      figs: [
        ['', 'p-crowds', 'Factors affecting collective behaviour.'],
      ],
      g9: 'Loss of personal identity in a crowd or when anonymous reduces responsibility and can increase antisocial behaviour. Zimbardo and Diener are key studies.',
    },
    'Factors affecting collective behaviour': {
      s: 'Collective behaviour is how people act together in a crowd.',
      p: [
        '<b>Social loafing:</b> putting in less effort in a group because individual effort is less noticed.',
        '<b>Culture:</b> collectivist cultures value the group and may loaf less than individualist cultures such as the UK.',
        '<b>Personality:</b> some people are more influenced by crowds than others.',
        '<b>Morality:</b> a strong sense of right and wrong can stop people joining antisocial behaviour.',
        'Social factors: social loafing (putting in less effort in a group because individual effort isn’t identifiable), deindividuation, culture (collectivist cultures may show more prosocial collective behaviour; individualist cultures more social loafing).',
        'Dispositional factors: personality (e.g. people high in self-control less affected by deindividuation) and morality (strong moral beliefs make people resist antisocial crowd behaviour).',
      ],
      more: [
        ['Exam-style question', [
          'Explain social loafing and how culture might affect it. [3 marks]',
          '✓ Social loafing: putting in less effort in a group because your own effort is not identifiable (1)',
          '✓ Individualist cultures (e.g. the UK) may show more social loafing (1)',
          '✓ Collectivist cultures value the group’s success, so may loaf less (1)',
        ]],
        ['Common mistakes', [
          'Calling morality and personality situational factors: they are dispositional.',
        ]],
      ],
      figs: [
        ['', 'p-crowds', 'Factors affecting collective behaviour.'],
      ],
      g9: 'Social loafing, culture, diffusion of responsibility and personality (e.g. morality) all affect collective behaviour.',
    },
  });

  /* ============ Paper 2B: Language, thought and communication ============ */
  add('plang', {

    /* ---- Language and thought ---- */
    'Piaget: thought comes before language': {
      s: 'Piaget argued that thinking develops first and language follows.',
      p: [
        'Children can only use words for concepts they already understand.',
        'Language develops alongside the stages, such as egocentric speech in the pre-operational stage.',
        'A child uses “bigger” correctly only once they grasp the concept.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> children often understand concepts (e.g. size or number) before they can name them.',
          '<b>Weakness:</b> Sapir-Whorf suggests language can also shape thought, so the relationship may run both ways.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Explain Piaget’s view of the relationship between thought and language. [3 marks]',
          '✓ Thought develops first; language follows (1)',
          '✓ Children can only use words for concepts they already understand (1)',
          '✓ e.g. a child uses “bigger” correctly only once they understand size; language develops alongside the stages (1)',
        ]],
        ['Common mistakes', [
          'Mixing up Piaget (thought first) and Sapir-Whorf (language shapes thought).',
        ]],
      ],
      figs: [
        ['', 'p-thought-lang', 'Piaget and Sapir-Whorf compared.'],
      ],
      g9: 'Examiners warn against describing the stages without linking them to language. Say how language changes in each stage.',
    },
    'The Sapir-Whorf hypothesis': {
      s: 'Language shapes, or even determines, how we think.',
      p: [
        '<b>Strong version:</b> language determines thought; without a word, you cannot think the concept.',
        '<b>Weak version:</b> language influences how we think and perceive.',
        'The common example is Inuit languages having many words for snow.',
        'The snow example has been criticised: English also has many snow words.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> research on colour memory (e.g. Russian speakers, who have separate words for light and dark blue, distinguished blues faster) supports the weak version.',
          '<b>Weakness:</b> the Inuit snow example was exaggerated; people can think about concepts they have no single word for, which contradicts the strong version.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Describe and evaluate the Sapir-Whorf hypothesis. [9 marks]',
          '✓ Description: language shapes thought; strong version: language determines thought; weak version: language influences how we think and perceive',
          '✓ Examples: the Inuit “words for snow” claim; colour words and colour recognition',
          '✓ Evaluation: support for the weak version from colour studies (e.g. the Berinmo; Russian blues)',
          '✓ Evaluation: the snow claim was exaggerated; people can think about things they have no word for, against the strong version',
          '✓ Level 3 (7–9): accurate, detailed description and balanced, developed evaluation',
        ]],
        ['Common mistakes', [
          'Treating the strong and weak versions as the same: most evidence supports only the weak version.',
        ]],
      ],
      figs: [
        ['', 'p-thought-lang', 'Piaget and Sapir-Whorf compared.'],
      ],
      g9: 'Most evidence supports the weak version, so say that language influences thought rather than fully controlling it.',
    },
    'Language and our view of the world': {
      s: 'The words we know affect what we remember and notice.',
      p: [
        '<b>Recall of events:</b> the words used to describe an event can change memory of it, such as “smashed” versus “hit” (Loftus and Palmer, 1974).',
        '<b>Recognition of colours:</b> people find colours easier to tell apart when their language names them.',
        'The Berinmo of Papua New Guinea split colours differently and are best at telling apart colours across their own categories.',
        'Language may affect how we recall events and recognise colours: e.g. Native American languages with different colour categories (Zuni) affected colour recognition.',
        'Labels can shape perception and memory (Carmichael et al.), and language may influence how people think about time or numbers.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how language may affect the recall of events. [2 marks]',
          '✓ The words used to describe an event can change the memory of it (1)',
          '✓ e.g. Loftus and Palmer: “smashed” led to higher speed estimates than “hit” (1)',
        ]],
        ['Common mistakes', [
          'Giving the snow example as strong evidence: it is weak and disputed.',
        ]],
      ],
      g9: 'The weak version of the Sapir-Whorf hypothesis (language influences thought) is more widely accepted than the strong version (language determines thought).',
    },

    /* ---- Human and animal communication ---- */
    'Von Frisch’s bee study': {
      s: 'Bees communicate where food is by dancing.',
      p: [
        '<b>Aim:</b> to discover how bees tell each other where food is.',
        '<b>Method:</b> observed marked bees in glass-walled hives after they found food at different distances and directions.',
        '<b>Round dance:</b> tells other bees that food is close to the hive.',
        '<b>Waggle dance:</b> shows the direction of food further away (angle relative to the sun) and its distance (length of the waggle).',
        '<b>Conclusion:</b> bees communicate detailed information through movement.',
      ],
      more: [
        ['Evaluation', [
          'Careful, repeated observations, so findings are reliable.',
          'Bees may also use smell, so the dance may not be the only signal.',
        ]],
        ['Exam-style question', [
          'Describe von Frisch’s findings about how bees communicate. [4 marks]',
          '✓ The round dance tells other bees food is close to the hive (1)',
          '✓ The waggle dance shows food that is further away (1)',
          '✓ The angle of the waggle run from vertical gives the direction of food relative to the sun (1)',
          '✓ The length of the waggle run shows the distance (1)',
        ]],
        ['Common mistakes', [
          'Saying the round dance gives direction: it only says food is near.',
        ]],
      ],
      figs: [
        ['', 'p-waggle', 'The waggle dance.'],
      ],
      g9: 'Bees communicate food location through the waggle dance. Evaluate: carried out in a controlled field environment, but animal studies may not generalise to humans.',
    },
    'Functions of animal communication': {
      s: 'Animal communication meets basic needs.',
      p: [
        '<b>Survival:</b> warning others of predators, such as alarm calls.',
        '<b>Reproduction:</b> attracting a mate, such as birdsong or displays.',
        '<b>Territory:</b> marking or defending an area, such as scent marking.',
        '<b>Food:</b> showing others where food is, such as bee dances.',
        'Survival: warning calls (vervet monkeys have different alarm calls for eagles, leopards and snakes).',
        'Reproduction: courtship displays (peacock’s tail, bird song).',
        'Territory: marking with scent or song (robins).',
        'Food: the bee waggle dance (von Frisch).',
      ],
      more: [
        ['Exam-style question', [
          'Identify two functions of animal communication and give an example of each. [4 marks]',
          '✓ Survival (1), e.g. vervet monkeys’ alarm calls for different predators (1)',
          '✓ Reproduction (1), e.g. a peacock’s display (1)',
          '✓ Or territory (scent marking), or food (the bee dance)',
        ]],
        ['Common mistakes', [
          'Giving a human example when the question asks about animals.',
        ]],
      ],
      g9: 'Survival, reproduction, territory and food. Animal communication is limited compared with human language.',
    },
    'Properties of human communication': {
      s: 'Human language is far more flexible than animal communication.',
      p: [
        '<b>Displacement:</b> talking about things not present: the past, the future or abstract ideas.',
        '<b>Creativity:</b> making endless new sentences from a limited set of words.',
        '<b>Planning ahead:</b> using language to plan future actions.',
        'Most animal communication is a fixed set of signals about the here and now.',
        'Humans can plan ahead and discuss future events, talk about the past and abstract ideas (displacement), create new sentences never heard before (creativity), and communicate about anything, not only survival.',
        'Animal communication is limited to a few fixed signals for survival needs.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how human communication differs from animal communication. [4 marks]',
          '✓ Displacement: humans can talk about the past, the future and abstract ideas, whereas animals communicate about the here and now (1+1)',
          '✓ Creativity: humans make endless new sentences, whereas animals use a fixed set of signals (1+1)',
        ]],
        ['Common mistakes', [
          'Saying animals cannot communicate at all: they do, but in limited, fixed ways.',
        ]],
      ],
      figs: [
        ['', 'p-animal-human', 'Animal and human communication compared.'],
      ],
      g9: 'Human language can refer to the past and the future (displacement) and can create new meanings (plan-ahead and creativity).',
    },

    /* ---- Non-verbal communication ---- */
    'Eye contact': {
      s: 'Eye contact carries a lot of meaning.',
      p: [
        '<b>Regulating conversation:</b> signals whose turn it is to speak.',
        '<b>Signalling attraction:</b> people look more at those they like, and pupils widen when interested.',
        '<b>Expressing emotion:</b> the eyes show feelings such as fear or happiness.',
        'Functions: regulating the flow of conversation (we look away while speaking and look back to show we’ve finished), signalling attraction (pupil dilation), expressing emotion.',
        'Kendon (1967): speakers looked away at the start of an utterance and looked at the listener at the end, to hand over.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how eye contact regulates the flow of conversation. [2 marks]',
          '✓ Speakers tend to look away when they start speaking (1)',
          '✓ They look back at the listener when they finish, signalling it is the other person’s turn (Kendon, 1967) (1)',
        ]],
        ['Common mistakes', [
          'Saying eye contact always means attraction: it has several functions.',
        ]],
      ],
      figs: [
        ['', 'p-nvc', 'Types of non-verbal communication.'],
      ],
      g9: 'Eye contact regulates conversation, signals attraction and expresses emotion.',
    },
    'Body language': {
      s: 'Posture and gesture send messages without words.',
      p: [
        '<b>Open posture:</b> uncrossed arms and legs, signalling openness.',
        '<b>Closed posture:</b> crossed arms or legs, which can signal defensiveness.',
        '<b>Postural echo:</b> copying another person’s posture, which signals rapport.',
        '<b>Touch:</b> can show support or affection; who touches whom often reflects status.',
        'Open posture (arms uncrossed) signals warmth and acceptance; closed posture (crossed arms or legs) can signal defensiveness.',
        'Touch: can show support or affection, but its meaning depends on status, relationship and culture.',
      ],
      more: [
        ['Exam-style question', [
          'Two friends sit with the same posture as each other. Identify and explain what this body language shows. [2 marks]',
          '✓ Postural echo (1)',
          '✓ Copying posture signals rapport and liking (1)',
        ]],
        ['Common mistakes', [
          'Saying crossed arms always mean someone is defensive: context matters (they may be cold).',
        ]],
      ],
      figs: [
        ['', 'p-nvc', 'Types of non-verbal communication.'],
      ],
      g9: 'Open posture signals acceptance; closed posture signals rejection. Postural echo shows rapport.',
    },
    'Personal space': {
      s: 'The area around us that feels like ours.',
      p: [
        '<b>Culture:</b> people from “contact” cultures tend to stand closer than people from “non-contact” cultures such as the UK.',
        '<b>Status:</b> people keep more distance from those of higher status.',
        '<b>Gender:</b> on average, women stand closer to each other than men do.',
        'We feel uncomfortable when our personal space is invaded.',
        'Personal space is the area around us we treat as our own; invading it causes discomfort.',
        'Cultural differences: contact cultures (e.g. Arab, Latin American) have smaller personal space than non-contact cultures (e.g. Northern European).',
        'Status: people of different status keep more distance. Gender: men usually prefer more space from strangers than women.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how culture and status affect personal space. [4 marks]',
          '✓ People from contact cultures (e.g. Arab, Latin American) tend to stand closer (1) than people from non-contact cultures such as the UK (1)',
          '✓ People keep more distance from someone of higher or different status (1), e.g. a student from a head teacher (1)',
        ]],
        ['Common mistakes', [
          'Writing about body language when asked about personal space.',
        ]],
      ],
      figs: [
        ['', 'p-nvc', 'Types of non-verbal communication.'],
      ],
      g9: 'Personal space depends on culture, status and gender.',
    },
    'Darwin’s evolutionary theory': {
      s: 'Non-verbal behaviour evolved because it helped survival.',
      p: [
        'Expressions that helped our ancestors survive and reproduce were passed on through natural selection.',
        '<b>Serviceable habits:</b> behaviours that once had a practical use, such as baring teeth before a fight, now just signal emotion.',
        'If expressions evolved, they should be the same in every culture.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> Ekman found basic facial expressions recognised across cultures, and blind-from-birth babies smile, suggesting innate expressions.',
          '<b>Weakness:</b> Yuki (2007) found cultural differences in which part of the face people use to read emotion, showing learning also matters.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Explain Darwin’s evolutionary theory of non-verbal behaviour. [3 marks]',
          '✓ Expressions that helped survival and reproduction were passed on by natural selection (1)',
          '✓ Serviceable habits: behaviours that once had a use, such as baring teeth before a fight, now signal emotion (1)',
          '✓ So basic expressions should be innate and the same in every culture (1)',
        ]],
        ['Common mistakes', [
          'Saying Darwin thought expressions are learned: his theory says they evolved, so are innate.',
        ]],
      ],
      figs: [
        ['', 'p-innate', 'Evidence that non-verbal behaviour is innate or learned.'],
      ],
      g9: 'Non-verbal behaviour evolved because it helped survival and reproduction. Evaluate: universal expressions support evolution, but culture also affects them.',
    },
    'Is non-verbal behaviour innate or learned?': {
      s: 'Evidence on both sides of the nature-nurture debate.',
      p: [
        '<b>Neonates:</b> newborns show expressions such as smiling very early, suggesting they are innate.',
        '<b>Sensory deprivation:</b> people blind from birth show the same facial expressions as sighted people.',
        '<b>Learned evidence:</b> gestures and how openly emotion is shown vary between cultures.',
        'Most psychologists conclude basic expressions are innate, but how and when we show them is learned.',
        'Innate: newborns imitate facial expressions; congenitally blind people make the same expressions as sighted people.',
        'Learned: cultural differences in gestures, personal space and how emotions are read (Yuki’s emoticons).',
        'Conclusion: basic expressions may be innate, but their use and interpretation are shaped by culture.',
      ],
      more: [
        ['Exam-style question', [
          'Discuss whether non-verbal behaviour is innate or learned. [9 marks]',
          '✓ Innate: newborns imitate expressions; people blind from birth make the same expressions; Ekman found basic expressions recognised across cultures',
          '✓ Learned: gestures and personal space vary by culture; Yuki found Japanese and Americans read faces differently',
          '✓ Conclusion: basic expressions are probably innate, but how and when they are shown is learned',
          '✓ Level 3 (7–9): both sides with research evidence, explained, and a reasoned conclusion',
        ]],
        ['Common mistakes', [
          'Giving evidence for one side only when the question asks you to discuss.',
        ]],
      ],
      figs: [
        ['', 'p-innate', 'Evidence on both sides.'],
      ],
      g9: 'Evidence for both: neonates show facial expressions (innate) but culture shapes gestures (learned).',
    },
    'Yuki (2007)': {
      s: 'Culture affects how we read faces.',
      p: [
        '<b>Aim:</b> to see whether culture affects how people interpret facial expressions.',
        '<b>Method:</b> Japanese and American students rated emoticons and edited face photos with different combinations of happy or sad eyes and mouths.',
        '<b>Results:</b> Japanese participants focused more on the eyes; Americans focused more on the mouth.',
        '<b>Conclusion:</b> reading facial expressions is partly learned through culture.',
      ],
      more: [
        ['Evaluation', [
          'Controlled stimuli allowed fair comparison.',
          'Students only, so may not represent each culture.',
          'Emoticons are artificial faces.',
        ]],
        ['Exam-style question', [
          'Describe the results of Yuki’s study and explain what they show. [3 marks]',
          '✓ Japanese participants focused more on the eyes; Americans focused more on the mouth (1+1)',
          '✓ So reading facial expressions is partly learned through culture (1)',
        ]],
        ['Common mistakes', [
          'Swapping the cultures: Japanese participants used the eyes; Americans used the mouth.',
        ]],
      ],
      figs: [
        ['', 'p-yuki', 'Eyes or mouth?'],
      ],
      g9: 'Be ready to explain why: in Japan, people may control their mouths to hide emotion, so the eyes are a more reliable cue.',
    },
  });

  /* ============ Paper 2C: Brain and neuropsychology ============ */
  add('pbrain', {

    /* ---- The nervous system ---- */
    'Central and peripheral nervous systems': {
      s: 'The nervous system carries messages around the body.',
      p: [
        '<b>Central nervous system (CNS):</b> the brain and spinal cord; processes information and makes decisions.',
        '<b>Peripheral nervous system (PNS):</b> all nerves outside the CNS; carries messages to and from it.',
        '<b>Somatic nervous system:</b> part of the PNS; controls voluntary movement and carries sensory information.',
        '<b>Autonomic nervous system:</b> part of the PNS; controls automatic functions such as heart rate and digestion.',
        'Peripheral nervous system (PNS): all the nerves outside the CNS, divided into the somatic nervous system (voluntary movement and sensory information) and the autonomic nervous system (involuntary functions such as heart rate and digestion).',
      ],
      more: [
        ['Exam-style question', [
          'Outline the difference between the somatic and autonomic nervous systems. [2 marks]',
          '✓ Somatic: controls voluntary movement and carries information from the senses (1)',
          '✓ Autonomic: controls automatic functions such as heart rate and digestion (1)',
        ]],
        ['Common mistakes', [
          'Putting the spinal cord in the peripheral nervous system: it is part of the CNS.',
        ]],
      ],
      figs: [
        ['', 'p-nervous', 'The divisions of the nervous system.'],
      ],
      g9: 'The CNS (brain and spinal cord) processes information; the PNS sends information between the CNS and the body. The autonomic nervous system controls fight or flight.',
    },
    'The autonomic nervous system and fight or flight': {
      s: 'How the body reacts to a threat.',
      p: [
        '<b>Sympathetic branch:</b> prepares the body for action (fight or flight).',
        '<b>Parasympathetic branch:</b> calms the body down again (rest and digest).',
        'Under threat, the adrenal glands release adrenaline.',
        'Effects: faster heart rate and breathing, wider pupils, sweating, slower digestion.',
        'The sympathetic branch prepares the body for action (fight or flight); the parasympathetic branch calms it (rest and digest).',
        'Fight or flight: the hypothalamus triggers the sympathetic branch; the adrenal medulla releases adrenaline; heart rate and breathing increase, pupils dilate, digestion slows, glucose is released for energy.',
        'Useful for real dangers but can be harmful if triggered by everyday stress for long periods.',
      ],
      more: [
        ['Exam-style question', [
          'Sam hears a loud bang at night. Explain the changes in his body, using your knowledge of the fight or flight response. [4 marks]',
          '✓ The hypothalamus activates the sympathetic branch of the autonomic nervous system (1)',
          '✓ The adrenal glands release adrenaline (1)',
          '✓ Sam’s heart rate and breathing increase and his pupils dilate, preparing him to act (1)',
          '✓ Once the threat has passed, the parasympathetic branch calms his body (1)',
        ]],
        ['Common mistakes', [
          'Swapping sympathetic (fight or flight) and parasympathetic (rest and digest).',
        ]],
      ],
      figs: [
        ['', 'p-fight-flight', 'The fight or flight response.'],
      ],
      g9: 'Fight or flight helped with physical dangers, but modern stressors such as exams trigger it too, and long-term activation can harm health.',
    },
    'The James-Lange theory of emotion': {
      s: 'Emotion comes after the body’s physical response.',
      p: [
        'Sequence: event → physical arousal → the brain interprets the arousal → emotion.',
        'Example: we see a bear, we tremble, and then we feel afraid because we are trembling.',
        '<b>James-Lange theory:</b> emotion is the result of physiological arousal; the brain labels the body’s changes as an emotion.',
        '<b>Role of the sympathetic nervous system:</b> the event triggers the sympathetic nervous system (via the hypothalamus), causing changes such as faster heart rate and sweating.',
        '<b>Key prediction:</b> if there is no physical change, there is no emotion.',
      ],
      more: [
        ['Evaluation', [
          'Weakness: similar arousal occurs in different emotions, so arousal alone cannot tell us which emotion we feel.',
          'Weakness: people with spinal cord injuries, who feel less arousal, still experience emotions.',
        ]],
        ['Exam-style question', [
          'Describe the James-Lange theory of emotion and give one criticism. [4 marks]',
          '✓ An event causes physical arousal (1)',
          '✓ The brain notices the arousal, and the emotion follows, e.g. we tremble, then feel afraid (1+1)',
          '✓ Criticism: similar arousal happens in different emotions, so arousal alone cannot tell us which emotion we feel (1)',
        ]],
        ['Common mistakes', [
          'Writing the sequence the common-sense way round (emotion first): James-Lange says arousal comes first.',
        ]],
      ],
      figs: [
        ['', 'p-james-lange', 'The sequence in the James-Lange theory.'],
      ],
      g9: 'Physiological arousal comes first, then the emotion. Evaluate: it doesn’t explain how different emotions feel distinct when arousal is similar.',
    },

    /* ---- Neurons ---- */
    'Neuron structure and function': {
      s: 'Neurons are cells that carry electrical messages.',
      p: [
        '<b>Sensory neuron:</b> carries messages from the senses to the CNS.',
        '<b>Relay neuron:</b> connects sensory and motor neurons within the CNS.',
        '<b>Motor neuron:</b> carries messages from the CNS to muscles and glands.',
        '<b>Dendrites:</b> receive signals from other neurons.',
        '<b>Axon:</b> carries the impulse away from the cell body.',
        '<b>Myelin sheath:</b> insulates the axon and speeds up the impulse.',
        '<b>Axon terminals:</b> pass the signal to the next neuron.',
        'Structure: cell body (nucleus), dendrites (receive signals), axon (carries the impulse), myelin sheath (speeds up the impulse), axon terminals.',
        'Sensory neurons carry impulses from receptors to the CNS; relay neurons connect neurons within the CNS; motor neurons carry impulses from the CNS to muscles and glands.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the function of a motor neuron and a sensory neuron. [2 marks]',
          '✓ Sensory neurons carry messages from the senses (receptors) to the CNS (1)',
          '✓ Motor neurons carry messages from the CNS to muscles and glands (1)',
        ]],
        ['Common mistakes', [
          'Saying the myelin sheath carries the impulse: it insulates the axon and speeds the impulse up.',
        ]],
      ],
      figs: [
        ['', 'p-neuron', 'The structure of a neuron.'],
        ['', 'p-neuron-types', 'The three types of neuron.'],
      ],
      g9: 'Sensory, relay and motor neurons. At the synapse, neurotransmitters cross the gap; they can be excitatory or inhibitory.',
    },
    'Synaptic transmission': {
      s: 'How a signal passes from one neuron to the next.',
      p: [
        '<b>Synapse:</b> the gap between two neurons.',
        'An electrical impulse travels down the axon to the terminal.',
        'Vesicles release neurotransmitters into the gap.',
        'Neurotransmitters bind to receptors on the next neuron.',
        '<b>Excitation:</b> makes the next neuron more likely to fire.',
        '<b>Inhibition:</b> makes the next neuron less likely to fire.',
      ],
      more: [
        ['Evaluation', [
          '<b>Application:</b> many drugs work at the synapse — SSRIs, for example, keep serotonin in the gap for longer.',
        ]],
        ['Exam-style question', [
          'Explain the process of synaptic transmission. [4 marks]',
          '✓ An electrical impulse travels down the axon to the axon terminal (1)',
          '✓ Vesicles release neurotransmitters into the synapse (1)',
          '✓ Neurotransmitters cross the gap and bind to receptors on the next neuron (1)',
          '✓ This is excitatory (makes the next neuron more likely to fire) or inhibitory (less likely) (1)',
        ]],
        ['Common mistakes', [
          'Saying the electrical impulse jumps the gap: it is carried across by chemical neurotransmitters.',
        ]],
      ],
      figs: [
        ['', 'p-synapse', 'Synaptic transmission.'],
      ],
      g9: 'Signals are electrical within a neuron but chemical between neurons. Saying both shows full understanding.',
    },
    'Hebb’s theory of learning': {
      s: 'Learning physically changes the brain.',
      p: [
        'When neurons fire together repeatedly, their connection grows stronger.',
        '<b>Cell assemblies:</b> groups of neurons that fire together and represent what has been learned.',
        'The brain is plastic: it changes with experience.',
        'Explains why practice improves skills and memory.',
      ],
      more: [
        ['Evaluation', [
          '<b>Strength:</b> supported by evidence of neuroplasticity, e.g. London taxi drivers having a larger hippocampus (Maguire, 2000).',
          '<b>Weakness:</b> it is hard to observe cell assemblies directly in humans, and the theory is reductionist — it explains learning only at the level of neurons.',
        ]],
        ['In the Named Studies tab', [
          'A full write-up of this theory, with flashcards and a 9-mark question, is in Psychology › Named Studies.',
        ]],
        ['Exam-style question', [
          'Explain how Hebb’s theory accounts for learning. [3 marks]',
          '✓ When neurons fire together repeatedly, the connections between them become stronger (1)',
          '✓ This forms cell assemblies, groups of neurons that represent what has been learned (1)',
          '✓ The brain is plastic, so practice physically changes it, making a skill or memory easier to use (1)',
        ]],
        ['Common mistakes', [
          'Describing Hebb as an educational theory like Dweck’s: it is about neurons and brain plasticity.',
        ]],
      ],
      g9: 'Link to revision: repeated retrieval strengthens the same pathways, a biological reason active recall works.',
    },

    /* ---- The brain ---- */
    'The four lobes and the cerebellum': {
      s: 'The main parts of the brain and what they do.',
      p: [
        '<b>Frontal lobe:</b> thinking, planning, decisions and voluntary movement.',
        '<b>Parietal lobe:</b> touch and body sensations.',
        '<b>Occipital lobe:</b> vision.',
        '<b>Temporal lobe:</b> hearing and memory.',
        '<b>Cerebellum:</b> coordination and balance.',
        'Each hemisphere controls the opposite side of the body.',
        'Frontal lobe: thinking, planning, decision-making, personality; contains the motor area and Broca’s area (speech production).',
        'Temporal lobe: auditory area (hearing), memory; contains Wernicke’s area (understanding language).',
        'Parietal lobe: somatosensory area (touch, temperature, pain).',
        'Occipital lobe: visual area.',
        'Cerebellum: coordination, balance and motor skills.',
      ],
      more: [
        ['Exam-style question', [
          'Identify the lobe responsible for each function: (a) vision; (b) hearing; (c) touch; (d) planning and decisions. [4 marks]',
          '✓ (a) occipital (1)',
          '✓ (b) temporal (1)',
          '✓ (c) parietal (1)',
          '✓ (d) frontal (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the parietal (touch) and the occipital (vision) lobes.',
        ]],
      ],
      figs: [
        ['', 'p-lobes', 'The four lobes and the cerebellum.'],
      ],
      g9: 'Frontal (thinking, planning, motor), parietal (touch), occipital (vision), temporal (hearing and memory); cerebellum (coordination and balance).',
    },
    'Localisation of function': {
      s: 'Specific areas of the brain have specific jobs.',
      p: [
        '<b>Motor area:</b> in the frontal lobe; controls voluntary movement.',
        '<b>Somatosensory area:</b> in the parietal lobe; processes touch.',
        '<b>Visual area:</b> in the occipital lobe.',
        '<b>Auditory area:</b> in the temporal lobe.',
        '<b>Broca’s area:</b> left frontal lobe; produces speech. Damage causes slow, effortful speech.',
        '<b>Wernicke’s area:</b> left temporal lobe; understands language. Damage causes fluent but meaningless speech.',
        'Specific areas of the brain have specific functions: motor area (frontal), somatosensory area (parietal), visual area (occipital), auditory area (temporal), language areas (Broca’s and Wernicke’s, usually in the left hemisphere).',
        'Evidence: Broca’s patient “Tan” could understand but not produce speech after damage to the left frontal lobe; brain scans show activity in specific areas during tasks.',
        'Plasticity means other areas can sometimes take over after damage.',
      ],
      more: [
        ['Exam-style question', [
          'Explain what is meant by localisation of function, using one example. [3 marks]',
          '✓ Specific areas of the brain are responsible for specific functions (1)',
          '✓ e.g. Broca’s area in the left frontal lobe controls speech production (1)',
          '✓ Damage to it causes slow, effortful speech, while understanding stays intact (1)',
        ]],
        ['Common mistakes', [
          'Swapping Broca’s area (producing speech) and Wernicke’s area (understanding language).',
        ]],
      ],
      figs: [
        ['', 'p-localisation', 'Brain areas and their functions.'],
      ],
      g9: 'Specific areas control specific functions. Evaluate: brain plasticity shows that functions can move after damage.',
    },
    'Penfield’s study of the interpretive cortex': {
      s: 'Stimulating the brain during surgery revealed where some functions are.',
      p: [
        '<b>Aim:</b> to map brain function while treating patients with epilepsy.',
        '<b>Method:</b> patients stayed awake during brain surgery while Penfield stimulated parts of the cortex with a weak electric current and noted what they reported.',
        '<b>Results:</b> stimulating the temporal lobes sometimes triggered vivid memories or experiences, such as hearing music.',
        '<b>Conclusion:</b> the temporal lobe contains an “interpretive cortex” involved in memory and interpreting experience.',
      ],
      more: [
        ['Evaluation', [
          'Direct evidence from living brains.',
          'Patients had epilepsy, so their brains may not be typical.',
          'Only some patients reported these experiences, and they may have been imagined.',
        ]],
        ['Exam-style question', [
          'Evaluate Penfield’s study of the interpretive cortex. [4 marks]',
          '✓ Strength: direct evidence from stimulating living, conscious brains (1+1)',
          '✓ Weakness: patients had epilepsy, so their brains may not be typical (1)',
          '✓ Weakness: only some patients reported experiences, and these may have been imagined rather than real memories (1)',
        ]],
        ['Common mistakes', [
          'Saying Penfield studied healthy volunteers: his patients were having surgery for epilepsy.',
        ]],
      ],
      g9: 'Electrical stimulation of the temporal lobe triggered memories. Evaluate: epileptic patients may not be representative.',
    },

    /* ---- Cognitive neuroscience ---- */
    'Brain scanning: CT, PET and fMRI': {
      s: 'Cognitive neuroscience links brain structures to mental processes, often using scans.',
      p: [
        '<b>CT scan:</b> X-rays show brain structure; quick, but uses radiation and shows no activity.',
        '<b>PET scan:</b> a radioactive tracer shows brain activity; shows function, but is invasive.',
        '<b>fMRI scan:</b> changes in blood oxygen show active areas; no radiation and detailed, but expensive and you must keep still.',
        'CT: X-rays from many angles create a detailed structural image; shows tumours and damage; quick but exposes patients to radiation and shows structure not activity.',
        'PET: a radioactive tracer shows active areas (where glucose is used); shows function, but is invasive, expensive and the image is less detailed.',
      ],
      more: [
        ['Exam-style question', [
          'Explain one advantage of fMRI over PET scanning. [2 marks]',
          '✓ fMRI does not use radiation (1)',
          '✓ So it is safer and can be repeated; it also gives a more detailed image (1)',
        ]],
        ['Common mistakes', [
          'Saying CT shows brain activity: it shows structure only.',
        ]],
      ],
      figs: [
        ['', 'p-scans', 'CT, PET and fMRI compared.'],
      ],
      g9: 'CT shows structure; PET and fMRI show activity. fMRI has no radiation and good spatial resolution.',
    },
    'Tulving’s gold memory study (1989)': {
      s: 'Different types of memory use different brain areas.',
      p: [
        '<b>Aim:</b> to see whether episodic and semantic memories use different brain areas.',
        '<b>Method:</b> six participants, including Tulving, were injected with a small dose of radioactive gold and thought about either personal events or facts while blood flow was scanned.',
        '<b>Results:</b> episodic memories produced more activity at the front of the brain; semantic memories more at the back. This was clear in three of the six.',
        '<b>Conclusion:</b> episodic and semantic memories are linked to different areas.',
      ],
      more: [
        ['Evaluation', [
          'Objective scanning evidence.',
          'Very small sample, and only half showed the pattern.',
          'Episodic and semantic memories overlap, so it is hard to think of one alone.',
        ]],
        ['Exam-style question', [
          'Describe the procedure and findings of Tulving’s gold memory study. [4 marks]',
          '✓ Six participants, including Tulving, were injected with a small dose of radioactive gold (1)',
          '✓ They thought about personal events (episodic) or facts (semantic) while blood flow was measured (1)',
          '✓ Episodic memories produced more activity at the front of the brain; semantic memories more at the back (1)',
          '✓ The pattern was clear in only three of the six participants (1)',
        ]],
        ['Common mistakes', [
          'Claiming it proves memories are stored in different places: the sample was tiny and only half showed the pattern.',
        ]],
      ],
      figs: [
        ['', 'p-tulving', 'Tulving’s findings.'],
      ],
      g9: 'Episodic memories showed more activity in the frontal lobe; semantic memories in the back of the brain. Evaluate: a very small sample (Tulving and his colleagues).',
    },
    'Neurological damage': {
      s: 'Damage to the brain affects the functions of that area.',
      p: [
        '<b>Stroke:</b> blood supply to part of the brain is blocked or a vessel bursts, so neurons die.',
        '<b>Motor effects:</b> damage to the motor area can cause weakness or paralysis on the opposite side of the body.',
        '<b>Visual effects:</b> damage to the visual area can cause loss of part of the field of vision.',
        'Damage to Broca’s or Wernicke’s area affects speaking or understanding.',
        'Some function can recover with rehabilitation, because the brain is plastic.',
        'Stroke: a blockage or bleed cuts off blood supply to part of the brain, killing neurons; effects depend on the area (paralysis on the opposite side of the body, speech problems).',
        'Brain injury: e.g. to the frontal lobe can change personality and behaviour (Phineas Gage, 1848).',
        'Damage to the motor area affects movement; to Broca’s area affects speech production.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the effects of a stroke on motor abilities. [3 marks]',
          '✓ A stroke blocks or bursts a blood vessel, so neurons in part of the brain die (1)',
          '✓ If the motor area is damaged, movement is affected (1)',
          '✓ Weakness or paralysis appears on the opposite side of the body, because each hemisphere controls the opposite side (1)',
        ]],
        ['Common mistakes', [
          'Saying damage to the left motor area paralyses the left side: it affects the right side.',
        ]],
      ],
      figs: [
        ['', 'p-localisation', 'What damage to each area causes.'],
      ],
      g9: 'Strokes and injuries can damage motor and visual areas, affecting behaviour. Use examples to explain the effects.',
    },
  });

  /* ============ Paper 2D: Psychological problems ============ */
  add('pprob', {

    /* ---- Mental health ---- */
    'Characteristics of mental health': {
      s: 'Mental health is emotional and psychological wellbeing. Jahoda (1958) listed its signs.',
      p: [
        '<b>Positive self-attitude:</b> good self-esteem and a clear sense of identity.',
        '<b>Self-actualisation:</b> reaching your potential.',
        '<b>Resistance to stress:</b> coping with pressure.',
        '<b>Autonomy:</b> independence and making your own decisions.',
        '<b>Accurate perception of reality:</b> seeing the world as it is.',
        '<b>Environmental mastery:</b> coping with daily life and relationships.',
        'Characteristics of good mental health: positive engagement with society, effective coping with challenges, positive self-esteem, independence, good relationships.',
        'Cultural variations: beliefs about mental health differ between cultures; some see symptoms as spiritual or physical, which affects whether people seek help.',
      ],
      more: [
        ['Exam-style question', [
          'Outline two characteristics of good mental health. [2 marks]',
          '✓ e.g. positive self-esteem and a clear sense of identity (1)',
          '✓ e.g. coping with stress, independence, accurate view of reality, good relationships (1)',
        ]],
        ['Common mistakes', [
          'Thinking mental health only means the absence of illness: it includes positive wellbeing.',
        ]],
      ],
      figs: [
        ['', 'p-mental-health', 'Mental health: characteristics, incidence and effects.'],
      ],
      g9: 'Mental health includes positive self-attitude, personal growth, autonomy, accurate perception of reality, resistance to stress and environmental mastery (Jahoda).',
    },
    'Incidence over time': {
      s: 'Reported rates of mental health problems have risen.',
      p: [
        'Greater awareness and less stigma mean more people seek help.',
        'Better diagnosis identifies more cases.',
        'Some argue real rates have also risen, linked to stress, social media and money worries.',
        '<b>Incidence:</b> the number of new cases in a population over a period of time.',
        'Reported rises may reflect better recognition and less stigma as well as, or instead of, a real increase: this is a common evaluation point.',
      ],
      more: [
        ['Exam-style question', [
          'Suggest two reasons why the number of people diagnosed with mental health problems has increased. [2 marks]',
          '✓ Less stigma, so more people seek help (1)',
          '✓ Better awareness and diagnosis; or more stressors such as social media and money worries (1)',
        ]],
        ['Common mistakes', [
          'Assuming a rise in diagnoses must mean more people are ill.',
        ]],
      ],
      g9: 'Distinguish a real rise from a rise in reporting: this is an evaluation point examiners reward.',
    },
    'Effects on individuals and society': {
      s: 'Mental health problems affect people and communities.',
      p: [
        '<b>Individuals:</b> relationships, work, education and physical health can suffer.',
        '<b>Society:</b> costs to the NHS, lost working days and benefit payments.',
        'People may also face stigma and discrimination.',
        'Individual: damage to relationships, difficulty coping with day-to-day life (work, education), negative impact on physical wellbeing (poor sleep, diet).',
        'Society: need for more social care, increased crime rates (linked to some untreated conditions and substance misuse), implications for the economy (lost working days, NHS costs).',
      ],
      more: [
        ['Exam-style question', [
          'Explain one effect of mental health problems on individuals and one on society. [4 marks]',
          '✓ Individual: e.g. damaged relationships or difficulty working (1), leading to isolation or lost income (1)',
          '✓ Society: e.g. costs to the NHS and lost working days (1), which affect the economy (1)',
        ]],
        ['Common mistakes', [
          'Giving two individual effects when the question asks for one of each.',
        ]],
      ],
      figs: [
        ['', 'p-mental-health', 'Effects on individuals and society.'],
      ],
      g9: 'Mental health problems affect relationships, work and wellbeing, and cost society money through treatment and lost productivity.',
    },
    'Changing social attitudes': {
      s: 'Attitudes to mental health have become more open.',
      p: [
        'Campaigns and public figures speaking out have reduced stigma.',
        'Mental health is discussed more openly in schools and workplaces.',
        'Stigma still exists, especially around some conditions.',
        'Increased challenges of modern living (isolation, social media, financial pressure) may increase problems; greater recognition and less stigma (campaigns such as Time to Change) mean more people seek help.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why attitudes to mental health have changed. [3 marks]',
          '✓ Campaigns have reduced stigma (1)',
          '✓ Public figures talking openly make it more acceptable to seek help (1)',
          '✓ It is discussed more in schools and workplaces (1)',
        ]],
        ['Common mistakes', [
          'Saying stigma has gone completely: it still exists, especially around some conditions.',
        ]],
      ],
      g9: 'Reduced stigma and more awareness have increased the number of people seeking help.',
    },

    /* ---- Clinical depression ---- */
    'Characteristics and diagnosis': {
      s: 'Clinical depression is a lasting low mood that affects daily life.',
      p: [
        '<b>Unipolar depression:</b> persistent low mood without episodes of mania.',
        '<b>Bipolar depression:</b> periods of depression alternating with mania (very high mood and energy).',
        '<b>ICD:</b> the International Classification of Diseases, used to diagnose depression.',
        'Key symptoms include low mood, loss of interest and lack of energy, lasting at least two weeks.',
        'Other symptoms include poor concentration, low confidence, guilt, and changes in sleep and appetite.',
        'Unipolar depression: persistent low mood. Bipolar depression: periods of depression alternating with mania (high mood, energy). Sadness: a normal, short-lived response to events.',
        'ICD diagnosis of unipolar depression: number and severity of symptoms over at least two weeks, including low mood, reduced energy, changes in sleep and appetite, decreased self-confidence.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the difference between unipolar and bipolar depression. [2 marks]',
          '✓ Unipolar: persistent low mood without episodes of mania (1)',
          '✓ Bipolar: periods of depression alternating with mania (very high mood and energy) (1)',
          'Outline how clinical depression is diagnosed using the ICD. [3 marks]',
          '✓ Key symptoms: low mood, loss of interest and lack of energy (1)',
          '✓ Symptoms must last at least two weeks (1)',
          '✓ The number and severity of symptoms decide whether it is mild, moderate or severe (1)',
        ]],
        ['Common mistakes', [
          'Confusing depression with sadness: sadness is a normal, short-lived response to events.',
        ]],
      ],
      figs: [
        ['', 'p-depression', 'Unipolar and bipolar depression.'],
      ],
      g9: 'Diagnosis uses the ICD (International Classification of Diseases); symptoms must last at least two weeks for depression.',
    },
    'Biological explanation: serotonin': {
      s: 'Depression is linked to brain chemistry: a nature explanation.',
      p: [
        'Depression is linked to low levels of the neurotransmitter serotonin, which helps regulate mood.',
        'Genes may make some people more vulnerable.',
        '<b>Serotonin:</b> a neurotransmitter that carries messages across synapses and helps regulate mood, sleep and appetite.',
        '<b>SSRIs:</b> antidepressants (e.g. fluoxetine) that block the reuptake of serotonin, so more stays in the synapse.',
        '<b>Nature explanation:</b> depression is explained by biological factors (brain chemistry, genes) rather than experience.',
      ],
      more: [
        ['Evaluation', [
          'Supported by antidepressants that raise serotonin helping many people.',
          'Weakness: antidepressants take weeks to work even though serotonin rises quickly, so it is unlikely to be the whole story.',
        ]],
        ['Exam-style question', [
          'Evaluate the biological explanation of depression. [4 marks]',
          '✓ Strength: SSRIs, which raise serotonin, help many people, supporting a role for serotonin (1+1)',
          '✓ Weakness: SSRIs raise serotonin within hours but take weeks to work, so low serotonin is unlikely to be the whole cause (1)',
          '✓ Weakness: reductionist; ignores thinking and life events (1)',
        ]],
        ['Common mistakes', [
          'Saying low serotonin has been proven to cause depression: the link is not that simple.',
        ]],
      ],
      figs: [
        ['', 'p-explanations', 'Biological and psychological explanations.'],
      ],
      g9: 'Low serotonin is linked to depression. Evaluate: correlation, not causation.',
    },
    'Psychological explanation: negative schemas and attribution': {
      s: 'Depression comes from faulty, negative thinking: a nurture explanation.',
      p: [
        '<b>Negative schemas:</b> negative beliefs about yourself, the world and the future, often formed in childhood.',
        '<b>Attributional style:</b> how we explain events; depressed people tend to blame themselves, expect bad things to last and to affect everything.',
        '<b>Negative triad (Beck):</b> negative views of the self, the world and the future.',
        '<b>Internal, stable, global attributions:</b> blaming yourself (internal), expecting it to last (stable) and to affect everything (global).',
        '<b>Nurture explanation:</b> depression is explained by learned ways of thinking rather than biology.',
      ],
      more: [
        ['Evaluation', [
          'Strength: leads to an effective therapy, CBT.',
          'Weakness: unclear whether negative thinking causes depression or depression causes negative thinking.',
        ]],
        ['Exam-style question', [
          'Explain how negative schemas may lead to depression. [3 marks]',
          '✓ Negative schemas are negative beliefs about the self, the world and the future, often formed in childhood (1)',
          '✓ They make people interpret events negatively (1)',
          '✓ With a negative attributional style (blaming yourself; expecting bad things to last and spread), low mood persists (1)',
        ]],
        ['Common mistakes', [
          'Forgetting the cause-and-effect problem: negative thinking could be a result of depression rather than its cause.',
        ]],
      ],
      figs: [
        ['', 'p-explanations', 'Biological and psychological explanations.'],
      ],
      g9: 'Beck’s negative triad and Seligman’s learned helplessness explain depression. Evaluate: these explain maintenance more than cause.',
    },
    'Antidepressants': {
      s: 'Drugs that change brain chemistry.',
      p: [
        '<b>SSRIs:</b> the most common antidepressants; they increase the serotonin available at the synapse.',
        'They usually take a few weeks to work.',
        'SSRIs (e.g. fluoxetine/Prozac) block the reuptake of serotonin, increasing its level in the synapse.',
        'Strengths: cheap, easy to take, effective for many. Weaknesses: side effects (nausea, weight change), take weeks to work, don’t treat the cause, relapse when stopped.',
        'A reductionist approach: treats depression as a chemical imbalance.',
      ],
      more: [
        ['Evaluation', [
          'Strength: easy to take and effective for many people.',
          'Weakness: side effects such as nausea.',
          'Weakness: treat symptoms, not causes, so relapse is possible when stopped.',
        ]],
        ['Exam-style question', [
          'Explain how SSRIs are used to treat depression. [3 marks]',
          '✓ SSRIs block the reuptake of serotonin into the neuron that released it (1)',
          '✓ So more serotonin stays in the synapse to stimulate the next neuron (1)',
          '✓ Mood usually improves after a few weeks (1)',
        ]],
        ['Common mistakes', [
          'Saying SSRIs make more serotonin: they stop it being reabsorbed.',
        ]],
      ],
      figs: [
        ['', 'p-ssri', 'How SSRIs work.'],
        ['', 'p-treatments', 'Treatments compared.'],
      ],
      g9: 'SSRIs increase serotonin. Evaluate: effective for many but side effects and they don’t address the cause.',
    },
    'Cognitive behavioural therapy': {
      s: 'A talking therapy that changes thinking and behaviour.',
      p: [
        '<b>CBT:</b> the therapist helps the client spot negative thoughts and test them against reality.',
        'Homework tasks practise new ways of thinking and behaving.',
        'CBT identifies and challenges negative thoughts and replaces them with more rational ones; behavioural activation encourages positive activities; homework tasks.',
        'Strengths: tackles the cause (thinking), long-lasting, no side effects (Wiles et al.). Weaknesses: takes time and effort, needs motivation, not suitable for everyone with severe depression.',
        'A more holistic approach, especially combined with medication.',
      ],
      more: [
        ['Evaluation', [
          'Strength: tackles causes and teaches skills, so relapse is less likely.',
          'Weakness: needs time and motivation.',
        ]],
        ['Exam-style question', [
          'Compare antidepressants and CBT as treatments for depression. [6 marks]',
          '✓ Antidepressants change brain chemistry, whereas CBT changes thinking and behaviour',
          '✓ Antidepressants are quick and easy to give, whereas CBT needs time, effort and motivation',
          '✓ Antidepressants can cause side effects such as nausea; CBT has none',
          '✓ CBT tackles the cause, so relapse is less likely; with drugs, relapse is common when they stop',
          '✓ Wiles et al: adding CBT helped people who had not responded to drugs alone',
          '✓ Level 3 (5–6): clear comparisons with linking words, using evidence',
        ]],
        ['Common mistakes', [
          'Describing each treatment separately without comparing them.',
        ]],
      ],
      figs: [
        ['', 'p-cbt', 'The CBT cycle.'],
        ['', 'p-treatments', 'Treatments compared.'],
      ],
      g9: 'CBT challenges negative thoughts and changes behaviour. Evaluate: effective, but needs motivation and time.',
    },
    'Wiles et al (2013)': {
      s: 'CBT helps people whose depression has not improved with medication.',
      p: [
        '<b>Aim:</b> to see whether adding CBT helps patients who have not responded to antidepressants.',
        '<b>Method:</b> 469 patients were split into usual care, or usual care plus CBT; symptoms were measured after six months.',
        '<b>Results:</b> 46% of the CBT group improved by at least half, compared with 22% of the usual-care group.',
        '<b>Conclusion:</b> CBT plus medication works better than medication alone.',
      ],
      more: [
        ['Evaluation', [
          'Large sample and random allocation.',
          'Relies on self-report questionnaires.',
        ]],
        ['Exam-style question', [
          'Describe the findings of Wiles et al (2013) and explain what they show. [3 marks]',
          '✓ 46% of those given CBT plus usual care improved by at least half, compared with 22% with usual care alone (1+1)',
          '✓ So CBT plus medication is more effective than medication alone for people who had not responded to it (1)',
        ]],
        ['Common mistakes', [
          'Saying Wiles compared CBT with no treatment: both groups continued their usual care, including antidepressants.',
        ]],
      ],
      figs: [
        ['', 'p-wiles', 'Wiles’ results.'],
      ],
      g9: 'Adding CBT to antidepressants was more effective than antidepressants alone. Evaluate: large sample but self-report measures.',
    },

    /* ---- Addiction ---- */
    'Characteristics of addiction': {
      s: 'Addiction is a dependence on a substance or activity.',
      p: [
        '<b>Substance misuse:</b> using a substance in a way it is not intended, such as more than prescribed.',
        '<b>Substance abuse:</b> use that harms health, work or relationships.',
        '<b>Tolerance:</b> needing more to get the same effect.',
        '<b>Withdrawal:</b> unpleasant symptoms when stopping.',
        'The ICD also lists strong cravings, losing control over use, neglecting other activities, and carrying on despite harm.',
        'Addiction (dependence) differs from substance misuse/abuse: misuse is harmful use without dependence.',
        'ICD dependence syndrome: a strong desire to use the substance despite harmful consequences; difficulty controlling use; a higher priority given to the substance than to other activities or obligations; tolerance and withdrawal.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the difference between substance misuse and addiction. [2 marks]',
          '✓ Substance misuse is using a substance in a way it is not intended, or harmfully, without dependence (1)',
          '✓ Addiction (dependence) includes strong cravings, loss of control, tolerance and withdrawal (1)',
        ]],
        ['Common mistakes', [
          'Confusing tolerance (needing more for the same effect) with withdrawal (symptoms when stopping).',
        ]],
      ],
      figs: [
        ['', 'p-addiction', 'Key terms for addiction.'],
      ],
      g9: 'Addiction involves dependence, tolerance and withdrawal. ICD criteria include strong desire, difficulty controlling use and continued use despite harm.',
    },
    'Biological explanation: genetics': {
      s: 'Some people inherit a vulnerability to addiction.',
      p: [
        'Twin and family studies show addiction runs in families.',
        'Genes raise the risk; environment then triggers it.',
        '<b>Kaij (1960):</b> 174 Swedish male twin pairs, at least one of each an alcohol abuser; concordance was 54% for identical (MZ) twins and 28% for non-identical (DZ) twins.',
        '<b>Concordance rate:</b> the percentage of twin pairs who both have the characteristic.',
        '<b>Vulnerability:</b> genes raise the risk of addiction but do not make it certain, so environmental factors must also play a part.',
      ],
      more: [
        ['Evaluation', [
          'Supported by Kaij’s twin study.',
          'Weakness: families share environments too, so genes and upbringing are hard to separate.',
        ]],
        ['Exam-style question', [
          'Explain how twin studies are used to investigate the role of genes in addiction. [3 marks]',
          '✓ Compare identical (MZ) twins, who share 100% of their genes, with non-identical (DZ) twins, who share about 50% (1)',
          '✓ If MZ twins have a higher concordance rate, genes are likely to play a part (1)',
          '✓ Kaij found 54% concordance for MZ twins and 28% for DZ twins (1)',
        ]],
        ['Common mistakes', [
          'Saying genes alone cause addiction: concordance for MZ twins is not 100%, so environment matters too.',
        ]],
      ],
      figs: [
        ['', 'p-explanations', 'Biological and psychological explanations.'],
      ],
      g9: 'Twin and adoption studies (e.g. Kaij) suggest a genetic predisposition. Evaluate: environmental factors also play a role.',
    },
    'Psychological explanation: peer influence': {
      s: 'Friends shape whether we start using substances.',
      p: [
        '<b>Social learning theory:</b> people observe and imitate role models, especially when they see them rewarded.',
        '<b>Peer pressure:</b> wanting to fit in can lead to trying substances.',
        'Group norms can make substance use seem normal.',
      ],
      more: [
        ['Evaluation', [
          'Explains why use often starts in the teens with friends.',
          'Does not explain why only some people in a group become addicted.',
        ]],
        ['Exam-style question', [
          'Explain how peer influence can lead to addiction. Refer to social learning theory. [4 marks]',
          '✓ People observe and imitate role models such as friends (1)',
          '✓ If they see peers rewarded (e.g. fitting in, having fun), they are more likely to copy (vicarious reinforcement) (1)',
          '✓ Wanting to belong creates pressure to try substances (1)',
          '✓ Group norms make use seem normal, so it continues (1)',
        ]],
        ['Common mistakes', [
          'Forgetting to explain why only some people in a peer group become addicted.',
        ]],
      ],
      figs: [
        ['', 'p-explanations', 'Biological and psychological explanations.'],
      ],
      g9: 'Peer pressure and social learning increase the risk of addiction. Evaluate: not everyone influenced by peers becomes addicted.',
    },
    'Kaij (1960)': {
      s: 'A twin study of alcohol abuse in Sweden.',
      p: [
        '<b>Aim:</b> to see whether alcohol abuse has a genetic basis.',
        '<b>Method:</b> male twin pairs, at least one of whom was registered for alcohol abuse, were classed as identical (MZ) or non-identical (DZ).',
        '<b>Results:</b> concordance was 54% for MZ twins and 28% for DZ twins.',
        '<b>Conclusion:</b> genes play a part in alcohol abuse, but not the whole part.',
        '<b>Concordance rate:</b> how often both twins share a characteristic.',
      ],
      more: [
        ['Evaluation', [
          'Strength: twin comparison separates genetic similarity.',
          'Weakness: twins share environments, and deciding whether twins were MZ or DZ was less accurate before DNA testing.',
        ]],
        ['Exam-style question', [
          'Evaluate Kaij’s twin study of alcohol abuse. [4 marks]',
          '✓ Strength: comparing MZ and DZ twins separates the effect of shared genes (1+1)',
          '✓ Weakness: twins also share environments, so genes and upbringing are hard to separate (1)',
          '✓ Weakness: deciding whether twins were MZ or DZ was less accurate before DNA testing (1)',
        ]],
        ['Common mistakes', [
          'Writing that 54% of all twins became alcoholics: 54% is the concordance rate for MZ twins.',
        ]],
      ],
      figs: [
        ['', 'p-kaij', 'Kaij’s concordance rates.'],
      ],
      g9: 'Higher concordance for alcohol abuse in identical twins than in non-identical twins suggests a genetic link. Evaluate: twins also share an environment.',
    },
    'Aversion therapy': {
      s: 'Learning to link the addiction with something unpleasant.',
      p: [
        '<b>Aversion therapy:</b> pairing the substance with an unpleasant feeling so the person avoids it (classical conditioning).',
        'Example: a drug such as Antabuse makes the person sick if they drink alcohol.',
        'Based on classical conditioning: the addictive substance is paired with an unpleasant stimulus (e.g. alcohol with an emetic drug such as Antabuse that causes nausea), so the substance becomes associated with sickness.',
        'Strengths: can be quick and effective. Weaknesses: ethical issues (unpleasant), effects may not last outside the clinic, doesn’t address underlying causes; reductionist.',
      ],
      more: [
        ['Evaluation', [
          'Can work quickly.',
          'High drop-out rates; unpleasant and raises ethical concerns.',
          'Effects may not last outside therapy.',
        ]],
        ['Exam-style question', [
          'Explain how aversion therapy is used to treat addiction. [3 marks]',
          '✓ Based on classical conditioning (1)',
          '✓ The substance (alcohol) is paired with a drug such as Antabuse that causes sickness (1)',
          '✓ The person learns to associate alcohol with nausea, so avoids it (1)',
        ]],
        ['Common mistakes', [
          'Calling it operant conditioning: aversion therapy uses classical conditioning (association).',
        ]],
      ],
      figs: [
        ['', 'p-aversion', 'Aversion therapy as classical conditioning.'],
      ],
      g9: 'Pairs the addictive substance with an unpleasant stimulus. Evaluate: ethical concerns and relapse.',
    },
    'Self-management programmes': {
      s: 'The person takes control of their own recovery.',
      p: [
        '<b>Twelve-step programmes:</b> such as Alcoholics Anonymous, where members admit the problem and support each other.',
        'Self-help books and apps are other forms.',
        'Self-help groups and 12-step programmes (e.g. Alcoholics Anonymous): admitting the problem, peer support, sponsors, regular meetings.',
        'Strengths: free, supportive, available long term, holistic. Weaknesses: rely on motivation, high drop-out rates, not evidence-based for everyone.',
      ],
      more: [
        ['Evaluation', [
          'Cheap, widely available, and peer support helps.',
          'Relies on motivation; success is hard to measure because members are anonymous.',
        ]],
        ['Exam-style question', [
          'Evaluate self-management programmes, such as twelve-step groups, as a treatment for addiction. [4 marks]',
          '✓ Strength: free and widely available, with peer support (1+1)',
          '✓ Weakness: rely on motivation; high drop-out rates (1)',
          '✓ Weakness: success is hard to measure because members are anonymous (1)',
        ]],
        ['Common mistakes', [
          'Describing aversion therapy when the question asks about self-management.',
        ]],
      ],
      figs: [
        ['', 'p-treatments', 'Treatments compared.'],
      ],
      g9: 'Self-help groups and programmes like Alcoholics Anonymous provide support and structure. Evaluate: depend on motivation.',
    },
  });

  /* ============ Exam technique ============ */
  add('psx', {

    /* ---- Question types ---- */
    'Multiple-choice and short-answer questions': {
      s: 'Each section mixes quick questions with longer ones.',
      p: [
        'Read every option before choosing; some questions ask you to shade two boxes.',
        '“Identify” or “name” needs only a word or phrase.',
        'Match your answer length to the marks.',
      ],
      more: [
        ['Exam-style question', [
          'How should you answer a 2-mark “Identify” question? [Exam technique]',
          '✓ Give a word or short phrase for each mark; no explanation needed',
          '✓ Use the key term, e.g. “retroactive interference”, not a description',
        ]],
        ['Common mistakes', [
          'Writing a paragraph for a 1-mark identify question and running short of time later.',
        ]],
      ],
      g9: 'Read every option before choosing and look for keywords.',
    },
    'Extended writing': {
      s: 'Longer questions ask you to describe, evaluate or apply.',
      p: [
        'Typical tasks: describe and evaluate a study or theory, or apply it to a scenario.',
        'If there is a scenario, refer to it throughout, not just once.',
        'Make each evaluation point specific and explain why it matters.',
        'Spend a minute planning before you write.',
      ],
      more: [
        ['Exam-style question', [
          'How are 9-mark “describe and evaluate” questions usually marked? [Exam technique]',
          '✓ Level 3 (7–9): accurate, detailed knowledge; thorough, effective evaluation; clear and well organised, with correct terms',
          '✓ Level 2 (4–6): reasonable knowledge; some effective evaluation',
          '✓ Level 1 (1–3): limited knowledge; little or no evaluation',
          '✓ If the question has a scenario, you must apply your knowledge to it to reach the top level',
        ]],
        ['Common mistakes', [
          'Spending the whole answer describing, with one line of evaluation at the end.',
        ]],
      ],
      figs: [
        ['', 'p-extended', 'Planning an extended answer.'],
      ],
      g9: 'Top answers connect ideas, such as using a study to support or challenge a theory, rather than listing facts.',
    },
    'Describing and evaluating studies': {
      s: 'Learn every key study in the same five parts.',
      p: [
        'Aim, method, results, conclusion, evaluation.',
        'Evaluation angles: sample, method, ecological validity, ethics and reliability.',
        'Be specific: “40 American men” beats “a small sample”.',
      ],
      more: [
        ['How to score well', [
          'Describe: aim, procedure (sample, method, what happened), results (with numbers), conclusion.',
          'Evaluate with PEE: make the point, give evidence from the study, explain why it matters (e.g. what it means for generalising the results).',
          'The Named Studies tab has full APRC notes and 9-mark model answers for every study.',
        ]],
        ['Exam-style question', [
          'What makes an evaluation point “developed”? [Exam technique]',
          '✓ The point is named (e.g. a small sample)',
          '✓ It is linked to the study (e.g. “only 40 American men”)',
          '✓ It is explained: why it matters (e.g. the findings may not apply to women or other cultures)',
        ]],
        ['Common mistakes', [
          'Writing “the sample was small” for every study, without numbers or saying why it matters.',
        ]],
      ],
      figs: [
        ['', 'p-study-plan', 'The five parts of a study.'],
      ],
      g9: 'Use APRC (aim, procedure, results, conclusion) and evaluate strengths and weaknesses.',
    },
    'Maths and data questions': {
      s: 'Calculations appear in every section.',
      p: [
        'Expect percentages, means, ratios and fractions.',
        'Always show your workings: method marks are awarded even if the final answer is wrong.',
        'Read graph axes and table headings carefully.',
        'Check the answer makes sense.',
      ],
      more: [
        ['Exam-style question', [
          'In a study, 18 of 24 participants obeyed. Calculate the percentage who obeyed. Show your working. [2 marks]',
          '✓ 18 ÷ 24 × 100 (1)',
          '✓ = 75% (1)',
        ]],
        ['Common mistakes', [
          'Leaving answers unsimplified or forgetting the % sign.',
        ]],
      ],
      g9: 'Show your working, and check percentages and ratios.',
    },

    /* ---- Doing well ---- */
    'Command words': {
      s: 'The command word tells you what to do.',
      p: [
        '<b>Identify:</b> name or state something.',
        '<b>Outline:</b> give the main points briefly.',
        '<b>Describe:</b> give an account, without reasons.',
        '<b>Explain:</b> give reasons why.',
        '<b>Evaluate:</b> weigh strengths and weaknesses and reach a judgement.',
        '<b>Discuss:</b> describe and evaluate. <b>Calculate:</b> work out an answer; show working. <b>Compare:</b> similarities and differences, linked in the same sentence.',
      ],
      more: [
        ['Exam-style question', [
          'What is the difference between “outline” and “explain”? [Exam technique]',
          '✓ Outline: give the main points briefly, without detail (1)',
          '✓ Explain: give reasons why or how something happens (1)',
        ]],
        ['Common mistakes', [
          'Evaluating when the question only says describe: no marks for evaluation there.',
        ]],
      ],
      figs: [
        ['', 'p-command', 'Command words.'],
      ],
      g9: '“Describe” means say what; “explain” means give reasons; “evaluate” means weigh up.',
    },
    'Timing': {
      s: 'Each paper is 1 hour 45 minutes for 100 marks.',
      p: [
        'Roughly a minute per mark.',
        'About 25 minutes per section.',
        'Leave a few minutes at the end to check.',
        'Allow about 10 minutes for a 9-mark question, including a minute to plan.',
      ],
      more: [
        ['Exam-style question', [
          'How long should you spend on each section of a paper? [Exam technique]',
          '✓ About 25 minutes per 25-mark section, leaving a few minutes at the end to check',
        ]],
        ['Common mistakes', [
          'Spending too long on the first section and rushing the last.',
        ]],
      ],
      figs: [
        ['', 'p-papers', 'The two papers at a glance.'],
      ],
      g9: 'Spend about a minute per mark.',
    },
  });
})();
