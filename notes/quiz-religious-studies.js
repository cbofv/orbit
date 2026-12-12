/* Orbit: hand-written flashcards for Religious Studies (AQA 8062).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('cbel', {
    'Omnipotence': [
      ['What does omnipotent mean?', 'All-powerful', 'All-loving', 'All-knowing', 'Present everywhere', 'Omnibenevolent is all-loving.'],
      ['What does creation “ex nihilo” mean?', 'Creation out of nothing', 'Creation over six days', 'Creation by the Word', 'Creation through evolution', 'Shows limitless power.'],
      ['Which teaching supports God’s omnipotence?', '“With God all things are possible” (Matthew 19:26)', '“God is love” (1 John 4:8)', '“Let justice roll on like a river” (Amos 5:24)', '“For all have sinned” (Romans 3:23)', 'Jesus’s words.'],
      ['Which is an example of God’s power in the Bible?', 'The parting of the Red Sea', 'The parable of the Good Samaritan', 'The Lord’s Prayer', 'The Sermon on the Mount', 'Also creation, plagues.'],
      ['Why might God limit his own power?', 'To give humans free will', 'Because he is not all-powerful', 'Because evil is stronger', 'To punish humanity', 'A response to evil.'],
      ['What is monotheism?', 'Belief in one God', 'Belief in three gods', 'Belief in no God', 'Belief in many gods', '“The Lord our God is one Lord.”']
    ],
    'Love and justice': [
      ['Which teaching says God is love?', '1 John 4:8', 'Genesis 1:1', 'Amos 5:24', 'Romans 6:23', '“God is love.”'],
      ['How is God’s love shown above all, according to John 3:16?', 'Sending his Son, Jesus', 'Creating the world', 'Giving the Ten Commandments', 'Parting the Red Sea', '“God so loved the world…”'],
      ['What does it mean that God is just?', 'He is fair and judges righteously', 'He forgives everyone without judgement', 'He punishes everyone equally', 'He does not judge people', 'Justice.'],
      ['Which parable shows God judging people on how they treat others?', 'The sheep and the goats', 'The prodigal son', 'The sower', 'The lost sheep', 'Matthew 25.'],
      ['How do love and justice fit together?', 'God judges but also forgives', 'God only judges', 'God only forgives', 'They contradict each other', 'Both.']
    ],
    'The problem of evil and suffering': [
      ['What is moral evil?', 'Evil caused by humans, such as war', 'Suffering caused by nature', 'Evil caused by the devil only', 'Suffering in the afterlife', 'Natural evil is nature.'],
      ['What is natural evil?', 'Suffering caused by nature, such as earthquakes', 'Evil caused by humans', 'Evil in the Garden of Eden', 'Sin passed from Adam', 'E.g. disease.'],
      ['What is the inconsistent triad?', 'An all-powerful, all-loving God and evil seem not to fit', 'Three proofs that God created the universe', 'The three persons of the Trinity together', 'Three stages of the Christian life of faith', 'Philosophical problem.'],
      ['What is the free will response to evil?', 'God gave humans freedom, which makes moral evil possible', 'Evil does not really exist', 'God causes evil to punish people', 'Suffering is always deserved', 'Choice.'],
      ['What is the soul-making response?', 'Suffering helps people develop virtues', 'Evil came from Adam and Eve', 'Humans can’t understand God', 'Evil is an illusion', 'Courage, compassion.'],
      ['Which book of the Bible shows suffering as a mystery?', 'Job', 'Genesis', 'Amos', 'Acts', 'Job trusts God.']
    ],
    'The Trinity': [
      ['What is the Trinity?', 'One God in three persons', 'Three separate gods', 'Three parts of one God', 'God, Jesus and Mary', 'Each fully God.'],
      ['At which event are all three persons present?', 'Jesus’s baptism', 'The crucifixion', 'The Last Supper', 'The ascension', 'Matthew 3:16–17.'],
      ['Which creed formalised the Trinity?', 'The Nicene Creed', 'The Apostles’ Creed', 'The Lord’s Prayer', 'The Ten Commandments', '325 CE.'],
      ['What is the Holy Spirit?', 'God’s presence active in the world', 'An angel sent by God', 'The human soul', 'Jesus before his birth', 'Third person.'],
      ['Which is NOT a correct way to describe the Trinity?', 'Three gods working together', 'One God in three persons', 'Each person is fully God', 'Father, Son and Holy Spirit', 'Monotheism.']
    ],
    'Creation': [
      ['How does Genesis 1:1 begin?', '“In the beginning God created the heaven and the earth”', '“God is love, and whoever lives in love…”', '“The Lord is my shepherd, I shall not want”', '“Let there be light,” and there was light', 'Creation.'],
      ['What does Genesis 1:2 show?', 'The Spirit of God was involved in creation', 'Jesus was born', 'Humans were made in God’s image', 'Adam and Eve sinned', 'Moved over the waters.'],
      ['What does John 1:1–3 show about creation?', 'The Word (Jesus) was present and active', 'God created in six days', 'Humans are made in God’s image', 'The Spirit moved over the waters', 'Son’s role.'],
      ['What does Genesis 1:27 teach about humans?', 'They are made in God’s image', 'They are equal to animals', 'They are sinful by nature', 'They are made from water', 'Special status.']
    ],
    'Resurrection and life after death': [
      ['Why do Christians believe death is not the end?', 'Jesus rose from the dead', 'The soul is reborn in a new body', 'Everyone becomes an angel', 'Science has proved it', '1 Corinthians 15.'],
      ['What does Paul teach about the resurrected body?', 'The dead will be raised with a spiritual body', 'The dead are raised in the same physical body', 'The dead are reincarnated', 'There is no body after death', '1 Corinthians 15.'],
      ['Which teaching promises a place for Jesus’s followers?', '“In my Father’s house are many mansions”', '“God is love”', '“For all have sinned”', '“Let justice roll on like a river”', 'John 14:2.'],
      ['Why is belief in the afterlife important to Christians?', 'Gives hope and comfort in grief', 'It means life on earth doesn’t matter', 'It removes the need for good behaviour', 'It proves God exists', 'Meaning.']
    ],
    'Judgement': [
      ['Who will judge people, according to Christians?', 'Jesus', 'Moses', 'The Pope', 'The angels', 'Second Coming.'],
      ['What is the Parousia?', 'The Second Coming of Jesus', 'The crucifixion', 'The ascension', 'Holy Communion', 'Return to judge.'],
      ['In the sheep and the goats, why are the sheep welcomed?', 'They helped those in need', 'They went to church every week', 'They were baptised as babies', 'They never sinned', 'Matthew 25.'],
      ['Which teaching says salvation is by grace?', '“For it is by grace you have been saved, through faith”', '“With God all things are possible”', '“God is love”', '“In the beginning God created”', 'Ephesians 2:8.'],
      ['When do some believe judgement happens?', 'Immediately after death', 'At birth', 'At baptism', 'At confirmation', 'Others: Last Day.']
    ],
    'Heaven and hell': [
      ['How do many modern Christians see heaven and hell?', 'As states of being rather than places', 'As physical places in the sky and underground', 'As myths with no meaning', 'As the same thing', 'Modern view.'],
      ['What is purgatory?', 'A state of cleansing before heaven', 'Eternal punishment', 'A place for animals', 'The Garden of Eden', 'Catholic belief.'],
      ['What is hell traditionally?', 'Eternal separation from God and punishment', 'A place of rest awaiting resurrection', 'A state of cleansing before heaven', 'A new life on a restored earth', 'Fire.'],
      ['Why do some Christians reject the idea of hell?', 'A loving God would not condemn anyone forever', 'The Bible never mentions judgement', 'Hell is the same as purgatory', 'Only bad people go to heaven', 'Liberal view.']
    ],
    'The incarnation': [
      ['What does incarnation mean?', 'God becoming human in Jesus', 'Jesus rising from the dead', 'Jesus returning to heaven', 'The Holy Spirit coming at Pentecost', '“In flesh”.'],
      ['Which teaching describes the incarnation?', '“The Word was made flesh, and dwelt among us”', '“In the beginning God created”', '“God is love”', '“For all have sinned”', 'John 1:14.'],
      ['How was Jesus conceived, according to Christians?', 'By the Holy Spirit, born of the Virgin Mary', 'Naturally, to Mary and Joseph', 'By angels in heaven', 'Through reincarnation', 'Luke 1:35.'],
      ['What is the belief about Jesus’s nature?', 'Fully God and fully human', 'Only human', 'Only God', 'Half God, half human', 'Both.']
    ],
    'The crucifixion': [
      ['What did Jesus say to forgive his killers?', '“Father, forgive them; for they know not what they do”', '“It is finished”', '“My God, why hast thou forsaken me?”', '“I thirst”', 'Luke 23:34.'],
      ['What were Jesus’s final words in Luke?', '“Father, into thy hands I commend my spirit”', '“Father, forgive them”', '“Go and make disciples”', '“Do this in remembrance of me”', 'Luke 23:46.'],
      ['Under whom was Jesus crucified?', 'Pontius Pilate', 'King Herod', 'Caesar Augustus', 'Caiaphas', 'Roman governor.'],
      ['On which day do Christians remember the crucifixion?', 'Good Friday', 'Easter Sunday', 'Palm Sunday', 'Maundy Thursday', 'Holy Week.'],
      ['Why is the crucifixion important to Christians?', 'Jesus’s death is a sacrifice for human sin', 'It shows Jesus was only human', 'It ended the Roman Empire', 'It began the Church', 'Atonement.']
    ],
    'The resurrection and ascension': [
      ['Who discovered the empty tomb?', 'Women followers of Jesus', 'Peter and John', 'Roman soldiers', 'Pontius Pilate', 'Easter Sunday.'],
      ['How long did Jesus appear before the ascension?', '40 days', '3 days', '7 days', '12 months', 'Acts 1.'],
      ['What is the ascension?', 'Jesus being taken up into heaven', 'Jesus rising from the dead', 'Jesus’s birth', 'The Holy Spirit coming down', 'Acts 1:9–11.'],
      ['What does the resurrection show Christians?', 'Jesus’s divinity and power over death', 'That Jesus was only a prophet', 'That death is final', 'That the Romans were right', 'Life over death.']
    ],
    'Sin and original sin': [
      ['What is original sin?', 'The tendency to do wrong inherited from Adam and Eve', 'The first sin each person commits', 'Breaking the Ten Commandments', 'Sin committed on purpose', 'The Fall.'],
      ['Which teaching says all have sinned?', 'Romans 3:23', 'Genesis 1:1', 'John 3:16', '1 John 4:8', '“Come short of the glory of God.”'],
      ['What do Catholics believe removes original sin?', 'Baptism', 'Confirmation', 'Pilgrimage', 'Fasting in Lent', 'Infant baptism.'],
      ['Where is the Fall described?', 'Genesis 3', 'Exodus 20', 'Matthew 25', 'Acts 1', 'Garden of Eden.']
    ],
    'Salvation: law, grace and Spirit': [
      ['What is salvation by grace?', 'A free gift from God that cannot be earned', 'Earned by obeying all the laws', 'Achieved through pilgrimage', 'Given only to priests', 'Ephesians 2:8.'],
      ['Which teaching says “the gift of God is eternal life”?', 'Romans 6:23', 'Romans 3:23', 'John 14:2', 'Matthew 19:26', 'Wages of sin is death.'],
      ['What role does the Holy Spirit play in salvation?', 'Helps Christians live good lives', 'Judges people at death', 'Writes the law', 'Forgives sins in confession', 'Grows faith.'],
      ['What does the “law” approach to salvation stress?', 'Obeying God’s commandments', 'Faith alone', 'Grace alone', 'Pilgrimage only', 'Ten Commandments.']
    ],
    'Atonement': [
      ['What does atonement mean?', 'Restoring the relationship between God and humans', 'Being forgiven only after confession to a priest', 'Living a sinless life by following the law', 'Rising from the dead on the third day', '“At-one-ment”.'],
      ['Which teaching calls Jesus the “propitiation for our sins”?', '1 John 2:2', 'John 3:16', 'Romans 3:23', 'Genesis 1:27', 'Sacrifice.'],
      ['What is the substitution view of atonement?', 'Jesus took the punishment humans deserved', 'Jesus was an example only', 'Humans pay for their own sins', 'Atonement is not needed', 'In our place.'],
      ['Why is atonement central to Christianity?', 'Without it humans couldn’t be reconciled to God', 'It shows Jesus was a great moral teacher', 'It explains how the universe was created', 'It proves Jesus was born of a virgin', 'Salvation.']
    ],
    'Key teachings': [
      ['Where is this from? “God is love”', '1 John 4:8', 'John 3:16', 'Romans 6:23', 'Genesis 1:1', 'Nature of God.'],
      ['Where is this from? “For all have sinned, and come short of the glory of God”', 'Romans 3:23', 'Romans 6:23', '1 John 2:2', 'Matthew 19:26', 'Sin.'],
      ['Where is this from? “With God all things are possible”', 'Matthew 19:26', 'Matthew 25:40', 'Mark 12:29', 'John 1:14', 'Omnipotence.'],
      ['Where is this from? “The Word was made flesh, and dwelt among us”', 'John 1:14', 'John 1:1', 'Genesis 1:2', 'Luke 1:35', 'Incarnation.'],
      ['Where is this from? “The wages of sin is death”', 'Romans 6:23', 'Romans 3:23', 'Genesis 3:19', '1 John 4:8', 'Salvation.'],
      ['Why do you need a source in 6-mark questions?', 'Marks require a relevant source of authority', 'It replaces explanation', 'It is only needed for 12 marks', 'It must be quoted word for word', 'Reference.']
    ]
  });
  Q('cpra', {
    'Forms of worship': [
      ['What is liturgical worship?', 'A set pattern of prayers and readings', 'Spontaneous worship led by the Spirit', 'Silent worship until someone speaks', 'Private prayer at home', 'Catholic, Anglican.'],
      ['What is non-liturgical worship?', 'No fixed structure, centred on Bible readings and a sermon', 'Set services following a fixed order and texts', 'Private prayer using a rosary at home', 'Silent meditation led by a Buddhist monk', 'E.g. Methodist.'],
      ['What is charismatic worship?', 'Spontaneous, lively worship led by the Holy Spirit', 'A fixed set of prayers', 'Silent meditation', 'Reading only from a prayer book', 'Pentecostal.'],
      ['What is distinctive about Quaker worship?', 'Largely silent until someone is moved to speak', 'Loud music and dancing', 'A set liturgy with incense', 'Led only by a priest', 'Meeting.']
    ],
    'Prayer and the Lord’s Prayer': [
      ['Who taught the Lord’s Prayer?', 'Jesus', 'Paul', 'Moses', 'Peter', 'Matthew 6:9–13.'],
      ['What is supplication?', 'Asking God for something', 'Praising God', 'Saying sorry', 'Saying thank you', 'Types of prayer.'],
      ['What is a strength of set prayers?', 'They give unity and words when people struggle', 'They are always spontaneous', 'They are personal to one person', 'They need no words', 'Shared.'],
      ['What is informal prayer?', 'Spontaneous, personal prayer', 'A written prayer from a book', 'The Lord’s Prayer', 'A prayer said by a priest only', 'Own words.']
    ],
    'The sacraments': [
      ['How many sacraments do Catholics recognise?', 'Seven', 'Two', 'None', 'Twelve', 'Orthodox too.'],
      ['Which two sacraments do most Protestants recognise?', 'Baptism and Holy Communion', 'Confirmation and marriage', 'Baptism and confirmation', 'Marriage and ordination', 'Commanded by Jesus.'],
      ['Which group does not practise sacraments?', 'Quakers', 'Catholics', 'Anglicans', 'Orthodox', 'Also Salvation Army.'],
      ['What is a sacrament?', 'An outward sign of inward grace', 'A type of prayer', 'A Christian festival', 'A pilgrimage site', 'Definition.']
    ],
    'Baptism': [
      ['Who baptised Jesus?', 'John the Baptist', 'Peter the apostle', 'Paul of Tarsus', 'Joseph of Nazareth', 'River Jordan.'],
      ['What is infant baptism?', 'Babies baptised; parents and godparents make promises', 'Adults choosing to be fully immersed', 'Baptism at confirmation', 'Baptism only at death', 'Catholic, Anglican.'],
      ['What is believers’ baptism?', 'Full immersion of someone old enough to choose', 'Baptism of babies', 'Sprinkling with water at birth', 'Baptism by fire', 'Baptist, Pentecostal.'],
      ['Which teaching commands baptism?', 'Matthew 28:19', 'John 3:16', 'Genesis 1:1', 'Luke 23:34', 'In the name of the Trinity.']
    ],
    'Holy Communion': [
      ['What is transubstantiation?', 'Bread and wine become the body and blood of Christ', 'Bread and wine are only symbols', 'Bread and wine are blessed but unchanged', 'Bread and wine are not used', 'Catholic, Orthodox.'],
      ['How do many Protestants see Holy Communion?', 'A memorial with symbolic bread and wine', 'Bread and wine become Christ’s body', 'A sacrament for babies', 'Unnecessary', 'Remembrance.'],
      ['Which event is Holy Communion based on?', 'The Last Supper', 'The Sermon on the Mount', 'The baptism of Jesus', 'The feeding of the 5,000', '“Do this in remembrance of me.”'],
      ['Why is Holy Communion important?', 'Unites Christians and recalls Jesus’s sacrifice', 'It marks a person’s entry into the Church', 'It is the only time Christians pray together', 'It celebrates Jesus’ birth in Bethlehem', 'Strengthens faith.']
    ],
    'Pilgrimage': [
      ['What happened at Lourdes?', 'Bernadette reported visions of Mary in 1858', 'St Columba founded a monastery', 'Jesus was born', 'Jesus was crucified', 'Healing.'],
      ['What is Iona known for?', 'A peaceful island linked to St Columba', 'Visions of Mary seen by a young girl', 'Healing waters at a grotto in France', 'The site where Jesus was crucified', 'Ecumenical community.'],
      ['Why do some pilgrims go to Lourdes?', 'To seek healing', 'To visit the Pope', 'To see where Jesus was born', 'For quiet retreat on an island', 'Healing waters.'],
      ['Why do some Christians question pilgrimage?', 'God can be found anywhere', 'It is forbidden in the Bible', 'Pilgrimage sites are closed', 'Only priests may go', 'Money for poor.']
    ],
    'Christmas': [
      ['What is Advent?', 'Four weeks of preparation before Christmas', 'Forty days before Easter', 'The day Jesus ascended', 'Christmas Day itself', 'Candles and calendars.'],
      ['What do Christmas lights symbolise?', 'Jesus as the light of the world', 'The burning bush', 'The fire of hell', 'The resurrection', 'Light.'],
      ['What does gift-giving at Christmas recall?', 'The wise men’s gifts and God’s gift of Jesus', 'The loaves and fishes Jesus shared out', 'Gifts given at the first Easter Sunday', 'Offerings made by Abraham to God', 'Giving.'],
      ['What concern do some Christians have about Christmas?', 'It has become too commercial', 'It is too short', 'It is not in the Bible at all', 'It is held at Easter', 'Commercialism.']
    ],
    'Easter': [
      ['How long is Lent?', '40 days', '4 weeks', '12 days', '7 days', 'Jesus in the wilderness.'],
      ['What does Maundy Thursday remember?', 'The Last Supper', 'The crucifixion', 'The resurrection', 'Jesus entering Jerusalem', 'Holy Week.'],
      ['What does Palm Sunday remember?', 'Jesus entering Jerusalem', 'The Last Supper', 'The crucifixion', 'The ascension', 'Palms waved.'],
      ['What do eggs symbolise at Easter?', 'New life', 'Suffering', 'The Trinity', 'Baptism', 'Resurrection.'],
      ['What is the Paschal candle?', 'A candle symbolising the risen Christ', 'An Advent candle', 'A candle for the dead', 'A Christmas decoration', 'Easter.']
    ],
    'The Church in the local community': [
      ['What are Street Pastors?', 'Volunteers helping vulnerable people at night', 'Priests who preach on streets', 'Police officers in churches', 'Missionaries abroad', 'Town centres.'],
      ['Which charity network runs many church-based food banks?', 'The Trussell Trust', 'Open Doors', 'CAFOD', 'Corrymeela', 'Food banks.'],
      ['Why do churches help the local community?', 'To show Christian love in action', 'To earn money', 'Because the law requires it', 'To avoid worship', 'Love your neighbour.']
    ],
    'Mission and evangelism': [
      ['What is the Great Commission?', 'Jesus’s command to make disciples of all nations', 'Jesus’ command to love God and neighbour', 'The Ten Commandments given to Moses', 'Paul’s letter to the church in Rome', 'Matthew 28:19–20.'],
      ['What is evangelism?', 'Spreading the Christian message', 'Helping the poor only', 'Going on pilgrimage', 'Celebrating festivals', 'Preaching, courses.'],
      ['What is the Alpha course?', 'A course introducing Christianity', 'A Christian charity for the poor', 'A type of baptism', 'A pilgrimage', 'Relaxed setting.']
    ],
    'Church growth': [
      ['Where is the Church growing fastest?', 'Africa, Asia and South America', 'Western Europe and Scandinavia', 'North America and Australia', 'The UK and Ireland in particular', 'Global South.'],
      ['What are Fresh Expressions?', 'New forms of church in cafés, schools and online', 'Modern hymns written for traditional services', 'Translations of the Bible into modern English', 'Annual festivals held in cathedrals', 'Modern.'],
      ['What has happened to UK church attendance overall?', 'It has declined', 'It has doubled', 'It has stayed the same', 'It has grown fastest in Europe', 'Some churches grow.']
    ],
    'The worldwide Church and reconciliation': [
      ['What is reconciliation?', 'Restoring friendship after conflict', 'Going on pilgrimage', 'Receiving Holy Communion', 'Spreading the gospel', 'Peacemaking.'],
      ['What does the Corrymeela Community do?', 'Brings Catholics and Protestants together in Northern Ireland', 'Runs food banks for families in poverty across the UK', 'Sends missionaries to spread Christianity in Africa', 'Rebuilds churches damaged in the Second World War', 'Reconciliation.'],
      ['Why is Coventry Cathedral linked to reconciliation?', 'Its Community of the Cross of Nails came from WWII bombing', 'It was where peace was signed after the First World War', 'It hosts the national service for Remembrance Sunday', 'It was built by German and British soldiers together', '1940.'],
      ['What does the World Council of Churches promote?', 'Unity between denominations', 'War between churches', 'Only Catholic teachings', 'Closing churches', 'Ecumenism.']
    ],
    'Persecution': [
      ['Which charity supports persecuted Christians?', 'Open Doors', 'CAFOD', 'The Trussell Trust', 'Tearfund', 'World Watch List.'],
      ['Which teaching blesses those who are persecuted?', 'Matthew 5:10', 'John 3:16', 'Genesis 1:1', 'Romans 6:23', 'Beatitudes.'],
      ['How do many Christians view persecution?', 'It can strengthen faith', 'It proves God is absent', 'It is a reason to leave the Church', 'It should be ignored', 'Response.']
    ],
    'Responding to world poverty': [
      ['What is CAFOD?', 'A Catholic charity for emergency aid and development', 'A charity for persecuted Christians', 'A food bank network', 'A reconciliation community', 'Catholic.'],
      ['What does Tearfund do?', 'Works through local churches in poor communities', 'Runs UK food banks', 'Supports persecuted Christians', 'Builds cathedrals', 'Development.'],
      ['Which teaching links faith and action?', '“Faith without works is dead”', '“God is love”', '“In the beginning God created”', '“With God all things are possible”', 'James 2.'],
      ['Which parable is used to support helping the poor?', 'The Good Samaritan', 'The prodigal son', 'The sower', 'The talents', 'Love your neighbour.']
    ],
    'Key teachings': [
      ['Where is this from? “Go ye therefore, and teach all nations, baptizing them”', 'Matthew 28:19', 'Matthew 6:9', 'Luke 22:19', 'John 3:16', 'Great Commission.'],
      ['Which teaching is the Lord’s Prayer?', 'Matthew 6:9–13', 'Matthew 25:31–46', 'Luke 23:34', 'John 14:2', 'Prayer.'],
      ['Which teaching is the parable of the sheep and the goats?', 'Matthew 25:31–46', 'Luke 10:25–37', 'Matthew 6:9–13', 'John 1:1–3', 'Poverty, judgement.'],
      ['Where is this from? “This do in remembrance of me”', 'Luke 22:19', 'Matthew 28:19', 'John 3:16', 'Romans 6:23', 'Holy Communion.']
    ]
  });
  Q('bbel', {
    'The concept of Dhamma': [
      ['What are the Three Refuges (Three Jewels)?', 'The Buddha, the Dhamma and the Sangha', 'Greed, hatred and ignorance', 'Anicca, anatta and dukkha', 'Wisdom, ethics and meditation', 'Taking refuge.'],
      ['What did the Buddha compare his teaching to?', 'A raft for crossing a river', 'A wheel with eight spokes', 'A chariot made of parts', 'A burning house', 'Let go once across.'],
      ['What does the Kalama Sutta teach?', 'Test teachings by experience, not blind acceptance', 'Accept every teaching without question', 'Follow the commands of a god', 'Only monks may study the Dhamma', 'Critical thinking.'],
      ['What is the Dhamma?', 'The Buddha’s teaching about reality and the path', 'A Buddhist temple', 'The community of monks and nuns', 'A type of meditation', 'Second Jewel.']
    ],
    'Dependent arising': [
      ['What does dependent arising teach?', 'Everything arises from causes and conditions', 'Everything has a permanent self', 'A god created everything', 'Nothing has a cause', '“When this exists, that comes to be.”'],
      ['What illustrates dependent arising?', 'The Tibetan Wheel of Life', 'The Dhammachakra', 'A mala', 'A stupa', 'Bhavachakra.'],
      ['What animal represents greed on the Wheel of Life?', 'A cockerel', 'A snake', 'A pig', 'An elephant', 'Centre of the wheel.'],
      ['What animal represents ignorance?', 'A pig', 'A cockerel', 'A snake', 'A deer', 'Three poisons.'],
      ['How does suffering end, according to dependent arising?', 'By breaking the chain, especially ignorance and craving', 'By accepting suffering as the will of a god', 'By earning enough merit to be reborn in heaven', 'By following the commands found in the sutras', 'Twelve links.']
    ],
    'The Three Marks of Existence': [
      ['What is anicca?', 'Impermanence', 'No fixed self', 'Suffering', 'Craving', 'Everything changes.'],
      ['What is anatta?', 'No fixed, unchanging self', 'Impermanence', 'Unsatisfactoriness', 'Enlightenment', 'No soul.'],
      ['What is dukkha?', 'Suffering or unsatisfactoriness', 'Impermanence and constant change', 'The absence of a fixed self', 'The law of cause and effect', 'Never fully satisfying.'],
      ['What does the chariot analogy show?', 'A person is just changing parts, with no fixed self', 'Life is a journey that leads to nibbana', 'The Buddha was born into a royal family', 'Kamma drives each being from life to life', 'King Milinda.']
    ],
    'Birth and early life': [
      ['What did Queen Maya dream before the Buddha’s birth?', 'A white elephant', 'A lotus flower', 'A golden deer', 'A Bodhi tree', 'Sign.'],
      ['What did the sage Asita predict?', 'A great king or a great holy man', 'A great warrior', 'An early death', 'A life of poverty', 'Two paths.'],
      ['Why did King Suddhodana keep Siddhartha in luxury?', 'To shield him from suffering', 'To prepare him to be a monk', 'Because he was ill', 'To punish him', 'Wanted a king.'],
      ['Where was Siddhartha born?', 'Lumbini', 'Bodh Gaya', 'Sarnath', 'Kusinara', 'Nepal.'],
      ['Who was Siddhartha’s wife?', 'Yasodhara', 'Maya', 'Sujata', 'Rahula', 'Son Rahula.']
    ],
    'The Four Sights': [
      ['What were the Four Sights?', 'An old man, a sick man, a corpse and a holy man', 'A king, a beggar, a monk and a child', 'A birth, a wedding, a funeral and a feast', 'A tree, a river, a mountain and a star', 'Suffering and hope.'],
      ['What did the holy man show Siddhartha?', 'A possible path to peace', 'The reality of death', 'The reality of illness', 'The pleasures of life', 'Ascetic.'],
      ['What is the Great Renunciation?', 'Siddhartha leaving the palace to seek an answer to suffering', 'The Buddha’s passing into final nibbana at Kusinara', 'The Buddha preaching his first sermon at Sarnath', 'Siddhartha’s birth in the garden at Lumbini', 'Left family.'],
      ['What did the first three sights show?', 'The reality of suffering', 'The way to enlightenment', 'The joy of life', 'The power of the gods', 'Age, illness, death.']
    ],
    'Asceticism and the Middle Way': [
      ['What is asceticism?', 'Severe self-denial such as extreme fasting', 'A life of luxury', 'Meditation under a tree', 'Teaching others', 'Six years.'],
      ['Who gave Siddhartha rice milk?', 'Sujata', 'Yasodhara', 'Maya', 'Mara', 'Ended fasting.'],
      ['What is the Middle Way?', 'Avoiding both luxury and extreme hardship', 'Living halfway between two cities', 'Meditating for half the day', 'Following the gods', 'Balance.'],
      ['Why did his companions leave him?', 'They were disgusted he gave up fasting', 'He returned to the palace', 'He decided to marry Yasodhara', 'He refused to teach them', 'Thought he’d given up.']
    ],
    'Enlightenment': [
      ['Who tempted Siddhartha before enlightenment?', 'Mara', 'Asita', 'Sujata', 'Ananda', 'Demon of temptation.'],
      ['Where did Siddhartha gain enlightenment?', 'Under the Bodhi tree at Bodh Gaya', 'In the palace at Lumbini', 'In the Deer Park at Sarnath', 'On a mountain in Tibet', 'Meditation.'],
      ['What did he do to witness his right to enlightenment?', 'Touched the earth', 'Raised his hands to the sky', 'Bowed to Mara', 'Lit a candle', 'Earth-touching gesture.'],
      ['Where did the Buddha give his first sermon?', 'The Deer Park at Sarnath', 'Bodh Gaya', 'Lumbini', 'Kapilavastu', 'Wheel of Dhamma.'],
      ['What does the Buddha’s enlightenment show?', 'Enlightenment is possible through human effort', 'Only gods can be enlightened', 'Enlightenment needs prayer', 'Enlightenment is impossible', 'Human example.']
    ],
    'Dukkha': [
      ['What is the suffering of change?', 'Happiness never lasts', 'Physical pain', 'Illness only', 'Death only', 'Good things end.'],
      ['What is ordinary suffering?', 'Physical and mental pain', 'Happiness ending', 'Unsatisfactoriness of existence', 'Craving', 'Pain.'],
      ['Which is the First Noble Truth?', 'Dukkha: there is suffering', 'Samudaya: suffering has a cause', 'Nirodha: suffering can end', 'Magga: the path', 'First.']
    ],
    'Samudaya': [
      ['What does samudaya teach?', 'Craving causes suffering', 'Suffering can end', 'There is suffering', 'The path to end suffering', 'Second Noble Truth.'],
      ['What are the three kinds of craving?', 'Sensual pleasure, existence and non-existence', 'Food, water and shelter', 'Greed, hatred and ignorance', 'Wealth, fame and power', 'Tanha.'],
      ['Which sermon says everything is burning?', 'The Fire Sermon', 'The first sermon', 'The Metta Sutta', 'The Kalama Sutta', 'Greed, hatred, delusion.']
    ],
    'Nirodha': [
      ['What does nibbana mean?', '“Blowing out”, as of a flame', '“Being reborn”', '“Heaven”', '“Suffering”', 'Extinction of the poisons.'],
      ['Can nibbana be reached in this life?', 'Yes, as the Buddha did', 'No, only after death', 'Only by gods', 'Only in heaven', 'Parinibbana at death.'],
      ['What is the Third Noble Truth?', 'Suffering can end', 'Craving causes suffering', 'There is suffering', 'The Eightfold Path', 'Nirodha.']
    ],
    'Magga and the Eightfold Path': [
      ['Which part of the Eightfold Path is right speech?', 'Ethics (sila)', 'Wisdom (panna)', 'Meditation (samadhi)', 'Generosity (dana)', 'With action, livelihood.'],
      ['Which belong to wisdom (panna)?', 'Right understanding and right intention', 'Right speech and right action', 'Right effort and right concentration', 'Right livelihood and right mindfulness', 'Wisdom.'],
      ['Which belong to meditation (samadhi)?', 'Right effort, mindfulness and concentration', 'Right speech, action and livelihood', 'Right understanding and intention', 'Right generosity and patience', 'Three.'],
      ['What does “right” mean in the Eightfold Path?', 'Wise or skilful', 'Obeying fixed commandments', 'The opposite of left', 'Approved by a god', 'Not rules.'],
      ['What symbol represents the Eightfold Path?', 'A wheel with eight spokes', 'A lotus flower', 'A white elephant', 'A raft', 'Dhammachakra.']
    ],
    'The Five Aggregates (Skandhas)': [
      ['Which is one of the Five Aggregates?', 'Perception', 'Soul', 'Kamma', 'Nibbana', 'Form, sensation, perception…'],
      ['What are mental formations?', 'Thoughts, intentions and habits', 'The body and senses', 'Pleasant or unpleasant feelings', 'Awareness', 'Fourth aggregate.'],
      ['Why do the aggregates show anatta?', 'They constantly change, so there is no fixed self', 'They show a soul passes from life to life', 'They prove that a creator god exists', 'They explain how kamma is stored up', 'No self.']
    ],
    'Theravada: the arhat': [
      ['What is an arhat?', 'A perfected person who has eliminated the three poisons', 'Someone who delays enlightenment to help others', 'A Buddha of a Pure Land', 'A god in heaven', 'Theravada ideal.'],
      ['Where is Theravada the main tradition?', 'Sri Lanka, Thailand and Myanmar', 'Tibet, China and Japan', 'India and Nepal only', 'Europe and America', 'South-East Asia.'],
      ['Will an arhat be reborn?', 'No', 'Yes, as a god', 'Yes, as a human', 'Only once more', 'Craving extinguished.']
    ],
    'Mahayana: the Bodhisattva and Buddhahood': [
      ['What does a Bodhisattva vow to do?', 'Free all beings from suffering', 'Reach nibbana as fast as possible', 'Become a monk', 'Live in a Pure Land', 'Compassion.'],
      ['Who is the Bodhisattva of compassion?', 'Avalokiteshvara', 'Amitabha', 'Mara', 'Ananda', 'Compassion.'],
      ['What is the ultimate goal in Mahayana?', 'Buddhahood', 'Becoming an arhat', 'Rebirth as a god', 'Wealth in this life', 'Everyone can.'],
      ['Where is Mahayana the main tradition?', 'Tibet, China, Japan and Korea', 'Sri Lanka and Thailand', 'Myanmar and Laos', 'India only', 'East Asia.']
    ],
    'Sunyata and Buddha-nature': [
      ['What is sunyata?', 'Emptiness: nothing has independent existence', 'A heavenly realm created by a Buddha', 'Loving-kindness towards all beings', 'The craving that causes suffering', 'Linked to dependent arising.'],
      ['What is Buddha-nature?', 'All beings have the potential to become enlightened', 'Only monks can become Buddhas', 'The Buddha was a god', 'Nature is sacred', 'Uncover it.'],
      ['How does Buddha-nature affect behaviour?', 'Encourages respect and compassion for all', 'Encourages competition', 'Means effort is unnecessary', 'Means only humans matter', 'All beings.']
    ],
    'Pure Land Buddhism': [
      ['Which Buddha created a Pure Land?', 'Amitabha', 'Avalokiteshvara', 'Siddhartha', 'Maitreya', 'Sukhavati.'],
      ['What is the nembutsu?', 'Chanting Amitabha’s name', 'A type of meditation on breath', 'A Buddhist temple', 'A funeral ritual', 'Japan.'],
      ['How does Pure Land differ from other forms of Buddhism?', 'It relies on Amitabha’s compassion, not only own effort', 'It rejects meditation and the Dhamma', 'It has no Buddhas', 'It is Theravada', 'Faith.']
    ],
    'Key teachings': [
      ['Which teaching contains the Four Noble Truths?', 'The first sermon', 'The Metta Sutta', 'The Kalama Sutta', 'The Fire Sermon', 'Sarnath.'],
      ['Which text says “Hatred is never ended by hatred”?', 'The Dhammapada', 'The Kalama Sutta', 'The Metta Sutta', 'The Fire Sermon', 'Ended by love.'],
      ['Which teaching tells Buddhists to test teachings for themselves?', 'The Kalama Sutta', 'The Dhammapada', 'The Metta Sutta', 'The first sermon', 'Experience.']
    ]
  });
  Q('bpra', {
    'Temples, shrines and monasteries': [
      ['What is a Buddha rupa?', 'A statue of the Buddha', 'A string of prayer beads', 'A sacred chant', 'A painting of a mandala', 'Shrine room.'],
      ['What do stupas contain?', 'Relics', 'Monks’ living quarters', 'Prayer books', 'Food offerings', 'Walked around clockwise.'],
      ['What is the role of the monastic Sangha?', 'Teach and support lay Buddhists', 'Govern the country', 'Collect taxes', 'Run businesses', 'Monks and nuns.'],
      ['Why do many Buddhists have a home shrine?', 'For daily puja', 'To store relics', 'For funerals', 'To house monks', 'Worship.']
    ],
    'Puja, chanting and mantras': [
      ['What do flowers on a shrine symbolise?', 'Impermanence', 'The light of the Dhamma', 'The spread of the teaching', 'Rebirth', 'They wilt.'],
      ['What do candles symbolise?', 'The light of the Dhamma', 'Impermanence', 'Compassion', 'Greed', 'Enlightenment.'],
      ['What is a mantra?', 'A sacred phrase that is repeated', 'A statue of the Buddha', 'A meditation hall', 'A Buddhist festival', '“Om mani padme hum”.'],
      ['How many beads does a mala often have?', '108', '8', '12', '50', 'Counting recitations.'],
      ['What does incense symbolise?', 'The spread of the Dhamma', 'Impermanence', 'Death', 'Greed', 'Fragrance spreads.']
    ],
    'Meditation: samatha, vipassana and zazen': [
      ['What is samatha meditation?', 'Calming meditation focusing on one object', 'Insight meditation observing thoughts', 'Just sitting with no object', 'Picturing a Buddha', 'Concentration.'],
      ['What is vipassana meditation?', 'Insight meditation to see impermanence', 'Calming meditation on the breath', 'Chanting a mantra', 'Walking around a stupa', 'Insight.'],
      ['What is zazen?', '“Just sitting” in Zen Buddhism', 'Visualising a Bodhisattva', 'Counting mala beads', 'Loving-kindness meditation', 'Zen.'],
      ['What is a common samatha practice?', 'Mindfulness of breathing', 'Visualising a thangka', 'Chanting the nembutsu', 'Sky burial', 'Anapanasati.']
    ],
    'Visualisation': [
      ['What do practitioners picture in visualisation?', 'A Buddha or Bodhisattva in detail', 'Their own death', 'A white elephant', 'The Wheel of Life only', 'Thangka.'],
      ['What is the aim of visualisation?', 'To develop the qualities of the figure', 'To see the future', 'To communicate with the dead', 'To earn merit for money', 'Compassion, wisdom.'],
      ['What is a thangka?', 'A painting used for visualisation', 'A prayer bead', 'A Buddhist funeral', 'A temple bell', 'Tibetan.']
    ],
    'Death and mourning rituals': [
      ['What is a Tibetan sky burial?', 'Offering the body to vultures', 'Burying the body on a mountain', 'Cremating the body at sunrise', 'Floating the body down a river', 'Generosity.'],
      ['What happens at most Japanese Buddhist funerals?', 'Cremation, with bones placed in an urn', 'Sky burial on a mountain', 'Burial in a family grave plot', 'The body is placed in a river', 'Bones picked up.'],
      ['What do monks often do at Theravada funerals?', 'Chant and make merit for the dead', 'Feed the body to vultures', 'Refuse to attend', 'Throw a feast', 'Impermanence.']
    ],
    'Wesak and Parinirvana Day': [
      ['What does Wesak celebrate?', 'The Buddha’s birth, enlightenment and death', 'The Buddha’s first sermon at Sarnath', 'The founding of the monastic Sangha', 'The coming of Buddhism to Tibet', 'Theravada.'],
      ['What does Parinirvana Day mark?', 'The Buddha’s death and final passing into nibbana', 'The Buddha’s birth in the garden at Lumbini', 'The Buddha’s enlightenment under the Bodhi tree', 'The Buddha’s first sermon in the Deer Park', 'Mainly Mahayana.'],
      ['When is Wesak celebrated?', 'At the full moon in May', 'In December', 'In March', 'At the new moon in October', 'Lunar calendar.']
    ],
    'Kamma and rebirth': [
      ['What matters most in kamma?', 'Intention', 'The result only', 'Luck', 'Wealth', '“Intention is kamma.”'],
      ['What continues into rebirth?', 'A continuation of energy, not a soul', 'An unchanging, eternal soul', 'Nothing; death is the end', 'The same body, made new again', 'Anatta.'],
      ['How many realms of rebirth are on the Wheel of Life?', 'Six', 'Three', 'Eight', 'Twelve', 'Gods to hell beings.'],
      ['What are skilful actions?', 'Actions that lead to good results', 'Actions done quickly', 'Actions that harm others', 'Actions done without thought', 'Wholesome.']
    ],
    'Compassion (karuna) and loving-kindness (metta)': [
      ['What is karuna?', 'Compassion: wishing others free from suffering', 'Loving-kindness towards all', 'Generosity', 'Patience', 'Sublime state.'],
      ['What is metta?', 'Loving-kindness towards all beings', 'Compassion for the suffering', 'Insight into impermanence', 'Energy', 'Goodwill.'],
      ['In metta meditation, who is goodwill extended to first?', 'Oneself', 'Enemies', 'Strangers', 'All beings at once', 'Then outward.'],
      ['What does the Metta Sutta compare love for all beings to?', 'A mother protecting her only child', 'A raft crossing a river', 'A flame being blown out', 'A wheel turning', 'Boundless love.']
    ],
    'The Five Moral Precepts': [
      ['What is the first precept?', 'Abstain from taking life', 'Abstain from false speech', 'Abstain from intoxicants', 'Abstain from stealing', 'Harmlessness.'],
      ['Which precept covers stealing?', 'Abstain from taking what is not given', 'Abstain from taking life', 'Abstain from false speech', 'Abstain from sexual misconduct', 'Second.'],
      ['Why abstain from intoxicants?', 'They cloud the mind', 'They are expensive', 'They are illegal everywhere', 'They taste bad', 'Fifth precept.'],
      ['Are the precepts commandments?', 'No, they are voluntary training rules', 'Yes, from a god', 'Yes, enforced by monks', 'Only for children', 'Undertaken freely.']
    ],
    'The six perfections (paramitas)': [
      ['Which is one of the six perfections?', 'Patience (kshanti)', 'Craving (tanha)', 'Impermanence (anicca)', 'Suffering (dukkha)', 'Paramitas.'],
      ['What is dana?', 'Generosity', 'Wisdom', 'Energy', 'Patience', 'Often first.'],
      ['Which perfection perfects all the others?', 'Wisdom (prajna)', 'Generosity (dana)', 'Energy (virya)', 'Patience (kshanti)', 'Underpins.'],
      ['Who develops the six perfections?', 'Mahayana Bodhisattvas', 'Theravada arhats only', 'Gods', 'Hungry ghosts', 'Path to Buddhahood.']
    ],
    'Key teachings': [
      ['Which source is the basis of Buddhist ethics?', 'The Five Precepts', 'The Fire Sermon', 'The Wheel of Life', 'The Four Sights', 'Training rules.'],
      ['Which source teaches loving-kindness to all beings?', 'The Metta Sutta', 'The Kalama Sutta', 'The Fire Sermon', 'The first sermon', 'Metta.'],
      ['Complete: “Hatred is never ended by hatred, but by…”', 'love (non-hatred)', 'justice', 'punishment', 'forgetting', 'Dhammapada.']
    ]
  });
  Q('thA', {
    'Human sexuality': [
      ['What is the traditional Christian view of sex?', 'It belongs only within marriage between a man and a woman', 'It is acceptable in any loving relationship', 'It is sinful even within marriage', 'It is a private matter the Church ignores', 'Genesis 2:24.'],
      ['Why do liberal Christians accept same-sex relationships?', 'God loves everyone and values loving, faithful relationships', 'The Bible commands same-sex marriage', 'Sex has no moral importance', 'Marriage is not a Christian idea', 'Love is key.'],
      ['Which precept guides Buddhist views on sexuality?', 'The third precept against sexual misconduct', 'The first precept against harming life', 'The fifth precept against intoxicants', 'The second precept against stealing', 'Harm and intention.'],
      ['What do most non-religious people in the UK think about sexuality?', 'Everyone should have equal rights whatever their sexuality', 'Only heterosexual relationships are acceptable', 'Sexuality should be kept secret', 'The state should decide', 'Equality Act.']
    ],
    'Sex before and outside marriage': [
      ['Which commandment does adultery break?', '“You shall not commit adultery”', '“You shall not steal”', '“Honour your father and mother”', '“You shall not kill”', 'Exodus 20:14.'],
      ['Which teaching says “Flee from sexual immorality”?', '1 Corinthians 6:18', 'Genesis 1:28', 'Mark 10:9', 'Galatians 3:28', 'Paul.'],
      ['How do Buddhists judge sex before marriage?', 'By intention and whether it causes harm', 'By whether a monk approved it', 'It is always forbidden', 'It is always acceptable', 'Third precept.'],
      ['What is a common argument against sex before marriage?', 'Sex should express lifelong commitment', 'Sex is unnatural', 'Sex is illegal before 21', 'Marriage is outdated', 'Commitment.']
    ],
    'Contraception and family planning': [
      ['Why does the Catholic Church oppose artificial contraception?', 'Sex must be open to new life', 'It is too expensive', 'It is illegal in the UK', 'The Bible names the pill', 'Natural family planning allowed.'],
      ['What is the Church of England’s view of contraception?', 'Acceptable for responsible family planning', 'Always forbidden', 'Only allowed for unmarried couples', 'Only natural methods allowed', 'Most Protestants.'],
      ['Which contraception might Buddhists object to?', 'Methods that destroy a fertilised egg', 'Condoms', 'Natural family planning', 'All methods equally', 'First precept.'],
      ['Which teaching says “be fruitful, and multiply”?', 'Genesis 1:28', 'Mark 10:9', 'Exodus 20:14', 'Matthew 5:9', 'Procreation.']
    ],
    'The nature and purpose of marriage': [
      ['What is marriage for Catholics?', 'A sacrament and lifelong covenant before God', 'A legal contract only', 'A social custom with no religious meaning', 'A temporary agreement', 'Sacrament.'],
      ['Which teaching says “the two will become one flesh”?', 'Mark 10:8', 'Exodus 20:12', 'Galatians 3:28', 'Genesis 1:28', 'Union.'],
      ['How do Buddhists see marriage?', 'A social contract rather than a religious duty', 'A sacrament', 'Forbidden for lay people', 'A way to earn rebirth as a god', 'Monks may bless.'],
      ['What do Christian vows promise?', 'Faithfulness “till death us do part”', 'Obedience to the Church', 'To have many children', 'To give money to the poor', 'Lifelong.'],
      ['What ceremony might a non-religious couple choose?', 'A civil or humanist ceremony', 'A Catholic Mass', 'A Buddhist ordination', 'A baptism', 'Legal commitment.']
    ],
    'Same-sex marriage and cohabitation': [
      ['What is cohabitation?', 'Living together without being married', 'Marrying a second time', 'Living with extended family', 'Separating without divorce', 'Common in UK.'],
      ['Which churches conduct same-sex marriages?', 'Quakers and Methodists', 'The Catholic Church', 'The Church of England', 'Evangelical churches', 'Some churches.'],
      ['What does the Church of England allow for same-sex couples?', 'Prayers of blessing, but not weddings', 'Full church weddings', 'Nothing at all', 'Only civil partnerships in church', 'Since 2023.'],
      ['What is the Catholic view of same-sex marriage?', 'Marriage is only between a man and a woman', 'It is equal to any marriage', 'It is allowed if blessed by a bishop', 'It is a sacrament', 'Traditional.']
    ],
    'Divorce and remarriage': [
      ['Why does the Catholic Church not allow divorce?', 'Marriage is a sacrament that cannot be dissolved', 'Divorce is illegal in the UK', 'Jesus never mentioned marriage', 'Only priests can marry', 'Annulment instead.'],
      ['What is an annulment?', 'A declaration that a marriage was never valid', 'A legal divorce granted by the court', 'A church blessing for a second marriage', 'A trial separation before a divorce', 'Catholic.'],
      ['When did Jesus allow divorce?', 'For sexual unfaithfulness', 'For falling out of love', 'For money worries', 'Never, in any case', 'Matthew 5:32.'],
      ['What is the Protestant view of divorce?', 'Not ideal but can be the lesser of two evils', 'Always forbidden', 'Encouraged', 'Only allowed for priests', 'Compassion.'],
      ['What changed in English divorce law in April 2022?', 'Couples can divorce without blaming either partner', 'Couples had to wait five years to divorce', 'Divorce had to be approved by a church', 'Couples had to prove adultery or cruelty', 'No-fault divorce.']
    ],
    'The nature and purpose of families': [
      ['What is a nuclear family?', 'Two parents and their children', 'Several generations living together', 'One parent and children', 'Parents with children from previous relationships', 'Family types.'],
      ['What is an extended family?', 'Several generations or relatives living together or close by', 'Two parents and their own children only', 'One parent raising children alone', 'Parents with children from earlier marriages', 'Grandparents.'],
      ['What does the Catholic Church call the family?', 'The “domestic church”', 'The “first sacrament”', 'The “little monastery”', 'The “holy covenant”', 'Faith taught.'],
      ['Which text sets out Buddhist family duties?', 'The Sigalovada Sutta', 'The Metta Sutta', 'The Kalama Sutta', 'The Dhammapada', 'Respect.'],
      ['Which commandment applies to families?', '“Honour thy father and thy mother”', '“You shall not steal”', '“You shall not kill”', '“Remember the Sabbath”', 'Exodus 20:12.']
    ],
    'Roles of men and women': [
      ['What do traditional Christians believe about gender roles?', 'Equal but with different, complementary roles', 'Women are superior', 'Roles should be identical', 'Only men can be parents', 'Ephesians 5.'],
      ['Who became the first woman Archbishop of Canterbury?', 'Sarah Mullally', 'Rowan Williams', 'Justin Welby', 'Libby Lane', 'Church of England.'],
      ['Can women be ordained as Catholic priests?', 'No', 'Yes', 'Only in Britain', 'Only as bishops', 'Male priesthood.'],
      ['What are bhikkhunis?', 'Buddhist nuns', 'Buddhist monks', 'Lay Buddhists', 'Buddhist teachers', 'Women ordained.']
    ],
    'Gender equality and discrimination': [
      ['What is gender prejudice?', 'Unfair attitudes based on someone’s sex', 'Acting unfairly because of sex', 'Treating everyone equally', 'Positive discrimination', 'Thinking.'],
      ['What is gender discrimination?', 'Acting unfairly towards someone because of their sex', 'Holding unfair attitudes about someone’s sex', 'Treating men and women in exactly the same way', 'Choosing a career based on personal interests', 'Action.'],
      ['Which law makes sex discrimination illegal in the UK?', 'The Equality Act 2010', 'The Human Rights Act 1998', 'The Abortion Act 1967', 'The Marriage Act 2013', 'UK law.'],
      ['Which verse says “there is neither male nor female” in Christ?', 'Galatians 3:28', 'Genesis 1:27', 'Ephesians 5:22', 'Mark 10:9', 'Equality.']
    ],
    'Key teachings': [
      ['Where is this from? “What God has joined together, let no one separate.”', 'Mark 10:9', 'Genesis 2:24', 'Galatians 3:28', 'Exodus 20:14', 'Divorce.'],
      ['Where is this from? “God created mankind in his own image… male and female.”', 'Genesis 1:27', 'Mark 10:8', 'Ephesians 5:21', 'Psalm 139:13', 'Equality.'],
      ['Which Buddhist source sets out duties within families?', 'The Sigalovada Sutta', 'The Metta Sutta', 'The Fire Sermon', 'The Kalama Sutta', 'Parents, children.']
    ]
  });
  Q('thB', {
    'The origins of the universe': [
      ['About how old is the universe?', '13.8 billion years', '4.6 billion years', '6,000 years', '200,000 years', 'Big Bang.'],
      ['Who first proposed the Big Bang theory?', 'Georges Lemaître, a Catholic priest', 'Charles Darwin, a naturalist', 'Richard Dawkins, a biologist', 'Isaac Newton, a mathematician', 'Priest and physicist.'],
      ['How do literalist Christians view the Big Bang?', 'They reject it, following Genesis 1', 'They accept it fully', 'They see it as God’s method', 'They have no view', 'Six days.'],
      ['What did the Buddha say about how the universe began?', 'He refused to answer, as it doesn’t help end suffering', 'A creator god made it out of nothing', 'It began 6,000 years ago, as written in scripture', 'It began with a Big Bang billions of years ago', 'Poisoned Arrow.']
    ],
    'Science and religion': [
      ['What phrase sums up the “compatible” view?', 'Science explains how; religion explains why', 'Science disproves religion', 'Religion replaces science', 'Science and religion are identical', 'Different questions.'],
      ['Which atheist argues science disproves religion?', 'Richard Dawkins', 'Georges Lemaître', 'Pope Francis', 'Thich Nhat Hanh', 'Conflict.'],
      ['What is a creationist?', 'Someone who takes Genesis literally', 'Someone who accepts evolution as God’s method', 'An atheist scientist', 'A Buddhist monk', 'Rejects Big Bang.'],
      ['Why do Buddhists see little conflict with science?', 'Buddhism emphasises cause and effect and testing ideas', 'Buddhist scriptures describe the Big Bang', 'The Buddha taught the theory of evolution', 'Buddhists think science is only an illusion', 'Kalama Sutta.']
    ],
    'Stewardship, dominion and awe': [
      ['What is dominion?', 'Humans’ authority over creation', 'Caring for creation for God', 'Wonder at nature', 'Belief that nature is God', 'Genesis 1:28.'],
      ['What is stewardship?', 'Caring for the Earth on God’s behalf', 'Ruling over nature for human benefit', 'Worshipping nature as divine', 'Owning land and its resources', 'Genesis 2:15.'],
      ['Which verse says “The earth is the LORD’s”?', 'Psalm 24:1', 'Genesis 1:28', 'Proverbs 12:10', 'Jeremiah 1:5', 'Belongs to God.'],
      ['What is awe?', 'A feeling of wonder and reverence', 'Fear of punishment', 'Authority over nature', 'A type of pollution', 'Can lead to God.']
    ],
    'Pollution and natural resources': [
      ['Which document by Pope Francis calls for care of “our common home”?', 'Laudato Si’', 'Humanae Vitae', 'The Catechism', 'The Nicene Creed', '2015.'],
      ['What is sustainable development?', 'Meeting present needs without harming future generations', 'Using all resources quickly to grow the economy', 'Stopping all industry to protect the planet', 'Developing new land for housing and farming', 'Fossil fuels finite.'],
      ['Which of the Three Poisons drives overconsumption?', 'Greed', 'Hatred', 'Ignorance', 'Fear', 'Buddhism.'],
      ['Which is a non-renewable resource?', 'Oil', 'Wind', 'Solar energy', 'Wood from managed forests', 'Fossil fuels.']
    ],
    'Animal rights: experimentation and food': [
      ['Why do many Christians accept animal testing for medicine?', 'Dominion allows use if it reduces human suffering', 'Animals have no feelings and cannot suffer', 'The Bible directly commands animal testing', 'Testing is never regulated by law in the UK', 'Not cruelty.'],
      ['Which verse says “A righteous man regardeth the life of his beast”?', 'Proverbs 12:10', 'Psalm 24:1', 'Genesis 1:28', 'Exodus 20:13', 'Care.'],
      ['Why are many Buddhists vegetarian?', 'The first precept avoids harming living beings', 'Meat is too expensive', 'The Buddha banned all meat', 'Animals are gods', 'Compassion.'],
      ['What is an argument for animal experiments?', 'Medical progress such as vaccines', 'Animals have no rights in law', 'It is cheaper than alternatives', 'It is commanded by all religions', 'Regulated.']
    ],
    'The origins of human life': [
      ['When did Darwin publish his theory of natural selection?', '1859', '1759', '1920', '1945', 'Origin of Species.'],
      ['How do most Christians view evolution?', 'It is how God created; humans have a soul', 'It disproves God', 'It is a lie', 'It only applies to animals', 'Compatible.'],
      ['Why do Buddhists have no conflict with evolution?', 'There is no creator God in Buddhism', 'The Buddha taught evolution', 'They reject science', 'Genesis supports it', 'No creation.'],
      ['Which verse says God formed man from the dust?', 'Genesis 2:7', 'Genesis 1:28', 'Psalm 24:1', 'Mark 10:9', 'Creationism.']
    ],
    'Sanctity and quality of life': [
      ['What is the sanctity of life?', 'Life is holy and God-given', 'How good a life is', 'The right to die', 'The value of animal life only', 'Only God takes it.'],
      ['What is quality of life?', 'How good or fulfilling a life is', 'Life being sacred', 'Length of life', 'Wealth', 'Health, happiness.'],
      ['Which verse says “Before I formed thee in the belly I knew thee”?', 'Jeremiah 1:5', 'Psalm 139:13', 'Genesis 1:27', 'Exodus 20:13', 'Life before birth.'],
      ['Why is human life precious in Buddhism?', 'It is a rare chance to reach enlightenment', 'Humans are made in God’s image', 'Humans have a soul', 'Humans rule nature', 'Rebirth.']
    ],
    'Abortion': [
      ['When does the Catholic Church believe life begins?', 'At conception', 'At birth', 'At 24 weeks', 'When the heart beats', 'Always wrong.'],
      ['Why do Buddhists usually oppose abortion?', 'It breaks the first precept', 'It breaks the fifth precept', 'The Buddha banned it by name', 'It is expensive', 'Rebirth at conception.'],
      ['What view do many non-religious people hold?', 'A woman has the right to choose', 'Abortion is always murder', 'Only doctors should decide', 'Abortion should be compulsory', 'Pro-choice.'],
      ['What is the Church of England’s view?', 'Opposes it generally but accepts it in some cases', 'Always wrong with no exceptions', 'Acceptable for any reason', 'Has no view', 'E.g. risk to mother.']
    ],
    'Euthanasia': [
      ['What is voluntary euthanasia?', 'Ending life at the person’s own request', 'Ending life when they cannot ask', 'Withdrawing treatment', 'Natural death', 'Request.'],
      ['What is non-voluntary euthanasia?', 'Ending life when the person cannot ask', 'Ending life at their request', 'Refusing treatment', 'Palliative care', 'E.g. coma.'],
      ['Which country allows assisted dying?', 'Switzerland', 'The UK', 'Italy', 'Ireland', 'Dignitas.'],
      ['Why do most churches oppose euthanasia?', 'Sanctity of life: only God should take life', 'It costs the NHS too much money', 'Doctors are not trained to do it', 'It is a Buddhist rather than Christian idea', 'Exodus 20:13.'],
      ['Why might Buddhists oppose euthanasia?', 'It is intentional killing, possibly from aversion', 'It stops the soul from reaching heaven', 'It breaks the precept against intoxicants', 'The Dhammapada names it as a sin', 'Intention.']
    ],
    'Death and the afterlife': [
      ['What do Christians believe happens after death?', 'Resurrection, judgement, heaven and hell', 'Rebirth according to kamma', 'Nothing at all', 'Reincarnation as an animal', 'Jesus’ resurrection.'],
      ['What do Buddhists believe happens after death?', 'Rebirth according to kamma until enlightenment', 'Judgement by God, then heaven or hell', 'Eternal rest in a heavenly paradise', 'Nothing; death is simply the end', 'Samsara.'],
      ['What do many non-religious people believe?', 'Death is the end; meaning comes from this life', 'We are reborn according to kamma', 'The body is resurrected on Judgement Day', 'The soul goes to heaven or hell', 'Humanist.'],
      ['What evidence is sometimes given for an afterlife?', 'Near-death experiences', 'The Big Bang', 'Evolution', 'The Equality Act', 'Disputed.']
    ],
    'Key teachings': [
      ['Where is this from? “You knit me together in my mother’s womb.”', 'Psalm 139:13', 'Jeremiah 1:5', 'Genesis 2:7', 'Psalm 24:1', 'Sanctity.'],
      ['Which teaching supports stewardship?', 'Genesis 2:15', 'Genesis 1:28', 'Exodus 21:24', 'Matthew 5:39', 'Work it, take care of it.'],
      ['Which Buddhist story is about not wasting time on unanswerable questions?', 'The Poisoned Arrow', 'Angulimala', 'The Four Sights', 'Kisa Gotami', 'Universe.']
    ]
  });
  Q('thD', {
    'Peace, justice, forgiveness and reconciliation': [
      ['What is reconciliation?', 'Restoring a relationship after conflict', 'Letting go of anger', 'Fairness for all', 'The absence of conflict', 'Rebuilding.'],
      ['What is forgiveness?', 'Letting go of anger towards someone who caused harm', 'Restoring a relationship after a conflict', 'Punishing an offender fairly for a crime', 'Making sure everyone is treated fairly', 'Release.'],
      ['Which title is given to Jesus?', '“Prince of Peace”', '“King of Justice”', '“Lord of Hosts”', '“Lamb of War”', 'Isaiah 9:6.'],
      ['Where does peace begin in Buddhism?', 'In the mind', 'In law', 'In war', 'In heaven', 'Inner peace.'],
      ['Which teaching says “Blessed are the peacemakers”?', 'Matthew 5:9', 'Matthew 26:52', 'Romans 12:19', 'Exodus 21:24', 'Sermon on the Mount.']
    ],
    'Violence and violent protest': [
      ['Which Christian led peaceful protest for civil rights?', 'Martin Luther King Jr.', 'Thomas Aquinas', 'Augustine', 'Pope Francis', 'Non-violence.'],
      ['Is violent protest legal in the UK?', 'No', 'Yes', 'Only with police permission', 'Only for religious reasons', 'Peaceful protest is.'],
      ['Why do Buddhists reject violence?', 'It breaks the first precept and comes from hatred', 'It breaks the precept against intoxicants', 'The law in Buddhist countries forbids it', 'It is condemned in the Ten Commandments', 'Three poisons.']
    ],
    'Terrorism': [
      ['What is terrorism?', 'Using violence to create fear for political aims', 'Peaceful protest against an unjust law', 'A war declared by a legitimate government', 'Defending a country against an invasion', 'Targets civilians.'],
      ['Why do religions condemn terrorism?', 'It kills innocent people', 'It is always unsuccessful', 'It is too costly', 'It is not mentioned in scripture', 'Murder.'],
      ['How do most believers see religious justifications for terrorism?', 'A distortion of their faith', 'A true interpretation', 'Required by scripture', 'Acceptable in some cases', 'Misuse.']
    ],
    'Greed, self-defence and retaliation': [
      ['What is retaliation?', 'Revenge for an attack', 'Defending against attack', 'Fighting for resources', 'Peacemaking', 'Turn the other cheek.'],
      ['Which teaching rejects retaliation?', '“Turn the other cheek” (Matthew 5:39)', '“Eye for eye” (Exodus 21:24)', '“Be fruitful” (Genesis 1:28)', '“Honour thy father”', 'Jesus.'],
      ['Which reason for war do many Christians accept as just?', 'Self-defence', 'Greed', 'Retaliation', 'Gaining land', 'Just war.'],
      ['Why does retaliation fail in Buddhism?', 'It continues the cycle of hatred', 'It is too slow', 'It is illegal', 'It breaks the fifth precept', 'Dhammapada 5.']
    ],
    'Nuclear war and weapons of mass destruction': [
      ['When were atomic bombs dropped on Hiroshima and Nagasaki?', '1945', '1939', '1918', '1962', 'WWII.'],
      ['Why do most Christians oppose nuclear weapons?', 'They cannot meet the just war conditions', 'They are too expensive', 'They are not in the Bible', 'They are inaccurate', 'Civilians killed.'],
      ['What is nuclear deterrence?', 'Having weapons to prevent others attacking', 'Using weapons first', 'Banning all weapons', 'Testing weapons underground', 'Some Christians support.'],
      ['Which are weapons of mass destruction?', 'Nuclear, chemical and biological weapons', 'Guns, tanks and planes', 'Swords, spears and bows', 'Drones and missiles only', 'Indiscriminate.']
    ],
    'Religion as a cause of war': [
      ['Which conflict is often linked to religion?', 'The Crusades', 'The Second World War', 'The Falklands War', 'The Cold War', 'Holy war.'],
      ['What was the Troubles in Northern Ireland mainly about?', 'Politics, with religion as a label', 'Disputes over oil', 'Purely theology', 'A Buddhist uprising', 'Arguably.'],
      ['Which group works for peace in Northern Ireland?', 'The Corrymeela Community', 'CAFOD', 'Tzu Chi', 'The Red Cross', 'Reconciliation.']
    ],
    'Just war theory': [
      ['Who developed just war theory?', 'Augustine and Thomas Aquinas', 'Martin Luther King and Gandhi', 'The Buddha and Ananda', 'Darwin and Dawkins', 'Christian theory.'],
      ['What does “last resort” mean?', 'All peaceful options tried first', 'Only the last army may fight', 'War must end quickly', 'Civilians are protected', 'Condition.'],
      ['What does “proportionality” mean?', 'Force used is no more than needed', 'War must be declared by a government', 'War must be likely to succeed', 'War must be for good reasons', 'Condition.'],
      ['Who must declare a just war?', 'A legitimate authority such as a government', 'Any citizen who feels threatened', 'A religious leader such as the Pope', 'The army’s most senior general', 'Authority.'],
      ['Why do critics say modern war can’t be just?', 'Modern weapons cannot meet the conditions', 'Wars are too short', 'Governments no longer exist', 'Religion is not involved', 'WMDs.']
    ],
    'Holy war': [
      ['What is a holy war?', 'A war fought for religious reasons, believed approved by God', 'A war of self-defence', 'A war that meets just war conditions', 'A peaceful protest', 'Crusades.'],
      ['When were the Crusades?', '1095–1291', '1914–1918', '1500–1600', '1939–1945', 'Middle Ages.'],
      ['What is the Buddhist view of holy war?', 'There is no such concept; violence never leads to enlightenment', 'It is sometimes required to defend the Dhamma', 'It is allowed if monks approve and lead it', 'It is the best way to spread Buddhist teaching', 'Non-violence.']
    ],
    'Pacifism and peacemaking': [
      ['What is pacifism?', 'The belief that all violence is wrong', 'The belief in just war', 'Support for deterrence', 'Belief in holy war', 'Quakers.'],
      ['Which Christian denomination is pacifist?', 'The Quakers', 'The Catholic Church', 'The Church of England', 'The Methodists', 'Conscientious objectors.'],
      ['Which teaching says those who take the sword will die by it?', 'Matthew 26:52', 'Matthew 5:9', 'Romans 12:19', 'Exodus 21:24', 'Jesus.'],
      ['Which Buddhist promoted non-violence and dialogue?', 'Thich Nhat Hanh', 'Angulimala', 'Mara', 'King Milinda', 'Also the Dalai Lama.']
    ],
    'Helping victims of war': [
      ['Which Catholic charity helps refugees?', 'CAFOD', 'Tearfund', 'Tzu Chi', 'The Buddhist Peace Fellowship', 'Emergency aid.'],
      ['Which parable teaches helping anyone in need?', 'The Good Samaritan', 'The Prodigal Son', 'The Sower', 'The Lost Sheep', 'Luke 10.'],
      ['What motivates Buddhists to help victims of war?', 'Karuna (compassion)', 'Dana only for monks', 'Fear of punishment', 'Earning money', 'Tzu Chi.']
    ],
    'Key teachings': [
      ['Where is this from? “Do not take revenge… leave room for God’s wrath.”', 'Romans 12:19', 'Matthew 5:39', 'Exodus 21:24', 'Matthew 26:52', 'Vengeance.'],
      ['Where is this from? “A time for war and a time for peace.”', 'Ecclesiastes 3:8', 'Isaiah 2:4', 'Matthew 5:9', 'Psalm 24:1', 'Seasons.'],
      ['Which Buddhist story shows even a murderer can change?', 'Angulimala', 'The Poisoned Arrow', 'Kisa Gotami', 'The Four Sights', 'Reformed.']
    ]
  });
  Q('thE', {
    'Good and evil intentions and actions': [
      ['What does original sin mean?', 'Humans are born with a tendency to do wrong', 'The first crime ever committed', 'Sin committed in church', 'A sin that can’t be forgiven', 'Adam and Eve.'],
      ['What does cetana mean in Buddhism?', 'Intention', 'Compassion', 'Suffering', 'Generosity', 'Kamma.'],
      ['What are unskilful actions rooted in?', 'The Three Poisons', 'The Five Precepts', 'The Four Noble Truths', 'The Six Perfections', 'Greed, hatred, ignorance.']
    ],
    'Reasons for crime': [
      ['Which is a common reason for crime?', 'Poverty', 'Generosity', 'Meditation', 'Education', 'Also addiction.'],
      ['Which verse says authorities are given by God?', 'Romans 13:1', 'Exodus 21:24', 'Matthew 18:22', 'John 8:7', 'Obey the law.'],
      ['Which precept does addiction to drugs break?', 'The fifth precept', 'The first precept', 'The second precept', 'The third precept', 'Intoxicants.']
    ],
    'Hate crimes, theft and murder': [
      ['What is a hate crime?', 'A crime motivated by prejudice', 'A crime committed in anger', 'A crime of theft', 'A crime against property', 'Race, religion…'],
      ['Which precept does theft break?', 'The second', 'The first', 'The third', 'The fifth', 'Not given.'],
      ['Whose mother publicly forgave his racist killers in 2005?', 'Anthony Walker', 'Stephen Lawrence', 'Martin Luther King', 'Thich Nhat Hanh', 'Gee Walker.'],
      ['Which commandment does murder break?', '“Thou shalt not kill”', '“Thou shalt not steal”', '“Honour thy father”', '“Thou shalt not commit adultery”', 'Exodus 20:13.']
    ],
    'The aims of punishment': [
      ['What is retribution?', 'Making the criminal pay for what they did', 'Putting others off crime', 'Helping the criminal change', 'Making amends', 'Eye for eye.'],
      ['What is deterrence?', 'Putting others off committing crime', 'Getting revenge', 'Changing the criminal', 'Protecting society', 'Example.'],
      ['What is reformation?', 'Helping the criminal change for the better', 'Making the criminal pay for the crime', 'Putting others off committing crime', 'Keeping society safe from criminals', 'Favoured by religions.'],
      ['What is reparation?', 'Making amends to the victim or society', 'Punishing harshly', 'Locking criminals away', 'Executing criminals', 'Repair.']
    ],
    'Prison, corporal punishment and community service': [
      ['What is corporal punishment?', 'Physical punishment', 'Prison', 'Community service', 'A fine', 'Illegal in UK schools.'],
      ['What is a criticism of prison?', 'It can be a “school for crime”', 'It is too cheap', 'It reforms everyone', 'It is illegal', 'Reoffending.'],
      ['Why is community service supported?', 'Offenders give back and can reform', 'It is the harshest punishment', 'It deters through pain', 'It is retribution', 'Repair.']
    ],
    'Forgiveness': [
      ['How many times did Jesus say to forgive?', 'Seventy times seven', 'Seven times', 'Three times', 'Once', 'Matthew 18:22.'],
      ['Does forgiveness cancel punishment?', 'No, justice can still be served', 'Yes, always', 'Only for murder', 'Only in Buddhism', 'Both.'],
      ['Why do Buddhists value forgiveness?', 'Holding on to anger causes suffering', 'It cancels all bad kamma', 'A god commands them to forgive', 'It means criminals avoid prison', 'Frees the mind.']
    ],
    'The death penalty': [
      ['What does the Catholic Church teach about the death penalty?', 'It is “inadmissible”', 'It is required for murder', 'It is acceptable as deterrence', 'It is a sacrament', '2018.'],
      ['Which verse supports the death penalty?', 'Genesis 9:6', 'Ezekiel 33:11', 'John 8:7', 'Matthew 18:22', 'By man shall his blood be shed.'],
      ['What is a key argument against the death penalty?', 'Innocent people may be executed', 'It is too cheap', 'It reforms criminals', 'It protects the victim', 'Irreversible.'],
      ['What is the principle of utility?', 'The right action brings the greatest good for the greatest number', 'Life is sacred, so only God may take it away', 'Punishment should equal the crime, an eye for an eye', 'Everyone should be forgiven, whatever they have done', 'Utilitarianism.']
    ],
    'Key teachings': [
      ['Where is this from? “Let any one of you who is without sin be the first to throw a stone.”', 'John 8:7', 'Matthew 18:22', 'Genesis 9:6', 'Exodus 21:24', 'Adulterous woman.'],
      ['Where is this from? “I take no pleasure in the death of the wicked.”', 'Ezekiel 33:11', 'Genesis 9:6', 'Romans 13:1', 'Luke 23:34', 'Against death penalty.'],
      ['Where is this from? “Father, forgive them.”', 'Luke 23:34', 'John 8:7', 'Matthew 5:39', 'Romans 12:19', 'Crucifixion.']
    ]
  });
  Q('rsx', {
    '1-mark questions': [
      ['What is part .1 of each question?', 'Multiple choice with four options', 'A short-answer question', 'An explain question', 'An evaluation question', '1 mark.'],
      ['If you write two answers to a .2 question, which is marked?', 'Only the first', 'Only the best', 'Both', 'Only the last', 'Write one.'],
      ['How should you answer a 1-mark question?', 'A single word or phrase', 'A full paragraph', 'Two developed points', 'A conclusion', 'Don’t over-explain.']
    ],
    '4-mark questions': [
      ['Do 4-mark questions need a source of authority?', 'No', 'Yes, one', 'Yes, two', 'Only for Buddhism', 'Not required.'],
      ['How can you give two different Christian views?', 'Use Catholic and Protestant views', 'Repeat the same view twice', 'Use two Buddhist views', 'Give non-religious views only', 'Traditions.'],
      ['How many marks for each developed way?', '2', '1', '3', '4', 'Simple 1, developed 2.']
    ],
    '6-mark questions': [
      ['What does a 6-mark question need?', 'Two developed points and a source of authority', 'One point and a conclusion', 'Arguments for and against', 'A one-word answer', 'Source marks.'],
      ['How many source marks are available?', '2, from one named and applied source', '4, one for each source used', '1, for naming any source', '6, for using three sources', 'Extra sources earn nothing.'],
      ['What did the 6-mark question replace from 2026?', 'The old 5-mark question', 'The 12-mark question', 'The 4-mark question', 'The 1-mark question', 'New format.']
    ],
    '12-mark questions': [
      ['What must a 12-mark answer end with?', 'A justified conclusion', 'A source of authority', 'A key term definition', 'A question', 'Answer the statement.'],
      ['What is the cap for answers with no religion?', 'Level 2 (6 marks)', 'Level 1 (3 marks)', 'Level 3 (9 marks)', 'No cap', 'Use religious arguments.'],
      ['How many SPaG marks can be awarded?', 'Up to 3', 'Up to 5', 'Up to 1', 'None', 'Spelling, punctuation, grammar.'],
      ['What should you do with each argument?', 'Evaluate whether it is strong or weak', 'List it without comment', 'Only use non-religious arguments', 'Copy the question', 'Evaluation.']
    ],
    'Using sources of authority': [
      ['Which is a Christian source of authority?', 'The Bible', 'The Dhammapada', 'The Sangha', 'The sutras', 'Also the Church.'],
      ['Which is a Buddhist source of authority?', 'The Dhammapada', 'The Bible', 'The Pope', 'The Catechism', 'Also sutras.'],
      ['What if you can’t remember exact wording?', 'Paraphrase accurately', 'Leave it out', 'Make up a quote', 'Write “a verse says…” only', 'Still credited.']
    ],
    'Using Buddhist views in themes': [
      ['Can you use Buddhist views in the themes questions?', 'Yes, “religious beliefs” accepts any religion', 'No, only Christian views', 'Only on Paper 1', 'Only for 1-mark questions', 'Contrast.'],
      ['Which Buddhist idea is useful across many themes?', 'The precepts', 'The Trinity', 'Original sin', 'Just war theory', 'Also kamma, karuna.']
    ],
    'Timing': [
      ['About how long per five-part question?', '25 minutes', '10 minutes', '45 minutes', '60 minutes', 'Both papers.'],
      ['How long should you spend on a 12-mark answer?', '12 to 15 minutes', '5 minutes', '25 minutes', '30 minutes', 'Half the marks.'],
      ['Why should you never leave a 12-marker blank?', 'Together they are worth half the marks', 'It loses SPaG marks only', 'It voids the paper', 'They are the easiest', 'Big marks.']
    ]
  });
  Q('cpra', {
    'The Church in the local community': [
      ['Which teaching underlies church community work?', '“Love your neighbour”', '“Be fruitful and multiply”', '“An eye for an eye”', '“Honour the Sabbath”', 'Agape.']
    ],
    'Mission and evangelism': [
      ['What is a missionary?', 'Someone sent to spread the faith', 'A priest who leads Mass', 'A Christian who lives as a hermit', 'A pilgrim visiting Lourdes', 'Locally or abroad.']
    ],
    'Church growth': [
      ['Which churches have driven much recent growth?', 'Pentecostal and charismatic churches', 'Orthodox monasteries', 'Quaker meeting houses', 'Cathedrals', 'Also migration.']
    ],
    'Persecution': [
      ['How does the Church respond to persecution?', 'Prayer, practical help and campaigning', 'Ignoring it completely', 'Taking up arms', 'Leaving the faith', 'Open Doors.']
    ]
  });
  Q('bbel', {
    'Dukkha': [
      ['What is the suffering of existence?', 'Life is never fully satisfying', 'Physical pain from injury', 'Happiness fading', 'Fear of death', 'Deepest kind.']
    ],
    'Samudaya': [
      ['What is tanha?', 'Craving', 'Impermanence', 'Compassion', 'Wisdom', 'Thirst.']
    ],
    'Nirodha': [
      ['What is parinibbana?', 'Final nibbana at death', 'Rebirth as a god', 'The first sermon', 'A meditation posture', 'Buddha’s death.']
    ],
    'The Five Aggregates (Skandhas)': [
      ['Which aggregate is the physical body?', 'Form', 'Sensation', 'Perception', 'Consciousness', 'Rupa.']
    ],
    'Theravada: the arhat': [
      ['What does “Theravada” mean?', '“The way of the elders”', '“The great vehicle”', '“The diamond path”', '“The pure land”', 'Oldest school.']
    ],
    'Sunyata and Buddha-nature': [
      ['Which tradition teaches sunyata?', 'Mahayana', 'Theravada only', 'Neither', 'Christianity', 'Perfection of Wisdom.']
    ],
    'Pure Land Buddhism': [
      ['What is the Pure Land called?', 'Sukhavati', 'Sarnath', 'Lumbini', 'Samsara', 'Western Paradise.']
    ],
    'Key teachings': [
      ['Which story shows the Buddha refusing to answer pointless questions?', 'The Poisoned Arrow', 'Kisa Gotami', 'Angulimala', 'The Four Sights', 'Focus on suffering.']
    ]
  });
  Q('bpra', {
    'Visualisation': [
      ['In which tradition is visualisation most common?', 'Tibetan Buddhism', 'Theravada Buddhism', 'Zen Buddhism', 'Pure Land only', 'Deity yoga.']
    ],
    'Death and mourning rituals': [
      ['Why do Buddhist funerals stress impermanence?', 'Death shows anicca', 'To frighten mourners', 'To earn money', 'Because the soul is eternal', 'Everything changes.']
    ],
    'Wesak and Parinirvana Day': [
      ['How do Buddhists often celebrate Wesak?', 'Lanterns, decorated temples and giving', 'Fasting in silence for a month', 'Exchanging Christmas-style gifts', 'Pilgrimage to Mecca', 'Light.']
    ],
    'Key teachings': [
      ['Which source teaches six qualities for Bodhisattvas?', 'The six perfections', 'The Five Precepts', 'The Four Noble Truths', 'The Three Marks', 'Paramitas.']
    ]
  });
  Q('thA', {
    'Key teachings': [
      ['Which verse calls for husbands and wives to submit to one another?', 'Ephesians 5:21', 'Mark 10:9', 'Genesis 1:28', 'Galatians 3:28', 'Roles.']
    ]
  });
  Q('thB', {
    'Key teachings': [
      ['Which verse gives humans dominion?', 'Genesis 1:28', 'Genesis 2:15', 'Psalm 24:1', 'Proverbs 12:10', '“Rule over”.']
    ]
  });
  Q('thD', {
    'Violence and violent protest': [
      ['Why do some Christians argue violence can be justified?', 'To defend the innocent or fight injustice', 'Because Jesus commanded it', 'Because the Bible forbids peace', 'To gain wealth', 'Last resort.']
    ],
    'Terrorism': [
      ['Which commandment does terrorism break?', '“Thou shalt not kill”', '“Thou shalt not steal”', '“Honour thy father”', '“Keep the Sabbath holy”', 'Murder.']
    ],
    'Religion as a cause of war': [
      ['What do many argue most wars are really about?', 'Politics, land and power', 'Theology alone', 'Sport', 'Music', 'Religion as label.']
    ],
    'Holy war': [
      ['Why do most Christians today reject holy war?', 'Jesus taught peace', 'The Crusades succeeded', 'The Bible commands it', 'It is too expensive', 'Love enemies.']
    ],
    'Helping victims of war': [
      ['Which Christian charity is evangelical?', 'Tearfund', 'CAFOD', 'Christian Aid', 'The Red Cross', 'Relief and development.']
    ],
    'Key teachings': [
      ['Where is this from? “Love your enemies and pray for those who persecute you.”', 'Matthew 5:44', 'Matthew 5:9', 'Romans 12:19', 'Matthew 26:52', 'Sermon on the Mount.']
    ]
  });
  Q('thE', {
    'Good and evil intentions and actions': [
      ['Why do Christians believe humans can choose good or evil?', 'God gave them free will', 'Kamma forces them', 'They are born perfect', 'The law decides', 'Genesis.']
    ],
    'Reasons for crime': [
      ['How do Christians respond to crime caused by poverty?', 'Condemn the crime but show compassion', 'Ignore it completely', 'Call for the death penalty', 'Blame God', 'Help the poor.']
    ],
    'Prison, corporal punishment and community service': [
      ['Why do most Christians oppose corporal punishment?', 'It harms the person and fails to reform', 'It is too lenient', 'It is too cheap', 'It is used in UK schools', 'Dignity.']
    ],
    'Forgiveness': [
      ['Which prayer includes forgiveness?', 'The Lord’s Prayer', 'The Hail Mary', 'The Nicene Creed', 'The Metta Sutta', '“As we forgive…”']
    ],
    'Key teachings': [
      ['Where is this from? “Whoever sheds human blood, by humans shall their blood be shed.”', 'Genesis 9:6', 'Exodus 21:24', 'Ezekiel 33:11', 'John 8:7', 'Death penalty.']
    ]
  });
  Q('rsx', {
    '1-mark questions': [
      ['Why learn key terms precisely?', 'Multiple-choice options can be very similar', 'They earn bonus SPaG marks', 'They are needed for the conclusion', 'Examiners ask you to define all of them', 'Accuracy.']
    ],
    '4-mark questions': [
      ['How many ways or beliefs do 4-mark questions ask for?', 'Two', 'One', 'Three', 'Four', 'Developed.']
    ],
    '6-mark questions': [
      ['How many marks for naming a relevant source?', '1', '2', '3', '0', 'Then 1 for applying it.']
    ],
    'Using sources of authority': [
      ['Which is a source of authority for Catholics?', 'The Pope', 'The Dalai Lama', 'The Dhammapada', 'The Sangha', 'Magisterium.']
    ],
    'Using Buddhist views in themes': [
      ['How can Buddhism give a “different view” to Christianity?', 'Contrast, e.g. rebirth v. resurrection', 'Repeat the Christian view', 'Ignore religion', 'Use only Buddhist key terms', 'Comparison.'],
      ['Which Buddhist idea fits environmental questions?', 'Dependent arising', 'Original sin', 'Atonement', 'The Trinity', 'Interconnection.']
    ],
    'Timing': [
      ['What share of all the marks do the 12-mark answers make up?', 'About half', 'About a quarter', 'All of them', 'About a tenth', 'Prioritise.']
    ]
  });
})();
