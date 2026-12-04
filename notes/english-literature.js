/* The Orchard: English Literature notes (AQA GCSE English Literature 8702).
   Set texts: Macbeth, A Christmas Carol, An Inspector Calls, Power and Conflict poetry, plus unseen poetry.
   This file is the single source for these notes: app.js starts each NOTES entry empty and
   applyExtraNotes() fills it from here. Each subtopic has a summary (s), key points (p), sections such as
   key moments and methods, a model sentence, an exam-style question with what the examiner rewards, common mistakes,
   diagrams (figs, drawn in notes/figs-english-literature.js) and a Grade 9 tip. An Inspector Calls and post-1900 poems are
   paraphrased rather than quoted, as they are still in copyright. Hand-written flashcards are in
   notes/cards-english-literature.js. */
(function () {
  const add = (topic, notes) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes });

  /* ============ Macbeth ============ */
  add('macbeth', {

    /* ---- Plot ---- */
    'Act 1': {
      s: 'The Witches plant the idea and Lady Macbeth turns it into a plan. By the end of the act Macbeth has agreed to murder a king.',
      p: [
        '<b>1.1–1.3:</b> the Witches hail the victorious Macbeth as Thane of Glamis, Thane of Cawdor and future king, and tell Banquo his sons will be kings. Cawdor is confirmed at once, so the rest seems possible.',
        '<b>1.4:</b> Duncan names Malcolm his heir, an obstacle that makes Macbeth hide his “black and deep desires”.',
        '<b>1.5:</b> Lady Macbeth reads his letter, fears his kindness and calls on spirits to “unsex” her.',
        '<b>1.7:</b> Macbeth’s soliloquy lists every reason not to kill Duncan; Lady Macbeth attacks his manhood until he agrees.',
      ],
      more: [
        ['Scene by scene', [
          '<b>1.1:</b> thunder, lightning and three Witches on a heath. In just twelve lines the paradox “Fair is foul” sets the tone.',
          '<b>1.2:</b> a bleeding Captain reports Macbeth’s savage bravery against the rebel Macdonwald and the Norwegians. The Thane of Cawdor is a traitor and will be executed.',
          '<b>1.3:</b> the Witches greet Macbeth and Banquo. Macbeth is “rapt”; Ross brings the Cawdor title; Macbeth’s aside admits to “horrible imaginings” of murder.',
          '<b>1.4:</b> Duncan regrets trusting Cawdor, then embraces Macbeth and names Malcolm his heir.',
          '<b>1.5:</b> Lady Macbeth reads the letter, calls on spirits and greets Macbeth with a plan.',
          '<b>1.6:</b> Duncan arrives at Inverness praising its sweet air: dramatic irony.',
          '<b>1.7:</b> Macbeth decides “We will proceed no further in this business”, then is talked back into it.',
        ]],
        ['Why it matters', [
          'Macbeth’s first reaction to the prophecy is fear, not joy (Banquo asks why he starts), suggesting the idea of murder was already in his mind.',
          'Cawdor’s treason foreshadows Macbeth’s: the new Cawdor will betray Duncan too.',
          'Act 1 is the only act where Macbeth genuinely weighs morality. After this he acts first and thinks later.',
        ]],
        ['Model sentence', [
          'Shakespeare deliberately blurs the source of Macbeth’s corruption in Act 1: the Witches only name the crown, yet his immediate “horrible imaginings” reveal that the prophecy unlocks a desire rather than creating one.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.7, “If it were done when ’tis done”), how does Shakespeare present Macbeth’s ambition? Write about: how Shakespeare presents Macbeth’s ambition in this extract; how Shakespeare presents Macbeth’s ambition in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: an argument that runs through the essay, e.g. Macbeth knows the murder is wrong, so his ambition is a choice, not fate',
          '✓ AO2: the soliloquy shows his divided mind; the horse metaphor of “vaulting ambition” that “o’erleaps itself”',
          '✓ AO3: regicide as a sin under the Divine Right of Kings; Duncan as his king, kinsman and guest',
          '✓ Whole play: link to the dagger (2.1), “I am in blood / Stepped in so far” (3.4) and the empty “Tomorrow” soliloquy (5.5)',
        ]],
        ['Common mistakes', [
          'Retelling the scenes in order instead of analysing how Shakespeare builds the temptation.',
        ]],
      ],
      figs: [
        ['', 'e-mac-timeline', 'The play act by act.'],
      ],
      g9: 'Responsibility is deliberately split three ways: the Witches tempt, Macbeth already desires, and Lady Macbeth persuades. Shakespeare never lets us blame a single cause, which is what makes Macbeth tragic rather than simply evil.',
    },
    'Act 2': {
      s: 'The murder happens offstage. What we see is its immediate psychological cost.',
      p: [
        '<b>2.1:</b> the dagger hallucination shows Macbeth’s mind is divided before he acts.',
        '<b>2.2:</b> after killing Duncan he cannot say “Amen”, hears a voice cry that he has murdered sleep, and is horrified by his bloody hands. Lady Macbeth returns the daggers and dismisses his fear.',
        '<b>2.3:</b> the Porter imagines himself keeper of hell’s gate; Macduff discovers the body; Macbeth kills the guards; Malcolm and Donalbain flee.',
        '<b>2.4:</b> nature is disordered (darkness by day, Duncan’s horses eat each other) and Macbeth goes to be crowned.',
      ],
      more: [
        ['Scene by scene', [
          '<b>2.1:</b> Banquo cannot sleep and admits to “cursed thoughts”. Macbeth lies that he does not think of the Witches. Alone, he sees the dagger, then hears the bell, a knell that “summons thee to heaven or to hell”.',
          '<b>2.2:</b> Lady Macbeth, emboldened by drink, says she would have killed Duncan herself had he not resembled her father as he slept. Macbeth returns still holding the daggers; she takes them back and stains her own hands.',
          '<b>2.3:</b> the Porter scene; Lennox describes an unnatural night; Macduff discovers the murder (“O horror, horror, horror!”); Macbeth kills the grooms and justifies it in elaborate language; Lady Macbeth faints.',
          '<b>2.4:</b> Ross and an Old Man describe unnatural events; suspicion falls on the fled princes; Macbeth goes to Scone to be crowned, and Macduff pointedly stays away.',
        ]],
        ['Key details to use', [
          'Lady Macbeth could not kill Duncan because he looked like her father: her first crack, and proof that her conscience exists.',
          'Macbeth’s ornate description of the body (“His silver skin laced with his golden blood”) sounds rehearsed, unlike Macduff’s raw horror.',
          'Her faint may be genuine shock or a clever distraction: an ideal place to offer two interpretations.',
          'Macduff’s refusal to go to Scone is his first act of resistance.',
        ]],
        ['Model sentence', [
          'By keeping the regicide offstage, Shakespeare relocates the violence to Macbeth’s mind, so the audience witnesses not the act of murder but the instant birth of guilt.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.2, just after the murder), how does Shakespeare present guilt? Write about: how Shakespeare presents guilt in this extract; how Shakespeare presents guilt in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: guilt arrives at once and never leaves Macbeth',
          '✓ AO2: hyperbole of “Neptune’s ocean”; short, broken lines; the knocking as a sound effect',
          '✓ AO3: regicide as a sin against God; a Jacobean audience expected divine punishment',
          '✓ Whole play: compare Lady Macbeth’s “A little water clears us of this deed” with her sleepwalking in 5.1',
        ]],
        ['Common mistakes', [
          'Forgetting that the murder happens offstage: write about why Shakespeare chose that.',
        ]],
      ],
      figs: [
        ['', 'e-mac-timeline', ''],
      ],
      g9: 'Placing the murder offstage turns the drama inward: the real horror is Macbeth’s conscience. The Porter recasts Inverness as hell, so the comedy darkens the tragedy rather than relieving it.',
    },
    'Act 3': {
      s: 'King at last, Macbeth is more anxious than ever, and murder becomes his answer to every fear.',
      p: [
        '<b>3.1:</b> Banquo suspects him. Macbeth fears Banquo’s noble nature and hires murderers, persuading them just as Lady Macbeth once persuaded him.',
        '<b>3.2:</b> he keeps the plan from his wife and admits his mind is “full of scorpions”.',
        '<b>3.3:</b> Banquo is killed but Fleance escapes, so the prophecy for Banquo’s line survives.',
        '<b>3.4:</b> Banquo’s ghost at the banquet exposes Macbeth in public while Lady Macbeth covers for him. He resolves to return to the Witches, “in blood / Stepped in so far”.',
      ],
      more: [
        ['Scene by scene', [
          '<b>3.1:</b> Banquo’s soliloquy voices suspicion. Macbeth casually asks about his ride and whether Fleance goes too. His soliloquy calls his crown “fruitless” and his sceptre “barren”; he then manipulates the murderers by questioning their manhood.',
          '<b>3.2:</b> Lady Macbeth admits “Nought’s had, all’s spent, / Where our desire is got without content.” Macbeth envies the dead Duncan, who now sleeps well, and calls on night to “scarf up the tender eye of pitiful day”.',
          '<b>3.3:</b> a third murderer joins. Banquo is killed, urging Fleance to flee.',
          '<b>3.4:</b> Macbeth hears Fleance escaped (“Then comes my fit again”). The ghost sits in his place twice and the feast breaks up “with most admired disorder”.',
          '<b>3.5–3.6:</b> Hecate scolds the Witches; Lennox speaks with heavy irony about Macbeth; we learn Macduff has gone to England.',
        ]],
        ['Key details to use', [
          'Macbeth uses Lady Macbeth’s own method, attacking manhood, on the murderers: he has absorbed her influence.',
          '“Fruitless crown” and “barren sceptre” show his obsession with heirs: he has murdered for Banquo’s children.',
          'The ghost sits in Macbeth’s seat, a visual symbol that he has taken a place that is not his.',
          'Lennox’s sarcasm in 3.6 shows Scotland’s nobles turning against their king.',
        ]],
        ['Model sentence', [
          'The banquet scene stages the collapse of Macbeth’s kingship in miniature: hospitality, the very bond he violated by killing his guest, disintegrates in front of the whole court.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (3.4, the banquet), how does Shakespeare present Macbeth as a king? Write about: how Shakespeare presents Macbeth as a king in this extract; how Shakespeare presents Macbeth as a king in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the banquet shows his rule falling apart in public',
          '✓ AO2: the ghost in his seat; his broken commands; Lady Macbeth’s attempts to cover for him',
          '✓ AO3: a good king brings order and hospitality; Macbeth brings disorder',
          '✓ Whole play: contrast Duncan’s generosity in Act 1 and Malcolm’s order in Act 5',
        ]],
        ['Common mistakes', [
          'Treating Banquo’s ghost as definitely real or definitely imagined: explore both readings.',
        ]],
      ],
      figs: [
        ['', 'e-mac-arc', 'The turning point: Macbeth takes control as Lady Macbeth loses it.'],
      ],
      g9: 'The marriage reverses: Macbeth now plots alone and Lady Macbeth is sidelined. The banquet, a symbol of order and hospitality, collapses into chaos, a staged picture of Scotland under his rule.',
    },
    'Act 4': {
      s: 'Macbeth seeks out the Witches and acts on their words with reckless cruelty, while opposition gathers in England.',
      p: [
        '<b>4.1:</b> three apparitions: an armed head (beware Macduff), a bloody child (no one born of woman can harm him) and a crowned child holding a tree (he is safe until Birnam Wood comes to Dunsinane). Then a line of eight kings descended from Banquo.',
        'He orders the slaughter of Macduff’s family, violence with no strategic purpose.',
        '<b>4.2:</b> Lady Macduff and her son are murdered, an innocent domestic scene destroyed.',
        '<b>4.3:</b> in England, Malcolm tests Macduff by pretending to be wicked. Macduff learns his family is dead and insists he must “feel it as a man”.',
      ],
      more: [
        ['Scene by scene', [
          '<b>4.1:</b> the Witches’ cauldron (“Double, double toil and trouble”). Macbeth demands answers; the apparitions appear; then a show of eight kings with Banquo smiling. Learning Macduff has fled, he resolves to act on impulse: “The very firstlings of my heart shall be / The firstlings of my hand.”',
          '<b>4.2:</b> Lady Macduff calls her absent husband a traitor; her son’s quick wit makes his murder more pitiful; a messenger warns her too late.',
          '<b>4.3:</b> Malcolm tests Macduff by claiming lust, greed and every vice. Macduff despairs for Scotland, proving his honesty. Ross brings the news; Macduff asks “All my pretty ones?” and vows revenge.',
        ]],
        ['Key details to use', [
          '“Firstlings of my heart” means Macbeth has stopped thinking at all: a total reversal of the deliberation in 1.7.',
          'The murder of a child is the play’s most shocking act and removes any remaining sympathy for Macbeth.',
          'Edward the Confessor cures the sick by touch: a holy king set against Macbeth, the diseased ruler of a sick country.',
          'Macduff’s grief is shown openly, establishing a new model of masculinity.',
        ]],
        ['Model sentence', [
          'Shakespeare makes the slaughter of Macduff’s family deliberately purposeless: once Macbeth’s violence no longer serves even his ambition, he is revealed as a tyrant, and the play’s moral balance tips decisively against him.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (4.1, the apparitions), how does Shakespeare present the supernatural? Write about: how Shakespeare presents the supernatural in this extract; how Shakespeare presents the supernatural in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: Macbeth now seeks the Witches out; they no longer need to tempt him',
          '✓ AO2: the apparitions’ riddling half-truths (equivocation); the chant “Double, double toil and trouble”',
          '✓ AO3: James I’s Daemonologie and the Jacobean fear of witches',
          '✓ Whole play: compare 1.3, where the Witches approach him',
        ]],
        ['Common mistakes', [
          'Ignoring the murder of Macduff’s family, the point where the audience loses sympathy for Macbeth.',
        ]],
      ],
      g9: 'The Macduff murders mark Macbeth’s shift from ambitious killer to tyrant: he no longer kills to gain but to feel safe. The England scene defines good kingship by contrast, with Edward the Confessor healing the sick while Macbeth poisons his country.',
    },
    'Act 5': {
      s: 'Guilt destroys Lady Macbeth and fate catches up with Macbeth, who fights on to the end.',
      p: [
        '<b>5.1:</b> Lady Macbeth sleepwalks, trying to wash away imaginary blood, now speaking in broken prose.',
        '<b>5.2–5.4:</b> the thanes desert him; Malcolm’s soldiers cut branches from Birnam Wood as camouflage.',
        '<b>5.5:</b> news of Lady Macbeth’s death prompts the nihilistic “Tomorrow” soliloquy; then the wood appears to move.',
        '<b>5.8:</b> Macduff reveals he was “untimely ripped” from his mother. Macbeth fights anyway and is killed. Malcolm is hailed king.',
      ],
      more: [
        ['Scene by scene', [
          '<b>5.1:</b> a Doctor and Gentlewoman watch Lady Macbeth sleepwalk, washing her hands and reliving the murders. The Doctor says she needs a priest more than a physician.',
          '<b>5.2:</b> Scottish rebels gather; Macbeth is called mad, his title an ill-fitting robe.',
          '<b>5.3:</b> Macbeth insults a servant, says he has lived long enough and asks the Doctor to “minister to a mind diseased”.',
          '<b>5.4:</b> Malcolm orders soldiers to cut boughs from Birnam Wood.',
          '<b>5.5:</b> a cry of women; Macbeth has “almost forgot the taste of fears”; Seyton reports the queen is dead; “Tomorrow”; the wood moves.',
          '<b>5.6–5.8:</b> Macbeth kills young Siward; Macduff confronts him; Macbeth at first refuses to fight, then chooses to die fighting; Macduff brings his head; Malcolm makes the thanes earls.',
        ]],
        ['Key details to use', [
          'The Doctor’s view that she needs divine help, not medicine, frames guilt as a spiritual sickness.',
          'Macbeth no longer reacts to a scream: terror itself has become familiar.',
          'His refusal to yield and “kiss the ground before young Malcolm’s feet” revives a flicker of the warrior from Act 1.',
          'Malcolm creating earls signals a new, English-style order replacing the old Scottish one.',
        ]],
        ['Model sentence', [
          'In Act 5 Shakespeare grants Macbeth a final, terrible clarity: stripped of fear, love and meaning, he still chooses to fight, so the audience mourns the brave soldier of Act 1 even as it accepts his death as just.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (5.1, the sleepwalking scene), how does Shakespeare present Lady Macbeth’s guilt? Write about: how Shakespeare presents Lady Macbeth’s guilt in this extract; how Shakespeare presents Lady Macbeth’s guilt in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the woman who called for cruelty is destroyed by her conscience',
          '✓ AO2: her switch from verse to prose; repeated hand-washing; “Out, damned spot!”',
          '✓ AO3: Jacobean beliefs about women, sin and the soul',
          '✓ Whole play: echoes of 1.5 (“unsex me here”) and 2.2 (“A little water…”)',
        ]],
        ['Common mistakes', [
          'Saying Macbeth just “gives up”: he fights on bravely, which keeps him tragic.',
        ]],
      ],
      figs: [
        ['', 'e-mac-arc', ''],
      ],
      g9: 'Malcolm’s final verdict, “dead butcher” and “fiend-like queen”, is political. The audience has seen far more: a man of imagination and conscience who chose evil. That gap between the official story and our experience produces the pity and fear Aristotle called catharsis.',
    },

    /* ---- Characters ---- */
    'Macbeth': {
      s: 'A brave warrior who becomes a murderous tyrant, yet never stops understanding what he has lost.',
      p: [
        '<b>Act 1:</b> praised as “brave Macbeth”; tempted, hesitant and aware the murder is wrong.',
        '<b>Act 2:</b> overwhelmed by guilt and hallucination.',
        '<b>Act 3:</b> paranoid; arranges Banquo’s murder alone; haunted at the banquet.',
        '<b>Act 4:</b> reckless and cruel; slaughters Macduff’s family.',
        '<b>Act 5:</b> numb and nihilistic, yet dies fighting.',
        'Key methods: soliloquies, imagery of blood, sleep and clothing, and a shrinking emotional range.',
      ],
      more: [
        ['Key relationships', [
          '<b>Lady Macbeth:</b> partners in Act 1 (“my dearest partner of greatness”), divided by Act 3, distant by Act 5, when her death barely moves him.',
          '<b>Banquo:</b> friend turned rival; Macbeth fears his “royalty of nature” and envies his heirs.',
          '<b>The Witches:</b> tempted in Act 1, demanding in Act 4, betrayed in Act 5.',
          '<b>Macduff:</b> his nemesis and moral opposite.',
        ]],
        ['How he is presented', [
          'His language moves from complex, self-questioning verse to short, brutal commands.',
          'Increasingly isolated: by Act 5 he has no wife, no friends and no willing followers.',
          'His imagination makes him both poetic and unstable: he sees daggers and ghosts others cannot.',
        ]],
        ['Interpretations', [
          '<b>Victim:</b> manipulated by the Witches and his wife.',
          '<b>Villain:</b> his ambition was there from the start, and his later crimes are entirely his own.',
          '<b>Tragic hero:</b> a great man destroyed by one flaw, who finally recognises his fall.',
        ]],
        ['Model sentence', [
          'Shakespeare charts Macbeth’s moral decline through his language: the anguished, conditional “If it were done” of Act 1 hardens into the brutal certainty that “The very firstlings of my heart shall be / The firstlings of my hand.”',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.2, the Captain’s report), how does Shakespeare present Macbeth as a tragic hero? Write about: how Shakespeare presents Macbeth as a tragic hero in this extract; how Shakespeare presents Macbeth as a tragic hero in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: he begins “brave” and noble, so his fall is tragic, not just evil',
          '✓ AO2: violent battle imagery that is praised at first and becomes murder later',
          '✓ AO3: Aristotle’s tragic hero and hamartia (his ambition)',
          '✓ Whole play: “dead butcher” (5.8) shows how far he falls',
        ]],
        ['Common mistakes', [
          'Describing him only as evil: examiners reward the conflict in him.',
        ]],
      ],
      figs: [
        ['', 'e-tragedy', ''],
        ['', 'e-mac-chars', ''],
      ],
      g9: 'Macbeth is tragic because his moral imagination is so vivid: he foresees the pity, judgement and damnation the murder will bring and does it anyway. Shakespeare gives him the play’s richest poetry, so we mourn a fine mind destroying itself.',
    },
    'Lady Macbeth': {
      s: 'The driving force behind the murder, who suppresses her conscience and is eventually broken by it.',
      p: [
        'Calls on spirits to “unsex” her and fill her with cruelty, believing she must reject femininity to act.',
        'Manipulates Macbeth by questioning his masculinity and his love.',
        'Controls the crisis after the murder (“A little water clears us of this deed”).',
        'Excluded from his plans by Act 3; her absence shows he no longer needs her.',
        'In Act 5 she sleepwalks, speaks in prose and dies offstage, implicitly by suicide.',
      ],
      more: [
        ['Her arc', [
          '<b>Act 1:</b> commanding and ruthless, in control of the plan and of her husband.',
          '<b>Act 2:</b> practical and calm, but unable to kill Duncan herself; she faints.',
          '<b>Act 3:</b> queen but unhappy (“Nought’s had, all’s spent”) and excluded by Macbeth.',
          '<b>Act 5:</b> sleepwalking, keeping a light beside her at all times, dead offstage.',
        ]],
        ['How she is presented', [
          'Confident verse full of imperatives in Act 1.',
          'Fractured prose by Act 5: the language of a broken mind.',
          'Reversed darkness imagery: she calls for “thick night” in Act 1 but cannot bear the dark in Act 5.',
        ]],
        ['Interpretations', [
          '<b>Fiend:</b> Malcolm’s label; the driving evil.',
          '<b>Victim:</b> trapped by a society that gives women no power of their own.',
          '<b>Loving wife:</b> everything she does is for Macbeth’s advancement.',
        ]],
        ['Model sentence', [
          'Shakespeare reverses Lady Macbeth’s darkness imagery to expose her collapse: the woman who invoked “thick night” to hide her deeds must now keep a light by her continually, terrified of the very darkness she once summoned.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.5, reading the letter), how does Shakespeare present Lady Macbeth as a powerful woman? Write about: how Shakespeare presents Lady Macbeth as a powerful woman in this extract; how Shakespeare presents Lady Macbeth as a powerful woman in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: her power is real but costs her sanity',
          '✓ AO2: imperatives in “unsex me here”; the innocent flower and serpent image',
          '✓ AO3: women were expected to be obedient and gentle; links to witchcraft',
          '✓ Whole play: from controlling 2.2 to being shut out in 3.2 and broken in 5.1',
        ]],
        ['Common mistakes', [
          'Calling her a “fiend” without exploring the guilt and love Shakespeare also shows.',
        ]],
      ],
      figs: [
        ['', 'e-mac-arc', ''],
      ],
      g9: 'Her power is a performance she cannot sustain; repressed guilt returns through sleep, the very innocence she helped destroy. She can be read as a villain, or as a capable woman whose only route to power ran through her husband in a patriarchal society.',
    },
    'Banquo': {
      s: 'Macbeth’s foil: offered the same temptation, he does not act on it.',
      p: [
        'Warns that the “instruments of darkness” tell truths to trap us.',
        'Admits to “cursed thoughts” in his dreams but asks heaven to restrain them.',
        'Suspects Macbeth (“Thou play’dst most foully for’t”) yet stays silent.',
        'Murdered in Act 3; his ghost exposes Macbeth’s guilt.',
        'His descendants include James I, the play’s royal patron.',
      ],
      more: [
        ['Role in the play', [
          'A foil who shows temptation can be resisted.',
          'A threat to Macbeth, since the prophecy promises his sons the throne.',
          'A ghost who embodies Macbeth’s guilt.',
          'A royal ancestor who flatters James I.',
        ]],
        ['Key moments', [
          '<b>1.3:</b> questions the Witches and warns Macbeth about their truths.',
          '<b>2.1:</b> admits “cursed thoughts” and asks merciful powers to restrain them.',
          '<b>3.1:</b> suspects Macbeth but hopes for his own line.',
          '<b>3.3:</b> dies protecting Fleance, urging him to escape and take revenge.',
        ]],
        ['Model sentence', [
          'Banquo works as Macbeth’s moral control: given the same prophecy, he refuses to act on it, which proves Macbeth’s crimes come from choice rather than fate.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.3, meeting the Witches), how does Shakespeare present Banquo as a contrast to Macbeth? Write about: how Shakespeare presents Banquo as a contrast to Macbeth in this extract; how Shakespeare presents Banquo as a contrast to Macbeth in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: same temptation, different choice: Banquo shows a moral alternative',
          '✓ AO2: his warning about the “instruments of darkness”; his calm questions against Macbeth’s fear',
          '✓ AO3: King James I was said to be descended from Banquo, so Shakespeare flatters him',
          '✓ Whole play: his ghost at the banquet (3.4) and the line of kings (4.1)',
        ]],
        ['Common mistakes', [
          'Forgetting that Banquo also suspects Macbeth and stays silent: he is not perfect.',
        ]],
      ],
      g9: 'In Shakespeare’s source, Holinshed’s Chronicles, Banquo helped kill Duncan; Shakespeare cleans him up to flatter James I. Yet his silence after the murder hints at self-interest, adding ambiguity to the “good” characters.',
    },
    'The Witches': {
      s: 'Supernatural agents of chaos who tempt Macbeth with half-truths.',
      p: [
        'Open the play with paradox: “Fair is foul, and foul is fair”.',
        'Speak in rhyming trochaic tetrameter, unlike the play’s blank verse, which marks them as unnatural.',
        'Their prophecies are true but misleading: equivocation.',
        'Their bearded appearance unsettles gender norms.',
        'They never tell Macbeth to kill. He chooses to.',
      ],
      more: [
        ['Key features', [
          'Appear in 1.1, 1.3 and 4.1, with Hecate in 3.5.',
          'Equivocal language: riddles, paradoxes and double meanings.',
          'They chant in rhyming trochaic tetrameter, unlike the nobles’ iambic pentameter.',
          'Associated with storms, darkness and disorder.',
        ]],
        ['How to write about them', [
          'Ask whether they cause events or simply reveal Macbeth’s desires.',
          'Link them to Jacobean belief and James I’s <i>Daemonologie</i>.',
          'Discuss the limits of their power: they can torment a sailor but cannot sink him (“Though his bark cannot be lost, / Yet it shall be tempest-tossed”).',
        ]],
        ['Model sentence', [
          'The Witches’ power lies in suggestion rather than force: like the sailor whose ship can be tossed but never lost, Macbeth can be tormented by them, but the choice to kill remains his own.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.3, the prophecies), how does Shakespeare present the Witches? Write about: how Shakespeare presents the Witches in this extract; how Shakespeare presents the Witches in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: they tempt, but Macbeth chooses',
          '✓ AO2: rhyming trochaic chants, paradox (“Fair is foul”), equivocation',
          '✓ AO3: James I’s Daemonologie; witchcraft trials and the fear of the devil',
          '✓ Whole play: compare Macbeth seeking them in 4.1',
        ]],
        ['Common mistakes', [
          'Saying the Witches make Macbeth kill Duncan: they never tell him to.',
        ]],
      ],
      figs: [
        ['', 'e-mac-context', ''],
      ],
      g9: '“Weird” comes from the Old English wyrd, meaning fate. Shakespeare leaves it open whether they control fate or simply voice desires Macbeth already has, a question about free will the audience must answer.',
    },
    'Macduff': {
      s: 'The loyal Thane of Fife who becomes Macbeth’s nemesis.',
      p: [
        'Discovers Duncan’s body and is suspicious from the start; he refuses to attend Macbeth’s coronation.',
        'Flees to England, leaving his family unprotected.',
        'His grief redefines masculinity: he must “feel it as a man”.',
        'Born by caesarean (“untimely ripped”), he fulfils the prophecy and kills Macbeth.',
      ],
      more: [
        ['Key moments', [
          '<b>2.3:</b> discovers Duncan’s body; his raw horror contrasts with Macbeth’s polished speech.',
          '<b>2.4:</b> refuses to attend the coronation.',
          '<b>4.3:</b> tested by Malcolm; learns of his family’s murder; grieves openly, then vows revenge.',
          '<b>5.8:</b> reveals his birth and kills Macbeth.',
        ]],
        ['What he represents', [
          'Loyalty to Scotland rather than to whoever wears the crown.',
          'Justice and the restoration of God’s order.',
          'A balanced masculinity of action and feeling.',
        ]],
        ['Model sentence', [
          'Macduff’s insistence that he must “feel it as a man” rewrites Lady Macbeth’s equation of manhood with violence, offering the audience a masculinity grounded in compassion.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (4.3, hearing of his family’s murder), how does Shakespeare present Macduff? Write about: how Shakespeare presents Macduff in this extract; how Shakespeare presents Macduff in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: Macduff shows a fuller kind of masculinity that includes grief',
          '✓ AO2: “I must also feel it as a man”; short, shocked questions',
          '✓ AO3: Jacobean ideas of honour and the duty to the rightful king',
          '✓ Whole play: he finds Duncan (2.3) and kills Macbeth (5.8)',
        ]],
        ['Common mistakes', [
          'Ignoring that Macduff left his family unprotected: Shakespeare makes him flawed too.',
        ]],
      ],
      g9: 'Macduff offers an alternative masculinity that joins courage with feeling. Shakespeare still complicates him: abandoning his family for his country raises the question of whether political loyalty costs too much.',
    },
    'Duncan': {
      s: 'The good, generous king whose murder breaks the natural order.',
      p: [
        'Rewards loyalty generously and praises Macbeth.',
        'Says you cannot read a mind from a face, then trusts Macbeth at once: dramatic irony.',
        'Praises the pleasant setting of the castle where he will be killed.',
        'His murder is regicide, a sin against God under the Divine Right of Kings.',
      ],
      more: [
        ['Key moments', [
          '<b>1.2:</b> praises Macbeth and orders Cawdor’s execution.',
          '<b>1.4:</b> admits he misjudged Cawdor, then trusts Macbeth.',
          '<b>1.6:</b> praises Inverness’s pleasant air.',
          '<b>2.3:</b> described as a holy figure, his body a sacred temple broken open.',
        ]],
        ['What he represents', [
          'Divine, legitimate kingship.',
          'Nurturing generosity: he plants honours like seeds (“I have begun to plant thee”).',
          'Innocence: killed in his sleep, as a guest.',
        ]],
        ['Model sentence', [
          'Duncan’s gardening metaphor, “I have begun to plant thee”, presents kingship as nurturing, so Macbeth’s murder of his king destroys natural growth itself.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.4, after Cawdor’s execution), how does Shakespeare present Duncan as a king? Write about: how Shakespeare presents Duncan as a king in this extract; how Shakespeare presents Duncan as a king in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: a good but trusting king',
          '✓ AO2: planting imagery (“I have begun to plant thee”); dramatic irony of misjudging faces',
          '✓ AO3: the Divine Right of Kings makes his murder a sin',
          '✓ Whole play: compare Macbeth’s tyranny and Malcolm’s caution',
        ]],
        ['Common mistakes', [
          'Calling Duncan weak without evidence: link it to his misjudging Cawdor and Macbeth.',
        ]],
      ],
      g9: 'Duncan’s virtue makes the crime monstrous, yet his naivety may suggest weak kingship: he misjudged Cawdor and then Macbeth. Shakespeare implies a good king must also be shrewd, the lesson Malcolm learns.',
    },
    'Malcolm': {
      s: 'Duncan’s heir, who learns caution and restores order.',
      p: [
        'Named Prince of Cumberland in 1.4.',
        'Flees to England after the murder, which makes him look guilty to some.',
        'Tests Macduff in 4.3 by pretending to be lustful and greedy, then lists the “king-becoming graces”.',
        'Leads the army and is crowned at the end.',
      ],
      more: [
        ['Key moments', [
          '<b>1.4:</b> named Prince of Cumberland.',
          '<b>2.3:</b> flees to England with Donalbain, fearing “daggers in men’s smiles”.',
          '<b>4.3:</b> tests Macduff, then reveals his virtue.',
          '<b>5.4:</b> orders the Birnam Wood camouflage.',
          '<b>5.8:</b> crowned, promising a fair new order.',
        ]],
        ['What he represents', [
          'The rightful heir and the return of order.',
          'A wiser, more cautious kingship than his father’s.',
          'Alliance with England and a holy king.',
        ]],
        ['Model sentence', [
          'Malcolm’s testing of Macduff shows Shakespeare’s ideal ruler learning from his father’s fatal trust: a king must see through appearances, the very skill Duncan lacked.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (4.3, testing Macduff), how does Shakespeare present Malcolm? Write about: how Shakespeare presents Malcolm in this extract; how Shakespeare presents Malcolm in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: Malcolm learns to be a cautious, wise king',
          '✓ AO2: his list of false vices tests Macduff; “dead butcher and his fiend-like queen”',
          '✓ AO3: the king-becoming graces that James I valued',
          '✓ Whole play: order is restored when he is crowned at Scone',
        ]],
        ['Common mistakes', [
          'Leaving Malcolm out of essays on kingship: he is the model of a good king at the end.',
        ]],
      ],
      g9: 'Malcolm has learned from Duncan’s fatal trust: he tests before he believes. His closing speech restores order, but his blunt labels for the Macbeths simplify the tragedy the audience has watched.',
    },

    /* ---- Themes ---- */
    'Ambition': {
      s: 'Ambition starts Macbeth’s fall and destroys everything it gains.',
      p: [
        'Macbeth admits he has only “vaulting ambition” to spur him on.',
        'Lady Macbeth’s ambition is for him, until it consumes her.',
        'Banquo shows ambition can be resisted.',
        'Each crime must protect the last, so ambition turns into paranoia.',
      ],
      more: [
        ['Where it appears', [
          '<b>1.3–1.4:</b> the prophecies awaken Macbeth’s “black and deep desires”.',
          '<b>1.5:</b> Lady Macbeth says he is not without ambition, but lacks the ruthlessness that should go with it.',
          '<b>1.7:</b> “Vaulting ambition” is his only spur.',
          '<b>3.1:</b> ambition turns towards Banquo’s heirs.',
          '<b>5.5:</b> ambition fulfilled leaves only emptiness.',
        ]],
        ['Ways to argue', [
          'Ambition is natural but becomes evil without morality (contrast Banquo).',
          'Ambition is shared, and Lady Macbeth’s is the stronger at first.',
          'Ambition destroys itself because it can never be satisfied.',
        ]],
        ['Model sentence', [
          'Shakespeare presents ambition as a force that devours its own success: having gained the crown, Macbeth finds it “fruitless”, because an ambition with no limit can have no satisfaction.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.4, Macbeth’s aside about Malcolm), how does Shakespeare present ambition? Write about: how Shakespeare presents ambition in this extract; how Shakespeare presents ambition in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: ambition is the hamartia that destroys Macbeth and Lady Macbeth',
          '✓ AO2: “Stars, hide your fires”; darkness imagery; the vaulting horse',
          '✓ AO3: rebellion against God’s chosen king; the Gunpowder Plot',
          '✓ Whole play: ambition empties out into “Signifying nothing” (5.5)',
        ]],
        ['Common mistakes', [
          'Treating ambition as only bad: Banquo is ambitious for his sons but does not act.',
        ]],
      ],
      g9: 'Shakespeare presents ambition as self-defeating: ambition that “o’erleaps itself” is a rider who jumps too high and falls. Once king, Macbeth enjoys nothing, which suggests ambition without morality is empty.',
    },
    'Power and kingship': {
      s: 'The play contrasts legitimate, God-given kingship with tyranny.',
      p: [
        'Duncan and Edward the Confessor are good kings who nurture and heal.',
        'Macbeth rules through fear, spies and murder.',
        'Clothing imagery shows his titles never fit him (“a giant’s robe / Upon a dwarfish thief”).',
        'Malcolm lists the “king-becoming graces”: justice, mercy, patience and more.',
      ],
      more: [
        ['Good kings versus tyrants', [
          '<b>Duncan:</b> generous, nurturing, trusting.',
          '<b>Edward the Confessor:</b> holy, healing the sick.',
          '<b>Malcolm:</b> cautious and just, restoring order.',
          '<b>Macbeth:</b> paranoid and violent, ruling by fear and spies; he keeps a paid servant in every lord’s house.',
        ]],
        ['Key images', [
          'Clothing that does not fit (“borrowed robes”, “a giant’s robe”).',
          'Disease: Scotland as a sick patient, Malcolm as the medicine.',
          'Nature disrupted when the rightful king dies.',
        ]],
        ['Model sentence', [
          'By setting the healing touch of Edward the Confessor against a Scotland that bleeds, Shakespeare defines true kingship as care for the nation, against which Macbeth’s rule appears as a sickness.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (3.1, Macbeth’s “To be thus is nothing” soliloquy), how does Shakespeare present power? Write about: how Shakespeare presents power in this extract; how Shakespeare presents power in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: power gained by murder brings fear, not security',
          '✓ AO2: clothing imagery (“a giant’s robe / Upon a dwarfish thief”); “barren sceptre”',
          '✓ AO3: the Divine Right of Kings; the king-becoming graces',
          '✓ Whole play: contrast Duncan, Macbeth and Malcolm as three types of ruler',
        ]],
        ['Common mistakes', [
          'Only describing Macbeth: compare him with Duncan, Malcolm and Edward the Confessor.',
        ]],
      ],
      figs: [
        ['', 'e-chain', ''],
      ],
      g9: 'Power gained unlawfully cannot be held securely: Macbeth has the crown but not the legitimacy. Written for James I, the play reassures its royal audience that usurpers are always punished.',
    },
    'Guilt': {
      s: 'Guilt torments both Macbeths, but in opposite directions.',
      p: [
        'Macbeth feels guilt immediately (blood, sleep, the ghost) but pushes it into more violence.',
        'Lady Macbeth dismisses guilt at first, then is consumed by it in Act 5.',
        'Blood and sleep are the main images of guilt.',
        'Guilt becomes physical: hands that can never be washed clean.',
      ],
      more: [
        ['Symbols of guilt', [
          '<b>Blood:</b> on hands and daggers, and the ghost’s “gory locks”.',
          '<b>Sleep:</b> Macbeth has murdered sleep; Lady Macbeth sleepwalks.',
          '<b>Hallucinations:</b> the dagger and the ghost.',
          '<b>Washing:</b> water that cannot clean.',
        ]],
        ['Ways to argue', [
          'Guilt is evidence of conscience, which keeps Macbeth human for a time.',
          'Repressed guilt is more destructive than expressed guilt: Lady Macbeth’s returns through sleep.',
          'Guilt is presented as divine punishment, a hell on earth.',
        ]],
        ['Model sentence', [
          'Shakespeare makes guilt physical and inescapable: Lady Macbeth’s compulsive handwashing turns an invisible moral stain into a visible symptom, as if her body itself testifies against her.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.2, after the murder), how does Shakespeare present guilt? Write about: how Shakespeare presents guilt in this extract; how Shakespeare presents guilt in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: guilt is the play’s punishment for both Macbeths',
          '✓ AO2: blood, water and sleep imagery; hallucinations',
          '✓ AO3: Christian ideas of sin and damnation',
          '✓ Whole play: from “Neptune’s ocean” to “Out, damned spot!”',
        ]],
        ['Common mistakes', [
          'Saying Macbeth feels no guilt later: his “full of scorpions” mind shows it twisting into fear.',
        ]],
      ],
      figs: [
        ['', 'e-mac-imagery', ''],
      ],
      g9: 'Their guilt follows crossing paths: Macbeth begins horrified and ends numb, while Lady Macbeth begins numb and ends horrified. Compare his “all great Neptune’s ocean” with her “all the perfumes of Arabia”: by Act 5 she speaks her husband’s language of permanent stain.',
    },
    'The supernatural': {
      s: 'Witches, visions and ghosts blur the line between fate and the mind.',
      p: [
        'The Witches’ prophecies set events in motion.',
        'The dagger and Banquo’s ghost appear only to Macbeth, so they may be hallucinations.',
        'The apparitions in 4.1 give him false security.',
        'A Jacobean audience believed in witchcraft and would have found these scenes genuinely frightening.',
      ],
      more: [
        ['Supernatural moments', [
          '<b>1.1 and 1.3:</b> the Witches and their prophecies.',
          '<b>2.1:</b> the dagger.',
          '<b>2.4:</b> unnatural events after the murder.',
          '<b>3.4:</b> Banquo’s ghost.',
          '<b>4.1:</b> the apparitions and the show of kings.',
        ]],
        ['Ways to argue', [
          'The supernatural is real evil that tempts and destroys.',
          'It is a projection of Macbeth’s guilt and desire.',
          'Both: Shakespeare deliberately leaves it open.',
        ]],
        ['Model sentence', [
          'Because only Macbeth sees the dagger and the ghost, Shakespeare invites the audience to question whether the supernatural invades Macbeth’s world or simply gives shape to the chaos already inside his mind.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.1 and 1.3, the Witches), how does Shakespeare present the supernatural? Write about: how Shakespeare presents the supernatural in this extract; how Shakespeare presents the supernatural in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the supernatural shows evil working through human choice',
          '✓ AO2: weather, chants, paradox, the dagger and the ghost',
          '✓ AO3: James I and witchcraft; the fear of the devil',
          '✓ Whole play: the apparitions and Birnam Wood',
        ]],
        ['Common mistakes', [
          'Mixing up the Witches’ prophecies with orders.',
        ]],
      ],
      g9: 'Shakespeare keeps the supernatural ambiguous: external evil or Macbeth’s own psyche? This lets the play work both as a religious warning and as a psychological study.',
    },
    'Appearance and reality': {
      s: 'Nothing is as it seems: faces lie and words deceive.',
      p: [
        '“Fair is foul, and foul is fair” sets up a world of inversion.',
        'Duncan admits there is no art to read the mind in the face.',
        'Lady Macbeth: look like the innocent flower but be the serpent under it.',
        'The apparitions’ prophecies are literally true but misleading.',
      ],
      more: [
        ['More examples', [
          '“False face must hide what the false heart doth know” (1.7).',
          'Macbeth’s polished speech about the grooms hides his guilt.',
          'Malcolm pretends to be wicked to test Macduff: deception used for good.',
          'Birnam Wood seems to move, and a man not “of woman born” fights Macbeth.',
        ]],
        ['Ways to argue', [
          'Deception is the engine of the tragedy.',
          'Appearances deceive even the wise, such as Duncan.',
          'The play itself equivocates, leaving meaning open.',
        ]],
        ['Model sentence', [
          'Macbeth’s couplet “False face must hide what the false heart doth know” shows how completely he has absorbed his wife’s lesson: the repeated “false” fuses outward deception with inward corruption.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.5, “look like th’ innocent flower”), how does Shakespeare present deception? Write about: how Shakespeare presents deception in this extract; how Shakespeare presents deception in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: nobody in the play is what they seem',
          '✓ AO2: the flower and serpent; “Fair is foul”; masks of hospitality',
          '✓ AO3: the Gunpowder plotters looked loyal; equivocation at the trial of Father Garnet',
          '✓ Whole play: Duncan’s “no art / To find the mind’s construction in the face”',
        ]],
        ['Common mistakes', [
          'Listing examples without saying why deception matters to Shakespeare’s message.',
        ]],
      ],
      g9: 'Deception is built into the play’s language through equivocation, saying something true in a misleading way. A post-Gunpowder Plot audience, alert to lying “equivocators”, would see it as a threat to social trust itself.',
    },
    'Gender and masculinity': {
      s: 'The play questions what it means to be a man and a woman.',
      p: [
        'Lady Macbeth links masculinity with violence (“When you durst do it, then you were a man”).',
        'She rejects motherhood in the image of dashing out a baby’s brains.',
        'The bearded Witches blur gender.',
        'Macduff offers another model: a real man must also feel grief.',
      ],
      more: [
        ['Key examples', [
          'Lady Macbeth’s “unsex me” and “When you durst do it, then you were a man”.',
          'Macbeth asks the murderers whether they are men.',
          'Lady Macduff: a woman without power, abandoned and killed.',
          'Macduff feels his grief “as a man”.',
          'The Witches: women with beards.',
        ]],
        ['Ways to argue', [
          'The play critiques violent masculinity.',
          'Women appear as either dangerous (Lady Macbeth, the Witches) or vulnerable (Lady Macduff).',
          'Gender roles are performed rather than natural.',
        ]],
        ['Model sentence', [
          'Shakespeare repeatedly ties masculinity to violence only to expose its emptiness: Macbeth becomes the “man” his wife demanded and loses every human connection that gave his life meaning.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.7, Lady Macbeth persuades Macbeth), how does Shakespeare present masculinity? Write about: how Shakespeare presents masculinity in this extract; how Shakespeare presents masculinity in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the play questions the idea that a real man is violent',
          '✓ AO2: “When you durst do it, then you were a man”; the brutal baby image',
          '✓ AO3: Jacobean gender roles; women as obedient wives',
          '✓ Whole play: Macduff’s “I must also feel it as a man”',
        ]],
        ['Common mistakes', [
          'Saying Lady Macbeth is “like a man” without explaining what the play says a man is.',
        ]],
      ],
      g9: 'Shakespeare exposes a toxic equation of manhood with killing; Macbeth’s descent follows his acceptance of his wife’s definition. Macduff’s grief reclaims masculinity as compassion, implying violence makes men less human, not more manly.',
    },
    'Order and chaos': {
      s: 'Regicide throws the natural, political and moral order into chaos.',
      p: [
        'The Great Chain of Being placed the king just below God; killing him disrupts everything.',
        'After the murder: darkness by day, an owl kills a falcon, horses eat each other.',
        'Chaos in Scotland mirrors chaos in Macbeth’s mind and sleep.',
        'Order returns with Malcolm’s coronation.',
      ],
      more: [
        ['Signs of disorder', [
          'Darkness strangles daylight after the murder.',
          'A falcon is killed by a mousing owl.',
          'Duncan’s horses turn wild and eat each other.',
          'The banquet collapses; Scotland becomes a grave.',
        ]],
        ['How order returns', [
          'Malcolm brings legitimate rule.',
          'Nature, in the form of Birnam Wood, seems to march against the tyrant.',
          'Malcolm promises to act “in measure, time and place”.',
        ]],
        ['Model sentence', [
          'The unnatural images after Duncan’s death, such as an owl killing a falcon, mirror a social hierarchy inverted by regicide: when the natural order breaks in the palace, it breaks throughout creation.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.4, the Old Man and Ross), how does Shakespeare present order and disorder? Write about: how Shakespeare presents order and disorder in this extract; how Shakespeare presents order and disorder in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: killing the king throws nature itself into chaos',
          '✓ AO2: unnatural events: darkness by day, horses eating each other',
          '✓ AO3: the Great Chain of Being and the Divine Right of Kings',
          '✓ Whole play: order returns with Malcolm’s coronation',
        ]],
        ['Common mistakes', [
          'Forgetting the ending: the play restores order, which matters for a Jacobean king watching.',
        ]],
      ],
      figs: [
        ['', 'e-chain', 'Killing the king breaks the chain, so nature rebels.'],
      ],
      g9: 'Order is restored, but not securely: the Witches are never punished and Fleance’s line still waits, so the cycle of prophecy and power may continue. The neat ending is less certain than it looks.',
    },

    /* ---- Context ---- */
    'Jacobean England': {
      s: 'Written around 1606, early in James I’s reign, for a deeply religious audience.',
      p: [
        'Most people believed in God, heaven and hell, sin and damnation.',
        'A new Scottish king made a Scottish tragedy topical.',
        'Fears about succession, treason and civil war were recent and real.',
        'Performed by the King’s Men, Shakespeare’s company under James’s patronage.',
      ],
      more: [
        ['Key facts', [
          'Macbeth is usually dated to around 1606.',
          'The real Macbeth ruled Scotland from 1040 to 1057 and was not a tyrant.',
          'Shakespeare took his story from Holinshed’s <i>Chronicles</i> (1587).',
        ]],
        ['Using context well', [
          'Mention context only where it explains a choice Shakespeare makes.',
          'Use phrases such as “a Jacobean audience would have…”.',
          'Contrast with a modern audience to show range.',
        ]],
        ['Model sentence', [
          'A Jacobean audience, steeped in the belief that monarchs were God’s deputies, would have seen Macbeth’s regicide not simply as murder but as rebellion against heaven itself.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.4, Duncan on Cawdor), how does Shakespeare present loyalty and betrayal? Write about: how Shakespeare presents loyalty and betrayal in this extract; how Shakespeare presents loyalty and betrayal in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: betrayal of a king is shown as the worst crime',
          '✓ AO2: dramatic irony as Duncan trusts the next traitor',
          '✓ AO3: James I’s new reign and recent plots against him',
          '✓ Whole play: Macbeth’s end as a warning against treason',
        ]],
        ['Common mistakes', [
          'Bolting on a paragraph of history: link each fact to a moment in the play.',
        ]],
      ],
      figs: [
        ['', 'e-mac-context', ''],
      ],
      g9: 'Link context to purpose: the play reassures an anxious nation that treason is punished and rightful order returns, while showing the terrifying psychological cost of sin.',
    },
    'King James I': {
      s: 'The play was written with its royal patron firmly in mind.',
      p: [
        'James was King of Scotland (James VI) before he became King of England.',
        'He claimed descent from Banquo, hence Banquo’s nobility and the line of eight kings.',
        'He wrote <i>Daemonologie</i> (1597) about witchcraft.',
        'He survived the Gunpowder Plot of 1605.',
      ],
      more: [
        ['Links in the play', [
          'Banquo’s line of kings ends with a mirror showing more, perhaps reflecting James himself in the audience.',
          'Edward the Confessor’s healing touch mirrors James’s own practice of touching for the “King’s Evil”.',
          'Witches and witch-hunting reflect James’s obsession.',
        ]],
        ['Model sentence', [
          'Shakespeare’s noble Banquo, ancestor of James I, shows how political necessity shaped the play: the royal patron could not be descended from a murderer.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (4.3, Malcolm lists the king-becoming graces), how does Shakespeare present kingship? Write about: how Shakespeare presents kingship in this extract; how Shakespeare presents kingship in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the play celebrates good, legitimate kingship',
          '✓ AO2: Malcolm’s list of virtues; Edward the Confessor’s healing touch',
          '✓ AO3: James I was patron of Shakespeare’s company and traced his line to Banquo',
          '✓ Whole play: Banquo’s line of kings in 4.1',
        ]],
        ['Common mistakes', [
          'Claiming facts as certain that are uncertain: say Macbeth was “probably first performed around 1606”.',
        ]],
      ],
      figs: [
        ['', 'e-mac-context', ''],
      ],
      g9: 'Much of the play flatters James: a noble Banquo, terrifying witches, punished regicide. A strong answer notes how this political purpose shapes characterisation, such as Shakespeare changing Banquo from his source.',
    },
    'The Divine Right of Kings': {
      s: 'The belief that monarchs are chosen by God and answer only to Him.',
      p: [
        'Killing a king (regicide) was a sin against God as well as a crime.',
        'Linked to the Great Chain of Being: God, king, nobles, commoners, animals.',
        'Explains why nature itself rebels after Duncan’s murder.',
        'Malcolm’s restoration puts God’s order back.',
        'The belief that monarchs are chosen by God and answer only to God; killing a king (regicide) was therefore a sin against God as well as a crime.',
        'Duncan’s murder breaks the natural order: “the heavens… threaten his bloody stage” (2.4) and the horses eat each other, showing nature in revolt.',
        'Shakespeare wrote for King James I, who believed strongly in divine right; showing the terrible consequences of regicide flattered him and warned against rebellion after the Gunpowder Plot (1605).',
      ],
      more: [
        ['In the play', [
          'Duncan’s body is described as the Lord’s anointed temple.',
          'Edward the Confessor shows God-given healing power.',
          'Macbeth’s fall is presented as divine justice.',
        ]],
        ['How to use it (AO1–AO3)', [
          'Link the Divine Right to Macbeth’s guilt and the chaos that follows, not just as a fact: “Shakespeare presents regicide as unnatural to reinforce the Jacobean belief that…”.',
        ]],
        ['Model sentence', [
          'Under the Divine Right of Kings, Macbeth’s crime places him outside God’s order, so his torment and death read as divine justice rather than mere defeat.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.3, the discovery), how does Shakespeare present the murder of Duncan? Write about: how Shakespeare presents the murder of Duncan in this extract; how Shakespeare presents the murder of Duncan in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: killing the king is presented as sacrilege',
          '✓ AO2: holy imagery (“the Lord’s anointed temple”); Macduff’s horror',
          '✓ AO3: the Divine Right of Kings and the Great Chain of Being',
          '✓ Whole play: nature’s disorder in 2.4; order restored in 5.8',
        ]],
      ],
      figs: [
        ['', 'e-chain', ''],
      ],
      g9: 'Use this to explain why Macbeth is damned, not just defeated: his crime is cosmic, which is why his punishment includes losing sleep, love and meaning itself.',
    },
    'The Gunpowder Plot': {
      s: 'The 1605 Catholic plot to blow up James I and Parliament.',
      p: [
        'It failed, and the plotters were executed for treason.',
        'Father Henry Garnet defended “equivocation”: misleading but technically true answers under oath.',
        'The Porter jokes about an equivocator who could not equivocate his way into heaven.',
        'The original Thane of Cawdor’s treason mirrors the plot.',
      ],
      more: [
        ['In the play', [
          'The Porter’s equivocator (2.3).',
          'Cawdor’s execution for treason (1.4).',
          'The serpent hidden under the flower (1.5).',
        ]],
        ['Model sentence', [
          'The Porter’s joke about an equivocator who cannot equivocate his way into heaven would have struck a Jacobean audience as pointedly topical, linking Macbeth’s treachery to the recent Gunpowder Plot.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.4, Duncan trusts Macbeth), how does Shakespeare present betrayal? Write about: how Shakespeare presents betrayal in this extract; how Shakespeare presents betrayal in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: treachery hides behind loyalty',
          '✓ AO2: the porter’s “equivocator” joke; the flower and serpent',
          '✓ AO3: the 1605 Gunpowder Plot and Father Garnet’s equivocation',
          '✓ Whole play: Macbeth’s end as a warning to traitors',
        ]],
        ['Common mistakes', [
          'Saying Macbeth is “about” the Gunpowder Plot: it reflects the fears it caused.',
        ]],
      ],
      figs: [
        ['', 'e-mac-context', ''],
      ],
      g9: 'Equivocation becomes the play’s central technique: the Witches equivocate and Macbeth is destroyed by half-truths. Shakespeare turns a political scandal into a study of how lies destroy those who trust them.',
    },
    'Witchcraft': {
      s: 'Witches were feared as real servants of the devil.',
      p: [
        'James’s <i>Daemonologie</i> argued that witches were real and must be punished.',
        'The North Berwick trials (1590) accused witches of raising storms against James’s ship.',
        'The 1604 Witchcraft Act made witchcraft punishable by death.',
        'Women on the margins of society were most often accused.',
        'King James I wrote Daemonologie (1597) and believed witches had tried to kill him with storms; witchcraft was punishable by death.',
        'A Jacobean audience would have found the Witches genuinely frightening: their trochaic rhythm and rhyme (“Double, double toil and trouble”) set them apart from other characters.',
        'Debate: do the Witches control Macbeth (fate) or only tempt him (free will)? Banquo hears the same prophecies but does not act on them.',
      ],
      more: [
        ['In the play', [
          'The ingredients and spells of 4.1 echo descriptions from witch trials.',
          'The Witches’ storm-raising echoes the North Berwick accusations.',
        ]],
        ['How to use it (AO1–AO3)', [
          'A strong thesis can argue that Shakespeare makes the Witches ambiguous so the audience must judge Macbeth’s own responsibility.',
        ]],
        ['Model sentence', [
          'For an audience who believed witches could raise storms and destroy kings, Macbeth’s eager return to the Witches in Act 4 signals a man who has knowingly given his soul to evil.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.3), how does Shakespeare present the Witches? Write about: how Shakespeare presents the Witches in this extract; how Shakespeare presents the Witches in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the Witches are frightening agents of evil',
          '✓ AO2: chants, beards (unnatural women), paradox',
          '✓ AO3: James I’s Daemonologie and the North Berwick witch trials',
          '✓ Whole play: 4.1 and the “juggling fiends” who trick Macbeth in Act 5',
        ]],
      ],
      figs: [
        ['', 'e-mac-context', ''],
      ],
      g9: 'For a Jacobean audience the Witches were genuine evil, not fantasy, so Macbeth seeking them out in Act 4 shows him actively choosing damnation.',
    },
    'Women in society': {
      s: 'Jacobean society was patriarchal: women were expected to be obedient wives and mothers.',
      p: [
        'Women could not hold power in their own right.',
        'The ideal woman was gentle, nurturing and quiet.',
        'Lady Macbeth inverts this: she plans, commands and rejects motherhood.',
        'Her breakdown can be read as punishment for stepping outside her role.',
      ],
      more: [
        ['In the play', [
          'Lady Macduff has no power to protect herself or her son once her husband leaves.',
          'Lady Macbeth can only gain power through her husband.',
          'The Gentlewoman and Doctor watch, judge and keep her secrets.',
        ]],
        ['Model sentence', [
          'Lady Macbeth’s plea to be “unsexed” exposes the limits placed on Jacobean women: to take power, she believes she must stop being a woman altogether.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.5 and 1.7, Lady Macbeth), how does Shakespeare present women? Write about: how Shakespeare presents women in this extract; how Shakespeare presents women in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: Shakespeare shows women breaking out of their expected roles, and paying for it',
          '✓ AO2: Lady Macbeth’s imperatives; Lady Macduff’s helpless innocence',
          '✓ AO3: women were expected to be obedient; powerful women were linked to witchcraft',
          '✓ Whole play: compare Lady Macbeth, Lady Macduff and the Witches',
        ]],
        ['Common mistakes', [
          'Leaving out Lady Macduff, the clearest contrast to Lady Macbeth.',
        ]],
      ],
      g9: 'A Jacobean audience might see her as unnatural; a modern reader may see a capable woman whose ambition could only be lived through her husband. Offering both readings shows conceptual range.',
    },

    /* ---- Writer’s methods ---- */
    'Tragedy and the tragic hero': {
      s: 'Macbeth follows the shape of a classical tragedy.',
      p: [
        '<b>Tragic hero:</b> a noble, admired man, “brave Macbeth”.',
        '<b>Hamartia:</b> a fatal flaw, his ambition.',
        '<b>Peripeteia:</b> a reversal of fortune; the crown brings only fear.',
        '<b>Anagnorisis:</b> recognition, in “Tomorrow” and on learning Macduff was “untimely ripped”.',
        '<b>Catharsis:</b> the audience’s pity and fear are released at his death.',
      ],
      more: [
        ['Applying it', [
          'Use the terms precisely and link each to a moment in the play.',
          'Debate whether Macbeth fits the model: is ambition a flaw or a choice?',
          'Consider the audience’s catharsis at the end.',
        ]],
        ['Model sentence', [
          'Macbeth’s anagnorisis comes not through repentance but through despair: in “Tomorrow, and tomorrow, and tomorrow” he recognises the emptiness of everything he has gained.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (5.5, “Tomorrow, and tomorrow”), how does Shakespeare present Macbeth as a tragic hero? Write about: how Shakespeare presents Macbeth as a tragic hero in this extract; how Shakespeare presents Macbeth as a tragic hero in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: Macbeth is a tragic hero because he understands what he has lost',
          '✓ AO2: the soliloquy’s repetition and the metaphor of life as a “walking shadow” and a “tale / Told by an idiot”',
          '✓ AO3: Aristotle’s tragedy: hamartia, peripeteia, anagnorisis and catharsis',
          '✓ Whole play: from “brave Macbeth” in 1.2 to “dead butcher” in 5.8',
        ]],
        ['Common mistakes', [
          'Using tragic terms without explaining them or linking them to a moment.',
        ]],
      ],
      figs: [
        ['', 'e-tragedy', ''],
      ],
      g9: 'Macbeth is unusual: the hero commits the crime himself, so our sympathy is tested. Shakespeare keeps us close through soliloquies, making the audience complicit in a murderer’s thoughts.',
    },
    'Soliloquies and asides': {
      s: 'Private speeches take us inside Macbeth’s mind.',
      p: [
        'Asides, such as after the Cawdor prophecy, create dramatic irony.',
        'Key soliloquies: 1.7 (“If it were done”), 2.1 (the dagger), 3.1 (fear of Banquo), 5.5 (“Tomorrow”).',
        'Lady Macbeth’s 1.5 soliloquy reveals her intent; her last words come in sleepwalking prose.',
        'Their changing tone tracks Macbeth’s decline from moral debate to despair.',
      ],
      more: [
        ['The four big soliloquies', [
          '<b>1.7 (“If it were done”):</b> reasoned debate; fear of judgement; Duncan’s virtues; pity like a “naked new-born babe”.',
          '<b>2.1 (the dagger):</b> hallucination and dark imagery as he moves towards the murder.',
          '<b>3.1 (“To be thus is nothing”):</b> fear of Banquo and envy of his heirs.',
          '<b>5.5 (“Tomorrow”):</b> nihilism after his wife’s death.',
        ]],
        ['Model sentence', [
          'The progression of Macbeth’s soliloquies charts his moral collapse, from the anguished ethical debate of Act 1 to the hollow nihilism of Act 5, where he no longer argues with himself at all.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.1, the dagger soliloquy), how does Shakespeare present Macbeth’s thoughts and feelings? Write about: how Shakespeare presents Macbeth’s thoughts and feelings in this extract; how Shakespeare presents Macbeth’s thoughts and feelings in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: soliloquies let us see the mind behind the murders',
          '✓ AO2: questions, hallucination, shifts in rhythm',
          '✓ AO3: the stage convention of speaking thoughts aloud to the audience',
          '✓ Whole play: the four big soliloquies trace his decline',
        ]],
        ['Common mistakes', [
          'Calling every speech a soliloquy: a soliloquy is spoken alone; an aside is spoken while others are on stage.',
        ]],
      ],
      g9: 'Soliloquies make the audience Macbeth’s confidant, so we understand him even as we condemn him. When his last soliloquy finds life “signifying nothing”, it shows a man who has destroyed his own ability to feel.',
    },
    'Imagery of blood, darkness and sleep': {
      s: 'Three image patterns trace guilt, evil and lost innocence.',
      p: [
        '<b>Blood:</b> first honour in battle, then guilt and permanent stain.',
        '<b>Darkness:</b> both Macbeths call on night to hide their deeds (“Stars, hide your fires”; “Come, thick night”).',
        '<b>Sleep:</b> innocence and peace; Macbeth “does murder sleep” and Lady Macbeth sleepwalks.',
        'Also clothing (borrowed robes) and disordered nature.',
      ],
      more: [
        ['More examples', [
          '<b>Blood:</b> the “bloody man” (1.2); the ghost’s “gory locks” (3.4); “I am in blood / Stepped in so far” (3.4); “Out, damned spot!” (5.1).',
          '<b>Darkness:</b> “Come, thick night” (1.5); “dark night strangles the travelling lamp” (2.4); “Come, seeling night” (3.2).',
          '<b>Sleep:</b> “Sleep no more!” (2.2); Duncan now “sleeps well” (3.2); the sleepwalking (5.1).',
        ]],
        ['Model sentence', [
          'Shakespeare’s blood imagery evolves with Macbeth: the honourable blood of the battlefield in Act 1 becomes, by Act 3, a river he must wade through, showing how violence has drowned his conscience.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (2.2, “Macbeth does murder sleep”), how does Shakespeare present guilt through imagery? Write about: how Shakespeare presents guilt through imagery in this extract; how Shakespeare presents guilt through imagery in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: imagery tracks the Macbeths’ guilt across the play',
          '✓ AO2: blood (guilt), darkness (evil), sleep (innocence and peace)',
          '✓ AO3: Christian ideas of sin',
          '✓ Whole play: blood in 3.4 and 5.1; darkness in 1.4 and 1.5',
        ]],
      ],
      figs: [
        ['', 'e-mac-imagery', ''],
      ],
      g9: 'Track how images change meaning: blood moves from heroic to criminal, sleep from rest to torment. Showing this development across the play is a hallmark of a top-band response.',
    },
    'Dramatic irony': {
      s: 'The audience knows what characters do not, creating tension and horror.',
      p: [
        'Duncan says you cannot read the mind in the face just as the treacherous Macbeth enters.',
        'Duncan praises the castle where he will die.',
        'Macbeth urges Banquo, “Fail not our feast”, knowing he will be dead.',
        'Macbeth trusts the apparitions’ promise of safety.',
      ],
      more: [
        ['More examples', [
          'Lady Macbeth greets Duncan as a loving hostess (1.6).',
          'Macbeth tells Banquo they will discuss the Witches another time.',
          'Lady Macbeth’s “What’s done is done” (3.2) returns as “What’s done cannot be undone” (5.1).',
        ]],
        ['Model sentence', [
          'Lady Macbeth’s dismissive “What’s done is done” returns in Act 5 as “What’s done cannot be undone”, as Shakespeare uses the echo to show her confidence collapsing into despair.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (1.6, Duncan arrives at Inverness), how does Shakespeare present deception? Write about: how Shakespeare presents deception in this extract; how Shakespeare presents deception in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: dramatic irony makes the audience complicit and uneasy',
          '✓ AO2: Duncan’s praise of the castle’s “pleasant seat” as we know what waits for him',
          '✓ AO3: hospitality was a sacred duty, so the irony is darker',
          '✓ Whole play: Lady Macbeth’s “A little water” against 5.1',
        ]],
      ],
      g9: 'Dramatic irony implicates the audience: we watch deception unfold, which sharpens the sense that characters are trapped and that appearances cannot be trusted.',
    },
    'Structure': {
      s: 'A fast, five-act tragedy built on reversals and mirrors.',
      p: [
        'Shakespeare’s shortest tragedy, so the pace feels relentless.',
        'Rise (Acts 1–2), peak (the Act 3 banquet), fall (Acts 4–5).',
        'Cyclical: it opens with one traitor (Cawdor) executed and ends with another killed.',
        'Verse for nobles; prose for the Porter and for Lady Macbeth’s breakdown.',
      ],
      more: [
        ['Key structural features', [
          'It opens with the Witches, establishing the supernatural before the human story.',
          'The midpoint, the banquet, is the peak of Macbeth’s power and the start of his fall.',
          'Parallel scenes: Lady Macbeth’s letter scene (1.5) and her sleepwalking (5.1).',
          'Short scenes in Act 5 accelerate the pace towards the end.',
        ]],
        ['Model sentence', [
          'By mirroring Lady Macbeth’s commanding entrance in 1.5 with her helpless sleepwalking in 5.1, Shakespeare frames her arc as a complete reversal, from control to collapse.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (5.3, “I have lived long enough”), how does Shakespeare present Macbeth’s downfall? Write about: how Shakespeare presents Macbeth’s downfall in this extract; how Shakespeare presents Macbeth’s downfall in the play as a whole. [30 marks + 4 marks for AO4]',
          '✓ AO1: the structure mirrors rise and fall',
          '✓ AO2: Macbeth and Lady Macbeth swap places; the play ends where it began, with a battle and a traitor',
          '✓ AO3: tragic structure and the restoration of order for a Jacobean king',
          '✓ Whole play: the short, fast final act',
        ]],
      ],
      figs: [
        ['', 'e-mac-arc', ''],
        ['', 'e-mac-timeline', ''],
      ],
      g9: 'The cyclical structure suggests violence breeds violence; with Fleance still alive, the ending invites us to wonder whether Malcolm’s order will last.',
    },

    /* ---- Exam skills ---- */
    'Key quotations': {
      s: 'Learn short, flexible quotations you can embed and use for several themes.',
      p: [
        'Aim for 15 to 20 core quotes across all five acts and both main characters.',
        'Short is better: two to six words are easiest to remember and embed.',
        'Tag each quote by theme and character so you can adapt it to any question.',
        'Open the Key quotations tab at the top of English Literature to learn them and mark them as learned.',
      ],
      more: [
        ['A core set to learn first', [
          '“Fair is foul, and foul is fair”',
          '“Stars, hide your fires”',
          '“unsex me here”',
          '“Vaulting ambition”',
          '“full of scorpions is my mind”',
          '“Out, damned spot!”',
          '“Tomorrow, and tomorrow, and tomorrow”',
          '“dead butcher and his fiend-like queen”',
        ]],
        ['Revision tips', [
          'Learn quotes in themed groups.',
          'Write one sentence of analysis for each from memory.',
          'Test yourself with the quote cards and mark them as learned.',
        ]],
      ],
      figs: [
        ['', 'e-mac-imagery', 'Learn quotations in groups by image or theme.'],
      ],
      g9: 'Top answers zoom in on single words (“vaulting”, “unsex”, “scorpions”) and explore several meanings, rather than explaining a long quote in general terms.',
    },
    'Extract to whole-play essays': {
      s: 'One question: start from the extract, then range across the play (30 marks + 4 for SPaG).',
      p: [
        '<b>AO1:</b> a clear, personal argument with embedded quotations.',
        '<b>AO2:</b> analysis of language, form and structure using precise terms.',
        '<b>AO3:</b> context woven into the argument, not bolted on.',
        '<b>AO4:</b> spelling, punctuation and grammar (4 marks).',
        'Plan for 5 minutes, write for about 45, and aim for 4 or 5 paragraphs.',
      ],
      more: [
        ['Paragraph structure', [
          '<b>Point:</b> a clear argument linked to the question.',
          '<b>Evidence:</b> a short, embedded quotation.',
          '<b>Analysis:</b> zoom in on words and methods, offering more than one reading.',
          '<b>Context:</b> link to Jacobean beliefs where relevant.',
          '<b>Link:</b> connect to Shakespeare’s purpose and the wider play.',
        ]],
        ['Sample thesis statements', [
          'Shakespeare presents Lady Macbeth as powerful only on the surface, exposing how her suppression of conscience ultimately destroys her.',
          'Through Macbeth, Shakespeare warns that ambition unchecked by morality brings not power but isolation and despair.',
        ]],
        ['Common mistakes', [
          'Retelling the plot instead of analysing.',
          'Ignoring the extract, or ignoring the rest of the play.',
          'Adding context as a separate paragraph.',
          'Using long quotations without zooming in.',
        ]],
      ],
      figs: [
        ['', 'e-essay-plan', ''],
        ['', 'e-ao-table', ''],
      ],
      g9: 'Open with a thesis about Shakespeare’s purpose, not a summary. Move from the extract to the beginning and end of the play to show the whole arc, and weigh an alternative interpretation in a sentence or two.',
    },
  });

  /* ============ A Christmas Carol ============ */
  add('acc', {

    /* ---- Plot ---- */
    'Stave 1': {
      s: 'Christmas Eve: we meet the cold, isolated Scrooge and the ghost who warns him to change.',
      p: [
        'Scrooge’s counting-house is freezing; Bob Cratchit works by a tiny fire.',
        'He rejects his nephew Fred’s invitation (“Bah! Humbug!”) and refuses the charity collectors, pointing them to prisons and workhouses.',
        'At home, Marley’s ghost appears bound in a chain of cash-boxes and ledgers that he “forged in life”.',
        'Marley warns that three spirits will visit; outside, wailing phantoms suffer because they can no longer help the poor.',
      ],
      more: [
        ['In detail', [
          'The narrator insists Marley is as dead as a door-nail; Scrooge was his sole executor, friend and mourner, and never painted out Marley’s name: the sign still reads “Scrooge and Marley”.',
          'Scrooge is described through cold: a frosty rime on his head, eyebrows and “wiry chin”. He carries his own low temperature about with him.',
          'Fred bursts in glowing with warmth and argues that Christmas has done him good even though it has never put money in his pocket.',
          'The charity collectors explain that many of the poor would rather die than go to a workhouse.',
          'Scrooge grudgingly grants Bob Christmas Day, calling it “a poor excuse for picking a man’s pocket every twenty-fifth of December”.',
          'At home, Marley’s face appears in the door knocker, bells ring, and the ghost arrives.',
        ]],
        ['Key details to use', [
          'Leaving Marley’s name on the sign shows that, to Scrooge, people and money are interchangeable.',
          'Bob is so cold he tries to warm himself at a candle.',
          'Marley warns that Scrooge’s own chain was as long as his seven Christmas Eves ago, and has grown since.',
        ]],
        ['Model sentence', [
          'Dickens opens with Scrooge at his most extreme so the novella’s argument has the furthest possible distance to travel: if this “covetous old sinner” can be redeemed, no reader has an excuse.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Scrooge in his counting-house), how does Dickens present Scrooge as an outsider? Write about: how Dickens presents Scrooge as an outsider in this extract; how Dickens presents Scrooge as an outsider in the novel as a whole. [30 marks]',
          '✓ AO1: Scrooge has cut himself off from people, which is the root of his problem',
          '✓ AO2: the list of verbs (“squeezing, wrenching, grasping…”); the simile “solitary as an oyster”; cold imagery',
          '✓ AO3: Victorian attitudes to the poor; the 1834 Poor Law',
          '✓ Whole novel: he becomes “a second father” to Tiny Tim in Stave 5',
        ]],
        ['Common mistakes', [
          'Ignoring the narrator’s humour, which keeps Scrooge comic as well as cruel.',
        ]],
      ],
      figs: [
        ['', 'e-acc-staves', ''],
      ],
      g9: 'Dickens makes moral consequence physical: Marley’s chain is the weight of a selfish life. Stave 1 also sets out every attitude Scrooge will later reverse, so Stave 5 can mirror it point by point.',
    },
    'Stave 2': {
      s: 'The Ghost of Christmas Past shows Scrooge his younger self, and he begins to feel again.',
      p: [
        'A lonely boy left at school over Christmas; Scrooge weeps at the memory.',
        'His beloved sister Fan, who brings him home. She is Fred’s mother.',
        'Fezziwig’s joyful Christmas party shows how a generous employer creates happiness.',
        'Belle releases him from their engagement because a “golden” idol has replaced her.',
        'He sees Belle’s happy family, begs the spirit to stop and presses its cap down over its light.',
      ],
      more: [
        ['In detail', [
          'The spirit is both childlike and old, with light streaming from its head, holly in its hand and summer flowers on its dress.',
          'Scrooge sees his boyhood town and weeps, remembering fictional heroes like Ali Baba who kept him company.',
          'Fan arrives to take him home, saying their father is much kinder than he used to be.',
          'Fezziwig’s warehouse is cleared for dancing; moved, Scrooge wishes he could say a word or two to his own clerk.',
          'Belle says he fears the world too much and releases him “with a full heart, for the love of him you once were”.',
          'Years later, Belle is surrounded by children; her husband mentions seeing Scrooge alone in his office as Marley lay dying.',
        ]],
        ['Key details to use', [
          'A hint that Scrooge’s father was harsh, explaining his loneliness.',
          'His first signs of change: tears, regret about a carol singer he chased away, thoughts of Bob.',
          'He tries to extinguish the spirit’s light: resistance to painful truth.',
        ]],
        ['Model sentence', [
          'In Stave 2 Dickens reveals the origins of Scrooge’s isolation, so the reader’s judgement shifts towards pity: a man taught by neglect that people leave has learned to love only what cannot abandon him.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 2, the lonely schoolboy), how does Dickens present Scrooge’s past? Write about: how Dickens presents Scrooge’s past in this extract; how Dickens presents Scrooge’s past in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens explains Scrooge rather than excusing him',
          '✓ AO2: the light from the Ghost; “A solitary child, neglected by his friends”',
          '✓ AO3: Dickens’s own lonely childhood and the blacking factory',
          '✓ Whole novel: Belle’s “golden” idol shows the choice he made',
        ]],
      ],
      figs: [
        ['', 'e-acc-staves', ''],
      ],
      g9: 'By showing a neglected child, Dickens explains Scrooge rather than excusing him: his greed is a defence built on early hurt. People are shaped by circumstance, so society shares responsibility for them.',
    },
    'Stave 3': {
      s: 'The Ghost of Christmas Present shows how others celebrate, and confronts Scrooge with his own words.',
      p: [
        'A giant spirit surrounded by a feast, carrying a torch shaped like a horn of plenty.',
        'The Cratchits’ modest but joyful dinner; Tiny Tim’s frailty; Bob toasts Scrooge as “the Founder of the Feast”.',
        'The spirit warns that Tim will die and throws Scrooge’s “surplus population” back at him.',
        'Christmas in a miners’ hut, a lighthouse and a ship; Fred’s party laughs at and pities Scrooge.',
        'Beneath the spirit’s robe: the children Ignorance and Want.',
      ],
      more: [
        ['In detail', [
          'Scrooge’s room is transformed with greenery and a feast; the spirit invites him to come in and know him better.',
          'The streets are joyful; the spirit sprinkles incense from his torch to soothe quarrels.',
          'The Cratchits: Mrs Cratchit in a twice-turned gown, a small goose made to stretch, the triumphant pudding, Tim’s blessing.',
          'Mrs Cratchit refuses to toast Scrooge until Bob insists, for the day’s sake.',
          'The spirit shows Christmas in remote places: miners, a lighthouse, a ship at sea.',
          'At Fred’s party, Fred defends Scrooge as someone to pity. In the game “Yes and No”, the answer is Scrooge.',
          'Ignorance and Want appear; the clock strikes twelve; a hooded phantom approaches.',
        ]],
        ['Key details to use', [
          'Poverty is shown with dignity, not as moral failure.',
          'Christmas joy reaches the poorest and the loneliest.',
          'Scrooge is laughed at: the first time we see how others see him.',
        ]],
        ['Model sentence', [
          'Dickens stages the Cratchits’ Christmas as a miniature of his whole argument: a family with almost nothing creates a feast of love, exposing that Scrooge’s wealth has bought him nothing of value.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, Christmas dinner), how does Dickens present the Cratchit family? Write about: how Dickens presents the Cratchit family in this extract; how Dickens presents the Cratchit family in the novel as a whole. [30 marks]',
          '✓ AO1: the Cratchits are poor but rich in love',
          '✓ AO2: warm, busy description; Bob’s toast to “the Founder of the Feast”',
          '✓ AO3: poverty, child illness and the working poor',
          '✓ Whole novel: Tiny Tim’s fate depends on Scrooge’s change',
        ]],
      ],
      figs: [
        ['', 'e-acc-staves', ''],
      ],
      g9: 'The stave works like a mirror: Scrooge hears his own Malthusian language and is shamed. The Cratchits give poverty a face, turning an economic theory into a dying child.',
    },
    'Stave 4': {
      s: 'The silent Ghost of Christmas Yet to Come shows a future in which Scrooge dies unmourned.',
      p: [
        'Businessmen joke that they will only attend the funeral if lunch is provided.',
        'In Old Joe’s shop, thieves sell the dead man’s belongings, even his bed curtains.',
        'The Cratchits grieve quietly for Tiny Tim.',
        'Scrooge finds his own name on a neglected grave and pleads that he can still change.',
      ],
      more: [
        ['In detail', [
          'The phantom is shrouded in black, revealing only one outstretched hand.',
          'On the Exchange, businessmen chat about a death; one will go to the funeral only if lunch is provided.',
          'In Old Joe’s shop, a charwoman, a laundress and an undertaker’s man sell the dead man’s belongings, even the shirt from his body.',
          'A couple who owed the dead man money are relieved he has died.',
          'The Cratchits are quiet; Bob has visited Tim’s grave and promises they will never forget him.',
          'In a neglected churchyard Scrooge reads his own name and clutches at the spirit’s robe.',
        ]],
        ['Key details to use', [
          'Scrooge asks to see any tenderness connected with a death; the only tenderness shown is for Tim.',
          'The phantom shrinks into a bedpost: the vision ends with a safe, domestic image.',
          'Scrooge’s pleas move from fear to genuine repentance.',
        ]],
        ['Model sentence', [
          'The darkest stave delivers the novella’s most ruthless image of isolation: the man who valued possessions above people is literally stripped of them by the poor he despised.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 4, the Ghost of Christmas Yet to Come), how does Dickens present fear? Write about: how Dickens presents fear in this extract; how Dickens presents fear in the novel as a whole. [30 marks]',
          '✓ AO1: fear finally completes Scrooge’s change',
          '✓ AO2: the silent, pointing Ghost; the gothic graveyard',
          '✓ AO3: Victorian ideas of judgement and death',
          '✓ Whole novel: “I will honour Christmas in my heart”',
        ]],
      ],
      figs: [
        ['', 'e-acc-staves', ''],
      ],
      g9: 'The most Gothic stave delivers the strongest persuasion through fear. The spirit’s silence forces Scrooge, and the reader, to interpret the evidence, and his plea that the future can be altered turns prophecy into a call to action.',
    },
    'Stave 5': {
      s: 'Scrooge wakes on Christmas morning transformed and puts things right.',
      p: [
        'Overflowing with joy, he laughs and calls himself as light as a feather.',
        'He sends the prize turkey to the Cratchits anonymously.',
        'He promises a huge donation to the charity collector he insulted.',
        'He joins Fred’s party, raises Bob’s salary and becomes a “second father” to Tiny Tim.',
        'The narrator confirms he kept Christmas well for the rest of his life.',
      ],
      more: [
        ['In detail', [
          'Scrooge wakes in his own bed and laughs a splendid laugh after years out of practice.',
          'He asks a boy what day it is and orders the prize turkey, twice the size of Tiny Tim, for the Cratchits.',
          'He meets a charity collector and whispers a donation that astonishes him.',
          'At Fred’s house he is welcomed without hesitation.',
          'On Boxing Day he pretends to scold Bob for being late, then raises his salary.',
          'He becomes as good a man as the city knew; some laugh at the change and he lets them.',
        ]],
        ['Key details to use', [
          'Every encounter mirrors one in Stave 1.',
          'Laughter and light replace cold and darkness.',
          'Joy is presented as infectious and generous.',
        ]],
        ['Model sentence', [
          'Stave 5 is built as a mirror of Stave 1, so Scrooge’s redemption becomes visible through action: the man who refused every request now gives before he is asked.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 5, Christmas morning), how does Dickens present Scrooge’s transformation? Write about: how Dickens presents Scrooge’s transformation in this extract; how Dickens presents Scrooge’s transformation in the novel as a whole. [30 marks]',
          '✓ AO1: Scrooge’s change is joyful and complete',
          '✓ AO2: similes “as light as a feather… as merry as a schoolboy”; bright weather; actions not words',
          '✓ AO3: Dickens’s message to rich readers in 1843',
          '✓ Whole novel: contrast every Stave 1 behaviour',
        ]],
        ['Common mistakes', [
          'Saying he changes only out of fear: he also changes from love and joy.',
        ]],
      ],
      figs: [
        ['', 'e-acc-arc', ''],
      ],
      g9: 'Stave 5 mirrors Stave 1: each refusal becomes generosity. Dickens makes kindness joyful rather than dutiful, and the closing blessing, “God bless Us, Every One!”, extends the message to the reader.',
    },

    /* ---- Characters ---- */
    'Scrooge': {
      s: 'A miserly businessman who is transformed into a generous, loving man.',
      p: [
        '<b>Stave 1:</b> cold, isolated and cruel to the poor.',
        '<b>Stave 2:</b> we see the lonely child and the young man who chose money over love.',
        '<b>Staves 3–4:</b> increasingly moved, he asks whether Tim will live and begs to change.',
        '<b>Stave 5:</b> joyful, generous and part of society again.',
        'Dickens describes him through cold imagery and long lists of grasping verbs.',
      ],
      more: [
        ['Key relationships', [
          '<b>Fred:</b> rejected, then embraced.',
          '<b>Bob:</b> exploited, then rewarded.',
          '<b>Marley:</b> his mirror and his warning.',
          '<b>Belle:</b> the love he lost to greed.',
          '<b>Tiny Tim:</b> the child who unlocks his compassion.',
        ]],
        ['How Dickens presents him', [
          'Cold imagery: frost and ice; “hard and sharp as flint”.',
          'Isolation imagery: the oyster and his dark rooms.',
          'Comedy keeps him human; he is never wholly monstrous.',
          'Stave 5 uses exclamations, laughter and giddy similes.',
        ]],
        ['Model sentence', [
          'Dickens presents Scrooge’s transformation as a thaw: the frost that clung to his “wiry chin” in Stave 1 melts into the glorious sunshine of Stave 5, aligning moral rebirth with the warmth of the natural world.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the charity collectors), how does Dickens present Scrooge? Write about: how Dickens presents Scrooge in this extract; how Dickens presents Scrooge in the novel as a whole. [30 marks]',
          '✓ AO1: Scrooge is a symbol of the selfish rich who can be redeemed',
          '✓ AO2: harsh questions “Are there no prisons?”; cold imagery',
          '✓ AO3: the Poor Law, workhouses and Malthus',
          '✓ Whole novel: his change is shown through the same people he once rejected',
        ]],
        ['Common mistakes', [
          'Writing about Scrooge as a real person only: he is also Dickens’s construct.',
        ]],
      ],
      figs: [
        ['', 'e-acc-arc', ''],
        ['', 'e-acc-chars', ''],
      ],
      g9: 'Scrooge is less a realistic person than a moral vehicle: if the most hardened man can change, so can Dickens’s middle-class readers. His transformation is both personal (joy, family) and social (charity, fair wages).',
    },
    'Bob Cratchit': {
      s: 'Scrooge’s underpaid, loyal clerk: the face of the hardworking poor.',
      p: [
        'Works in a freezing office for low wages.',
        'A devoted father who carries Tiny Tim on his shoulder.',
        'Toasts Scrooge as “the Founder of the Feast” despite his treatment.',
        'Grieves for Tim in Stave 4 and receives a raise in Stave 5.',
      ],
      more: [
        ['Key moments', [
          '<b>Stave 1:</b> works in a tiny, freezing office, then slides down Cornhill twenty times in celebration on his way home.',
          '<b>Stave 3:</b> carries Tim and toasts Scrooge.',
          '<b>Stave 4:</b> breaks down after visiting Tim’s grave.',
          '<b>Stave 5:</b> receives a raise and a bowl of smoking bishop.',
        ]],
        ['Model sentence', [
          'Dickens uses Bob’s cheerful endurance to challenge stereotypes of the idle poor, while his meagre wage exposes how even the most diligent workers were trapped in poverty.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the cold office), how does Dickens present Bob Cratchit? Write about: how Dickens presents Bob Cratchit in this extract; how Dickens presents Bob Cratchit in the novel as a whole. [30 marks]',
          '✓ AO1: Bob represents the decent working poor',
          '✓ AO2: the single coal; his warm humour despite hardship',
          '✓ AO3: low wages and long hours for clerks',
          '✓ Whole novel: his toast to Scrooge in Stave 3 and his rise in Stave 5',
        ]],
      ],
      g9: 'Dickens idealises Bob to challenge the prejudice that the poor are idle or immoral. His forgiving nature also criticises employers who exploit their workers’ loyalty and goodwill.',
    },
    'Tiny Tim': {
      s: 'Bob’s disabled son and the novella’s symbol of innocent suffering.',
      p: [
        'Cheerful and devout despite his illness.',
        'His likely death in Stave 3 is the moment Scrooge truly begins to care.',
        'His absence in Stave 4 is the emotional climax.',
        'In Stave 5 he “did NOT die”, and Scrooge becomes like a second father to him.',
      ],
      more: [
        ['Key moments', [
          '<b>Stave 3:</b> hopes people noticed him in church, so they remember who made lame beggars walk and blind men see.',
          '<b>Stave 3:</b> his blessing at dinner.',
          '<b>Stave 4:</b> his empty seat and his crutch, carefully preserved.',
          '<b>Stave 5:</b> he lives.',
        ]],
        ['Model sentence', [
          'Tiny Tim embodies the Christian heart of the novella: his wish that churchgoers remember who healed the lame turns his disability into a challenge to the reader’s conscience.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, the Cratchits’ Christmas), how does Dickens present Tiny Tim? Write about: how Dickens presents Tiny Tim in this extract; how Dickens presents Tiny Tim in the novel as a whole. [30 marks]',
          '✓ AO1: Tiny Tim makes the cost of greed personal',
          '✓ AO2: pathos; “God bless Us, Every One!”',
          '✓ AO3: child mortality and disease among the poor',
          '✓ Whole novel: the Ghost throws “surplus population” back at Scrooge',
        ]],
        ['Common mistakes', [
          'Treating him as just sad: he is a device to move both Scrooge and the reader.',
        ]],
      ],
      g9: 'Tim is deliberately sentimental: Dickens uses pathos to turn statistics about child mortality into a single child readers love, so the cost of greed becomes personal.',
    },
    'Fred': {
      s: 'Scrooge’s cheerful nephew, who never gives up on him.',
      p: [
        'Invites Scrooge to Christmas dinner every year despite rejection.',
        'Defends Christmas as a kind, forgiving, charitable time.',
        'Pities his uncle rather than hating him.',
        'Welcomes Scrooge warmly in Stave 5.',
        'Scrooge’s nephew, the son of his beloved sister Fan; warm, cheerful and generous, he keeps inviting Scrooge to Christmas dinner despite rejection.',
        'He defends Christmas as “a kind, forgiving, charitable, pleasant time”, voicing Dickens’s ideas.',
        'Function: a foil to Scrooge, showing that people can be poor-ish and still happy, and that family and forgiveness matter; his welcome in Stave 5 shows Scrooge’s redemption is complete.',
      ],
      more: [
        ['Key moments', [
          '<b>Stave 1:</b> defends Christmas in a passionate speech.',
          '<b>Stave 3:</b> laughs at Scrooge but pities him, and plays games with his guests.',
          '<b>Stave 5:</b> welcomes Scrooge without hesitation.',
        ]],
        ['Model sentence', [
          'Fred’s unwavering warmth presents Dickens’s ideal response to the Scrooges of society: patient goodwill rather than resentment.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Fred visits Scrooge), how does Dickens present Fred? Write about: how Dickens presents Fred in this extract; how Dickens presents Fred in the novel as a whole. [30 marks]',
          '✓ AO1: Fred embodies the Christmas spirit Scrooge rejects',
          '✓ AO2: Fred’s list “a kind, forgiving, charitable, pleasant time”',
          '✓ AO3: Dickens’s Christian values of forgiveness',
          '✓ Whole novel: Scrooge accepts his invitation in Stave 5',
        ]],
      ],
      g9: 'Fred embodies the Christmas spirit and is Scrooge’s foil. As Fan’s son he connects Scrooge to the love he lost, so reconciling with Fred reunites Scrooge with his own past.',
    },
    'Jacob Marley': {
      s: 'Scrooge’s dead business partner, whose ghost warns him to change.',
      p: [
        'Dead for seven years; Scrooge was his only mourner.',
        'Appears in a chain made of cash-boxes, keys and ledgers.',
        'Regrets ignoring humanity: “Mankind was my business”.',
        'Arranges the three spirits’ visits as Scrooge’s last chance.',
      ],
      more: [
        ['Key details', [
          'His face appears in the door knocker with a dismal light about it.',
          'His chain is long and wound around him like a tail.',
          'He can never rest: endless wandering is his punishment.',
          'He shows Scrooge phantoms who long to help a woman and child but no longer can.',
        ]],
        ['Model sentence', [
          'Marley’s eternal regret that he can no longer help the poor makes Dickens’s warning chillingly practical: compassion is only possible in life, and the chance can be lost for ever.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Marley’s ghost), how does Dickens present the consequences of greed? Write about: how Dickens presents the consequences of greed in this extract; how Dickens presents the consequences of greed in the novel as a whole. [30 marks]',
          '✓ AO1: Marley is a warning of what Scrooge will become',
          '✓ AO2: the chain “forged in life”; gothic description',
          '✓ AO3: Christian ideas of judgement',
          '✓ Whole novel: “Mankind was my business” sets out the message',
        ]],
      ],
      g9: 'Marley is the future Scrooge would have had, so his doom makes the stakes eternal. He redefines “business” as moral duty, a direct attack on capitalist values.',
    },
    'Ghost of Christmas Past': {
      s: 'A strange, shifting spirit with a bright light shining from its head.',
      p: [
        'Looks like both a child and an old man, fitting for memory.',
        'Its light represents truth and understanding.',
        'Shows Scrooge scenes he has tried to forget.',
        'Scrooge forces its cap down to put out the light, but light still streams from under it.',
        'A strange, shifting figure, both child and old man, with a bright light shining from its head — symbolising memory and truth — and a cap to extinguish it.',
        'Shows Scrooge his lonely childhood, Fan, Fezziwig’s party and Belle, revealing how he became cold.',
        'Scrooge’s attempt to snuff out the light shows his reluctance to face painful truth.',
      ],
      more: [
        ['Key details', [
          'Its form keeps shifting: now one arm, now one leg, now twenty legs, now a head without a body.',
          'It holds winter holly but wears summer flowers, so memory mixes the seasons.',
          'It speaks gently but firmly: this is Scrooge’s own past, not a stranger’s.',
        ]],
        ['Model sentence', [
          'The spirit’s unstable form mirrors memory itself: fragmentary, shifting and impossible to fully control.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 2, the first Ghost), how does Dickens present memory? Write about: how Dickens presents memory in this extract; how Dickens presents memory in the novel as a whole. [30 marks]',
          '✓ AO1: memory reawakens Scrooge’s feelings',
          '✓ AO2: light imagery and the paradox of a child-old-man figure',
          '✓ AO3: Dickens’s own childhood',
          '✓ Whole novel: Scrooge tries to snuff out the light, but cannot',
        ]],
      ],
      g9: 'The light that cannot be extinguished suggests truth and conscience cannot be suppressed for ever. Memory becomes the first step towards redemption.',
    },
    'Ghost of Christmas Present': {
      s: 'A jolly giant who embodies generosity and abundance.',
      p: [
        'Surrounded by a feast, dressed in a green robe and holding a torch.',
        'Sprinkles blessings on the poor.',
        'Ages through the night, reminding Scrooge that time is short.',
        'Reveals Ignorance and Want and turns Scrooge’s words against him.',
      ],
      more: [
        ['Key details', [
          'He has more than eighteen hundred brothers, one for each Christmas since Christ’s birth.',
          'His scabbard holds no sword and is eaten with rust.',
          'He condemns those who claim to act in God’s name while harming the poor.',
        ]],
        ['Model sentence', [
          'The empty, rusted scabbard at the spirit’s side presents Christmas as a time of peace, rejecting the hostility of a society divided by wealth.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, the giant Ghost and the feast), how does Dickens present generosity? Write about: how Dickens presents generosity in this extract; how Dickens presents generosity in the novel as a whole. [30 marks]',
          '✓ AO1: the Ghost shows how Christmas should be kept',
          '✓ AO2: abundant food lists; the Ghost’s torch blessing people',
          '✓ AO3: the revival of Christmas traditions in the 1840s',
          '✓ Whole novel: Ignorance and Want under its robe',
        ]],
      ],
      g9: 'Part Father Christmas, part pagan nature spirit, he shows Christmas as a time of shared plenty. His stern warnings show that generosity carries moral weight, not just festive cheer.',
    },
    'Ghost of Christmas Yet to Come': {
      s: 'A silent, hooded phantom that shows where Scrooge’s life is heading.',
      p: [
        'Resembles the Grim Reaper.',
        'Communicates only by pointing.',
        'Scrooge fears it most of all the spirits.',
        'Leads him to his own neglected grave.',
        'Silent, hooded and dark, pointing: like the Grim Reaper; its silence makes Scrooge interpret the future himself.',
        'Shows Scrooge’s unmourned death, people stealing his possessions, and Tiny Tim’s death.',
        'Scrooge’s fear peaks; he begs to “sponge away the writing on this stone”, showing his transformation is driven partly by fear of death.',
      ],
      more: [
        ['Key details', [
          'Scrooge fears it more than any other spirit.',
          'It never speaks; its hand simply points.',
          'It finally shrinks into Scrooge’s own bedpost.',
        ]],
        ['Model sentence', [
          'Dickens makes the final spirit silent so its message cannot be argued with: the facts of an unmourned death speak for themselves.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 4, the unwatched corpse), how does Dickens present death? Write about: how Dickens presents death in this extract; how Dickens presents death in the novel as a whole. [30 marks]',
          '✓ AO1: the fear of a lonely death finishes Scrooge’s change',
          '✓ AO2: silence; the pointing hand; the thieves selling his things',
          '✓ AO3: Victorian ideas of judgement after death',
          '✓ Whole novel: contrast the mourning for Tiny Tim',
        ]],
      ],
      g9: 'Its silence makes Scrooge interpret the future for himself, mirroring how readers must apply the story to their own lives. What it shows is a warning, not a certainty.',
    },
    'Fezziwig': {
      s: 'Scrooge’s old employer: a model of a generous boss.',
      p: [
        'Throws a joyful Christmas party for his apprentices and staff.',
        'Spends little money but creates great happiness.',
        'Scrooge admits Fezziwig had the power to make work a burden or a pleasure.',
        'A clear contrast with how Scrooge treats Bob.',
        'Scrooge’s old employer, who throws a joyful Christmas party for his workers.',
        'Shows how a good employer uses power to create happiness: “The happiness he gives, is quite as great as if it cost a fortune.”',
        'A contrast to Scrooge’s treatment of Bob Cratchit, highlighting Dickens’s message about employers’ responsibility.',
      ],
      more: [
        ['Key details', [
          'He calls out in a comfortable, oily, rich, fat, jovial voice.',
          'Mrs Fezziwig is “one vast substantial smile”.',
          'Everyone is included, from the housemaid to the baker.',
        ]],
        ['Model sentence', [
          'Through Fezziwig, Dickens shows an employer’s power can be used to create happiness, so Scrooge’s cruelty to Bob becomes a choice rather than a necessity.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 2, Fezziwig’s party), how does Dickens present employers? Write about: how Dickens presents employers in this extract; how Dickens presents employers in the novel as a whole. [30 marks]',
          '✓ AO1: Fezziwig shows that bosses choose how they treat workers',
          '✓ AO2: the joyful, energetic description; “quite as great as if it cost a fortune”',
          '✓ AO3: working conditions in the Industrial Revolution',
          '✓ Whole novel: contrast Scrooge and Bob, then Scrooge’s raise in Stave 5',
        ]],
      ],
      g9: 'Fezziwig proves business need not be cruel: an employer’s kindness is a choice, which makes Scrooge’s coldness indefensible.',
    },
    'Belle': {
      s: 'Scrooge’s former fiancée, who leaves him because he loves money more.',
      p: [
        'Tells him another idol, a golden one, has displaced her.',
        'Releases him with sadness rather than anger.',
        'Later seen with a loving husband and children.',
        'Shows Scrooge the family life he gave up.',
        'Scrooge’s former fiancée, who releases him because “another idol has displaced me… a golden one”.',
        'Her later happy family life shows what Scrooge lost through greed; Scrooge finds this vision unbearable.',
      ],
      more: [
        ['Key details', [
          'She wears mourning dress, with tears in her eyes.',
          'She sees that he fears the world too much.',
          'She releases him “with a full heart, for the love of him you once were”.',
        ]],
        ['Model sentence', [
          'Belle’s gentle release of Scrooge, “for the love of him you once were”, shows that greed has not only cost him love but turned him into someone else entirely.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 2, Belle releases Scrooge), how does Dickens present love and greed? Write about: how Dickens presents love and greed in this extract; how Dickens presents love and greed in the novel as a whole. [30 marks]',
          '✓ AO1: Scrooge chose money over love',
          '✓ AO2: the metaphor “another idol… a golden one”',
          '✓ AO3: Victorian ideas of marriage and money',
          '✓ Whole novel: Belle’s happy family shows what he lost',
        ]],
      ],
      g9: 'Belle’s scene reveals the personal cost of greed. Her warm, crowded home is Dickens’s domestic ideal and the clearest image of what Scrooge sacrificed.',
    },
    'Ignorance and Want': {
      s: 'Two wretched children hidden under the Ghost of Christmas Present’s robe.',
      p: [
        'The boy is Ignorance; the girl is Want.',
        'They belong to “Man”, meaning society as a whole.',
        'The spirit warns Scrooge to beware them both, but most of all the boy.',
        'Scrooge is answered with his own words about prisons and workhouses.',
      ],
      more: [
        ['Key details', [
          'They are “yellow, meagre, ragged, scowling, wolfish”.',
          'Where angels might have sat, devils lurk.',
          'The spirit throws Scrooge’s words back at him: are there no prisons, no workhouses?',
        ]],
        ['Model sentence', [
          'By making Ignorance and Want the children of “Man”, Dickens insists that poverty and illiteracy are not natural misfortunes but problems society has created and must therefore solve.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, Ignorance and Want), how does Dickens present the poor? Write about: how Dickens presents the poor in this extract; how Dickens presents the poor in the novel as a whole. [30 marks]',
          '✓ AO1: the children turn social problems into a shocking image',
          '✓ AO2: animal imagery (“wolfish”); the Ghost’s warning to beware Ignorance most',
          '✓ AO3: Dickens’s visit to a Ragged School; the 1843 report on child labour',
          '✓ Whole novel: Scrooge’s own words repeated back to him',
        ]],
        ['Common mistakes', [
          'Missing that they are allegorical figures, not real children.',
        ]],
      ],
      figs: [
        ['', 'e-acc-symbols', ''],
      ],
      g9: 'An allegory aimed at the ruling class: neglecting education and poverty threatens all of society. Dickens believed ignorance bred crime and unrest, so charity is self-preservation as well as virtue.',
    },

    /* ---- Themes ---- */
    'Redemption and transformation': {
      s: 'Scrooge’s change shows that anyone can be redeemed.',
      p: [
        'Each spirit works on a different emotion: nostalgia, empathy and fear.',
        'The structure moves from cold isolation to warm community.',
        'Redemption has a Christian frame: repentance, forgiveness, salvation.',
        'Scrooge vows to live in the Past, the Present and the Future.',
      ],
      more: [
        ['Stages of change', [
          '<b>Stave 1:</b> resistance and denial.',
          '<b>Stave 2:</b> memory and regret.',
          '<b>Stave 3:</b> empathy and shame.',
          '<b>Stave 4:</b> fear and repentance.',
          '<b>Stave 5:</b> joyful action.',
        ]],
        ['Model sentence', [
          'Dickens structures redemption as a five-stage journey so that Scrooge’s change feels earned: each spirit dismantles a different defence until only compassion remains.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 5), how does Dickens present Scrooge’s change? Write about: how Dickens presents Scrooge’s change in this extract; how Dickens presents Scrooge’s change in the novel as a whole. [30 marks]',
          '✓ AO1: anyone can change, so the rich have no excuse',
          '✓ AO2: contrast between cold and warm imagery at the start and end',
          '✓ AO3: Christian redemption; Dickens’s hope for social reform',
          '✓ Whole novel: each Ghost adds a stage to the change',
        ]],
      ],
      figs: [
        ['', 'e-acc-arc', ''],
      ],
      g9: 'Redemption here is social as well as spiritual: Scrooge proves his change through actions (wages, charity, family), suggesting true transformation must benefit others.',
    },
    'Social responsibility': {
      s: 'Dickens argues that the rich have a duty to help the poor.',
      p: [
        'Marley: “Mankind was my business”.',
        'Scrooge refuses charity in Stave 1 and gives generously in Stave 5.',
        'Ignorance and Want belong to all of society.',
        'The Cratchits show the human cost of low wages.',
        'Dickens’s central message: the rich have a duty to help the poor. “Mankind was my business,” cries Marley’s ghost.',
        'Scrooge’s early views echo the harsh Poor Law: “Are there no prisons? … And the Union workhouses?”',
        'Ignorance and Want, the children under the Ghost of Christmas Present’s robe, warn society about neglecting the poor.',
      ],
      more: [
        ['Ways to argue', [
          'Individuals must act: Scrooge’s charity and Bob’s raise.',
          'Society must act: Ignorance and Want.',
          'Indifference is itself a crime: Marley’s chain.',
        ]],
        ['How to use it (AO1–AO3)', [
          'Context: written in 1843 after Dickens visited a Ragged School and read reports on child labour; he called the novella a “sledge-hammer blow” for the poor.',
        ]],
        ['Model sentence', [
          'Marley’s anguished cry that “Mankind was my business” reframes social responsibility as an obligation rather than a kindness, warning Dickens’s readers that indifference will be judged.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the charity collectors), how does Dickens present responsibility for others? Write about: how Dickens presents responsibility for others in this extract; how Dickens presents responsibility for others in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens argues that the rich must help the poor',
          '✓ AO2: Marley’s “Mankind was my business”; Scrooge’s rhetorical questions',
          '✓ AO3: the Poor Law, workhouses and Malthus',
          '✓ Whole novel: Scrooge gives to charity and raises Bob’s salary in Stave 5',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'Dickens rejects laissez-faire economics and the idea that poverty is the poor’s own fault. He calls for personal kindness but also points towards wider reform, especially education.',
    },
    'Poverty and greed': {
      s: 'Poverty is shown with sympathy; greed is shown as self-destructive.',
      p: [
        'The Cratchits are poor but loving; Old Joe’s shop shows the desperation poverty creates.',
        'Scrooge’s greed leaves him isolated and joyless.',
        'Greed is presented as idolatry, Belle’s “golden” idol.',
        'Dickens shows Victorian London’s slums and workhouses.',
      ],
      more: [
        ['Key examples', [
          'Bob’s fifteen shillings a week.',
          'The Cratchits’ small goose made to stretch.',
          'Old Joe’s grim trade in stolen goods.',
          'The miners and lighthouse keepers celebrating with almost nothing.',
        ]],
        ['Model sentence', [
          'Dickens humanises poverty through the Cratchits’ ingenuity and love, so that Scrooge’s greed, not their lack of money, becomes the real moral failure of the novella.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1), how does Dickens present greed? Write about: how Dickens presents greed in this extract; how Dickens presents greed in the novel as a whole. [30 marks]',
          '✓ AO1: greed isolates the greedy and harms the poor',
          '✓ AO2: lists of verbs; cold imagery; the “golden” idol',
          '✓ AO3: the gap between rich and poor in 1840s London',
          '✓ Whole novel: Old Joe’s shop in Stave 4 shows greed at its lowest',
        ]],
      ],
      g9: 'Greed harms the greedy as well as the poor: Scrooge’s wealth gives him no pleasure, while the Cratchits find joy in very little. Dickens reverses the usual idea of who is truly poor.',
    },
    'Family': {
      s: 'Family stands for love, belonging and community.',
      p: [
        'The Cratchits’ warmth despite hardship.',
        'Fred’s party and his persistence.',
        'Scrooge’s sister Fan and his lost chance with Belle.',
        'In Stave 5 Scrooge rejoins his family and becomes a second father to Tim.',
        'The Cratchits are poor but loving and grateful, contrasting with Scrooge’s isolation; Fred’s family gathering welcomes Scrooge in Stave 5.',
        'Family represents warmth and belonging that money cannot buy.',
      ],
      more: [
        ['Key examples', [
          'Fan and the young Scrooge.',
          'Belle’s noisy, loving household.',
          'The Cratchits, united in grief and in joy.',
          'Fred’s welcoming party.',
        ]],
        ['Model sentence', [
          'Scrooge’s return to Fred’s family table symbolises his re-entry into society, as Dickens presents the family hearth as the foundation of a compassionate community.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, the Cratchits), how does Dickens present family? Write about: how Dickens presents family in this extract; how Dickens presents family in the novel as a whole. [30 marks]',
          '✓ AO1: family offers the love money cannot buy',
          '✓ AO2: warm, crowded scenes; Fred’s party',
          '✓ AO3: Victorian ideals of the family Christmas',
          '✓ Whole novel: Scrooge’s lost sister Fan and his welcome at Fred’s',
        ]],
      ],
      g9: 'Dickens widens “family” to society: Scrooge’s new role as second father suggests the rich should care for the poor as they would for their own children.',
    },
    'The Christmas spirit': {
      s: 'Christmas represents generosity, joy and goodwill to all.',
      p: [
        'Fred defends Christmas as a time when people open their shut-up hearts.',
        'The Ghost of Christmas Present spreads plenty and blessing.',
        'Celebrations across society: miners, lighthouse keepers, sailors.',
        'Scrooge promises to keep Christmas all year.',
        'Christmas represents generosity, forgiveness and togetherness; Scrooge’s “Bah! Humbug!” shows his rejection of it.',
        'By the end Scrooge “knew how to keep Christmas well”, showing the spirit can be learned.',
      ],
      more: [
        ['Key examples', [
          'Fred’s speech in Stave 1.',
          'The Fezziwig ball.',
          'The spirit’s torch sprinkling goodwill.',
          'Scrooge’s vow to keep Christmas all year.',
        ]],
        ['Model sentence', [
          'Dickens uses Christmas as a moral test rather than a festival: to “keep Christmas well” is to practise generosity every day of the year.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Fred and Scrooge), how does Dickens present Christmas? Write about: how Dickens presents Christmas in this extract; how Dickens presents Christmas in the novel as a whole. [30 marks]',
          '✓ AO1: Christmas stands for generosity all year round',
          '✓ AO2: Fred’s list; Scrooge’s “Bah! Humbug!”',
          '✓ AO3: the Victorian revival of Christmas',
          '✓ Whole novel: “he knew how to keep Christmas well”',
        ]],
      ],
      g9: 'Christmas is a moral practice, not a single day. Dickens helped shape the Victorian Christmas, using a popular festival to carry a serious social argument.',
    },
    'Time': {
      s: 'Past, present and future structure Scrooge’s redemption.',
      p: [
        'Three spirits, each from a different time.',
        'Bells and clocks mark the hours and build urgency.',
        'The Ghost of Christmas Present ages in a single night.',
        'Scrooge wakes to find it is still Christmas Day: he has time to change.',
        'The three ghosts structure the novella around past, present and future; the bells and clocks mark time running out.',
        'In Stave 5 Scrooge is overjoyed it is still Christmas Day: he still has time to change, giving a message of hope.',
      ],
      more: [
        ['Key examples', [
          'Bells chime the arrival of each spirit.',
          'Scrooge is unsure whether one night or three have passed.',
          'Scrooge asks whether the future visions are shadows of what will be, or only of what may be.',
        ]],
        ['Model sentence', [
          'Dickens compresses three spirits into a single night, so the urgency of Scrooge’s redemption becomes a reminder that the opportunity to change is always running out.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 4, at the grave), how does Dickens present time? Write about: how Dickens presents time in this extract; how Dickens presents time in the novel as a whole. [30 marks]',
          '✓ AO1: there is still time to change',
          '✓ AO2: bells and clocks; the structure of past, present and future',
          '✓ AO3: Christian ideas of repentance before death',
          '✓ Whole novel: “I will live in the Past, the Present, and the Future”',
        ]],
      ],
      g9: 'Redemption requires all three: learning from the past, empathising in the present and fearing the future. Dickens suggests it is never too late, but time is always running out.',
    },

    /* ---- Context ---- */
    'Victorian England': {
      s: 'Published in 1843, in a time of rapid industrial and social change.',
      p: [
        'A huge gap between rich and poor.',
        'Overcrowded cities, disease and child labour.',
        'A strong Christian moral culture, alongside widespread hypocrisy.',
        'A growing middle class: the novella’s main readers.',
        'Rapid urbanisation and the Industrial Revolution created great wealth and extreme poverty; London had overcrowded slums, disease and child labour.',
        'Christmas traditions were being revived in the 1840s (Christmas cards, trees); Dickens helped shape the modern idea of Christmas.',
      ],
      more: [
        ['Using it', [
          'Link Scrooge to the attitudes of the wealthy middle class.',
          'Link the Cratchits to the working poor.',
          'Use Christian values to explain the redemption plot.',
        ]],
        ['Model sentence', [
          'Writing for a prosperous middle-class readership, Dickens disguises social criticism as a festive ghost story, so readers are entertained into recognising their own complacency.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 3, Ignorance and Want), how does Dickens present poverty? Write about: how Dickens presents poverty in this extract; how Dickens presents poverty in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens makes readers face poverty',
          '✓ AO2: shocking imagery and direct address',
          '✓ AO3: urban slums, child labour and disease',
          '✓ Whole novel: the poor are shown with dignity',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'Dickens targeted the comfortable middle class. Scrooge is a version of them, so the novella asks readers to recognise themselves and change.',
    },
    'The Poor Law and workhouses': {
      s: 'The 1834 Poor Law Amendment Act pushed the poor into harsh workhouses.',
      p: [
        'Workhouses were deliberately unpleasant to discourage people from asking for help.',
        'Families were separated; food and conditions were poor.',
        'Scrooge asks whether prisons and workhouses are still running, implying the poor deserve them.',
        'Many preferred to starve rather than enter one.',
      ],
      more: [
        ['Key facts', [
          'The 1834 Act ended most “outdoor relief” (help given at home).',
          'Workhouses followed the principle of “less eligibility”: conditions had to be worse than the poorest job outside.',
          'Dickens had already attacked workhouses in <i>Oliver Twist</i> (1837–39).',
        ]],
        ['Model sentence', [
          'When Scrooge asks whether the workhouses are “still in operation”, Dickens exposes the moral bankruptcy of a system that punished poverty as though it were a crime.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, “Are there no prisons?”), how does Dickens present Scrooge’s attitude to the poor? Write about: how Dickens presents Scrooge’s attitude to the poor in this extract; how Dickens presents Scrooge’s attitude to the poor in the novel as a whole. [30 marks]',
          '✓ AO1: Scrooge repeats the harsh views of his time',
          '✓ AO2: rhetorical questions; cold tone',
          '✓ AO3: the 1834 Poor Law Amendment Act made workhouses deliberately harsh',
          '✓ Whole novel: his words are turned back on him in Stave 3',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'Scrooge voices the official attitude of the time. The Ghost repeats his words to expose how cruel this “respectable” policy sounds when applied to a real child.',
    },
    'Dickens’s life and views': {
      s: 'Dickens’s own childhood poverty fuelled his anger at injustice.',
      p: [
        'At 12 he worked in a blacking factory while his father was in the Marshalsea debtors’ prison.',
        'He visited ragged schools for poor children.',
        'He was shocked by an 1843 government report on child labour.',
        'He wrote the novella quickly, hoping it would strike a powerful blow for the poor.',
      ],
      more: [
        ['Key facts', [
          'Born in 1812; his father was imprisoned for debt in 1824.',
          'He worked at Warren’s Blacking warehouse, pasting labels on pots.',
          'He wrote the novella in about six weeks in late 1843.',
          'He later gave public readings of it to huge audiences.',
        ]],
        ['Model sentence', [
          'Dickens’s own experience of childhood poverty lends the novella its urgency: the “solitary child” of Stave 2 is as much a memory of the author as of Scrooge.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 2, the lonely schoolboy), how does Dickens present childhood? Write about: how Dickens presents childhood in this extract; how Dickens presents childhood in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens uses Scrooge’s past to explain how people become cold',
          '✓ AO2: pathos and memory',
          '✓ AO3: Dickens worked in a blacking factory at 12 while his father was in a debtors’ prison',
          '✓ Whole novel: his concern for poor children, Tiny Tim and Ignorance and Want',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'The lonely boy in Stave 2 echoes Dickens’s own neglected childhood, giving the social message a personal urgency.',
    },
    'Malthus and population': {
      s: 'Thomas Malthus argued that population growth would outstrip the food supply.',
      p: [
        'His <i>Essay on the Principle of Population</i> (1798) influenced economists.',
        'Some used it to argue against helping the poor.',
        'Scrooge’s “decrease the surplus population” echoes this thinking.',
        'The Ghost of Christmas Present throws the phrase back at him over Tiny Tim.',
        'Thomas Malthus argued that population growth would outstrip food supply, so the poor dying reduced the “surplus population”.',
        'Scrooge echoes this: “decrease the surplus population”; the Ghost later throws his words back at him regarding Tiny Tim, exposing their cruelty.',
      ],
      more: [
        ['Model sentence', [
          'By putting Malthus’s language in Scrooge’s mouth and then applying it to Tiny Tim, Dickens dismantles an economic theory by revealing the human cost it conceals.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, “decrease the surplus population”), how does Dickens present Scrooge’s attitude to the poor? Write about: how Dickens presents Scrooge’s attitude to the poor in this extract; how Dickens presents Scrooge’s attitude to the poor in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens attacks a cold, numbers-only view of people',
          '✓ AO2: the phrase repeated back by the Ghost in Stave 3',
          '✓ AO3: Thomas Malthus’s theory (1798) that population outstrips food',
          '✓ Whole novel: Tiny Tim gives the “surplus” a face',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'Dickens defeats Malthusian thinking by giving the “surplus” a face: the theory collapses when the surplus is a beloved child.',
    },
    'The Industrial Revolution': {
      s: 'Industrialisation brought wealth for some and misery for many.',
      p: [
        'Factories and mines employed children in dangerous conditions.',
        'Cities grew rapidly; fog and pollution filled London.',
        'Laissez-faire capitalism meant little government intervention.',
        'Wealth gathered in the hands of businessmen like Scrooge.',
        'Factories and cities grew rapidly; many workers lived in poverty with long hours and low wages, including children.',
        'Dickens worked in a blacking factory aged 12 when his father was in a debtors’ prison, which shaped his sympathy for the poor.',
      ],
      more: [
        ['Key facts', [
          'London’s population roughly doubled in the first half of the century.',
          'Children worked in factories, mines and as chimney sweeps.',
          'The 1843 Children’s Employment Commission report shocked Dickens.',
        ]],
        ['Model sentence', [
          'The thick, choking fog of Stave 1 evokes industrial London itself, a city whose prosperity was built on the poverty its wealthy citizens refused to see.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Bob in the counting-house), how does Dickens present work? Write about: how Dickens presents work in this extract; how Dickens presents work in the novel as a whole. [30 marks]',
          '✓ AO1: work can be cruel or kind depending on the employer',
          '✓ AO2: the cold office against Fezziwig’s warm warehouse',
          '✓ AO3: long hours, low wages and child labour',
          '✓ Whole novel: Scrooge raises Bob’s salary',
        ]],
      ],
      figs: [
        ['', 'e-acc-context', ''],
      ],
      g9: 'The novella’s fog and cold can be read as the industrial city itself: Dickens links environmental darkness with moral darkness.',
    },

    /* ---- Writer’s methods ---- */
    'Novella structure': {
      s: 'Five short “staves” follow a clear, circular shape.',
      p: [
        'A “stave” is a verse of a song, fitting for a Christmas carol.',
        'Each stave has a purpose: warning, memory, empathy, fear, transformation.',
        'Staves 1 and 5 mirror each other (Fred, the charity collectors, Bob).',
        'The short length made it affordable and easy to read aloud.',
      ],
      more: [
        ['Mirror moments', [
          'Fred’s invitation: refused in Stave 1, accepted in Stave 5.',
          'The charity collectors: dismissed, then rewarded.',
          'Bob: grudged a day off, then given a raise.',
          'Scrooge’s house: dark and cold, then bright.',
        ]],
        ['Model sentence', [
          'The circular structure, closing on the same characters it opens with, makes the transformation unmistakable: the world stays the same, but Scrooge no longer does.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1 and Stave 5), how does Dickens present change? Write about: how Dickens presents change in this extract; how Dickens presents change in the novel as a whole. [30 marks]',
          '✓ AO1: the circular structure shows how complete the change is',
          '✓ AO2: five staves like a carol; mirror moments at the start and end',
          '✓ AO3: written to be read aloud, quickly, at Christmas',
          '✓ Whole novel: each Ghost moves through time',
        ]],
      ],
      figs: [
        ['', 'e-acc-staves', ''],
      ],
      g9: 'The mirrored structure makes the transformation measurable: the reader can tick off each reversal, turning the story into a persuasive moral demonstration.',
    },
    'The narrator': {
      s: 'A warm, chatty, intrusive narrator guides the reader.',
      p: [
        'Speaks directly to the reader, as if sitting beside them.',
        'Uses humour and irony (Marley as dead as a door-nail).',
        'Comments on and judges characters.',
        'Makes the story feel like a tale told aloud by the fire.',
        'A friendly, chatty first-person narrator addresses the reader directly (“I am standing in the spirit at your elbow”), as if telling a fireside story.',
        'Humour and direct address make the moral message persuasive rather than preachy.',
      ],
      more: [
        ['Key features', [
          'Opens with comic musing on why “dead as a door-nail” is a saying.',
          'Claims to stand “in the spirit at your elbow”.',
          'Uses the second person and rhetorical questions.',
        ]],
        ['Model sentence', [
          'Dickens’s conversational narrator, standing figuratively at the reader’s elbow, turns moral instruction into intimate storytelling, making the reader a participant rather than a pupil.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the opening), how does Dickens present Scrooge? Write about: how Dickens presents Scrooge in this extract; how Dickens presents Scrooge in the novel as a whole. [30 marks]',
          '✓ AO1: the narrator guides the reader’s judgement',
          '✓ AO2: direct address, humour and asides',
          '✓ AO3: Dickens performed public readings of the book',
          '✓ Whole novel: the warm final narration in Stave 5',
        ]],
      ],
      g9: 'The friendly narrator builds trust, so his moral guidance feels like advice from a friend rather than a lecture. That makes the social message easier to accept.',
    },
    'Symbolism and allegory': {
      s: 'Characters and objects stand for bigger ideas.',
      p: [
        'Marley’s chain: the burden of a selfish life.',
        'The spirits’ light: truth and memory.',
        'Ignorance and Want: society’s neglected problems.',
        'Tiny Tim: innocent victims of poverty.',
        'Cold and fog: Scrooge’s isolation.',
        'Allegory: a story with a moral meaning; Scrooge represents the greedy, uncaring rich.',
        'Symbols: cold and fog (Scrooge’s coldness), Marley’s chains (the consequences of greed), light (truth, the Ghost of Christmas Past), Ignorance and Want.',
      ],
      more: [
        ['Model sentence', [
          'Marley’s chain, made of “cash-boxes, keys, padlocks, ledgers”, is Dickens’s most vivid allegory: the tools of business become the instruments of eternal imprisonment.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, Marley’s chain), how does Dickens present greed and its consequences? Write about: how Dickens presents greed and its consequences in this extract; how Dickens presents greed and its consequences in the novel as a whole. [30 marks]',
          '✓ AO1: the story works as a moral allegory',
          '✓ AO2: symbols: the chain, light, cold, Ignorance and Want',
          '✓ AO3: the Christian morality tale',
          '✓ Whole novel: each symbol is reversed in Stave 5',
        ]],
      ],
      figs: [
        ['', 'e-acc-symbols', ''],
      ],
      g9: 'As a moral allegory the novella works like a parable: its symbols are simple so the lesson is unmistakable, which suits Dickens’s aim of reaching a wide readership.',
    },
    'Setting and pathetic fallacy': {
      s: 'Weather and setting reflect characters’ moods and morals.',
      p: [
        'Stave 1: fog, cold and darkness surround Scrooge.',
        'Scrooge likes darkness because it is cheap.',
        'The Cratchits’ small home is warm and lively.',
        'Stave 5: bright, clear, cold, “glorious” weather.',
        'Stave 1: “cold, bleak, biting weather”, fog and darkness reflect Scrooge’s character.',
        'Stave 5: “clear, bright, jovial” weather reflects his transformation.',
      ],
      more: [
        ['Model sentence', [
          'Dickens externalises Scrooge’s moral state through the weather: the fog that comes “pouring in at every chink and keyhole” mirrors the coldness seeping out of him into the world.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the foggy streets), how does Dickens present Scrooge’s character? Write about: how Dickens presents Scrooge’s character in this extract; how Dickens presents Scrooge’s character in the novel as a whole. [30 marks]',
          '✓ AO1: the weather mirrors Scrooge',
          '✓ AO2: fog, cold and darkness against the bright frosty Stave 5',
          '✓ AO3: real London smog and slums',
          '✓ Whole novel: “darkness is cheap, and Scrooge liked it”',
        ]],
      ],
      figs: [
        ['', 'e-acc-symbols', ''],
      ],
      g9: 'The weather changes because Scrooge does: the world brightens as he does, suggesting our perception of life depends on our moral state.',
    },
    'Dickens’s language': {
      s: 'Vivid, playful language makes the moral message memorable.',
      p: [
        'Lists of verbs and adjectives (“squeezing, wrenching, grasping…”).',
        'Similes such as “solitary as an oyster”.',
        'Hyperbole and humour.',
        'Rich sensory description of food and celebration.',
        'Exclamations and short sentences in Stave 5 show Scrooge’s excitement.',
        'Lists and similes: “hard and sharp as flint”; a long list of adjectives (“squeezing, wrenching, grasping, scraping, clutching, covetous, old sinner”) emphasises his greed.',
        'Contrast between cold/warm and dark/light imagery runs through the text.',
      ],
      more: [
        ['Model sentence', [
          'The breathless list of present participles, “squeezing, wrenching, grasping”, enacts the relentless energy of Scrooge’s greed, as if the sentence itself cannot stop accumulating.',
        ]],
        ['Exam-style question', [
          'Starting with this extract (Stave 1, the description of Scrooge), how does Dickens present Scrooge? Write about: how Dickens presents Scrooge in this extract; how Dickens presents Scrooge in the novel as a whole. [30 marks]',
          '✓ AO1: Dickens’s style makes the moral memorable',
          '✓ AO2: lists, similes, hyperbole and contrasts',
          '✓ AO3: a story written to be read aloud',
          '✓ Whole novel: the language of Stave 5 reverses Stave 1',
        ]],
      ],
      g9: 'The style shifts with Scrooge: harsh, cold lists in Stave 1 give way to giddy similes in Stave 5, so the language itself enacts the transformation.',
    },

    /* ---- Exam skills ---- */
    'Key quotations': {
      s: 'Learn short, flexible quotations from every stave.',
      p: [
        'Aim for 15 to 20 quotes across all five staves.',
        'Include Scrooge at the start and the end, so you can show change.',
        'Learn quotes for Ignorance and Want, Marley and the Cratchits for social responsibility questions.',
        'Use the Key quotations tab to learn them and track your progress.',
      ],
      more: [
        ['A core set to learn first', [
          '“solitary as an oyster”',
          '“decrease the surplus population”',
          '“Mankind was my business”',
          '“Another idol has displaced me”',
          '“This boy is Ignorance. This girl is Want.”',
          '“I will honour Christmas in my heart”',
          '“as light as a feather”',
          '“God bless Us, Every One!”',
        ]],
      ],
      figs: [
        ['', 'e-acc-symbols', ''],
      ],
      g9: 'Pair quotes from Staves 1 and 5 to show transformation in a single sentence, such as the cold imagery of Stave 1 against the light-as-a-feather joy of Stave 5.',
    },
    'Extract to whole-text essays': {
      s: 'One question: start from the extract, then cover the whole novella (30 marks).',
      p: [
        '<b>AO1:</b> a clear argument with embedded quotations.',
        '<b>AO2:</b> analysis of Dickens’s methods.',
        '<b>AO3:</b> Victorian context linked to Dickens’s purpose.',
        'There are no SPaG marks on this question, but accuracy still matters.',
        'Spend about 45 to 50 minutes.',
      ],
      more: [
        ['Sample thesis statements', [
          'Dickens presents Scrooge’s transformation as proof that compassion, not wealth, is the true measure of a life.',
          'Through the Cratchits, Dickens challenges his middle-class readers to see the poor not as a burden but as fellow human beings.',
        ]],
        ['Common mistakes', [
          'Treating characters as real people rather than Dickens’s constructions.',
          'Forgetting to range across all five staves.',
          'Mentioning context without linking it to Dickens’s purpose.',
        ]],
      ],
      figs: [
        ['', 'e-essay-plan', ''],
        ['', 'e-ao-table', ''],
      ],
      g9: 'Frame every paragraph around Dickens’s purpose (“Dickens uses… to persuade his middle-class readers that…”). Linking methods to intention is the key to the top band.',
    },
  });

  /* ============ An Inspector Calls ============ */
  add('aic', {

    /* ---- Plot ---- */
    'Act 1': {
      s: 'A celebration dinner is interrupted by an Inspector investigating a young woman’s suicide.',
      p: [
        'Spring 1912: the Birlings celebrate Sheila’s engagement to Gerald Croft.',
        'Mr Birling gives confident speeches: there will be no war, the Titanic cannot sink, and a man should look after himself and his family.',
        'The Inspector arrives: Eva Smith has died after drinking disinfectant.',
        'Birling sacked her in 1910 for leading a strike for higher wages.',
        'Sheila had her dismissed from Milwards out of jealousy; Gerald reacts to the name Daisy Renton.',
      ],
      more: [
        ['In detail', [
          'The play opens with the family at dinner; the stage directions describe a substantial, comfortable room that is not cosy or homelike.',
          'Birling gives Gerald business advice and hints at a coming knighthood.',
          'The women leave; Birling repeats his views on looking after yourself.',
          'The Inspector shows each person a photograph individually, so no one else sees it.',
          'Sheila’s reaction is immediate guilt; Gerald’s start at the name Daisy Renton closes the act.',
        ]],
        ['Model sentence', [
          'Priestley builds Act 1 around the collision of two philosophies: Birling’s confident individualism is interrupted, quite literally, by the arrival of a voice for collective responsibility.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mr Birling in Act 1 in An Inspector Calls? Write about: what Mr Birling says and does in Act 1; how Priestley presents Mr Birling in Act 1 by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Birling is set up as a confident capitalist who will be proved wrong',
          '✓ AO2: dramatic irony (the Titanic, the war); his long speeches interrupted by the doorbell',
          '✓ AO3: Priestley’s socialism and the 1945 audience who knew the history',
          '✓ Whole play: his worry about the knighthood in Act 3',
        ]],
        ['Common mistakes', [
          'Retelling the plot of Act 1 instead of explaining Priestley’s choices.',
        ]],
      ],
      figs: [
        ['', 'e-aic-chain', ''],
      ],
      g9: 'Act 1 sets Birling up as a target: dramatic irony discredits his capitalist views before the Inspector even arrives, so the audience is primed to reject them.',
    },
    'Act 2': {
      s: 'Gerald and Mrs Birling are exposed, and the evidence begins to point at Eric.',
      p: [
        'Gerald admits he kept Daisy Renton as his mistress, then ended the affair.',
        'Sheila returns his ring, though she respects his honesty.',
        'Mrs Birling admits refusing Eva help at her charity, partly because the girl had called herself “Mrs Birling”.',
        'She insists the father of the child is to blame and should be punished.',
        'Sheila realises it is Eric; the act ends as he walks in.',
      ],
      more: [
        ['In detail', [
          'Sheila refuses to leave, determined to see the investigation through.',
          'Gerald describes meeting Daisy at the Palace bar and later setting her up in rooms.',
          'Mrs Birling tries to intimidate the Inspector and fails.',
          'The Inspector draws out her role in the charity committee’s decision.',
          'Sheila tries to warn her mother to stop before it is too late.',
        ]],
        ['Model sentence', [
          'Act 2 exposes the limits of social power: Mrs Birling’s attempts to intimidate the Inspector, which would silence a servant, have no effect on a man who represents moral rather than social authority.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mrs Birling in An Inspector Calls? Write about: Mrs Birling’s attitudes and behaviour; how Priestley presents Mrs Birling by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Mrs Birling is the play’s most stubborn character',
          '✓ AO2: dramatic irony as she blames the father of the child before Eric is revealed',
          '✓ AO3: class prejudice and the limits of Edwardian charity',
          '✓ Whole play: she still refuses responsibility at the end',
        ]],
      ],
      figs: [
        ['', 'e-aic-chain', ''],
      ],
      g9: 'Mrs Birling unknowingly condemns her own son. Priestley uses dramatic irony to show how prejudice blinds the powerful to their own responsibility.',
    },
    'Act 3': {
      s: 'Eric’s part is revealed and the Inspector delivers his final warning.',
      p: [
        'Eric met Eva in a bar, forced his way into her lodgings and later got her pregnant.',
        'He stole money from his father’s office to support her; she refused stolen money.',
        'Mrs Birling learns she turned away her own grandchild.',
        'The Inspector’s final speech: we are all responsible for one another, and if we refuse to learn it, suffering will teach us.',
        'He leaves, and the family splits between those who have learned and those who have not.',
      ],
      more: [
        ['In detail', [
          'Eric admits he was drunk and that the encounter was forced.',
          'Mrs Birling is horrified when she realises the truth.',
          'Birling is chiefly concerned about the stolen money.',
          'The Inspector summarises each person’s part before his final speech.',
          'After he leaves, Eric and Sheila argue with their parents.',
        ]],
        ['Model sentence', [
          'The Inspector’s methodical summary of each Birling’s role makes responsibility shared rather than individual, staging Priestley’s socialist belief that injustice is collective.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the Inspector’s final speech in An Inspector Calls? Write about: what the Inspector says before he leaves; how Priestley presents the Inspector’s final speech by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the speech is Priestley’s message to the audience',
          '✓ AO2: inclusive “we”; a vision of countless other Eva Smiths; a warning of suffering',
          '✓ AO3: the 1945 audience had lived through two world wars',
          '✓ Whole play: how each character responds afterwards',
        ]],
      ],
      figs: [
        ['', 'e-aic-generations', ''],
      ],
      g9: 'The final speech turns from the family to the audience: Priestley breaks the realistic frame to speak directly to 1945 Britain about the society it should build.',
    },
    'The ending': {
      s: 'The Birlings think they have escaped, until one last phone call.',
      p: [
        'Gerald learns there is no Inspector Goole on the police force.',
        'A call to the infirmary reveals no recent suicide.',
        'Mr and Mrs Birling celebrate and mock the younger generation.',
        'Sheila and Eric still feel responsible.',
        'The phone rings: a girl has just died and an inspector is on his way.',
      ],
      more: [
        ['Ways to interpret the Inspector', [
          'A real but unofficial investigator.',
          'A ghost or supernatural figure.',
          'A personification of conscience, or of Priestley himself.',
          'A visitor from the future, given Priestley’s interest in theories of time.',
        ]],
        ['Model sentence', [
          'Priestley’s final twist makes the Inspector’s identity irrelevant: what matters is whether the Birlings have learned, and the second call reveals that some have not.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the ending of the play in An Inspector Calls? Write about: the reactions to the final phone call; how Priestley presents the ending of the play by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the twist stops the audience relaxing with the Birlings',
          '✓ AO2: the cliffhanger telephone call; circular structure',
          '✓ AO3: Priestley’s interest in time; his warning to 1945',
          '✓ Whole play: who has changed and who has not',
        ]],
        ['Common mistakes', [
          'Saying the ending proves the Inspector was a ghost: keep several readings open.',
        ]],
      ],
      figs: [
        ['', 'e-aic-structure', ''],
      ],
      g9: 'The ending is a moral test: whether the Inspector was “real” does not matter, only whether the characters have changed. The time loop offers the family, and the audience, a second chance.',
    },

    /* ---- Characters ---- */
    'Inspector Goole': {
      s: 'The mysterious Inspector who exposes the family and voices Priestley’s ideas.',
      p: [
        'The stage directions give him an impression of weight, solidity and purpose.',
        'Controls the pace, dealing with one person and one line of inquiry at a time.',
        'Calm and unimpressed by status; he cuts across Birling.',
        'Seems to know events before they are revealed.',
        'His name suggests a “ghoul”, a ghostly figure.',
      ],
      more: [
        ['How he controls the room', [
          'He interrupts and corrects others.',
          'He uses short, direct questions.',
          'He refuses to be intimidated by social status.',
          'He shows emotion only at key moments, which makes it powerful.',
        ]],
        ['Model sentence', [
          'Priestley gives the Inspector control over the play’s very structure: his insistence on one line of inquiry at a time turns the evening into a sequence of confessions.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the Inspector in An Inspector Calls? Write about: how the Inspector behaves with the family; how Priestley presents the Inspector by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the Inspector is Priestley’s mouthpiece and the family’s conscience',
          '✓ AO2: short, blunt questions; controlling entrances and exits; the lighting change',
          '✓ AO3: socialism; the name “Goole” (ghoul)',
          '✓ Whole play: his final speech and mysterious identity',
        ]],
      ],
      figs: [
        ['', 'e-aic-lighting', ''],
      ],
      g9: 'Goole works as a dramatic device more than a person: conscience, judge, perhaps a visitor from the future. Keeping his nature ambiguous keeps the focus on his message rather than his identity.',
    },
    'Arthur Birling': {
      s: 'A self-made, self-important businessman who refuses to change.',
      p: [
        'A prosperous manufacturer and former Lord Mayor, hoping for a knighthood.',
        'Confidently wrong about war and the Titanic.',
        'Sacked Eva to keep labour costs low.',
        'Cares most about scandal and reputation.',
        'Ends the play unchanged, laughing at the younger generation.',
      ],
      more: [
        ['Key moments', [
          '<b>Act 1:</b> speeches on war, the Titanic and self-interest; defends sacking Eva.',
          '<b>Act 2:</b> tries to impress or threaten the Inspector with his connections.',
          '<b>Act 3:</b> wants to cover things up and save face.',
          '<b>The ending:</b> celebrates and mocks the young.',
        ]],
        ['Model sentence', [
          'Priestley undermines Birling with dramatic irony so consistently that the audience learns to distrust every opinion he holds, including his attitude to his workers.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mr Birling in An Inspector Calls? Write about: his attitudes to business and responsibility; how Priestley presents Mr Birling by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Birling stands for the selfish capitalist Priestley attacks',
          '✓ AO2: dramatic irony; pompous, long-winded speech; stage directions about his manner',
          '✓ AO3: the 1912 setting against the 1945 audience',
          '✓ Whole play: he learns nothing',
        ]],
        ['Common mistakes', [
          'Calling him evil: Priestley makes him ridiculous, which is more persuasive.',
        ]],
      ],
      g9: 'Priestley makes capitalism look foolish as well as cruel: dramatic irony undercuts Birling every time he speaks with authority, so his values are discredited before they are challenged.',
    },
    'Sybil Birling': {
      s: 'A cold, snobbish woman who denies any responsibility.',
      p: [
        'Her husband’s social superior, who corrects his manners.',
        'Chairs the Brumley Women’s Charity Organisation, which refused to help Eva.',
        'Prejudiced against working-class women.',
        'Blames the father of the child, not realising it is Eric.',
        'Remains unrepentant at the end.',
      ],
      more: [
        ['Key moments', [
          '<b>Act 1:</b> reproves her husband’s social slips.',
          '<b>Act 2:</b> dismisses Eva and blames the father.',
          '<b>Act 3:</b> horror at the truth, followed by a swift recovery.',
          '<b>The ending:</b> proud that she did not give in to the Inspector.',
        ]],
        ['Model sentence', [
          'Mrs Birling’s charity work becomes Priestley’s sharpest satire: an institution meant to help the vulnerable is used to protect her own sense of moral superiority.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mrs Birling in An Inspector Calls? Write about: her attitudes to class and charity; how Priestley presents Mrs Birling by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Mrs Birling shows the cruelty of class prejudice',
          '✓ AO2: cold, dismissive tone; dramatic irony about the father of the child',
          '✓ AO3: charity organisations and the “deserving poor”',
          '✓ Whole play: she refuses to change',
        ]],
      ],
      g9: 'She exposes the hypocrisy of upper-class charity, which helps only the “deserving” poor. Her blindness to her own son’s faults shows how class prejudice corrupts even a mother’s love.',
    },
    'Sheila Birling': {
      s: 'The character who changes most, from spoilt daughter to moral voice.',
      p: [
        'Starts excited and childish about her engagement ring.',
        'Feels deep guilt for having Eva sacked.',
        'Quickly understands the Inspector’s purpose and warns the others.',
        'Challenges her parents and hands back Gerald’s ring.',
        'Refuses to pretend nothing happened at the end.',
      ],
      more: [
        ['Key moments', [
          '<b>Act 1:</b> playful, then distraught.',
          '<b>Act 2:</b> perceptive about both the Inspector and Gerald.',
          '<b>Act 3:</b> echoes the Inspector’s message.',
          '<b>The ending:</b> refuses to return to the old attitudes.',
        ]],
        ['Model sentence', [
          'Sheila’s transformation from playful daughter to moral voice embodies Priestley’s hope that the younger generation could build a fairer society after 1945.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Sheila in An Inspector Calls? Write about: how Sheila changes; how Priestley presents Sheila by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Sheila shows the hope of the younger generation',
          '✓ AO2: her early childish words against her later sharp, perceptive warnings',
          '✓ AO3: changing roles for women by 1945',
          '✓ Whole play: she frightens her parents at the end',
        ]],
      ],
      figs: [
        ['', 'e-aic-generations', ''],
      ],
      g9: 'Sheila represents Priestley’s hope in the young. Her journey also challenges 1912 gender roles, moving from decorative fiancée to an independent, questioning woman.',
    },
    'Eric Birling': {
      s: 'The troubled son who drinks, steals and finally accepts responsibility.',
      p: [
        'Awkward and already drinking heavily in Act 1.',
        'Sympathises with the striking workers.',
        'Forced himself on Eva and got her pregnant.',
        'Stole money from his father’s business.',
        'Angrily blames his mother and accepts his guilt at the end.',
        'The son, initially immature, heavy-drinking and awkward, half shy and half assertive; he used Eva, got her pregnant and stole money from his father’s office.',
        'He accepts responsibility and is ashamed of his parents’ refusal to change, telling his father he is not the kind of father a son could turn to in trouble.',
        'Represents the younger generation’s capacity to learn, giving Priestley’s message hope.',
      ],
      more: [
        ['Key moments', [
          '<b>Act 1:</b> laughs at odd moments and sympathises with the strikers.',
          '<b>Act 3:</b> confesses and turns on his parents.',
          '<b>The ending:</b> insists that what happened still matters.',
        ]],
        ['Model sentence', [
          'Through Eric, Priestley reveals the hidden cost of upper-class respectability: a son so unheard by his parents that he turns to drink and exploitation.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Eric in An Inspector Calls? Write about: Eric’s behaviour and how he changes; how Priestley presents Eric by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Eric moves from irresponsible to genuinely ashamed',
          '✓ AO2: stage directions about his awkwardness; his outburst at his mother',
          '✓ AO3: sexual double standards; the young who fought in the wars',
          '✓ Whole play: he sides with Sheila at the end',
        ]],
      ],
      figs: [
        ['', 'e-aic-generations', ''],
      ],
      g9: 'Eric’s failings expose the hypocrisy of his respectable family: his father never listened and his mother never saw him. Privilege without moral guidance does damage.',
    },
    'Gerald Croft': {
      s: 'An upper-class businessman caught between the generations.',
      p: [
        'Son of Sir George and Lady Croft, socially above the Birlings.',
        'Agrees with Birling’s treatment of the strikers.',
        'Rescued Daisy Renton from harassment, then kept her as his mistress.',
        'Shows some genuine regret.',
        'Investigates the Inspector and tries to restore the old order.',
      ],
      more: [
        ['Key moments', [
          '<b>Act 1:</b> agrees with Birling about the strike.',
          '<b>Act 2:</b> confesses with some genuine feeling.',
          '<b>The ending:</b> proves no Inspector Goole exists and offers Sheila the ring again.',
        ]],
        ['Model sentence', [
          'Gerald’s eagerness to disprove the Inspector reveals Priestley’s concern that the privileged will always look for a loophole rather than face their responsibility.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Gerald in An Inspector Calls? Write about: Gerald’s relationship with Daisy Renton; how Priestley presents Gerald by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Gerald is caught between the generations',
          '✓ AO2: his offstage “rescue” of Daisy; his relief at the end',
          '✓ AO3: upper-class privilege and attitudes to women',
          '✓ Whole play: he sides with the older Birlings',
        ]],
      ],
      g9: 'Gerald is the most ambiguous character: his feeling for Daisy seems real, yet he slides back into his old values. He shows how easily the privileged return to comfort once the threat has passed.',
    },
    'Eva Smith (Daisy Renton)': {
      s: 'The young working-class woman whose death drives the play, though she never appears.',
      p: [
        'Sacked by Birling, dismissed by Sheila, used by Gerald and Eric and refused help by Mrs Birling.',
        'Shows dignity, refusing stolen money.',
        'Her name suggests Eve (every woman) and Smith (the commonest surname).',
        'She may be several different women, which makes her a symbol.',
        'Never seen on stage; she represents the exploited working class and, particularly, working-class women.',
        'Her name: “Eva” suggests Eve, every woman; “Smith” is the most common surname; “Daisy Renton” hints at being “rented” (used).',
        'Her fate links every member of the family, showing how individual actions combine to destroy a life.',
      ],
      more: [
        ['Model sentence', [
          'By keeping Eva offstage, Priestley turns her into a symbol of the countless working people whose suffering goes unseen by those who profit from it.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Eva Smith in An Inspector Calls? Write about: what happens to Eva Smith and why; how Priestley presents Eva Smith by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Eva represents all exploited working-class people',
          '✓ AO2: never seen on stage; her names and their meanings',
          '✓ AO3: low pay, no welfare state, few rights for women in 1912',
          '✓ Whole play: the final speech says there are countless other Eva Smiths',
        ]],
        ['Common mistakes', [
          'Treating Eva as a real person whose life we know: we only hear others’ versions of her.',
        ]],
      ],
      figs: [
        ['', 'e-aic-chain', ''],
      ],
      g9: 'Her absence is the point: she has no voice because society denies her one. The Inspector makes her stand for the countless vulnerable working people whose lives are shaped by the powerful.',
    },
    'Edna': {
      s: 'The Birlings’ maid: a small but significant reminder of the working class.',
      p: [
        'Silently serves the family.',
        'Announces the Inspector’s arrival.',
        'Works in a house where class divisions are taken for granted.',
        'Comes from the same background as Eva.',
        'The maid; she has few lines but is always present, reminding the audience of the working class serving the Birlings.',
        'She announces the Inspector, so she ushers in the moment the family’s comfortable world is challenged.',
      ],
      more: [
        ['Model sentence', [
          'Edna’s silent presence is a quiet reminder that the Birlings’ comfort depends on the labour of the class they refuse to see.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the working class in An Inspector Calls? Write about: the characters who are workers; how Priestley presents the working class by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Edna and Eva show the people the Birlings depend on',
          '✓ AO2: Edna’s few lines; her role announcing the Inspector',
          '✓ AO3: domestic service in 1912',
          '✓ Whole play: the working class have no voice on stage',
        ]],
      ],
      g9: 'Edna keeps the working class physically on stage, reminding the audience that the Birlings depend on the people they ignore.',
    },

    /* ---- Themes ---- */
    'Social responsibility': {
      s: 'The play’s central message: we are all responsible for each other.',
      p: [
        'Birling believes a man should look after only himself and his family.',
        'The Inspector argues the opposite: we are all part of one community.',
        'Each Birling contributed to Eva’s death; no single person is to blame.',
        'The younger characters accept responsibility; the older ones do not.',
        'The play’s central message, from the Inspector’s final speech: we are all members of one body, responsible for each other.',
        'Contrast with Birling, who says a man should mind his own business and look after himself and his own family.',
        'The ending warns that if society doesn’t learn, it will be taught through terrible suffering: a reference to the World Wars.',
      ],
      more: [
        ['Where it appears', [
          'Birling’s speech in Act 1.',
          'Each character’s confession.',
          'The Inspector’s final speech.',
          'Sheila and Eric at the end.',
        ]],
        ['How to use it (AO1–AO3)', [
          'Context: Priestley wrote in 1945, as Britain was building the welfare state; the play urged audiences to vote for a fairer society.',
        ]],
        ['Model sentence', [
          'Priestley presents social responsibility as the play’s moral test, dividing the characters into those who accept it and those who refuse.',
        ]],
        ['Exam-style question', [
          'How does Priestley present responsibility in An Inspector Calls? Write about: how the characters respond to their responsibility; how Priestley presents responsibility by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: responsibility is the play’s central message',
          '✓ AO2: the chain structure; the Inspector’s final speech',
          '✓ AO3: Priestley’s socialism and the welfare state',
          '✓ Whole play: the generational split in responses',
        ]],
      ],
      figs: [
        ['', 'e-aic-chain', ''],
      ],
      g9: 'Priestley builds the plot as a chain of events, so responsibility is literally shared. This mirrors his socialist argument that society is interconnected and needs collective care, such as a welfare state.',
    },
    'Class': {
      s: 'The play exposes how the upper classes exploit and ignore the working class.',
      p: [
        'The Birlings and Crofts hold power over Eva at every stage.',
        'Mrs Birling is openly prejudiced against working-class girls.',
        'Birling values his knighthood and status over people.',
        'Gerald’s parents look down on the Birlings.',
        'The Birlings represent the capitalist upper-middle class; Eva represents the working class.',
        'Mrs Birling’s scorn for working-class girls as a group shows class contempt; Gerald’s aristocratic background shows class boundaries.',
        'Priestley exposes how class privilege lets the rich exploit the poor without consequences.',
      ],
      more: [
        ['Model sentence', [
          'Each Birling exercises power over Eva through a different institution, so Priestley presents class not as a personal attitude but as a whole system of exploitation.',
        ]],
        ['Exam-style question', [
          'How does Priestley present class in An Inspector Calls? Write about: how characters from different classes are treated; how Priestley presents class by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the upper classes exploit and look down on the working class',
          '✓ AO2: Mrs Birling’s scornful language; the dining room setting',
          '✓ AO3: the rigid class system of 1912',
          '✓ Whole play: Gerald’s family and the knighthood',
        ]],
      ],
      g9: 'Class appears as a system, not just attitudes: each character uses a different institution (work, shopping, charity, sex) to exercise power over Eva.',
    },
    'Age and generations': {
      s: 'The young can change; the old refuse.',
      p: [
        'Sheila and Eric accept responsibility and are changed.',
        'Mr and Mrs Birling cling to old values.',
        'Gerald, between the two, sides with the older generation.',
        'Sheila tells her parents their attitude frightens her.',
        'The older generation (Mr and Mrs Birling) refuse to change; the younger (Sheila and Eric) accept responsibility.',
        'Priestley places his hope in young people, who would shape post-war Britain.',
      ],
      more: [
        ['Model sentence', [
          'The split between parents and children at the end lets Priestley address his 1945 audience directly: the future belongs to those willing to change.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the younger generation in An Inspector Calls? Write about: Sheila and Eric; how Priestley presents the younger generation by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the young can change; the old will not',
          '✓ AO2: contrast in reactions; Sheila’s warnings',
          '✓ AO3: post-war hope; the young voted for change in 1945',
          '✓ Whole play: the final scene',
        ]],
      ],
      figs: [
        ['', 'e-aic-generations', ''],
      ],
      g9: 'Priestley places his hope in the young of 1945, who had lived through war and voted Labour. The generational split tells his audience which future to choose.',
    },
    'Gender': {
      s: 'The play shows how women were limited and exploited.',
      p: [
        'Eva is vulnerable as a working-class woman with no protection.',
        'Sheila begins as a pretty fiancée but grows in independence.',
        'Mrs Birling enforces social rules on other women.',
        'Gerald and Eric treat Eva as something to use.',
        'Women are treated as objects or ornaments: Mr Birling sees marriage as a business merger; Gerald treats Eva as a mistress.',
        'Sheila changes from a sheltered girl to an independent woman who returns the ring; Mrs Birling enforces patriarchal and class values.',
      ],
      more: [
        ['Model sentence', [
          'Priestley uses Eva’s treatment by Gerald and Eric to expose a society in which working-class women were treated as disposable by the men who held economic power.',
        ]],
        ['Exam-style question', [
          'How does Priestley present women in An Inspector Calls? Write about: Sheila, Mrs Birling and Eva; how Priestley presents women by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: women are judged and treated unfairly',
          '✓ AO2: Gerald’s and Eric’s treatment of Eva; Sheila’s growth',
          '✓ AO3: limited rights for women in 1912, progress by 1945',
          '✓ Whole play: Sheila’s new independence',
        ]],
      ],
      g9: 'By 1945 women had gained the vote and done vital war work. Sheila’s development suggests the audience should reject the 1912 view of women as decorative or disposable.',
    },
    'Guilt and blame': {
      s: 'How each character responds to guilt is revealing.',
      p: [
        'Sheila and Eric feel guilt and accept blame.',
        'Mr and Mrs Birling deflect blame onto Eva, the father or the Inspector.',
        'Gerald feels some guilt but escapes it once a hoax seems possible.',
        'The final phone call suggests guilt cannot be escaped.',
        'Each character contributed to Eva’s death; they react differently to guilt.',
        'Sheila and Eric feel genuine remorse; Mr and Mrs Birling care only about scandal and reputation.',
      ],
      more: [
        ['Model sentence', [
          'The elder Birlings’ relief when the hoax seems confirmed shows that their only fear was exposure, not guilt, which Priestley presents as their true moral failure.',
        ]],
        ['Exam-style question', [
          'How does Priestley present guilt in An Inspector Calls? Write about: who accepts blame and who does not; how Priestley presents guilt by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: guilt divides the characters',
          '✓ AO2: each confession builds tension; Mrs Birling’s deflection',
          '✓ AO3: collective responsibility',
          '✓ Whole play: the final relief of the older Birlings',
        ]],
      ],
      g9: 'Priestley separates legal guilt from moral responsibility: the elder Birlings think that without a crime there is no guilt. The play insists conscience matters more than consequences.',
    },
    'Power': {
      s: 'Power is used selfishly, and its abuse is exposed.',
      p: [
        'Birling’s power as employer, Sheila’s as a customer, Gerald’s and Eric’s as men, Mrs Birling’s through charity.',
        'The Inspector takes power from the family through questioning.',
        'Status gives no protection against moral judgement.',
        'Mr Birling has economic power (sacking Eva); Mrs Birling has social power (refusing charity); Gerald has power as a wealthy man over a vulnerable woman.',
        'The Inspector holds moral power and takes control of the household.',
      ],
      more: [
        ['Model sentence', [
          'The Inspector’s quiet authority over the most powerful family in Brumley suggests that moral truth outranks wealth and status.',
        ]],
        ['Exam-style question', [
          'How does Priestley present power in An Inspector Calls? Write about: how the characters use power; how Priestley presents power by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: power is abused by those who have it',
          '✓ AO2: the Inspector’s control of the room; Birling’s threats',
          '✓ AO3: employers’ power before trade union rights',
          '✓ Whole play: the Inspector reverses the power balance',
        ]],
      ],
      g9: 'The Inspector reverses the power structure of the dining room: he arrives as a social inferior yet controls the room, showing moral authority outweighs social rank.',
    },

    /* ---- Context ---- */
    'The 1912 setting': {
      s: 'The play is set just before enormous social change.',
      p: [
        'Rigid class divisions and few rights for workers.',
        'No welfare state: the poor relied on charity.',
        'Women could not vote.',
        'The Titanic sank in April 1912; the First World War began in 1914.',
        'Set just before the Titanic sank and the First World War; a rigid class system and women without the vote.',
        'Dramatic irony: the 1945 audience knew Birling’s confident predictions were wrong.',
      ],
      more: [
        ['Model sentence', [
          'Setting the play in 1912 allows Priestley to expose Birling’s worldview through hindsight, so the audience watches a confident society on the edge of catastrophe.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mr Birling’s confidence in An Inspector Calls? Write about: what Mr Birling believes about the future; how Priestley presents Mr Birling’s confidence by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Birling’s confidence is shown to be foolish',
          '✓ AO2: dramatic irony',
          '✓ AO3: the Titanic (1912) and the First World War (1914)',
          '✓ Whole play: the 1945 audience’s hindsight',
        ]],
      ],
      figs: [
        ['', 'e-aic-dates', ''],
      ],
      g9: 'Setting the play in 1912 lets Priestley use hindsight: the audience knows the confident Edwardian world is about to collapse, which undermines everything Birling says.',
    },
    'The 1945 audience': {
      s: 'First performed in 1945, as Britain decided its future after the war.',
      p: [
        'Two world wars had shown the cost of division.',
        'Labour won a landslide general election in 1945.',
        'Plans for the welfare state and the NHS were under way.',
        'Class barriers had weakened during the war.',
        'The audience had lived through two world wars; many wanted a fairer society; Labour won the 1945 election and created the NHS and welfare state.',
        'The play encouraged them to support collective responsibility.',
      ],
      more: [
        ['Model sentence', [
          'For an audience who had just survived a second world war, the Inspector’s warning about the suffering that follows selfishness would have felt like a description of recent history.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the Inspector’s message in An Inspector Calls? Write about: the Inspector’s final speech; how Priestley presents the Inspector’s message by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: Priestley speaks directly to a post-war audience',
          '✓ AO2: dramatic irony and the final warning',
          '✓ AO3: 1945 election, welfare state, two world wars',
          '✓ Whole play: the circular ending',
        ]],
      ],
      figs: [
        ['', 'e-aic-dates', ''],
      ],
      g9: 'The play warns its 1945 audience not to return to 1912. The final phone call implies that if society fails to learn, the suffering of war will come again.',
    },
    'Priestley’s socialism': {
      s: 'Priestley believed in collective responsibility and fairness.',
      p: [
        'He saw poverty and class division first-hand.',
        'He served in the First World War.',
        'His wartime radio talks, the <i>Postscripts</i>, were hugely popular but were dropped for being too left-wing.',
        'He helped found the Common Wealth Party in 1942.',
        'Priestley was a socialist who helped found the Common Wealth Party (1942) and broadcast “Postscripts” on the BBC.',
        'The Inspector voices his views; Birling embodies the capitalism Priestley criticised.',
      ],
      more: [
        ['Model sentence', [
          'Priestley translates socialist theory into drama: each Birling’s individual choice contributes to a collective tragedy, proving that society is one connected body.',
        ]],
        ['Exam-style question', [
          'How does Priestley present socialism and capitalism in An Inspector Calls? Write about: Mr Birling and the Inspector; how Priestley presents socialism and capitalism by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the play is an argument for socialism',
          '✓ AO2: Birling as a figure of ridicule; the Inspector’s authority',
          '✓ AO3: Priestley’s wartime broadcasts and the Labour victory of 1945',
          '✓ Whole play: the final speech',
        ]],
      ],
      figs: [
        ['', 'e-aic-dates', ''],
      ],
      g9: 'The Inspector is Priestley’s mouthpiece, but the play also shows rather than tells: each Birling’s self-interest causes harm, dramatising socialist ideas instead of simply lecturing.',
    },
    'The Titanic and the World Wars': {
      s: 'Real history creates powerful dramatic irony.',
      p: [
        'Birling calls the Titanic unsinkable; it sank weeks later.',
        'He dismisses talk of war; two world wars followed.',
        'The Inspector’s warning of suffering points towards these wars.',
        'Birling calls the Titanic “unsinkable” and says there won’t be a war, making him look foolish to the audience and undermining his capitalist views.',
      ],
      more: [
        ['Model sentence', [
          'Birling’s confidence in the unsinkable Titanic allows Priestley to sink his credibility as surely as the ship itself.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mr Birling in An Inspector Calls? Write about: his speeches about the future; how Priestley presents Mr Birling by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: history makes Birling a fool',
          '✓ AO2: dramatic irony',
          '✓ AO3: Titanic sank April 1912; First World War 1914–18; Second World War 1939–45',
          '✓ Whole play: the Inspector’s final warning of terrible suffering, which the audience knew came true',
        ]],
      ],
      figs: [
        ['', 'e-aic-dates', ''],
      ],
      g9: 'These events make Birling’s certainty absurd and suggest the selfish capitalist mindset led to disaster, so history itself becomes evidence for Priestley’s argument.',
    },
    'Women’s rights': {
      s: 'Women’s position changed hugely between 1912 and 1945.',
      p: [
        '1912: the suffragettes campaigned for the vote.',
        '1918: some women over 30 gained the vote; 1928: equal voting rights.',
        'Women worked in factories and services in both wars.',
        'Working women like Eva had little protection.',
        'In 1912 women couldn’t vote; working-class women had few rights and low wages. Eva’s strike for higher wages shows working women fighting for fairness.',
        'By 1945 women had the vote and had worked in the wars, so the audience would see Eva’s treatment as unjust.',
      ],
      more: [
        ['Model sentence', [
          'Sheila’s growing independence anticipates the changing role of women by 1945, as Priestley aligns his hopes for equality with his hopes for wider social reform.',
        ]],
        ['Exam-style question', [
          'How does Priestley present women in An Inspector Calls? Write about: Sheila and Eva; how Priestley presents women by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: women are powerless in 1912, but Sheila changes',
          '✓ AO2: Sheila’s growing confidence',
          '✓ AO3: suffrage campaigns; women won some votes in 1918 and equal votes in 1928',
          '✓ Whole play: Eva as the most vulnerable person in the play',
        ]],
      ],
      g9: 'Sheila anticipates these changes: she begins as a woman of 1912 and ends with a 1945 sensibility, questioning male authority.',
    },

    /* ---- Writer’s methods ---- */
    'The well-made play': {
      s: 'Priestley uses, then subverts, a tightly constructed play form.',
      p: [
        'Unity of time, place and action: one evening, one room, one story.',
        'Each revelation leads logically to the next.',
        'Secrets come out step by step, like a detective story.',
        'The supernatural ending breaks the realistic form.',
        'A tightly structured play: one setting (the dining room), one evening, continuous time, with a series of revelations building to a climax.',
        'Priestley subverts it with the twist ending, leaving the audience to judge.',
      ],
      more: [
        ['Model sentence', [
          'Priestley adopts the tidy structure of a well-made play only to break it in the final moments, suggesting that the comfortable certainties of the Birlings’ world cannot hold.',
        ]],
        ['Exam-style question', [
          'How does Priestley present tension in An Inspector Calls? Write about: how tension builds; how Priestley presents tension by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the structure keeps the audience hooked',
          '✓ AO2: one setting, real time, revelations and cliffhangers',
          '✓ AO3: a familiar Edwardian form turned against its audience',
          '✓ Whole play: the final twist',
        ]],
      ],
      figs: [
        ['', 'e-aic-structure', ''],
      ],
      g9: 'Priestley uses a familiar, “respectable” theatrical form to draw the audience in, then breaks it, just as the Inspector breaks into the Birlings’ comfortable world.',
    },
    'Dramatic irony': {
      s: 'The audience knows more than the characters.',
      p: [
        'Birling’s claims about the Titanic and war.',
        'Mrs Birling demanding punishment for the father, who turns out to be Eric.',
        'Birling’s confidence about his knighthood.',
        'The audience knows more than the characters: Birling’s claims about the Titanic and war are wrong, so the audience distrusts everything he says.',
        'It positions the audience against capitalism.',
      ],
      more: [
        ['Model sentence', [
          'Mrs Birling’s demand that the father be punished is the play’s most devastating dramatic irony, as she unknowingly condemns her own son.',
        ]],
        ['Exam-style question', [
          'How does Priestley present Mr Birling in An Inspector Calls? Write about: his views; how Priestley presents Mr Birling by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the audience knows more than Birling',
          '✓ AO2: dramatic irony about the Titanic, war and Eric',
          '✓ AO3: the 1945 audience',
          '✓ Whole play: Mrs Birling’s irony in Act 2',
        ]],
      ],
      figs: [
        ['', 'e-aic-dates', ''],
      ],
      g9: 'Dramatic irony turns the audience into judges: we see the Birlings’ blindness clearly, which pushes us to question our own assumptions.',
    },
    'Stage directions and lighting': {
      s: 'Detailed stage directions shape how the audience reads the play.',
      p: [
        'The lighting is soft and warm at first, then becomes brighter and harsher when the Inspector arrives.',
        'The heavily furnished dining room suggests comfortable, solid wealth.',
        'Directions describe personalities and tones of voice.',
        'The doorbell and telephone mark key turning points.',
        'Lighting changes from soft, pink and cosy to brighter and harder when the Inspector arrives, symbolising the exposure of truth.',
        'The stage directions say the Inspector gives an impression of weight, solidity and purpose, whatever his size.',
      ],
      more: [
        ['Model sentence', [
          'The shift to brighter, harder lighting when the Inspector arrives signals that the Birlings’ flattering domestic world is about to be exposed to scrutiny.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the Inspector in An Inspector Calls? Write about: how he changes the atmosphere; how Priestley presents the Inspector by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: staging shows the Inspector exposing the truth',
          '✓ AO2: the lighting change; the description of the Inspector',
          '✓ AO3: theatre as a means to persuade an audience',
          '✓ Whole play: entrances, exits and the doorbell',
        ]],
      ],
      figs: [
        ['', 'e-aic-lighting', ''],
      ],
      g9: 'The lighting change symbolises exposure: the Inspector brings a harsh light of truth into a room designed to flatter its owners.',
    },
    'The Inspector as Priestley’s voice': {
      s: 'The Inspector delivers Priestley’s socialist message.',
      p: [
        'He speaks directly about responsibility and community.',
        'He challenges every character’s excuses.',
        'His final speech works almost like a sermon.',
        'He leaves the stage to let the message sink in.',
        'The Inspector controls the pace, insisting on one person and one line of inquiry at a time, and delivers the moral message directly.',
        'His name, Goole, puns on “ghoul”, suggesting he may be supernatural or a moral conscience.',
      ],
      more: [
        ['Model sentence', [
          'The Inspector’s final speech moves from the specific to the universal, from one dead girl to countless others, as Priestley widens the play’s message to embrace his whole audience.',
        ]],
        ['Exam-style question', [
          'How does Priestley present the Inspector in An Inspector Calls? Write about: what the Inspector says; how Priestley presents the Inspector by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: the Inspector voices Priestley’s ideas',
          '✓ AO2: moral language and the final speech',
          '✓ AO3: Priestley’s socialism',
          '✓ Whole play: his ambiguous identity',
        ]],
      ],
      g9: 'His language grows more rhetorical, building to biblical, apocalyptic imagery. Priestley lets him speak to the audience as much as to the Birlings.',
    },
    'Structure and cliffhangers': {
      s: 'A chain of revelations with tense act endings.',
      p: [
        'Each act ends on a cliffhanger.',
        'Entrances and exits are timed for maximum tension.',
        'The Inspector questions characters one at a time.',
        'The ending is circular, returning to the start of an investigation.',
        'Each act ends on a cliffhanger (e.g. Act 2 ends with Eric’s entrance), maintaining tension.',
        'The cyclical ending — a phone call announcing a real inspector — suggests the lesson must be repeated until learned.',
      ],
      more: [
        ['Model sentence', [
          'Each act ends on a cliffhanger, so Priestley sustains suspense while ensuring every revelation deepens the family’s collective guilt.',
        ]],
        ['Exam-style question', [
          'How does Priestley present tension in An Inspector Calls? Write about: how each act ends; how Priestley presents tension by the ways he writes. [30 marks + 4 marks for AO4]',
          '✓ AO1: tension rises with each revelation',
          '✓ AO2: cliffhangers at the end of each act; the final twist',
          '✓ AO3: the well-made play',
          '✓ Whole play: circular structure',
        ]],
      ],
      figs: [
        ['', 'e-aic-structure', ''],
      ],
      g9: 'The circular ending turns the play into a moral loop: the family must face the same test again, suggesting society will repeat its mistakes until it learns.',
    },

    /* ---- Exam skills ---- */
    'Key quotations': {
      s: 'Learn key moments for every character and theme.',
      p: [
        'Focus on Birling’s speeches, the Inspector’s final speech, and Sheila’s and Eric’s changes.',
        'Learn the stage directions about lighting and the Inspector.',
        'The play is still in copyright, so the Key quotations tab describes each moment. Add the exact words from your copy to learn them word for word.',
      ],
      more: [
        ['Moments to know', [
          'Birling’s claims about the Titanic and war.',
          'Birling’s self-interest speech.',
          'The lighting change.',
          'Sheila’s remorse and her warning to Gerald.',
          'Mrs Birling blaming the father.',
          'The Inspector’s final speech.',
          'Sheila’s fear at her parents’ attitude.',
          'The final phone call.',
        ]],
      ],
      figs: [
        ['', 'e-aic-chain', ''],
      ],
      g9: 'Choose moments that show change across the play, especially Sheila’s, so one paragraph can trace a character’s whole arc.',
    },
    'Essay technique': {
      s: 'Choose one of two questions. There is no extract (30 marks + 4 for SPaG).',
      p: [
        'Read both questions and pick the one you can argue best.',
        'Plan a clear argument about Priestley’s purpose.',
        'Cover the whole play: beginning, middle and end.',
        'Link to both the 1912 and 1945 contexts.',
        'Spend about 45 minutes.',
        'AO1: a clear argument answering the question, with well-chosen references. AO2: analyse language, structure and form (stage directions, dramatic irony). AO3: link to context (1912 v 1945, Priestley’s socialism). AO4: accurate spelling, punctuation and grammar (4 marks).',
        'Write about Priestley’s purpose: “Priestley uses… to show the audience…”.',
      ],
      more: [
        ['Sample thesis statements', [
          'Priestley uses Sheila to show that the younger generation can learn from the past and build a fairer society.',
          'Through Mr Birling, Priestley exposes capitalism as both foolish and dangerous.',
        ]],
        ['Common mistakes', [
          'Forgetting the 1945 context.',
          'Writing about characters as if they were real people.',
          'Not covering the ending.',
        ]],
      ],
      figs: [
        ['', 'e-essay-plan', ''],
        ['', 'e-ao-table', ''],
      ],
      g9: 'Treat characters as constructs: write “Priestley uses Sheila to…” rather than describing her as a real person. This keeps every point focused on the writer’s purpose.',
    },
  });

  /* ============ Power and Conflict poetry ============ */
  add('pc', {

    /* ---- Poems ---- */
    'Ozymandias': {
      s: 'Percy Bysshe Shelley, 1818. A traveller describes a ruined statue of an ancient king in the desert: human power is temporary.',
      p: [
        '<b>Form:</b> a sonnet that mixes Petrarchan and Shakespearean patterns, as if the structure itself is crumbling.',
        '<b>Voice:</b> layered narrators (the speaker, the traveller, the inscription) distance us from the king.',
        '<b>Language:</b> the sculptor captured the king’s arrogance; the inscription boasts, but nothing remains around it.',
        '<b>Ending:</b> the vast, empty desert shows time and nature outlasting human power.',
        '<b>Compare with:</b> My Last Duchess (arrogant rulers), London (abuse of power), Storm on the Island (nature).',
      ],
      more: [
        ['Line by line', [
          '<b>Lines 1–4:</b> a traveller describes “Two vast and trunkless legs of stone” and a shattered face half sunk in sand.',
          '<b>Lines 4–8:</b> the sculptor read the king’s passions well; they survive, stamped on lifeless stone.',
          '<b>Lines 9–11:</b> the inscription’s boast.',
          '<b>Lines 12–14:</b> nothing remains; the desert stretches away.',
        ]],
        ['Key methods', [
          'Irony: the boast now proves the opposite.',
          'Alliteration: “boundless and bare”, “lone and level”.',
          'Enjambment and an irregular rhyme scheme suggest power breaking down.',
        ]],
        ['Comparison starter', [
          'Both Shelley and Browning present arrogant rulers, but whereas Ozymandias’s power has crumbled into dust, the Duke’s remains terrifyingly intact, hidden behind a polished surface.',
        ]],
        ['Exam-style question', [
          'Compare how poets present power in ‘Ozymandias’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: human power is temporary; nature and time outlast it',
          '✓ AO2: the frame narrative; sonnet form with broken rhyme; the irony of the inscription',
          '✓ AO3: Shelley’s Romantic dislike of tyranny; the statue of Ramesses II',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      figs: [
        ['', 'e-ozy-frame', ''],
        ['', 'e-pc-grid', ''],
      ],
      g9: 'Shelley was a Romantic radical who opposed monarchy, so the poem reads as a warning to tyrants of his own day. The real survivor is art: the sculptor’s work outlasts the king’s power.',
    },
    'London': {
      s: 'William Blake, 1794. A walk through London reveals suffering everywhere, caused by those in power.',
      p: [
        '<b>Form:</b> four regular quatrains rhyming ABAB, reflecting the controlled, oppressive city.',
        '<b>Language:</b> “chartered” streets and even a chartered Thames show commercial control; “mind-forg’d manacles” suggest mental imprisonment.',
        '<b>Institutions:</b> the Church, the monarchy (“Palace”) and marriage are all blamed.',
        '<b>Sound:</b> cries, sighs and curses fill the poem.',
        '<b>Compare with:</b> Ozymandias (power), Checking Out Me History (oppression), The Émigrée (cities).',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> the speaker wanders the chartered streets and sees marks of weakness and woe in every face.',
          '<b>Stanza 2:</b> the repeated “every” shows suffering is universal; the “mind-forg’d manacles”.',
          '<b>Stanza 3:</b> the chimney-sweeper’s cry shames the blackening Church; the soldier’s sigh runs in blood down palace walls.',
          '<b>Stanza 4:</b> the young prostitute’s curse blights the newborn and the “Marriage hearse”.',
        ]],
        ['Key methods', [
          'Anaphora of “every”.',
          'Sound imagery: cries, sighs and curses.',
          'Iambic tetrameter, like a steady, trudging walk.',
        ]],
        ['Comparison starter', [
          'Both London and Checking Out Me History attack institutions that control people, but where Blake presents Londoners as passive victims in mental chains, Agard’s speaker actively breaks free.',
        ]],
        ['Exam-style question', [
          'Compare how poets present power in ‘London’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the powerful (Church, monarchy) cause the suffering of the poor',
          '✓ AO2: repetition of “every” and “mark”; regular quatrains like a march; “mind-forg’d manacles”',
          '✓ AO3: Blake’s anger at poverty, child labour and the power of the Church and monarchy in 1790s London',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Writing during the French Revolution, Blake hints at revolution in the image of blood running down palace walls. The “mind-forg’d manacles” suggest people help create their own oppression, a radical idea.',
    },
    'Extract from The Prelude': {
      s: 'William Wordsworth, 1850. A boy steals a boat, and a huge mountain peak seems to rise up and fill him with fear and awe.',
      p: [
        '<b>Form:</b> blank verse in a long, flowing first-person narrative.',
        '<b>Structure:</b> confident and joyful at first, then a volta when the peak appears, ending troubled.',
        '<b>Language:</b> the mountain is personified as a living giant; “troubled pleasure” reveals guilt.',
        '<b>Theme:</b> nature’s power humbles the boy and stays in his mind for days.',
        '<b>Compare with:</b> Storm on the Island and Exposure (power of nature), Ozymandias (pride humbled).',
      ],
      more: [
        ['Section by section', [
          '<b>Opening:</b> the boy unties a boat, “an act of stealth”, and rows out confidently; the boat glides gracefully.',
          '<b>The turn:</b> “when, from behind that craggy steep”, the huge peak rises; he rows back trembling.',
          '<b>Aftermath:</b> for days his mind is filled with darkness; there are “No pleasant images of trees, / Of sea or sky”.',
        ]],
        ['Key methods', [
          'A clear volta marks the shift from confidence to fear.',
          'Light, sparkling imagery gives way to dark, threatening imagery.',
          'Listing what is now missing shows how deeply the experience has changed him.',
        ]],
        ['Comparison starter', [
          'Both Wordsworth and Heaney present nature as overwhelmingly powerful, but while the boy in The Prelude learns a moral lesson, Heaney’s islanders are simply left afraid of an invisible enemy.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the power of nature in ‘Extract from The Prelude’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: nature humbles the confident boy',
          '✓ AO2: the shift in tone at the mountain; personification of the peak; blank verse',
          '✓ AO3: Romanticism and the sublime',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'As a Romantic, Wordsworth sees nature as a moral teacher: the “sublime” mix of terror and awe changes how the boy understands himself and his place in the world.',
    },
    'My Last Duchess': {
      s: 'Robert Browning, 1842. A Duke shows a visitor a portrait of his late wife, revealing his jealousy and that he probably had her killed.',
      p: [
        '<b>Form:</b> a dramatic monologue in rhyming couplets of iambic pentameter; heavy enjambment hides the rhyme, like his polished surface.',
        '<b>Character:</b> he resents that she smiled at everyone, not just him.',
        '<b>Language:</b> “I gave commands; / Then all smiles stopped together” chillingly implies murder.',
        '<b>Ending:</b> he moves straight on to arranging his next marriage and showing off a statue of Neptune taming a sea-horse.',
        '<b>Compare with:</b> Ozymandias (pride and power), Tissue (control).',
      ],
      more: [
        ['How it unfolds', [
          'The Duke draws back the curtain to show the portrait.',
          'He complains that her blush and smile came too easily.',
          'He lists things that pleased her equally: a sunset, cherries, a white mule.',
          'He refused to “stoop” to correct her.',
          'He “gave commands”, and the smiles stopped.',
          'He discusses the dowry and points out a bronze of Neptune.',
        ]],
        ['Key methods', [
          'A dramatic monologue whose silent listener is an envoy arranging the next marriage.',
          'False modesty: “how shall I say?”',
          'Enjambment and caesura give a conversational, controlling tone.',
        ]],
        ['Comparison starter', [
          'Both the Duke and Ozymandias try to preserve their power through art, yet Browning’s Duke still controls his portrait, whereas Shelley’s sculptor has turned art into a judgement on its subject.',
        ]],
        ['Exam-style question', [
          'Compare how poets present power in ‘My Last Duchess’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the Duke’s pride and control',
          '✓ AO2: dramatic monologue; rhyming couplets with enjambment; “I gave commands”',
          '✓ AO3: Renaissance Italy; status and possession',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'The curtain he keeps over the painting shows that only in art can he control her. The strict rhyme mirrors his control; the restless enjambment hints at anger he cannot contain.',
    },
    'The Charge of the Light Brigade': {
      s: 'Alfred, Lord Tennyson, 1854. A tribute to soldiers who obeyed a disastrous order to charge Russian guns in the Crimean War.',
      p: [
        '<b>Form:</b> a ballad-like poem with a galloping dactylic rhythm.',
        '<b>Repetition:</b> “Half a league” and the refrain of “the six hundred” build momentum and honour.',
        '<b>Language:</b> “jaws of Death” and “mouth of hell” personify death; “Someone had blunder’d” admits the mistake.',
        '<b>Attitude:</b> glorifies obedience and sacrifice, ending with a command to honour them.',
        '<b>Compare with:</b> Exposure and Bayonet Charge (reality of war), Remains.',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> the order to charge; the rhythm gallops.',
          '<b>Stanza 2:</b> “Someone had blunder’d”, yet they obey.',
          '<b>Stanza 3:</b> cannon on every side; they ride into death.',
          '<b>Stanza 4:</b> they fight bravely at the guns.',
          '<b>Stanza 5:</b> cannon behind them; fewer ride back.',
          '<b>Stanza 6:</b> a command to honour them.',
        ]],
        ['Key methods', [
          'Dactylic rhythm (one stressed beat, two unstressed) like galloping hooves.',
          'The repeated “cannon” surrounds the soldiers on every side.',
          'A rhetorical question in the final stanza invites admiration.',
        ]],
        ['Comparison starter', [
          'Tennyson and Owen both depict soldiers facing death, but Tennyson’s distant, celebratory perspective contrasts sharply with Owen’s first-hand account of misery and futility.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the reality of war in ‘The Charge of the Light Brigade’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: it praises the soldiers’ courage while hinting at the blunder',
          '✓ AO2: dactylic rhythm like galloping; repetition; “Someone had blunder’d”',
          '✓ AO3: Tennyson as Poet Laureate; the Crimean War (1854)',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'As Poet Laureate, Tennyson had a duty to the nation: he praises the men while quietly criticising the commanders. A modern reader may question whether unthinking obedience deserves glory.',
    },
    'Exposure': {
      s: 'Wilfred Owen, written 1917. Soldiers in the trenches suffer more from freezing weather than from the enemy.',
      p: [
        '<b>Form:</b> eight stanzas, most ending with a short, flat line such as “But nothing happens”, creating futility.',
        '<b>Language:</b> the wind is personified as the attacker; sibilance and half-rhyme create unease.',
        '<b>Voice:</b> the collective “we” speaks for all soldiers.',
        '<b>Theme:</b> lost faith and hope; dreams of a home they cannot return to.',
        '<b>Compare with:</b> The Charge of the Light Brigade (attitudes to war), Storm on the Island (nature), Bayonet Charge.',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> brains ache in the freezing wind; the soldiers stay awake, nervous.',
          '<b>Stanzas 2–3:</b> the wind tugs at the wire; dawn brings only a new attack from the weather.',
          '<b>Stanza 4:</b> bullets are less deadly than the air.',
          '<b>Stanzas 5–6:</b> dreams of warm homes they cannot return to.',
          '<b>Stanzas 7–8:</b> faith is dying; burial parties will find frozen faces.',
        ]],
        ['Key methods', [
          'Pararhyme (half-rhyme), such as “knive us” and “nervous”, creating unease.',
          'Rhetorical questions such as “What are we doing here?”',
          'The present tense traps the reader in the moment.',
        ]],
        ['Comparison starter', [
          'Owen and Hughes both expose the reality of war, but where Owen’s soldiers suffer through endless waiting, Hughes’s soldier is thrown into terrifying, chaotic action.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the effects of conflict in ‘Exposure’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the weather is the real enemy; the waiting destroys the men',
          '✓ AO2: half-rhyme; the refrain “But nothing happens”; personification of the wind',
          '✓ AO3: Owen’s own experience of the trenches in 1917; he died in 1918',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Owen, who was killed in 1918, wrote to expose the lie that war is glorious. Nature is the real enemy, and the endless waiting becomes a slow, purposeless death.',
    },
    'Storm on the Island': {
      s: 'Seamus Heaney, 1966. Islanders prepare for a storm that turns out to be terrifying and invisible.',
      p: [
        '<b>Form:</b> one solid block of blank verse, like a fortified house.',
        '<b>Voice:</b> a confident collective “we” that grows fearful.',
        '<b>Language:</b> military imagery presents the storm as an attacking army; the final line reveals what they fear is empty air.',
        '<b>Structure:</b> a volta turns confidence into fear.',
        '<b>Compare with:</b> The Prelude and Exposure (power of nature), Kamikaze.',
      ],
      more: [
        ['How it unfolds', [
          'It opens confidently: the houses are built to withstand storms.',
          'There are no trees or haystacks to give shelter, or to blow away.',
          'The sea, which can seem friendly, now attacks like a savage animal.',
          'The wind dives and strafes like fighter planes.',
          'The final realisation: they fear something that is not even there.',
        ]],
        ['Key methods', [
          'Military language of bombardment and air attack.',
          'Direct address to the reader shifts into a fearful admission.',
          'Conversational blank verse.',
        ]],
        ['Comparison starter', [
          'Heaney and Owen both personify weather as an attacker, but Heaney’s storm creates psychological fear in a community, while Owen’s cold physically kills the soldiers.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the power of nature in ‘Storm on the Island’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the islanders feel prepared, but fear wins',
          '✓ AO2: blank verse; conversational voice; military language for the storm',
          '✓ AO3: Heaney’s rural Northern Ireland; a possible link to the Troubles',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Published as the Troubles were beginning, the title can be heard as “Stormont”, Northern Ireland’s parliament, turning a nature poem into an image of political conflict and invisible fear.',
    },
    'Bayonet Charge': {
      s: 'Ted Hughes, 1957. A soldier suddenly finds himself charging across a field, and patriotism gives way to raw survival.',
      p: [
        '<b>Form:</b> three stanzas of free verse that open in the middle of the action.',
        '<b>Language:</b> violent verbs and similes; a yellow hare thrashing in pain mirrors the soldier.',
        '<b>Structure:</b> the middle stanza freezes time as he questions why he is there.',
        '<b>Theme:</b> ideals such as king, honour and nation are thrown away as useless.',
        '<b>Compare with:</b> Exposure (reality of war), The Charge of the Light Brigade (attitudes to war), Remains.',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> running in panic, his rifle heavy, sweating and in pain; patriotic tears have turned to molten heat in his chest.',
          '<b>Stanza 2:</b> he stops mid-stride and wonders what he is doing; time freezes.',
          '<b>Stanza 3:</b> the hare; he runs on, discarding king, honour and dignity, towards the hedge.',
        ]],
        ['Key methods', [
          'Similes compare him to a man jumping up in the dark.',
          'Contrast between patriotic ideals and physical terror.',
          'Enjambment and broken syntax mimic breathlessness.',
        ]],
        ['Comparison starter', [
          'Hughes and Tennyson both describe a charge, but while Tennyson celebrates collective obedience, Hughes isolates a single terrified man for whom patriotism has become meaningless.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the reality of war in ‘Bayonet Charge’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the soldier’s ideals collapse under terror',
          '✓ AO2: starting in the middle of the action; the hare; similes of physical pain',
          '✓ AO3: Hughes’s father fought in the First World War',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Hughes reduces the soldier to animal instinct. The frozen moment in stanza 2 shows his dehumanisation as he becomes a running machine.',
    },
    'Remains': {
      s: 'Simon Armitage, 2008. A soldier recalls shooting a looter and is haunted by the memory long afterwards.',
      p: [
        '<b>Form:</b> a dramatic monologue in the colloquial voice of a real soldier.',
        '<b>Structure:</b> casual at first, then intense; enjambment between stanzas shows memories spilling over.',
        '<b>Language:</b> slang clashes with violent images; the dead man stays in his mind.',
        '<b>Theme:</b> PTSD and guilt.',
        '<b>Compare with:</b> Poppies (aftermath), Bayonet Charge, Kamikaze (memory and guilt).',
      ],
      more: [
        ['How it unfolds', [
          'A conversational account of three soldiers shooting a looter.',
          'The body is described in graphic detail and thrown into a truck.',
          'Home on leave, the soldier sees the man everywhere.',
          'He drinks and takes drugs but cannot escape.',
          'The final image places the man in his own head, for ever.',
        ]],
        ['Key methods', [
          'Colloquial language and slang.',
          'A shift from “we” to “I”.',
          'Enjambment and repetition reflect replayed memories.',
          'A title pun: the man’s physical remains and the memory that remains.',
        ]],
        ['Comparison starter', [
          'Armitage and Garland both explore the psychological cost of conflict, but whereas Armitage’s soldier is haunted by guilt for killing, Garland’s pilot is punished for refusing to die.',
        ]],
        ['Exam-style question', [
          'Compare how poets present memory in ‘Remains’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: a soldier cannot escape the memory of a killing',
          '✓ AO2: colloquial monologue; casual tone that turns to horror; present tense at the end',
          '✓ AO3: soldiers’ PTSD; Armitage’s work with veterans (The Not Dead)',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Based on a soldier’s testimony for the film <i>The Not Dead</i>, the poem moves from a shared “we” to a lonely “I”: guilt is ultimately carried alone.',
    },
    'Poppies': {
      s: 'Jane Weir, 2009. A mother describes her son leaving for war and her grief afterwards.',
      p: [
        '<b>Form:</b> a free-verse dramatic monologue; long sentences and caesuras suggest controlled grief.',
        '<b>Language:</b> domestic, tactile images of fabric and clothing mixed with military ones.',
        '<b>Structure:</b> moves from a goodbye on the doorstep to a war memorial.',
        '<b>Theme:</b> loss and the home front; it is never made clear that the son has died.',
        '<b>Compare with:</b> War Photographer, Remains, The Émigrée, Kamikaze (family and memory).',
      ],
      more: [
        ['How it unfolds', [
          'Three days before Armistice Sunday, the mother pins a poppy on her son.',
          'She smooths his collar, resisting the urge to treat him as a child.',
          'He leaves; she releases a bird from its cage.',
          'She walks to the war memorial and leans against it, listening for his voice.',
        ]],
        ['Key methods', [
          'A mix of domestic and military imagery.',
          'Sensory language of touch and texture.',
          'An ambiguous ending.',
        ]],
        ['Comparison starter', [
          'Weir and Garland both present the impact of war on families, but Weir focuses on a mother’s private grief, while Garland shows how a family’s shame can destroy a relationship.',
        ]],
        ['Exam-style question', [
          'Compare how poets present loss in ‘Poppies’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: a mother’s private grief',
          '✓ AO2: domestic and military imagery; touch and texture; an open ending',
          '✓ AO3: the home front; Armistice Sunday and remembrance',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'The poem gives a voice to the women left at home, often absent from war poetry. Its ambiguity about the son’s fate captures the uncertain, unending nature of loss.',
    },
    'War Photographer': {
      s: 'Carol Ann Duffy, 1985. A photographer develops images of war in his darkroom, aware that readers at home will barely care.',
      p: [
        '<b>Form:</b> four regular six-line stanzas reflect the order he imposes on chaos.',
        '<b>Language:</b> religious imagery presents the darkroom like a church and the photographer like a priest.',
        '<b>Contrast:</b> peaceful rural England against distant war zones.',
        '<b>Theme:</b> public indifference to suffering.',
        '<b>Compare with:</b> Remains (memory of trauma), Poppies, Tissue.',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> alone in his darkroom, with spools of film in ordered rows, like a priest.',
          '<b>Stanza 2:</b> his hands, steady at the scene, now tremble; rural England contrasts with war zones.',
          '<b>Stanza 3:</b> an image develops, the ghost of a dying man; he remembers the cries.',
          '<b>Stanza 4:</b> an editor will choose a handful of images; readers react briefly; he flies off again, looking down on people who do not care.',
        ]],
        ['Key methods', [
          'A regular rhyme and stanza pattern reflect his need for order.',
          'Religious and light imagery.',
          'Contrast between home and war.',
        ]],
        ['Comparison starter', [
          'Duffy and Armitage both explore the lasting trauma of conflict, but Duffy also condemns the indifference of the public, while Armitage focuses entirely on the soldier’s inner torment.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the effects of conflict in ‘War Photographer’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the photographer’s anger at readers who do not care',
          '✓ AO2: religious imagery in the darkroom; ordered stanzas; contrast between war zones and England',
          '✓ AO3: Duffy’s friendship with war photographers',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Inspired by photographer friends, Duffy criticises the reader too: we glance at images of suffering and move on with our day, so the poem makes us complicit.',
    },
    'Tissue': {
      s: 'Imtiaz Dharker, 2006. Paper and tissue show how fragile human power and structures are.',
      p: [
        '<b>Form:</b> free verse in short, unrhymed stanzas, ending on a single isolated line.',
        '<b>Language:</b> an extended metaphor of paper (maps, receipts, a family Koran); light shines through it.',
        '<b>Theme:</b> human control (borders, money, buildings) is temporary and flimsy.',
        '<b>Ending:</b> paper becomes human skin, linking fragility to life itself.',
        '<b>Compare with:</b> Ozymandias (temporary power), The Émigrée, Checking Out Me History (identity).',
      ],
      more: [
        ['How it unfolds', [
          'Paper thin enough to let the light through.',
          'A family Koran recording births and deaths.',
          'Maps whose borders can be changed.',
          'Receipts and the paper that runs our lives.',
          'Imagining architects who build with paper.',
          'The final turn to human skin.',
        ]],
        ['Key methods', [
          'Extended metaphor.',
          'Free verse and enjambment suggest fluidity.',
          'A shift from objects to people.',
        ]],
        ['Comparison starter', [
          'Both Dharker and Shelley present human power as temporary, but Dharker finds hope in fragility, whereas Shelley simply reveals the ruin that awaits all tyrants.',
        ]],
        ['Exam-style question', [
          'Compare how poets present power in ‘Tissue’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: human power is fragile, like paper',
          '✓ AO2: extended metaphor of paper; free verse; the single final line',
          '✓ AO3: Dharker’s cross-cultural identity; maps and borders',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Dharker suggests power built on paper, such as borders and banknotes, is fragile, and imagines letting the light through instead: a hopeful, humane alternative to rigid control.',
    },
    'The Émigrée': {
      s: 'Carol Rumens, 1993. A speaker remembers the city she left as a child as bright and beautiful, even though it is now dangerous.',
      p: [
        '<b>Form:</b> three stanzas of free verse; the city is personified.',
        '<b>Language:</b> light and sunlight imagery for memory, with hints of tyranny and war.',
        '<b>Structure:</b> each stanza ends with the image of sunlight.',
        '<b>Theme:</b> memory, identity and belonging.',
        '<b>Compare with:</b> Kamikaze, Tissue, Checking Out Me History (identity), London (cities).',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanza 1:</b> she left the city as a child and remembers it as sunlit, even if it is now at war.',
          '<b>Stanza 2:</b> the city’s language and memories remain with her.',
          '<b>Stanza 3:</b> the city comes to her, while those who rule it threaten her memories.',
        ]],
        ['Key methods', [
          'Personification of the city.',
          'Light imagery set against hints of darkness.',
          'The present tense keeps the memory alive.',
        ]],
        ['Comparison starter', [
          'Rumens and Agard both explore identity and belonging, but Rumens’s speaker clings to a cherished memory of home, while Agard’s speaker fights to recover a history that was hidden from him.',
        ]],
        ['Exam-style question', [
          'Compare how poets present identity in ‘The Émigrée’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the city lives on in her memory despite the conflict',
          '✓ AO2: light imagery; the city personified; ambiguous threats',
          '✓ AO3: refugees and exile',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'The city is never named, so it stands for any exile’s home. Her memory resists the regime: by keeping the city bright she refuses to let tyranny define it.',
    },
    'Checking Out Me History': {
      s: 'John Agard, 2007. The speaker attacks a British education that taught him European heroes but hid Black and Caribbean history.',
      p: [
        '<b>Form:</b> free verse in Caribbean dialect with phonetic spelling.',
        '<b>Structure:</b> stanzas about Black heroes (Toussaint L’Ouverture, Nanny de Maroon, Mary Seacole) stand apart in italics, set against nursery-rhyme figures.',
        '<b>Language:</b> metaphors of light and fire for the hidden heroes.',
        '<b>Theme:</b> identity and who controls history.',
        '<b>Compare with:</b> London (power of institutions), Tissue, The Émigrée.',
      ],
      more: [
        ['How it unfolds', [
          'A refrain about being told things and being blindfolded.',
          'Lists of European heroes and nursery-rhyme figures.',
          'Stanzas celebrating Toussaint L’Ouverture, Nanny de Maroon and Mary Seacole.',
          'It ends with the speaker carving his own identity.',
        ]],
        ['Key methods', [
          'Phonetic spelling and dialect.',
          'Italic stanzas for Black heroes.',
          'Light and fire imagery.',
          'Repetition and refrain.',
        ]],
        ['Comparison starter', [
          'Agard and Blake both attack institutional control, but Agard’s defiant final declaration offers a hope of escape that Blake’s bleak London denies.',
        ]],
        ['Exam-style question', [
          'Compare how poets present identity in ‘Checking Out Me History’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: a speaker reclaims the history he was denied',
          '✓ AO2: dialect; the repeated refrain; contrasting stanza forms',
          '✓ AO3: Agard’s Guyanese heritage; colonial education',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'Writing in his own dialect is itself defiance: Agard rejects Standard English as the language of power and reclaims his identity through form as well as content.',
    },
    'Kamikaze': {
      s: 'Beatrice Garland, 2005. A Japanese pilot turns back from his suicide mission and is rejected by his family and society.',
      p: [
        '<b>Form:</b> seven five-line stanzas; a third-person narrator gives way to the daughter’s voice.',
        '<b>Language:</b> natural imagery of the sea and fish draws him back towards life and childhood.',
        '<b>Structure:</b> the italicised final stanzas show the family’s silent shunning.',
        '<b>Theme:</b> duty, shame, family and memory.',
        '<b>Compare with:</b> Poppies (family), Remains, The Émigrée (memory).',
      ],
      more: [
        ['Stanza by stanza', [
          '<b>Stanzas 1–2:</b> the pilot sets off with a samurai sword and enough fuel for a one-way journey.',
          '<b>Stanzas 3–4:</b> he sees the sea and the fishing boats and remembers his childhood.',
          '<b>Stanza 5:</b> he turns back.',
          '<b>Stanzas 6–7:</b> his daughter describes how her mother never spoke to him again and the children learned to treat him as if he were not there.',
        ]],
        ['Key methods', [
          'A third-person narrative frame.',
          'Natural imagery.',
          'Italics for the family’s voice.',
          'An ambiguous closing question about which death was worse.',
        ]],
        ['Comparison starter', [
          'Garland and Weir both show families affected by war, but where Weir’s mother grieves a son who left, Garland’s family shuns a father who came home.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the effects of conflict in ‘Kamikaze’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: the pilot’s choice costs him his place in his family',
          '✓ AO2: third-person story told by the daughter; nature imagery; shift to direct speech',
          '✓ AO3: kamikaze pilots in the Second World War and the shame of returning',
          '✓ Comparison throughout: similarities and differences in every paragraph, not one poem then the other',
        ]],
      ],
      g9: 'The pilot chooses life over a culture of honour, yet is treated as if he were dead. Garland asks which is the greater sacrifice, and the shifting voices leave the judgement to us.',
    },

    /* ---- Themes ---- */
    'Power of humans': {
      s: 'Poems about rulers, control and how human power fades.',
      p: [
        '<b>Ozymandias:</b> a tyrant’s power crumbles.',
        '<b>My Last Duchess:</b> a Duke’s control over his wife.',
        '<b>London:</b> institutions oppress ordinary people.',
        '<b>Tissue:</b> human structures are fragile.',
        '<b>Checking Out Me History:</b> power over what history is taught.',
        'Ozymandias: human power is temporary — the ruined statue in the desert. My Last Duchess: the Duke’s controlling power over his wife. London: the oppressive power of institutions (“mind-forged manacles”). Checking Out Me History: the power of education to shape identity. Tissue: the fragility of human power compared with paper.',
      ],
      more: [
        ['Best pairs', [
          'Ozymandias and My Last Duchess.',
          'London and Checking Out Me History.',
          'Ozymandias and Tissue.',
        ]],
        ['Model sentence', [
          'Shelley and Dharker both suggest human power is temporary, yet Shelley presents its ruin as a warning, while Dharker imagines its fragility as a source of hope.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the power of humans in ‘Ozymandias’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: power is temporary and often corrupt',
          '✓ AO2: irony and form in both poems',
          '✓ AO3: tyranny, the Romantics and empire',
          '✓ Best pairs: Ozymandias with My Last Duchess or London',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'A strong comparison argues that human power is presented as either destructive or temporary, and that art and memory outlast it.',
    },
    'Power of nature': {
      s: 'Nature as a force greater than humanity.',
      p: [
        '<b>Extract from The Prelude:</b> a mountain humbles a boy.',
        '<b>Storm on the Island:</b> a storm terrifies the islanders.',
        '<b>Exposure:</b> the weather kills soldiers.',
        '<b>Ozymandias:</b> the desert outlasts a king.',
        '<b>Kamikaze:</b> nature calls the pilot home.',
        'Extract from The Prelude: the mountain “towered up between me and the stars”, overwhelming the speaker. Storm on the Island: the storm’s violence (“exploding comfortably”). Exposure: the weather is the real enemy (“the merciless iced east winds that knive us”). Kamikaze: the beauty of nature (the fishing boats “strung out like bunting”, the shoals of fish) makes the pilot turn back.',
      ],
      more: [
        ['Best pairs', [
          'Extract from The Prelude and Storm on the Island.',
          'Exposure and Storm on the Island.',
          'Kamikaze and Extract from The Prelude.',
        ]],
        ['Model sentence', [
          'Wordsworth and Owen both present nature as more powerful than people, but in The Prelude it teaches humility, while in Exposure it simply kills.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the power of nature in ‘Storm on the Island’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: nature is more powerful than people',
          '✓ AO2: personification and sound',
          '✓ AO3: Romantic sublime; rural life',
          '✓ Best pairs: Storm on the Island with Exposure or the Prelude extract',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Compare how nature is both a threat (Exposure, Storm on the Island) and a teacher or healer (The Prelude, Kamikaze).',
    },
    'Effects of conflict': {
      s: 'How conflict affects soldiers and civilians, physically and mentally.',
      p: [
        '<b>Remains:</b> PTSD and guilt.',
        '<b>Poppies:</b> a mother’s grief.',
        '<b>War Photographer:</b> trauma and public indifference.',
        '<b>Kamikaze:</b> family shame.',
        '<b>The Émigrée:</b> exile.',
        'Remains: PTSD and guilt (“his bloody life in my bloody hands”). War Photographer: the photographer’s trauma and the public’s indifference. Poppies: a mother’s grief and loss. The Emigrée: displacement and memory of a lost homeland.',
      ],
      more: [
        ['Best pairs', [
          'Remains and Poppies.',
          'War Photographer and Remains.',
          'Kamikaze and Poppies.',
        ]],
        ['Model sentence', [
          'In both Remains and War Photographer conflict leaves invisible wounds, but Armitage locates them inside the soldier, while Duffy exposes their absence in the public mind.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the effects of conflict in ‘Remains’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: conflict damages people long after it ends',
          '✓ AO2: voice, tense and memory',
          '✓ AO3: PTSD; war reporting',
          '✓ Best pairs: Remains with Poppies, War Photographer or Kamikaze',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Show how the effects of conflict continue long after the fighting: in modern poems, memory and guilt become the battlefield.',
    },
    'Reality of war': {
      s: 'Poems that reveal the brutal truth of fighting.',
      p: [
        '<b>Exposure:</b> boredom, cold and futility.',
        '<b>Bayonet Charge:</b> terror and dehumanisation.',
        '<b>Remains:</b> killing and guilt.',
        '<b>The Charge of the Light Brigade:</b> glory, but also a blunder.',
        'Bayonet Charge: the confusion and terror of battle, with nationalistic ideals reduced to “luxuries”. The Charge of the Light Brigade: heroism but also the blunder (“Someone had blundered”). Exposure: boredom and suffering (“But nothing happens”).',
      ],
      more: [
        ['Best pairs', [
          'Exposure and The Charge of the Light Brigade.',
          'Bayonet Charge and Exposure.',
          'Remains and Bayonet Charge.',
        ]],
        ['Model sentence', [
          'Tennyson’s distant glorification of the charge contrasts with Owen’s first-hand misery, a shift that reflects war poetry’s move from public celebration to private testimony.',
        ]],
        ['Exam-style question', [
          'Compare how poets present the reality of war in ‘Bayonet Charge’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: war is chaotic and terrifying, not glorious',
          '✓ AO2: imagery, rhythm and form',
          '✓ AO3: First World War poetry against Victorian patriotism',
          '✓ Best pairs: Bayonet Charge with Exposure or The Charge of the Light Brigade',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Contrast Tennyson’s heroic view with Owen’s and Hughes’s realism, linking the shift to context: a poem written from newspaper reports against poetry shaped by mechanised, modern war.',
    },
    'Memory': {
      s: 'How memories shape identity and haunt the present.',
      p: [
        '<b>Remains</b> and <b>War Photographer:</b> traumatic memories.',
        '<b>The Émigrée:</b> a cherished childhood memory.',
        '<b>Poppies:</b> memories of a son as a child.',
        '<b>Extract from The Prelude:</b> a memory that changed him.',
        '<b>Kamikaze:</b> a daughter’s memory of her father.',
        'Remains (the soldier’s haunted memory), Poppies (memories of the son’s childhood), The Emigrée (the “sunlight-clear” memory of the city), Kamikaze (the daughter’s memories of her father).',
      ],
      more: [
        ['Best pairs', [
          'The Émigrée and Kamikaze.',
          'Remains and Extract from The Prelude.',
          'Poppies and War Photographer.',
        ]],
        ['Model sentence', [
          'Memory comforts Rumens’s speaker but torments Armitage’s soldier, revealing how the same act of remembering can either preserve identity or destroy peace.',
        ]],
        ['Exam-style question', [
          'Compare how poets present memory in ‘The Émigrée’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: memories of conflict shape identity',
          '✓ AO2: tense shifts; light and dark imagery',
          '✓ AO3: exile; returning soldiers',
          '✓ Best pairs: The Émigrée with Kamikaze or Remains',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Memory can be a comfort (The Émigrée) or a punishment (Remains). Comparing the two shows a mature understanding.',
    },
    'Identity': {
      s: 'How people define themselves against the forces around them.',
      p: [
        '<b>Checking Out Me History:</b> cultural identity.',
        '<b>The Émigrée:</b> identity in exile.',
        '<b>Tissue:</b> human identity as fragile.',
        '<b>Kamikaze:</b> identity lost through shame.',
        '<b>My Last Duchess:</b> an identity built on status.',
        'Checking Out Me History (reclaiming Black history and identity), The Emigrée (identity tied to a lost homeland), Kamikaze (identity and shame), Tissue (fragile identity shaped by documents and records).',
      ],
      more: [
        ['Best pairs', [
          'Checking Out Me History and The Émigrée.',
          'Tissue and Checking Out Me History.',
          'Kamikaze and The Émigrée.',
        ]],
        ['Model sentence', [
          'Both Agard and Rumens present identity as something to defend against those in power, whether by rewriting history or by preserving memory.',
        ]],
        ['Exam-style question', [
          'Compare how poets present identity in ‘Checking Out Me History’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: identity is shaped by power and conflict',
          '✓ AO2: voice, dialect and structure',
          '✓ AO3: colonialism; exile',
          '✓ Best pairs: Checking Out Me History with The Émigrée or Tissue',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Explore identity as something power tries to take away and individuals fight to keep.',
    },
    'Loss and absence': {
      s: 'Poems about what has gone and cannot return.',
      p: [
        '<b>Poppies:</b> a son.',
        '<b>Kamikaze:</b> a father to his family.',
        '<b>The Émigrée:</b> a homeland.',
        '<b>Remains:</b> peace of mind.',
        '<b>Ozymandias:</b> a civilisation.',
        'Poppies and The Emigrée show absence of a loved one or a place; Kamikaze shows the father’s social “death”; Remains shows loss of peace of mind.',
      ],
      more: [
        ['Best pairs', [
          'Poppies and Kamikaze.',
          'Ozymandias and The Émigrée.',
          'Remains and Poppies.',
        ]],
        ['Model sentence', [
          'Weir and Shelley both reveal loss through objects left behind, a poppy and a ruined statue, but Weir’s loss is intimate and personal, while Shelley’s is the loss of an entire empire.',
        ]],
        ['Exam-style question', [
          'Compare how poets present loss in ‘Poppies’ and in one other poem from ‘Power and conflict’. [30 marks]',
          '✓ AO1: loss leaves a lasting absence',
          '✓ AO2: imagery of emptiness; endings',
          '✓ AO3: remembrance; family and war',
          '✓ Best pairs: Poppies with Kamikaze or War Photographer',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
      ],
      g9: 'Absence is often shown through objects left behind (a statue, a poppy, a portrait), letting poets make loss visible.',
    },

    /* ---- Comparison ---- */
    'Choosing a poem to compare': {
      s: 'The named poem is printed; you choose the second, so choose well.',
      p: [
        'Pick a poem with a clear link and an interesting difference.',
        'Have three or four go-to poems you know really well.',
        'Strong pairs: Exposure and Storm on the Island; Remains and Poppies; Ozymandias and My Last Duchess; Kamikaze and The Émigrée.',
        'Check the focus of the question before you choose.',
      ],
      more: [
        ['Quick reference by theme', [
          '<b>Nature:</b> Extract from The Prelude, Storm on the Island, Exposure.',
          '<b>Power:</b> Ozymandias, My Last Duchess, London.',
          '<b>Memory and trauma:</b> Remains, War Photographer, Poppies.',
          '<b>Identity:</b> Checking Out Me History, The Émigrée, Tissue.',
          '<b>Family:</b> Poppies, Kamikaze.',
        ]],
      ],
      figs: [
        ['', 'e-pc-pairs', ''],
        ['', 'e-pc-grid', ''],
      ],
      g9: 'Choose a poem that lets you argue a contrast in perspective, not just a similar topic. Examiners reward conceptual comparison.',
    },
    'Comparing language': {
      s: 'Compare how poets use words and imagery, not just what they say.',
      p: [
        'Use comparative connectives: whereas, similarly, in contrast.',
        'Compare imagery, personification, verbs and tone.',
        'Always link language back to each poet’s message.',
        'Zoom in on single words.',
        'Compare the effect of techniques, not just name them: e.g. personification of nature in Exposure and Storm on the Island both make nature a hostile enemy, but Exposure shows its slow cruelty while Storm shows sudden violence.',
      ],
      more: [
        ['Useful connectives', [
          '<b>Similarity:</b> similarly, likewise, equally.',
          '<b>Difference:</b> whereas, however, in contrast, conversely.',
          '<b>Both:</b> “Both poets…, yet…”',
        ]],
      ],
      figs: [
        ['', 'e-compare-flow', ''],
      ],
      g9: 'Compare effects, not just techniques: “Both personify nature, but Owen’s wind is a deliberate killer, while Heaney’s storm is invisible and psychological.”',
    },
    'Comparing structure and form': {
      s: 'Compare how the poems are built.',
      p: [
        'Form: sonnet, dramatic monologue, free verse, ballad.',
        'Structure: voltas, stanza lengths, repetition, endings.',
        'Rhythm and rhyme: regular or broken, and why.',
        'Always link structure to meaning, such as control or chaos.',
        'Dramatic monologue (My Last Duchess, The Emigrée) reveals character; regular rhythm (The Charge of the Light Brigade) mimics galloping horses; irregular structure (Bayonet Charge, Remains) reflects chaos or trauma; volta and cyclical structure (Exposure’s refrain “But nothing happens”).',
      ],
      more: [
        ['Form glossary', [
          '<b>Sonnet:</b> 14 lines, often about love or power.',
          '<b>Dramatic monologue:</b> one speaker addressing a silent listener.',
          '<b>Free verse:</b> no regular rhyme or rhythm.',
          '<b>Blank verse:</b> unrhymed iambic pentameter.',
          '<b>Volta:</b> a turn in thought or tone.',
        ]],
      ],
      figs: [
        ['', 'e-pc-forms', ''],
      ],
      g9: 'Explain why each form fits its content: the rigid couplets of My Last Duchess reflect control, while the enjambment of Remains reflects intrusive memories.',
    },
    'Essay technique': {
      s: 'Compare the named poem with one of your choice (30 marks, about 45 minutes).',
      p: [
        'Open with a comparative thesis that answers the question.',
        'Write 3 or 4 paragraphs that discuss both poems in each.',
        'Use context where it explains meaning (AO3).',
        'Quote short phrases from the printed poem; quote from memory for your choice.',
      ],
      more: [
        ['Sample opening', [
          'Both Owen and Heaney present nature as a hostile force, but while Owen’s soldiers are physically destroyed by the freezing weather, Heaney’s islanders are psychologically overwhelmed by a storm they cannot even see.',
        ]],
        ['Common mistakes', [
          'Writing about one poem and then the other.',
          'Choosing a poem you do not know well.',
          'Listing techniques without explaining their effects.',
          'Writing about one poem, then the other, with no comparison until the end.',
        ]],
      ],
      figs: [
        ['', 'e-compare-flow', ''],
        ['', 'e-ao-table', ''],
      ],
      g9: 'Integrate comparison in every paragraph rather than writing about one poem and then the other. Conclude by judging which poem presents the idea more powerfully, and why.',
    },
  });

  /* ============ Unseen poetry ============ */
  add('unseen', {

    /* ---- Skills ---- */
    'Reading an unseen poem': {
      s: 'A calm method for understanding a poem you have never seen before.',
      p: [
        'Read the question first, then the poem twice.',
        'Work out what literally happens, then the deeper meaning.',
        'Identify the speaker, the situation and the tone.',
        'Look for a shift or turning point.',
        'Annotate briefly: two or three key images or techniques.',
      ],
      more: [
        ['A quick checklist', [
          '<b>Title:</b> what does it suggest?',
          '<b>Speaker:</b> who is talking?',
          '<b>Situation:</b> what is happening?',
          '<b>Tone:</b> how does it feel?',
          '<b>Turn:</b> where does it change?',
          '<b>Theme:</b> what is it really about?',
        ]],
        ['Common mistakes', [
          'Spending too long working out every line: aim for an overall reading, then the best details.',
        ]],
      ],
      figs: [
        ['', 'e-unseen-method', ''],
      ],
      g9: 'Look for the idea beneath the surface. Unseen poems often use a simple situation to explore a bigger theme such as time, memory or loss.',
    },
    'Language': {
      s: 'Focus on the most interesting words and images.',
      p: [
        'Imagery: similes, metaphors, personification.',
        'Sound: alliteration, sibilance, onomatopoeia.',
        'Word choice: the connotations of key verbs and adjectives.',
        'Tone: how the language makes you feel.',
        'Look for imagery (simile, metaphor, personification), sound (alliteration, sibilance, onomatopoeia), word choice and connotations, and shifts in tone.',
        'Zoom in on single words and explain their connotations and effect.',
      ],
      more: [
        ['Model sentence', [
          'The poet’s choice of the verb “clutches” suggests both desperation and fear, implying the speaker is holding on to a memory that is already slipping away.',
        ]],
        ['Exam-style question', [
          'In ‘[poem]’, how does the poet present the speaker’s feelings about a place? [24 marks]',
          '✓ AO1: a clear overall reading of the feelings, with tentative alternatives (“perhaps”, “could suggest”)',
          '✓ AO1: well-chosen short quotations',
          '✓ AO2: language analysed closely: imagery, word choice and sound, with their effects',
          '✓ AO2: structure and form linked to meaning',
        ]],
        ['Common mistakes', [
          'Feature-spotting (“there is alliteration”) without explaining the effect.',
        ]],
      ],
      g9: 'Explore more than one meaning of a word. Tentative phrasing (“perhaps”, “could suggest”) signals a perceptive, open-minded response.',
    },
    'Structure and form': {
      s: 'Explain how the poem is built, and why.',
      p: [
        'Stanza patterns and line lengths.',
        'Rhyme and rhythm: regular or irregular.',
        'Enjambment and caesura.',
        'Openings, endings and shifts in tone (the volta).',
        'Consider stanza length and regularity, rhyme scheme, enjambment and caesura, line length, changes (voltas), and how the poem opens and ends.',
        'Always link structure to meaning: “The enjambment mirrors…”.',
      ],
      more: [
        ['Model sentence', [
          'The sudden shift to a single-line final stanza isolates the speaker’s realisation, forcing the reader to pause on its significance.',
        ]],
        ['Common mistakes', [
          'Describing the form (“it has four stanzas”) without saying why it matters.',
        ]],
      ],
      figs: [
        ['', 'e-pc-forms', ''],
      ],
      g9: 'Always link structure to meaning: a broken rhythm might reflect a broken relationship.',
    },
    'Tone and voice': {
      s: 'Identify who is speaking and how they feel.',
      p: [
        'First, second or third person?',
        'Is the tone nostalgic, bitter, joyful or anxious?',
        'Does the tone change?',
        'Who is being addressed?',
        'Who is speaking, to whom, and with what attitude (nostalgic, bitter, joyful)? Does the tone change? Identify where and why.',
      ],
      more: [
        ['Model sentence', [
          'The tone shifts from nostalgic warmth to quiet regret, suggesting the speaker recognises that the past can be remembered but never recovered.',
        ]],
        ['Common mistakes', [
          'Assuming the speaker is always the poet.',
        ]],
      ],
      g9: 'Tracking a change of tone across the poem is one of the clearest ways to show sophisticated understanding.',
    },

    /* ---- Exam questions ---- */
    'The 24-mark question': {
      s: 'Analyse one unseen poem in depth (about 30 minutes).',
      p: [
        'Answer the question’s focus, such as how the poet presents feelings.',
        'Write 4 or 5 paragraphs covering language, structure and form.',
        'There are no context marks: focus on meaning and methods.',
        'Open with an overview of the poem’s message.',
        'Assesses AO1 and AO2: a clear response to how the poet presents the theme, with analysis of language, structure and form. Context (AO3) is not required.',
        'Spend about 30 minutes; plan 3–4 points with quotations.',
      ],
      more: [
        ['Paragraph plan', [
          'An overview of the poem’s message.',
          'Language paragraph 1: a key image.',
          'Language paragraph 2: another technique.',
          'Structure paragraph: shape, shifts and ending.',
          'Conclusion: the overall effect.',
        ]],
        ['Exam-style question', [
          'In ‘[poem]’, how does the poet present ideas about growing up? [24 marks]',
          '✓ AO1: an overview of what the poem is about in the opening',
          '✓ AO1: an argument developed across 4 or 5 paragraphs',
          '✓ AO2: language, structure and form with precise terminology',
          '✓ No AO3: context is not needed',
        ]],
        ['Common mistakes', [
          'Writing about context: it earns no marks here.',
        ]],
      ],
      figs: [
        ['', 'e-unseen-timing', ''],
        ['', 'e-ao-table', ''],
      ],
      g9: 'Build a clear argument about the poem’s overall meaning, then show how each method supports it, rather than listing techniques.',
    },
    'The 8-mark comparison': {
      s: 'Compare the methods of two unseen poems (about 15 minutes).',
      p: [
        'Marks are for comparing methods (AO2) only.',
        'Write two or three short comparative paragraphs.',
        'Focus on how each poet presents the shared theme.',
        'Do not repeat your 24-mark analysis.',
        'Compare the methods (AO2 only) the poets use to present the same idea; similarities and differences in language, structure and form.',
        'Spend about 15 minutes; use comparative connectives (similarly, whereas, however).',
      ],
      more: [
        ['Model sentence', [
          'Both poets use natural imagery to explore loss, but whereas the first poet’s imagery is gentle and nostalgic, the second’s is harsh and violent, reflecting a more painful grief.',
        ]],
        ['Exam-style question', [
          'In both ‘[poem 1]’ and ‘[poem 2]’ the speakers describe feelings about loss. What are the similarities and/or differences between the methods the poets use? [8 marks]',
          '✓ AO2 only: compare methods (language, structure, form)',
          '✓ A similarity and a difference, each with its effect',
          '✓ Comparative connectives throughout',
        ]],
        ['Common mistakes', [
          'Comparing what the poems are about instead of the methods.',
        ]],
      ],
      figs: [
        ['', 'e-unseen-timing', ''],
      ],
      g9: 'Pick one striking similarity and one meaningful difference in method, and explain the effect of each precisely.',
    },
    'Timing and planning': {
      s: 'Section C is worth 32 marks in about 45 minutes.',
      p: [
        'About 30 minutes on the 24-mark question (27.1), including about 5 minutes reading and annotating the poem.',
        'About 15 minutes on the 8-mark question (27.2), including reading the second poem.',
        'That is the 45 minutes of Section C: do not let the 24-mark answer eat into the 8-mark one.',
        'Leave a minute or two to check your spelling and that you answered the question’s focus.',
        'Section C is 32 marks (24 + 8) in about 45 minutes; read each poem twice, annotate, then plan.',
      ],
      more: [
        ['Common mistakes', [
          'Spending too long on the 24-mark answer.',
          'Summarising instead of analysing.',
          'Comparing themes instead of methods in the 8-mark question.',
        ]],
      ],
      figs: [
        ['', 'e-unseen-timing', ''],
        ['', 'e-papers', ''],
      ],
      g9: 'Do not overrun on the 24-mark question. The 8-mark answer gives quick marks if you keep it focused on methods.',
    },
  });
})();
