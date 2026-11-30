/* The Orchard: deeper Spanish notes (AQA GCSE Spanish 8692, Higher tier, first exams 2026).
   Added to the notes in app.js by applyExtraNotes(). Examples use the AQA 8692 vocabulary list
   where possible. (HT) marks Higher-tier-only grammar. */
(function () {
  const add = (topic, notes) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes });
  const ex = (examples, mistakes) => ({ more: [['Examples', examples]].concat(mistakes ? [['Common mistakes', mistakes]] : []) });

  /* ============ Tenses ============ */
  add('spt', {
    'Present tense': ex(['Hablo inglés y estudio español. — I speak English and I study Spanish.', 'Mis padres viven en el centro. — My parents live in the centre.', 'Normalmente salgo con mis amigos los sábados. — I usually go out with my friends on Saturdays.', 'Stem-changing: quiero (querer), puedo (poder), juego (jugar), prefiero (preferir).'], ['Forgetting irregular yo forms: tengo, hago, salgo, pongo, conozco, sé, voy, soy, estoy.']),
    'Present continuous': ex(['Estoy viendo la tele. — I am watching TV.', 'En la foto, los jóvenes están jugando al fútbol en el parque. — In the photo, the young people are playing football in the park.'], ['Using it for habits: “I play football every week” is juego, not estoy jugando.']),
    'Preterite tense': ex(['El año pasado fui a España con mi familia. — Last year I went to Spain with my family.', 'Comimos paella y visitamos la catedral. — We ate paella and visited the cathedral.', 'Lo pasé bomba. — I had a great time.'], ['Missing accents: hablé (I spoke) v hable (subjunctive); habló (he spoke) v hablo (I speak).']),
    'Imperfect tense': ex(['Cuando era pequeño, vivía en un pueblo. — When I was little, I lived in a village.', 'Hacía sol y había mucha gente. — It was sunny and there were lots of people.', 'Irregulars: ser (era), ir (iba), ver (veía).']),
    'Preterite or imperfect?': ex(['Preterite for single completed actions; imperfect for description, background and repeated past habits.', 'Estaba en casa cuando sonó el teléfono. — I was at home when the phone rang (background + interrupting action).', 'Cada verano íbamos a la playa, pero el año pasado fuimos a Escocia. — Every summer we used to go to the beach, but last year we went to Scotland.']),
    'Perfect tense': ex(['he + past participle: He visitado Madrid. — I have visited Madrid.', 'Nunca he probado el pulpo. — I have never tried octopus.', 'Irregular participles: hecho (hacer), visto (ver), escrito (escribir), puesto (poner), vuelto (volver), dicho (decir), abierto (abrir), roto (romper).']),
    'Pluperfect tense': ex(['(HT) había + past participle: Había terminado los deberes cuando llegó mi madre. — I had finished my homework when my mother arrived.', 'Use it to show one past action happened before another.']),
    'Near future': ex(['ir + a + infinitive: Voy a estudiar medicina. — I am going to study medicine.', 'Este fin de semana vamos a ir al cine. — This weekend we are going to go to the cinema.']),
    'Future tense': ex(['Add -é, -ás, -á, -emos, -éis, -án to the infinitive: viajaré, comeremos.', 'Irregular stems: tendré, haré, podré, saldré, vendré, diré, querré, sabré, pondré, habrá (there will be).', 'En el futuro viviré en el extranjero. — In the future I will live abroad.']),
    'Conditional': ex(['Add -ía endings to the infinitive (same irregular stems as the future): me gustaría, sería, tendría, podría.', 'Me gustaría ser profesor porque sería muy gratificante. — I would like to be a teacher because it would be very rewarding.']),
    'Si clauses': ex(['Si + present, future: Si tengo dinero, iré a Perú. — If I have money, I will go to Peru.', '(HT) Si + imperfect subjunctive, conditional: Si tuviera dinero, viajaría por el mundo. — If I had money, I would travel the world.']),
  });

  /* ============ Key grammar ============ */
  add('spg', {
    'Ser and estar': ex(['Ser: permanent characteristics, identity, nationality, time, jobs: Soy alto. Es médico. Son las tres.', 'Estar: location, temporary states, feelings, the present continuous: Estoy cansado. Madrid está en el centro de España.', 'Meaning changes: es aburrido (it is boring) v está aburrido (he is bored).'], ['Using ser for location: “Mi casa es en Londres” should be “está en Londres”.']),
    'Gustar-type verbs': ex(['Me gusta el fútbol. Me gustan los deportes. — Singular v plural thing liked.', 'Me encanta bailar. Me interesa la historia. Me duele la cabeza (my head hurts).', 'A mi hermano le gustan los videojuegos. — My brother likes video games.'], ['Writing “yo gusto”: it is me gusta (literally “it pleases me”).']),
    'Reflexive verbs': ex(['Me levanto a las siete y me ducho. — I get up at seven and shower.', 'Nos llevamos bien. — We get on well. Se llama Ana. — Her name is Ana.', 'Reflexive pronoun with infinitives: Voy a acostarme temprano.']),
    'Radical-changing verbs': ex(['e → ie: querer (quiero), pensar (pienso), preferir (prefiero), empezar (empiezo).', 'o → ue: poder (puedo), dormir (duermo), volver (vuelvo); u → ue: jugar (juego).', 'e → i: pedir (pido), servir (sirvo), repetir (repito).', 'The change doesn’t happen in the nosotros and vosotros forms: podemos, jugamos.']),
    'Commands': ex(['Tú commands (positive): habla, come, escribe; irregular: di, haz, ve, pon, sal, sé, ten, ven.', '(HT) Negative commands use the subjunctive: no hables, no comas.', 'Usted commands: hable, coma (often in instructions).']),
    'Adjective agreement': ex(['Adjectives agree in gender and number and usually come after the noun: una casa blanca, unos coches rojos.', 'Adjectives ending in -e or a consonant change only for number: un chico inteligente, unas chicas inteligentes.', 'Some go before the noun: buen, mal, gran (a great…).']),
    'Comparatives and superlatives': ex(['más… que (more… than), menos… que (less… than), tan… como (as… as).', 'Irregular: mejor (better), peor (worse), mayor (older), menor (younger).', 'Superlative: el/la más + adjective: la ciudad más bonita. (HT) -ísimo: es riquísimo (it’s really delicious).']),
    'Object pronouns': ex(['Direct: me, te, lo/la, nos, os, los/las — Lo compré ayer (I bought it yesterday).', 'Indirect: me, te, le, nos, os, les — Le di un regalo (I gave him/her a present).', '(HT) Two pronouns together: indirect before direct, and le/les become se: Se lo di (I gave it to him).']),
    'Por and para': ex(['Para: purpose, destination, deadline, recipient: Estudio para aprobar. El regalo es para ti.', 'Por: cause, through/along, exchange, duration, by means of: Gracias por el regalo. Paseo por el parque. Viajamos por tren.']),
    'Negatives': ex(['no… nada (nothing), no… nadie (nobody), no… nunca (never), no… ni… ni (neither… nor), no… tampoco (not… either).', 'No hago nada los domingos. — I don’t do anything on Sundays.', 'Nunca can go first without no: Nunca como carne.']),
    'Relative pronouns': ex(['que (that, which, who): El libro que leo es interesante.', 'quien (who, after a preposition): la chica con quien hablé.', '(HT) lo que (what, that which): Lo que más me gusta es la música.', '(HT) cuyo (whose): el chico cuyo padre es médico.']),
  });

  /* ============ Exam papers ============ */
  add('spl', {
    'How the paper works': ex(['Higher Listening: about 45 minutes including reading time; 50 marks; questions in English and some in Spanish; Section B is dictation.', 'Recordings are played twice; you get time to read the questions first.']),
    'Listening tactics': ex(['Read the questions in the reading time and predict likely vocabulary.', 'Listen for negatives (no, nunca, ya no), tenses and time phrases that change the meaning.', 'Distractors: speakers often mention several options and then reject one.'], ['Writing an answer in Spanish when English is required, or giving more than one answer.']),
  });
  add('sps', {
    'How the test works': ex(['Higher Speaking: about 10–12 minutes plus 15 minutes’ preparation; 50 marks. Tasks: role-play, reading aloud task with follow-up questions, and photo card task followed by unprepared conversation.']),
    'Role-play': ex(['Five prompts; one requires you to ask a question; use the formal (usted) or informal (tú) form as instructed.', 'Answer each prompt with a full sentence including a verb.']),
  });
  add('spr', {
    'How the paper works': ex(['Higher Reading: 1 hour; 50 marks. Questions in English and Spanish on texts across the themes, including a literary text, and a translation from Spanish into English (Section B).']),
    'Translation into English': ex(['Translate every word: tenses, possessives (su = his/her/their) and small words like también, ya, todavía.', 'Make the English natural: “Hace dos años” = “two years ago”; “Lo pasé bien” = “I had a good time”.'], ['Missing out a time phrase or changing the tense.']),
    'Reading tactics': ex(['Use cognates and context to work out unknown words; check for negatives and comparisons; don’t lift chunks of Spanish that don’t answer the question.']),
  });
  add('spw', {
    'How the paper works': ex(['Higher Writing: 1 hour 15 minutes; 50 marks. Tasks: a 90-word task (choice of two), a 150-word task (choice of two), and a translation from English into Spanish (about 50 words).']),
    'Translation into Spanish': ex(['Check verb endings, tenses, gender and agreement, accents and word order.', 'Example: “Last summer I went to the beach with my friends” → El verano pasado fui a la playa con mis amigos.'], ['Translating word for word (“I am 15 years” → Tengo quince años, not Soy quince años).']),
    'The 90-word task': ex(['Cover all the bullet points; use past, present and future time frames; give opinions with reasons; aim for about 90 words.']),
  });
  add('spcore', {
    'Question words': ex(['¿Qué? (what), ¿Cuál? (which), ¿Quién? (who), ¿Dónde? (where), ¿Adónde? (where to), ¿Cuándo? (when), ¿Cómo? (how), ¿Por qué? (why), ¿Cuánto? (how much), ¿Cuántos? (how many).', 'Question words always have an accent; porque (because) doesn’t.']),
  });
})();
