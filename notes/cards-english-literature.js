/* The Orchard: hand-written flashcards for English Literature (AQA 8702: Macbeth, A Christmas Carol,
   An Inspector Calls, Power and conflict, unseen poetry). Each card is [question, answer]. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });

  C('macbeth', {
    'Act 1': [['What do the witches predict for Macbeth in Act 1 Scene 3?', 'He will be Thane of Glamis, Thane of Cawdor and “king hereafter”.'], ['What do the witches predict for Banquo?', 'He will “get kings, though thou be none” — his descendants will be kings.'], ['How does Lady Macbeth react to Macbeth’s letter?', 'She fears he is “too full o’ th’ milk of human kindness” and calls on spirits to “unsex me here”.']],
    'Act 2': [['What does Macbeth see before killing Duncan?', 'A dagger: “Is this a dagger which I see before me?”'], ['Why does Lady Macbeth not kill Duncan herself?', '“Had he not resembled / My father as he slept, I had done’t.”'], ['What is the Porter scene?', 'Comic relief after the murder; the drunken porter imagines he is the gatekeeper of hell — dramatic irony.']],
    'Act 3': [['Who does Macbeth have murdered in Act 3?', 'Banquo (Fleance escapes).'], ['What appears at the banquet?', 'Banquo’s ghost, which only Macbeth can see.'], ['Give Macbeth’s line showing he cannot turn back.', '“I am in blood / Stepped in so far that, should I wade no more, / Returning were as tedious as go o’er.”']],
    'Act 4': [['What are the three apparitions?', 'An armed head (“beware Macduff”), a bloody child (“none of woman born / Shall harm Macbeth”), and a crowned child holding a tree (Birnam Wood).'], ['What does Macbeth do to Macduff’s family?', 'He has Lady Macduff and her children murdered.'], ['How does Macduff react to his family’s murder?', '“I must also feel it as a man” — he shows a gentler kind of masculinity.']],
    'Act 5': [['What does Lady Macbeth do in the sleepwalking scene?', 'Tries to wash imaginary blood from her hands: “Out, damned spot!”'], ['What is Macbeth’s reaction to Lady Macbeth’s death?', 'The nihilistic “Tomorrow, and tomorrow, and tomorrow” soliloquy: life is “a tale / Told by an idiot… Signifying nothing.”'], ['How do the prophecies come true in Act 5?', 'Malcolm’s soldiers carry branches from Birnam Wood; Macduff was “from his mother’s womb / Untimely ripped” (born by caesarean).'], ['How does the play end?', 'Macduff kills Macbeth; Malcolm becomes king, calling the Macbeths “this dead butcher and his fiend-like queen”.']],
  });
  C('macbeth', {
    'Macbeth': [['How is Macbeth presented before we meet him?', 'As a brave warrior: “brave Macbeth”, who “unseamed” a traitor “from the nave to th’ chops”.'], ['Give a quotation showing Macbeth’s hidden ambition.', '“Stars, hide your fires; / Let not light see my black and deep desires.”'], ['What is Macbeth’s fatal flaw (hamartia)?', '“Vaulting ambition, which o’erleaps itself” (Act 1 Scene 7).']],
    'Lady Macbeth': [['Give a quotation showing Lady Macbeth’s rejection of femininity.', '“Come, you spirits… unsex me here.”'], ['How does Lady Macbeth manipulate Macbeth?', 'She questions his masculinity: “When you durst do it, then you were a man.”'], ['How does Lady Macbeth change by the end?', 'From controlling to guilt-ridden and mad; she dies, probably by suicide.']],
    'Banquo': [['What is Banquo’s role in the play?', 'A foil to Macbeth: he hears the same prophecies but does not act on them.'], ['Give Banquo’s warning about the witches.', '“The instruments of darkness tell us truths, / Win us with honest trifles, to betray’s / In deepest consequence.”'], ['Why might Shakespeare present Banquo positively?', 'James I was believed to be descended from Banquo.']],
    'The Witches': [['How do the witches speak?', 'In rhyming trochaic tetrameter (e.g. “Double, double toil and trouble”), different from other characters.'], ['Give the paradox the witches chant in Act 1.', '“Fair is foul, and foul is fair.”'], ['Do the witches control Macbeth?', 'They plant the idea, but Macbeth chooses to act — a debate between fate and free will.']],
    'Macduff': [['What is Macduff’s role?', 'The avenger and loyal Scot who kills Macbeth; he represents justice.'], ['How does Macduff discover the murder?', 'He finds Duncan’s body: “O horror, horror, horror!”']],
    'Duncan': [['How is Duncan presented?', 'A good, generous king — but too trusting: “There’s no art / To find the mind’s construction in the face.”'], ['What happens in nature after Duncan’s murder?', 'Disorder: darkness in the day, Duncan’s horses eat each other — showing regicide upsets the natural order.']],
    'Malcolm': [['How does Malcolm test Macduff in Act 4?', 'He pretends to be wicked to see if Macduff is loyal to Scotland.'], ['Why is Malcolm’s ending important?', 'Order is restored with a rightful king, as in the Great Chain of Being.']],
  });
  C('macbeth', {
    'Ambition': [['Give Macbeth’s quotation admitting ambition is his only motive.', '“I have no spur / To prick the sides of my intent, but only / Vaulting ambition.”'], ['What is Shakespeare’s message about ambition?', 'Unchecked ambition leads to destruction, guilt and death.']],
    'Power and kingship': [['Name the “king-becoming graces” Malcolm lists.', 'Justice, verity, temperance, stableness, bounty, perseverance, mercy, lowliness, devotion, patience, courage, fortitude.'], ['How is Macbeth presented as a tyrant?', 'He is called “tyrant” many times and Scotland “sinks beneath the yoke”.']],
    'Guilt': [['Give a quotation showing Macbeth’s guilt straight after the murder.', '“Will all great Neptune’s ocean wash this blood / Clean from my hand?”'], ['What does Lady Macbeth say about blood just after the murder?', '“A little water clears us of this deed.” — ironic, as she later cannot wash it away.']],
    'The supernatural': [['Name three supernatural elements in Macbeth.', 'The witches, the dagger, Banquo’s ghost, the apparitions.'], ['Why would the supernatural affect a Jacobean audience?', 'Many believed in witchcraft; James I wrote Daemonologie (1597).']],
    'Appearance and reality': [['Give Lady Macbeth’s advice about appearances.', '“Look like th’ innocent flower, / But be the serpent under’t.”'], ['Give Macbeth’s line about deception.', '“False face must hide what the false heart doth know.”']],
    'Gender and masculinity': [['How does Lady Macbeth define masculinity?', 'As ruthless violence and daring.'], ['How does Macduff offer a different view of manhood?', '“I must also feel it as a man” — men can show grief.']],
    'Order and chaos': [['What is the Great Chain of Being?', 'The belief that God set an order for everything, with the king at the top on earth; disrupting it causes chaos.']],
  });
  C('macbeth', {
    'Jacobean England': [['When was Macbeth probably first performed?', 'About 1606.']],
    'King James I': [['Why did Shakespeare write Macbeth to please James I?', 'James was King of Scotland, interested in witchcraft, and believed to be descended from Banquo.']],
    'The Divine Right of Kings': [['What is the Divine Right of Kings?', 'The belief that kings are chosen by God, so killing a king (regicide) is a sin against God.']],
    'The Gunpowder Plot': [['What was the Gunpowder Plot?', 'A 1605 Catholic plot to blow up James I in Parliament — showing regicide was a real fear.'], ['Which character’s execution in Act 1 links to treason?', 'The Thane of Cawdor, a traitor executed by Duncan.']],
    'Witchcraft': [['What did James I write about witches?', 'Daemonologie (1597).'], ['Which act made witchcraft punishable by death in 1604?', 'The Witchcraft Act of 1604.']],
    'Women in society': [['How were women expected to behave in Jacobean England?', 'Obedient, gentle and subordinate to men — Lady Macbeth defies this.']],
    'Tragedy and the tragic hero': [['Define a tragic hero.', 'A noble character with a fatal flaw (hamartia) that leads to their downfall.'], ['Define catharsis.', 'The release of emotion (pity and fear) an audience feels at the end of a tragedy.']],
    'Soliloquies and asides': [['Define a soliloquy.', 'A speech in which a character alone on stage reveals their thoughts to the audience.'], ['Give an example of an aside in Act 1.', '“Glamis, and Thane of Cawdor: / The greatest is behind.”']],
    'Imagery of blood, darkness and sleep': [['What does blood symbolise in Macbeth?', 'At first honour in battle, then guilt and murder.'], ['Give a quotation linking Macbeth to the loss of sleep.', '“Macbeth does murder sleep.”']],
    'Dramatic irony': [['Give an example of dramatic irony in Act 1.', 'Duncan says “There’s no art / To find the mind’s construction in the face” as Macbeth enters.']],
    'Structure': [['How is Macbeth structured?', 'Five acts following a tragic arc: rise, the turning point of the murder, decline and death.']],
  });
  C('acc', {
    'Stave 1': [['What does Scrooge say to the charity collectors?', '“Are there no prisons?… And the Union workhouses?”'], ['What does Marley’s ghost wear?', 'A chain “made of cash-boxes, keys, padlocks, ledgers” — forged by his greed in life.'], ['What does Marley say about business?', '“Mankind was my business.”']],
    'Stave 2': [['What does the Ghost of Christmas Past show Scrooge first?', 'Himself as a lonely boy at school over Christmas.'], ['Why does Belle end her engagement to Scrooge?', 'He loves money more: “another idol has displaced me… a golden one.”'], ['Who was Fan?', 'Scrooge’s sister, who brought him home from school; Fred’s mother.']],
    'Stave 3': [['What does Scrooge see at the Cratchits’ house?', 'A poor but happy family Christmas; Tiny Tim is ill.'], ['What does the Ghost of Christmas Present reveal under his robe?', 'Two children, Ignorance and Want.'], ['What does the Ghost say to throw Scrooge’s words back at him?', '“Are there no prisons?… Are there no workhouses?”']],
    'Stave 4': [['What does the Ghost of Christmas Yet to Come show?', 'People stealing from and mocking a dead man (Scrooge), Tiny Tim’s death, and Scrooge’s grave.'], ['What does Scrooge promise at his grave?', '“I will honour Christmas in my heart, and try to keep it all the year.”']],
    'Stave 5': [['What does Scrooge do first on Christmas morning?', 'Sends a prize turkey to the Cratchits.'], ['How does Dickens describe the changed Scrooge?', '“As good a friend, as good a master, and as good a man, as the good old city knew.”'], ['What does Scrooge become to Tiny Tim?', '“A second father.”']],
  });
  C('acc', {
    'Scrooge': [['Give a simile describing Scrooge in Stave 1.', '“Solitary as an oyster.”'], ['Give the list describing Scrooge’s greed.', '“A squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner!”'], ['Give a quotation showing Scrooge’s joy in Stave 5.', '“I am as light as a feather, I am as happy as an angel, I am as merry as a schoolboy.”']],
    'Bob Cratchit': [['How does Dickens present Bob Cratchit?', 'Poor, overworked and underpaid, but loving, cheerful and forgiving; he toasts Scrooge as “the Founder of the Feast”.']],
    'Tiny Tim': [['What does Tiny Tim say at the end of Stave 3 and the novella?', '“God bless Us, Every One!”'], ['What is Tiny Tim’s purpose?', 'To show the suffering of the innocent poor and to make Scrooge (and readers) feel compassion.']],
    'Fred': [['How does Fred respond to Scrooge’s rudeness?', 'With kindness; he keeps inviting him for Christmas dinner.'], ['What does Fred say about Christmas?', 'It is a time when people “open their shut-up hearts freely”.']],
    'Jacob Marley': [['What is Marley’s purpose?', 'To warn Scrooge of his fate and announce the three spirits.']],
    'Ghost of Christmas Past': [['How is the Ghost of Christmas Past described?', 'Like a child and an old man at once, with light shining from its head.']],
    'Ghost of Christmas Present': [['How is the Ghost of Christmas Present described?', 'A jolly giant in a green robe, surrounded by a feast; like Father Christmas.']],
    'Ghost of Christmas Yet to Come': [['How is the last spirit described?', 'A silent phantom in a black garment; only its hand is visible — like the Grim Reaper.']],
    'Fezziwig': [['What is Fezziwig’s role?', 'A kind, generous employer who throws a Christmas party — a contrast to Scrooge as an employer.']],
    'Belle': [['What does Belle say has replaced her?', '“A golden one” — an idol of money.']],
    'Ignorance and Want': [['What does the Ghost warn about the boy (Ignorance)?', '“Beware this boy, for on his brow I see that written which is Doom.”']],
  });
  C('acc', {
    'Redemption and transformation': [['Why is Scrooge’s redemption believable?', 'Dickens shows his past (why he became greedy) and gradual change through the staves.']],
    'Social responsibility': [['What is Dickens’s message about social responsibility?', 'The rich have a duty to help the poor; ignoring them causes suffering.']],
    'Poverty and greed': [['Which quotation from Scrooge echoes Malthus?', '“If they would rather die… they had better do it, and decrease the surplus population.”']],
    'Family': [['How does Dickens present family?', 'As a source of love and happiness, e.g. the Cratchits and Fred’s party.']],
    'The Christmas spirit': [['What does the Christmas spirit stand for in the novella?', 'Generosity, kindness, family and goodwill to others.']],
    'Time': [['How is time important in A Christmas Carol?', 'The three spirits show past, present and future; Scrooge is given time to change before it is too late.']],
    'Victorian England': [['When was A Christmas Carol published?', '1843.']],
    'The Poor Law and workhouses': [['What did the 1834 Poor Law Amendment Act do?', 'Forced poor people needing help into harsh workhouses.']],
    'Dickens’s life and views': [['What happened to Dickens as a child?', 'His father was imprisoned for debt and Dickens worked in a blacking factory at 12.'], ['Which report inspired A Christmas Carol?', 'A 1843 government report on child labour (Children’s Employment Commission).']],
    'Malthus and population': [['Who was Thomas Malthus?', 'An economist who argued population would outgrow food supply, so helping the poor was pointless.']],
    'The Industrial Revolution': [['How did the Industrial Revolution affect cities like London?', 'Rapid growth, overcrowded slums, pollution and poverty.']],
    'Novella structure': [['Why are the chapters called staves?', 'A stave is a verse of a song or carol, matching the title.'], ['How many staves are there?', 'Five.']],
    'The narrator': [['How does Dickens use the narrator?', 'A chatty, intrusive narrator who addresses the reader directly, guiding their response.']],
    'Symbolism and allegory': [['Why is A Christmas Carol an allegory?', 'Characters and events represent moral ideas, e.g. Ignorance and Want represent social problems.']],
    'Setting and pathetic fallacy': [['How is weather used in Stave 1?', 'Fog and cold reflect Scrooge’s cold heart.']],
    'Dickens’s language': [['Give an example of a cold metaphor about Scrooge.', '“The cold within him froze his old features.”']],
  });
  C('aic', {
    'Act 1': [['When and where is the play set?', 'Spring 1912, the Birlings’ dining room in Brumley.'], ['What is the family celebrating?', 'Sheila’s engagement to Gerald Croft.'], ['What does Birling say about the Titanic?', 'He boasts that it cannot sink, days before it does.'], ['Who is first questioned by the Inspector?', 'Mr Birling, who sacked Eva Smith for leading a strike for higher wages.']],
    'Act 2': [['What does Gerald admit in Act 2?', 'He had an affair with Daisy Renton (Eva) in spring 1911.'], ['Why did Mrs Birling refuse Eva help?', 'Eva called herself “Mrs Birling”, and Mrs Birling did not believe her story that she had refused stolen money.'], ['Who does Mrs Birling blame for Eva’s death?', 'The father of the child — not realising it is Eric.']],
    'Act 3': [['What did Eric do to Eva?', 'Forced himself on her, made her pregnant and stole money from his father to support her.'], ['What is the Inspector’s final warning?', 'If people do not learn to take responsibility for each other, they will learn it through war and terrible suffering: a hint at the two world wars to come.']],
    'The ending': [['What do the family discover after the Inspector leaves?', 'There is no Inspector Goole on the force and no girl died in the infirmary.'], ['What is the final twist?', 'A phone call says a girl has just died and a police inspector is on his way.']],
  });
  C('aic', {
    'Inspector Goole': [['What is the Inspector’s central message?', 'That everyone in society is connected, like parts of one body, so we are all responsible for each other.'], ['How do the stage directions describe the Inspector’s effect?', 'He need not be big, but he gives an impression of great weight, solidity and purpose.'], ['What might the Inspector’s name suggest?', '“Goole” sounds like “ghoul”, a ghost or spirit.']],
    'Arthur Birling': [['How does Birling describe himself?', 'As a tough, practical businessman with no time for idealism.'], ['What is Birling’s view of community?', 'Every man should look after himself and his own family, not society: the opposite of the Inspector’s message.']],
    'Sybil Birling': [['How is Mrs Birling described in the stage directions?', 'As a rather cold woman who is socially above her husband.'], ['How does Mrs Birling show her class prejudice?', 'She speaks scornfully of working-class girls as a group and assumes Eva could not have fine feelings.']],
    'Sheila Birling': [['Why did Sheila have Eva sacked from Milwards?', 'She was jealous that a dress suited Eva better, and Eva smiled.'], ['How does Sheila show she has learned?', 'She promises she will never treat anybody like that again.'], ['How does Sheila challenge her parents at the end?', 'She accuses them of pretending nothing has changed, now that the Inspector may be a hoax.']],
    'Eric Birling': [['How is Eric presented at the start?', 'Awkward, half shy and half assertive, and already drinking too much.'], ['What does Eric accuse his mother of?', 'Killing Eva and his child, her own grandchild, by refusing help.']],
    'Gerald Croft': [['How did Gerald meet Daisy Renton?', 'At the Palace Bar, where he rescued her from Alderman Meggarty.'], ['How does Gerald behave at the end?', 'He tries to prove the Inspector was a hoax, siding with the older Birlings.']],
    'Eva Smith (Daisy Renton)': [['What does Eva represent?', 'The exploited working class: the Inspector says there are millions of Eva Smiths and John Smiths.'], ['How did Eva die?', 'She swallowed disinfectant and died in the infirmary.']],
    'Edna': [['Who is Edna?', 'The Birlings’ maid — a reminder of the working class they rely on.']],
  });
  C('aic', {
    'Social responsibility': [['What is Priestley’s main message?', 'We are all responsible for each other; society should look after its most vulnerable.']],
    'Class': [['How does Priestley present class?', 'The upper classes exploit and look down on the working class, e.g. Mrs Birling’s scorn for working-class girls.']],
    'Age and generations': [['How do the younger and older generations differ at the end?', 'Sheila and Eric accept responsibility; Mr and Mrs Birling refuse to change.']],
    'Gender': [['How does Priestley present gender?', 'Women are treated as objects or as less capable; Eva is exploited by men, and Sheila becomes more independent.']],
    'Guilt and blame': [['Who accepts guilt and who denies it?', 'Sheila and Eric accept it; Gerald partly; Mr and Mrs Birling deny it.']],
    'Power': [['How does Priestley present power?', 'The powerful (the Birlings and Gerald) misuse their power over the powerless (Eva).']],
    'The 1912 setting': [['Why did Priestley set the play in 1912?', 'Before the Titanic sank and the First World War — letting the audience see the Birlings’ arrogance through dramatic irony.']],
    'The 1945 audience': [['Why is 1945 important to the play?', 'It was first performed in 1945 (Moscow) and 1946 (London), as Britain voted Labour and planned the welfare state.']],
    'Priestley’s socialism': [['What was Priestley’s political view?', 'Socialist: he helped found the Common Wealth Party (1942) and supported the welfare state.']],
    'The Titanic and the World Wars': [['Why is Birling’s boast about the Titanic ironic?', 'The audience knows the Titanic sank in April 1912.'], ['What does Birling say about war?', 'He says war is impossible — the audience had lived through two world wars.']],
    'Women’s rights': [['When did women first get the vote in the UK?', '1918 (some women over 30); equal voting in 1928.']],
    'The well-made play': [['What is a well-made play?', 'A tightly structured play with a single setting, rising tension and a final twist.']],
    'Dramatic irony': [['Give an example of dramatic irony in Act 1.', 'Birling says the Titanic cannot sink, and that war will not happen.'], ['Give an example of dramatic irony in Act 2.', 'Mrs Birling demands the father be punished, not knowing it is Eric.']],
    'Stage directions and lighting': [['How does the lighting change when the Inspector arrives?', 'From soft, warm and cosy to brighter and harder.'], ['What do the Inspector’s arrivals and exits create?', 'Tension: e.g. the doorbell rings sharply as Birling says a man must look after himself.']],
    'The Inspector as Priestley’s voice': [['How is the Inspector a mouthpiece for Priestley?', 'He delivers Priestley’s socialist message of collective responsibility directly to the audience.']],
    'Structure and cliffhangers': [['How does Act 1 end?', 'The Inspector returns and asks a one-word question after Gerald reacts to the name Daisy Renton.'], ['What is the effect of the cyclical ending?', 'The Birlings must face the story again, showing they cannot escape responsibility.']],
  });
  C('pc', {
    'Ozymandias': [['Who wrote Ozymandias and when?', 'Percy Bysshe Shelley, 1818.'], ['What is the key message of Ozymandias?', 'Human power is temporary; time and nature destroy it.'], ['Give the inscription on the pedestal.', '“My name is Ozymandias, King of Kings; / Look on my Works, ye Mighty, and despair!”']],
    'London': [['Who wrote London?', 'William Blake (1794), in Songs of Experience.'], ['Give a quotation from London about oppression.', '“The mind-forg’d manacles I hear.”'], ['What does “charter’d” suggest?', 'Everything is owned and controlled, even the River Thames.']],
    'Extract from The Prelude': [['Who wrote The Prelude?', 'William Wordsworth.'], ['What happens in the extract?', 'The speaker steals a boat and rows out; a huge mountain peak appears to rise up, frightening him.'], ['Give a quotation showing nature’s power.', '“A huge peak, black and huge, / As if with voluntary power instinct.”']],
    'My Last Duchess': [['Who wrote My Last Duchess?', 'Robert Browning (1842).'], ['What form is My Last Duchess?', 'A dramatic monologue in rhyming couplets (iambic pentameter) with enjambment.'], ['Give the line suggesting the Duke had his wife killed.', '“I gave commands; / Then all smiles stopped together.”']],
    'The Charge of the Light Brigade': [['Who wrote The Charge of the Light Brigade?', 'Alfred, Lord Tennyson (1854), as Poet Laureate.'], ['Which war does the poem describe?', 'The Crimean War — the Battle of Balaclava.'], ['Give a quotation about obedience.', '“Theirs not to reason why, / Theirs but to do and die.”']],
    'Exposure': [['Who wrote Exposure?', 'Wilfred Owen (written in WW1, published 1920).'], ['What is the enemy in Exposure?', 'The weather: “merciless iced east winds that knive us.”'], ['Give the repeated refrain.', '“But nothing happens.”']],
    'Storm on the Island': [['Who wrote Storm on the Island?', 'Seamus Heaney (1966).'], ['What might the storm symbolise?', 'Nature’s power, or the Troubles in Northern Ireland.'], ['How does Storm on the Island end?', 'With the paradox that what the islanders fear is a huge nothing: the invisible air.']],
    'Bayonet Charge': [['Who wrote Bayonet Charge?', 'Ted Hughes (1957).'], ['How does Bayonet Charge begin?', 'In medias res: the soldier suddenly finds himself already running.'], ['Which simile shows the soldier’s confusion?', 'He is like a man who has jumped up in the dark and runs without knowing why.']],
    'Remains': [['Who wrote Remains?', 'Simon Armitage (2008), based on interviews with soldiers.'], ['How does the ending of Remains show the soldier’s guilt?', 'He feels the dead looter’s life is in his own hands; the swearword “bloody” is also literal blood.'], ['What is the effect of the colloquial language?', 'It makes the speaker sound like a real soldier talking.']],
    'Poppies': [['Who wrote Poppies?', 'Jane Weir (2009).'], ['Who is the speaker of Poppies?', 'A mother whose son has left for war.'], ['How does Poppies show the mother’s loss?', 'She longs to touch her son’s face as she did when he was little, but holds back.']],
    'War Photographer': [['Who wrote War Photographer?', 'Carol Ann Duffy (1985).'], ['How is the darkroom presented?', 'Like a church, with the photographer as a priest about to say Mass: his work is a solemn ritual.'], ['What is the message about the public?', 'Readers are moved to tears only briefly, between their bath and drinks before lunch, then forget.']],
    'Tissue': [['Who wrote Tissue?', 'Imtiaz Dharker (2006).'], ['What does paper represent in Tissue?', 'Human life and power, which are fragile and temporary.']],
    'The Émigrée': [['Who wrote The Émigrée?', 'Carol Rumens (1993).'], ['How does the speaker remember her city?', 'As full of sunlight, idealised by childhood memory.']],
    'Checking Out Me History': [['Who wrote Checking Out Me History?', 'John Agard (2007).'], ['What is the poem about?', 'Being taught only white British history; the speaker reclaims Caribbean and Black figures, e.g. Toussaint L’Ouverture and Mary Seacole.'], ['How does the poem end?', 'The speaker says he is carving out his own identity, in Caribbean dialect.']],
    'Kamikaze': [['Who wrote Kamikaze?', 'Beatrice Garland (2013).'], ['Why did the pilot turn back?', 'He saw the beauty of the sea and fish and remembered his childhood.'], ['How was the pilot treated after returning?', 'His family shunned him, so he must have wondered which was the better way to die.']],
  });
  C('pc', {
    'Power of humans': [['Which poems explore the power of humans?', 'Ozymandias, London, My Last Duchess, Tissue, Checking Out Me History.']],
    'Power of nature': [['Which poems explore the power of nature?', 'Extract from The Prelude, Storm on the Island, Exposure, Ozymandias.']],
    'Effects of conflict': [['Which poems show the psychological effects of conflict?', 'Remains, War Photographer, Poppies, Kamikaze.']],
    'Reality of war': [['Which poems show the reality of war?', 'Exposure, Bayonet Charge, Remains, The Charge of the Light Brigade.']],
    'Memory': [['Which poems focus on memory?', 'Remains, Poppies, The Émigrée, Kamikaze, The Prelude.']],
    'Identity': [['Which poems explore identity?', 'Checking Out Me History, The Émigrée, Kamikaze, Tissue.']],
    'Loss and absence': [['Which poems explore loss?', 'Poppies, Kamikaze, War Photographer, The Émigrée.']],
    'Choosing a poem to compare': [['How should you choose a poem to compare?', 'Pick one with a clear link to the theme in the question that you know well, with useful similarities and differences in methods.']],
  });
  C('unseen', {
    'Reading an unseen poem': [['What should you do first with an unseen poem?', 'Read it twice: first for the overall meaning, then for methods, annotating key words.']],
    'The 24-mark question': [['How long should you spend on the 24-mark unseen question?', 'About 30 minutes.']],
    'The 8-mark comparison': [['What does the 8-mark comparison assess?', 'AO2 only: comparing the methods both poets use.'], ['How long should you spend on the 8-mark comparison?', 'About 15 minutes.']],
  });
})();
