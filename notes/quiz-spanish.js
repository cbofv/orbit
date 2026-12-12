/* Orbit: hand-written flashcards for Spanish (AQA 8692).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('spcore', {
    'Connectives': [
      ['What does “sin embargo” mean?', 'However', 'Therefore', 'Although', 'Moreover', 'Contrast.'],
      ['What does “aunque” mean?', 'Although', 'Because', 'However', 'Since', 'Aunque es caro…'],
      ['What does “por lo tanto” mean?', 'Therefore', 'For example', 'On the other hand', 'Despite', 'Result.'],
      ['What does “a pesar de” mean?', 'Despite', 'Due to', 'Instead of', 'As well as', '+ noun.'],
      ['How do you write “parents and children” in Spanish?', 'padres e hijos', 'padres y hijos', 'padres u hijos', 'padres o hijos', 'y → e before i-/hi-.'],
      ['What does “ya que” mean?', 'Since / as', 'Already', 'So that', 'Until', 'Reason.']
    ],
    'Time and frequency phrases': [
      ['What does “de vez en cuando” mean?', 'From time to time', 'Every time', 'Once a week', 'Hardly ever', 'Occasional.'],
      ['What does “anoche” mean?', 'Last night', 'Tonight', 'Yesterday', 'Tomorrow night', 'Past.'],
      ['What does “hace dos años” mean (with a past tense)?', 'Two years ago', 'For two years', 'In two years’ time', 'Every two years', 'Hace + preterite.'],
      ['What does “pasado mañana” mean?', 'The day after tomorrow', 'The day before yesterday', 'Tomorrow morning', 'Last week', 'Future.'],
      ['How do you say “I have been playing tennis for two years”?', 'Juego al tenis desde hace dos años', 'Jugué al tenis hace dos años', 'Jugaré al tenis dentro de dos años', 'Jugaba al tenis cada dos años', 'Desde hace + present.'],
      ['What does “casi nunca” mean?', 'Hardly ever', 'Almost always', 'Never again', 'Nearly every day', 'Frequency.']
    ],
    'Opinions and reasons': [
      ['What does “me da igual” mean?', 'I don’t mind', 'I don’t like it', 'It annoys me', 'It’s the same as me', 'Indifference.'],
      ['What does “vale la pena” mean?', 'It’s worth it', 'It’s a pity', 'It hurts', 'It’s expensive', 'Positive.'],
      ['What does “me molesta” mean?', 'It annoys me', 'It interests me', 'It hurts me', 'It bores me', 'Not molest.'],
      ['What does “lo malo es que” mean?', 'The bad thing is that', 'The best thing is that', 'The good thing is that', 'The worst thing was', 'Opinion phrase.'],
      ['What is the basic unit of a speaking or writing answer?', 'Opinion + reason + example', 'Verb + noun + adjective', 'Question + answer + question', 'Tense + tense + tense', 'Develop.']
    ],
    'Question words': [
      ['What does “¿adónde?” mean?', 'Where to?', 'Where from?', 'Where?', 'When?', 'Direction.'],
      ['What does “¿cuál?” mean?', 'Which? / What?', 'How much?', 'Who?', 'Why?', 'Choice.'],
      ['What does “¿para qué?” mean?', 'What for?', 'Why?', 'What?', 'For whom?', 'Purpose.'],
      ['What does “¿desde cuándo?” mean?', 'Since when?', 'Until when?', 'How often?', 'At what time?', 'Duration.'],
      ['What does “¿cuántos?” mean?', 'How many?', 'How much?', 'How long?', 'Which ones?', 'Plural.']
    ],
    'Common verbs': [
      ['What does “quedar” mean?', 'To meet up', 'To stay', 'To want', 'To leave', 'Quedarse = to stay.'],
      ['What does “gastar” mean?', 'To spend (money)', 'To spend (time)', 'To save', 'To waste time', 'Pasar = spend time.'],
      ['What does “acabo de terminar” mean?', 'I have just finished', 'I am about to finish', 'I finished long ago', 'I will finish soon', 'Acabar de.'],
      ['What does “suelo ir” mean?', 'I usually go', 'I want to go', 'I used to go', 'I must go', 'Soler.'],
      ['What does “dejar de fumar” mean?', 'To stop smoking', 'To start smoking', 'To let someone smoke', 'To try smoking', 'Dejar de + inf.'],
      ['What does “conseguir” mean?', 'To manage to / to get', 'To follow', 'To choose', 'To try', 'Achieve.']
    ],
    'False friends': [
      ['What does “embarazada” mean?', 'Pregnant', 'Embarrassed', 'Ashamed', 'Married', 'False friend.'],
      ['What does “la librería” mean?', 'Bookshop', 'Library', 'Bookcase', 'Newsagent', 'Library = biblioteca.'],
      ['What does “constipado” mean?', 'Having a cold', 'Constipated', 'Tired', 'Hungry', 'False friend.'],
      ['What does “actualmente” mean?', 'Currently', 'Actually', 'Really', 'Finally', 'False friend.'],
      ['What does “el éxito” mean?', 'Success', 'Exit', 'Event', 'Excuse', 'Exit = salida.'],
      ['What does “sensible” mean?', 'Sensitive', 'Sensible', 'Sensational', 'Senseless', 'False friend.']
    ]
  });
  Q('sp1', {
    'Family': [
      ['What does “el padrastro” mean?', 'Stepfather', 'Grandfather', 'Godfather', 'Stepbrother', 'Madrastra = stepmother.'],
      ['What does “hijo único” mean?', 'Only child', 'Eldest son', 'Twin', 'Unique son', 'No siblings.'],
      ['What does “los parientes” mean?', 'Relatives', 'Parents', 'Grandparents', 'Cousins', 'False friend.'],
      ['How do you say “I get on well with my older brother”?', 'Me llevo bien con mi hermano mayor', 'Me llevo mal con mi hermano menor', 'Me peleo con mi hermano mayor', 'Me cae mal mi hermano mayor', 'Llevarse bien.'],
      ['What does “la familia monoparental” mean?', 'Single-parent family', 'Extended family', 'Large family', 'Blended family', 'One parent.']
    ],
    'Describing people': [
      ['What does “testarudo” mean?', 'Stubborn', 'Lazy', 'Shy', 'Selfish', 'Personality.'],
      ['What does “pelirrojo” mean?', 'Red-haired', 'Bald', 'Blond', 'Dark-haired', 'Hair.'],
      ['What does “hablador” mean?', 'Chatty', 'Funny', 'Rude', 'Kind', 'Talks a lot.'],
      ['What does “comprensivo” mean?', 'Understanding', 'Comprehensive', 'Generous', 'Hard-working', 'Not comprehensive.'],
      ['How do you say “he is taller than me”?', 'Es más alto que yo', 'Es tan alto como yo', 'Es menos alto que yo', 'Es el más alto', 'Comparative.']
    ],
    'Friends and relationships': [
      ['What does “aguantar” mean?', 'To put up with', 'To support', 'To argue', 'To trust', 'Tolerate.'],
      ['What does “me cae bien” mean?', 'I like him/her', 'I fall over', 'It suits me', 'I feel well', 'About a person.'],
      ['What does “echar de menos” mean?', 'To miss someone', 'To throw away', 'To make up', 'To leave out', 'Idiom.'],
      ['What does “hacer las paces” mean?', 'To make up', 'To fall out', 'To get married', 'To take a break', 'Peace.'],
      ['What does “confiar en” mean?', 'To trust', 'To confess', 'To count', 'To confirm', 'Confianza.']
    ],
    'Marriage and the future': [
      ['What does “casarse” mean?', 'To get married', 'To get engaged', 'To get divorced', 'To move house', 'Boda = wedding.'],
      ['What does “comprometerse” mean?', 'To get engaged', 'To compromise', 'To get married', 'To separate', 'Compromiso.'],
      ['What does “no hace falta” mean?', 'It’s not necessary', 'There’s no fault', 'It doesn’t matter to me', 'It’s not allowed', 'Hacer falta.'],
      ['What does “enamorarse” mean?', 'To fall in love', 'To get angry', 'To get bored', 'To get engaged', 'Amor.'],
      ['How do you say “I prefer to live with my partner”?', 'Prefiero vivir con mi pareja', 'Prefiero casarme con mi pareja', 'Prefiero vivir sin mi pareja', 'Prefiero ver a mi pareja', 'Vivir juntos.']
    ],
    'Model answer: family and relationships': [
      ['What does “cuando era pequeño, pasaba” mean?', 'When I was little, I used to spend', 'When I am older, I will spend', 'When I was little, I spent once', 'When I was young, I passed', 'Imperfect.'],
      ['What does “lo pasamos fenomenal” mean?', 'We had a fantastic time', 'We passed brilliantly', 'We had a terrible time', 'We will have fun', 'Preterite.'],
      ['Which tense follows “no creo que”?', 'Subjunctive', 'Future', 'Preterite', 'Conditional', 'No creo que sea…'],
      ['What does “lo más importante es que” mean?', 'The most important thing is that', 'The least important thing is', 'It is important to', 'Most people think that', 'Opinion.']
    ],
    'Food and drink': [
      ['What does “la comida basura” mean?', 'Junk food', 'Leftovers', 'Rubbish bin', 'Fast service', 'Basura = rubbish.'],
      ['What does “los productos lácteos” mean?', 'Dairy products', 'Tinned products', 'Fresh produce', 'Meat products', 'Milk.'],
      ['What does “probar” mean?', 'To try / to taste', 'To prove', 'To prepare', 'To prefer', 'Food context.'],
      ['How do you say “I haven’t eaten meat for a year”?', 'No como carne desde hace un año', 'No comí carne hace un año', 'No comeré carne en un año', 'No comía carne cada año', 'Desde hace + present.'],
      ['What does “tener sed” mean?', 'To be thirsty', 'To be hungry', 'To be tired', 'To be cold', 'Tener idiom.']
    ],
    'Fitness and health': [
      ['What does “mantenerse en forma” mean?', 'To keep fit', 'To lose weight', 'To fill in a form', 'To stay at home', 'Health.'],
      ['What does “me duele la cabeza” mean?', 'My head hurts', 'My head spins', 'I’m tired', 'My back hurts', 'Doler.'],
      ['What does “adelgazar” mean?', 'To lose weight', 'To put on weight', 'To exercise', 'To relax', 'Engordar = opposite.'],
      ['How do you say “my legs hurt”?', 'Me duelen las piernas', 'Me duele la pierna', 'Tengo las piernas', 'Me gustan las piernas', 'Plural verb.'],
      ['What does “la salud mental” mean?', 'Mental health', 'Mental illness', 'Mindfulness', 'Healthy mind games', 'Wellbeing.']
    ],
    'Unhealthy habits': [
      ['What does “perjudicial” mean?', 'Harmful', 'Prejudiced', 'Addictive', 'Dangerous', 'Para la salud.'],
      ['What does “la presión de grupo” mean?', 'Peer pressure', 'Group pressure test', 'Blood pressure', 'Team spirit', 'Influence.'],
      ['What does “emborracharse” mean?', 'To get drunk', 'To get addicted', 'To smoke', 'To feel sick', 'Alcohol.'],
      ['How do you say “I have never tried drugs”?', 'Nunca he probado las drogas', 'Nunca probaré las drogas', 'Nunca probaba las drogas', 'No pruebo las drogas', 'Perfect tense.'],
      ['What does “sedentario” mean?', 'Inactive', 'Sedated', 'Seated', 'Overweight', 'Lifestyle.']
    ],
    'Model answer: healthy living': [
      ['What does “intento llevar una vida sana” mean?', 'I try to lead a healthy life', 'I intend to carry a salad', 'I tried to live healthily', 'I want a healthy life', 'Intentar.'],
      ['What does “antes comía” mean?', 'I used to eat', 'I ate before', 'I eat now', 'I will eat', 'Imperfect.'],
      ['What does “si tuviera más tiempo, haría” mean?', 'If I had more time, I would do', 'If I have more time, I will do', 'When I had time, I did', 'If I had had time, I would have done', 'Si clause.'],
      ['What does “nunca he fumado” mean?', 'I have never smoked', 'I never smoke', 'I will never smoke', 'I never used to smoke', 'Perfect.']
    ],
    'School subjects and opinions': [
      ['What does “el dibujo” mean?', 'Art', 'Drama', 'Design', 'Drawing pin', 'Subject.'],
      ['What does “exigente” mean?', 'Demanding', 'Exciting', 'Easy', 'Useless', 'Teacher.'],
      ['What does “se me da bien” mean?', 'I’m good at it', 'It gives me something', 'It suits me', 'I like it', 'Darse bien.'],
      ['What does “la informática” mean?', 'ICT / computing', 'Information', 'Maths', 'Business', 'Subject.'],
      ['How do you say “chemistry seems difficult to me”?', 'La química me parece difícil', 'La física me parece fácil', 'La química me gusta mucho', 'La química es útil', 'Parecer.']
    ],
    'School life and rules': [
      ['What does “aprobar” mean?', 'To pass (an exam)', 'To approve of', 'To fail', 'To revise', 'Suspender = fail.'],
      ['What does “suspender” mean?', 'To fail (an exam)', 'To suspend', 'To pass', 'To hang up', 'False friend.'],
      ['What does “el acoso escolar” mean?', 'Bullying', 'School trip', 'Detention', 'Truancy', 'Acoso.'],
      ['What does “el recreo” mean?', 'Break time', 'Recreation ground', 'Lunchtime', 'Assembly', 'School day.'],
      ['How do you say “we have to wear uniform”?', 'Tenemos que llevar uniforme', 'Queremos llevar uniforme', 'Podemos llevar uniforme', 'Llevamos uniforme a veces', 'Tener que.']
    ],
    'Future plans and jobs': [
      ['What does “el bachillerato” mean?', 'Sixth-form course (like A levels)', 'A bachelor’s degree', 'Primary school', 'An apprenticeship', 'Spain.'],
      ['What does “las prácticas laborales” mean?', 'Work experience', 'Practice exams', 'Labour laws', 'Training sessions', 'Work.'],
      ['What does “el sueldo” mean?', 'Salary', 'Dream', 'Ground', 'Job', 'Sueño = dream.'],
      ['What does “el/la abogado/a” mean?', 'Lawyer', 'Accountant', 'Engineer', 'Avocado farmer', 'Job.'],
      ['How do you say “when I finish school, I will do A levels”?', 'Cuando termine el instituto, haré el bachillerato', 'Cuando terminé el instituto, hice el bachillerato', 'Si termino el instituto, hago el bachillerato', 'Cuando termino el instituto, hacía el bachillerato', 'Cuando + subjunctive.']
    ],
    'Model answer: school and the future': [
      ['What does “lo cual me parece justo” mean?', 'Which seems fair to me', 'Which seems unfair to me', 'Who seems fair to me', 'That just appears', 'Relative.'],
      ['What does “hice prácticas laborales” mean?', 'I did work experience', 'I will do work experience', 'I am doing work experience', 'I used to do practice', 'Preterite.'],
      ['What does “espero estudiar” mean?', 'I hope to study', 'I wait to study', 'I studied', 'I hate studying', 'Esperar.'],
      ['What does “me gustaría ser” mean?', 'I would like to be', 'I like being', 'I liked being', 'I will be', 'Conditional.']
    ]
  });
  Q('sp2', {
    'Hobbies and sport': [
      ['What does “hacer senderismo” mean?', 'To go hiking', 'To go horse riding', 'To go sailing', 'To go climbing', 'Sendero = path.'],
      ['What does “el ajedrez” mean?', 'Chess', 'Draughts', 'Cards', 'Darts', 'Board game.'],
      ['What does “ganar” mean?', 'To win / to earn', 'To lose', 'To train', 'To play', 'Two meanings.'],
      ['What does “hacer equitación” mean?', 'To go horse riding', 'To go cycling', 'To go hiking', 'To do athletics', 'Caballo.'],
      ['How do you say “last Saturday we won the match”?', 'El sábado pasado ganamos el partido', 'El sábado que viene ganaremos el partido', 'Los sábados ganamos el partido', 'El sábado pasado perdimos el partido', 'Preterite.']
    ],
    'Music, film and TV': [
      ['What does “la letra” mean (of a song)?', 'Lyrics', 'Letter', 'Tune', 'Chorus', 'Song.'],
      ['What does “los dibujos animados” mean?', 'Cartoons', 'Comics', 'Animal documentaries', 'Animated drawings exhibition', 'TV.'],
      ['What does “el estreno” mean?', 'Premiere / release', 'Stress', 'Star', 'Trailer', 'Film.'],
      ['What does “la entrada” mean for a concert?', 'Ticket', 'Exit', 'Stage', 'Starter', 'Event ticket.'],
      ['How do you say “I can’t stand reality shows”?', 'No soporto los programas de telerrealidad', 'Me encantan los programas de telerrealidad', 'No veo nunca las noticias', 'No me importan los concursos', 'Soportar.']
    ],
    'Eating out': [
      ['What does “la cuenta” mean in a restaurant?', 'The bill', 'The menu', 'The tip', 'The table', 'Pay.'],
      ['What does “la propina” mean?', 'Tip', 'Bill', 'Dessert', 'Change', 'Waiter.'],
      ['What does “falta un tenedor” mean?', 'A fork is missing', 'A knife is dirty', 'The fork is broken', 'I need a spoon', 'Problem.'],
      ['What does “quisiera” mean?', 'I would like (polite)', 'I wanted', 'I want (rude)', 'I liked', 'Polite.'],
      ['What does “el postre” mean?', 'Dessert', 'Starter', 'Main course', 'Drink', 'Course.']
    ],
    'Model answer: free time': [
      ['What does “lo dejé” mean?', 'I gave it up', 'I let it be', 'I left it behind', 'I will stop it', 'Dejar.'],
      ['What does “siempre he querido probarlo” mean?', 'I have always wanted to try it', 'I always try it', 'I always wanted to prove it', 'I will always want to try it', 'Perfect.'],
      ['What does “fue increíble” mean?', 'It was incredible', 'It will be incredible', 'It is incredible', 'It used to be incredible', 'Preterite.'],
      ['What does “suelo ir” mean?', 'I usually go', 'I used to go', 'I am going', 'I should go', 'Soler.']
    ],
    'Festivals in the Spanish-speaking world': [
      ['Where is La Tomatina held?', 'Buñol', 'Pamplona', 'Valencia city', 'Seville', 'Tomato fight.'],
      ['What happens at San Fermín?', 'The running of the bulls in Pamplona', 'A tomato fight in Buñol', 'Giant figures burned in Valencia', 'Processions in Seville', 'July.'],
      ['When do the Reyes Magos bring presents?', '6 January', '25 December', '31 December', '1 November', 'Three Kings.'],
      ['What is eaten at midnight on Nochevieja?', 'Twelve grapes', 'Roscón de Reyes', 'Turrón', 'Churros', 'Las uvas.'],
      ['What are Las Fallas?', 'Valencia’s March festival burning giant figures', 'Mexico’s festival for the Day of the Dead', 'Pamplona’s July festival with bulls', 'Seville’s Holy Week processions in spring', 'Fire.'],
      ['When is the Day of the Dead?', '1–2 November', '6 January', '31 October only', '24 December', 'Mexico.']
    ],
    'Customs and daily life': [
      ['What is “la merienda”?', 'An afternoon snack', 'A late dinner', 'A breakfast pastry', 'A siesta', 'Daily life.'],
      ['How do Spanish people often greet each other?', 'Two kisses', 'A bow', 'A handshake only', 'A wave', 'Dar dos besos.'],
      ['What does “se cena más tarde” mean?', 'People have dinner later', 'I have dinner later', 'Dinner is cancelled', 'We had dinner late', 'Impersonal se.'],
      ['What is “el roscón de Reyes”?', 'A ring-shaped cake eaten on 6 January', 'Almond nougat eaten at Christmas', 'A sweet bread for Holy Week', 'Grapes eaten at New Year’s Eve', 'Three Kings.'],
      ['What is “el santo”?', 'A saint’s day', 'A birthday cake', 'A church service', 'A holiday abroad', 'Celebrated.']
    ],
    'Model answer: festivals': [
      ['What does “me fascinan” mean?', 'They fascinate me', 'I fascinate them', 'It fascinated me', 'They bore me', 'Plural.'],
      ['Which mood follows “es importante que”?', 'Subjunctive', 'Future', 'Preterite', 'Imperative', 'Mantengamos.'],
      ['What does “unen a las familias” mean?', 'They bring families together', 'They separate families', 'They invite families', 'They are for families only', 'Unir.'],
      ['What does “pasamos la Nochevieja” mean?', 'We spent New Year’s Eve', 'We passed Christmas Eve', 'We will spend New Year', 'We missed New Year’s Eve', 'Pasar time.']
    ],
    'Celebrities and influencers': [
      ['What does “el modelo a seguir” mean?', 'Role model', 'Fashion model', 'Follower', 'Influencer', 'Ejemplo.'],
      ['What does “la vida privada” mean?', 'Private life', 'Private school', 'Deprived life', 'Lifestyle', 'Fame.'],
      ['What does “superficial” mean?', 'Shallow', 'Superb', 'Famous', 'Superior', 'Cognate.'],
      ['What does “dar un mal ejemplo” mean?', 'To set a bad example', 'To give a bad answer', 'To make a mistake', 'To be badly behaved', 'Role model.'],
      ['How do you say “they earn too much money”?', 'Ganan demasiado dinero', 'Gastan demasiado dinero', 'Ganan poco dinero', 'Ahorran mucho dinero', 'Ganar.']
    ],
    'Model answer: celebrities': [
      ['What does “usan su fama para” mean?', 'They use their fame to', 'They used their fame for', 'They lose their fame', 'They want fame for', 'Para + inf.'],
      ['What does “han creado” mean?', 'They have created', 'They created', 'They will create', 'They are creating', 'Perfect.'],
      ['What does “si fuera famosa, intentaría” mean?', 'If I were famous, I would try', 'If I am famous, I will try', 'When I was famous, I tried', 'If I had been famous, I would have tried', 'Si clause.'],
      ['What does “dan un mal ejemplo” mean?', 'They set a bad example', 'They give bad advice', 'They make bad choices', 'They are a good example', 'Dar.']
    ]
  });
  Q('sp3', {
    'Holidays and transport': [
      ['What does “el extranjero” mean as a place?', 'Abroad', 'Stranger', 'Strange', 'Countryside', 'Ir al extranjero.'],
      ['What does “de ida y vuelta” mean?', 'Return', 'Single', 'First class', 'Round the corner', 'Ticket.'],
      ['What does “el retraso” mean?', 'Delay', 'Return', 'Reservation', 'Retreat', 'Travel.'],
      ['What does “lo pasé bomba” mean?', 'I had a great time', 'I had a terrible time', 'I passed the test', 'I dropped a bomb', 'Idiom.'],
      ['How do you say “next year I will go to Scotland”?', 'El año que viene iré a Escocia', 'El año pasado fui a Escocia', 'Cada año voy a Escocia', 'El año que viene iría a Escocia', 'Future.']
    ],
    'Accommodation and problems': [
      ['What does “alojarse” mean?', 'To stay (in a hotel)', 'To book', 'To complain', 'To leave', 'Accommodation.'],
      ['What does “la pensión completa” mean?', 'Full board', 'Half board', 'Pension', 'Fully booked', 'Meals.'],
      ['What does “quejarse” mean?', 'To complain', 'To stay', 'To queue', 'To rest', 'Queja.'],
      ['What does “la habitación estaba sucia” mean?', 'The room was dirty', 'The room is dirty', 'The room was noisy', 'The room was small', 'Imperfect.'],
      ['What does “me robaron” mean?', 'I was robbed', 'I robbed them', 'They were robbed', 'I lost it', 'Preterite.']
    ],
    'Places of interest': [
      ['What does “el casco antiguo” mean?', 'Old town', 'Old helmet', 'Ancient castle', 'Antique shop', 'Sightseeing.'],
      ['What does “hacer turismo” mean?', 'To go sightseeing', 'To work in tourism', 'To take a tour bus', 'To be a tourist guide', 'Visit.'],
      ['What does “el folleto” mean?', 'Leaflet', 'Ticket', 'Map', 'Guidebook', 'Tourist office.'],
      ['What does “merece la pena visitar” mean?', 'It’s worth visiting', 'It’s a pity to visit', 'It’s hard to visit', 'It’s forbidden to visit', 'Recommendation.'],
      ['What does “se puede subir a la torre” mean?', 'You can go up the tower', 'You can’t go up the tower', 'The tower is closed', 'You must climb the tower', 'Se puede.']
    ],
    'Model answer: holidays': [
      ['What does “nos alojamos en” mean?', 'We stayed in', 'We booked', 'We complained about', 'We left', 'Preterite.'],
      ['What does “hubo un problema” mean?', 'There was a problem', 'There is a problem', 'There will be a problem', 'There used to be a problem', 'Haber.'],
      ['What does “tuvimos que quejarnos” mean?', 'We had to complain', 'We wanted to complain', 'We didn’t complain', 'We will complain', 'Tener que.'],
      ['What does “por primera vez” mean?', 'For the first time', 'At first', 'Firstly', 'For the last time', 'Experience.']
    ],
    'Phones and the internet': [
      ['What does “descargar” mean?', 'To download', 'To upload', 'To charge', 'To delete', 'Subir = upload.'],
      ['What does “la contraseña” mean?', 'Password', 'Contract', 'Screen', 'Account', 'Security.'],
      ['What does “estar enganchado” mean?', 'To be hooked', 'To be online', 'To be bored', 'To be engaged', 'Addiction.'],
      ['What does “el portátil” mean?', 'Laptop', 'Mobile phone', 'Tablet', 'Charger', 'Portable.'],
      ['How do you say “I spend too much time on social media”?', 'Paso demasiado tiempo en las redes sociales', 'Gasto demasiado dinero en las redes sociales', 'No uso nunca las redes sociales', 'Paso poco tiempo en internet', 'Pasar time.']
    ],
    'Advantages and dangers': [
      ['What does “el ciberacoso” mean?', 'Cyberbullying', 'Cybercrime', 'Cyber café', 'Online shopping', 'Acoso.'],
      ['What does “las noticias falsas” mean?', 'Fake news', 'False friends', 'Bad news', 'News feed', 'Misinformation.'],
      ['What does “fiable” mean?', 'Reliable', 'Faithful', 'Fiery', 'Fake', 'Trust.'],
      ['What does “el desconocido” mean?', 'Stranger', 'Unknown file', 'Disconnected', 'Discount', 'Online danger.'],
      ['How do you say “you should never share your password”?', 'Nunca deberías compartir tu contraseña', 'Siempre deberías compartir tu contraseña', 'Nunca compartí mi contraseña', 'No puedes cambiar tu contraseña', 'Conditional of deber.']
    ],
    'Model answer: technology': [
      ['What does “lo pasó fatal” mean?', 'She had an awful time', 'She had a great time', 'She passed easily', 'She died', 'Idiom.'],
      ['What does “deberían pasar menos tiempo” mean?', 'They should spend less time', 'They must spend more time', 'They spent less time', 'They will spend less time', 'Conditional.'],
      ['What does “habrá que” mean?', 'It will be necessary to', 'There is', 'There was', 'It would be good to', 'Future of hay que.'],
      ['What does “será todavía más importante” mean?', 'It will be even more important', 'It is still important', 'It was more important', 'It would be less important', 'Future.']
    ],
    'Home and town': [
      ['What does “las afueras” mean?', 'Outskirts', 'Outside', 'Suburban train', 'Countryside', 'Town.'],
      ['What does “el ayuntamiento” mean?', 'Town hall', 'Shopping centre', 'Sports centre', 'Library', 'Building.'],
      ['What does “la casa adosada” mean?', 'Semi-detached or terraced house', 'Detached house in its own grounds', 'Flat in a tall block', 'Cottage in the countryside', 'Housing.'],
      ['What does “no hay nada que hacer” mean?', 'There is nothing to do', 'There is lots to do', 'Nothing has to be done', 'There is no one there', 'Opinion.'],
      ['How do you say “before there was less traffic”?', 'Antes había menos tráfico', 'Ahora hay menos tráfico', 'Habrá menos tráfico', 'Antes hubo más tráfico', 'Imperfect.']
    ],
    'Environmental problems': [
      ['What does “la sequía” mean?', 'Drought', 'Flood', 'Fire', 'Storm', 'Dry.'],
      ['What does “los residuos” mean?', 'Waste', 'Residents', 'Recycling', 'Resources', 'Rubbish.'],
      ['What does “en peligro de extinción” mean?', 'Endangered', 'Extinct', 'Dangerous', 'Protected', 'Species.'],
      ['What does “el calentamiento global” mean?', 'Global warming', 'Climate change', 'Greenhouse effect', 'Central heating', 'Temperature.'],
      ['What does “cada vez hay más inundaciones” mean?', 'There are more and more floods', 'There are fewer floods', 'Every time it floods', 'There were floods once', 'Increase.']
    ],
    'Protecting the planet': [
      ['What does “malgastar” mean?', 'To waste', 'To spend', 'To save', 'To pollute', 'Opposite of ahorrar.'],
      ['What does “el comercio justo” mean?', 'Fair trade', 'Just commerce course', 'Local shop', 'Free trade', 'Ethical.'],
      ['What does “reutilizar” mean?', 'To reuse', 'To recycle', 'To reduce', 'To repair', 'Three Rs.'],
      ['How do you say “we should use less plastic”?', 'Deberíamos usar menos plástico', 'Debemos usar más plástico', 'Usamos menos plástico', 'Usaremos menos plástico', 'Conditional.'],
      ['What does “ducharse en vez de bañarse” mean?', 'To shower instead of having a bath', 'To have a bath instead of showering', 'To shower every day', 'To shower and bathe', 'En vez de.']
    ],
    'Social issues': [
      ['What does “las personas sin hogar” mean?', 'Homeless people', 'Unemployed people', 'Poor people', 'Lonely people', 'Hogar = home.'],
      ['What does “el desempleo” mean?', 'Unemployment', 'Employment', 'Inequality', 'Poverty', 'Work.'],
      ['What does “recaudar dinero” mean?', 'To raise money', 'To save money', 'To spend money', 'To give money back', 'Charity.'],
      ['What does “hacer de voluntario” mean?', 'To volunteer', 'To do as you like', 'To vote', 'To be willing', 'Voluntariado.'],
      ['What does “la desigualdad” mean?', 'Inequality', 'Disagreement', 'Discrimination', 'Unemployment', 'Social.']
    ],
    'Model answer: the environment': [
      ['What does “al salir de” mean?', 'When leaving', 'After arriving', 'Instead of leaving', 'Before going out', 'Al + inf.'],
      ['What does “en vez de” mean?', 'Instead of', 'As well as', 'Because of', 'In spite of', 'Alternative.'],
      ['What does “si todos usáramos…, habría” mean?', 'If everyone used…, there would be', 'If everyone uses…, there will be', 'When everyone used…, there was', 'If everyone had used…, there would have been', 'Si clause.'],
      ['What does “el problema más grave” mean?', 'The most serious problem', 'The biggest grave', 'A serious problem', 'The least serious problem', 'Superlative.']
    ]
  });
  Q('spt', {
    'Present tense': [
      ['What is “I go out” in Spanish?', 'salgo', 'salo', 'sale', 'salí', 'Irregular yo.'],
      ['What is the “nosotros” present form of hablar?', 'hablamos', 'hablemos', 'hablábamos', 'hablaremos', '-amos.'],
      ['What is “I know (a fact)” in Spanish?', 'sé', 'conozco', 'sabo', 'soy', 'Saber.'],
      ['What is the “ellos” present form of comer?', 'comen', 'coman', 'comían', 'comieron', '-en.'],
      ['Which use of the present is correct?', 'Mañana voy al médico (fixed arrangement)', 'Ayer voy al médico (last week)', 'Voy al médico hace dos años', 'Cuando era pequeño voy al médico', 'Arrangements.']
    ],
    'Present continuous': [
      ['How do you say “I am playing (right now)”?', 'estoy jugando', 'soy jugando', 'juego ahora mismo jugado', 'estoy jugado', 'Estar + gerund.'],
      ['What is the gerund of leer?', 'leyendo', 'leiendo', 'leendo', 'leído', 'Spelling change.'],
      ['What is the gerund of dormir?', 'durmiendo', 'dormiendo', 'duermiendo', 'dormido', 'o → u.'],
      ['What is the gerund of vivir?', 'viviendo', 'vivando', 'vivido', 'vive', '-iendo.']
    ],
    'Preterite tense': [
      ['What is “I went” in Spanish?', 'fui', 'iba', 'fue', 'voy', 'Ir = ser in preterite.'],
      ['What is “I did / made” in Spanish?', 'hice', 'hizo', 'hacía', 'haré', 'Irregular.'],
      ['What is “I played” in Spanish?', 'jugué', 'jugé', 'jugó', 'jugaba', 'Spelling change.'],
      ['What is “they read” (preterite) in Spanish?', 'leyeron', 'leieron', 'leían', 'leerán', 'y.'],
      ['Which word triggers the preterite?', 'ayer', 'siempre', 'mañana', 'normalmente', 'Finished time.']
    ],
    'Imperfect tense': [
      ['What is “I used to go” in Spanish?', 'iba', 'fui', 'voy', 'iré', 'Irregular imperfect.'],
      ['How do you say “I was ten years old” in Spanish?', 'tenía diez años', 'tuve diez años', 'era diez años', 'estaba diez años', 'Age in past.'],
      ['Which three verbs are irregular in the imperfect?', 'ser, ir and ver', 'ser, estar and tener', 'ir, hacer and decir', 'tener, poder and venir', 'Only three.'],
      ['What are the -ar imperfect endings?', '-aba, -abas, -aba…', '-ía, -ías, -ía…', '-é, -aste, -ó…', '-aré, -arás, -ará…', 'Habit.'],
      ['What does “había” mean?', 'There was / there were', 'There is', 'There will be', 'I have', 'Haber.']
    ],
    'Preterite or imperfect?': [
      ['How do you say “it was sunny” (description) in Spanish?', 'hacía sol', 'hizo sol', 'hace sol', 'hará sol', 'Description.'],
      ['Complete: “Mientras leía, … el teléfono.”', 'sonó', 'sonaba', 'suena', 'sonará', 'Interrupting action.'],
      ['Which sums up a finished event?', 'fue increíble', 'era increíble', 'es increíble', 'será increíble', 'Fue.'],
      ['How do you say “I lived there for three years” (finished) in Spanish?', 'Viví allí tres años', 'Vivía allí tres años', 'Vivo allí tres años', 'Viviré allí tres años', 'Fixed length: preterite.']
    ],
    'Perfect tense': [
      ['What is the past participle of hacer?', 'hecho', 'hacido', 'hizo', 'haciendo', 'Irregular.'],
      ['What is the past participle of escribir?', 'escrito', 'escribido', 'escribiendo', 'escribió', 'Irregular.'],
      ['How do you say “I have visited”?', 'he visitado', 'ha visitado', 'había visitado', 'visité', 'Haber + participle.'],
      ['What is the past participle of volver?', 'vuelto', 'volvido', 'volvió', 'vuelvo', 'Irregular.'],
      ['What is the past participle of romper?', 'roto', 'rompido', 'rompió', 'rompto', 'Broken.']
    ],
    'Pluperfect tense': [
      ['How do you say “I had eaten”?', 'había comido', 'he comido', 'comí', 'habré comido', 'Imperfect of haber.'],
      ['What does “nunca había visto” mean?', 'I had never seen', 'I have never seen', 'I will never see', 'I never saw it once', 'Pluperfect.'],
      ['How is the pluperfect formed?', 'Imperfect of haber + past participle', 'Present of haber + past participle', 'Future of haber + past participle', 'Imperfect of estar + gerund', 'Había + -ado/-ido.'],
      ['What does “ya habían salido” mean?', 'They had already left', 'They have already left', 'They already leave', 'They will have left', 'Before another past.']
    ],
    'Near future': [
      ['How do you say “I am going to play”?', 'voy a jugar', 'voy jugar', 'jugaré a ir', 'iba a jugar', 'Ir + a + inf.'],
      ['What does “van a construir” mean?', 'They are going to build', 'They built', 'They would build', 'They go to build every day', 'Near future.'],
      ['Which verb forms the near future?', 'ir', 'ser', 'estar', 'tener', 'Ir + a + infinitive.'],
      ['What does “vamos a viajar” mean?', 'We are going to travel', 'We travelled', 'Let’s go travelling yesterday', 'We used to travel', 'Plans.']
    ],
    'Future tense': [
      ['What is “I will have” in Spanish?', 'tendré', 'teneré', 'tendría', 'tuve', 'Irregular stem.'],
      ['What is “I will do” in Spanish?', 'haré', 'haceré', 'haría', 'hice', 'Irregular stem.'],
      ['What does “habrá” mean?', 'There will be', 'There would be', 'There was', 'There is', 'Future of hay.'],
      ['What are the future endings?', '-é, -ás, -á, -emos, -éis, -án', '-ía, -ías, -ía, -íamos…', '-aba, -abas, -aba…', '-o, -as, -a, -amos…', 'Added to infinitive.'],
      ['What is “I will go out” in Spanish?', 'saldré', 'saliré', 'saldría', 'salgo', 'Irregular stem.']
    ],
    'Conditional': [
      ['What does “me gustaría” mean?', 'I would like', 'I will like', 'I liked', 'I like', 'Conditional.'],
      ['What does “debería” mean?', 'I should', 'I must', 'I owed', 'I will have to', 'Advice.'],
      ['What does “podría” mean?', 'I could', 'I can', 'I will be able', 'I could (in the past, once)', 'Possibility.'],
      ['What are the conditional endings?', '-ía, -ías, -ía, -íamos…', '-é, -ás, -á, -emos…', '-aba, -abas, -aba…', '-e, -es, -e, -emos…', 'Added to infinitive.']
    ],
    'Present subjunctive': [
      ['How is the present subjunctive formed?', 'yo present, drop -o, add opposite endings', 'Infinitive plus -ía endings', 'Preterite stem plus -ra endings', 'Haber plus a past participle', 'Opposite vowel.'],
      ['What is the subjunctive of ser (yo)?', 'sea', 'soy', 'era', 'fuera', 'Irregular.'],
      ['Complete: “Quiero que mis padres me … salir.”', 'dejen', 'dejan', 'dejarán', 'dejaron', 'Two subjects.'],
      ['What does “ojalá haga sol” mean?', 'I hope it’s sunny', 'It was sunny', 'It will be sunny', 'It’s always sunny', 'Wish.'],
      ['Which needs the subjunctive?', 'Quiero que vayas', 'Quiero ir', 'Creo que es justo', 'Sé que vienes', 'Two subjects.']
    ],
    'Si clauses': [
      ['Complete: “Si llueve, me … en casa.”', 'quedaré', 'quedaría', 'quedara', 'quedé', 'Present → future.'],
      ['Complete: “Si tuviera dinero, …”', 'viajaría', 'viajaré', 'viajo', 'viaje', 'Imperfect subj. → conditional.'],
      ['What does “si pudiera” mean?', 'If I could', 'If I can', 'If I will be able', 'If I had been able', 'Imperfect subjunctive.'],
      ['How is the imperfect subjunctive formed?', 'ellos preterite, drop -ron, add -ra', 'yo present, drop -o, add -e', 'infinitive plus -ía', 'haber plus participle', 'Tuvieron → tuviera.'],
      ['Which can never follow “si”?', 'The future', 'The present', 'The imperfect subjunctive', 'The preterite', 'Nor conditional.']
    ]
  });
  Q('spg', {
    'Ser and estar': [
      ['Which verb is used for location?', 'estar', 'ser', 'tener', 'haber', 'Madrid está en España.'],
      ['What does “está aburrido” mean?', 'He is bored', 'He is boring', 'It was boring', 'He bores me', 'Estar = state.'],
      ['Which verb is used for nationality?', 'ser', 'estar', 'tener', 'llamarse', 'Identity.'],
      ['How do you say “I am tired”?', 'estoy cansado', 'soy cansado', 'tengo cansado', 'hay cansado', 'Temporary.']
    ],
    'Gustar-type verbs': [
      ['Complete: “Me … los perros.”', 'gustan', 'gusta', 'gusto', 'gustas', 'Plural noun.'],
      ['What does “le gusta” mean?', 'He / she likes', 'I like', 'They like', 'You (plural) like', 'Le.'],
      ['What does “me queda bien” mean?', 'It suits me / it fits me', 'I stay well', 'I feel well', 'It’s left for me', 'Clothes.'],
      ['What does “me faltan” mean?', 'I am missing / I lack', 'I fail', 'They miss me', 'I am late', 'Faltar.']
    ],
    'Reflexive verbs': [
      ['What does “me acuesto” mean?', 'I go to bed', 'I get up', 'I get dressed', 'I have a shower', 'Acostarse.'],
      ['What does “me visto” mean?', 'I get dressed', 'I see myself', 'I have fun', 'I wash', 'Vestirse.'],
      ['Where does the pronoun go in the perfect tense?', 'Before haber: me he levantado', 'After haber: he me levantado', 'On the participle: he levantadome', 'At the end of the sentence', 'Position.'],
      ['What does “me divierto” mean?', 'I have fun', 'I get divorced', 'I get bored', 'I go out', 'Divertirse.']
    ],
    'Radical-changing verbs': [
      ['What is “I can” in Spanish?', 'puedo', 'podo', 'pudo', 'pedo', 'o → ue.'],
      ['What is “I ask for / order” in Spanish?', 'pido', 'pedo', 'pedí', 'pide', 'e → i.'],
      ['What is “we want” in Spanish?', 'queremos', 'quieremos', 'quiseremos', 'queramos', 'Boot rule.'],
      ['What is “I play” in Spanish?', 'juego', 'jugo', 'juga', 'jugué', 'u → ue.']
    ],
    'Verb + infinitive structures': [
      ['What does “volver a + infinitive” mean?', 'To do again', 'To return home', 'To stop doing', 'To have just done', 'Again.'],
      ['What does “al llegar” mean?', 'On arriving', 'To arrive', 'After arriving later', 'Before arriving', 'Al + inf.'],
      ['How do you say “I have been studying for five years” using llevar?', 'llevo cinco años estudiando', 'llevé cinco años estudiar', 'llevo estudiar cinco años', 'llevaba cinco años estudiado', 'Llevar + gerund.'],
      ['What does “hay que” mean?', 'You have to / one must', 'There is', 'There will be', 'I have to', 'Impersonal.']
    ],
    'Commands': [
      ['What is the positive tú command of hablar?', 'habla', 'hables', 'hable', 'hablas', 'él form.'],
      ['What is the irregular tú command of venir?', 'ven', 'viene', 'venga', 'vengas', 'Irregular.'],
      ['What is the negative tú command of fumar?', 'no fumes', 'no fuma', 'no fumas', 'no fume', 'Subjunctive.'],
      ['What is the irregular tú command of hacer?', 'haz', 'hace', 'haga', 'hazte', 'Irregular.']
    ],
    'Adjective agreement': [
      ['How do you say “some tall girls” in Spanish?', 'unas chicas altas', 'unas chicas alta', 'unas chicas altos', 'unas chica altas', 'Agree.'],
      ['What happens to bueno before a masculine singular noun?', 'It becomes buen', 'It becomes buena', 'It stays bueno', 'It becomes bien', 'Un buen amigo.'],
      ['What does “un gran día” mean?', 'A great day', 'A big day (size)', 'A long day', 'A grand old day', 'Before noun.'],
      ['How do you say “some orange T-shirts” in Spanish?', 'unas camisetas naranja', 'unas camisetas naranjas', 'unas camisetas naranjos', 'unas camiseta naranja', 'Noun colour.']
    ],
    'Comparatives and superlatives': [
      ['What does “tan … como” mean?', 'As … as', 'More … than', 'Less … than', 'So much … that', 'Equal.'],
      ['What does “mayor” mean when describing a sibling?', 'Older', 'Bigger', 'Better', 'Major', 'Menor = younger.'],
      ['What does “carísimo” mean?', 'Extremely expensive', 'Quite expensive', 'Cheaper', 'Dear friend', '-ísimo.'],
      ['How do you say “more than a hundred people”?', 'más de cien personas', 'más que cien personas', 'tan cien personas', 'menos de cien personas', 'Más de + number.']
    ],
    'Object pronouns': [
      ['What does “lo compré” mean?', 'I bought it', 'I bought him a present', 'He bought it', 'I will buy it', 'Direct object.'],
      ['What does “le di un regalo” mean?', 'I gave him / her a present', 'He gave me a present', 'I gave it to them', 'I bought a present', 'Indirect object.'],
      ['What does “se lo di” mean?', 'I gave it to him / her', 'He gave it to himself', 'I gave myself it', 'They gave it', 'le → se.'],
      ['Where can the pronoun go with an infinitive?', 'On the end: voy a comprarlo', 'Only after the sentence', 'Between voy and a', 'It cannot be used', 'Position.']
    ],
    'Por and para': [
      ['How do you say “in order to pass” in Spanish?', 'para aprobar', 'por aprobar', 'porque aprobar', 'por eso aprobar', 'Purpose: para.'],
      ['How do you say “in the morning” in Spanish?', 'por la mañana', 'para la mañana', 'en la mañana por', 'a la mañana para', 'Time of day.'],
      ['How do you say “thanks for” in Spanish?', 'gracias por', 'gracias para', 'gracias de', 'gracias que', 'Exchange.'],
      ['How do you say “for me” (recipient) in Spanish?', 'para mí', 'por mí', 'para me', 'por me', 'Recipient.']
    ],
    'Negatives': [
      ['What does “no … nadie” mean?', 'Nobody', 'Nothing', 'Never', 'Neither', 'Person.'],
      ['What does “ya no” mean?', 'No longer', 'Not yet', 'Already', 'Never', 'Change.'],
      ['What does “tampoco” mean?', 'Not either / neither', 'Also', 'Too much', 'Never', 'Agreement in negative.'],
      ['What does “no … ni … ni” mean?', 'Neither … nor', 'Either … or', 'Both … and', 'Not only … but', 'Two negatives.']
    ],
    'Relative pronouns': [
      ['What does “lo que más me gusta es” mean?', 'What I like most is', 'Who I like most is', 'The one I like is', 'Which I liked most', 'Lo que.'],
      ['What does “cuyo” mean?', 'Whose', 'Where', 'Which', 'Who', 'Possession.'],
      ['What does “lo cual” refer to?', 'A whole idea', 'A single person', 'A place', 'A time', 'Which.'],
      ['What does “donde” mean as a relative?', 'Where', 'When', 'Whose', 'Who', 'Place.']
    ]
  });
  Q('spl', {
    'How the paper works': [
      ['How many marks is the Listening dictation (Section B)?', '10', '40', '25', '5', 'Section A is 40.'],
      ['What language are Section A answers in?', 'English, or by choosing options', 'Spanish only', 'Either, but Spanish scores more', 'Spanish for Higher only', 'Never Spanish.'],
      ['What do you do in the dictation?', 'Write down short Spanish sentences you hear', 'Translate a passage into English', 'Answer questions in Spanish', 'Read a passage aloud', 'Section B.'],
      ['How long is there to check at the end?', 'About 2 minutes', 'About 10 minutes', 'No time at all', 'About 30 seconds per question', 'Check.']
    ],
    'Dictation: sounds and spelling': [
      ['How is “ll” pronounced?', 'Like the “y” in yes', 'Like “l” in lamp', 'Like “j” in jam', 'Silent', 'Llamo.'],
      ['How is “j” pronounced?', 'A throaty “h”', 'Like English “j”', 'Like “y”', 'Silent', 'Jugar.'],
      ['Which letter is always silent?', 'h', 'j', 'v', 'z', 'Hablar.'],
      ['How is “qu” pronounced?', 'A “k” sound', 'A “kw” sound', 'A “ch” sound', 'A “g” sound', 'Queso.'],
      ['How many times is each dictation sentence heard?', 'Three', 'Once', 'Twice', 'Five', 'Higher.'],
      ['How is “g” pronounced before e or i?', 'A throaty “h”', 'A hard “g”', 'Like “y”', 'Silent', 'Gente.']
    ],
    'Listening tactics': [
      ['What should you do in the reading time?', 'Read every question and predict vocabulary', 'Start writing answers', 'Close your eyes', 'Read only the first question', 'Prepare.'],
      ['Why be wary of the first thing mentioned?', 'It is often a distractor', 'It is always the answer', 'It is in English', 'It is repeated', 'Trap.'],
      ['What tells you the tense?', 'Time phrases', 'The speaker’s accent', 'The volume', 'The length of the clip', 'Ayer, mañana.'],
      ['What should you do if unsure?', 'Never leave a blank', 'Write in Spanish', 'Leave it blank', 'Write two answers', 'Guess.']
    ]
  });
  Q('sps', {
    'How the test works': [
      ['How long is the preparation time?', '15 minutes', '5 minutes', '30 minutes', 'None', 'Notes allowed.'],
      ['How many marks is the photo card?', '25', '10', '15', '40', 'Biggest task.'],
      ['How many marks is the role-play?', '10', '25', '15', '5', '1 to 1.5 minutes.'],
      ['Who marks the speaking test?', 'AQA, from the recording', 'Your teacher', 'Another student', 'The school head', 'Recorded.']
    ],
    'Role-play': [
      ['How many tasks are in the role-play?', '5', '3', '8', '10', '2 marks each.'],
      ['How do you ask “Is there…?” in Spanish?', '¿Hay…?', '¿Puedo…?', '¿Dónde está…?', '¿Cuánto cuesta…?', 'Ask a question.'],
      ['What should every role-play answer contain?', 'A verb', 'A subjunctive', 'An opinion', 'A question', 'Accurate.'],
      ['What does “¿Cuánto cuesta…?” mean?', 'How much does … cost?', 'How many are there?', 'How long does it take?', 'When does it start?', 'Price.']
    ],
    'Reading aloud': [
      ['Where is the stress in “casa”?', 'The second-to-last syllable', 'The last syllable', 'The first and last', 'It has no stress', 'Ends in a vowel.'],
      ['Where is the stress in “ciudad”?', 'The last syllable', 'The second-to-last syllable', 'The first syllable', 'It varies', 'Ends in d.'],
      ['What does a written accent show?', 'An exception to the stress rules', 'That the word is a question', 'That the word is plural', 'That a letter is silent', 'Música.'],
      ['How many marks are for the reading itself?', '5', '10', '15', '2', 'Then 10 for questions.']
    ],
    'Photo card': [
      ['How many photos are on the card?', 'Two', 'One', 'Three', 'Four', 'One theme.'],
      ['What happens if you ignore one photo?', 'You lose a mark', 'Nothing', 'You fail', 'You get extra time', 'Say something about each.'],
      ['How many marks are for the conversation?', '20', '5', '10', '25', '15 + 5.'],
      ['What does “Háblame de las fotos” mean?', 'Tell me about the photos', 'Take a photo', 'Look at the photos', 'Choose a photo', 'First question.']
    ],
    'Common questions': [
      ['What does “¿Qué hiciste el fin de semana pasado?” ask?', 'What did you do last weekend?', 'What do you do at weekends?', 'What will you do next weekend?', 'What would you do at the weekend?', 'Preterite.'],
      ['What does “¿Cómo sería tu trabajo ideal?” ask?', 'What would your ideal job be like?', 'What is your job like?', 'What was your ideal job?', 'Where will you work?', 'Conditional.'],
      ['What does “¿Te llevas bien con tus padres?” ask?', 'Do you get on well with your parents?', 'Do you take your parents out?', 'Do you live with your parents?', 'Do your parents work?', 'Llevarse.'],
      ['Which question asks about next summer?', '¿Qué vas a hacer el verano que viene?', '¿Qué hiciste el verano pasado?', '¿Qué haces en verano?', '¿Qué hacías en verano?', 'Near future.']
    ]
  });
  Q('spr', {
    'How the paper works': [
      ['How many marks is the Reading translation?', '10', '40', '25', '15', 'Spanish → English.'],
      ['What language are Section A questions in?', 'English', 'Spanish', 'Both', 'Spanish at Higher', 'All in English.'],
      ['How many marks is Section A of Reading?', '40', '10', '25', '50', 'Comprehension.'],
      ['Where do the texts come from?', 'Adapted from authentic sources', 'Written by students', 'Old textbooks only', 'Spanish novels only', 'Range.']
    ],
    'Translation into English': [
      ['What should you do first?', 'Read the whole passage for gist', 'Translate word by word', 'Start with the last line', 'Skip hard sentences', 'Gist.'],
      ['Which small words are often missed?', 'muy, también, nunca, ya', 'el, la, los, las', 'y, o, pero', 'yo, tú, él', 'Meaning.'],
      ['What must you keep for each verb?', 'Its tense', 'Its Spanish spelling', 'Its position', 'Its accent', 'Accuracy.'],
      ['Should you add your own ideas?', 'No', 'Yes, to improve it', 'Only at the end', 'Only for Higher', 'Natural, not paraphrased.']
    ],
    'Reading tactics': [
      ['What should you read first?', 'The question', 'The whole text twice', 'The last paragraph', 'The title only', 'Focus.'],
      ['What can trap you when using cognates?', 'False friends', 'Accents', 'Plurals', 'Capital letters', 'Embarazada.'],
      ['How can you work out unknown words?', 'Context and word families', 'Skip them', 'Guess randomly', 'Translate letter by letter', 'Deduce.'],
      ['What can change the meaning of a sentence?', 'Negatives and time phrases', 'Full stops', 'Capital letters', 'Font size', 'No, nunca, ayer.']
    ]
  });
  Q('spw', {
    'How the paper works': [
      ['How many marks is the English-to-Spanish translation?', '10', '15', '25', '5', 'Question 1.'],
      ['About how many words is Question 2?', '90', '150', '50', '200', '15 marks.'],
      ['About how many words is Question 3?', '150', '90', '250', '50', '25 marks.'],
      ['How many bullet points must Question 3 cover?', 'Both', 'One', 'Four', 'None', 'Choice of two.']
    ],
    'Translation into Spanish': [
      ['Why do accents matter in translation?', 'They can change meaning (esta / está)', 'They are optional', 'They only matter in names', 'They add bonus marks', 'Accuracy.'],
      ['What should you do if you don’t know a word?', 'Say it another way', 'Leave a gap', 'Write it in English', 'Skip the sentence', 'Paraphrase.'],
      ['What should you spot before starting?', 'The tense of every verb', 'The longest word', 'The number of sentences', 'The punctuation', 'Tenses.'],
      ['What must every adjective do?', 'Agree with its noun', 'Go before the noun', 'End in -o', 'Have an accent', 'Agreement.']
    ],
    'The 90-word task': [
      ['How many sentences per bullet point?', '2 or 3', '1', '6', '10', 'Cover all.'],
      ['How are the 15 marks split?', '10 message, 5 range and accuracy', '5 message, 10 accuracy', '15 accuracy', '7 and 8', 'Content first.'],
      ['What should you leave time for at the end?', 'Checking verbs, agreements and accents', 'Writing a second answer', 'Adding a title', 'Counting every word', 'Accuracy.'],
      ['What should each section include?', 'An opinion and a reason', 'A question', 'A subjunctive', 'A list of nouns', 'Develop.']
    ],
    'The 150-word task': [
      ['How many time frames should you use?', 'At least three', 'One', 'Two only', 'None needed', 'Past, present, future.'],
      ['Why not write far beyond 150 words?', 'More words means more chances for errors', 'Examiners stop reading at 150', 'It loses a mark per word', 'It isn’t allowed', 'Quality.'],
      ['How are the 25 marks split?', '15 message, 10 range and accuracy', '10 message, 15 accuracy', '25 accuracy', '20 and 5', 'Content.'],
      ['Which is an example of complex language?', 'A si clause', 'A list of colours', 'Me gusta', 'Es bueno', 'Top marks.']
    ],
    'Phrases for top marks': [
      ['What does “tengo ganas de” mean?', 'I’m looking forward to / I feel like', 'I have to / I must', 'I have won / I earned', 'I have just / I recently', 'Ganas.'],
      ['What does “es una pena que” need after it?', 'The subjunctive', 'The future', 'The preterite', 'An infinitive', 'Emotion.'],
      ['What does “después de haber terminado” mean?', 'After having finished', 'Before finishing', 'While finishing', 'Having to finish', 'Perfect infinitive.'],
      ['What does “me encantaría” mean?', 'I would love to', 'I loved it', 'I love it', 'I will love it', 'Conditional.'],
      ['What does “habría que” mean?', 'We would need to', 'There would be', 'There was', 'We have to', 'Conditional of hay que.']
    ],
    'How to revise Spanish': [
      ['How often should you do flashcards?', '10 to 15 minutes every day', 'One long session a month', 'Only the night before', 'Once a week for two hours', 'Spacing.'],
      ['Why practise English to Spanish?', 'It helps writing and speaking', 'It helps listening only', 'It helps reading only', 'It isn’t useful', 'Both directions.'],
      ['How should you learn a model answer?', 'Cover it, rewrite it, then check', 'Read it once', 'Copy it out ten times', 'Highlight it', 'Retrieval.'],
      ['What trains your ear for dictation?', 'Daily listening to Spanish audio', 'Reading silently', 'Writing lists', 'Watching English films', 'Ear.']
    ]
  });
})();
