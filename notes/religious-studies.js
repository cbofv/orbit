/* The Orchard: Religious Studies notes (AQA GCSE Religious Studies A 8062: Christianity, Buddhism and Themes A, B, D and E).
   This file is the single source for these notes: app.js starts each NOTES entry empty and applyExtraNotes()
   fills it from here. Each subtopic has a summary (s), key points (p), sections such as influences and
   12-mark angles, an exam-style question in the 2026 format (1, 1, 4, 6 and 12 marks) with mark-scheme points,
   common mistakes, diagrams (figs, drawn in notes/figs-religious-studies.js) and a Grade 9 tip. Key teachings
   (sources of authority) are in app.js; hand-written flashcards are in notes/cards-religious-studies.js. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ Paper 1: Christianity, beliefs and teachings ============ */
  add('cbel', {

    /* ---- The nature of God ---- */
    'Omnipotence': {
      s: 'Christians believe God is omnipotent: all-powerful, able to do anything that is logically possible.',
      p: [
        'God created the universe from nothing (<i>ex nihilo</i>), showing limitless power.',
        'His power is shown in miracles, the incarnation and the resurrection.',
        'Jesus taught that “with God all things are possible” (Matthew 19:26).',
        'Christians trust God is in control, which brings comfort and hope.',
        'Some argue God limits his own power to give humans free will.',
        '<b>Monotheism:</b> Christians believe in one God (“The Lord our God is one Lord”, Mark 12:29), known as Father, Son and Holy Spirit.',
        'Omnipotence is shown in the Bible: the creation, the plagues and the parting of the Red Sea (Exodus 14), and Jesus’s miracles, such as calming the storm (Mark 4).',
        '“Logically possible” matters: God cannot do contradictions (make a square circle) or act against his own nature (do evil).',
      ],
      more: [
        ['Influence on Christians today', [
          'Praying for help, trusting God can act.',
          'Confidence that good will ultimately triumph over evil.',
          'Humility and worship before a God far greater than humans.',
        ]],
        ['12-mark angles', [
          '<b>For “omnipotence is God’s most important quality”:</b> without power, God could not create, save or keep his promises.',
          '<b>Against:</b> “God is love” (1 John 4:8); love explains why God uses his power at all.',
          '<b>Conclusion idea:</b> the qualities depend on each other. Power without love would be frightening; love without power would be helpless.',
        ]],
        ['Exam-style question', [
          'Which one of the following means “all-powerful”? A Omnibenevolent B Omnipotent C Omniscient D Monotheism [1 mark]',
          '✓ B Omnipotent',
          'Explain two ways in which belief in God’s omnipotence influences Christians today. [4 marks]',
          '✓ They pray for help (1) because they trust that God has the power to act in their lives, e.g. to heal or give strength (1)',
          '✓ They have hope in difficult times (1) because an all-powerful God can bring good out of evil and will defeat it in the end (1)',
          '✓ They worship God with awe and humility (1) as God is far greater than any human (1)',
        ]],
        ['Common mistakes', [
          'Confusing omnipotent (all-powerful) with omniscient (all-knowing) or omnibenevolent (all-loving).',
          'Saying omnipotence means God can do anything at all: most Christians say God cannot do what is logically impossible or against his nature.',
        ]],
      ],
      figs: [
        ['', 'r-god-nature', 'The nature of God: what each quality means and how it influences Christians.'],
      ],
      g9: 'Link omnipotence to the problem of evil: if God is all-powerful, why allow suffering? Show how Christians reconcile the two, for example through free will, or the idea that God’s power is shown in self-giving love on the cross.',
    },
    'Love and justice': {
      s: 'God is omnibenevolent (all-loving) and just (fair, rewarding good and punishing wrongdoing).',
      p: [
        '“God is love” (1 John 4:8).',
        'God’s love is shown above all in sending Jesus (John 3:16).',
        'God is just: he cares about fairness and judges righteously.',
        'Justice and love work together: God judges but also forgives.',
        'Christians are inspired to show love and work for justice themselves.',
        'The parable of the sheep and the goats (Matthew 25:31–46) shows God judging people on how they treated the poor, linking justice to love.',
        'Amos: “Let justice roll on like a river” (Amos 5:24) inspires Christian campaigning for social justice.',
        'Divergent views: some Christians emphasise God’s mercy and universal love; others emphasise judgement and the need for repentance.',
      ],
      more: [
        ['Influence on Christians today', [
          'Showing agape, selfless love, to others.',
          'Campaigning against injustice such as poverty or racism.',
          'Accepting God’s forgiveness and forgiving others.',
        ]],
        ['Exam-style question', [
          'Give one example of how a Christian might show God’s love to others. [1 mark]',
          '✓ any one: volunteering at a food bank / giving to charity / forgiving someone / caring for the sick',
          'Explain two ways in which belief that God is just influences Christians today. [4 marks]',
          '✓ They campaign against injustice (1), e.g. supporting fair trade or opposing racism, because they believe God cares about fairness (1)',
          '✓ They try to live good lives (1) because they believe a just God will judge them on their actions (Matthew 25) (1)',
          '✓ They trust that wrongs will be put right (1), which gives hope to victims of injustice (1)',
        ]],
        ['Common mistakes', [
          'Treating love and justice as opposites: Christians see justice as part of God’s love.',
          'Writing about loving people in general without linking it to belief that God is love.',
        ]],
      ],
      figs: [
        ['', 'r-god-nature', 'The nature of God.'],
      ],
      g9: 'Explain the apparent tension: how can a loving God punish? Many Christians answer that justice is part of love, because a God who ignored cruelty would not truly love its victims, and that the cross is where justice and mercy meet.',
    },
    'The problem of evil and suffering': {
      s: 'If God is all-powerful and all-loving, why does evil exist? This is one of the strongest challenges to belief in God.',
      p: [
        '<b>Moral evil:</b> caused by humans (murder, war). <b>Natural evil:</b> caused by nature (earthquakes, disease).',
        'The “inconsistent triad”: an omnipotent, omnibenevolent God and the existence of evil seem incompatible.',
        '<b>Free will:</b> God gave humans freedom, which makes moral evil possible.',
        '<b>Soul-making:</b> suffering helps people develop virtues such as courage and compassion.',
        '<b>The Fall:</b> evil entered the world through Adam and Eve’s disobedience.',
        '<b>Mystery:</b> humans cannot fully understand God’s plan, as in the Book of Job.',
        'Evil and suffering can lead people to question God’s nature or existence (atheism and agnosticism), but many believers say suffering has drawn them closer to God.',
      ],
      more: [
        ['Christian responses', [
          'Following Jesus’s example by helping those who suffer.',
          'Prayer, and trust that “all things work together for good to them that love God” (Romans 8:28).',
          'Belief that Jesus suffered too, so God shares human pain.',
        ]],
        ['Non-religious view', [
          'Many atheists argue the problem of evil shows God does not exist, or is not both all-loving and all-powerful.',
        ]],
        ['Exam-style question', [
          'Explain two Christian responses to the problem of evil and suffering. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Free will: God gave humans freedom to choose, so moral evil comes from misuse of that freedom (1), and a world without freedom would have no real love or goodness (1)',
          '✓ Christians respond practically by helping those who suffer (1), following Jesus’s example of healing and caring for the sick (1)',
          '✓ Source named, e.g. the Book of Job / the Parable of the Sheep and the Goats / Romans 8:28 (1)',
          '✓ Source applied, e.g. Job shows humans cannot understand God’s reasons, so they should keep faith in suffering (1)',
          '‘Evil and suffering prove that God does not exist.’ Evaluate this statement. [12 marks]',
          '✓ For: the inconsistent triad: an all-powerful, all-loving God would stop evil; natural evil (such as tsunamis) has no human cause; the scale of suffering is hard to justify',
          '✓ Against: free will explains moral evil; soul-making: suffering builds virtues; Job: God’s reasons are beyond us; Jesus suffered too, so God shares our pain',
          '✓ Conclusion weighs, e.g. evil is a strong challenge but does not prove God does not exist, because many responses are coherent; natural evil remains the hardest part',
        ]],
        ['Common mistakes', [
          'Not distinguishing moral evil (caused by humans) from natural evil (caused by nature).',
          'Giving responses without saying which part of the problem they answer: free will explains moral evil, not natural evil.',
        ]],
      ],
      figs: [
        ['', 'r-evil-triad', 'The problem of evil: why evil seems to challenge belief in God.'],
        ['Christian responses', 'r-evil-resp', 'Christian responses to the problem of evil.'],
      ],
      g9: 'Natural evil is harder to explain than moral evil, because no human chose it. Strong answers admit this and show how Christians respond practically (prayer, helping victims, hope of a world without suffering), not only in theory.',
    },
    'The Trinity': {
      s: 'Christians believe in one God in three persons: the Father, the Son and the Holy Spirit.',
      p: [
        'Each person is fully God, but there is only one God.',
        '<b>Father:</b> creator and loving parent. <b>Son:</b> God incarnate in Jesus. <b>Holy Spirit:</b> God’s presence and power in the world today.',
        'All three are present at Jesus’s baptism (Matthew 3:16–17).',
        'Jesus commanded baptism in the name of the Father, the Son and the Holy Spirit (Matthew 28:19).',
        'The belief was formalised in the Nicene Creed (325 CE).',
        'The Nicene Creed (325 CE, expanded in 381 CE) states that the Son is “of one substance with the Father”.',
        'The three persons are not three parts of God, or three gods: each is fully God, and they are one in nature.',
      ],
      more: [
        ['Influence on Christians today', [
          'Prayers and blessings often name all three persons.',
          'Christians relate to God as creator, saviour and guide.',
          'It encourages community and relationship in church life.',
        ]],
        ['12-mark angles', [
          '<b>Helpful:</b> it explains how God can be both beyond the universe and personally present.',
          '<b>Unhelpful:</b> it is confusing, can sound like three gods, and is not stated directly in the Bible.',
        ]],
        ['Exam-style question', [
          'Which one of the following is the Christian belief that there is one God in three persons? A Incarnation B Atonement C Trinity D Resurrection [1 mark]',
          '✓ C Trinity',
          'Explain two Christian beliefs about the Trinity. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ God is one but has three persons, Father, Son and Holy Spirit (1), each fully God, not three gods (1)',
          '✓ Each person has a role: the Father creates, the Son became human to save, the Spirit guides and strengthens believers today (1); so Christians relate to God in three ways (1)',
          '✓ Source named, e.g. Matthew 3:16–17 / Matthew 28:19 / the Nicene Creed (1)',
          '✓ Source applied, e.g. at Jesus’s baptism the Son is baptised, the Spirit descends like a dove and the Father speaks, so all three are present (1)',
        ]],
        ['Common mistakes', [
          'Describing the Trinity as three gods, or as God changing between three forms.',
          'Forgetting the Holy Spirit’s role in the world today.',
        ]],
      ],
      figs: [
        ['', 'r-trinity', 'The Shield of the Trinity: each person is God, but each is not the others.'],
      ],
      g9: 'The Trinity is a mystery, but Christians argue it shows God is a relationship of love within himself, which is why love is central to Christian life. Analogies (water as ice, liquid and steam) help but are imperfect, and saying so shows depth.',
    },

    /* ---- Creation and the afterlife ---- */
    'Creation': {
      s: 'Christians believe God created the universe; the Bible describes this in Genesis 1–2.',
      p: [
        '“In the beginning God created the heaven and the earth” (Genesis 1:1).',
        'The Spirit of God moved over the waters (Genesis 1:2), showing the Spirit’s role.',
        'John 1:1–3 shows the Word (Jesus) was present and active in creation.',
        'So all three persons of the Trinity were involved.',
        'Humans are made in God’s image (Genesis 1:27).',
      ],
      more: [
        ['Different Christian views', [
          '<b>Literal:</b> the world was made in six 24-hour days, as the Bible is the word of God.',
          '<b>Non-literal:</b> Genesis teaches truths about God and purpose, not science.',
          '<b>Catholic view:</b> no conflict between faith and science; the Big Bang can be God’s method.',
        ]],
        ['Exam-style question', [
          'Explain two Christian beliefs about creation. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ God created the universe from nothing by his word (1), showing he is omnipotent and the world belongs to him (1)',
          '✓ The Word (the Son) and the Spirit were involved too (1), so creation was the work of the whole Trinity (1)',
          '✓ Source named, e.g. Genesis 1:1–3 / John 1:1–3 (1)',
          '✓ Source applied, e.g. John 1:3 says “All things were made by him”, showing the Son was active in creation (1)',
          'Explain two ways in which belief in God as creator influences Christians today. [4 marks]',
          '✓ They care for the environment as stewards (1) because the world belongs to God (1)',
          '✓ They value every human life (1) because all are made in God’s image (Genesis 1:27) (1)',
        ]],
        ['Common mistakes', [
          'Saying all Christians reject the Big Bang: most accept it as how God created.',
          'Forgetting the role of the Word and the Spirit, which the specification asks for.',
        ]],
      ],
      figs: [
        ['', 'r-creation', 'Genesis 1 and John 1: the whole Trinity at work in creation.'],
        ['Different Christian views', 'r-creation-views', 'Different Christian views about Genesis.'],
      ],
      g9: 'Christians read Genesis differently: <b>literalists</b> believe in six literal days; <b>non-literalists</b> see it as a symbolic account of why the universe exists, compatible with the Big Bang and evolution. Explaining both is essential for “different views” questions.',
    },
    'Resurrection and life after death': {
      s: 'Christians believe in life after death because Jesus rose from the dead.',
      p: [
        'Jesus’s resurrection shows death is not the end (1 Corinthians 15).',
        'Paul teaches the dead will be raised with a spiritual body.',
        'Jesus promised a place for his followers: “In my Father’s house are many mansions” (John 14:2).',
        'Some believe the soul goes to God immediately after death; others that the dead await a final resurrection on the Day of Judgement.',
        'Christians believe that after death they will be resurrected, based on Jesus’ own resurrection: “I am the resurrection and the life” (John 11:25).',
        'Catholic view: the soul is judged immediately at death (particular judgement), with bodily resurrection at the end of time; some Protestants believe the soul “sleeps” until the Last Judgement.',
        'Belief in the afterlife is important because it gives hope, comfort in grief and meaning to life, and motivates Christians to live as God wants.',
      ],
      more: [
        ['Influence on Christians today', [
          'Funerals focus on hope rather than despair.',
          'Living a good life in preparation for judgement.',
          'Less fear of death.',
        ]],
        ['Exam-style question', [
          'Explain two ways in which belief in life after death influences Christians today. [4 marks]',
          '✓ They feel hope rather than despair at funerals (1) because they believe the person will be raised to new life with God (1)',
          '✓ They try to live good lives (1) because they believe they will be judged and want to be with God after death (1)',
          '✓ They are less afraid of death (1) because Jesus’s resurrection shows death has been defeated (1)',
        ]],
        ['Common mistakes', [
          'Writing “influence” answers that describe the belief but not what Christians do because of it.',
          'Mixing up the resurrection of Jesus with the resurrection of the dead at the end of time.',
        ]],
      ],
      figs: [
        ['', 'r-afterlife', 'Christian beliefs about life after death.'],
      ],
      g9: 'Explain why it matters: belief in resurrection gives life meaning, comfort in grief and motivation to live morally. Paul argues that without it Christian faith would be pointless (1 Corinthians 15:14).',
    },
    'Judgement': {
      s: 'Christians believe God will judge everyone after death, on their faith and their actions.',
      p: [
        'Some believe judgement happens straight after death; others at the end of time (the Last Judgement).',
        'The Parable of the Sheep and the Goats (Matthew 25:31–46) shows people judged on how they treated those in need.',
        'Jesus will be the judge.',
        'Judgement is fair because God is just.',
        'Some believe salvation depends on faith in Jesus (“For it is by grace you have been saved, through faith”, Ephesians 2:8); others stress that faith must be shown in actions (James 2:17, “faith without deeds is dead”).',
        'The sheep and the goats parable is often used: those who helped the needy are welcomed into heaven.',
        'Many believe Jesus will return (the Second Coming, or Parousia) to judge the living and the dead, as the Apostles’ and Nicene Creeds say.',
      ],
      more: [
        ['Influence on Christians today', [
          'Helping the hungry, the sick and prisoners.',
          'Repenting and seeking forgiveness.',
          'Taking moral choices seriously.',
        ]],
        ['Exam-style question', [
          'Explain two Christian beliefs about judgement. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Everyone will be judged by God after death or at the end of time (1), with Jesus as judge (1)',
          '✓ People will be judged on their faith and how they treated others (1), so those who helped the needy are rewarded (1)',
          '✓ Source named, e.g. Matthew 25:31–46 / John 3:16 / the Apostles’ Creed (1)',
          '✓ Source applied, e.g. in the Sheep and the Goats, those who fed the hungry are welcomed because “ye have done it unto me” (1)',
        ]],
        ['Common mistakes', [
          'Saying Christians agree on when judgement happens: some believe immediately after death, others at the end of time.',
        ]],
      ],
      g9: 'The Sheep and the Goats links belief directly to action: whatever is done for “the least of these” is done for Christ. Use it to show how belief in judgement motivates charity today.',
    },
    'Heaven and hell': {
      s: 'Heaven is eternal happiness in God’s presence; hell is eternal separation from God.',
      p: [
        'Traditional views: heaven as paradise; hell as a place of punishment and fire.',
        'Many modern Christians see heaven and hell as states of being, not physical places.',
        'Catholics also believe in purgatory, a state of cleansing before heaven.',
        'Some ask how a loving God could send anyone to hell; others say people choose hell by rejecting God.',
        'Heaven: eternal life in the presence of God; described with images (a banquet, “many rooms” in John 14:2), which many Christians see as symbolic.',
        'Hell: eternal separation from God; traditionally a place of punishment; many modern Christians see it as a state of being without God rather than a physical place.',
        'Some liberal Christians believe a loving God would not condemn anyone to hell forever (universalism).',
      ],
      more: [
        ['12-mark angles', [
          '<b>Hell is fair:</b> God is just and respects free will.',
          '<b>Hell is unfair:</b> eternal punishment for limited wrongs seems incompatible with a loving God.',
        ]],
        ['Exam-style question', [
          '‘A loving God would not send anyone to hell.’ Evaluate this statement. [12 marks]',
          '✓ For: God is love (1 John 4:8), and eternal punishment for limited wrongs seems unjust; universalists believe all will be saved; many see hell as a symbol',
          '✓ Against: God is also just and must punish evil; Jesus spoke of hell (Matthew 25:46); God respects free will, so people choose hell by rejecting him',
          '✓ Conclusion weighs, e.g. if hell is self-chosen separation, a loving God does not “send” people there',
        ]],
        ['Common mistakes', [
          'Saying all Christians believe in purgatory: it is mainly a Catholic belief.',
          'Only describing heaven and hell as physical places; many Christians see them as states of being.',
        ]],
      ],
      figs: [
        ['', 'r-heaven-hell', 'Traditional and modern Christian views of heaven, hell and purgatory.'],
      ],
      g9: 'Use different interpretations: a literal hell of fire, hell as self-chosen separation from God, or universalism, the belief that a loving God will eventually save everyone.',
    },

    /* ---- Jesus Christ and salvation ---- */
    'The incarnation': {
      s: 'The incarnation is the belief that God became human in Jesus.',
      p: [
        'Jesus was fully God and fully human.',
        'He was conceived by the Holy Spirit and born of the Virgin Mary (Luke 1:35; Matthew 1:18).',
        '“The Word was made flesh, and dwelt among us” (John 1:14).',
        'Jesus is called the Son of God.',
        'Importance: God shows his love by sharing human life and suffering; Jesus is the perfect example of how to live; it makes salvation possible.',
      ],
      more: [
        ['Influence on Christians today', [
          'Christmas celebrates the incarnation.',
          'Christians see Jesus’s life as a model for their own.',
          'Belief that God is close and personal.',
        ]],
        ['Exam-style question', [
          'Give one belief about the incarnation. [1 mark]',
          '✓ any one: God became human / Jesus is fully God and fully human / Jesus was born of the Virgin Mary / Jesus was conceived by the Holy Spirit',
          'Explain two Christian beliefs about the incarnation. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Jesus was fully God and fully human (1), so he can show people what God is like and represent humanity (1)',
          '✓ Jesus was conceived by the Holy Spirit and born of the Virgin Mary (1), showing that his birth was an act of God (1)',
          '✓ Source named, e.g. John 1:14 / Luke 1:35 / Matthew 1:18 (1)',
          '✓ Source applied, e.g. “the Word was made flesh” shows that God himself became human in Jesus (1)',
        ]],
        ['Common mistakes', [
          'Saying Jesus was half God and half human: Christians believe he was fully both.',
          'Confusing the incarnation (God becoming human) with the resurrection.',
        ]],
      ],
      figs: [
        ['', 'r-jesus', 'The incarnation, crucifixion, resurrection and ascension.'],
      ],
      g9: 'The incarnation means God understands human suffering from the inside, and makes salvation possible: only someone fully human could represent humanity, and only someone fully divine could save it.',
    },
    'The crucifixion': {
      s: 'Jesus was crucified on Good Friday, executed by the Romans after his arrest and trial.',
      p: [
        'He suffered physical and emotional pain, showing his full humanity.',
        'He forgave his killers (Luke 23:34).',
        'He trusted God at the end: “Father, into thy hands I commend my spirit” (Luke 23:46).',
        'Christians believe his death was a sacrifice for the sins of humanity.',
        'Jesus was crucified under Pontius Pilate; his last words included “Father, forgive them” (Luke 23:34) and “It is finished” (John 19:30).',
        'Significance: Jesus’ death is a sacrifice that atones for human sin; it shows God understands human suffering; it shows forgiveness.',
        'Christians remember the crucifixion on Good Friday and through the crucifix and the cross as symbols.',
      ],
      more: [
        ['Influence on Christians today', [
          'Comfort that God understands suffering.',
          'Inspiration to forgive.',
          'The cross is the central Christian symbol.',
        ]],
        ['Exam-style question', [
          'Explain two ways in which belief in the crucifixion influences Christians today. [4 marks]',
          '✓ They try to forgive others (1), following Jesus who forgave those who killed him (Luke 23:34) (1)',
          '✓ They find comfort when suffering (1) because they believe God understands pain, having suffered on the cross (1)',
          '✓ They use the cross as a symbol of faith (1), wearing one or praying before it as a reminder of Jesus’s sacrifice (1)',
        ]],
        ['Common mistakes', [
          'Retelling the story of the crucifixion without explaining why it matters to Christians.',
        ]],
      ],
      figs: [
        ['', 'r-holy-week', 'From Palm Sunday to Pentecost.'],
      ],
      g9: 'The cross is both an event and a symbol: suffering transformed into hope. Show its influence on how Christians respond to suffering and to those who wrong them.',
    },
    'The resurrection and ascension': {
      s: 'Christians believe Jesus rose from the dead on the third day and later ascended to heaven.',
      p: [
        'Women discovered the empty tomb on Easter Sunday.',
        'Jesus appeared to his disciples over 40 days.',
        'At the ascension he was taken up into heaven (Acts 1).',
        'The resurrection shows Jesus’s divinity and God’s power over death.',
        'Forty days later he ascended to heaven (Acts 1:9–11), showing he returned to God the Father.',
        'Significance: shows the power of good over evil and life over death; proof that Jesus is the Son of God; promise of eternal life for believers (“If Christ has not been raised, your faith is futile”, 1 Corinthians 15:17).',
      ],
      more: [
        ['12-mark angles', [
          '<b>The resurrection matters most:</b> it proves Jesus was God and gives hope of eternal life.',
          '<b>The crucifixion matters most:</b> it achieved salvation as the sacrifice for sin.',
        ]],
        ['Exam-style question', [
          '‘The resurrection is the most important Christian belief.’ Evaluate this statement. [12 marks]',
          '✓ For: it proves Jesus is the Son of God and defeated death; Paul says without it faith is “vain” (1 Corinthians 15:14); Easter is the greatest festival',
          '✓ Against: the crucifixion achieved salvation; the incarnation made both possible; the Trinity or God’s love underlie everything',
          '✓ Conclusion weighs, e.g. the events form one story, but the resurrection is what gives Christians hope of eternal life',
        ]],
        ['Common mistakes', [
          'Forgetting the ascension: the specification lists it, and it explains how Jesus returned to the Father and sent the Spirit.',
        ]],
      ],
      figs: [
        ['', 'r-jesus', 'The incarnation, crucifixion, resurrection and ascension.'],
      ],
      g9: 'Paul makes the resurrection the foundation of faith (1 Corinthians 15:14). When asked whether it matters more than the crucifixion, argue that most Christians see them as one event: death defeated through death.',
    },
    'Sin and original sin': {
      s: 'Sin is any thought or action that separates people from God. Original sin is the inbuilt tendency to sin inherited from Adam and Eve.',
      p: [
        'Adam and Eve disobeyed God in Eden (Genesis 3): the Fall.',
        'All humans inherit this tendency to do wrong.',
        '“For all have sinned, and come short of the glory of God” (Romans 3:23).',
        'Catholics believe original sin is washed away in baptism.',
        'Original sin: the tendency to do wrong that all humans are born with, traced back to Adam and Eve’s disobedience in the Garden of Eden (Genesis 3).',
        'Catholics believe baptism removes original sin; some Protestants see original sin as a symbol of human weakness rather than an inherited state.',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following is the inbuilt tendency to do wrong that all humans are born with? A Atonement B Original sin C Grace D Salvation [1 mark]',
          '✓ B Original sin',
          'Explain two Christian beliefs about sin. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Sin is any thought or action that goes against God’s will (1) and separates people from God (1)',
          '✓ All humans are born with original sin, inherited from Adam and Eve’s disobedience (1), so everyone needs God’s help to be saved (1)',
          '✓ Source named, e.g. Genesis 3 / Romans 3:23 (1)',
          '✓ Source applied, e.g. “all have sinned” shows that no one can be saved by their own efforts alone (1)',
        ]],
        ['Common mistakes', [
          'Saying original sin means a baby is guilty of a crime: it is an inherited tendency, not a personal act.',
        ]],
      ],
      figs: [
        ['', 'r-salvation', 'From sin to salvation.'],
      ],
      g9: 'Many Christians read the Fall as a story explaining human selfishness rather than literal history. Either way, sin creates the need for salvation, which is why it shapes all of Christian belief.',
    },
    'Salvation: law, grace and Spirit': {
      s: 'Salvation means being saved from sin and its consequences and restored to God.',
      p: [
        '<b>Law:</b> some stress obeying God’s commandments.',
        '<b>Grace:</b> salvation is a free gift that cannot be earned: “by grace are ye saved through faith” (Ephesians 2:8).',
        '<b>Spirit:</b> the Holy Spirit works in people to help them live good lives.',
        '“The wages of sin is death; but the gift of God is eternal life” (Romans 6:23).',
        'Law: some Christians believe living by God’s laws (the Ten Commandments, Jesus’ teaching) is part of salvation.',
        'Spirit: the Holy Spirit helps Christians grow in faith and live as God wants.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Christian beliefs about how people are saved. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Salvation comes through grace: it is a free gift from God that cannot be earned (1), received through faith in Jesus (1)',
          '✓ Salvation comes through the Spirit, who helps Christians live good lives (1); others stress obeying God’s law and doing good works (1)',
          '✓ Source named, e.g. Ephesians 2:8–9 / James 2:17 / Romans 6:23 (1)',
          '✓ Source applied, e.g. “by grace are ye saved through faith… not of works” shows salvation is God’s gift (1)',
        ]],
        ['Common mistakes', [
          'Writing that Christians all agree salvation comes through good works alone.',
        ]],
      ],
      figs: [
        ['', 'r-salv-ways', 'Three ways Christians understand salvation.'],
      ],
      g9: 'Contrast faith and works: many Protestants emphasise salvation by grace through faith alone, while Catholics stress that faith must be shown through good works and the sacraments. James 2:17 says faith without works is dead.',
    },
    'Atonement': {
      s: 'Atonement means restoring the relationship between God and humans, made possible by Jesus’s death.',
      p: [
        'Jesus’s sacrifice paid the price for human sin.',
        'He is called the “propitiation for our sins” (1 John 2:2).',
        'Some see it as substitution: Jesus took the punishment humans deserved.',
        'Others see it as an example of perfect love that inspires people to change.',
        'Jesus is seen as a sacrifice who took the punishment for human sin (1 John 2:2: “He is the atoning sacrifice for our sins”).',
        'Without atonement, Christians believe humans could not be reconciled to God; it is celebrated in the Eucharist.',
        'The word itself shows the meaning: “at-one-ment”, being made one with God again.',
      ],
      more: [
        ['Exam-style question', [
          'Give one meaning of atonement. [1 mark]',
          '✓ any one: restoring the relationship between God and humans / “at-one-ment” / making up for sin through Jesus’s death',
          'Explain two ways in which belief in atonement influences Christians today. [4 marks]',
          '✓ They thank God in Holy Communion (1), which remembers the sacrifice that made atonement (1)',
          '✓ They have confidence that their sins can be forgiven (1), so they confess sins and seek a fresh start (1)',
        ]],
        ['Common mistakes', [
          'Mixing up atonement (being made at one with God) with salvation (being saved), without linking the two.',
        ]],
      ],
      figs: [
        ['', 'r-atonement', 'Ways Christians understand the atonement.'],
      ],
      g9: 'The word itself, “at-one-ment”, captures its meaning. Explaining more than one view of how atonement works, and linking it to forgiveness in Christian life, shows depth.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'The most useful sources of authority for Christian beliefs.',
      p: [
        'Learn the reference and its meaning; exact wording varies between Bible translations.',
        'The teachings shown use the King James Version; your school may use a modern translation such as the NIV.',
        'For 6-mark questions you need a relevant source for your points.',
        'Open the Key teachings tab at the top of Religious Studies to learn and test them.',
        'Useful named sources for 6-mark questions: Genesis 1:1–3 (creation), John 1:1–3 (the Word), John 3:16 (God’s love), Matthew 25:31–46 (judgement), 1 Corinthians 15 (resurrection), Ephesians 2:8 (grace), the Nicene and Apostles’ Creeds (the Trinity).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Christian beliefs about the nature of God. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ God is omnipotent (1): he created everything from nothing (1)',
          '✓ God is love (1): shown by sending Jesus to save humanity (1)',
          '✓ Source named, e.g. 1 John 4:8 / John 3:16 / Matthew 19:26 (1)',
          '✓ Source applied to the belief it supports (1)',
        ]],
        ['Common mistakes', [
          'Quoting a teaching without saying how it supports the belief: the 6-mark question gives a mark for applying the source.',
        ]],
      ],
      figs: [
        ['', 'r-sources', 'Sources of authority in Christianity and Buddhism.'],
      ],
      g9: 'You do not need word-perfect quotes: an accurate paraphrase with the correct reference (“Jesus taught in the Parable of the Sheep and the Goats that…”) earns full credit.',
    },
  });

  /* ============ Paper 1: Christianity, practices ============ */
  add('cpra', {

    /* ---- Worship and sacraments ---- */
    'Forms of worship': {
      s: 'Worship is showing love and respect to God. Christians worship in different ways.',
      p: [
        '<b>Liturgical:</b> a set pattern of prayers and readings, as in Catholic, Orthodox and Anglican services.',
        '<b>Non-liturgical:</b> no fixed structure; often centred on Bible readings and a sermon, as in many Protestant churches.',
        '<b>Informal or charismatic:</b> spontaneous, lively worship led by the Holy Spirit, as in Pentecostal churches; may include speaking in tongues.',
        '<b>Private:</b> worship alone, including prayer and Bible reading.',
        'Quaker worship is largely silent until someone feels moved to speak.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Communal worship matters more:</b> Matthew 18:20; fellowship; the sacraments.',
          '<b>Private worship matters more:</b> Jesus taught to pray in secret (Matthew 6:6); a personal relationship with God.',
        ]],
        ['Exam-style question', [
          'Explain two different forms of Christian worship. [4 marks]',
          '✓ Liturgical worship follows a set order and prayers (1), e.g. the Catholic Mass, which is the same around the world (1)',
          '✓ Informal or charismatic worship is spontaneous (1), e.g. Pentecostal services with lively music and speaking in tongues (1)',
          '✓ Private worship is done alone (1), e.g. personal prayer and Bible reading at home (1)',
        ]],
        ['Common mistakes', [
          'Giving two examples of the same form of worship (e.g. Mass and Holy Communion are both liturgical).',
        ]],
      ],
      figs: [
        ['', 'r-worship', 'Four forms of Christian worship.'],
      ],
      g9: 'Different forms meet different needs: liturgy gives tradition and worldwide unity, while informal worship feels personal and Spirit-led. Jesus’s promise to be present where two or three gather (Matthew 18:20) supports communal worship.',
    },
    'Prayer and the Lord’s Prayer': {
      s: 'Prayer is communicating with God, through words, silence or song.',
      p: [
        '<b>Set prayers:</b> written prayers such as the Lord’s Prayer, used in services and privately.',
        '<b>Informal prayers:</b> spontaneous, personal prayers.',
        'Types: adoration, confession, thanksgiving and supplication (asking).',
        'Jesus taught the Lord’s Prayer (Matthew 6:9–13) as a model for all prayer.',
        'Set prayers (the Lord’s Prayer, liturgical prayers) give unity and words when people struggle; informal prayers are personal and spontaneous.',
        'The Lord’s Prayer (Matthew 6:9–13) was taught by Jesus; it praises God, asks for daily needs and forgiveness, and models how to pray.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Set prayers are better:</b> taught by Jesus; unite believers; help when words are hard to find.',
          '<b>Informal prayers are better:</b> personal and sincere; respond to real situations.',
        ]],
        ['Exam-style question', [
          'Explain two Christian beliefs about the importance of the Lord’s Prayer. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ It was taught by Jesus himself (1), so it is a model for how all Christians should pray (1)',
          '✓ It covers praise, asking for needs and forgiveness (1), so it reminds Christians to forgive others (1)',
          '✓ Source named: Matthew 6:9–13 (1)',
          '✓ Source applied, e.g. “forgive us our trespasses, as we forgive” shows Christians must forgive to be forgiven (1)',
        ]],
        ['Common mistakes', [
          'Only listing types of prayer without explaining why prayer matters to Christians.',
        ]],
      ],
      figs: [
        ['', 'r-lords-prayer', 'The Lord’s Prayer, line by line.'],
      ],
      g9: 'The Lord’s Prayer covers praise, God’s will, daily needs and forgiveness, so it is a complete pattern for Christian life. It also unites Christians of every denomination.',
    },
    'The sacraments': {
      s: 'Sacraments are outward signs of an inward grace: rituals through which Christians believe God’s grace is received.',
      p: [
        'Catholic and Orthodox Christians recognise seven: baptism, confirmation, Eucharist, reconciliation, anointing of the sick, marriage and holy orders.',
        'Most Protestants recognise two, baptism and Holy Communion, the only ones Jesus commanded.',
        'Quakers and the Salvation Army do not practise sacraments, believing all of life can be sacramental.',
      ],
      more: [
        ['Exam-style question', [
          'Give one sacrament recognised by most Protestant Christians. [1 mark]',
          '✓ baptism / Holy Communion (the Eucharist)',
          'Explain two different Christian beliefs about the sacraments. [4 marks]',
          '✓ Catholic and Orthodox Christians recognise seven sacraments (1), believing each passes on God’s grace at key moments of life (1)',
          '✓ Most Protestants recognise only two, baptism and Holy Communion (1), because these were the only ones commanded by Jesus (1)',
          '✓ Quakers and the Salvation Army have none (1), believing all of life can be sacramental (1)',
        ]],
        ['Common mistakes', [
          'Listing the seven sacraments as if all Christians accept them.',
        ]],
      ],
      figs: [
        ['', 'r-sacraments', 'The sacraments in different Christian traditions.'],
      ],
      g9: 'Explaining why traditions disagree (Jesus’s command versus Church tradition) is the key to top-level answers on different views.',
    },
    'Baptism': {
      s: 'Baptism welcomes a person into the Church, using water to symbolise cleansing from sin and new life.',
      p: [
        'Jesus was baptised by John in the River Jordan.',
        '<b>Infant baptism:</b> Catholic, Anglican and Orthodox; parents and godparents make promises; it removes original sin and welcomes the child into the Church.',
        '<b>Believers’ baptism:</b> Baptist and Pentecostal; for people old enough to choose; full immersion in a pool.',
        'Jesus commanded baptism in the name of the Trinity (Matthew 28:19).',
        'Baptism welcomes a person into the Church and, for many, cleanses original sin; it follows Jesus’ example (Matthew 3:13–17) and his command (Matthew 28:19).',
        'Believer’s baptism (Baptists, Pentecostals): full immersion of a person old enough to choose, showing personal faith.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different ways in which Christians practise baptism. [4 marks]',
          '✓ Infant baptism: water is poured on a baby’s head (1), and parents and godparents promise to raise the child in the faith (1)',
          '✓ Believers’ baptism: an adult is fully immersed in a pool (1) after declaring their own faith, as in Baptist churches (1)',
        ]],
        ['Common mistakes', [
          'Saying all Christians baptise babies: Baptists and Pentecostals practise believers’ baptism.',
        ]],
      ],
      figs: [
        ['', 'r-baptism', 'Infant and believers’ baptism compared.'],
      ],
      g9: 'Contrast the two clearly: infant baptism stresses God’s grace given freely before a child can understand; believers’ baptism stresses a personal, conscious decision of faith.',
    },
    'Holy Communion': {
      s: 'Holy Communion (the Eucharist, Mass or Lord’s Supper) remembers the Last Supper.',
      p: [
        'Jesus shared bread and wine, telling his followers to do this in remembrance of him (1 Corinthians 11:24).',
        '<b>Catholic and Orthodox:</b> transubstantiation; the bread and wine become the body and blood of Christ.',
        '<b>Anglican:</b> views vary; many believe Christ is present spiritually.',
        '<b>Many Protestants:</b> a memorial of Jesus’s sacrifice; the bread and wine are symbols.',
        'Importance: unites Christians, strengthens faith, recalls the sacrifice of the cross.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different Christian beliefs about Holy Communion. [4 marks]',
          '✓ Catholics believe in transubstantiation (1): the bread and wine become the body and blood of Christ (1)',
          '✓ Many Protestants see it as a memorial (1): the bread and wine are symbols that help them remember Jesus’s death (1)',
        ]],
        ['Common mistakes', [
          'Saying Holy Communion remembers the crucifixion only: it re-enacts the Last Supper (1 Corinthians 11:23–26).',
        ]],
      ],
      figs: [
        ['', 'r-communion', 'Christian beliefs about Holy Communion.'],
      ],
      g9: 'Holy Communion unites Christians with Christ and each other, yet divides them because of these different beliefs: a powerful point for 12-markers on its importance.',
    },

    /* ---- Pilgrimage and festivals ---- */
    'Pilgrimage': {
      s: 'A pilgrimage is a journey to a holy place for religious reasons.',
      p: [
        '<b>Lourdes, France:</b> where Bernadette reported visions of Mary in 1858; pilgrims seek healing in the spring water.',
        '<b>Iona, Scotland:</b> a peaceful island linked to St Columba, home to an ecumenical community for prayer and reflection.',
        'Also Jerusalem, Bethlehem, Walsingham and Rome.',
        'Reasons: to grow closer to God, seek healing or forgiveness, give thanks or meet other believers.',
        'Iona (Scotland): a centre for retreat and community, with worship and study.',
        'Some Christians question pilgrimage: God can be found anywhere, and the money could help the poor.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Important:</b> deepens faith, brings spiritual renewal and connects to Christian history.',
          '<b>Not necessary:</b> not commanded by Jesus; costly; God is everywhere; money could help the poor instead.',
        ]],
        ['Exam-style question', [
          '‘Pilgrimage is a waste of time for Christians.’ Evaluate this statement. [12 marks]',
          '✓ For: Jesus never commanded it; God is everywhere; it is expensive and the money could help the poor; tourism can distract from worship',
          '✓ Against: it deepens faith and gives time for reflection; Lourdes offers hope of healing; Iona builds community; it connects Christians to the history of their faith',
          '✓ Conclusion weighs, e.g. not necessary for salvation, but valuable for many',
        ]],
        ['Common mistakes', [
          'Describing Lourdes or Iona without saying why Christians go there.',
        ]],
      ],
      figs: [
        ['', 'r-pilgrimage', 'Places of Christian pilgrimage.'],
      ],
      g9: 'Some Protestants argue pilgrimage is unnecessary because God can be met anywhere. Present pilgrimage as an outward journey reflecting an inward spiritual one.',
    },
    'Christmas': {
      s: 'Christmas celebrates the incarnation, the birth of Jesus, on 25 December (7 January for many Orthodox Christians).',
      p: [
        'Advent: four weeks of preparation, with Advent candles and calendars.',
        'Nativity plays, carol services and Midnight Mass.',
        'Lights symbolise Jesus as the light of the world; a star recalls the star of Bethlehem.',
        'Gift-giving recalls the wise men’s gifts and God’s gift of Jesus.',
        'Practices: Advent preparation, carol services, midnight Mass, nativity plays, giving gifts and charity (remembering God’s gift of Jesus).',
        'Some Christians worry Christmas has become too commercial.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which Christians celebrate Christmas. [4 marks]',
          '✓ They attend Midnight Mass or carol services (1) to celebrate the incarnation, God becoming human (1)',
          '✓ They give gifts (1) to remember God’s gift of Jesus and the wise men’s gifts (1)',
          '✓ They prepare during Advent (1), lighting candles to look forward to Jesus’s coming (1)',
        ]],
        ['Common mistakes', [
          'Describing secular customs (Father Christmas) without any Christian meaning.',
        ]],
      ],
      figs: [
        ['', 'r-christmas', 'How Christians celebrate Christmas.'],
      ],
      g9: 'Discuss commercialisation: many argue Christmas has lost its religious meaning, while others point out that churches are fullest at Christmas and that charity remains a core Christmas value.',
    },
    'Easter': {
      s: 'Easter, the most important Christian festival, celebrates Jesus’s resurrection.',
      p: [
        'Lent: 40 days of preparation, often giving something up.',
        'Holy Week: Palm Sunday, Maundy Thursday (the Last Supper) and Good Friday (the crucifixion).',
        'Easter Sunday: joyful services, sometimes at sunrise; Orthodox churches hold a candlelit midnight service.',
        'Symbols: the empty cross, eggs (new life), the Paschal candle.',
        'Holy Week: Palm Sunday, Maundy Thursday (Last Supper), Good Friday (crucifixion, sombre services), Holy Saturday, Easter Sunday (joyful services, Easter vigil, lighting the Paschal candle, sunrise services).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which Christians celebrate Easter. [4 marks]',
          '✓ Good Friday services are sombre (1), remembering Jesus’s suffering and death on the cross (1)',
          '✓ Easter Sunday services are joyful (1), sometimes at sunrise, celebrating the resurrection (1)',
          '✓ The Paschal candle is lit (1), symbolising Jesus as the light of the world rising from the dead (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the days of Holy Week: the Last Supper was on Maundy Thursday, the crucifixion on Good Friday.',
        ]],
      ],
      figs: [
        ['', 'r-easter', 'From Lent to Easter Sunday.'],
        ['', 'r-holy-week', 'Timeline from Palm Sunday to Pentecost.'],
      ],
      g9: 'Most Christians see Easter as more important than Christmas, because the resurrection is the foundation of faith and the basis of hope in eternal life.',
    },

    /* ---- The role of the Church ---- */
    'The Church in the local community': {
      s: 'Churches serve their communities in practical ways, following Jesus’s command to love your neighbour.',
      p: [
        '<b>Food banks:</b> many, such as those in the Trussell network, are run from churches.',
        '<b>Street Pastors:</b> volunteers who help vulnerable people in town centres at night.',
        'Parent and toddler groups, youth clubs, and lunch clubs for older people.',
        'Support for refugees and the homeless.',
        'The Church is the body of Christ and the community of believers; it serves local people as Jesus taught (“Love your neighbour”, Mark 12:31).',
        'Examples: food banks (the Trussell Trust works with churches), Street Pastors (volunteers who help people at night in town centres), parent and toddler groups, youth clubs, support for the homeless.',
      ],
      more: [
        ['Exam-style question', [
          'Give one example of how a church helps its local community. [1 mark]',
          '✓ any one: running a food bank / Street Pastors / youth clubs / parent and toddler groups / homeless shelters',
          'Explain two Christian beliefs about why the Church should help the local community. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Christians are taught to love their neighbour (1), so practical help shows love in action (1)',
          '✓ Serving people in need is serving Christ himself (1), so helping the hungry and homeless is part of faith (1)',
          '✓ Source named, e.g. Mark 12:31 / Matthew 25:35–40 / James 2:17 (1)',
          '✓ Source applied, e.g. “I was an hungred, and ye gave me meat” supports running food banks (1)',
        ]],
        ['Common mistakes', [
          'Naming a charity without explaining the Christian belief behind it.',
        ]],
      ],
      figs: [
        ['', 'r-church-local', 'How churches serve their local communities.'],
      ],
      g9: 'Link practice to belief: the Parable of the Sheep and the Goats teaches that serving the needy is serving Christ himself.',
    },
    'Mission and evangelism': {
      s: 'Mission is sharing the Christian faith; evangelism is preaching the gospel to bring others to faith.',
      p: [
        'Based on the Great Commission (Matthew 28:19–20).',
        'Missionaries work locally and abroad.',
        'Evangelism includes preaching, events and courses such as Alpha.',
        'Some Christians focus on showing faith through action rather than words.',
        'Methods: preaching, missionaries, the Alpha course, social media, living a good example.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which Christians carry out evangelism. [4 marks]',
          '✓ Running Alpha courses (1), where people explore questions about faith over a meal (1)',
          '✓ Missionaries spread the faith (1), working abroad or in the UK, often combining preaching with practical help (1)',
        ]],
        ['Common mistakes', [
          'Treating mission and evangelism as the same: mission includes service; evangelism is spreading the gospel.',
        ]],
      ],
      figs: [
        ['', 'r-mission', 'From the Great Commission to church growth.'],
      ],
      g9: 'Christians differ on how to evangelise: open preaching or quietly living out faith. Mention modern challenges such as a more secular society and respect for other beliefs.',
    },
    'Church growth': {
      s: 'Many churches aim to grow by attracting and keeping new members.',
      p: [
        'Alpha courses introduce Christianity in a relaxed setting.',
        'Fresh Expressions: new forms of church in cafés, schools and online.',
        'The Church is growing fast in Africa, Asia and South America.',
        'In the UK attendance has declined overall, though some churches are growing.',
        'Growth comes from evangelism, new church plants, Pentecostal and charismatic churches, and migration.',
      ],
      more: [
        ['Exam-style question', [
          '‘Church growth is the most important task for Christians today.’ Evaluate this statement. [12 marks]',
          '✓ For: the Great Commission (Matthew 28:19); sharing salvation is the most loving thing to do; churches need members to survive',
          '✓ Against: helping the poor and showing love matter more (Matthew 25); faith should be shown in actions; respecting others’ beliefs',
          '✓ Conclusion weighs, e.g. growth and service go together, as many grow because of their service',
        ]],
        ['Common mistakes', [
          'Saying Christianity is declining everywhere: it is growing fast in Africa, Asia and Latin America.',
        ]],
      ],
      g9: 'Contrast global growth with decline in Britain to show awareness of the Church as a worldwide body.',
    },
    'The worldwide Church and reconciliation': {
      s: 'The worldwide Church works for peace and the restoring of relationships.',
      p: [
        'Reconciliation means restoring friendship after conflict.',
        'The Corrymeela Community in Northern Ireland brings Catholics and Protestants together.',
        'Coventry Cathedral’s Community of the Cross of Nails, born from the 1940 bombing of the cathedral, works for reconciliation worldwide.',
        'The World Council of Churches promotes unity between denominations.',
        'Reconciliation: restoring harmony after conflict; Christians are called to be peacemakers (Matthew 5:9).',
        'Examples: Coventry Cathedral’s Community of the Cross of Nails (rebuilt after WWII bombing, working for reconciliation worldwide); the Corrymeela Community in Northern Ireland; the Church’s role in South Africa’s Truth and Reconciliation Commission.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which the Church works for reconciliation. [4 marks]',
          '✓ The Corrymeela Community in Northern Ireland (1) brings Catholics and Protestants together to build trust (1)',
          '✓ Coventry Cathedral’s Community of the Cross of Nails (1) works with partners worldwide, having forgiven those who bombed the city in 1940 (1)',
        ]],
        ['Common mistakes', [
          'Defining reconciliation as forgiveness only: it means restoring a relationship after conflict.',
        ]],
      ],
      figs: [
        ['', 'r-worldwide', 'The worldwide Church: reconciliation, persecution and poverty.'],
      ],
      g9: 'Christians see reconciliation as part of their calling: Paul writes that God has given believers “the ministry of reconciliation” (2 Corinthians 5:18).',
    },
    'Persecution': {
      s: 'Persecution is hostility and ill-treatment because of beliefs. Christians are persecuted in many countries today.',
      p: [
        'Charities such as Open Doors support persecuted Christians.',
        'The Church responds through prayer, practical help and campaigning.',
        'Jesus warned his followers they would be persecuted (Matthew 5:10).',
        'Many believe persecution can strengthen faith.',
        'Jesus taught: “Blessed are those who are persecuted because of righteousness” (Matthew 5:10).',
        'Response: prayer, support from organisations such as Open Doors, and standing up for others’ rights; persecution can strengthen faith.',
        'Open Doors publishes a yearly World Watch List of the countries where Christians face the most severe persecution.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Christian beliefs about persecution. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Jesus warned that his followers would be persecuted (1), and suffering for faith can strengthen it (1)',
          '✓ Christians should love and pray for persecutors rather than take revenge (1), and support persecuted Christians through charities such as Open Doors (1)',
          '✓ Source named, e.g. Matthew 5:10 / Matthew 5:44 (1)',
          '✓ Source applied, e.g. “Blessed are they which are persecuted” shows persecuted Christians are close to God (1)',
        ]],
        ['Common mistakes', [
          'Writing only about persecution in history: the specification is about the Church today.',
        ]],
      ],
      figs: [
        ['', 'r-worldwide', 'The worldwide Church: reconciliation, persecution and poverty.'],
      ],
      g9: 'Christians are taught to love and pray for their persecutors (Matthew 5:44), which makes their response distinctively non-violent.',
    },
    'Responding to world poverty': {
      s: 'Christian charities work to end poverty, inspired by Jesus’s command to love your neighbour.',
      p: [
        '<b>Christian Aid:</b> long-term development and campaigning on issues such as debt and fair trade.',
        '<b>CAFOD:</b> a Catholic charity providing emergency aid and development.',
        '<b>Tearfund:</b> works through local churches in poor communities.',
        'Teachings: the Sheep and the Goats; the Good Samaritan; faith without works is dead (James 2:17).',
        'Christian teaching: the parable of the Good Samaritan, the sheep and the goats, and “If anyone has material possessions and sees a brother or sister in need but has no pity…” (1 John 3:17).',
        'Organisations: Christian Aid (emergency relief and long-term development), Tearfund (evangelical, works through local churches), CAFOD (Catholic).',
      ],
      more: [
        ['Exam-style question', [
          'Give one Christian charity that works to relieve world poverty. [1 mark]',
          '✓ Christian Aid / CAFOD / Tearfund',
          'Explain two ways in which Christian charities respond to world poverty. [4 marks]',
          '✓ Emergency aid (1): food, water and shelter after disasters such as earthquakes (1)',
          '✓ Long-term development (1): helping communities become self-sufficient, e.g. wells and farming training (1)',
          '✓ Campaigning (1): pressing governments on debt relief, fair trade and climate change (1)',
        ]],
        ['Common mistakes', [
          'Confusing emergency aid (short-term) with development (long-term).',
        ]],
      ],
      figs: [
        ['', 'r-charities', 'Three Christian charities fighting poverty.'],
      ],
      g9: 'Distinguish emergency aid from long-term development: both are needed, but development tackles the causes of poverty, not just the symptoms.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'The most useful sources of authority for Christian practices.',
      p: [
        'Learn the reference and its meaning.',
        'Teachings use the King James Version; your school may use a modern translation.',
        'Many practice teachings also work for the themes, such as Matthew 25 for poverty.',
        'Useful practices sources for 6-mark questions: Matthew 28:19 (baptism and mission), 1 Corinthians 11:23–26 (Holy Communion), Matthew 6:9–13 (the Lord’s Prayer), Matthew 18:20 (worship together), Matthew 25:31–46 (helping the poor).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two reasons why Christians celebrate Holy Communion. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Jesus commanded it at the Last Supper (1), so Christians obey him by doing it (1)',
          '✓ It unites Christians with Christ and each other (1) and strengthens faith (1)',
          '✓ Source named: 1 Corinthians 11:24 / Luke 22:19 (1)',
          '✓ Source applied, e.g. “this do in remembrance of me” shows it is done to remember his sacrifice (1)',
        ]],
        ['Common mistakes', [
          'Using a source that does not fit the practice being asked about.',
        ]],
      ],
      g9: 'Learn a few multi-use teachings: Matthew 25:40, Matthew 28:19, Matthew 18:20 and 1 Corinthians 11:24 work across many questions.',
    },
  });

  /* ============ Paper 1: Buddhism, beliefs and teachings ============ */
  add('bbel', {

    /* ---- The Dhamma ---- */
    'The concept of Dhamma': {
      s: 'Dhamma (Pali; Dharma in Sanskrit) means the Buddha’s teachings and the truth about how things really are.',
      p: [
        'One of the Three Refuges or Three Jewels: the Buddha, the Dhamma and the Sangha.',
        'The Buddha compared his teaching to a raft: useful for crossing to enlightenment, then let go (the Parable of the Raft).',
        'It should be tested by experience, not accepted blindly (the Kalama Sutta).',
        'It includes the Four Noble Truths, the Three Marks of Existence and dependent arising.',
        'Dhamma (Dharma) is the Buddha’s teaching about the nature of reality and the path to enlightenment; one of the Three Refuges (Buddha, Dhamma, Sangha).',
        'Buddhists study and follow the Dhamma as a guide, not as commands from a god.',
      ],
      more: [
        ['Influence on Buddhists today', [
          'Studying and testing teachings through meditation and experience.',
          'Taking refuge in the Dhamma as a guide for life.',
          'Valuing practice over belief alone.',
        ]],
        ['Exam-style question', [
          'Which one of the following means the Buddha’s teaching? A Sangha B Dhamma C Dukkha D Metta [1 mark]',
          '✓ B Dhamma',
          'Explain two ways in which belief in the Dhamma influences Buddhists today. [4 marks]',
          '✓ They take refuge in the Dhamma (1), reciting the Three Refuges as a commitment to follow the teaching (1)',
          '✓ They test the teaching through meditation and experience (1) rather than accepting it blindly, as the Kalama Sutta advises (1)',
          '✓ They study the teaching with monks and teachers (1) to guide how they live, e.g. following the Eightfold Path (1)',
        ]],
        ['Common mistakes', [
          'Describing the Dhamma as commandments from a god: Buddhists see it as the truth about reality, discovered by the Buddha.',
        ]],
      ],
      figs: [
        ['', 'r-three-jewels', 'The Three Jewels, or Three Refuges.'],
      ],
      g9: 'The raft parable shows that even the Dhamma is a tool rather than something to cling to, which sets Buddhism apart from religions based on fixed revelation.',
    },
    'Dependent arising': {
      s: 'Dependent arising (paticcasamuppada) teaches that everything arises from and depends on causes and conditions; nothing exists independently.',
      p: [
        'Summed up as: when this exists, that comes to be; when this ceases, that ceases.',
        'The Tibetan Wheel of Life (bhavachakra) illustrates it, with the twelve links (nidanas) around its rim.',
        'At its centre are the three poisons: greed (a cockerel), hatred (a snake) and ignorance (a pig).',
        'Breaking the chain, especially ignorance and craving, ends suffering.',
      ],
      more: [
        ['Influence on Buddhists today', [
          'Recognising that actions have consequences for others.',
          'Working to overcome the three poisons.',
          'Compassion based on interconnection.',
        ]],
        ['Exam-style question', [
          'Explain two Buddhist teachings about dependent arising. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Everything depends on causes and conditions and nothing exists independently (1), so nothing is permanent (1)',
          '✓ Suffering and rebirth arise in a chain starting with ignorance and craving (1); break the chain and suffering ends (1)',
          '✓ Source named, e.g. the Buddha’s teaching “When this is, that is” / the Wheel of Life (1)',
          '✓ Source applied, e.g. the twelve links on the rim of the Wheel of Life show how ignorance leads to rebirth (1)',
        ]],
        ['Common mistakes', [
          'Thinking dependent arising is about a creator God starting things off: Buddhism has no creator.',
        ]],
      ],
      figs: [
        ['', 'r-dep-arising', 'How ignorance and craving keep the cycle of rebirth going.'],
        ['', 'r-wheel-life', 'The Tibetan Wheel of Life.'],
      ],
      g9: 'Dependent arising underpins all other teachings: impermanence, no-self and suffering all follow from the idea that nothing has independent existence. Showing this link proves real understanding.',
    },
    'The Three Marks of Existence': {
      s: 'Three characteristics of all existence: anicca, anatta and dukkha.',
      p: [
        '<b>Anicca (impermanence):</b> everything changes and nothing lasts.',
        '<b>Anatta (no fixed self):</b> there is no permanent, unchanging soul; a person is a changing collection of parts.',
        '<b>Dukkha (suffering or unsatisfactoriness):</b> life is never fully satisfying because everything changes.',
        'The chariot analogy in the Questions of King Milinda: a chariot is just its parts, and so is a person.',
      ],
      more: [
        ['Influence on Buddhists today', [
          'Accepting change, illness and death calmly.',
          'Letting go of attachment to possessions and status.',
          'Reducing selfishness by understanding anatta.',
        ]],
        ['12-mark angles', [
          '<b>Anatta matters most:</b> it is unique to Buddhism and removes the selfishness behind craving.',
          '<b>Anicca matters most:</b> it is the easiest to observe and explains the other two.',
          '<b>Dukkha matters most:</b> it is the problem the Buddha set out to solve.',
        ]],
        ['Exam-style question', [
          'Give one of the Three Marks of Existence. [1 mark]',
          '✓ anicca (impermanence) / anatta (no fixed self) / dukkha (suffering)',
          '‘Anatta is the most important of the Three Marks of Existence.’ Evaluate this statement. [12 marks]',
          '✓ For: unique to Buddhism; understanding no-self removes selfishness and craving; the chariot analogy',
          '✓ Against: anicca is easiest to see and explains the others; dukkha is the problem the Buddha set out to solve; the marks depend on each other',
          '✓ Conclusion weighs, e.g. they cannot be separated, but anatta is the hardest to accept and most transforming',
        ]],
        ['Common mistakes', [
          'Translating dukkha only as “pain”: it also means unsatisfactoriness.',
          'Saying anatta means a person does not exist: it means there is no fixed, permanent self.',
        ]],
      ],
      figs: [
        ['', 'r-three-marks', 'The Three Marks of Existence.'],
      ],
      g9: 'The three marks connect: because everything is impermanent (anicca) and there is no fixed self (anatta), clinging to things brings suffering (dukkha). Use this chain of reasoning in 12-mark answers.',
    },

    /* ---- The Buddha’s life ---- */
    'Birth and early life': {
      s: 'Siddhartha Gautama was born a prince in Lumbini, in modern Nepal, around 2,500 years ago.',
      p: [
        'His mother, Queen Maya, dreamed of a white elephant before his birth.',
        'Traditional accounts say he walked and spoke at birth, and lotus flowers sprang up.',
        'The sage Asita predicted he would become a great king or a great holy man.',
        'His father, King Suddhodana, kept him in luxury, shielded from suffering.',
        'He married Yasodhara and had a son, Rahula.',
        'Siddhartha Gautama was born a prince in Lumbini (Nepal); legend says his mother Maya dreamed of a white elephant and he took seven steps at birth.',
        'Significance: shows that wealth and pleasure do not bring lasting happiness.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which the Buddha’s early life influences Buddhists today. [4 marks]',
          '✓ They see that wealth and pleasure do not bring lasting happiness (1), so they try to live simply (1)',
          '✓ Wesak celebrates his birth (1), so they decorate homes and visit temples to remember it (1)',
        ]],
        ['Common mistakes', [
          'Writing a long story with no explanation of what it shows.',
        ]],
      ],
      figs: [
        ['', 'r-buddha-life', 'The life of the Buddha.'],
      ],
      g9: 'Some Buddhists read the miraculous birth stories literally, others as symbols of the Buddha’s importance. His sheltered life shows that luxury cannot protect anyone from the truth of suffering.',
    },
    'The Four Sights': {
      s: 'On trips outside the palace, Siddhartha saw four sights that changed his life.',
      p: [
        '<b>An old man:</b> ageing.',
        '<b>A sick man:</b> illness.',
        '<b>A corpse:</b> death.',
        '<b>A holy man (an ascetic):</b> a possible path to peace.',
        'He left the palace and his family to seek an answer to suffering: the Great Renunciation.',
        'Leaving the palace, Siddhartha saw an old man, a sick man, a corpse and a holy man (Jataka 075).',
        'The first three showed the reality of suffering; the holy man showed a way to seek an answer, inspiring him to leave his life of luxury.',
      ],
      more: [
        ['Exam-style question', [
          'Give one of the Four Sights. [1 mark]',
          '✓ an old man / a sick man / a corpse / a holy man (ascetic)',
          'Explain two ways in which the Four Sights influence Buddhists today. [4 marks]',
          '✓ They accept that ageing, illness and death come to everyone (1), so they do not cling to youth or possessions (1)',
          '✓ They are inspired to seek a spiritual path like the holy man (1), e.g. meditating or becoming a monk (1)',
        ]],
        ['Common mistakes', [
          'Forgetting the fourth sight, which shows the way out of suffering.',
        ]],
      ],
      figs: [
        ['', 'r-four-sights', 'The Four Sights.'],
      ],
      g9: 'The first three sights reveal dukkha, which no wealth can prevent; the fourth reveals a solution. Together they mirror the Four Noble Truths: a problem, and an answer.',
    },
    'Asceticism and the Middle Way': {
      s: 'Siddhartha tried extreme self-denial before discovering the Middle Way.',
      p: [
        'He practised severe asceticism, fasting until he was almost a skeleton.',
        'He realised this did not lead to enlightenment.',
        'He accepted rice milk from a girl named Sujata, and his companions left him in disgust.',
        'He concluded that neither luxury nor extreme hardship leads to enlightenment: the Middle Way.',
        'Siddhartha lived as an ascetic for six years, fasting severely; he realised extreme self-denial didn’t lead to enlightenment.',
        'He accepted food from a girl, Sujata, and taught the Middle Way: avoiding both luxury and extreme hardship.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about the Middle Way. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Neither luxury nor extreme self-denial leads to enlightenment (1); the Buddha tried both (1)',
          '✓ A balanced life lets the mind be clear for meditation (1), so Buddhists eat enough and live simply (1)',
          '✓ Source named, e.g. the Buddha’s first sermon / the story of Sujata’s rice milk (1)',
          '✓ Source applied, e.g. in his first sermon the Buddha taught that both extremes should be avoided (1)',
        ]],
        ['Common mistakes', [
          'Thinking the Middle Way means doing everything in moderation, including wrong actions: it is the balanced path of the Eightfold Path.',
        ]],
      ],
      figs: [
        ['', 'r-middle-way', 'The Middle Way between two extremes.'],
      ],
      g9: 'The Middle Way shapes Buddhist ethics and practice as a balanced life rather than one of extremes. Link it to the Eightfold Path to show how it works in practice.',
    },
    'Enlightenment': {
      s: 'Siddhartha meditated beneath the Bodhi tree at Bodh Gaya and became the Buddha, the “awakened one”.',
      p: [
        'Mara, the demon of temptation, attacked him with fear, desire and doubt.',
        'He touched the earth to witness his right to enlightenment.',
        'Through the night he gained knowledge of his past lives, of kamma and rebirth, and of the end of suffering.',
        'He gave his first sermon at the Deer Park in Sarnath, setting the Wheel of the Dhamma in motion.',
        'Siddhartha meditated under the Bodhi tree in Bodh Gaya; he was tempted by Mara (the demon of desire and fear) but resisted.',
        'In three watches of the night he gained knowledge of his past lives, of kamma and rebirth, and of the Four Noble Truths; he became the Buddha, the “awakened one”.',
        'Significance: shows enlightenment is possible for humans through their own effort.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which the Buddha’s enlightenment influences Buddhists today. [4 marks]',
          '✓ They meditate (1) because the Buddha reached enlightenment through meditation (1)',
          '✓ They believe enlightenment is possible for them (1) because the Buddha was a human who achieved it by his own effort (1)',
        ]],
        ['Common mistakes', [
          'Saying the Buddha became a god at enlightenment: he became “awakened”, a fully enlightened human.',
        ]],
      ],
      figs: [
        ['', 'r-buddha-life', 'The life of the Buddha.'],
      ],
      g9: 'Mara can be read as a real being or as a symbol of the mind’s own obstacles: an ideal “different views” point.',
    },

    /* ---- The Four Noble Truths ---- */
    'Dukkha': {
      s: 'The First Noble Truth: life involves suffering or unsatisfactoriness (dukkha).',
      p: [
        '<b>Ordinary suffering:</b> physical and mental pain.',
        '<b>Suffering of change:</b> happiness never lasts.',
        '<b>Suffering of conditioned existence:</b> the general unsatisfactoriness of a life made of changing parts.',
        'Birth, ageing, sickness and death are all dukkha.',
        'Types: ordinary suffering (pain, illness), suffering from change (good things end), and suffering from conditioned existence (unease from not understanding reality).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about dukkha. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Life involves suffering and unsatisfactoriness (1), including birth, ageing, sickness and death (1)',
          '✓ There are three types: ordinary suffering, the suffering of change and the suffering of conditioned existence (1), so even happiness is unsatisfactory because it ends (1)',
          '✓ Source named: the first Noble Truth / the Buddha’s first sermon (1)',
          '✓ Source applied, e.g. the first Noble Truth diagnoses suffering as the problem the path will cure (1)',
        ]],
        ['Common mistakes', [
          'Calling Buddhism pessimistic: the Four Noble Truths go on to show suffering can end.',
        ]],
      ],
      figs: [
        ['', 'r-four-truths', 'The Four Noble Truths as a doctor’s treatment.'],
        ['', 'r-dukkha-types', 'Three types of dukkha.'],
      ],
      g9: 'Dukkha does not make Buddhism pessimistic: it is a realistic diagnosis, like a doctor’s, followed by a cure. The Four Noble Truths are often compared to medical treatment: diagnosis, cause, prognosis, prescription.',
    },
    'Samudaya': {
      s: 'The Second Noble Truth: the cause of suffering is craving (tanha).',
      p: [
        'Three kinds of craving: for sensual pleasure, for existence, and for non-existence.',
        'Linked to the three poisons: greed, hatred and ignorance.',
        'Clinging to impermanent things causes suffering when they change.',
        'The Fire Sermon describes everything as burning with greed, hatred and delusion.',
        'The Three Poisons — greed, hatred and ignorance — are at the centre of the Wheel of Life and keep beings in samsara.',
      ],
      more: [
        ['Exam-style question', [
          'Give one of the three types of craving (tanha). [1 mark]',
          '✓ craving for sensual pleasure / for existence (becoming) / for non-existence',
          'Explain two ways in which belief in samudaya influences Buddhists today. [4 marks]',
          '✓ They try to reduce craving (1), e.g. living simply and not chasing possessions (1)',
          '✓ They meditate to recognise greed, hatred and ignorance in their own minds (1) so these do not control their actions (1)',
        ]],
        ['Common mistakes', [
          'Saying Buddhists should not want anything at all: wholesome intentions, such as wanting enlightenment, are good.',
        ]],
      ],
      figs: [
        ['', 'r-four-truths', 'The Four Noble Truths.'],
      ],
      g9: 'Craving is not the same as wanting anything at all: Buddhists distinguish harmful craving from wholesome intention, such as the wish to become enlightened.',
    },
    'Nirodha': {
      s: 'The Third Noble Truth: suffering can end. The end of craving is nibbana (nirvana).',
      p: [
        'Nibbana means “blowing out”, as of a flame: the extinction of greed, hatred and ignorance.',
        'It can be reached in this life, as the Buddha did, and fully at death (parinibbana).',
        'It is the end of the cycle of rebirth (samsara).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about nibbana. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Nibbana is the end of craving and suffering (1), like a flame being blown out (1)',
          '✓ It can be reached in this life, as the Buddha did (1), and fully at death, ending rebirth (1)',
          '✓ Source named: the third Noble Truth / the Buddha’s enlightenment (1)',
          '✓ Source applied, e.g. the third Noble Truth shows suffering is not permanent and can be ended (1)',
        ]],
        ['Common mistakes', [
          'Describing nibbana as a heaven or a place.',
        ]],
      ],
      g9: 'Nibbana is hard to put into words, so it is often described by what it is not. Recognising this limitation of language shows sophisticated understanding.',
    },
    'Magga and the Eightfold Path': {
      s: 'The Fourth Noble Truth: the way to end suffering is the Noble Eightfold Path.',
      p: [
        '<b>Wisdom (panna):</b> right understanding, right intention.',
        '<b>Ethics (sila):</b> right speech, right action, right livelihood.',
        '<b>Meditation (samadhi):</b> right effort, right mindfulness, right concentration.',
        '“Right” means wise or skilful, not obeying fixed rules.',
        'Often shown as a wheel with eight spokes, the Dhammachakra.',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following is part of the wisdom (panna) section of the Eightfold Path? A Right speech B Right effort C Right intention D Right livelihood [1 mark]',
          '✓ C Right intention',
          'Explain two ways in which the Eightfold Path influences Buddhists today. [4 marks]',
          '✓ Right livelihood (1): they choose jobs that do not harm others, e.g. not selling weapons (1)',
          '✓ Right mindfulness and concentration (1): they meditate daily to train the mind (1)',
          '✓ Right speech (1): they avoid lies, gossip and harsh words (1)',
        ]],
        ['Common mistakes', [
          'Putting the parts in the wrong groups: understanding and intention are wisdom; speech, action, livelihood are ethics; effort, mindfulness, concentration are meditation.',
          'Treating “right” as “obeying rules”: it means wise or skilful.',
        ]],
      ],
      figs: [
        ['', 'r-eightfold', 'The Eightfold Path as the Dhamma wheel, in its three groups.'],
      ],
      g9: 'The path is not a ladder climbed in order: like the spokes of a wheel, its parts work together and support one another.',
    },

    /* ---- Human personality and ideals ---- */
    'The Five Aggregates (Skandhas)': {
      s: 'A person is made of five constantly changing aggregates (khandhas), not a fixed self.',
      p: [
        '<b>Form:</b> the body and senses.',
        '<b>Sensation:</b> feelings that are pleasant, unpleasant or neutral.',
        '<b>Perception:</b> recognising and labelling.',
        '<b>Mental formations:</b> thoughts, intentions and habits.',
        '<b>Consciousness:</b> awareness.',
        'Theravada teaching: a person is made of five constantly changing aggregates: form (the body), sensation, perception, mental formations and consciousness.',
        'Because the aggregates are always changing, there is no fixed self (anatta); the chariot analogy (Milinda) illustrates this.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about the five aggregates. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ A person is made of five changing parts: form, sensation, perception, mental formations and consciousness (1), working together (1)',
          '✓ Because the aggregates are always changing there is no fixed self (anatta) (1), so clinging to “me” causes suffering (1)',
          '✓ Source named: the chariot analogy in the Questions of King Milinda (1)',
          '✓ Source applied: a chariot is only its parts, and so a person is only the aggregates (1)',
        ]],
        ['Common mistakes', [
          'Forgetting that the five aggregates are a Theravada teaching about human personality.',
        ]],
      ],
      figs: [
        ['', 'r-aggregates', 'The five aggregates.'],
      ],
      g9: 'The aggregates explain anatta: if a person is only these changing parts, there is no fixed self to cling to. Use the chariot analogy to illustrate it.',
    },
    'Theravada: the arhat': {
      s: 'In Theravada Buddhism, the ideal is to become an arhat (arahant), a “perfected person” who has reached nibbana.',
      p: [
        'Theravada is the main tradition in Sri Lanka, Thailand and Myanmar.',
        'The arhat has eliminated greed, hatred and ignorance.',
        'The path is often followed as a monk or nun.',
        'An arhat will not be reborn.',
        'In Theravada Buddhism the ideal is the arhat (“perfected person”), who has achieved enlightenment by following the Buddha’s teachings, often as a monk or nun.',
        'Arhats will not be reborn; they have extinguished craving.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different Buddhist ideals for human destiny. [4 marks]',
          '✓ Theravada: the arhat (1), who reaches nibbana by following the Buddha’s teaching, often as a monk (1)',
          '✓ Mahayana: the Bodhisattva (1), who vows to help all beings reach enlightenment before entering final nibbana (1)',
        ]],
        ['Common mistakes', [
          'Saying arhats do not care about others: they teach and set an example.',
        ]],
      ],
      figs: [
        ['', 'r-theravada-mahayana', 'Theravada and Mahayana Buddhism compared.'],
      ],
      g9: 'Mahayana Buddhists have criticised the arhat ideal as focused on personal liberation; Theravada Buddhists reply that arhats teach and help others too. Present both views fairly.',
    },
    'Mahayana: the Bodhisattva and Buddhahood': {
      s: 'In Mahayana Buddhism, the ideal is the Bodhisattva, who works for the enlightenment of all beings.',
      p: [
        'Mahayana is the main tradition in Tibet, China, Japan and Korea.',
        'Bodhisattvas vow to free all sentient beings from suffering.',
        'They practise the six perfections (paramitas).',
        'The ultimate goal is Buddhahood: becoming a Buddha.',
        'Avalokiteshvara is the Bodhisattva of compassion.',
        'In Mahayana Buddhism the ideal is the Bodhisattva, who delays their own final enlightenment out of compassion to help all beings reach it, practising the six perfections.',
        'Mahayana Buddhists believe everyone can become a Buddha (Buddhahood).',
      ],
      more: [
        ['Exam-style question', [
          '‘The Bodhisattva is a better ideal than the arhat.’ Evaluate this statement. [12 marks]',
          '✓ For: compassion for all beings; the Bodhisattva vow; the six perfections combine wisdom and kindness',
          '✓ Against: the arhat followed the Buddha’s own teaching; arhats help others too; you must free yourself before you can truly help others',
          '✓ Conclusion weighs, e.g. both express wisdom and compassion; the difference is emphasis',
        ]],
        ['Common mistakes', [
          'Saying only Bodhisattvas are compassionate.',
        ]],
      ],
      figs: [
        ['', 'r-theravada-mahayana', 'Theravada and Mahayana Buddhism compared.'],
      ],
      g9: 'The Bodhisattva ideal places compassion on a level with wisdom, which shapes Mahayana ethics and practice.',
    },
    'Sunyata and Buddha-nature': {
      s: 'Two key Mahayana ideas: sunyata (emptiness) and Buddha-nature.',
      p: [
        '<b>Sunyata:</b> everything is “empty” of independent existence, linked to dependent arising.',
        '<b>Buddha-nature:</b> all beings have the potential to become enlightened.',
        'Enlightenment becomes a matter of uncovering what is already there.',
        'It encourages respect and compassion for all beings.',
      ],
      more: [
        ['Exam-style question', [
          'Give one meaning of sunyata. [1 mark]',
          '✓ emptiness / nothing exists independently / everything is empty of a fixed self',
          'Explain two ways in which belief in Buddha-nature influences Buddhists today. [4 marks]',
          '✓ They respect all beings (1) because everyone has the potential to become enlightened (1)',
          '✓ They meditate, e.g. zazen (1), to uncover the Buddha-nature already within them (1)',
        ]],
        ['Common mistakes', [
          'Saying sunyata means that nothing exists.',
        ]],
      ],
      g9: 'Emptiness does not mean nothing exists: it means nothing exists independently. Making that clarification earns top marks.',
    },
    'Pure Land Buddhism': {
      s: 'A Mahayana school, popular in China and Japan, centred on Amitabha (Amida) Buddha.',
      p: [
        'Amitabha created a Pure Land (Sukhavati) where enlightenment is easy to reach.',
        'Followers chant his name (the nembutsu in Japan) with faith, hoping to be reborn there.',
        'It relies on Amitabha’s compassion rather than only on one’s own effort.',
        'A Mahayana tradition popular in China and Japan; followers believe in Amitabha Buddha, who created a Pure Land where enlightenment is easier.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two beliefs of Pure Land Buddhists. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Amitabha Buddha created a Pure Land where enlightenment is easy (1), out of compassion for all beings (1)',
          '✓ Rebirth there comes through faith and chanting Amitabha’s name (1), not only one’s own effort (1)',
          '✓ Source named, e.g. Amitabha’s vow / the Pure Land sutras / the nembutsu (1)',
          '✓ Source applied, e.g. Amitabha vowed to save all who call on him, so believers chant his name (1)',
        ]],
        ['Common mistakes', [
          'Describing the Pure Land as the final goal: it is a place where enlightenment is easier.',
        ]],
      ],
      figs: [
        ['', 'r-pure-land', 'Pure Land Buddhism.'],
      ],
      g9: 'Pure Land contrasts with Theravada’s emphasis on self-effort, giving a strong “different views within Buddhism” point.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'The most useful sources of authority for Buddhist beliefs.',
      p: [
        'Buddhist texts exist in many translations, so learn the source and its meaning.',
        'Key sources: the Four Noble Truths (the first sermon), the Dhammapada, the Kalama Sutta, the Parable of the Raft and the chariot analogy.',
        'You can also add the exact wording your teacher uses to each card.',
        'Useful named sources for 6-mark questions: the first sermon (the Four Noble Truths and the Middle Way), the Dhammapada, the Kalama Sutta, the Parable of the Raft, the Questions of King Milinda (the chariot), the Lotus Sutra and the Heart Sutra (Mahayana).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about the Four Noble Truths. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Two accurate teachings, e.g. suffering is caused by craving; suffering can end through the Eightfold Path, each explained (2 + 2)',
          '✓ Source named, e.g. the first sermon at Sarnath (1)',
          '✓ Source applied to the teaching (1)',
        ]],
        ['Common mistakes', [
          'Thinking a “source” must be a written text: the Buddha’s example and respected teachers also count.',
        ]],
      ],
      g9: 'In Buddhist answers, a “source of authority” can include the Buddha’s example, the Sangha and respected teachers as well as written texts.',
    },
  });

  /* ============ Paper 1: Buddhism, practices ============ */
  add('bpra', {

    /* ---- Worship and festivals ---- */
    'Temples, shrines and monasteries': {
      s: 'Buddhists worship and practise in temples, monasteries (viharas) and at home shrines.',
      p: [
        'Temples contain a shrine room with a Buddha rupa (statue), offerings and space for meditation.',
        'There may also be a meditation hall and a study hall.',
        'Stupas (pagodas) contain relics and are walked around clockwise.',
        'Many Buddhists have a home shrine with a Buddha rupa, candles, incense and flowers.',
        'Monasteries are home to the monastic Sangha, who teach and support lay Buddhists.',
        'Monasteries are home to the Sangha (monks and nuns), who teach and support lay Buddhists; lay people give dana (gifts) such as food.',
        'Shrines at home allow daily puja.',
      ],
      more: [
        ['Exam-style question', [
          'Give one feature of a Buddhist temple. [1 mark]',
          '✓ any one: Buddha rupa / shrine / meditation hall / study hall / stupa',
          'Explain two different features of Buddhist places of worship. [4 marks]',
          '✓ A shrine with a Buddha rupa (1), where Buddhists make offerings as a mark of respect (1)',
          '✓ A meditation hall (1), a quiet space for group meditation, often with cushions (1)',
          '✓ A stupa (1), holding relics, which Buddhists walk around clockwise (1)',
        ]],
        ['Common mistakes', [
          'Saying Buddhists worship the Buddha rupa as a god.',
        ]],
      ],
      figs: [
        ['', 'r-temple', 'Features of Buddhist places of worship.'],
      ],
      g9: 'The Buddha rupa is not worshipped as a god: it is a reminder of the Buddha’s qualities and of the potential for enlightenment in everyone.',
    },
    'Puja, chanting and mantras': {
      s: 'Puja is devotional ritual showing respect and gratitude to the Buddha.',
      p: [
        'Offerings: flowers (impermanence), candles (the light of the Dhamma), incense (the spread of the teaching).',
        'Bowing and reciting the Three Refuges.',
        '<b>Chanting:</b> both devotional and an aid to concentration.',
        '<b>Mantras:</b> sacred phrases such as “Om mani padme hum” in Tibetan Buddhism, linked to compassion.',
        '<b>Malas:</b> prayer beads, often 108, used to count recitations.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Puja is essential:</b> it expresses gratitude and develops calm and focus.',
          '<b>Meditation matters more:</b> the Buddha was enlightened through meditation, not ritual.',
        ]],
        ['Exam-style question', [
          'Explain two different ways in which Buddhists perform puja. [4 marks]',
          '✓ Making offerings at a shrine (1), e.g. flowers that remind them of impermanence (1)',
          '✓ Chanting (1), e.g. the Three Refuges, which calms and focuses the mind (1)',
          '✓ Reciting a mantra on a mala (1), e.g. “Om mani padme hum” to develop compassion (1)',
        ]],
        ['Common mistakes', [
          'Giving offerings without explaining their meaning.',
        ]],
      ],
      figs: [
        ['', 'r-puja', 'Puja: offerings and their meanings.'],
      ],
      g9: 'Puja is both devotional and meditative: it builds gratitude and focuses the mind. Some Buddhists see it as less important than meditation, others as central, so offer both views.',
    },
    'Meditation: samatha, vipassana and zazen': {
      s: 'Meditation trains the mind and is central to Buddhist practice.',
      p: [
        '<b>Samatha (calming):</b> focusing on one object, such as the breath, to develop concentration and calm.',
        '<b>Vipassana (insight):</b> observing thoughts and sensations to see impermanence, suffering and no-self clearly.',
        '<b>Zazen:</b> “just sitting” in Zen Buddhism, with no object of focus.',
        'Mindfulness of breathing is a common samatha practice.',
        'Zazen (Zen): “just sitting”, often facing a wall, with awareness of the present moment.',
        'Mindfulness of breathing (anapanasati) is a common starting point.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different types of Buddhist meditation. [4 marks]',
          '✓ Samatha (1): focusing on the breath to develop calm and concentration (1)',
          '✓ Vipassana (1): observing thoughts and sensations to gain insight into impermanence and no-self (1)',
          '✓ Zazen (1): “just sitting” in Zen, aware of the present moment (1)',
        ]],
        ['Common mistakes', [
          'Describing meditation only as “relaxing”: its aim is insight and enlightenment.',
        ]],
      ],
      figs: [
        ['', 'r-meditation', 'Types of Buddhist meditation.'],
      ],
      g9: 'Samatha calms the mind so that vipassana can develop insight. Linking the two shows how meditation fulfils right mindfulness and right concentration on the Eightfold Path.',
    },
    'Visualisation': {
      s: 'In Tibetan and other Mahayana traditions, Buddhists visualise Buddhas and Bodhisattvas.',
      p: [
        'Practitioners picture a Buddha or Bodhisattva in detail, often using a thangka (painting).',
        'The aim is to develop that figure’s qualities, such as compassion or wisdom.',
        'Some imagine themselves becoming the figure.',
        'Mandalas can also be used as aids to meditation.',
        'Visualising a Buddha or Bodhisattva (e.g. in Tibetan Buddhism), sometimes using a thangka painting, to develop their qualities in oneself.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two reasons why some Buddhists use visualisation. [4 marks]',
          '✓ To develop the qualities of a Buddha or Bodhisattva (1), e.g. picturing Avalokiteshvara to grow in compassion (1)',
          '✓ To focus the mind (1), using a thangka or mandala as a guide (1)',
        ]],
        ['Common mistakes', [
          'Saying all Buddhists use visualisation: it is mainly a Tibetan (Mahayana) practice.',
        ]],
      ],
      figs: [
        ['', 'r-meditation', 'Types of Buddhist meditation.'],
      ],
      g9: 'Visualisation shows Mahayana practice using imagination as a path to transformation, a contrast with the plainer Theravada approach.',
    },
    'Death and mourning rituals': {
      s: 'Death rituals reflect beliefs about rebirth and impermanence.',
      p: [
        '<b>Japan:</b> most funerals are Buddhist; the body is cremated and the bones placed in an urn; families keep a butsudan (home shrine) for ancestors; the Obon festival honours ancestors.',
        '<b>Tibet:</b> sky burial offers the body to vultures, as an act of generosity and a sign of impermanence; the Tibetan Book of the Dead may be read to guide the person through the bardo, the state between death and rebirth.',
        'Monks may chant and remind mourners of impermanence.',
        'Theravada: monks chant, merit is made for the dead person, and the body is usually cremated.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different Buddhist funeral practices. [4 marks]',
          '✓ In Japan the body is cremated (1) and relatives pick out the bones with chopsticks for an urn kept by the family (1)',
          '✓ In Tibet the Book of the Dead is read (1) to guide the person through the bardo towards a good rebirth (1)',
          '✓ Sky burial in Tibet (1) gives the body to vultures as a last act of generosity (1)',
        ]],
        ['Common mistakes', [
          'Mixing up Japanese and Tibetan practices: the specification names both.',
        ]],
      ],
      figs: [
        ['', 'r-death-rites', 'Death and mourning in Japan and Tibet.'],
      ],
      g9: 'Sky burial shocks outsiders, but it expresses core teachings: the body is impermanent, and offering it to other creatures is a final act of compassion.',
    },
    'Wesak and Parinirvana Day': {
      s: 'Two key Buddhist festivals.',
      p: [
        '<b>Wesak:</b> celebrates the Buddha’s birth, enlightenment and (in Theravada) death, at the full moon in May or June; lanterns, decorations and acts of generosity.',
        '<b>Parinirvana Day:</b> marks the Buddha’s death and final passing into nibbana, mainly in Mahayana, usually in February; a time to reflect on impermanence and remember loved ones who have died.',
        'Wesak (Theravada): celebrates the Buddha’s birth, enlightenment and death; homes decorated with lanterns, temples visited, gifts given to monks, caged birds sometimes released.',
      ],
      more: [
        ['Exam-style question', [
          'Give one event remembered at Wesak. [1 mark]',
          '✓ the Buddha’s birth / enlightenment / death (passing into parinibbana)',
          'Explain two different ways in which Buddhists celebrate festivals. [4 marks]',
          '✓ At Wesak they decorate homes and temples with lanterns (1), symbolising the light of the Buddha’s enlightenment (1)',
          '✓ At Parinirvana Day they meditate and reflect on death (1), remembering impermanence and loved ones who have died (1)',
        ]],
        ['Common mistakes', [
          'Saying Parinirvana Day celebrates enlightenment: it marks the Buddha’s death and final nibbana.',
        ]],
      ],
      figs: [
        ['', 'r-festivals', 'Wesak and Parinirvana Day compared.'],
      ],
      g9: 'Wesak celebrates and Parinirvana Day reflects: together they show Buddhist festivals combining joy with the teaching of impermanence.',
    },

    /* ---- Ethics ---- */
    'Kamma and rebirth': {
      s: 'Kamma (karma) means intentional actions and their consequences, which shape future lives.',
      p: [
        'Skilful (wholesome) actions lead to good results; unskilful actions to suffering.',
        'Intention matters most: the Buddha taught that intention is kamma.',
        'Rebirth continues in samsara until enlightenment.',
        'The six realms of rebirth are shown on the Wheel of Life.',
        'Kamma (karma): intentional actions have consequences; skilful actions lead to good results and unskilful ones to bad results, in this life or future lives.',
        'Rebirth: a continuation of energy (not a soul) into a new life in one of the six realms of the Wheel of Life; it continues until enlightenment.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about kamma. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Intentional actions have consequences (1): skilful actions bring good results, unskilful ones suffering (1)',
          '✓ Kamma shapes rebirth (1), in one of the six realms of the Wheel of Life (1)',
          '✓ Source named, e.g. “It is intention that I call kamma” / Dhammapada 1 / the Wheel of Life (1)',
          '✓ Source applied, e.g. the Buddha’s words show it is the intention, not just the act, that matters (1)',
        ]],
        ['Common mistakes', [
          'Calling kamma a reward or punishment from a god: it is a natural law of cause and effect.',
          'Saying a soul is reborn: Buddhists believe there is no fixed self, only a continuing stream.',
        ]],
      ],
      figs: [
        ['', 'r-kamma', 'Kamma and the cycle of rebirth.'],
      ],
      g9: 'Kamma is not reward and punishment from a god but a natural law of cause and effect, a key contrast with Christian ideas of judgement.',
    },
    'Compassion (karuna) and loving-kindness (metta)': {
      s: 'Karuna is compassion for those who suffer; metta is loving-kindness towards all beings.',
      p: [
        'Both are among the four sublime states (brahmaviharas).',
        'Metta meditation extends goodwill to oneself, then friends, neutral people, enemies and all beings.',
        'The Metta Sutta teaches love for all beings like a mother protecting her only child.',
        'The Dalai Lama describes compassion as the heart of Buddhist practice.',
        'Karuna: compassion, the wish for others to be free from suffering. Metta: loving-kindness, the wish for others to be happy.',
        'Metta bhavana meditation develops loving-kindness towards oneself, friends, strangers and enemies.',
        'Example: Buddhist relief work and the Dalai Lama’s teaching on compassion.',
        'Metta and karuna are two of the four sublime states (brahmaviharas), with sympathetic joy (mudita) and equanimity (upekkha).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which belief in karuna influences Buddhists today. [4 marks]',
          '✓ They help those who suffer (1), e.g. volunteering or supporting relief charities like Tzu Chi (1)',
          '✓ They avoid harming living beings (1), e.g. many become vegetarian (1)',
        ]],
        ['Common mistakes', [
          'Mixing up metta (wishing others happiness) and karuna (wishing them free from suffering).',
        ]],
      ],
      figs: [
        ['', 'r-brahmaviharas', 'The four sublime states.'],
      ],
      g9: 'Compassion follows from wisdom: understanding anatta and dependent arising shows that all beings are interconnected, so harming others ultimately harms oneself.',
    },
    'The Five Moral Precepts': {
      s: 'Five ethical guidelines followed by lay Buddhists.',
      p: [
        '1. Abstain from taking life.',
        '2. Abstain from taking what is not given.',
        '3. Abstain from sexual misconduct.',
        '4. Abstain from false speech.',
        '5. Abstain from intoxicants that cloud the mind.',
        'They are training rules, not commandments: Buddhists undertake them voluntarily.',
        '1. Avoid harming living beings. 2. Avoid taking what is not given. 3. Avoid sexual misconduct. 4. Avoid false speech. 5. Avoid intoxicants that cloud the mind.',
      ],
      more: [
        ['Exam-style question', [
          'Give one of the Five Moral Precepts. [1 mark]',
          '✓ any one: abstain from taking life / taking what is not given / sexual misconduct / false speech / intoxicants',
          'Explain two Buddhist teachings about the Five Moral Precepts. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ They are training rules undertaken voluntarily (1), not commandments from a god (1)',
          '✓ The first precept means not harming any living being (1), so many Buddhists are vegetarian (1)',
          '✓ Source named: the Five Precepts recited in puja (1)',
          '✓ Source applied, e.g. “I undertake the training rule to abstain from taking life” shows a personal commitment (1)',
        ]],
        ['Common mistakes', [
          'Calling the precepts commandments.',
        ]],
      ],
      figs: [
        ['', 'r-precepts', 'The Five Moral Precepts and how they are applied.'],
      ],
      g9: 'The precepts are applied with intention and wisdom, not rigidly: for example, many Buddhists take the first precept as a reason to be vegetarian, but not all do.',
    },
    'The six perfections (paramitas)': {
      s: 'In Mahayana Buddhism, Bodhisattvas develop six perfections.',
      p: [
        '<b>Generosity</b> (dana).',
        '<b>Morality</b> (sila).',
        '<b>Patience</b> (kshanti).',
        '<b>Energy</b> (virya).',
        '<b>Meditation</b> (dhyana).',
        '<b>Wisdom</b> (prajna), which perfects all the others.',
        'Mahayana Bodhisattvas develop the six perfections: generosity, morality, patience, energy, meditation and wisdom.',
        'Wisdom underpins the others; generosity is often the first to be practised.',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following is one of the six perfections? A Craving B Patience C Anatta D Dukkha [1 mark]',
          '✓ B Patience',
          'Explain two of the six perfections. [4 marks]',
          '✓ Generosity (dana) (1): giving freely without expecting reward, e.g. giving food to monks (1)',
          '✓ Wisdom (prajna) (1): understanding emptiness, which perfects the other five (1)',
        ]],
        ['Common mistakes', [
          'Saying Theravada Buddhists follow the six perfections: they are a Mahayana teaching.',
        ]],
      ],
      figs: [
        ['', 'r-paramitas', 'The six perfections.'],
      ],
      g9: 'Wisdom is often called the most important perfection, because without understanding emptiness the others could still be practised selfishly.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'Sources of authority for Buddhist practice and ethics.',
      p: [
        'Learn the source and its meaning; translations vary.',
        'Key sources: the Five Precepts, the Metta Sutta, the Dhammapada and the Eightfold Path.',
        'Useful sources: the Five Precepts; the Dhammapada (“Hatred is never ended by hatred, but by love alone”); the Metta Sutta; the Four Noble Truths.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Buddhist teachings about compassion. Refer to sacred writings or another source of Buddhist belief and teaching in your answer. [6 marks]',
          '✓ Two teachings each explained, e.g. karuna is the wish for all beings to be free from suffering; the Bodhisattva acts out of compassion (2 + 2)',
          '✓ Source named, e.g. the Metta Sutta / Dhammapada 5 / the Dalai Lama (1)',
          '✓ Source applied to the teaching (1)',
        ]],
        ['Common mistakes', [
          'Writing a quotation without naming where it comes from.',
        ]],
      ],
      g9: 'Use the Buddha’s own life (the Middle Way, his compassion towards Angulimala) as a source of authority alongside texts.',
    },
  });

  /* ============ Paper 2, Theme A: Relationships and families ============ */
  add('thA', {

    /* ---- Sex, marriage and divorce ---- */
    'Human sexuality': {
      s: 'Views on heterosexual and homosexual relationships differ within and between religions.',
      p: [
        '<b>Traditional Christian:</b> sex belongs between a man and a woman in marriage (Genesis 2:24). The Catholic Church teaches that same-sex attraction is not sinful but sexual acts between people of the same sex are.',
        '<b>Liberal Christian:</b> all loving, faithful relationships are valid because God loves everyone equally.',
        '<b>Buddhist:</b> no single view. The third precept forbids sexual misconduct, meaning harmful or exploitative sex; many Buddhists judge a relationship by whether it is loving and harmless.',
        '<b>Non-religious:</b> most people in the UK support equal rights for all sexualities.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “Religious people should accept same-sex relationships.”',
          '<b>For:</b> God made all people in his image (Genesis 1:27) and loves them equally; Jesus taught love of neighbour; the Church of England now allows prayers of blessing for same-sex couples (2023); Buddhists judge sex by whether it causes harm, not by gender.',
          '<b>Against:</b> the Catholic Church teaches sexual acts belong only within marriage between a man and a woman, open to new life; Genesis 2:24 describes marriage as man and woman; some Christians read Leviticus 18:22 and Romans 1 as forbidding same-sex acts.',
          '<b>Conclusion idea:</b> the disagreement is about how to read scripture — literally, or in the light of love and modern understanding — so judge which reading is more consistent with Christianity’s central teaching.',
        ]],
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about homosexual relationships. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ The Catholic Church teaches same-sex attraction is not sinful but sexual acts are (1), because sex is meant for marriage between a man and a woman, open to new life (1)',
          '✓ Many liberal Christians and Buddhists accept loving same-sex relationships (1) because what matters is love, commitment and not causing harm (1)',
        ]],
        ['Common mistakes', [
          'Writing “Christians believe…” as if all Christians agree.',
          'Forgetting that a “contemporary British society” 4-mark answer must include Christianity and at least one other religious tradition.',
        ]],
      ],
      figs: [
        ['', 'r-thA-views', 'Views on sex, marriage and divorce at a glance.'],
      ],
      g9: 'The key Buddhist question is not who but how: is the relationship compassionate and free from harm? Contrast this intention-based ethic with the Christian focus on God’s purpose for sex.',
    },
    'Sex before and outside marriage': {
      s: 'Sex before marriage (premarital) and adultery (extramarital) raise different moral issues.',
      p: [
        '<b>Christianity:</b> most churches teach sex belongs in marriage; adultery breaks the Ten Commandments (Exodus 20:14) and marriage vows.',
        'Some liberal Christians accept sex before marriage in a committed, loving relationship.',
        '<b>Buddhism:</b> the third precept forbids sexual misconduct; adultery causes harm and breaks trust; premarital sex is not forbidden as such but should be responsible and caring.',
        '<b>Non-religious:</b> generally accepting of consensual sex before marriage; adultery is seen as betrayal.',
        'Christian sources: “Flee from sexual immorality” (1 Corinthians 6:18); “You shall not commit adultery” (Exodus 20:14).',
        'Arguments against premarital sex: it should express lifelong commitment; risk of pregnancy outside a stable family. For (liberal/non-religious): a loving, consensual relationship matters more than marital status.',
        'Buddhists judge by intention and harm: deceit or exploitation breaks the third precept.',
      ],
      more: [
        ['Exam-style question', [
          'Give one religious reason why sex outside marriage (adultery) is wrong. [1 mark]',
          '✓ any one: breaks the Ten Commandments / breaks marriage vows / breaks the third precept / causes harm and betrayal',
          'Explain two religious beliefs about sex before marriage. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Many Christians believe sex belongs only in marriage (1), as it expresses a lifelong commitment (1)',
          '✓ Buddhists judge sex by whether it causes harm (1), so sex before marriage is not forbidden if it is loving and responsible (1)',
          '✓ Source named, e.g. 1 Corinthians 6:18 / Genesis 2:24 / the third precept (1)',
          '✓ Source applied, e.g. the third precept forbids sexual misconduct, meaning sex that harms or exploits (1)',
        ]],
        ['Common mistakes', [
          'Mixing up premarital sex (before marriage) and adultery (outside marriage).',
        ]],
      ],
      g9: 'Almost everyone, religious or not, condemns adultery because it involves deceit and harm; the real debate is about premarital sex, where views divide.',
    },
    'Contraception and family planning': {
      s: 'Contraception prevents pregnancy; family planning means deciding how many children to have, and when.',
      p: [
        '<b>Catholic Church:</b> artificial contraception is wrong because sex must be open to new life (<i>Humanae Vitae</i>, 1968); natural family planning is allowed.',
        '<b>Most Protestants</b>, such as the Church of England, accept contraception for responsible family planning.',
        '<b>Buddhism:</b> generally acceptable if it prevents conception; methods that destroy a fertilised egg may break the first precept.',
        'God told humans to “be fruitful, and multiply” (Genesis 1:28).',
        'Non-religious views: contraception protects health (STIs) and allows choice.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about the use of artificial contraception within marriage. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ The Catholic Church teaches artificial contraception is wrong (1) because every sexual act should be open to new life (Humanae Vitae, 1968) (1)',
          '✓ The Church of England and most Buddhists accept it (1) as responsible family planning, as long as it prevents conception rather than destroying a fertilised egg (1)',
        ]],
        ['Common mistakes', [
          'Saying Catholics reject all family planning: natural family planning is allowed.',
        ]],
      ],
      g9: 'For Buddhists the key questions are intention and whether life is harmed; for Catholics it is the God-given purpose of sex. That difference in reasoning makes an excellent “different views” answer.',
    },
    'The nature and purpose of marriage': {
      s: 'Marriage is a legal union of two people and, for many, a sacred commitment.',
      p: [
        '<b>Christianity:</b> a lifelong covenant before God, and a sacrament for Catholics. Purposes include companionship, sex, children and mutual support (Genesis 2:24).',
        'Vows are made before God, to love and cherish until death.',
        '<b>Buddhism:</b> marriage is a social contract rather than a religious duty; monks may bless a couple; the Sigalovada Sutta describes the duties of husbands and wives.',
        '<b>Non-religious:</b> a legal and personal commitment; many choose civil or humanist ceremonies.',
        'Christian purposes: lifelong union (“the two will become one flesh”, Mark 10:8), companionship, a stable family for children, a sacrament (Catholic).',
        'Vows in Christian weddings promise faithfulness “till death us do part”.',
        'Non-religious people may marry for love and legal security, or cohabit.',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following best expresses the religious view that one purpose of marriage is to have children? A Procreation B Contraception C Stability D Polygamy [1 mark]',
          '✓ A Procreation',
          '‘Marriage is no longer important.’ Evaluate this statement. [12 marks]',
          '✓ For: many cohabit happily; love and commitment matter more than a certificate; fewer people marry in church',
          '✓ Against: a sacred covenant before God (Mark 10:9); stability for children; legal protection; vows strengthen commitment',
          '✓ Conclusion weighs, e.g. for religious believers marriage remains central even as society changes',
        ]],
        ['Common mistakes', [
          'Giving only non-religious reasons in a 12-mark answer: you must refer to religion to get above Level 2.',
        ]],
      ],
      figs: [
        ['', 'r-marriage', 'The purposes of marriage.'],
      ],
      g9: 'Contrast marriage as a sacred bond (Christianity) with marriage as a social contract (Buddhism): this explains why their views on divorce differ.',
    },
    'Same-sex marriage and cohabitation': {
      s: 'Same-sex marriage became legal in England and Wales in 2014; cohabitation means living together without marrying.',
      p: [
        '<b>Catholic Church:</b> marriage is only between a man and a woman.',
        '<b>Church of England:</b> does not conduct same-sex weddings, but since 2023 allows prayers of blessing for same-sex couples.',
        'Some churches, such as the Quakers and the Methodist Church, conduct same-sex marriages.',
        '<b>Buddhism:</b> no single view; many Buddhist groups accept same-sex marriage, seeing marriage as a social contract.',
        '<b>Cohabitation:</b> traditional Christians prefer marriage; many modern Christians and most Buddhists accept committed cohabiting couples.',
        'The Catholic Church and many evangelicals do not accept same-sex marriage; some churches (e.g. Quakers, the United Reformed Church, the Methodist Church since 2021) conduct same-sex weddings; the Church of England allows blessings but not weddings.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about same-sex marriage. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ The Catholic Church does not accept it (1) because marriage is between a man and a woman for procreation (1)',
          '✓ The Quakers and Methodists conduct same-sex weddings, and many Buddhists accept it (1) because it expresses love and causes no harm (1)',
        ]],
        ['Common mistakes', [
          'Saying the Church of England conducts same-sex weddings: it allows prayers of blessing, not weddings.',
        ]],
      ],
      g9: 'Show change over time: views within Christianity are shifting, and many Christians argue that love and commitment, not gender, are what matter.',
    },
    'Divorce and remarriage': {
      s: 'Divorce is the legal ending of a marriage.',
      p: [
        '<b>Catholic Church:</b> marriage is a sacrament that cannot be dissolved; an annulment may declare it was never valid (Mark 10:9).',
        '<b>Church of England and most Protestants:</b> divorce is not ideal but can be the lesser of two evils; remarriage in church is possible at the priest’s discretion.',
        'Jesus allowed divorce for sexual unfaithfulness (Matthew 5:32).',
        '<b>Buddhism:</b> divorce is acceptable if the marriage is causing suffering, and should be handled with compassion.',
        'Reasons for divorce include adultery, abuse, addiction and falling out of love.',
        'Protestant churches allow divorce and remarriage, as the lesser of two evils; Jesus allowed divorce for adultery (Matthew 19:9).',
        'Arguments: sanctity of vows v. compassion when a marriage has broken down.',
        'Since April 2022 couples in England and Wales can divorce without blaming either partner (no-fault divorce).',
        'Reasons for divorce include adultery, abuse, addiction, money worries and simply growing apart.',
      ],
      more: [
        ['Exam-style question', [
          '‘Divorce is never right.’ Evaluate this statement. [12 marks]',
          '✓ For: marriage vows are made before God for life; “let not man put asunder” (Mark 10:9); Catholics see marriage as a sacrament that cannot be broken; harm to children',
          '✓ Against: compassion when a marriage causes suffering, e.g. abuse; Jesus allowed it for adultery (Matthew 19:9); Church of England and Buddhists accept it as the lesser evil',
          '✓ Conclusion weighs the sanctity of vows against compassion, e.g. “never” is too absolute where someone is in danger',
        ]],
        ['Common mistakes', [
          'Confusing annulment (declaring a marriage was never valid) with divorce (ending a valid marriage).',
        ]],
      ],
      figs: [
        ['', 'r-divorce-args', 'Arguments for and against divorce.'],
      ],
      g9: 'The heart of the debate is the sanctity of vows against compassion: should a promise made before God outweigh someone’s suffering? Both Christians and Buddhists can argue from compassion.',
    },

    /* ---- Families and gender equality ---- */
    'The nature and purpose of families': {
      s: 'Families take many forms and serve important purposes.',
      p: [
        'Types: nuclear, extended, single-parent, step (blended) and same-sex parent families.',
        'Purposes: procreation, stability, protecting children and educating them in a faith.',
        '<b>Christianity:</b> the family is the foundation of society; “Honour thy father and thy mother” (Exodus 20:12).',
        '<b>Buddhism:</b> the Sigalovada Sutta sets out duties of parents and children based on respect and care.',
        'Contemporary issues include same-sex parents and polygamy, which is illegal in the UK and rejected by Christianity.',
        'The Catholic Church calls the family the “domestic church”: the first place where faith is learned and lived.',
      ],
      more: [
        ['Exam-style question', [
          'Give one religious belief about the nature of the family. [1 mark]',
          '✓ any one: based on marriage / includes the extended family / respect for elderly parents / ordained by God / the place to raise children in the faith',
          'Explain two religious beliefs about the role of parents in a religious family. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Parents provide for their children and give a safe, stable home (1), teaching right from wrong (1)',
          '✓ Parents bring children up in the faith (1), e.g. through baptism, prayer and taking them to worship (1)',
          '✓ Source named, e.g. Proverbs 22:6 / Ephesians 6:4 / the Sigalovada Sutta (1)',
          '✓ Source applied, e.g. “Train up a child in the way he should go” shows parents must teach faith and morals (1)',
        ]],
        ['Common mistakes', [
          'Listing family types without saying what religions believe about them.',
        ]],
      ],
      figs: [
        ['', 'r-families', 'Types of family.'],
      ],
      g9: 'The purposes of the family (love, stability, nurture) can be fulfilled by many family types, a view held by many modern Christians and Buddhists.',
    },
    'Roles of men and women': {
      s: 'Religious traditions hold different views on the roles of men and women.',
      p: [
        '<b>Traditional Christian:</b> men and women are equal but have different roles; Ephesians 5:22 tells wives to submit to husbands, while 5:25 tells husbands to love their wives as Christ loved the Church.',
        '<b>Modern Christian:</b> roles are shared; the Church of England ordains women as priests and bishops; the Catholic Church does not ordain women.',
        '<b>Buddhism:</b> men and women can both reach enlightenment; there are nuns (bhikkhunis) in some traditions; the Sigalovada Sutta describes complementary duties.',
        'Traditional Christian views: complementary roles, with the husband as head of the household (Ephesians 5:22–25); “There is neither… male nor female, for you are all one in Christ Jesus” (Galatians 3:28) supports equality.',
        'Buddhism: men and women can both become enlightened; the Buddha allowed women to be ordained as nuns.',
        'Sarah Mullally became the first woman Archbishop of Canterbury, leader of the Church of England, in 2026.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different religious beliefs about the roles of men and women in the family. [4 marks]',
          '✓ Some traditional Christians believe in complementary roles (1): the husband leads and the wife nurtures (Ephesians 5:22–25) (1)',
          '✓ Many modern Christians and Buddhists believe roles should be equal and shared (1) because all are equal in God’s image, or all can reach enlightenment (1)',
        ]],
        ['Common mistakes', [
          'Quoting Ephesians 5:22 without 5:25, which tells husbands to love their wives as Christ loved the Church.',
        ]],
      ],
      figs: [
        ['', 'r-roles', 'Views on the roles of men and women.'],
      ],
      g9: 'Show how one scripture can be read in different ways: Ephesians 5 can support male headship or mutual, self-giving love.',
    },
    'Gender equality and discrimination': {
      s: 'Gender equality means men and women having equal rights and opportunities.',
      p: [
        'Gender prejudice is unfair thinking; gender discrimination is unfair action.',
        'The Equality Act 2010 makes sex discrimination illegal in the UK.',
        '<b>Christianity:</b> “there is neither male nor female” in Christ (Galatians 3:28); all are made in God’s image (Genesis 1:27).',
        '<b>Buddhism:</b> all beings can become enlightened; the Buddha ordained women as nuns, though under extra rules.',
        'Gender prejudice is unfair attitudes based on sex; discrimination is acting on them. The Equality Act 2010 makes it illegal.',
        'Buddhism teaches that gender is part of the impermanent self, so discrimination is based on ignorance.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about gender equality. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Men and women are equal in worth (1) because both are made in God’s image (1)',
          '✓ Buddhists teach that gender is part of the changing self (1), so both men and women can reach enlightenment (1)',
          '✓ Source named, e.g. Genesis 1:27 / Galatians 3:28 (1)',
          '✓ Source applied, e.g. “neither male nor female… all one in Christ Jesus” means discrimination is wrong (1)',
        ]],
        ['Common mistakes', [
          'Mixing up prejudice (an unfair attitude) and discrimination (an unfair action).',
        ]],
      ],
      g9: 'Both religions have scriptures that support equality and histories of inequality. Acknowledging that tension, and how modern believers resolve it, earns top marks.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'Sources of authority for Relationships and families.',
      p: [
        'Christian: Genesis 1:27–28, Genesis 2:24, Mark 10:9, Exodus 20:12 and 14, Galatians 3:28, Ephesians 5.',
        'Buddhist: the third precept, the Sigalovada Sutta, metta and karuna.',
        'Genesis 1:27–28; Genesis 2:24; Mark 10:6–9; Matthew 19:9; Ephesians 5:21–25; Galatians 3:28; the Five Precepts (third precept); the Sigalovada Sutta.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about the purpose of marriage. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Two purposes explained, e.g. lifelong union, companionship, children (2 + 2)',
          '✓ Source named, e.g. Genesis 2:24 / Mark 10:9 / Genesis 1:28 (1)',
          '✓ Source applied to the purpose (1)',
        ]],
        ['Common mistakes', [
          'Using a Buddhist source for a belief it does not support: Buddhism has no religious duty to marry.',
        ]],
      ],
      g9: 'In the themes you can use teachings from both religions, so choose the strongest source for each point.',
    },
  });

  /* ============ Paper 2, Theme B: Religion and life ============ */
  add('thB', {

    /* ---- The universe ---- */
    'The origins of the universe': {
      s: 'Scientific and religious explanations of how the universe began.',
      p: [
        '<b>Big Bang theory:</b> the universe began about 13.8 billion years ago from an extremely hot, dense point and has been expanding ever since.',
        '<b>Christianity:</b> God created the universe (Genesis 1). Literalists reject the Big Bang; most Christians accept it as God’s method.',
        'Georges Lemaître, who first proposed the Big Bang, was a Catholic priest.',
        '<b>Buddhism:</b> the Buddha refused to answer questions about how the universe began (the Poisoned Arrow); the universe goes through endless cycles; there is no creator God.',
        '<b>Non-religious:</b> the universe has a natural explanation and needs no God.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “The Big Bang theory proves God did not create the universe.”',
          '<b>For:</b> science gives a natural explanation with evidence (red-shift, cosmic microwave background radiation); literal Genesis conflicts with a 13.8-billion-year universe.',
          '<b>Against:</b> the Big Bang explains how, not why; something must have caused it, and many Christians see God as that cause (Lemaître was a priest); Genesis is about meaning, not science.',
          '<b>Conclusion idea:</b> science and religion answer different questions, so the Big Bang cannot prove God did not create — but it does challenge literalist readings.',
        ]],
        ['Exam-style question', [
          'Which one of the following is a scientific theory about how the universe began? A Evolution B Creation C Big Bang D Stewardship [1 mark]',
          '✓ C Big Bang',
          'Explain two different beliefs in contemporary British society about the origins of the universe. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Literalist Christians believe God created the universe in six days (1) because Genesis 1 is the word of God (1)',
          '✓ Buddhists do not believe in a creator (1); the Buddha said such questions do not help end suffering, like the Poisoned Arrow (1)',
        ]],
        ['Common mistakes', [
          'Saying science and Christianity always conflict: most Christians accept the Big Bang.',
        ]],
      ],
      figs: [
        ['', 'r-origins', 'Scientific and religious views of origins.'],
      ],
      g9: 'Buddhism’s lack of a creation story is a strong contrast: Buddhists see the question as unhelpful for ending suffering, so science is no threat to Buddhist belief.',
    },
    'Science and religion': {
      s: 'Are science and religion in conflict, or compatible?',
      p: [
        '<b>Conflict:</b> some atheists, such as Richard Dawkins, argue science disproves religious claims.',
        '<b>Compatible:</b> science explains how; religion explains why.',
        'Many scientists are religious, and the Catholic Church accepts the Big Bang and evolution.',
        'Buddhism encourages testing ideas through experience, like the scientific method (the Kalama Sutta).',
        'Many Christians see no conflict: science explains how, religion explains why (e.g. Catholic acceptance of the Big Bang, first proposed by a Catholic priest, Georges Lemaître).',
        'Some Christians (creationists) take Genesis literally and reject the Big Bang and evolution.',
        'Buddhism generally sees no conflict, emphasising cause and effect and impermanence; the Buddha discouraged speculation about the universe’s origin.',
      ],
      more: [
        ['Exam-style question', [
          '‘Science has replaced religion.’ Evaluate this statement. [12 marks]',
          '✓ For: science explains things once seen as acts of God; evidence-based; Dawkins argues religion is unnecessary',
          '✓ Against: science answers how, religion why; many scientists are religious; Lemaître was a priest; Buddhism welcomes testing ideas (Kalama Sutta)',
          '✓ Conclusion weighs, e.g. science has replaced some literal readings but not religion’s answers about meaning and purpose',
        ]],
        ['Common mistakes', [
          'Only arguing one side.',
        ]],
      ],
      g9: 'The “how and why” distinction is useful but can be challenged: some argue science can also speak to meaning and purpose.',
    },
    'Stewardship, dominion and awe': {
      s: 'Religious beliefs about the value of the world and human responsibility for it.',
      p: [
        '<b>Dominion:</b> humans have authority over creation (Genesis 1:28), which some read as permission to use it.',
        '<b>Stewardship:</b> humans are caretakers answerable to God (Genesis 2:15).',
        '“The earth is the LORD’s” (Psalm 24:1): it belongs to God, not to us.',
        '<b>Awe and wonder:</b> nature’s beauty inspires reverence for its creator.',
        '<b>Buddhism:</b> dependent arising means harming nature harms ourselves; compassion extends to all beings.',
        'Dominion: God gave humans authority over the Earth (Genesis 1:28). Stewardship: humans must care for it on God’s behalf (Genesis 2:15: “to work it and take care of it”).',
        'Awe and wonder at the natural world can lead people to God.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about the duty of humans to protect the world. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Humans are stewards who look after the world for God (1) and will be accountable to him (1)',
          '✓ Buddhists believe all life is interconnected (1), so harming nature harms ourselves (1)',
          '✓ Source named, e.g. Genesis 2:15 / Psalm 24:1 / Laudato Si’ / the first precept (1)',
          '✓ Source applied, e.g. “The earth is the LORD’s” shows humans do not own the world (1)',
        ]],
        ['Common mistakes', [
          'Confusing dominion (authority) with stewardship (care).',
        ]],
      ],
      figs: [
        ['', 'r-dominion', 'Dominion and stewardship.'],
      ],
      g9: 'Most Christians today read dominion as responsible stewardship, not exploitation; Pope Francis’s <i>Laudato Si’</i> (2015) calls care for creation a moral duty.',
    },
    'Pollution and natural resources': {
      s: 'Humans both use and abuse the environment.',
      p: [
        'Pollution of land, air and water, and climate change.',
        'Fossil fuels are non-renewable, so sustainable development is needed.',
        '<b>Christianity:</b> stewardship requires care; many churches take part in schemes such as Eco Church.',
        '<b>Buddhism:</b> greed, one of the three poisons, drives overconsumption; mindful, simple living reduces harm.',
        'Types of pollution: land (landfill), air (fossil fuels), water (plastics, chemicals).',
        'Christian responses: Pope Francis’s Laudato Si’ (2015) calls for care of “our common home”; organisations such as A Rocha and Christian Aid campaign on climate.',
        'Buddhist responses: simple living, reducing craving, eco-temples.',
      ],
      more: [
        ['Exam-style question', [
          'Give one example of what religious believers might do to help carry out the duty of stewardship. [1 mark]',
          '✓ any one: recycling / reducing energy use / Eco Church / campaigning on climate / avoiding plastic',
          'Explain two different beliefs in contemporary British society about the use of natural resources. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Christians believe resources are gifts to be shared and used responsibly as stewards (1), so they support renewable energy (1)',
          '✓ Buddhists believe greed causes overconsumption (1), so they live simply to reduce harm (1)',
        ]],
        ['Common mistakes', [
          'Not giving a religious reason for an action such as recycling.',
        ]],
      ],
      figs: [
        ['', 'r-environment', 'Religious responses to environmental problems.'],
      ],
      g9: 'Link the environment to justice: pollution and climate change hit the poorest hardest, so caring for creation is also caring for your neighbour.',
    },
    'Animal rights: experimentation and food': {
      s: 'Religious views on using animals for experiments and food.',
      p: [
        '<b>Christianity:</b> because of dominion, many accept animal testing for medicine if it reduces human suffering and animals are treated humanely; most Christians eat meat.',
        '“A righteous man regardeth the life of his beast” (Proverbs 12:10).',
        '<b>Buddhism:</b> the first precept means avoiding harm to all living beings; many Buddhists are vegetarian; animal testing is generally opposed because it causes suffering.',
        'Some Christians are vegetarian as an act of stewardship.',
        'Christianity: animals are part of God’s creation; humans may use them but must not cause unnecessary suffering; views on vegetarianism vary.',
        'Buddhism: the first precept leads many Buddhists to be vegetarian; Mahayana monks especially; experimentation is usually opposed if it harms animals.',
        'Arguments for animal experiments: medical progress (vaccines), regulated by law; against: suffering, alternatives exist.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about animal experimentation. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Many Christians accept it for medical research (1), because human life is more valuable, but animals must not suffer unnecessarily (1)',
          '✓ Buddhists generally oppose it (1) because it causes suffering to sentient beings and breaks the first precept (1)',
          '✓ Source named, e.g. Genesis 1:28 / Proverbs 12:10 / the first precept (1)',
          '✓ Source applied, e.g. “a righteous man regardeth the life of his beast” shows animals must be treated kindly (1)',
        ]],
        ['Common mistakes', [
          'Saying all Buddhists are vegetarian.',
        ]],
      ],
      figs: [
        ['', 'r-animals', 'Religious views on animals.'],
      ],
      g9: 'Christians generally place humans above animals, as only humans are made in God’s image; Buddhists see all sentient beings as part of the cycle of rebirth, so the moral gap is smaller.',
    },

    /* ---- Human life ---- */
    'The origins of human life': {
      s: 'Evolution and religious accounts of where humans came from.',
      p: [
        '<b>Evolution:</b> Darwin’s theory of natural selection (1859) explains how humans evolved from earlier species.',
        '<b>Literalist Christians:</b> God created humans directly (Genesis 2), so they reject evolution.',
        '<b>Most Christians:</b> evolution is how God created; humans are unique because they have a soul and are made in God’s image.',
        '<b>Buddhism:</b> no conflict with evolution, as there is no creator God.',
        'Creationist Christians believe God created humans directly (Genesis 2:7); many Christians accept evolution as God’s method.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about the origins of human life. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Creationist Christians believe God made humans directly (1), forming Adam from dust (Genesis 2:7) (1)',
          '✓ Most Christians and Buddhists accept evolution (1); Christians see it as God’s method, while Buddhists see no conflict as there is no creator (1)',
        ]],
        ['Common mistakes', [
          'Forgetting why humans are special for Christians: they are made in God’s image.',
        ]],
      ],
      figs: [
        ['', 'r-origins', 'Scientific and religious views of origins.'],
      ],
      g9: 'For most Christians “made in God’s image” is what makes humans distinctive, whatever the biological process, so evolution and faith need not conflict.',
    },
    'Sanctity and quality of life': {
      s: 'Two key principles for issues of life and death.',
      p: [
        '<b>Sanctity of life:</b> life is sacred and God-given, so only God should take it.',
        '“Before I formed thee in the belly I knew thee” (Jeremiah 1:5).',
        '<b>Quality of life:</b> how good a life is, including health, happiness and dignity.',
        '<b>Buddhism:</b> human life is precious, as a rare chance to reach enlightenment; but compassion for suffering also matters.',
        'Sanctity of life: life is holy and God-given, so only God should take it (“Do not murder”, Exodus 20:13; “Your body is a temple of the Holy Spirit”, 1 Corinthians 6:19).',
        'Quality of life: how good or fulfilling a life is; some argue that a very poor quality of life can justify abortion or euthanasia.',
      ],
      more: [
        ['Exam-style question', [
          'Give one meaning of the sanctity of life. [1 mark]',
          '✓ life is holy / life is sacred / life is God-given',
          'Explain two religious beliefs about the sanctity of life. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Life is a gift from God, so only God may take it (1), which is why many oppose abortion and euthanasia (1)',
          '✓ Buddhists value human life as a rare chance to reach enlightenment (1), so ending life deliberately is unskilful (1)',
          '✓ Source named, e.g. Jeremiah 1:5 / Exodus 20:13 / 1 Corinthians 6:19 / the first precept (1)',
          '✓ Source applied, e.g. “Before I formed thee in the belly I knew thee” shows life is known by God before birth (1)',
        ]],
        ['Common mistakes', [
          'Confusing sanctity of life (life is sacred) with quality of life (how good a life is).',
        ]],
      ],
      figs: [
        ['', 'r-sanctity', 'Sanctity of life and quality of life.'],
      ],
      g9: 'Many debates turn on which principle comes first. Strong answers show believers weighing both rather than choosing one absolutely.',
    },
    'Abortion': {
      s: 'Abortion is the deliberate ending of a pregnancy. In Great Britain it is legal up to 24 weeks with two doctors’ agreement, and later in some circumstances.',
      p: [
        '<b>Catholic Church:</b> life begins at conception, so abortion is always wrong.',
        '<b>Church of England:</b> strongly opposes abortion in general but accepts it in some cases, such as serious risk to the mother.',
        '<b>Buddhism:</b> abortion breaks the first precept, as rebirth is thought to happen at conception; but intention and compassion matter, and some Buddhists accept it in difficult cases.',
        '<b>Non-religious:</b> many support a woman’s right to choose.',
        'Since April 2026 a woman in England and Wales can no longer be prosecuted for ending her own pregnancy, but the Abortion Act rules (24 weeks, two doctors) still apply to everyone else.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “Abortion is never right.”',
          '<b>For:</b> sanctity of life — life is God-given from conception (Jeremiah 1:5; Psalm 139:13); “You shall not murder” (Exodus 20:13); the first Buddhist precept; the foetus cannot speak for itself.',
          '<b>Against:</b> quality of life for mother and child; the mother’s right to choose; compassion in cases of rape or serious risk to the mother’s life; the Church of England accepts abortion in some cases; for Buddhists, intention and compassion matter.',
          '<b>Conclusion idea:</b> “never” is a strong word — many religious people who oppose abortion in general still accept it where the mother’s life is at risk, so an absolute rule is hard to defend.',
        ]],
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about abortion. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ The Catholic Church teaches abortion is always wrong (1) because life begins at conception and is sacred (1)',
          '✓ The Church of England accepts it in some cases, e.g. risk to the mother’s life (1), out of compassion and as the lesser of two evils (1)',
          '✓ Many Buddhists see it as breaking the first precept (1), though intention and compassion are considered (1)',
        ]],
        ['Common mistakes', [
          'Getting the law wrong: abortion is legal up to 24 weeks with two doctors’ agreement, and later in some situations.',
        ]],
      ],
      figs: [
        ['', 'r-abortion', 'Views on abortion.'],
      ],
      g9: 'Weigh the sanctity of life against quality of life and the right to choose. Many Japanese Buddhists who have had abortions hold a <i>mizuko kuyo</i> ceremony to honour the lost child, showing compassion rather than condemnation.',
    },
    'Euthanasia': {
      s: 'Euthanasia means ending someone’s life painlessly to relieve suffering. It is illegal in the UK.',
      p: [
        'Types: voluntary (at the person’s request), non-voluntary (when they cannot ask), active (doing something to end life) and passive (withdrawing treatment).',
        '<b>Christianity:</b> most churches oppose it because of the sanctity of life (Exodus 20:13); hospice care is encouraged instead.',
        'Some liberal Christians support voluntary euthanasia out of compassion.',
        '<b>Buddhism:</b> generally opposed, as it involves intentional killing and may come from aversion; some accept passive euthanasia out of compassion.',
        '<b>Non-religious:</b> many support a right to die with dignity, as allowed in Switzerland and some US states.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “Euthanasia should be legal in the UK.”',
          '<b>For:</b> compassion (the Good Samaritan, “love your neighbour”); autonomy and dignity; it ends suffering; legal in some countries with safeguards.',
          '<b>Against:</b> sanctity of life (Job 1:21: “the Lord gave, and the Lord has taken away”); vulnerable people might feel pressured; palliative and hospice care can relieve suffering; Buddhists see intentional killing as breaking the first precept and creating negative kamma.',
          '<b>Conclusion idea:</b> weigh compassion against the risk to the vulnerable — the strength of safeguards is the key issue.',
        ]],
        ['Exam-style question', [
          '‘Euthanasia should be legal in the UK.’ Evaluate this statement. [12 marks]',
          '✓ For: compassion and love of neighbour; autonomy and dignity; quality of life; legal with safeguards in other countries; some liberal Christians support it',
          '✓ Against: sanctity of life (Exodus 20:13); “the LORD gave, and the LORD hath taken away” (Job 1:21); vulnerable people may feel pressured; hospice care; Buddhists: intentional killing breaks the first precept',
          '✓ Conclusion weighs compassion against risk to the vulnerable, e.g. whether safeguards can ever be strong enough',
        ]],
        ['Common mistakes', [
          'Mixing up the types: active means doing something to end life; passive means withdrawing treatment.',
        ]],
      ],
      figs: [
        ['', 'r-euthanasia', 'Types of euthanasia and the law.'],
      ],
      g9: 'Show it is a live debate: in 2025 MPs voted for a bill to allow assisted dying for terminally ill adults in England and Wales, but it ran out of time in the House of Lords in April 2026. Religious leaders spoke on both sides.',
    },
    'Death and the afterlife': {
      s: 'Beliefs about what happens after death shape how people live.',
      p: [
        '<b>Christianity:</b> resurrection, judgement, heaven and hell; this life is preparation for eternity.',
        '<b>Buddhism:</b> rebirth according to kamma until enlightenment ends the cycle.',
        '<b>Non-religious:</b> many believe death is the end; some point to near-death experiences, while others explain them scientifically.',
        'Christian beliefs: resurrection, judgement, heaven and hell; Jesus’ resurrection gives hope.',
        'Non-religious views: death is the end; meaning comes from this life. Arguments for an afterlife include near-death experiences and religious teaching; against include lack of scientific evidence.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which belief in life after death affects how people value human life. [4 marks]',
          '✓ Christians see life as preparation for judgement (1), so they try to live morally (1)',
          '✓ Buddhists see a human life as a rare chance to reach enlightenment in the cycle of rebirth (1), so they use it wisely (1)',
          '✓ Humanists believe this is the only life (1), so it must be lived fully (1)',
        ]],
        ['Common mistakes', [
          'Describing beliefs about the afterlife without linking them to the value of human life.',
        ]],
      ],
      figs: [
        ['', 'r-afterlife-views', 'Beliefs about death and their impact.'],
      ],
      g9: 'Explain the impact: belief in an afterlife can motivate moral living and bring comfort, while humanists argue that having only one life makes it more precious.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'Sources of authority for Religion and life.',
      p: [
        'Christian: Genesis 1:28, Genesis 2:15, Psalm 24:1, Jeremiah 1:5, Exodus 20:13, 1 Corinthians 6:19, Proverbs 12:10, <i>Laudato Si’</i>.',
        'Buddhist: the first precept, dependent arising, the Poisoned Arrow, the Kalama Sutta.',
        'Genesis 1–2; Psalm 139:13 (“you knit me together in my mother’s womb”); Exodus 20:13; Laudato Si’; the first precept; the Dhammapada.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about abortion. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Two beliefs explained, e.g. life is sacred from conception; compassion may allow abortion when the mother’s life is at risk (2 + 2)',
          '✓ Source named, e.g. Jeremiah 1:5 / Psalm 139:13 / the first precept (1)',
          '✓ Source applied to the belief (1)',
        ]],
        ['Common mistakes', [
          'Using Exodus 20:13 without explaining why many Christians apply it to the unborn.',
        ]],
      ],
      g9: 'The first precept is the most versatile Buddhist source in this theme: it applies to animals, abortion and euthanasia.',
    },
  });

  /* ============ Paper 2, Theme D: Religion, peace and conflict ============ */
  add('thD', {

    /* ---- Religion, violence and terrorism ---- */
    'Peace, justice, forgiveness and reconciliation': {
      s: 'Four key concepts for this theme.',
      p: [
        '<b>Peace:</b> the absence of conflict, and harmony between people.',
        '<b>Justice:</b> fairness and upholding what is right.',
        '<b>Forgiveness:</b> letting go of anger towards someone who has caused harm.',
        '<b>Reconciliation:</b> restoring a relationship after conflict.',
        '<b>Christianity:</b> Jesus is called the “Prince of Peace”; “Blessed are the peacemakers” (Matthew 5:9).',
        '<b>Buddhism:</b> peace begins in the mind; hatred is ended only by love (Dhammapada 5).',
        'Peace: absence of conflict and presence of harmony. Justice: fairness, often a condition for peace. Forgiveness: letting go of resentment. Reconciliation: restoring relationships.',
        '“Blessed are the peacemakers” (Matthew 5:9); “Forgive… seventy-seven times” (Matthew 18:22).',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following is the restoring of a relationship after conflict? A Justice B Reconciliation C Retaliation D Pacifism [1 mark]',
          '✓ B Reconciliation',
          'Explain two religious beliefs about forgiveness. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Christians should forgive without limit (1), as God forgives them (1)',
          '✓ Buddhists see forgiveness as freeing the mind from hatred (1), which otherwise causes suffering to the person holding it (1)',
          '✓ Source named, e.g. Matthew 18:22 / the Lord’s Prayer / Dhammapada 5 (1)',
          '✓ Source applied, e.g. “seventy times seven” shows forgiveness should have no limit (1)',
        ]],
        ['Common mistakes', [
          'Saying forgiveness means there should be no justice: many believe both are needed.',
        ]],
      ],
      figs: [
        ['', 'r-thD-terms', 'Key terms for Theme D.'],
      ],
      g9: 'Many argue there can be no lasting peace without justice, so both Christians and Buddhists see tackling injustice as part of making peace.',
    },
    'Violence and violent protest': {
      s: 'Violence is using force to harm; protest is publicly expressing disagreement.',
      p: [
        'Peaceful protest is legal in the UK; violent protest is not.',
        '<b>Christianity:</b> most Christians support peaceful protest, as Martin Luther King Jr. did, and reject violence; some point to Jesus overturning tables in the Temple to justify direct action.',
        '<b>Buddhism:</b> violence breaks the first precept and comes from hatred; peaceful protest is acceptable, as in the monk-led marches in Myanmar in 2007.',
        'The right to protest peacefully is protected in the UK; violent protest is illegal.',
        'Christians: most oppose violence (Martin Luther King followed non-violence); some argue violence may be justified against extreme injustice (Dietrich Bonhoeffer joined a plot against Hitler).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about violent protest. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Most Christians oppose it and support peaceful protest (1), following Jesus’s teaching to love enemies, as Martin Luther King did (1)',
          '✓ Buddhists reject violence because it breaks the first precept (1) and comes from hatred, creating bad kamma (1)',
          '✓ A few Christians argue force can be justified against extreme injustice (1), e.g. Bonhoeffer joining the plot against Hitler (1)',
        ]],
        ['Common mistakes', [
          'Forgetting that peaceful protest is legal and supported by most religious people.',
        ]],
      ],
      g9: 'Martin Luther King Jr. is a powerful example: his non-violence came directly from Jesus’s teaching to love your enemies.',
    },
    'Terrorism': {
      s: 'Terrorism is the use of violence and fear, usually against civilians, to achieve political aims.',
      p: [
        'Christians and Buddhists condemn terrorism because it kills innocent people.',
        'Some terrorists claim religious justification, which most believers reject as a distortion of their faith.',
        '<b>Christianity:</b> “Thou shalt not kill”; love your neighbour.',
        '<b>Buddhism:</b> violence creates more violence and bad kamma.',
        'All major religions condemn terrorism as murder of innocents; terrorists may misuse religious texts.',
      ],
      more: [
        ['Exam-style question', [
          '‘Religious people should never use violence.’ Evaluate this statement. [12 marks]',
          '✓ For: “Thou shalt not kill”; “love your enemies” (Matthew 5:44); first precept; violence breeds violence (Dhammapada 5); terrorism kills innocents',
          '✓ Against: just war allows force as a last resort; self-defence; Bonhoeffer; Jesus overturned tables in the Temple',
          '✓ Conclusion weighs, e.g. violence against innocents is always wrong, but limited force to protect others may be justified',
        ]],
        ['Common mistakes', [
          'Saying terrorism is caused by religion in general: almost all believers condemn it.',
        ]],
      ],
      g9: 'Separate the actions of extremists from the teachings of a religion: religious leaders routinely condemn terrorism carried out in their faith’s name.',
    },

    /* ---- Reasons for war ---- */
    'Greed, self-defence and retaliation': {
      s: 'Three common reasons for war.',
      p: [
        '<b>Greed:</b> to gain land, resources or power. Condemned by Christians (“the love of money is the root of all evil”, 1 Timothy 6:10) and by Buddhists, as greed is one of the three poisons.',
        '<b>Self-defence:</b> defending a nation or its allies; many Christians accept this as just.',
        '<b>Retaliation:</b> revenge for an attack. Jesus taught to turn the other cheek (Matthew 5:39); Buddhism teaches hatred is never ended by hatred.',
        'Greed: wars over land, oil or power. Self-defence: protecting a country from attack (generally accepted). Retaliation: revenge for an attack.',
        'Jesus taught “turn the other cheek” (Matthew 5:39) rather than retaliate; Christians may accept defence in a just war.',
        'Buddhism: greed is one of the Three Poisons; retaliation continues the cycle of hatred.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different religious beliefs about retaliation. [4 marks]',
          '✓ Jesus taught not to retaliate but to turn the other cheek (1), so many Christians reject revenge (1)',
          '✓ Buddhists teach that hatred is never ended by hatred (1), so retaliation only continues the cycle of suffering (1)',
        ]],
        ['Common mistakes', [
          'Treating self-defence and retaliation as the same: self-defence protects; retaliation takes revenge.',
        ]],
      ],
      figs: [
        ['', 'r-war-reasons', 'Reasons for war and religious responses.'],
      ],
      g9: 'Self-defence divides believers most: just war supporters accept it, while pacifists argue that violence only continues the cycle.',
    },
    'Nuclear war and weapons of mass destruction': {
      s: 'Weapons of mass destruction (nuclear, chemical and biological) can kill huge numbers indiscriminately.',
      p: [
        'The atomic bombs dropped on Hiroshima and Nagasaki in 1945 killed well over 100,000 people.',
        'Most Christians oppose using nuclear weapons because they cannot meet the just war conditions of proportionality and protecting civilians.',
        'Some Christians support nuclear deterrence as a way to prevent war.',
        '<b>Buddhism:</b> WMDs cause massive suffering and break the first precept.',
        'WMD (nuclear, chemical, biological) kill indiscriminately and cause long-term harm (Hiroshima and Nagasaki, 1945).',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about weapons of mass destruction. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Most Christians oppose their use (1) because they kill civilians and cannot be proportionate, breaking just war rules (1)',
          '✓ Some accept nuclear deterrence (1), arguing it has prevented a world war since 1945 (1)',
          '✓ Buddhists oppose them (1) because they cause huge suffering and break the first precept (1)',
        ]],
        ['Common mistakes', [
          'Writing only about nuclear weapons: WMDs also include chemical and biological weapons.',
        ]],
      ],
      figs: [
        ['', 'r-wmd', 'Arguments about nuclear weapons.'],
      ],
      g9: 'Deterrence is the key debate: does possessing nuclear weapons keep the peace, or is threatening to use them already morally wrong?',
    },

    /* ---- Religion and belief in conflict ---- */
    'Religion as a cause of war': {
      s: 'Does religion cause war?',
      p: [
        'Some argue religion has caused conflicts, such as the Crusades and, arguably, the Troubles in Northern Ireland.',
        'Others argue most wars are about politics, land and power, with religion used as a label.',
        'Religion has also inspired peacemaking.',
        '<b>Buddhism:</b> a religion of peace, though some Buddhists have been involved in conflicts, for example in Sri Lanka and Myanmar.',
        'Religion can be one factor among many (e.g. Northern Ireland’s Troubles, mainly political and national); some argue religion has caused wars (the Crusades).',
        'Religious believers also work for peace: e.g. the Corrymeela Community, Pax Christi.',
      ],
      more: [
        ['Exam-style question', [
          '‘Religion is the main cause of war.’ Evaluate this statement. [12 marks]',
          '✓ For: the Crusades; religious identity in conflicts such as Northern Ireland; extremists claim religious reasons',
          '✓ Against: most wars are about land, power, resources or politics; religions teach peace (Matthew 5:9; Dhammapada 5); religious peacemakers such as Corrymeela',
          '✓ Conclusion weighs, e.g. religion is more often used as a label than the real cause',
        ]],
        ['Common mistakes', [
          'Giving no examples: 12-mark answers need evidence.',
        ]],
      ],
      g9: 'Argue that religion is more often a marker of identity in conflict than its root cause: in Northern Ireland, for example, the dispute was largely political and national.',
    },
    'Just war theory': {
      s: 'Conditions for deciding when a war is morally justified, developed by Christian thinkers such as Augustine and Aquinas.',
      p: [
        '<b>Just cause:</b> such as self-defence.',
        '<b>Legitimate authority:</b> declared by a proper government.',
        '<b>Right intention:</b> to promote good, not revenge.',
        '<b>Last resort:</b> all peaceful options tried first.',
        '<b>Reasonable chance of success.</b>',
        '<b>Proportionality:</b> the force used is proportionate and civilians are protected.',
        'Developed by St Augustine and Thomas Aquinas. Conditions include: a just cause, declared by a legitimate authority, with the right intention, as a last resort, with a reasonable chance of success, proportionate force, and protection of civilians.',
        'Critics argue modern weapons make the conditions impossible to meet.',
      ],
      more: [
        ['Exam-style question', [
          'Give one condition of a just war. [1 mark]',
          '✓ any one: just cause / legitimate authority / right intention / last resort / reasonable chance of success / proportionality',
          'Explain two religious beliefs about just war. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ War can be justified if it meets strict conditions (1), such as being a last resort with a just cause (1)',
          '✓ Even a just war must protect civilians and be proportionate (1), so nuclear war could never be just (1)',
          '✓ Source named, e.g. Augustine / Aquinas / Ecclesiastes 3:8 (1)',
          '✓ Source applied, e.g. “a time of war, and a time of peace” suggests war is sometimes necessary (1)',
        ]],
        ['Common mistakes', [
          'Writing that a war is just if it meets one or two conditions: it must meet all of them.',
        ]],
      ],
      figs: [
        ['', 'r-just-war', 'The conditions of a just war.'],
      ],
      g9: 'Just war theory accepts war only as a lesser evil. Apply it to a modern example, for instance arguing that nuclear war could never be proportionate, to show evaluation.',
    },
    'Holy war': {
      s: 'A holy war is fought for religious reasons and believed to have God’s approval.',
      p: [
        'The Crusades (1095–1291) are the main Christian example.',
        'Most Christians today reject holy war, believing Jesus taught peace.',
        'Some Old Testament passages describe wars approved by God.',
        '<b>Buddhism:</b> there is no concept of holy war; violence is never a path to enlightenment.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two different religious beliefs about holy war. [4 marks]',
          '✓ In the past some Christians fought holy wars, e.g. the Crusades (1), believing God approved of them (1)',
          '✓ Most Christians and all Buddhists reject holy war today (1), because Jesus taught peace and Buddhism teaches violence never leads to enlightenment (1)',
        ]],
        ['Common mistakes', [
          'Confusing holy war (fought for God) with just war (meeting moral conditions).',
        ]],
      ],
      figs: [
        ['', 'r-war-views', 'Just war, holy war and pacifism compared.'],
      ],
      g9: 'Contrast Old Testament battles with the Sermon on the Mount to show how Christians interpret scripture differently.',
    },
    'Pacifism and peacemaking': {
      s: 'Pacifism is the belief that all violence and war are wrong.',
      p: [
        '<b>Quakers:</b> a pacifist Christian denomination; many were conscientious objectors in the World Wars.',
        'Jesus warned that those who take the sword will die by it (Matthew 26:52) and taught love of enemies.',
        '<b>Buddhism:</b> many Buddhists are pacifists because of the first precept and compassion; the Dalai Lama campaigns non-violently for Tibet.',
        'Peacemaking organisations include Pax Christi and the Buddhist Peace Fellowship.',
        'Pacifism: the belief that all violence is wrong. Quakers are pacifists and work for peace through campaigning and mediation.',
        'Buddhist peacemaking: Thich Nhat Hanh and the Dalai Lama promote non-violence and dialogue.',
        'Peacemaking can be active: mediation, campaigning, reconciliation work.',
      ],
      more: [
        ['Exam-style question', [
          '‘Pacifism is the only right response to war.’ Evaluate this statement. [12 marks]',
          '✓ For: “they that take the sword shall perish with the sword” (Matthew 26:52); love your enemies; the first precept; Quakers; violence causes more suffering',
          '✓ Against: just war allows defence of the innocent; pacifism may let evil win (e.g. Nazi Germany); Ecclesiastes 3:8',
          '✓ Conclusion weighs, e.g. pacifism is a powerful ideal but most Christians accept defence as a last resort',
        ]],
        ['Common mistakes', [
          'Saying pacifists do nothing: many work actively for peace.',
        ]],
      ],
      figs: [
        ['', 'r-war-views', 'Just war, holy war and pacifism compared.'],
      ],
      g9: 'Pacifism is not passivity: many pacifists work actively for peace and justice, which answers the claim that pacifism lets evil win.',
    },
    'Helping victims of war': {
      s: 'Religious organisations help the victims of war.',
      p: [
        'Christian Aid, CAFOD and Tearfund give emergency aid to refugees.',
        'The Good Samaritan teaches helping anyone in need (Luke 10).',
        '<b>Buddhism:</b> karuna motivates help for all who suffer; organisations such as the Tzu Chi Foundation provide disaster and refugee relief.',
        'Organisations: Christian Aid and CAFOD provide emergency aid to refugees; the Red Cross/Red Crescent; Buddhist relief charities such as Tzu Chi.',
        'Teachings: the Good Samaritan; the sheep and the goats; Buddhist compassion (karuna).',
      ],
      more: [
        ['Exam-style question', [
          'Give one way in which religious believers help victims of war. [1 mark]',
          '✓ any one: emergency aid / refugee shelters / donating to Christian Aid or CAFOD / prayer / medical help',
          'Explain two ways in which religious organisations help victims of war. [4 marks]',
          '✓ Emergency aid (1), e.g. Christian Aid provides food, water and shelter for refugees (1)',
          '✓ Long-term help (1), e.g. rebuilding homes, schools and counselling for trauma (1)',
        ]],
        ['Common mistakes', [
          'Naming an organisation with no detail of what it does.',
        ]],
      ],
      figs: [
        ['', 'r-victims', 'Religious help for victims of war.'],
      ],
      g9: 'Helping victims is something pacifists and just war supporters agree on, a useful point for balanced evaluation.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'Sources of authority for Religion, peace and conflict.',
      p: [
        'Christian: Matthew 5:9, 5:39, 5:44 and 26:52, Romans 12:19, Ecclesiastes 3:8, Isaiah 2:4, the Good Samaritan.',
        'Buddhist: Dhammapada 5, 129 and 201, the first precept, the story of Angulimala.',
        'Matthew 5:9, 5:38–44; Romans 12:17–21; Matthew 26:52 (“all who draw the sword will die by the sword”); just war conditions; Dhammapada 5; the first precept.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about pacifism. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Two beliefs explained (2 + 2)',
          '✓ Source named, e.g. Matthew 5:9 / Matthew 26:52 / Dhammapada 5 (1)',
          '✓ Source applied to the belief (1)',
        ]],
        ['Common mistakes', [
          'Using a teaching that supports war to back a pacifist point.',
        ]],
      ],
      g9: 'Pair a Christian teaching that supports war (Ecclesiastes 3:8) with one against it (Matthew 26:52) to show different views within one religion.',
    },
  });

  /* ============ Paper 2, Theme E: Religion, crime and punishment ============ */
  add('thE', {

    /* ---- Crime ---- */
    'Good and evil intentions and actions': {
      s: 'Religions consider both the intention behind an action and its results.',
      p: [
        '<b>Christianity:</b> humans have free will to choose good or evil; original sin makes evil choices possible; God judges intentions as well as actions, as Jesus taught that anger and lust in the heart are sinful.',
        '<b>Buddhism:</b> intention is kamma; unskilful actions arise from greed, hatred and ignorance.',
        'Some argue people are born good; others that they are shaped by their circumstances.',
        'Buddhism: kamma depends on intention (cetana); unskilful actions are rooted in the Three Poisons.',
        '<b>Can it ever be good to cause suffering?</b> Some say yes, if the intention and result are good: surgery, fair punishment, or a just war. Christians note God brings good from suffering (Romans 8:28); Buddhists judge by intention but still see harm as unskilful.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about whether it can ever be good to cause suffering. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Some Christians accept suffering caused for a good purpose (1), e.g. punishment that reforms an offender (1)',
          '✓ Buddhists judge actions by intention (1), but causing suffering is usually unskilful and creates bad kamma (1)',
          '✓ Source named, e.g. Romans 8:28 / Hebrews 12:11 / the first precept / “It is intention that I call kamma” (1)',
          '✓ Source applied to the belief (1)',
        ]],
        ['Common mistakes', [
          'Ignoring intention: both religions say why someone acts matters, not just what they do.',
        ]],
      ],
      g9: 'Ask whether an action with good intentions (stealing to feed your family) is still wrong: both religions give weight to intention but still treat harm as serious.',
    },
    'Reasons for crime': {
      s: 'Why do people commit crimes?',
      p: [
        'Poverty, upbringing, mental illness, addiction, greed, hate and opposition to an unjust law.',
        '<b>Christianity:</b> condemns crime but shows compassion to those driven by poverty or illness; some Christians break unjust laws through civil disobedience, following the apostles’ claim that they must obey God rather than men (Acts 5:29).',
        'Others stress obeying the law, as authorities are given by God (Romans 13:1).',
        '<b>Buddhism:</b> crime arises from the three poisons; addiction breaks the fifth precept; compassion for offenders and tackling causes are important.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “Poverty is the main cause of crime.”',
          '<b>For:</b> poverty can drive theft for survival; Christians and Buddhists support tackling poverty through charity (e.g. the Society of St Vincent de Paul).',
          '<b>Against:</b> many poor people never commit crime; greed, hate, addiction and upbringing also cause crime; Buddhism traces crime to the three poisons, which affect rich and poor alike.',
          '<b>Conclusion idea:</b> poverty is one cause among several; religious responses tackle both the causes and the offender’s intention.',
        ]],
        ['Exam-style question', [
          'Give one example of a religious moral law that some criminals break. [1 mark]',
          '✓ any one: Thou shalt not steal / Thou shalt not kill / the first or second precept',
          'Explain two different beliefs in contemporary British society about people who break the law because of poverty. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Many Christians show compassion and tackle poverty, e.g. through food banks (1), but still say stealing is wrong (1)',
          '✓ Buddhists see crime as rooted in the three poisons (1), so they help offenders and tackle causes rather than condemn (1)',
        ]],
        ['Common mistakes', [
          'Listing reasons without giving religious views about people who commit crimes for those reasons.',
        ]],
      ],
      figs: [
        ['', 'r-crime-reasons', 'Reasons for crime and religious responses.'],
      ],
      g9: 'Believers often separate the crime from the person: “love the sinner, hate the sin”. Show how this leads to support for reform rather than revenge.',
    },
    'Hate crimes, theft and murder': {
      s: 'Three types of crime named in the specification.',
      p: [
        '<b>Hate crimes:</b> crimes motivated by prejudice (race, religion, sexuality, disability); condemned by Christians and Buddhists as contrary to love and compassion.',
        '<b>Theft:</b> breaks “Thou shalt not steal” (Exodus 20:15) and the second precept.',
        '<b>Murder:</b> breaks “Thou shalt not kill” and the first precept; seen as the most serious crime.',
        'Hate crimes target people because of their race, religion, sexuality, disability or gender identity; they carry harsher sentences.',
        'Murder breaks the sanctity of life; all religions condemn it, though views on punishing it differ.',
        'Hate crimes include the racist murder of Anthony Walker in Huyton in 2005, whose mother Gee Walker forgave the killers.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about hate crimes. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Hate crimes are wrong because everyone is made in God’s image (1) and equally valued (1)',
          '✓ Buddhists condemn hatred as one of the three poisons (1), which causes suffering to victim and offender (1)',
          '✓ Source named, e.g. Genesis 1:27 / Galatians 3:28 / Dhammapada 5 (1)',
          '✓ Source applied (1)',
        ]],
        ['Common mistakes', [
          'Defining hate crime vaguely: it is a crime motivated by prejudice against a characteristic such as race or religion.',
        ]],
      ],
      g9: 'Hate crimes are especially serious for believers because they attack the equal dignity of the victim, made in God’s image or possessing Buddha-nature.',
    },

    /* ---- Punishment ---- */
    'The aims of punishment': {
      s: 'Punishment aims to achieve different things.',
      p: [
        '<b>Retribution:</b> making the criminal pay for what they did (“Eye for eye”, Exodus 21:24).',
        '<b>Deterrence:</b> putting others off committing crime.',
        '<b>Reformation:</b> helping the criminal change for the better.',
        'Also protection of society and reparation (making amends).',
        '<b>Christianity:</b> many emphasise reformation, following Jesus’s teaching on forgiveness.',
        '<b>Buddhism:</b> reformation fits best with compassion and the belief that anyone can change, as Angulimala shows.',
        'Retribution: getting back at the criminal (“an eye for an eye”, Exodus 21:24). Deterrence: putting others off crime. Reformation: helping the offender change.',
        'Christians and Buddhists generally emphasise reformation, in line with forgiveness and compassion; some Christians support retribution as justice.',
      ],
      more: [
        ['Exam-style question', [
          'Which one of the following expresses the idea that punishment should put people off committing crime? A Retribution B Reformation C Deterrence D Forgiveness [1 mark]',
          '✓ C Deterrence',
          'Explain two different beliefs in contemporary British society about the aims of punishment. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Some Christians support retribution (1), arguing justice demands proportionate punishment (“eye for eye”) (1)',
          '✓ Many Christians and Buddhists stress reformation (1), as anyone can change, like Angulimala (1)',
        ]],
        ['Common mistakes', [
          'Saying “an eye for an eye” encourages revenge: it was meant to limit punishment to what is fair.',
        ]],
      ],
      figs: [
        ['', 'r-punish-aims', 'The aims of punishment.'],
      ],
      g9: '“An eye for an eye” was originally meant to limit revenge to a proportionate response, not to encourage it, a point many answers miss.',
    },
    'Prison, corporal punishment and community service': {
      s: 'Ways of treating criminals.',
      p: [
        '<b>Prison:</b> protects society; Christians support it but call for humane treatment, following reformers such as Elizabeth Fry and the work of prison chaplains.',
        '<b>Corporal punishment:</b> physical punishment; illegal in UK schools and prisons; most Christians and Buddhists oppose it as it causes harm and does not reform.',
        '<b>Community service:</b> repairs harm and supports reform; widely supported.',
        'Prison: protects society and can reform, but can also be a “school for crime”; Christian prison chaplains and the Prison Fellowship help prisoners.',
        'Community service: lets offenders give back to the community and reform; popular with religious believers.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about corporal punishment. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Most Christians oppose it as it harms and humiliates (1) and does not reform (1)',
          '✓ Buddhists oppose it as breaking the first precept (1) and coming from anger (1)',
          '✓ Source named, e.g. Matthew 7:12 / Dhammapada 129 (1)',
          '✓ Source applied, e.g. “all tremble at the rod” shows we should not cause pain we would not want (1)',
        ]],
        ['Common mistakes', [
          'Saying corporal punishment is used in UK prisons: it is illegal.',
        ]],
      ],
      figs: [
        ['', 'r-treatment', 'Ways of treating offenders.'],
      ],
      g9: 'A few Christians cite “He that spareth his rod hateth his son” (Proverbs 13:24) in support of physical punishment, but most read it as a call to discipline, not violence.',
    },
    'Forgiveness': {
      s: 'Forgiveness is central to both religions.',
      p: [
        '<b>Christianity:</b> Jesus taught to forgive “seventy times seven” (Matthew 18:22) and forgave his executioners; the Lord’s Prayer asks for forgiveness as we forgive others.',
        'Forgiveness does not cancel punishment: justice can still be served.',
        'Example: Gee Walker publicly forgave the killers of her son Anthony in 2005.',
        '<b>Buddhism:</b> holding on to anger causes suffering; forgiveness frees the mind (Dhammapada 5).',
        'Christianity: “Forgive us our sins, as we forgive those who sin against us” (the Lord’s Prayer); forgiveness doesn’t mean no punishment.',
        'Buddhism: forgiveness removes hatred, which harms the person holding it.',
      ],
      more: [
        ['Exam-style question', [
          '‘Some crimes are too terrible to forgive.’ Evaluate this statement. [12 marks]',
          '✓ For: justice for victims; forgiving may seem to excuse the crime; some offenders show no remorse',
          '✓ Against: “seventy times seven” (Matthew 18:22); Jesus forgave his killers; Gee Walker; Buddhism: hatred harms the one who holds it; forgiveness does not cancel punishment',
          '✓ Conclusion weighs, e.g. forgiveness is personal and does not mean no punishment',
        ]],
        ['Common mistakes', [
          'Saying forgiving means the offender should not be punished.',
        ]],
      ],
      g9: 'Forgiveness benefits the forgiver as much as the offender: both religions present it as freedom from hatred, not as weakness.',
    },
    'The death penalty': {
      s: 'Capital punishment is execution for a serious crime. It was abolished for murder in Great Britain in 1965.',
      p: [
        '<b>For:</b> retribution; deterrence; protecting society; “Whoso sheddeth man’s blood, by man shall his blood be shed” (Genesis 9:6).',
        '<b>Against:</b> sanctity of life; the risk of executing the innocent; no chance to reform.',
        '<b>Christianity:</b> the Catholic Church teaches the death penalty is “inadmissible” (2018); Jesus challenged those about to stone a woman, “He that is without sin among you, let him first cast a stone” (John 8:7).',
        '<b>Buddhism:</b> opposed, as it breaks the first precept and removes the chance to change.',
        '<b>Principle of utility:</b> an action is right if it brings the greatest good for the greatest number. Supporters argue executions deter and protect many; opponents argue the risk of killing innocent people outweighs any benefit.',
      ],
      more: [
        ['12-mark angles', [
          '<b>Statement:</b> “The death penalty is a fair punishment for murder.”',
          '<b>For:</b> retribution — “life for life” (Exodus 21:23–24); it removes the risk of reoffending; some argue it deters.',
          '<b>Against:</b> sanctity of life; innocent people have been executed (Timothy Evans, hanged in 1950 and later pardoned); it removes the chance to reform (Ezekiel 33:11); evidence that it deters is weak; Buddhists see it as breaking the first precept.',
          '<b>Conclusion idea:</b> the risk of executing the innocent is irreversible, which is why most Christian denominations and Buddhists oppose it.',
        ]],
        ['Exam-style question', [
          'Explain two different beliefs in contemporary British society about the death penalty. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Some Christians support it (1) as retribution: “by man shall his blood be shed” (Genesis 9:6) (1)',
          '✓ The Catholic Church and Buddhists oppose it (1) because of the sanctity of life and the chance to reform (1)',
        ]],
        ['Common mistakes', [
          'Saying the death penalty was abolished in 1998 for murder: it was 1965; 1998 removed it for all remaining crimes.',
        ]],
      ],
      figs: [
        ['', 'r-death-penalty', 'Arguments about the death penalty.'],
      ],
      g9: 'Show how Christians using the same Bible reach opposite conclusions: Genesis 9:6 supports execution, while John 8:7 and Ezekiel 33:11 support mercy.',
    },

    /* ---- Revision ---- */
    'Key teachings': {
      s: 'Sources of authority for Religion, crime and punishment.',
      p: [
        'Christian: Exodus 21:24, Genesis 9:6, John 8:7, Ezekiel 33:11, Matthew 18:22, Luke 23:34, Romans 13:1, Acts 5:29, Hebrews 13:3.',
        'Buddhist: Dhammapada 1 and 5, the story of Angulimala, intention as kamma.',
        'Exodus 21:23–25; Matthew 5:38–39; Matthew 18:21–22; John 8:7 (“Let any one of you who is without sin be the first to throw a stone”); Romans 13:1–4; the Five Precepts; the Dhammapada.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two religious beliefs about breaking the law in order to get a bad law changed. Refer to sacred writings or another source of religious belief and teaching in your answer. [6 marks]',
          '✓ Some Christians accept peaceful civil disobedience (1), as obeying God comes first, as Martin Luther King did (1)',
          '✓ Others stress obeying the law (1), since authorities are appointed by God (1)',
          '✓ Source named, e.g. Acts 5:29 / Romans 13:1 (1)',
          '✓ Source applied (1)',
        ]],
        ['Common mistakes', [
          'Forgetting that both sides of this debate use the Bible.',
        ]],
      ],
      g9: 'Angulimala is the strongest Buddhist source for reformation and forgiveness: learn it in detail.',
    },
  });

  /* ============ Exam technique (both papers) ============ */
  add('rsx', {

    /* ---- Question types ---- */
    '1-mark questions': {
      s: 'Two 1-mark questions open every five-part question.',
      p: [
        'Write a single word or phrase; do not over-explain.',
        'Learn key terms precisely, such as anicca, atonement and retribution.',
        'Part .1 is multiple choice with four options. Part .2 is a short answer: “Give one…” or “Name one…”, needing a word or short phrase.',
        'If you write more than one answer to a .2 question, only the first is marked.',
      ],
      more: [
        ['Exam-style question', [
          'Give one meaning of anicca. [1 mark]',
          '✓ impermanence / everything changes',
        ]],
        ['Common mistakes', [
          'Writing two answers “to be safe”: only the first one counts.',
        ]],
      ],
      figs: [
        ['', 'r-q-structure', 'The five parts of every question.'],
      ],
      g9: 'These are quick, secure marks: precise definitions are the foundation of a top grade.',
    },
    '4-mark questions': {
      s: 'Two points, each explained: 1 mark for a simple explanation and 2 for a detailed one.',
      p: [
        'No source of authority is needed.',
        '<b>Christianity and Buddhism beliefs:</b> “Explain two ways in which belief in… influences Christians/Buddhists today.” Each point must show influence: what believers do because of the belief.',
        '<b>Practices:</b> “Explain two different ways…” or “Explain two different beliefs…” (from 2026 “different” replaces “contrasting”).',
        '<b>Themes:</b> “Explain two different (or similar) beliefs in contemporary British society about…”; you must refer to the main religious tradition of Great Britain (Christianity) and one or more other religious traditions (Buddhism).',
        'Different views can come from two traditions within Christianity (Catholic and Protestant) as well as from two religions, but a themes answer must still mention another religion.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two ways in which belief in the Trinity influences Christians today. [4 marks]',
          '✓ Two influences, each 1 for a simple explanation, 2 for detail, e.g. Christians pray to the Father, through the Son, in the Spirit (1) as they relate to God in three ways (1)',
        ]],
        ['Common mistakes', [
          'Explaining a belief instead of its influence in a beliefs “influence” question.',
          'Giving two views that are the same in a “different” question.',
        ]],
      ],
      g9: 'Development means explaining why or how, not repeating the point. Use phrases such as “This is because…” or “This means that…”.',
    },
    '6-mark questions': {
      s: '“Explain two religious beliefs about… Refer to sacred writings or another source of religious belief and teaching.”',
      p: [
        'Two developed points.',
        'From 2026 this replaces the old 5-mark question.',
        '<b>Marking:</b> up to 2 marks for each belief (simple = 1, detailed = 2), 1 mark for naming a relevant source, 1 mark for applying it to the question.',
        'One named and applied source earns both source marks; extra sources earn nothing extra, but can strengthen your explanations.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two Christian beliefs about God’s love. Refer to sacred writings or another source of Christian belief and teaching in your answer. [6 marks]',
          '✓ Belief 1 detailed, e.g. God is omnibenevolent; his love is for everyone (2)',
          '✓ Belief 2 detailed, e.g. God showed his love by sending Jesus to die for humanity (2)',
          '✓ Named source: John 3:16 (1)',
          '✓ Applied: it shows God’s love is shown in action through Jesus (1)',
        ]],
        ['Common mistakes', [
          'Quoting a source without saying how it supports your belief: you lose the application mark.',
        ]],
      ],
      figs: [
        ['', 'r-6mark', 'How the 6 marks are earned.'],
      ],
      g9: 'Explain how the source supports the belief rather than just quoting it. An accurate paraphrase with the correct reference is enough.',
    },
    '12-mark questions': {
      s: '“Evaluate this statement”: arguments for and against, with a justified conclusion.',
      p: [
        'Include arguments that support the statement and arguments against it.',
        'Use religious arguments; you can include non-religious ones too.',
        'Evaluate each argument: is it strong or weak, and why?',
        'End with a justified conclusion that answers the statement directly.',
        '<b>SPaG:</b> each Paper 1 section and Paper 2 award up to 3 extra marks for spelling, punctuation, grammar and specialist terms, judged on the 12-mark answers.',
        'An answer with no reference to religion cannot get above Level 2 (6 marks).',
      ],
      more: [
        ['Exam-style question', [
          '‘Christians should not go on pilgrimage.’ Evaluate this statement. [12 marks]',
          '✓ Level 4 (10–12): well-argued; different points of view; logical chains of reasoning reaching a judgement; religion applied to the issue',
          '✓ Arguments for and against with religious reasons, each developed',
          '✓ A justified conclusion',
        ]],
        ['Common mistakes', [
          'Saving all your evaluation for the conclusion.',
          'Writing a list of points without explaining why each one matters.',
        ]],
      ],
      figs: [
        ['', 'r-12mark', 'Planning a 12-mark answer.'],
        ['', 'r-12-levels', 'How 12-mark answers are levelled.'],
      ],
      g9: 'The top level needs evaluation throughout, not just at the end: say why one argument is more convincing than another as you go.',
    },

    /* ---- Doing well ---- */
    'Using sources of authority': {
      s: 'Sources of authority give your points religious weight.',
      p: [
        '<b>Christian:</b> the Bible, the Church, Church leaders such as the Pope, and conscience.',
        '<b>Buddhist:</b> the Buddha’s teaching and example, the Dhammapada, the sutras, the Sangha and respected teachers such as the Dalai Lama.',
        'Paraphrase accurately if you cannot remember the exact wording.',
      ],
      more: [
        ['Exam-style question', [
          'Name one source of authority for Buddhists. [1 mark]',
          '✓ any one: the Buddha / the Dhammapada / the Pali Canon / the sutras / the Sangha / the Dalai Lama',
        ]],
        ['Common mistakes', [
          'Using only the Bible for Buddhist questions.',
        ]],
      ],
      figs: [
        ['', 'r-sources', 'Sources of authority.'],
      ],
      g9: 'Show awareness that sources are interpreted differently: this strengthens 12-mark evaluation.',
    },
    'Using Buddhist views in themes': {
      s: 'In Paper 2 you can use Buddhism as well as Christianity.',
      p: [
        'Questions asking for “religious beliefs” accept views from any religion.',
        'Christianity and Buddhism together give you natural “different views”.',
        'Versatile Buddhist ideas: the precepts, kamma, karuna, metta, dependent arising and the Middle Way.',
      ],
      more: [
        ['Exam-style question', [
          'Explain two similar beliefs in contemporary British society about forgiveness. In your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions. [4 marks]',
          '✓ Christians believe forgiveness is essential (1), as Jesus taught to forgive “seventy times seven” (1)',
          '✓ Buddhists also value forgiveness (1), as letting go of hatred ends suffering (Dhammapada 5) (1)',
        ]],
        ['Common mistakes', [
          'Forgetting that “similar” questions need two views that agree.',
        ]],
      ],
      g9: 'Buddhist ethics focus on intention and consequences rather than divine commands, a powerful contrast for 4-mark and 12-mark answers.',
    },
    'Timing': {
      s: 'Paper 1 and Paper 2 are each 1 hour 45 minutes.',
      p: [
        'About 25 minutes per five-part question on both papers.',
        'Spend roughly 12 to 15 minutes on each 12-mark answer.',
        'Never leave a 12-marker blank: together they are worth half the marks.',
      ],
      more: [
        ['Exam-style question', [
          'How long should you spend on each five-part question? [1 mark]',
          '✓ about 25 minutes (four questions in 1 hour 45 minutes)',
        ]],
        ['Common mistakes', [
          'Spending too long on 4- and 6-mark answers and running out of time for the 12-marker.',
        ]],
      ],
      g9: 'Spend a minute planning each 12-marker: decide your conclusion first so your arguments build towards it.',
    },
  });
})();
