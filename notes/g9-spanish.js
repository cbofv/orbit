/* The Orchard: Grade 9 insights for Spanish subtopics that did not have one (AQA 8692).
   Added by applyExtraNotes(); an existing insight is never replaced. */
(function () {
  const G = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { g9: v }])) });

  G('spcore', {
    'Connectives': 'Top answers use connectives that change the structure of the sentence: “aunque” + subjunctive for something hypothetical (aunque llueva, saldré), or “a pesar de que”. Vary them — repeating “y” and “pero” keeps you in the middle bands.',
    'Time and frequency phrases': 'Time phrases signal the tense: “ayer” and “el año pasado” need the preterite, “cuando era pequeño” the imperfect, “el año que viene” the future. Using one in each paragraph shows the examiner your range of tenses.',
    'Opinions and reasons': 'Move beyond “me gusta porque es divertido”: justify with a comparison or a consequence (“me encanta porque me ayuda a relajarme después del colegio”) and add a contrasting view (“aunque algunos piensan que…”).',
    'Question words': 'All question words carry an accent (¿Dónde?, ¿Cuándo?, ¿Por qué?). Listen for them in the speaking exam — they tell you exactly what information to give.',
    'Common verbs': '“Soler” + infinitive (suelo ir) and “acabar de” + infinitive (acabo de terminar) make answers sound natural and native.',
    'False friends': 'False friends often appear in reading and listening papers to trick you. “Embarazada” means pregnant, “actual” means current and “éxito” means success.',
  });
  G('sp1', {
    'Family': 'Use the imperfect to compare relationships now and in the past: “Cuando era pequeño me llevaba mejor con mi hermano.” Switching tenses within one answer is what earns the top mark band.',
    'Describing people': 'Use ser for permanent characteristics (es alto, es simpático) and estar for temporary states (está cansado). Make adjectives agree in gender and number.',
    'Friends and relationships': '“Llevarse bien/mal con” and “me cae bien” sound natural. Add what makes a good friend with a relative clause: “Un buen amigo es alguien que te apoya.”',
    'Marriage and the future': 'Use the subjunctive after “cuando” when talking about the future: “Cuando tenga treinta años, me gustaría casarme.”',
    'Model answer: family and relationships': 'A model answer uses three time frames, opinions with reasons and complex structures. Learn its structure, not just its words, so you can adapt it.',
    'Food and drink': 'Use comparatives (“la fruta es más sana que los caramelos”) and a past experience (“ayer comí…”) to raise your level.',
    'Fitness and health': 'Use “para” + infinitive to explain purpose: “Hago deporte para mantenerme en forma.”',
    'Unhealthy habits': 'Use the conditional to give advice: “Deberías dejar de fumar.” Use “si” clauses for consequences: “Si fumas, tendrás problemas de salud.”',
    'Model answer: healthy living': 'A model answer combines opinions, justifications and a range of tenses. Adapt the structure to your own lifestyle.',
    'School subjects and opinions': '“Se me da bien” (I’m good at) is more natural than “soy bueno en”.',
    'School life and rules': 'Use “está prohibido” + infinitive and “hay que” + infinitive for rules. Give your opinion on a rule with “creo que es justo/injusto porque…”',
    'Future plans and jobs': 'Combine the future, the conditional and the subjunctive: “Cuando termine el instituto, iré a la universidad y me gustaría ser médico.”',
    'Model answer: school and the future': 'Use the model answer to practise linking past, present and future in one response.',
  });
  G('sp2', {
    'Hobbies and sport': 'Use the preterite to describe a memorable occasion (“el sábado pasado jugué un partido”) and the imperfect for what you used to do.',
    'Music, film and TV': 'Give detailed opinions with comparisons: “Prefiero las comedias porque son más entretenidas que las películas de miedo.”',
    'Eating out': 'Use polite forms (“Quisiera…”, “¿Me trae…?”) in role-plays, and the preterite to describe a past meal.',
    'Model answer: free time': 'A model answer shows a range of tenses and opinions. Adapt it to your own hobbies.',
    'Festivals in the Spanish-speaking world': 'Give cultural facts with a personal opinion: “Me gustaría ir a la Tomatina porque parece muy divertida.”',
    'Customs and daily life': 'Compare customs: “En España se cena más tarde que en Inglaterra.”',
    'Model answer: festivals': 'Use the model answer to practise describing a festival in the past and future.',
    'Celebrities and influencers': 'Give balanced views: “Por un lado son buenos modelos a seguir, por otro lado algunos dan mal ejemplo.”',
    'Model answer: celebrities': 'A model answer uses a balanced argument and a range of tenses.',
  });
  G('sp3', {
    'Holidays and transport': 'Use the preterite for a past holiday and the imperfect for descriptions: “Fuimos a Málaga. Hacía sol todos los días.”',
    'Accommodation and problems': 'Describe problems in the past (“la ducha no funcionaba”) and say what you would do differently.',
    'Places of interest': 'Use “vale la pena visitar” and superlatives: “Es el monumento más impresionante de la ciudad.”',
    'Model answer: holidays': 'A model answer uses the preterite and imperfect together for a past holiday.',
    'Phones and the internet': 'Give advantages and disadvantages with justifications.',
    'Advantages and dangers': 'Use “lo bueno/lo malo es que…” to structure opinions.',
    'Model answer: technology': 'A model answer gives a balanced view with examples.',
    'Home and town': 'Compare the past and present: “Antes había menos tráfico.”',
    'Environmental problems': 'Use “es importante que” + subjunctive: “Es importante que reciclemos.”',
    'Protecting the planet': 'Say what you do now and what you will do in the future.',
    'Social issues': 'Use “se debería” + infinitive for suggestions.',
    'Model answer: the environment': 'A model answer uses opinions, the subjunctive and a range of tenses.',
  });
  G('spt', {
    'Present tense': 'Know stem-changing verbs and irregulars (tener, hacer, ir, ser). Many errors come from forgetting stem changes.',
    'Present continuous': 'Use it only for actions happening right now: “Estoy estudiando.”',
    'Preterite tense': 'Learn the key irregulars (fui, hice, tuve, estuve, pude, puse, vine, dije). Accents matter: hablé (I spoke) vs hable (subjunctive).',
    'Imperfect tense': 'Use it for descriptions, ongoing actions and habits in the past.',
    'Perfect tense': 'Use it for recent actions: “He visitado España tres veces.”',
    'Pluperfect tense': 'Use it to show something had happened before another past action: “Cuando llegué, la película ya había empezado.”',
    'Near future': 'Use “ir a” + infinitive for plans.',
    'Future tense': 'The future has one set of endings for all verbs; only the stems are irregular.',
    'Conditional': 'Use it for hypothetical situations and polite requests.',
    'Present subjunctive': 'Use it after expressions of wish, emotion, doubt, purpose and future “cuando”.',
  });
  G('spg', {
    'Ser and estar': 'Some adjectives change meaning: “es listo” (clever) / “está listo” (ready); “es aburrido” (boring) / “está aburrido” (bored). Using one of these pairs correctly is a clear sign of top-grade accuracy.',
    'Gustar-type verbs': 'The verb agrees with the thing liked, not the person: “me gustan los deportes”. Extend to the past and conditional: “me gustó”, “me gustaría”.',
    'Reflexive verbs': 'Reflexive pronouns go before a conjugated verb but attach to an infinitive: “me voy a levantar” or “voy a levantarme”.',
    'Radical-changing verbs': 'The stem change happens in the stressed syllable, so nosotros and vosotros keep the original stem. In the preterite, only -ir stem-changers change (pidió, durmió).',
    'Verb + infinitive structures': 'Learn which preposition each verb takes: “empezar a”, “tratar de”, “dejar de”, “acabar de”, “pensar” (no preposition).',
    'Commands': 'Pronouns attach to positive commands (“dímelo”) but go before negative ones (“no me lo digas”).',
    'Adjective agreement': 'Some adjectives shorten before a masculine singular noun: “buen chico”, “mal día”, “primer año”; “grande” becomes “gran” and means “great”.',
    'Comparatives and superlatives': '“Mejor” and “peor” are irregular; “mayor” and “menor” refer to age. Use “-ísimo” for emphasis.',
    'Object pronouns': 'When two pronouns are together, “le” or “les” becomes “se”: “se lo di” (I gave it to him).',
    'Por and para': '“Para” looks ahead to a goal or destination; “por” looks back to a cause or describes a route or exchange. “Gracias por” and “por la mañana” are set phrases.',
    'Negatives': 'If the negative word comes after the verb, put “no” before the verb: “No tengo nada.”',
    'Relative pronouns': '“Lo que” (what) and “el que / la que” after prepositions are top-grade structures: “La ciudad en la que vivo…”',
  });
  G('spl', {
    'How the paper works': 'Read the questions before the recording starts and predict the vocabulary you might hear.',
    'Listening tactics': 'Listen for negatives, tenses and distractors. Don’t write the first word you hear.',
  });
  G('sps', {
    'How the test works': 'Prepare for the role-play, reading aloud and photo card, then the conversation. Use a range of tenses and opinions throughout.',
    'Role-play': 'Answer each prompt fully and clearly; use the formal “usted” where appropriate.',
    'Reading aloud': 'Focus on pronunciation, especially “j”, “ll”, “ñ”, “r” and “rr”.',
    'Common questions': 'Prepare answers with three time frames, opinions and justifications.',
  });
  G('spr', {
    'How the paper works': 'Questions are in English and Spanish; answer in the language of the question.',
    'Translation into English': 'Translate every word, including small words like “muy” and “también”, and check the tense.',
    'Reading tactics': 'Use cognates and context to work out unfamiliar words; watch for negatives and distractors.',
  });
  G('spw', {
    'How the paper works': 'Plan your time and cover every bullet point.',
    'Translation into Spanish': 'Check verb endings, adjective agreement and accents.',
    'The 90-word task': 'Cover all bullet points with a range of tenses and opinions.',
    'Phrases for top marks': 'Use complex structures naturally; don’t force them.',
    'How to revise Spanish': 'Learn vocabulary little and often with spaced repetition, and practise writing and speaking regularly.',
  });
})();
