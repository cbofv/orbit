/* The Orchard: hand-written flashcards for Spanish (AQA 8692). Vocabulary cards go Spanish → English;
   grammar cards ask how a structure works. Each card is [question, answer]. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });
  const V = list => list.map(([es, en]) => [`What does “${es}” mean?`, en]);

  C('spcore', {
    'Connectives': V([['sin embargo', 'however'], ['por lo tanto', 'therefore'], ['además', 'furthermore, besides'], ['aunque', 'although'], ['mientras que', 'whereas, while'], ['por eso', 'that’s why'], ['ya que', 'since, as'], ['a pesar de', 'despite']]),
    'Time and frequency phrases': V([['a menudo', 'often'], ['de vez en cuando', 'from time to time'], ['a veces', 'sometimes'], ['nunca', 'never'], ['todos los días', 'every day'], ['el año pasado', 'last year'], ['la semana que viene', 'next week'], ['hace dos años', 'two years ago'], ['dentro de poco', 'soon, shortly']]),
    'Opinions and reasons': V([['en mi opinión', 'in my opinion'], ['me parece que', 'it seems to me that'], ['creo que', 'I think that'], ['lo que más me gusta es', 'what I like most is'], ['me encanta', 'I love (it)'], ['odio', 'I hate'], ['no soporto', 'I can’t stand'], ['me da igual', 'I don’t mind, it’s all the same to me']]),
    'Question words': V([['¿cuándo?', 'when?'], ['¿dónde?', 'where?'], ['¿por qué?', 'why?'], ['¿cuál?', 'which? / what?'], ['¿cuánto?', 'how much?'], ['¿quién?', 'who?'], ['¿cómo?', 'how?']]),
    'Common verbs': V([['llevar', 'to wear; to carry; to take'], ['quedar', 'to meet up; to remain'], ['tener que', 'to have to'], ['soler', 'to usually (do)'], ['dejar', 'to leave; to let'], ['echar de menos', 'to miss (someone)']]),
    'False friends': V([['embarazada', 'pregnant (not embarrassed)'], ['la librería', 'the bookshop (not library)'], ['actual', 'current (not actual)'], ['sensible', 'sensitive (not sensible)'], ['la carpeta', 'the folder (not carpet)'], ['éxito', 'success (not exit)'], ['constipado', 'having a cold (not constipated)']]),
  });
  C('sp1', {
    'Family': V([['el hermanastro', 'the stepbrother'], ['la madrastra', 'the stepmother'], ['el sobrino', 'the nephew'], ['los abuelos', 'the grandparents'], ['hijo único', 'only child'], ['mis padres están separados', 'my parents are separated']]),
    'Describing people': V([['alto / bajo', 'tall / short'], ['pelirrojo', 'red-haired'], ['delgado', 'slim'], ['gracioso', 'funny'], ['hablador', 'talkative'], ['tímido', 'shy'], ['perezoso', 'lazy'], ['tiene los ojos azules', 'he/she has blue eyes']]),
    'Friends and relationships': V([['llevarse bien con', 'to get on well with'], ['discutir', 'to argue'], ['apoyar', 'to support'], ['confiar en', 'to trust'], ['un buen amigo es alguien que…', 'a good friend is someone who…'], ['me cae bien', 'I like him/her (as a person)']]),
    'Marriage and the future': V([['casarse', 'to get married'], ['la boda', 'the wedding'], ['la pareja', 'the partner, couple'], ['tener hijos', 'to have children'], ['vivir juntos', 'to live together'], ['divorciarse', 'to get divorced']]),
    'Food and drink': V([['las verduras', 'vegetables'], ['la carne', 'meat'], ['el pescado', 'fish'], ['los mariscos', 'seafood'], ['el desayuno', 'breakfast'], ['la comida basura', 'junk food']]),
    'Fitness and health': V([['mantenerse en forma', 'to keep fit'], ['sano', 'healthy'], ['dormir ocho horas', 'to sleep eight hours'], ['hacer ejercicio', 'to exercise'], ['me duele la cabeza', 'I have a headache'], ['estar enfermo', 'to be ill']]),
    'Unhealthy habits': V([['fumar', 'to smoke'], ['las drogas', 'drugs'], ['emborracharse', 'to get drunk'], ['el estrés', 'stress'], ['dañino', 'harmful'], ['engordar', 'to put on weight']]),
    'School subjects and opinions': V([['la asignatura', 'the (school) subject'], ['las ciencias', 'science'], ['el dibujo', 'art'], ['la historia', 'history'], ['la educación física', 'PE'], ['útil / inútil', 'useful / useless'], ['se me da bien', 'I am good at it']]),
    'School life and rules': V([['el uniforme', 'the uniform'], ['está prohibido', 'it is forbidden'], ['los deberes', 'homework'], ['el recreo', 'break time'], ['el acoso escolar', 'bullying'], ['los exámenes', 'exams'], ['sacar buenas notas', 'to get good marks']]),
    'Future plans and jobs': V([['el bachillerato', 'sixth form / A-level equivalent'], ['la universidad', 'university'], ['el trabajo', 'work, job'], ['ganar dinero', 'to earn money'], ['el año sabático', 'gap year'], ['quisiera ser médico', 'I would like to be a doctor'], ['el sueldo', 'the salary']]),
  });
  C('sp2', {
    'Hobbies and sport': V([['el tiempo libre', 'free time'], ['montar en bici', 'to ride a bike'], ['jugar al fútbol', 'to play football'], ['hacer natación', 'to go swimming'], ['el equipo', 'the team'], ['pasarlo bien', 'to have a good time']]),
    'Music, film and TV': V([['la película de miedo', 'horror film'], ['la comedia', 'comedy'], ['los dibujos animados', 'cartoons'], ['el cantante', 'the singer'], ['las noticias', 'the news'], ['la telebasura', 'trash TV']]),
    'Eating out': V([['la cuenta, por favor', 'the bill, please'], ['de primer plato', 'for the starter'], ['el camarero', 'the waiter'], ['la carta', 'the menu'], ['quisiera reservar una mesa', 'I would like to book a table'], ['la propina', 'the tip']]),
    'Festivals in the Spanish-speaking world': [['What is La Tomatina?', 'A tomato-throwing festival in Buñol (Valencia) in August.'], ['What is the Día de los Muertos?', 'The Day of the Dead in Mexico (1–2 November), when families remember dead relatives with altars and offerings.'], ['What happens at San Fermín?', 'The running of the bulls in Pamplona in July.'], ['What are Las Fallas?', 'A festival in Valencia in March where giant figures are burned.'], ['What is done at New Year (Nochevieja) in Spain?', 'Eating twelve grapes at midnight, one per chime.'], ['When do Spanish children traditionally get presents?', 'On 6 January (Día de Reyes), from the Three Kings.']],
    'Customs and daily life': V([['la siesta', 'afternoon nap'], ['la sobremesa', 'time chatting at the table after a meal'], ['la merienda', 'afternoon snack'], ['la madrugada', 'early hours of the morning'], ['la costumbre', 'the custom']]),
    'Celebrities and influencers': V([['el famoso', 'the celebrity'], ['el modelo a seguir', 'the role model'], ['los seguidores', 'followers'], ['la fama', 'fame'], ['influir', 'to influence'], ['las redes sociales', 'social media']]),
  });
  C('sp3', {
    'Holidays and transport': V([['ir de vacaciones', 'to go on holiday'], ['el extranjero', 'abroad'], ['en avión', 'by plane'], ['tomar el sol', 'to sunbathe'], ['el billete de ida y vuelta', 'return ticket'], ['el viaje', 'the journey, trip']]),
    'Accommodation and problems': V([['el albergue juvenil', 'youth hostel'], ['el camping', 'campsite'], ['una habitación doble', 'a double room'], ['la ducha no funciona', 'the shower doesn’t work'], ['quejarse', 'to complain'], ['perdí mi maleta', 'I lost my suitcase']]),
    'Places of interest': V([['el castillo', 'the castle'], ['el museo', 'the museum'], ['el ayuntamiento', 'the town hall'], ['el puerto', 'the port'], ['vale la pena', 'it’s worth it']]),
    'Phones and the internet': V([['el móvil', 'mobile phone'], ['descargar', 'to download'], ['subir fotos', 'to upload photos'], ['la contraseña', 'the password'], ['la pantalla', 'the screen'], ['navegar por internet', 'to surf the internet']]),
    'Advantages and dangers': V([['el ciberacoso', 'cyberbullying'], ['peligroso', 'dangerous'], ['la ventaja', 'the advantage'], ['la desventaja', 'the disadvantage'], ['estar enganchado', 'to be hooked/addicted'], ['los datos personales', 'personal details']]),
    'Home and town': V([['las afueras', 'the outskirts'], ['el barrio', 'the neighbourhood'], ['el piso', 'the flat'], ['tranquilo', 'quiet'], ['ruidoso', 'noisy'], ['hay mucho que hacer', 'there is a lot to do']]),
    'Environmental problems': V([['el medio ambiente', 'the environment'], ['la contaminación', 'pollution'], ['el calentamiento global', 'global warming'], ['la sequía', 'drought'], ['la basura', 'rubbish'], ['las inundaciones', 'floods']]),
    'Protecting the planet': V([['reciclar', 'to recycle'], ['ahorrar energía', 'to save energy'], ['apagar la luz', 'to switch off the light'], ['el transporte público', 'public transport'], ['malgastar', 'to waste'], ['los envases', 'packaging, containers']]),
    'Social issues': V([['la pobreza', 'poverty'], ['los sin techo', 'the homeless'], ['el paro', 'unemployment'], ['la igualdad', 'equality'], ['hacer trabajo voluntario', 'to do voluntary work'], ['la ONG', 'the charity (NGO)']]),
  });
  C('spt', {
    'Present tense': [['Give the present-tense endings for -ar verbs.', '-o, -as, -a, -amos, -áis, -an (hablo, hablas, habla…).'], ['Give the present-tense endings for -er verbs.', '-o, -es, -e, -emos, -éis, -en.'], ['Give the present-tense endings for -ir verbs.', '-o, -es, -e, -imos, -ís, -en.'], ['Give the “I” form of hacer, poner, salir and tener.', 'hago, pongo, salgo, tengo.']],
    'Present continuous': [['How do you form the present continuous?', 'estar + gerund (-ando / -iendo): estoy hablando, están comiendo.']],
    'Preterite tense': [['Give the preterite endings for -ar verbs.', '-é, -aste, -ó, -amos, -asteis, -aron.'], ['Give the preterite endings for -er/-ir verbs.', '-í, -iste, -ió, -imos, -isteis, -ieron.'], ['What is “I went” and “it was” in the preterite?', 'fui; fue (ir and ser share the same preterite forms).'], ['Give the preterite “I” forms of hacer, tener and estar.', 'hice, tuve, estuve.']],
    'Imperfect tense': [['Give the imperfect endings for -ar verbs.', '-aba, -abas, -aba, -ábamos, -abais, -aban.'], ['Give the imperfect endings for -er/-ir verbs.', '-ía, -ías, -ía, -íamos, -íais, -ían.'], ['Which three verbs are irregular in the imperfect?', 'ser (era), ir (iba), ver (veía).']],
    'Preterite or imperfect?': [['When do you use the preterite?', 'For completed actions at a specific time: ayer fui al cine.'], ['When do you use the imperfect?', 'For descriptions, repeated actions in the past and what was happening: cuando era pequeño, jugaba…']],
    'Perfect tense': [['How do you form the perfect tense?', 'haber (he, has, ha, hemos, habéis, han) + past participle (-ado / -ido).'], ['Give four irregular past participles.', 'hecho (done), visto (seen), escrito (written), dicho (said); also puesto, vuelto, abierto, roto.']],
    'Pluperfect tense': [['How do you form the pluperfect?', 'Imperfect of haber (había, habías…) + past participle: había comido = I had eaten.']],
    'Near future': [['How do you form the near future?', 'ir a + infinitive: voy a jugar = I am going to play.']],
    'Future tense': [['How do you form the simple future?', 'Infinitive + -é, -ás, -á, -emos, -éis, -án: hablaré.'], ['Give the future “I” forms of tener, hacer and poder.', 'tendré, haré, podré.']],
    'Conditional': [['How do you form the conditional?', 'Infinitive + -ía, -ías, -ía, -íamos, -íais, -ían: viviría = I would live.'], ['Give the conditional of “I would like”.', 'me gustaría (or quisiera).']],
    'Present subjunctive': [['How do you form the present subjunctive?', 'Take the “I” form, drop the -o and add the opposite endings: -ar → -e (hable); -er/-ir → -a (coma, viva).'], ['Give three triggers for the subjunctive.', 'cuando + future idea (cuando sea mayor), quiero que, es importante que, para que, ojalá.'], ['Give the subjunctive “I” forms of ser, ir and tener.', 'sea, vaya, tenga.']],
    'Si clauses': [['Translate: If I had money, I would travel.', 'Si tuviera dinero, viajaría.'], ['Which tenses are used in “si” clauses about the real future?', 'Si + present, then future: si llueve, me quedaré en casa.']],
  });
  C('spg', {
    'Ser and estar': [['When do you use ser?', 'For permanent characteristics: description, origin, nationality, jobs, time and dates.'], ['When do you use estar?', 'For location and temporary states or feelings: estoy cansado, Madrid está en España.'], ['What is the difference between “es aburrido” and “está aburrido”?', 'Es aburrido = he is boring; está aburrido = he is bored.']],
    'Gustar-type verbs': [['Why is it “me gustan los perros” not “me gusta”?', 'The verb agrees with the thing liked: plural thing → gustan.'], ['Name three other verbs that work like gustar.', 'encantar, interesar, doler, molestar, preocupar.']],
    'Reflexive verbs': [['Give the reflexive pronouns.', 'me, te, se, nos, os, se.'], ['Translate “I get up at seven”.', 'Me levanto a las siete.']],
    'Radical-changing verbs': [['Give the three types of stem change.', 'e → ie (quiero), o → ue (puedo), e → i (pido).'], ['Which forms do not change their stem in the present?', 'nosotros and vosotros (podemos, queréis).']],
    'Verb + infinitive structures': [['What does “acabo de comer” mean?', 'I have just eaten.'], ['What does “suelo ir” mean?', 'I usually go.'], ['How do you say “I stopped smoking”?', 'Dejé de fumar.']],
    'Commands': [['How do you form a positive tú command for regular verbs?', 'Use the él/ella form of the present: ¡habla!, ¡come!'], ['Give the irregular tú commands of tener, hacer, ir and poner.', 'ten, haz, ve, pon.'], ['How do you form a negative tú command?', 'no + present subjunctive tú form: ¡no hables!']],
    'Adjective agreement': [['Where do most adjectives go in Spanish?', 'After the noun: una casa grande.'], ['How do adjectives ending in -o change?', 'They agree in gender and number: -o, -a, -os, -as.']],
    'Comparatives and superlatives': [['How do you say “more… than”?', 'más… que: es más alto que yo.'], ['How do you say “the best”?', 'el/la mejor (los/las mejores).'], ['What does “-ísimo” add?', 'It means “extremely”: guapísimo = extremely good-looking.']],
    'Object pronouns': [['Give the direct object pronouns.', 'me, te, lo/la, nos, os, los/las.'], ['Where do object pronouns go?', 'Before a conjugated verb, or attached to an infinitive, gerund or positive command: lo veo; voy a verlo.']],
    'Por and para': [['When do you use para?', 'For purpose, destination, deadline or recipient: estudio para aprobar.'], ['When do you use por?', 'For cause, exchange, duration, means or “through/along”: gracias por, por la mañana.']],
    'Negatives': [['Give five negatives.', 'no, nunca, nada, nadie, ni… ni, tampoco, ningún/ninguna.'], ['Translate “I never eat meat” two ways.', 'Nunca como carne / No como carne nunca.']],
    'Relative pronouns': [['What does “lo que” mean?', 'what, that which: lo que más me gusta es…'], ['Which relative pronoun is used most often?', 'que (who, which, that).']],
  });
  C('sps', {
    'Role-play': [['How should you address the examiner in a formal role-play?', 'Use usted.']],
    'Photo card': [['What should you include when describing a photo?', 'Who is there, what they are doing, where they are, and an opinion with a reason.']],
  });
  C('spw', {
    'Phrases for top marks': V([['si pudiera, viajaría', 'if I could, I would travel'], ['lo bueno es que', 'the good thing is that'], ['cabe destacar que', 'it is worth pointing out that'], ['me hubiera gustado', 'I would have liked'], ['no hay nada mejor que', 'there is nothing better than'], ['tras haber terminado', 'after having finished']]),
  });
})();
