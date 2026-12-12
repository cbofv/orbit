/* Orbit: hand-written flashcards for English Literature (AQA 8702).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('macbeth', {
    'Act 1': [
      ['Which title do the Witches hail Macbeth with that he does not yet know he has?', 'Thane of Cawdor', 'Thane of Glamis', 'Prince of Cumberland', 'Thane of Fife', 'Cawdor was a traitor, executed.'],
      ['Whom does Duncan name as his heir in 1.4?', 'Malcolm', 'Donalbain', 'Banquo', 'Macduff', 'Prince of Cumberland.'],
      ['What does Lady Macbeth call on spirits to do in 1.5?', '“Unsex” her and fill her with cruelty', 'Protect Duncan on his journey', 'Reveal the future to her husband', 'Raise a storm against Malcolm', 'Rejects femininity.'],
      ['What does Lady Macbeth fear about her husband in 1.5?', 'He is “too full o’ th’ milk of human kindness”', 'He is too ambitious to be trusted', 'He will tell Banquo of the prophecy', 'He will be killed in the battle', 'Kindness.'],
      ['How does Lady Macbeth persuade Macbeth in 1.7?', 'She attacks his manhood and love', 'She threatens to leave him', 'She shows him the Witches’ letter', 'She promises Banquo will help', 'Manipulation.']
    ],
    'Act 2': [
      ['What does Macbeth see before the murder in 2.1?', 'A dagger', 'Banquo’s ghost', 'A bloody child', 'An armed head', 'Hallucination.'],
      ['What word can Macbeth not say after the murder?', '“Amen”', '“Murder”', '“Duncan”', '“Sleep”', 'Cut off from God.'],
      ['Who discovers Duncan’s body?', 'Macduff', 'Banquo', 'Lennox', 'Malcolm', '2.3.'],
      ['What does Macbeth do to the guards?', 'Kills them', 'Frames them and lets them flee', 'Bribes them to stay silent', 'Has them arrested', 'Silences witnesses.'],
      ['What sign of disorder is reported in 2.4?', 'Duncan’s horses eat each other', 'Birnam Wood moves', 'A comet crosses the sky', 'The sea floods the castle', 'Nature rebels.']
    ],
    'Act 3': [
      ['Why does Macbeth fear Banquo in 3.1?', 'His “royalty of nature” and the prophecy for his sons', 'Banquo has told Macduff about the Witches', 'Banquo has raised an army in England', 'Banquo saw him kill the guards', 'Soliloquy.'],
      ['Who escapes the murderers in 3.3?', 'Fleance', 'Banquo', 'Malcolm', 'Donalbain', 'Line survives.'],
      ['What does Macbeth say his mind is full of?', '“Scorpions”', '“Daggers”', '“Serpents”', '“Shadows”', '3.2.'],
      ['What appears at the banquet in 3.4?', 'Banquo’s ghost', 'A floating dagger', 'The three Witches', 'Duncan’s ghost', 'Only Macbeth sees it.'],
      ['Who covers for Macbeth at the banquet?', 'Lady Macbeth', 'Lennox', 'Ross', 'Seyton', 'Still a team, briefly.']
    ],
    'Act 4': [
      ['What does the armed head apparition tell Macbeth?', 'Beware Macduff', 'None of woman born can harm him', 'He is safe until Birnam Wood moves', 'Banquo’s sons will be kings', '4.1.'],
      ['What does the bloody child apparition promise?', 'None of woman born shall harm him', 'He will rule until Birnam Wood moves', 'Macduff will flee to England', 'His children will be kings', 'False security.'],
      ['What does Macbeth order after the apparitions?', 'The murder of Macduff’s family', 'The murder of Malcolm', 'An attack on England', 'The arrest of the Witches', 'Pointless cruelty.'],
      ['How does Malcolm test Macduff in 4.3?', 'He pretends to be wicked', 'He pretends to be dead', 'He offers him the crown', 'He accuses him of treason', 'Loyalty test.']
    ],
    'Act 5': [
      ['What does Lady Macbeth try to do while sleepwalking?', 'Wash imaginary blood off her hands', 'Write a letter to Macbeth', 'Pray for forgiveness', 'Find Duncan’s daggers', '5.1.'],
      ['How does Birnam Wood “move”?', 'Soldiers carry branches as camouflage', 'A storm uproots the trees', 'The Witches cast a spell', 'Macbeth imagines it', 'Prophecy fulfilled.'],
      ['What prompts the “Tomorrow” soliloquy?', 'News of Lady Macbeth’s death', 'The sight of Birnam Wood', 'Macduff’s challenge', 'The thanes deserting him', '5.5.'],
      ['What does Macduff reveal about his birth?', 'He was “untimely ripped” from his mother', 'He was born in England', 'He is Banquo’s son', 'He was born on the battlefield', 'Caesarean.'],
      ['Who is crowned at the end?', 'Malcolm', 'Macduff', 'Fleance', 'Donalbain', 'Order restored.']
    ],
    'Macbeth': [
      ['How is Macbeth described in Act 1?', '“Brave Macbeth”', '“Noble Macbeth”', '“Loyal Macbeth”', '“Worthy Macbeth”', 'The Captain.'],
      ['How does Macbeth change by Act 4?', 'He becomes reckless and cruel', 'He becomes guilty and hesitant', 'He becomes loyal to Duncan', 'He becomes calm and wise', 'Macduff’s family.'],
      ['What is Macbeth’s state of mind in Act 5?', 'Numb and nihilistic, yet still fights', 'Repentant and prayerful', 'Confident and joyful', 'Fearful and hiding', 'Dies fighting.'],
      ['Which method tracks Macbeth’s decline?', 'His soliloquies', 'His letters', 'His songs', 'His prayers', 'Inner thoughts.']
    ],
    'Lady Macbeth': [
      ['Who says? “A little water clears us of this deed.”', 'Lady Macbeth', 'Macbeth', 'Banquo', 'Lady Macduff', 'Ironic: later can’t wash it.'],
      ['How does Lady Macbeth manipulate Macbeth?', 'By questioning his masculinity and love', 'By threatening to tell Duncan', 'By bribing him with gold', 'By using the Witches’ spells', '1.7.'],
      ['Why is Lady Macbeth absent from his plans in Act 3?', 'He no longer needs her', 'She is ill', 'She has fled to England', 'She is with the Witches', 'Their partnership breaks.'],
      ['How does Lady Macbeth die?', 'Offstage, implicitly by suicide', 'Killed by Macduff', 'Murdered by Macbeth', 'Executed by Malcolm', 'Reported.'],
      ['How does Lady Macbeth speak in the sleepwalking scene?', 'In broken prose', 'In rhyming couplets', 'In trochaic tetrameter', 'In blank verse', 'Loss of control.']
    ],
    'Banquo': [
      ['What does Banquo warn about the Witches?', 'They tell truths to trap us', 'They lie to frighten us', 'They are only illusions', 'They serve King Duncan', '“Instruments of darkness”.'],
      ['Who says? “Thou play’dst most foully for’t.”', 'Banquo', 'Macduff', 'Malcolm', 'Lennox', 'Suspects Macbeth.'],
      ['Why is Banquo noble in the play?', 'King James I claimed descent from him', 'He refuses to hear the Witches at all', 'He reveals Macbeth’s guilt to Duncan', 'He leads Malcolm’s army into Scotland', 'Royal patron.'],
      ['How does Banquo deal with “cursed thoughts”?', 'He asks heaven to restrain them', 'He acts on them', 'He tells Macbeth about them', 'He ignores them completely', 'Foil to Macbeth.']
    ],
    'The Witches': [
      ['What rhythm do the Witches speak in?', 'Rhyming trochaic tetrameter', 'Unrhymed blank verse', 'Iambic pentameter couplets', 'Prose', 'Unnatural.'],
      ['What paradox opens the play?', '“Fair is foul, and foul is fair”', '“Double, double toil and trouble”', '“When shall we three meet again”', '“All hail, Macbeth”', 'Inversion.'],
      ['Do the Witches tell Macbeth to kill Duncan?', 'No, he chooses to', 'Yes, directly', 'Only in Act 4', 'Only through Lady Macbeth', 'Free will.'],
      ['What is equivocation?', 'Saying something true but misleading', 'Telling an outright lie', 'Refusing to answer', 'Speaking in rhyme', 'Prophecies.']
    ],
    'Macduff': [
      ['Whose coronation does Macduff refuse to attend?', 'Macbeth’s', 'Malcolm’s', 'Duncan’s', 'Banquo’s', 'Suspicious.'],
      ['Why is Macduff criticised for fleeing to England?', 'He leaves his family unprotected', 'He betrays Malcolm', 'He joins the Witches', 'He steals the crown', 'Lady Macduff.'],
      ['Who says he must “feel it as a man”?', 'Macduff', 'Malcolm', 'Macbeth', 'Banquo', 'Masculinity includes grief.'],
      ['How does Macduff fulfil the prophecy?', 'He was not “of woman born” in the usual way', 'He carries a branch from Birnam Wood', 'He is the son of Banquo and heir to Fleance', 'He appears as the armed head in 4.1', 'Caesarean.']
    ],
    'Duncan': [
      ['What dramatic irony surrounds Duncan’s line about reading the mind in the face?', 'Macbeth enters just after', 'Banquo enters just after', 'Lady Macbeth faints', 'Malcolm flees', '1.4.'],
      ['Why is killing Duncan a sin, not just a crime?', 'Divine Right of Kings', 'He was a priest', 'He was unarmed', 'He was a guest', 'Regicide.'],
      ['What does Duncan praise on arrival?', 'The pleasant setting of the castle', 'Lady Macbeth’s cooking', 'Macbeth’s loyalty to Banquo', 'The weather in Fife', 'Irony.']
    ],
    'Malcolm': [
      ['What title is Malcolm given in 1.4?', 'Prince of Cumberland', 'Thane of Cawdor', 'Thane of Fife', 'Duke of Albany', 'Heir.'],
      ['Why does Malcolm’s flight make him look guilty?', 'Fleeing suggests he killed his father', 'He took the crown', 'He was found with daggers', 'He refused to bury Duncan', 'To some.'],
      ['What does Malcolm list in 4.3?', 'The “king-becoming graces”', 'The Witches’ prophecies', 'Macbeth’s crimes', 'The thanes’ names', 'Justice, mercy…']
    ],
    'Ambition': [
      ['What does Macbeth say is his only spur?', '“Vaulting ambition”', '“Fear of death”', '“Love of power”', '“His wife’s will”', '1.7.'],
      ['Which character shows ambition can be resisted?', 'Banquo', 'Lady Macbeth', 'Macduff', 'Ross', 'Same prophecy.'],
      ['Why does ambition turn into paranoia?', 'Each crime must protect the last', 'The Witches curse him', 'Lady Macbeth demands it', 'Malcolm returns at once', 'Chain of murders.']
    ],
    'Power and kingship': [
      ['Which good king heals the sick in the play?', 'Edward the Confessor', 'Duncan of Scotland', 'James I of England', 'Malcolm of Scotland', 'England.'],
      ['How does Macbeth rule?', 'Through fear, spies and murder', 'Through mercy and justice', 'Through the Church', 'Through the thanes’ advice', 'Tyrant.'],
      ['What image shows the crown does not fit Macbeth?', '“A giant’s robe / Upon a dwarfish thief”', '“Stars, hide your fires”', '“Full of scorpions”', '“Out, damned spot”', 'Clothing.']
    ],
    'Guilt': [
      ['What are the two main images of guilt?', 'Blood and sleep', 'Fire and water', 'Light and stars', 'Birds and horses', 'Recurring.'],
      ['How does Macbeth respond to guilt?', 'He pushes it into more violence', 'He confesses to Malcolm', 'He prays for forgiveness', 'He gives up the crown', 'Escalation.'],
      ['How does guilt become physical?', 'Hands that can never be washed clean', 'Grey hair', 'A wound that won’t heal', 'Blindness', 'Sleepwalking.']
    ],
    'The supernatural': [
      ['Why might the dagger and ghost be hallucinations?', 'Only Macbeth sees them', 'The Witches deny them', 'They appear in daylight', 'They never speak', 'Ambiguity.'],
      ['How would a Jacobean audience react to the Witches?', 'Genuinely frightened', 'Amused by them', 'Bored by them', 'Sympathetic to them', 'Believed in witchcraft.'],
      ['What do the apparitions give Macbeth?', 'False security', 'Real warnings he heeds', 'A cure for guilt', 'A plan to defeat Malcolm', '4.1.']
    ],
    'Appearance and reality': [
      ['Complete: “Look like th’ innocent flower, but be the…”', 'serpent under’t', 'thorn upon’t', 'poison in’t', 'worm within’t', 'Lady Macbeth.'],
      ['Who says there is no art to find the mind’s construction in the face?', 'Duncan', 'Banquo', 'Malcolm', 'Macduff', 'Irony.'],
      ['How are the apparitions’ prophecies deceptive?', 'Literally true but misleading', 'Completely false', 'Never fulfilled', 'Changed later by the Witches', 'Equivocation.']
    ],
    'Gender and masculinity': [
      ['Who says? “When you durst do it, then you were a man.”', 'Lady Macbeth', 'Macbeth', 'Macduff', 'The Witches', 'Masculinity = violence.'],
      ['What image shows Lady Macbeth rejecting motherhood?', 'Dashing out a baby’s brains', 'Poisoning a child’s milk', 'Abandoning a baby in the woods', 'Drowning a newborn', '1.7.'],
      ['Which character offers a different model of manhood?', 'Macduff', 'Banquo', 'Macbeth', 'Duncan', 'Feels grief.']
    ],
    'Order and chaos': [
      ['What was the Great Chain of Being?', 'A God-given order with the king just below God', 'A Scottish law of succession', 'A list of Duncan’s thanes', 'A prophecy about Banquo', 'Hierarchy.'],
      ['Which unnatural event follows Duncan’s death?', 'An owl kills a falcon', 'A comet falls on Dunsinane', 'The sea turns red', 'Snow falls in summer', 'Disorder.'],
      ['How is order restored?', 'Malcolm’s coronation', 'Macbeth’s confession', 'Banquo’s return', 'The Witches’ deaths', 'Rightful king.']
    ],
    'Jacobean England': [
      ['Why was a Scottish tragedy topical?', 'A new Scottish king was on the English throne', 'Scotland had just invaded England', 'Shakespeare was Scottish', 'Elizabeth I had Scottish heirs', 'James I.'],
      ['Which company performed the play?', 'The King’s Men', 'The Lord Chamberlain’s Men', 'The Queen’s Players', 'The Admiral’s Men', 'Royal patronage.'],
      ['What fears were recent and real for audiences?', 'Succession, treason and civil war', 'Invasion by France', 'Plague and famine only', 'Religious wars in Italy', 'Gunpowder Plot.']
    ],
    'King James I': [
      ['What was James I called as King of Scotland?', 'James VI', 'James II', 'James IV', 'James V', 'Before 1603.'],
      ['What book did James write about witchcraft?', 'Daemonologie', 'The Discoverie of Witchcraft', 'Malleus Maleficarum', 'Basilikon Doron', '1597.'],
      ['Which character did James claim descent from?', 'Banquo', 'Duncan', 'Macduff', 'Malcolm', 'Line of eight kings.'],
      ['Which 1605 plot did James survive?', 'The Gunpowder Plot', 'The Babington Plot', 'The Ridolfi Plot', 'The Main Plot', 'Treason.']
    ],
    'The Divine Right of Kings': [
      ['What does the Divine Right of Kings mean?', 'Monarchs are chosen by and answer only to God', 'Kings must be elected', 'Kings must obey the Church', 'Kings rule with Parliament', 'Regicide = sin.'],
      ['What is regicide?', 'Killing a king', 'Killing a family member', 'Treason against Parliament', 'Overthrowing the Church', 'Duncan.'],
      ['Why does nature rebel after Duncan’s murder?', 'The God-given order has been broken', 'The Witches control the weather', 'It is winter in Scotland', 'Macbeth casts a spell', 'Chain of Being.']
    ],
    'The Gunpowder Plot': [
      ['Who defended “equivocation” at his trial?', 'Father Henry Garnet', 'Guy Fawkes', 'Robert Catesby', 'Thomas Percy', 'Jesuit.'],
      ['Which character jokes about an equivocator?', 'The Porter', 'Seyton', 'The Doctor', 'Ross', '2.3.'],
      ['Whose treason mirrors the Gunpowder Plot at the start?', 'The original Thane of Cawdor', 'Banquo, Thane of Lochaber', 'Macduff, Thane of Fife', 'Macdonwald, a rebel captain', 'Executed.']
    ],
    'Witchcraft': [
      ['What did the 1604 Witchcraft Act do?', 'Made witchcraft punishable by death', 'Legalised fortune-telling', 'Banned plays about witches', 'Pardoned accused witches', 'Under James.'],
      ['What were witches accused of in the North Berwick trials?', 'Raising storms against James’s ship', 'Poisoning the queen', 'Burning down churches', 'Cursing the harvest', '1590.'],
      ['Who was most often accused of witchcraft?', 'Women on the margins of society', 'Wealthy noblewomen', 'Priests and monks', 'Soldiers returning from war', 'Vulnerable.']
    ],
    'Women in society': [
      ['What was the ideal Jacobean woman?', 'Gentle, nurturing and quiet', 'Ambitious and commanding', 'Educated and outspoken', 'Independent and wealthy', 'Lady Macbeth inverts it.'],
      ['How can Lady Macbeth’s breakdown be read?', 'As punishment for stepping outside her role', 'As proof the Witches cursed her', 'As a reward for loyalty', 'As a trick to fool the Doctor', 'Context.'],
      ['Could women hold power in their own right?', 'No', 'Yes, as thanes', 'Only as queens regnant in Scotland', 'Only if widowed', 'Inequality.']
    ],
    'Tragedy and the tragic hero': [
      ['What is hamartia?', 'A fatal flaw', 'A reversal of fortune', 'A moment of recognition', 'The release of pity and fear', 'Ambition.'],
      ['What is peripeteia?', 'A reversal of fortune', 'A fatal flaw', 'A moment of recognition', 'The release of emotion', 'Crown brings fear.'],
      ['What is anagnorisis?', 'The hero’s moment of recognition', 'A fatal flaw', 'A reversal of fortune', 'The audience’s release of emotion', '“Untimely ripped”.'],
      ['What is catharsis?', 'The audience’s release of pity and fear', 'The hero’s fatal flaw', 'A turning point', 'A soliloquy', 'At his death.']
    ],
    'Soliloquies and asides': [
      ['Which soliloquy begins “If it were done”?', '1.7', '2.1', '3.1', '5.5', 'Reasons not to kill.'],
      ['What does an aside create?', 'Dramatic irony', 'A change of scene', 'A comic interlude', 'A flashback', 'Audience knows.'],
      ['Which soliloquy is in 5.5?', '“Tomorrow, and tomorrow, and tomorrow”', '“Is this a dagger”', '“If it were done”', '“To be thus is nothing”', 'Despair.'],
      ['How does the tone of Macbeth’s soliloquies change?', 'From moral debate to despair', 'From despair to hope', 'From anger to joy', 'It stays the same', 'Decline.']
    ],
    'Imagery of blood, darkness and sleep': [
      ['What does blood first represent in the play?', 'Honour in battle', 'Guilt', 'Death of the innocent', 'Royal lineage', 'Then guilt.'],
      ['Who says “Stars, hide your fires”?', 'Macbeth', 'Lady Macbeth', 'Banquo', 'Duncan', '1.4.'],
      ['Who says “Come, thick night”?', 'Lady Macbeth', 'Macbeth', 'The First Witch', 'Banquo', '1.5.'],
      ['What does sleep represent?', 'Innocence and peace', 'Death and decay', 'Ambition', 'Royalty', '“Murder sleep”.']
    ],
    'Dramatic irony': [
      ['What does Macbeth tell Banquo, knowing he’ll be dead?', '“Fail not our feast”', '“Fare thee well”', '“Ride safely”', '“Sleep well tonight”', '3.1.'],
      ['What irony is there in Macbeth trusting the apparitions?', 'They lead to his downfall', 'They are friends of Banquo', 'They are really Lady Macbeth', 'They are sent by Malcolm', 'Equivocation.'],
      ['What is dramatic irony?', 'The audience knows more than a character', 'A character speaks alone', 'A speech to the audience', 'A sudden plot twist', 'Tension.']
    ],
    'Structure': [
      ['Why does the play feel relentless?', 'It is Shakespeare’s shortest tragedy', 'It has no soliloquies', 'It is written in prose', 'It has one setting', 'Pace.'],
      ['Where is the peak of Macbeth’s power?', 'The Act 3 banquet', 'The Act 1 battle', 'The Act 4 apparitions', 'The Act 5 battle', 'Rise and fall.'],
      ['Why is the structure cyclical?', 'It opens and ends with a traitor’s death', 'It begins and ends with the Witches', 'Both halves are set in England', 'It repeats the same scene', 'Cawdor.'],
      ['Who speaks in prose?', 'The Porter, and Lady Macbeth when sleepwalking', 'Duncan and Malcolm in the court scenes', 'The Witches whenever they cast spells', 'Macbeth in his Act 1 soliloquies', 'Status and breakdown.']
    ],
    'Key quotations': [
      ['How many core quotes should you aim to learn?', '15 to 20', '3 to 5', '50 to 60', 'Over 100', 'Across all acts.'],
      ['How long are the easiest quotes to remember?', 'Two to six words', 'A full speech', 'Ten to fifteen words', 'A whole scene', 'Embed them.'],
      ['How should you tag each quote?', 'By theme and character', 'By page number', 'By act length', 'By word count', 'Adaptable.']
    ],
    'Extract to whole-play essays': [
      ['What does AO2 reward?', 'Analysis of language, form and structure', 'Context woven into the argument', 'Spelling, punctuation and grammar', 'A clear, personal argument', 'Methods.'],
      ['What does AO3 reward?', 'Context woven into the argument', 'Analysis of language', 'Spelling and grammar', 'Quotations', 'Not bolted on.'],
      ['How many marks are for AO4 (SPaG)?', '4', '2', '6', '8', 'Spelling, punctuation, grammar.'],
      ['How long should you plan?', 'About 5 minutes', 'About 15 minutes', 'No planning', 'About 25 minutes', 'Then write.']
    ]
  });
  Q('acc', {
    'Stave 1': [
      ['Where does Bob Cratchit work?', 'In Scrooge’s freezing counting-house', 'In Fezziwig’s warehouse', 'In Old Joe’s shop', 'In a blacking factory', 'Tiny fire.'],
      ['Where does Scrooge point the charity collectors?', 'To prisons and workhouses', 'To Fred’s house', 'To the Church', 'To Fezziwig', 'Poor Law.'],
      ['What is Marley’s chain made of?', 'Cash-boxes, keys and ledgers', 'Iron links and padlocks', 'Gold coins and jewels', 'Bones and coffin nails', '“Forged in life”.'],
      ['Why do the phantoms outside suffer?', 'They can no longer help those in need', 'They were murdered', 'They owe Scrooge money', 'They broke the law', 'Too late.'],
      ['How many spirits does Marley say will visit?', 'Three', 'Two', 'Four', 'Seven', 'Last chance.']
    ],
    'Stave 2': [
      ['What does Scrooge see first in Stave 2?', 'Himself as a lonely boy at school', 'Fezziwig’s party', 'Belle’s family', 'His sister’s funeral', 'He weeps.'],
      ['Who brings young Scrooge home from school?', 'His sister Fan', 'Fezziwig', 'Belle', 'Marley', 'Fred’s mother.'],
      ['Why does Belle release Scrooge from their engagement?', 'A “golden” idol has replaced her', 'She loves another man', 'Her father forbids it', 'Scrooge is too poor', 'Greed.'],
      ['What does Scrooge do to the spirit at the end of Stave 2?', 'Presses its cap down over its light', 'Begs it to stay longer', 'Asks it to show his future', 'Thanks it warmly', 'Avoids truth.']
    ],
    'Stave 3': [
      ['What does the Ghost of Christmas Present carry?', 'A torch shaped like a horn of plenty', 'A bell and a lantern', 'A sickle and a cloak', 'A book of names', 'Abundance.'],
      ['How does Bob toast Scrooge?', 'As “the Founder of the Feast”', 'As “a generous master”', 'As “an old friend”', 'As “a good Christian”', 'Mrs Cratchit objects.'],
      ['Which words of Scrooge’s does the spirit throw back at him?', '“Surplus population”', '“Bah! Humbug!”', '“Are there no prisons?”', '“Mankind was my business”', 'About Tim.'],
      ['Who is hidden under the spirit’s robe?', 'Ignorance and Want', 'Fan and Fred', 'Tiny Tim and Martha', 'Marley and Belle', 'Allegory.'],
      ['Which is NOT a place the spirit shows celebrating Christmas?', 'A workhouse', 'A miners’ hut', 'A lighthouse', 'A ship at sea', 'Everywhere.']
    ],
    'Stave 4': [
      ['On what condition will businessmen attend the funeral?', 'If lunch is provided', 'If they are paid', 'If it is not raining', 'If Fred invites them', 'No mourners.'],
      ['What do thieves sell in Old Joe’s shop?', 'The dead man’s belongings, even his bed curtains', 'Stolen geese and turkeys from the market', 'Furniture taken from Fezziwig’s warehouse', 'Old clothes donated by the Cratchit family', 'Greed.'],
      ['How do the Cratchits react to Tim’s death?', 'They grieve quietly', 'They blame Scrooge', 'They move away', 'They hold a feast', 'Climax.'],
      ['What does Scrooge find in the churchyard?', 'His own name on a neglected grave', 'Tiny Tim’s small grave', 'Marley’s grand tomb', 'Fan’s well-kept grave', 'Pleads to change.']
    ],
    'Stave 5': [
      ['What simile shows Scrooge’s joy in Stave 5?', 'As light as a feather', 'As solitary as an oyster', 'As hard as flint', 'As cold as ice', 'Transformed.'],
      ['What does Scrooge send to the Cratchits?', 'The prize turkey, anonymously', 'A letter of apology', 'A bag of gold coins', 'A doctor for Tim', 'Generosity.'],
      ['What does Scrooge become to Tiny Tim?', 'A “second father”', 'A godfather', 'A teacher', 'An employer', 'Tim lives.'],
      ['What does Scrooge do for Bob?', 'Raises his salary', 'Sacks him', 'Makes him a partner', 'Sends him on holiday', 'Generous employer.']
    ],
    'Scrooge': [
      ['How does Dickens describe Scrooge in Stave 1?', 'Through cold imagery and lists of grasping verbs', 'Through warm, light imagery', 'Through his letters to Fred', 'Through Belle’s memories', '“Squeezing, wrenching…”.'],
      ['Complete: “Solitary as an…”', 'oyster', 'island', 'owl', 'orphan', 'Simile.'],
      ['What does Stave 2 reveal about Scrooge?', 'He was a lonely child who chose money over love', 'He was always cruel, even as a small child', 'He grew up rich and spoilt by his father', 'He hated his sister Fan and his school', 'Sympathy.'],
      ['What question shows Scrooge beginning to care in Stave 3?', 'Whether Tim will live', 'Whether Fred is rich', 'Whether Bob works hard', 'Whether Belle is happy', 'Empathy.']
    ],
    'Bob Cratchit': [
      ['How does Bob carry Tiny Tim?', 'On his shoulder', 'In a cart', 'In his arms', 'On his back in a basket', 'Devoted.'],
      ['What does Bob receive in Stave 5?', 'A raise', 'A new house', 'The prize turkey only', 'An apology letter', 'Scrooge changed.'],
      ['Why is Bob’s toast to Scrooge significant?', 'He is generous despite poor treatment', 'He is mocking Scrooge', 'He wants a raise', 'He is drunk', 'Forgiveness.']
    ],
    'Tiny Tim': [
      ['What does Tiny Tim symbolise?', 'Innocent victims of poverty', 'The greed of the rich', 'Victorian education', 'The Christmas spirit of past', 'Pathos.'],
      ['How does Tiny Tim behave despite his illness?', 'Cheerful and devout', 'Bitter and angry', 'Quiet and withdrawn', 'Spoilt and demanding', 'Christian.'],
      ['When is Tim’s absence the emotional climax?', 'Stave 4', 'Stave 1', 'Stave 2', 'Stave 5', 'Future.'],
      ['What does the narrator say in Stave 5 about Tim?', 'He “did NOT die”', 'He became a clerk', 'He moved to the country', 'He inherited Scrooge’s money', 'Capital letters.']
    ],
    'Fred': [
      ['Who is Fred’s mother?', 'Fan, Scrooge’s sister', 'Belle', 'Mrs Fezziwig', 'Mrs Cratchit', 'Link to past.'],
      ['How does Fred describe Christmas?', '“A kind, forgiving, charitable, pleasant time”', '“A humbug”', '“A time for business”', '“A time for feasting only”', 'Dickens’s voice.'],
      ['How does Fred feel about his uncle?', 'He pities him rather than hating him', 'He hates him for his meanness', 'He fears his uncle’s temper', 'He only wants his money', 'Kindness.'],
      ['What is Fred’s function?', 'A foil to Scrooge', 'The narrator', 'A villain', 'A ghost', 'Contrast.']
    ],
    'Jacob Marley': [
      ['How long has Marley been dead?', 'Seven years', 'One year', 'Ten years', 'Three years', 'Opening.'],
      ['Who says “Mankind was my business”?', 'Marley', 'Fred', 'Scrooge', 'The Ghost of Christmas Present', 'Regret.'],
      ['How is Marley described humorously at the start?', '“Dead as a door-nail”', '“Dead as a dodo”', '“Cold as a corpse”', '“Grey as a ghost”', 'Narrator.']
    ],
    'Ghost of Christmas Past': [
      ['What does the ghost look like?', 'Both a child and an old man', 'A giant in a green robe', 'A hooded figure', 'A young woman', 'Memory.'],
      ['What does its light represent?', 'Truth and understanding', 'Wealth and greed', 'Fear and death', 'Heaven and angels', 'Scrooge hides it.'],
      ['What happens when Scrooge presses its cap down?', 'Light still streams from under it', 'The ghost disappears for ever', 'The ghost becomes Marley', 'Scrooge wakes in Stave 5', 'Truth can’t be hidden.']
    ],
    'Ghost of Christmas Present': [
      ['What colour robe does the Ghost of Christmas Present wear?', 'Green', 'Black', 'White', 'Red', 'Plenty.'],
      ['What happens to the ghost during the night?', 'It ages', 'It shrinks', 'It disappears', 'It turns into the Grim Reaper', 'Time is short.'],
      ['What does the ghost sprinkle on the poor?', 'Blessings', 'Gold', 'Snow', 'Food', 'Torch.']
    ],
    'Ghost of Christmas Yet to Come': [
      ['How does this ghost communicate?', 'Only by pointing', 'In riddles', 'In a whisper', 'Through Marley', 'Silent.'],
      ['Which spirit does Scrooge fear most?', 'The Ghost of Christmas Yet to Come', 'The Ghost of Christmas Past', 'The Ghost of Christmas Present', 'Marley', 'Grim Reaper.'],
      ['Where does it lead Scrooge at the end?', 'To his own neglected grave', 'To Fred’s house', 'To his childhood school', 'To the Cratchits’ feast', 'Fear.']
    ],
    'Fezziwig': [
      ['What does Fezziwig throw for his workers?', 'A joyful Christmas party', 'A pay rise', 'A grand funeral', 'A day off work', 'Little money.'],
      ['What does Scrooge admit about Fezziwig?', 'He had power to make work a burden or a pleasure', 'He wasted his money on foolish parties', 'He was a cruel and demanding master', 'He was far richer than Marley ever was', 'Employers.'],
      ['Whom does Fezziwig contrast with?', 'Scrooge as an employer', 'Fred as a nephew', 'Marley as a ghost', 'Old Joe as a thief', 'Bob.']
    ],
    'Belle': [
      ['What is Belle?', 'Scrooge’s former fiancée', 'Scrooge’s sister', 'Fred’s wife', 'Fezziwig’s daughter', 'Stave 2.'],
      ['How does Belle release Scrooge?', 'With sadness rather than anger', 'With fury and insults', 'By letter', 'Through her father', 'Golden idol.'],
      ['Why is Belle’s family painful for Scrooge?', 'It shows the life he gave up', 'Her husband is his rival', 'They owe him money', 'Her children are ill', 'Loss.']
    ],
    'Ignorance and Want': [
      ['Which child is Ignorance?', 'The boy', 'The girl', 'Neither', 'Both', 'Beware the boy most.'],
      ['To whom do Ignorance and Want belong?', '“Man”: society as a whole', 'Scrooge alone', 'The Cratchits', 'The workhouse', 'Responsibility.'],
      ['Which child should society beware most?', 'The boy, Ignorance', 'The girl, Want', 'Tiny Tim', 'Both equally', 'Education.']
    ],
    'Redemption and transformation': [
      ['Which emotion does Christmas Present work on?', 'Empathy', 'Nostalgia', 'Fear', 'Anger', 'Each spirit.'],
      ['Which emotion does Christmas Yet to Come work on?', 'Fear', 'Nostalgia', 'Empathy', 'Joy', 'Grave.'],
      ['What frame does Scrooge’s redemption have?', 'Christian: repentance, forgiveness, salvation', 'Political: a revolution', 'Legal: a trial and sentence', 'Scientific: a cure', 'Christmas.'],
      ['What does Scrooge vow to live in?', 'The Past, the Present and the Future', 'Fred’s house in the city', 'Peace and quiet, alone', 'The countryside, far from London', 'Stave 4.']
    ],
    'Social responsibility': [
      ['What is Dickens’s central message?', 'The rich have a duty to help the poor', 'The poor should work harder', 'Christmas is only for families', 'Ghosts are real', 'Marley.'],
      ['Who says? “Are there no prisons?”', 'Scrooge', 'Marley', 'Fred', 'The charity collector', 'Poor Law.'],
      ['What do the Cratchits show?', 'The human cost of low wages', 'Wealth without happiness', 'Victorian crime', 'The benefits of workhouses', 'Bob.']
    ],
    'Poverty and greed': [
      ['How is greed presented in Belle’s words?', 'As idolatry: a “golden” idol', 'As a kind of madness', 'As a contagious disease', 'As a crime against the law', 'Religious.'],
      ['What does Old Joe’s shop show?', 'The desperation poverty creates', 'The joy of Christmas', 'Scrooge’s generosity', 'Victorian wealth', 'Stave 4.'],
      ['What has greed left Scrooge?', 'Isolated and joyless', 'Rich and happy', 'Popular and admired', 'Poor and hungry', 'Stave 1.']
    ],
    'Family': [
      ['What does family represent in the novella?', 'Warmth and belonging money cannot buy', 'Wealth and inheritance', 'Duty and obedience', 'Burden and expense', 'Cratchits.'],
      ['Which family is poor but loving?', 'The Cratchits', 'The Fezziwigs', 'Belle’s family', 'Scrooge’s family', 'Contrast.'],
      ['How does Scrooge rejoin his family?', 'He goes to Fred’s party', 'He visits Fan’s grave', 'He marries Belle', 'He adopts Tiny Tim', 'Stave 5.']
    ],
    'The Christmas spirit': [
      ['What does Fred say Christmas makes people open?', 'Their shut-up hearts', 'Their purses', 'Their shops', 'Their churches', 'Generosity.'],
      ['How does the novella end for Scrooge?', 'He “knew how to keep Christmas well”', 'He dies peacefully', 'He moves away', 'He becomes a priest', 'Learned.'],
      ['What does “Bah! Humbug!” show?', 'Scrooge’s rejection of Christmas', 'Scrooge’s joy at Christmas', 'Fred’s anger at his uncle', 'Marley’s regret for his life', 'Stave 1.']
    ],
    'Time': [
      ['What builds urgency through the novella?', 'Bells and clocks marking the hours', 'Letters from Fred', 'Seasons changing', 'Candles burning down', 'Time.'],
      ['Why is Scrooge overjoyed in Stave 5?', 'It is still Christmas Day', 'He is rich', 'Tim is cured', 'Belle returns', 'Time to change.'],
      ['How do the three ghosts structure the novella?', 'Around past, present and future', 'Around three families', 'Around three cities', 'Around three Christmases in a row', 'Time.']
    ],
    'Victorian England': [
      ['Who were the novella’s main readers?', 'The growing middle class', 'The very poor', 'The aristocracy', 'Children in workhouses', 'Audience.'],
      ['What revived in the 1840s?', 'Christmas traditions such as cards and trees', 'The harsh Poor Law of 1834', 'Witch trials in the north', 'Public executions in London', 'Dickens shaped it.'],
      ['What did rapid urbanisation create?', 'Great wealth and extreme poverty', 'Equal wealth for all', 'Empty cities', 'Rural prosperity', 'Industrial Revolution.']
    ],
    'The Poor Law and workhouses': [
      ['Why were workhouses deliberately unpleasant?', 'To discourage people from asking for help', 'To punish criminals', 'To train soldiers', 'To save the Church money', 'Deterrent.'],
      ['What happened to families in workhouses?', 'They were separated', 'They lived together', 'They were paid well', 'They were sent abroad', 'Harsh.'],
      ['Why did many avoid the workhouse?', 'They preferred to starve', 'It was too far away', 'It was full', 'It cost money', 'Pride and fear.']
    ],
    'Dickens’s life and views': [
      ['Where did Dickens work aged 12?', 'A blacking factory', 'A counting-house', 'A coal mine', 'A workhouse kitchen', 'Shaped his views.'],
      ['Where was Dickens’s father imprisoned?', 'The Marshalsea debtors’ prison', 'Newgate prison', 'The Tower of London', 'A workhouse', 'Debt.'],
      ['What 1843 report shocked Dickens?', 'A government report on child labour', 'A report on witchcraft', 'A census of London', 'A report on the Crimean War', 'Wrote quickly.'],
      ['What schools for poor children did Dickens visit?', 'Ragged schools', 'Grammar schools', 'Public schools', 'Sunday schools', 'Ignorance.']
    ],
    'Malthus and population': [
      ['What did Malthus argue?', 'Population growth would outstrip food supply', 'The poor should be given land', 'Christmas should be banned', 'Workhouses were cruel', '1798.'],
      ['Which Scrooge phrase echoes Malthus?', '“Decrease the surplus population”', '“Bah! Humbug!”', '“Are there no prisons?”', '“I wish to be left alone”', 'Thrown back.'],
      ['Who throws Scrooge’s phrase back at him?', 'The Ghost of Christmas Present', 'Jacob Marley’s ghost', 'His nephew Fred', 'The charity collector', 'About Tim.']
    ],
    'The Industrial Revolution': [
      ['What is laissez-faire capitalism?', 'Little government intervention in business', 'State ownership of factories', 'Strong unions setting wages', 'Free schools for all', 'Victorian.'],
      ['Where did children work in dangerous conditions?', 'Factories and mines', 'Offices and banks', 'Schools and churches', 'Farms only', 'Child labour.'],
      ['What filled London during the Industrial Revolution?', 'Fog and pollution', 'Forests and parks', 'Clean rivers', 'Empty streets', 'Setting.']
    ],
    'Novella structure': [
      ['What is a “stave”?', 'A verse of a song', 'A chapter of a play', 'A type of poem', 'A ghost’s visit', 'Carol.'],
      ['Which staves mirror each other?', '1 and 5', '2 and 4', '1 and 3', '3 and 5', 'Fred, collectors, Bob.'],
      ['Why was the short length useful?', 'Affordable and easy to read aloud', 'It saved printing ink', 'It fitted in a newspaper', 'Children wrote it', 'Audience.']
    ],
    'The narrator': [
      ['How does the narrator speak to the reader?', 'Directly, as if sitting beside them', 'Formally, through letters', 'Only through dialogue', 'In verse', 'Fireside tale.'],
      ['Why does the narrator use humour?', 'To make the message persuasive, not preachy', 'To make Scrooge seem kind', 'To confuse the reader', 'To shorten the story', 'Direct address.'],
      ['Does the narrator judge the characters?', 'Yes, he comments on them', 'No, he stays neutral', 'Only the ghosts', 'Only Tiny Tim', 'Moral voice.']
    ],
    'Symbolism and allegory': [
      ['What is an allegory?', 'A story with a moral meaning', 'A story set at Christmas', 'A ghost story', 'A true story', 'Scrooge = greedy rich.'],
      ['What does Marley’s chain symbolise?', 'The burden of a selfish life', 'Wealth and success', 'Prison and crime', 'Family ties', 'Forged in life.'],
      ['What do cold and fog symbolise?', 'Scrooge’s isolation', 'Christmas cheer', 'Victorian industry', 'The Cratchits’ poverty', 'Pathetic fallacy.']
    ],
    'Setting and pathetic fallacy': [
      ['Why does Scrooge like darkness?', 'It is cheap', 'It hides his face', 'It helps him sleep', 'It scares visitors', 'Miserly.'],
      ['What is the weather like in Stave 5?', 'Bright, clear and cold', 'Foggy and dark', 'Rainy and grey', 'Warm and humid', 'Transformation.'],
      ['What is pathetic fallacy?', 'Weather or setting reflecting mood', 'Exaggeration for effect', 'Comparison using “like”', 'Speaking directly to the reader', 'Fog.']
    ],
    'Dickens’s language': [
      ['Complete: “Hard and sharp as…”', 'flint', 'steel', 'ice', 'stone', 'Simile.'],
      ['What is the effect of the list “squeezing, wrenching, grasping”?', 'It emphasises Scrooge’s greed', 'It shows his kindness', 'It describes the weather', 'It shows Bob’s hard work', 'Verbs.'],
      ['How does Dickens show Scrooge’s excitement in Stave 5?', 'Exclamations and short sentences', 'Long, formal paragraphs', 'Rhyming couplets', 'Silence', 'Pace.']
    ],
    'Key quotations': [
      ['Why include Scrooge’s quotes from the start and the end?', 'To show his change', 'To fill space', 'They are shortest', 'Examiners require it', 'Transformation.'],
      ['Which quotes help social responsibility questions?', 'Ignorance and Want, Marley and the Cratchits', 'Fezziwig’s party and Belle’s family', 'The narrator’s jokes about Marley', 'Scrooge’s schooldays and Fan', 'Message.'],
      ['How many quotes should you aim to learn?', '15 to 20', '3 to 5', '40 to 50', 'Over 100', 'All staves.']
    ],
    'Extract to whole-text essays': [
      ['Are there SPaG marks on the Christmas Carol question?', 'No', 'Yes, 4 marks', 'Yes, 8 marks', 'Only for the extract', 'Accuracy still matters.'],
      ['How long should you spend?', 'About 45 to 50 minutes', 'About 20 minutes', 'About 90 minutes', 'About 10 minutes', 'Timing.'],
      ['What does AO3 reward here?', 'Victorian context linked to Dickens’s purpose', 'Accurate spelling, punctuation and grammar', 'A long list of memorised quotations', 'A clear summary of the plot', 'Purpose.']
    ]
  });
  Q('aic', {
    'Act 1': [
      ['What are the Birlings celebrating at the start?', 'Sheila’s engagement to Gerald Croft', 'Birling’s knighthood', 'Eric’s new job', 'Mrs Birling’s birthday', 'Spring 1912.'],
      ['How did Eva Smith die?', 'She drank disinfectant', 'She drowned in the river', 'She died in childbirth', 'She was hit by a tram', 'Infirmary.'],
      ['Why did Birling sack Eva in 1910?', 'She led a strike for higher wages', 'She stole from the works', 'She was late too often', 'She insulted Sheila', 'Labour costs.'],
      ['Why did Sheila have Eva dismissed from Milwards?', 'Out of jealousy', 'Eva stole a dress', 'Eva was rude to Gerald', 'Eva was ill', 'Abuse of power.'],
      ['Who reacts to the name Daisy Renton?', 'Gerald', 'Eric', 'Mr Birling', 'Edna', 'End of Act 1.']
    ],
    'Act 2': [
      ['What does Gerald admit in Act 2?', 'He kept Daisy Renton as his mistress', 'He got Eva pregnant', 'He stole money from Birling', 'He sacked Eva from Milwards', 'Then ended it.'],
      ['What does Sheila do with the ring?', 'Returns it to Gerald', 'Throws it away', 'Gives it to Eva', 'Keeps it', 'Respects honesty.'],
      ['Why did Mrs Birling refuse to help Eva?', 'Partly because Eva called herself “Mrs Birling”', 'Eva was not pregnant', 'The charity had run out of money', 'Eva had a criminal record', 'Prejudice.'],
      ['Whom does Mrs Birling say should be punished?', 'The father of the child', 'Eva herself', 'Gerald', 'The Inspector', 'Dramatic irony.'],
      ['How does Act 2 end?', 'Eric walks in', 'The phone rings', 'The Inspector leaves', 'Gerald returns', 'Cliffhanger.']
    ],
    'Act 3': [
      ['Where did Eric meet Eva?', 'In a bar', 'At Birling’s factory', 'At Milwards', 'At the charity', 'Palace bar.'],
      ['Where did Eric get money for Eva?', 'He stole it from his father’s office', 'He borrowed it from Gerald', 'He won it gambling', 'He saved his wages', 'She refused it.'],
      ['What does Mrs Birling learn in Act 3?', 'She turned away her own grandchild', 'Gerald is the father', 'Eva is still alive', 'The Inspector is Birling’s rival', 'Shock.'],
      ['What is the message of the Inspector’s final speech?', 'We are all responsible for one another', 'Each person should look after himself', 'The police will punish the guilty', 'Eva was to blame for her death', 'Warning.']
    ],
    'The ending': [
      ['What does Gerald discover about the Inspector?', 'There is no Inspector Goole on the force', 'He is Eva Smith’s father in disguise', 'He is a journalist writing a story', 'He is a rival of Birling’s from work', 'Hoax?'],
      ['What does a call to the infirmary reveal?', 'No recent suicide', 'Eva is alive', 'Two girls have died', 'The Inspector was a patient', 'Relief.'],
      ['How do Mr and Mrs Birling react?', 'They celebrate and mock the young', 'They feel deep guilt', 'They call the police', 'They leave the house', 'Unchanged.'],
      ['What happens in the final moments?', 'The phone rings: a girl has died and an inspector is coming', 'Eva Smith arrives at the door, alive and well', 'Gerald proposes to Sheila a second time', 'Birling hears that he will get his knighthood', 'Circular.']
    ],
    'Inspector Goole': [
      ['What impression do the stage directions give of the Inspector?', 'Weight, solidity and purpose', 'Nervousness and uncertainty', 'Charm and good humour', 'Age and frailty', 'Whatever his size.'],
      ['How does the Inspector control the questioning?', 'One person and one line of inquiry at a time', 'He questions everyone at once', 'He lets Birling lead', 'He reads from a report', 'Pace.'],
      ['What does his name suggest?', 'A “ghoul”, a ghostly figure', 'A Yorkshire town only', 'A police rank', 'A wealthy family', 'Supernatural.'],
      ['How does he treat Birling’s status?', 'He is unimpressed and cuts across him', 'He is respectful and polite', 'He is nervous and frightened', 'He asks Birling for favours', 'Moral power.']
    ],
    'Arthur Birling': [
      ['What does Birling hope to receive?', 'A knighthood', 'A seat in Parliament', 'A new factory', 'A peerage', 'Status.'],
      ['What was Birling’s former public role?', 'Lord Mayor', 'Chief Constable', 'Member of Parliament', 'Magistrate', 'Brumley.'],
      ['What does Birling care about most?', 'Scandal and reputation', 'Eva’s death', 'His workers’ welfare', 'Sheila’s happiness', 'Self-interest.'],
      ['How does Birling end the play?', 'Unchanged, laughing at the young', 'Guilty and ashamed', 'Arrested', 'Ruined', 'Older generation.']
    ],
    'Sybil Birling': [
      ['Which organisation does Mrs Birling chair?', 'The Brumley Women’s Charity Organisation', 'The Brumley Town Council', 'The Women’s Suffrage Society', 'The Milwards Board', 'Refused Eva.'],
      ['How is Mrs Birling socially above her husband?', 'She is from a higher class and corrects his manners', 'She owns the family business outright', 'She is a magistrate on the Brumley bench', 'She is the daughter of a famous knight', 'Class.'],
      ['How does Mrs Birling end the play?', 'Unrepentant', 'Distraught', 'Reconciled with Eric', 'Arrested', 'Refuses to change.']
    ],
    'Sheila Birling': [
      ['How does Sheila begin the play?', 'Excited and childish about her ring', 'Serious and political', 'Angry with her parents', 'Suspicious of Gerald', 'Changes.'],
      ['What does Sheila quickly understand?', 'The Inspector’s purpose', 'That Gerald is lying about money', 'That Eric stole money', 'That the Inspector is a fraud', 'Warns others.'],
      ['How does Sheila respond at the end?', 'She refuses to pretend nothing happened', 'She joins her parents in laughing', 'She forgives Gerald completely', 'She leaves home', 'Has learned.']
    ],
    'Eric Birling': [
      ['How does Eric appear in Act 1?', 'Awkward and already drinking heavily', 'Confident and charming', 'Quiet and sober', 'Angry and violent', 'Hint.'],
      ['Whom does Eric sympathise with in Act 1?', 'The striking workers', 'His father', 'Gerald', 'The Inspector', 'Younger generation.'],
      ['Whom does Eric blame angrily in Act 3?', 'His mother', 'Gerald', 'Sheila', 'Edna', 'Grandchild.'],
      ['What does Eric represent?', 'The younger generation’s capacity to learn', 'The cruelty of capitalism', 'The aristocracy', 'The police', 'Hope.']
    ],
    'Gerald Croft': [
      ['Who are Gerald’s parents?', 'Sir George and Lady Croft', 'Mr and Mrs Birling', 'Lord and Lady Brumley', 'Sir Arthur and Lady Croft', 'Above Birlings.'],
      ['How did Gerald first meet Daisy Renton?', 'He rescued her from harassment', 'She worked for his father', 'She was a maid at the Crofts', 'She sold him a dress', 'Palace bar.'],
      ['Which generation does Gerald side with at the end?', 'The older generation', 'The younger generation', 'Neither', 'The Inspector', 'Restores old order.']
    ],
    'Eva Smith (Daisy Renton)': [
      ['What does “Eva” suggest?', 'Eve: every woman', 'Evening', 'Evil', 'Evidence', 'Symbol.'],
      ['What does “Smith” suggest?', 'The commonest surname: anyone', 'A skilled worker', 'A family of blacksmiths', 'A criminal alias', 'Everyman.'],
      ['How does Eva show dignity?', 'She refuses stolen money', 'She takes Birling to court', 'She writes to the newspaper', 'She marries Gerald', 'Morality.'],
      ['Is Eva ever seen on stage?', 'No', 'Yes, in Act 1', 'Yes, at the end', 'Only as a ghost', 'Symbol.']
    ],
    'Edna': [
      ['What is Edna’s role?', 'The maid', 'Sheila’s friend', 'The cook’s daughter', 'Eva’s sister', 'Silent presence.'],
      ['What does Edna announce?', 'The Inspector’s arrival', 'Eva’s death', 'Gerald’s return', 'The phone call', 'Turning point.'],
      ['What does Edna remind the audience of?', 'The working class serving the rich', 'The power of the police', 'The suffragettes', 'The Titanic', 'Class.']
    ],
    'Social responsibility': [
      ['What does Birling believe about responsibility?', 'A man should look after himself and his family', 'We are all responsible for each other', 'The state should care for the poor', 'Charity solves poverty', 'Capitalism.'],
      ['Who contributes to Eva’s death?', 'Every member of the family', 'Only Birling', 'Only Eric', 'Only Gerald', 'Shared blame.'],
      ['What does the Inspector warn will happen if society doesn’t learn?', 'Terrible suffering will teach it', 'The police will arrest them', 'The Titanic will sink', 'Eva will return', 'World wars.']
    ],
    'Class': [
      ['What do the Birlings represent?', 'The capitalist upper-middle class', 'The aristocracy', 'The working class', 'The clergy', 'Eva = working class.'],
      ['Who look down on the Birlings?', 'Gerald’s parents', 'Edna', 'The Inspector', 'Eva', 'Class hierarchy.'],
      ['What does Priestley expose about class privilege?', 'It lets the rich exploit the poor without consequences', 'It protects the poor from harm and hardship', 'It is fair, natural and should be preserved', 'It disappeared completely after the 1912 strike', 'Purpose.']
    ],
    'Age and generations': [
      ['Who accepts responsibility?', 'Sheila and Eric', 'Mr and Mrs Birling', 'Gerald and Birling', 'Mrs Birling and Gerald', 'Young.'],
      ['Where does Priestley place his hope?', 'In young people', 'In the aristocracy', 'In businessmen', 'In the police', 'Post-war Britain.'],
      ['What does Sheila say about her parents’ attitude?', 'It frightens her', 'It inspires her', 'It amuses her', 'It is correct', 'Act 3.']
    ],
    'Gender': [
      ['How does Mr Birling see Sheila’s marriage?', 'As a business merger', 'As a love match', 'As a mistake', 'As a religious duty', 'Objectified.'],
      ['How does Sheila change?', 'From sheltered girl to independent woman', 'From rebel to obedient daughter', 'From kind to cruel', 'She does not change', 'Returns ring.'],
      ['Why is Eva especially vulnerable?', 'She is a working-class woman with no protection', 'She is very young and naïve', 'She is new to Brumley', 'She is often ill and weak', 'Gender and class.']
    ],
    'Guilt and blame': [
      ['How do Mr and Mrs Birling deal with blame?', 'They deflect it onto others', 'They accept it fully', 'They confess to the police', 'They punish themselves', 'Eva, father, Inspector.'],
      ['When does Gerald escape his guilt?', 'Once a hoax seems possible', 'After the Inspector leaves', 'Never', 'In Act 1', 'Relief.'],
      ['What does the final phone call suggest about guilt?', 'It cannot be escaped', 'It has been forgiven', 'It was imagined', 'It belongs to Eva', 'Circular.']
    ],
    'Power': [
      ['What power does Sheila use against Eva?', 'Her power as a customer', 'Her power as an employer', 'Her power through charity', 'Her power as a man', 'Milwards.'],
      ['What power does Mrs Birling use?', 'Social power through charity', 'Economic power as an employer', 'Physical power', 'Legal power', 'Refusal.'],
      ['What kind of power does the Inspector hold?', 'Moral power', 'Economic power', 'Political power', 'Social status', 'Takes control.']
    ],
    'The 1912 setting': [
      ['Could women vote in 1912?', 'No', 'Yes, all women', 'Only women over 30', 'Only wealthy women', 'Suffragettes.'],
      ['What did the poor rely on in 1912?', 'Charity', 'The welfare state', 'The NHS', 'Unemployment benefit', 'No safety net.'],
      ['When did the First World War begin?', '1914', '1912', '1918', '1939', 'After setting.']
    ],
    'The 1945 audience': [
      ['Which party won a landslide in 1945?', 'Labour', 'Conservative', 'Liberal', 'Common Wealth', 'Welfare state.'],
      ['What had the 1945 audience lived through?', 'Two world wars', 'The Titanic disaster only', 'The Victorian era', 'One short war', 'Cost of division.'],
      ['Why is Birling’s confidence ironic for the 1945 audience?', 'They knew his predictions were wrong', 'They agreed with him', 'They had never heard of the Titanic', 'They thought he was the hero', 'Dramatic irony.']
    ],
    'Priestley’s socialism': [
      ['What were Priestley’s wartime radio talks called?', 'Postscripts', 'Fireside Chats', 'Letters from Home', 'The Common Wealth', 'Dropped as too left-wing.'],
      ['Which party did Priestley help found in 1942?', 'The Common Wealth Party', 'The Labour Party', 'The Liberal Party', 'The Socialist Workers Party', 'Socialist.'],
      ['Which character voices Priestley’s views?', 'The Inspector', 'Mr Birling', 'Gerald', 'Edna', 'Mouthpiece.']
    ],
    'The Titanic and the World Wars': [
      ['What does Birling say about the Titanic?', 'It cannot sink', 'It will sink', 'It is too expensive', 'He will sail on it', 'Sank weeks later.'],
      ['What does the Inspector’s warning of suffering point to?', 'The two world wars', 'The Titanic', 'Eva’s death', 'Birling’s ruin', 'Fire, blood, anguish.'],
      ['What does Birling say about war?', 'There won’t be one', 'It is coming soon', 'It will be short', 'It will make him rich', 'Wrong.']
    ],
    'Women’s rights': [
      ['When did some women over 30 gain the vote?', '1918', '1912', '1928', '1945', 'Equal in 1928.'],
      ['When did women get equal voting rights with men?', '1928', '1918', '1912', '1945', 'Age 21.'],
      ['How would the 1945 audience view Eva’s treatment?', 'As unjust', 'As normal', 'As deserved', 'As exaggerated', 'Women had worked in wars.']
    ],
    'The well-made play': [
      ['What are the three unities?', 'Time, place and action', 'Plot, character and theme', 'Act, scene and line', 'Setting, mood and tone', 'One evening, one room.'],
      ['How do secrets come out?', 'Step by step, like a detective story', 'All at once in Act 1', 'Through letters', 'Through a narrator', 'Revelations.'],
      ['How does Priestley subvert the well-made play?', 'With a supernatural twist ending', 'By changing setting each act', 'By using a narrator', 'By using flashbacks', 'Breaks realism.']
    ],
    'Dramatic irony': [
      ['What dramatic irony surrounds Mrs Birling’s demand for punishment?', 'The father is her own son', 'She is the guilty one', 'Gerald is the father', 'The Inspector is the father', 'Eric.'],
      ['What does dramatic irony position the audience against?', 'Capitalism and Birling', 'The Inspector', 'Eva', 'Socialism', 'Purpose.'],
      ['Which of Birling’s hopes is dramatic irony?', 'His knighthood', 'Sheila’s wedding', 'Eric’s career', 'A new car', 'Scandal threatens it.']
    ],
    'Stage directions and lighting': [
      ['How does the lighting change when the Inspector arrives?', 'From soft and pink to brighter and harder', 'From bright and harsh to soft and dark', 'From warm red to cold blue and grey', 'It stays exactly the same throughout', 'Exposure.'],
      ['What does the heavily furnished dining room suggest?', 'Comfortable, solid wealth', 'Poverty', 'A police station', 'A hospital', 'Setting.'],
      ['Which sounds mark key turning points?', 'The doorbell and telephone', 'Church bells', 'A gunshot', 'A train whistle', 'Entrances.']
    ],
    'The Inspector as Priestley’s voice': [
      ['What does his final speech work almost like?', 'A sermon', 'A confession', 'A joke', 'A love letter', 'Message.'],
      ['Why does he leave the stage after his final speech?', 'To let the message sink in', 'He is arrested', 'He is called away', 'He is chasing Eric', 'Impact.'],
      ['What does he challenge?', 'Every character’s excuses', 'Only Eric’s story', 'The police force', 'Eva’s honesty', 'Moral judge.']
    ],
    'Structure and cliffhangers': [
      ['How does each act end?', 'On a cliffhanger', 'With a song', 'With a soliloquy', 'With the Inspector leaving', 'Tension.'],
      ['Why is the ending circular?', 'It returns to the start of an investigation', 'It ends with another engagement', 'It ends where Act 1 began, at dinner', 'Eva returns', 'Lesson repeats.'],
      ['How are entrances and exits timed?', 'For maximum tension', 'At random', 'At the start of each act only', 'To give the actors rest', 'E.g. Eric.']
    ],
    'Key quotations': [
      ['Why does the Key quotations tab describe moments rather than quote them?', 'The play is still in copyright', 'The play has no quotations', 'Examiners ban quotations', 'Priestley asked for it', 'Add your own.'],
      ['Which speeches should you focus on?', 'Birling’s and the Inspector’s final one', 'Edna’s few lines as the maid', 'Gerald’s toast to Sheila at dinner', 'Eric’s jokes in the opening scene', 'Core.'],
      ['Which stage directions are worth learning?', 'Those about lighting and the Inspector', 'Those about the furniture only', 'Those about costumes', 'Those about the weather', 'Methods.']
    ],
    'Essay technique': [
      ['How long should you spend on the essay?', 'About 45 minutes', 'About 20 minutes', 'About 90 minutes', 'About 10 minutes', 'Timing.'],
      ['Which contexts should you link to?', 'Both 1912 and 1945', '1912 only', '1945 only', 'Victorian England', 'Two contexts.'],
      ['How many questions do you choose from?', 'Two', 'One', 'Three', 'Four', 'Pick the best.'],
      ['How should you frame analysis?', '“Priestley uses… to show the audience…”', '“In my opinion…”', '“The story is about…”', '“Eva says…”', 'Purpose.']
    ]
  });
  Q('pc', {
    'Ozymandias': [
      ['Who wrote Ozymandias?', 'Percy Bysshe Shelley', 'William Blake', 'William Wordsworth', 'Alfred Tennyson', 'Romantic poet.'],
      ['What form is Ozymandias?', 'A sonnet mixing Petrarchan and Shakespearean patterns', 'A dramatic monologue in couplets', 'A ballad with a refrain', 'Free verse in three stanzas', 'Crumbling form.'],
      ['Why are there layered narrators?', 'They distance us from the king', 'To show the king speaking', 'To give a happy ending', 'To create rhyme', 'Speaker, traveller, inscription.'],
      ['What does the empty desert show at the end?', 'Time and nature outlast human power', 'The king’s empire is still strong', 'The sculptor was skilled', 'The traveller is lost', 'Irony.'],
      ['Which poem pairs well with Ozymandias for arrogant rulers?', 'My Last Duchess', 'Poppies', 'Exposure', 'Kamikaze', 'Pride.']
    ],
    'London': [
      ['Who wrote London?', 'William Blake', 'Percy Shelley', 'Robert Browning', 'Wilfred Owen', 'Romantic.'],
      ['What form is London?', 'Four regular ABAB quatrains', 'A Petrarchan sonnet', 'Free verse in three stanzas', 'Blank verse with no rhyme', 'Controlled city.'],
      ['What does “chartered” suggest?', 'Commercial control, even of the Thames', 'Freedom to wander anywhere in the city', 'A map drawn by the city’s planners', 'A royal celebration on the Thames', 'Ownership.'],
      ['What are “mind-forg’d manacles”?', 'Mental chains people accept', 'Real prison chains', 'Chains made by blacksmiths', 'A soldier’s armour', 'Oppression.'],
      ['Which institutions does London blame?', 'The Church, the monarchy and marriage', 'The army, the navy and schools', 'Factories, banks and shops', 'Parliament and the courts', 'Palace.']
    ],
    'Extract from The Prelude': [
      ['Who wrote The Prelude?', 'William Wordsworth', 'Seamus Heaney', 'Ted Hughes', 'Percy Shelley', 'Autobiographical.'],
      ['What form is The Prelude extract?', 'Blank verse', 'Rhyming couplets', 'A sonnet', 'Free verse in Caribbean dialect', 'Flowing narrative.'],
      ['When is the volta in The Prelude?', 'When the mountain peak appears', 'When the boy finds the boat', 'When he returns home', 'In the final line', 'Mood shifts.'],
      ['What does “troubled pleasure” reveal?', 'Guilt at taking the boat', 'Fear of drowning', 'Joy at the stars', 'Pride in rowing', 'Stolen boat.'],
      ['How is the mountain presented?', 'Personified as a living giant', 'As a peaceful friend', 'As a ruin', 'As a gift from God', 'Humbles him.']
    ],
    'My Last Duchess': [
      ['Who wrote My Last Duchess?', 'Robert Browning', 'Alfred Tennyson', 'William Blake', 'Wilfred Owen', 'Victorian.'],
      ['What form is My Last Duchess?', 'A dramatic monologue in rhyming couplets', 'A sonnet with a volta at line nine', 'Free verse in short, unrhymed stanzas', 'A ballad with a galloping refrain', 'Iambic pentameter.'],
      ['Why does the enjambment hide the rhyme?', 'It mirrors the Duke’s polished control', 'Browning forgot the rhyme', 'To show the Duchess speaking', 'To create a ballad rhythm', 'Hidden menace.'],
      ['What does the Duke resent about the Duchess?', 'She smiled at everyone, not just him', 'She was unfaithful', 'She spent his money', 'She refused to marry him', 'Jealousy.'],
      ['What does the statue of Neptune taming a sea-horse suggest?', 'The Duke’s desire to control', 'The Duke’s love of the sea', 'The Duchess’s freedom', 'The painter’s skill', 'Ending.']
    ],
    'The Charge of the Light Brigade': [
      ['Who wrote The Charge of the Light Brigade?', 'Alfred, Lord Tennyson', 'Wilfred Owen', 'Robert Browning', 'Ted Hughes', 'Poet Laureate.'],
      ['What rhythm does the poem use?', 'A galloping dactylic rhythm', 'Iambic pentameter', 'Free verse', 'Trochaic tetrameter', 'Horses.'],
      ['What does “Someone had blunder’d” admit?', 'A mistake was made in the orders', 'The soldiers were cowards', 'The enemy cheated', 'The horses were lame', 'Crimean War.'],
      ['How many soldiers does the refrain name?', 'Six hundred', 'Three hundred', 'One thousand', 'Five hundred', '“The six hundred”.'],
      ['What attitude to war does the poem show?', 'It glorifies obedience and sacrifice', 'It condemns all war', 'It mocks the soldiers', 'It ignores the soldiers', 'Honour them.']
    ],
    'Exposure': [
      ['Who wrote Exposure?', 'Wilfred Owen', 'Simon Armitage', 'Ted Hughes', 'Alfred Tennyson', 'WW1.'],
      ['What does the repeated line “But nothing happens” create?', 'A sense of futility', 'Excitement', 'Hope', 'Humour', 'Stanza endings.'],
      ['What is the real enemy in Exposure?', 'The weather', 'German soldiers', 'Their officers', 'Disease', 'Personified wind.'],
      ['Which sound techniques create unease?', 'Sibilance and half-rhyme', 'Onomatopoeia and full rhyme', 'Assonance and couplets', 'Alliteration and a refrain', 'Discomfort.'],
      ['Whose voice speaks in Exposure?', 'The collective “we”', 'A single officer', 'A mother at home', 'A narrator in third person', 'All soldiers.']
    ],
    'Storm on the Island': [
      ['Who wrote Storm on the Island?', 'Seamus Heaney', 'Ted Hughes', 'William Wordsworth', 'Simon Armitage', 'Irish.'],
      ['Why is it one solid block of blank verse?', 'It looks like a fortified house', 'Heaney forgot stanza breaks', 'It shows chaos', 'It is a song', 'Form.'],
      ['How is the storm presented?', 'As an attacking army', 'As a gentle friend', 'As a god to worship', 'As a beautiful sight', 'Military imagery.'],
      ['What does the final line reveal they fear?', 'Empty air', 'The sea', 'The army', 'God', 'Invisible.'],
      ['How does the voice change?', 'From confident to fearful', 'From fearful to confident', 'From angry to calm', 'It stays calm', 'Volta.']
    ],
    'Bayonet Charge': [
      ['Who wrote Bayonet Charge?', 'Ted Hughes', 'Wilfred Owen', 'Simon Armitage', 'Seamus Heaney', 'WW1 soldier.'],
      ['How does the poem open?', 'In the middle of the action', 'With the soldier at home', 'After the battle', 'With a prayer', 'In medias res.'],
      ['What does the middle stanza do?', 'Freezes time as he questions why he is there', 'Describes his family waiting at home', 'Celebrates a victory over the enemy', 'Lists the names of the soldiers killed', 'Structure.'],
      ['What animal mirrors the soldier’s pain?', 'A yellow hare', 'A horse', 'A dog', 'A bird', 'Thrashing.'],
      ['What happens to ideals like king and honour?', 'They are thrown away as useless', 'They inspire him to fight', 'They save his life', 'They are rewarded', 'Reality.']
    ],
    'Remains': [
      ['Who wrote Remains?', 'Simon Armitage', 'Jane Weir', 'Carol Ann Duffy', 'Beatrice Garland', 'Real soldier’s account.'],
      ['What voice is Remains written in?', 'The colloquial voice of a soldier', 'A formal officer', 'A grieving mother', 'A war photographer', 'Slang.'],
      ['What theme is central to Remains?', 'PTSD and guilt', 'Glory and honour', 'Love of country', 'Nature’s power', 'Memory.'],
      ['What does enjambment between stanzas show?', 'Memories spilling over', 'Calm control', 'A happy ending', 'A change of speaker', 'Can’t contain them.']
    ],
    'Poppies': [
      ['Who wrote Poppies?', 'Jane Weir', 'Carol Ann Duffy', 'Imtiaz Dharker', 'Carol Rumens', 'Mother’s view.'],
      ['What kind of imagery does Poppies mix with military images?', 'Domestic, tactile images of fabric', 'Images of storms and the sea', 'Images of kings and statues', 'Images of mountains', 'Textiles.'],
      ['Where does Poppies end?', 'At a war memorial', 'On a battlefield', 'In a hospital', 'At the son’s wedding', 'Structure.'],
      ['Is it made clear the son has died?', 'No', 'Yes, in the first line', 'Yes, at the end', 'He returns home', 'Ambiguity.'],
      ['What do long sentences and caesuras suggest?', 'Controlled grief', 'Excitement', 'Anger', 'Boredom', 'Holding back.']
    ],
    'War Photographer': [
      ['Who wrote War Photographer?', 'Carol Ann Duffy', 'Jane Weir', 'Simon Armitage', 'Imtiaz Dharker', 'Poet Laureate.'],
      ['How is the darkroom presented?', 'Like a church', 'Like a prison', 'Like a battlefield', 'Like a home', 'Religious imagery.'],
      ['What do the regular six-line stanzas reflect?', 'The order he imposes on chaos', 'The chaos of war', 'A song structure', 'Childhood memory', 'Form.'],
      ['What does the poem criticise?', 'Public indifference to suffering', 'The photographer’s cruelty', 'Soldiers’ cowardice', 'Rural England', 'Readers.']
    ],
    'Tissue': [
      ['Who wrote Tissue?', 'Imtiaz Dharker', 'Carol Rumens', 'John Agard', 'Beatrice Garland', 'Extended metaphor.'],
      ['What is the extended metaphor in Tissue?', 'Paper', 'Stone', 'Water', 'Fire', 'Maps, receipts, a Koran.'],
      ['What does Tissue suggest about human control?', 'It is temporary and flimsy', 'It is permanent', 'It is good', 'It is divine', 'Borders, money.'],
      ['What does paper become at the end?', 'Human skin', 'A map', 'A kite', 'A building', 'Fragility of life.']
    ],
    'The Émigrée': [
      ['Who wrote The Émigrée?', 'Carol Rumens', 'Imtiaz Dharker', 'Jane Weir', 'Beatrice Garland', 'Exile.'],
      ['What image ends each stanza?', 'Sunlight', 'Rain', 'Darkness', 'A flag', 'Memory.'],
      ['What is personified in The Émigrée?', 'The city', 'The sea', 'The wind', 'A mountain', 'Lost homeland.'],
      ['What themes does The Émigrée explore?', 'Memory, identity and belonging', 'Glory and honour in war', 'Nature’s power', 'Pride and arrogance', 'Exile.']
    ],
    'Checking Out Me History': [
      ['Who wrote Checking Out Me History?', 'John Agard', 'Imtiaz Dharker', 'Simon Armitage', 'Seamus Heaney', 'Guyanese.'],
      ['How is the poem written?', 'In Caribbean dialect with phonetic spelling', 'In formal standard English', 'In blank verse', 'In Shakespearean sonnets', 'Identity.'],
      ['Which hero is celebrated in the poem?', 'Mary Seacole', 'Florence Nightingale', 'Lord Nelson', 'King Arthur', 'Also Toussaint L’Ouverture.'],
      ['What imagery describes the hidden heroes?', 'Light and fire', 'Ice and darkness', 'Stone and dust', 'Rain and fog', 'Hope.'],
      ['What question does the poem raise?', 'Who controls what history is taught', 'Who won the war', 'Who wrote the Bible', 'Who built London', 'Power.']
    ],
    'Kamikaze': [
      ['Who wrote Kamikaze?', 'Beatrice Garland', 'Carol Rumens', 'Jane Weir', 'Carol Ann Duffy', 'Japanese pilot.'],
      ['What draws the pilot back towards life?', 'Natural imagery of the sea and fish', 'The sound of guns', 'His officer’s orders', 'A letter from home', 'Childhood.'],
      ['How does the family treat him on return?', 'They shun him in silence', 'They celebrate him', 'They hand him to the army', 'They move away', 'Shame.'],
      ['How does the narrative voice change?', 'From third person to the daughter’s voice', 'From first to second person', 'From the pilot to his mother', 'It does not change', 'Italics.']
    ],
    'Power of humans': [
      ['Which poem shows a tyrant’s power crumbling?', 'Ozymandias', 'Poppies', 'The Émigrée', 'Exposure', 'Statue.'],
      ['Which poem shows power over what history is taught?', 'Checking Out Me History', 'London by Blake', 'Tissue by Dharker', 'Remains by Armitage', 'Agard.'],
      ['Which poem shows institutions oppressing ordinary people?', 'London', 'Kamikaze', 'Bayonet Charge', 'Storm on the Island', 'Blake.']
    ],
    'Power of nature': [
      ['In which poem does a mountain humble a boy?', 'Extract from The Prelude', 'Storm on the Island', 'Ozymandias', 'Exposure', 'Wordsworth.'],
      ['In which poem does the weather kill soldiers?', 'Exposure', 'Bayonet Charge', 'Remains', 'The Charge of the Light Brigade', 'Owen.'],
      ['In which poem does nature call a pilot home?', 'Kamikaze', 'Tissue', 'The Émigrée', 'Poppies', 'Sea and fish.']
    ],
    'Effects of conflict': [
      ['Which poem shows a mother’s grief?', 'Poppies', 'Remains', 'Kamikaze', 'Tissue', 'Home front.'],
      ['Which poem shows trauma and public indifference?', 'War Photographer', 'Exposure', 'Storm on the Island', 'London', 'Duffy.'],
      ['Which poem shows exile?', 'The Émigrée', 'Ozymandias', 'Bayonet Charge', 'My Last Duchess', 'Rumens.']
    ],
    'Reality of war': [
      ['Which poem shows boredom, cold and futility?', 'Exposure', 'The Charge of the Light Brigade', 'Bayonet Charge', 'Poppies', 'Waiting.'],
      ['Which poem shows terror and dehumanisation in battle?', 'Bayonet Charge', 'Poppies', 'War Photographer', 'Kamikaze', 'Hughes.'],
      ['Which poem shows glory but also a blunder?', 'The Charge of the Light Brigade', 'Exposure', 'Remains', 'Storm on the Island', 'Tennyson.']
    ],
    'Memory': [
      ['Which poems show traumatic memories?', 'Remains and War Photographer', 'The Émigrée and Tissue', 'London and Ozymandias', 'Kamikaze and Poppies', 'Trauma.'],
      ['Which poem shows a cherished childhood memory of a city?', 'The Émigrée', 'London', 'Remains', 'Exposure', 'Sunlight.'],
      ['Which poem shows a daughter’s memory of her father?', 'Kamikaze', 'Poppies', 'My Last Duchess', 'Tissue', 'Garland.']
    ],
    'Identity': [
      ['Which poem explores cultural identity?', 'Checking Out Me History', 'Exposure', 'Ozymandias', 'Storm on the Island', 'Agard.'],
      ['Which poem shows identity lost through shame?', 'Kamikaze', 'The Émigrée', 'London', 'Poppies', 'Shunned.'],
      ['Which poem shows an identity built on status?', 'My Last Duchess', 'Tissue', 'Remains', 'The Prelude', 'Duke.']
    ],
    'Loss and absence': [
      ['What is lost in Poppies?', 'A son', 'A homeland', 'Peace of mind', 'A civilisation', 'Mother.'],
      ['What is lost in The Émigrée?', 'A homeland', 'A son', 'A father', 'A king', 'Exile.'],
      ['What is lost in Remains?', 'Peace of mind', 'A homeland', 'A son', 'A civilisation', 'PTSD.']
    ],
    'Choosing a poem to compare': [
      ['What makes a good poem to compare?', 'A clear link and an interesting difference', 'The shortest poem in the anthology', 'A poem by the same poet as the first', 'The oldest poem you can remember', 'Contrast.'],
      ['Which is a strong pair?', 'Remains and Poppies', 'London and Poppies', 'Tissue and Exposure', 'Kamikaze and London', 'Aftermath.'],
      ['How many go-to poems should you know really well?', 'Three or four', 'One', 'All fifteen equally', 'Ten', 'Preparation.']
    ],
    'Comparing language': [
      ['Which is a comparative connective?', 'Whereas', 'Therefore', 'Firstly', 'Finally', 'Also similarly.'],
      ['What should you compare, not just name?', 'The effect of techniques', 'The poets’ birthdays', 'The number of lines', 'The titles', 'Meaning.'],
      ['What should language analysis link back to?', 'Each poet’s message', 'The rhyme scheme', 'The exam board', 'The date', 'Purpose.']
    ],
    'Comparing structure and form': [
      ['Which poems are dramatic monologues?', 'My Last Duchess and Remains', 'London and Ozymandias', 'Exposure and Tissue', 'The Prelude and Kamikaze', 'Reveal character.'],
      ['What is a volta?', 'A turning point in a poem', 'A type of rhyme', 'A stanza of four lines', 'A repeated line', 'Shift.'],
      ['What should structure always link to?', 'Meaning, such as control or chaos', 'The poet’s life and background', 'The rhyme scheme alone', 'The title of the poem', 'Purpose.']
    ],
    'Essay technique': [
      ['How should a comparison essay open?', 'With a comparative thesis', 'With the poets’ biographies', 'With a quotation', 'With a summary of one poem', 'Answer the question.'],
      ['How should paragraphs be organised?', 'Discuss both poems in each', 'One poem per half', 'One poem only', 'Context first, then poems', 'Integrated.'],
      ['How should you quote from your chosen poem?', 'From memory', 'You don’t need to', 'Copy from the anthology', 'Paraphrase only', 'Short phrases.']
    ]
  });
  Q('unseen', {
    'Reading an unseen poem': [
      ['What should you read first?', 'The question', 'The last line', 'The title only', 'The poet’s name', 'Then the poem twice.'],
      ['How many times should you read the poem?', 'Twice', 'Once', 'Five times', 'Not at all before writing', 'Literal then deeper.'],
      ['What should you look for after the literal meaning?', 'A shift or turning point', 'Spelling mistakes', 'The number of syllables', 'The date written', 'Volta.']
    ],
    'Language': [
      ['What is sibilance?', 'Repeated “s” sounds', 'Repeated vowel sounds', 'Words that sound like their meaning', 'A comparison using “like”', 'Sound.'],
      ['What is onomatopoeia?', 'Words that sound like what they describe', 'Repeated consonants', 'Giving objects human traits', 'Exaggeration', 'Sound.'],
      ['What is personification?', 'Giving human qualities to non-human things', 'A comparison using “as”', 'Repeated sounds', 'A turning point', 'Imagery.'],
      ['What should you explore in a key word?', 'Its connotations and effect', 'Its number of letters', 'Its dictionary page', 'Its spelling', 'Zoom in.']
    ],
    'Structure and form': [
      ['What is enjambment?', 'A sentence running over a line break', 'A pause in the middle of a line', 'A line that is repeated as a refrain', 'A pair of rhyming lines together', 'Flow.'],
      ['What is a caesura?', 'A pause in the middle of a line', 'A line running on', 'A stanza break', 'A rhyme', 'Punctuation.'],
      ['How should you begin a structure point?', '“The enjambment mirrors…”', '“There is enjambment.”', '“The poem has lines.”', '“I like the structure.”', 'Link to meaning.']
    ],
    'Tone and voice': [
      ['Which is a tone you might identify?', 'Nostalgic', 'Iambic', 'Enjambed', 'Quatrain', 'Attitude.'],
      ['What questions help identify voice?', 'Who is speaking, to whom, and how?', 'How long is the poem?', 'When was it published?', 'What is the rhyme scheme?', 'Voice.'],
      ['What should you note if the tone changes?', 'Where and why it changes', 'Nothing', 'The page number', 'The poet’s age', 'Shift.']
    ],
    'The 24-mark question': [
      ['Which AOs does the 24-mark question assess?', 'AO1 and AO2', 'AO2 only', 'AO1, AO2 and AO3', 'AO3 and AO4', 'No context.'],
      ['Are there context marks on the unseen 24-marker?', 'No', 'Yes, 6 marks', 'Yes, 8 marks', 'Only for older poems', 'Methods.'],
      ['How should you open?', 'With an overview of the poem’s message', 'With the poet’s biography', 'With a definition', 'With the rhyme scheme', 'Big picture.']
    ],
    'The 8-mark comparison': [
      ['What does the 8-mark comparison reward?', 'Comparing methods (AO2) only', 'Context only', 'Personal response only', 'SPaG', 'Methods.'],
      ['How long should you spend on it?', 'About 15 minutes', 'About 30 minutes', 'About 5 minutes', 'About 45 minutes', 'Including reading.'],
      ['What should you avoid?', 'Repeating your 24-mark analysis', 'Using connectives', 'Comparing methods', 'Quoting', 'Fresh points.']
    ],
    'Timing and planning': [
      ['How many marks is Section C?', '32', '24', '40', '30', '24 + 8.'],
      ['How long is Section C?', 'About 45 minutes', 'About 30 minutes', 'About 60 minutes', 'About 20 minutes', 'Split 30/15.'],
      ['How long on the 24-mark question?', 'About 30 minutes', 'About 15 minutes', 'About 45 minutes', 'About 10 minutes', 'Then 15 for 8-mark.']
    ]
  });
  Q('macbeth', {
    'Duncan': [
      ['How does Duncan reward Macbeth after the battle?', 'Makes him Thane of Cawdor', 'Names him heir to the throne', 'Gives him Banquo’s lands', 'Marries him to his daughter', 'Generous.']
    ],
    'Malcolm': [
      ['Why does Malcolm test Macduff?', 'To check he is not Macbeth’s spy', 'To make him king instead', 'To punish him for fleeing', 'To find out about the Witches', 'Caution.']
    ],
    'Ambition': [
      ['How is Lady Macbeth’s ambition different from Macbeth’s?', 'It is for him, until it consumes her', 'It is for her own crown', 'It never existed', 'It is for Banquo', 'Destroys her.']
    ],
    'Power and kingship': [
      ['Which qualities does Malcolm list as “king-becoming graces”?', 'Justice, mercy and patience', 'Strength, wealth and cunning', 'Ambition, courage and pride', 'Beauty, youth and wit', '4.3.']
    ],
    'Guilt': [
      ['Who says “Out, damned spot”?', 'Lady Macbeth', 'Macbeth', 'The Doctor', 'The Gentlewoman', 'Sleepwalking.']
    ],
    'The supernatural': [
      ['Who sees Banquo’s ghost?', 'Only Macbeth', 'All the guests', 'Lady Macbeth', 'Ross and Lennox', 'Hallucination?']
    ],
    'Appearance and reality': [
      ['What does Lady Macbeth tell Macbeth to look like?', 'The innocent flower', 'A loyal soldier', 'A grieving friend', 'A humble servant', '1.5.']
    ],
    'Gender and masculinity': [
      ['How do the Witches blur gender?', 'They are women with beards', 'They dress as soldiers', 'They speak in deep voices', 'They are played by children', 'Unnatural.']
    ],
    'Order and chaos': [
      ['How does Macbeth’s mind mirror Scotland?', 'Both fall into chaos and lose sleep', 'Both grow calm and ordered', 'Both welcome Malcolm', 'Both are ruled by Banquo', 'Microcosm.']
    ],
    'Jacobean England': [
      ['What did most Jacobeans believe about sin?', 'It led to damnation in hell', 'It had no consequences', 'It was only a crime', 'It could be paid off with money', 'Religious.']
    ],
    'The Divine Right of Kings': [
      ['Why would James I approve of the play’s message?', 'It shows the terrible cost of killing a king', 'It shows a Scottish rebel winning', 'It praises the Witches', 'It mocks the monarchy', 'Divine right.']
    ],
    'The Gunpowder Plot': [
      ['What happened to the Gunpowder plotters?', 'They were executed for treason', 'They were pardoned', 'They escaped to France', 'They became thanes', '1606.']
    ],
    'Witchcraft': [
      ['Why would the Witches have frightened James I?', 'He believed witches had tried to kill him', 'He was a witch himself', 'He had never heard of witches', 'He thought witches were a joke', 'Storms.']
    ],
    'Women in society': [
      ['How does Lady Macbeth invert the ideal woman?', 'She plans, commands and rejects motherhood', 'She stays quiet and obedient', 'She looks after the children', 'She prays constantly', 'Subversion.']
    ],
    'Dramatic irony': [
      ['Why is Duncan’s praise of the castle ironic?', 'He will be murdered there', 'It is falling down', 'It belongs to Banquo', 'It is in England', '1.6.']
    ],
    'Key quotations': [
      ['Which quote shows Macbeth’s guilt straight after the murder?', '“Macbeth does murder sleep”', '“Fair is foul, and foul is fair”', '“Look like th’ innocent flower”', '“Stars, hide your fires”', 'Act 2.']
    ]
  });
  Q('acc', {
    'Bob Cratchit': [
      ['How does Bob treat his family?', 'As a devoted, loving father', 'Coldly, like Scrooge', 'He is rarely at home', 'Strictly and harshly', 'Warmth.']
    ],
    'Jacob Marley': [
      ['Who was the only mourner at Marley’s funeral?', 'Scrooge', 'Fred', 'Bob Cratchit', 'Belle', 'Isolation.']
    ],
    'Ghost of Christmas Past': [
      ['Which scenes does the Ghost of Christmas Past show?', 'School, Fan, Fezziwig and Belle', 'The Cratchits’ dinner and Fred’s party', 'Scrooge’s grave and Old Joe’s shop', 'Miners, sailors and lighthouse keepers', 'Memory.']
    ],
    'Ghost of Christmas Present': [
      ['Why does the ghost age through the night?', 'To show time is short', 'Because Scrooge angers it', 'Because it is ill', 'To scare Tiny Tim', 'Urgency.']
    ],
    'Ghost of Christmas Yet to Come': [
      ['Which figure does the ghost resemble?', 'The Grim Reaper', 'Father Christmas', 'An angel', 'A child', 'Death.']
    ],
    'Fezziwig': [
      ['What was Fezziwig to Scrooge?', 'His old employer', 'His father', 'His business partner', 'His schoolteacher', 'Apprentice.']
    ],
    'Belle': [
      ['What is Belle’s life like later?', 'Happy, with a loving husband and children', 'Lonely, poor and unmarried', 'Married to Scrooge’s nephew', 'Working for Scrooge’s firm', 'What he lost.']
    ],
    'Ignorance and Want': [
      ['Whose words are thrown back at Scrooge when he asks about them?', 'His own, about prisons and workhouses', 'Marley’s, about chains', 'Fred’s, about Christmas', 'Bob’s, about the feast', 'Irony.']
    ],
    'Social responsibility': [
      ['How does Scrooge show social responsibility in Stave 5?', 'He gives generously to the charity collector', 'He opens a new workhouse for the poor', 'He leaves his whole business to Bob', 'He becomes a priest at the local church', 'Change.']
    ],
    'Poverty and greed': [
      ['What did Dickens show of Victorian London?', 'Slums and workhouses', 'Only wealthy houses', 'Country estates', 'Factories abroad', 'Reality.']
    ],
    'Family': [
      ['How does Scrooge’s sister Fan link to the present?', 'She is Fred’s mother', 'She is Bob’s wife', 'She is Belle’s sister', 'She runs a workhouse', 'Family ties.']
    ],
    'The Christmas spirit': [
      ['What does Scrooge promise to keep all year?', 'Christmas', 'His money', 'His office', 'His diary', 'Generosity.']
    ],
    'Time': [
      ['Which spirit ages in a single night?', 'The Ghost of Christmas Present', 'The Ghost of Christmas Past', 'Marley', 'The Ghost of Christmas Yet to Come', 'Urgency.']
    ],
    'Victorian England': [
      ['What problems did overcrowded cities bring?', 'Disease and child labour', 'Clean air and space', 'Low rents and big houses', 'Too many schools', 'Poverty.']
    ],
    'The Poor Law and workhouses': [
      ['When was the Poor Law Amendment Act?', '1834', '1843', '1798', '1901', 'Workhouses.']
    ],
    'Malthus and population': [
      ['How did some use Malthus’s ideas?', 'To argue against helping the poor', 'To build more workhouses for the rich', 'To support free schooling', 'To celebrate Christmas', 'Harsh.']
    ],
    'The Industrial Revolution': [
      ['Who gathered most new wealth?', 'Businessmen like Scrooge', 'Factory workers', 'Farm labourers', 'Children', 'Inequality.']
    ],
    'Novella structure': [
      ['What is the purpose of Stave 3?', 'Empathy for the poor', 'Warning of chains', 'Painful memory', 'Fear of death', 'Cratchits.']
    ],
    'The narrator': [
      ['How does the narrator make the story feel?', 'Like a tale told aloud by the fire', 'Like a newspaper report', 'Like a legal document', 'Like a diary', 'Intimate.']
    ],
    'Symbolism and allegory': [
      ['What does Tiny Tim symbolise?', 'Innocent victims of poverty', 'Greedy businessmen', 'The Church', 'Victorian schools', 'Pathos.']
    ],
    'Setting and pathetic fallacy': [
      ['What does the warm, lively Cratchit home contrast with?', 'Scrooge’s cold, dark rooms', 'Fezziwig’s warehouse', 'Fred’s grand house', 'Belle’s family home', 'Contrast.']
    ],
    'Dickens’s language': [
      ['What does rich sensory description of food create?', 'A sense of warmth and plenty', 'A sense of fear', 'A sense of poverty', 'A sense of boredom', 'Stave 3.']
    ],
    'Key quotations': [
      ['How long are the easiest quotes to embed?', 'A few words', 'A full paragraph', 'A whole page', 'A full stave', 'Short.']
    ],
    'Extract to whole-text essays': [
      ['What must you cover besides the extract?', 'The rest of the novella', 'Another novel by Dickens', 'A poem', 'Nothing else', 'Whole text.']
    ]
  });
  Q('aic', {
    'Sybil Birling': [
      ['Whom does Mrs Birling blame for Eva’s death?', 'The father of the child', 'Herself', 'Mr Birling', 'The Inspector', 'Irony.']
    ],
    'Sheila Birling': [
      ['How does Sheila feel about getting Eva sacked?', 'Deep guilt', 'Proud', 'Indifferent', 'Amused', 'Remorse.']
    ],
    'Gerald Croft': [
      ['What does Gerald try to do after the Inspector leaves?', 'Prove he was a hoax', 'Confess to the police', 'Marry Sheila at once', 'Find Eva’s family', 'Old order.']
    ],
    'Edna': [
      ['Which character shares Eva’s background?', 'Edna', 'Sheila', 'Mrs Birling', 'Gerald', 'Working class.']
    ],
    'Social responsibility': [
      ['Who accepts the Inspector’s message?', 'Sheila and Eric', 'Mr and Mrs Birling', 'Gerald and Birling', 'Mrs Birling and Gerald', 'Young.']
    ],
    'Class': [
      ['How is Eva treated by the upper classes?', 'Exploited at every stage', 'Helped generously', 'Treated as an equal', 'Ignored completely', 'Power.']
    ],
    'Age and generations': [
      ['Which side does Gerald take?', 'The older generation', 'The younger generation', 'The Inspector’s', 'Eva’s', 'Between.']
    ],
    'Gender': [
      ['How does Gerald treat Eva?', 'As something to use', 'As an equal partner', 'As his future wife', 'As a servant to sack', 'Mistress.']
    ],
    'Guilt and blame': [
      ['Who feel genuine remorse?', 'Sheila and Eric', 'Mr and Mrs Birling', 'Gerald and Edna', 'Birling and Gerald', 'Change.']
    ],
    'Power': [
      ['What power does Birling use against Eva?', 'Economic power as her employer', 'Social power through charity', 'Power as a customer', 'Moral power', 'Sacking.']
    ],
    'The 1912 setting': [
      ['What were working conditions like in 1912?', 'Few rights for workers', 'Strong unions and high pay', 'A welfare state', 'Equal pay for women', 'Strike.']
    ],
    'The 1945 audience': [
      ['What was being planned in 1945?', 'The welfare state and the NHS', 'The Titanic', 'Votes for women', 'The First World War', 'Labour.']
    ],
    'Priestley’s socialism': [
      ['In which war did Priestley serve?', 'The First World War', 'The Boer War', 'The Crimean War', 'The Falklands War', 'Saw class divisions.']
    ],
    'The Titanic and the World Wars': [
      ['When did the Titanic sink?', 'April 1912', 'April 1914', 'May 1918', 'March 1945', 'Weeks after the play is set.']
    ],
    'Women’s rights': [
      ['Who campaigned for women’s votes in 1912?', 'The suffragettes', 'The Chartists', 'Trade unions only', 'The Labour Party alone', 'Militant.']
    ],
    'The well-made play': [
      ['Where is the whole play set?', 'The Birlings’ dining room', 'The police station', 'Birling’s factory', 'Milwards', 'One room.']
    ],
    'Dramatic irony': [
      ['What do the audience know that Birling doesn’t?', 'War and the Titanic disaster are coming', 'Eva is alive', 'Gerald is lying', 'Edna is the Inspector', '1945 hindsight.']
    ],
    'Stage directions and lighting': [
      ['What do stage directions describe besides setting?', 'Personalities and tones of voice', 'The audience’s reactions', 'The ticket prices', 'The weather outside', 'Character.']
    ],
    'The Inspector as Priestley’s voice': [
      ['What does the Inspector speak directly about?', 'Responsibility and community', 'Money and business', 'Marriage and love', 'War and weapons', 'Message.']
    ],
    'Structure and cliffhangers': [
      ['How does the Inspector question the family?', 'One at a time', 'All together', 'Only Birling', 'By letter', 'Chain.']
    ],
    'Key quotations': [
      ['Whose changes should you learn quotes about?', 'Sheila’s and Eric’s', 'Edna’s', 'Gerald’s parents’', 'Eva’s', 'Development.']
    ]
  });
  Q('pc', {
    'Power of humans': [
      ['Which poem shows human structures as fragile?', 'Tissue', 'Exposure', 'Poppies', 'The Prelude', 'Paper.']
    ],
    'Power of nature': [
      ['Which poem shows the desert outlasting a king?', 'Ozymandias', 'London', 'Kamikaze', 'Remains', 'Time.']
    ],
    'Effects of conflict': [
      ['Which poem shows PTSD and guilt?', 'Remains', 'Poppies', 'The Émigrée', 'Tissue', 'Armitage.']
    ],
    'Reality of war': [
      ['Which poem shows killing and guilt?', 'Remains', 'Ozymandias', 'Storm on the Island', 'London', 'Soldier.']
    ],
    'Memory': [
      ['Which poem shows a mother’s memories of her son as a child?', 'Poppies', 'Kamikaze', 'War Photographer', 'Exposure', 'Weir.']
    ],
    'Identity': [
      ['Which poem shows identity in exile?', 'The Émigrée', 'Exposure', 'Bayonet Charge', 'London', 'Rumens.']
    ],
    'Loss and absence': [
      ['What is lost in Kamikaze?', 'A father to his family', 'A homeland', 'A son', 'A civilisation', 'Shunned.']
    ],
    'Choosing a poem to compare': [
      ['What should you check before choosing?', 'The focus of the question', 'The length of the poems', 'The poets’ ages', 'The page numbers', 'Relevance.']
    ],
    'Comparing language': [
      ['What should you zoom in on?', 'Single words', 'Whole stanzas only', 'Titles only', 'Punctuation only', 'Precision.']
    ],
    'Comparing structure and form': [
      ['Which poem uses a regular rhythm that mimics galloping horses?', 'The Charge of the Light Brigade', 'Remains by Armitage', 'Tissue by Dharker', 'Poppies by Weir', 'Dactyls.']
    ],
    'Essay technique': [
      ['How many paragraphs should you aim for?', '3 or 4', '1', '8 to 10', '2', 'Both poems.']
    ]
  });
  Q('unseen', {
    'Reading an unseen poem': [
      ['How much should you annotate?', 'Briefly: two or three key images or techniques', 'Every single word and line in detail', 'Nothing at all, to save time', 'Only the title and the last line', 'Time.']
    ],
    'Structure and form': [
      ['What does a regular rhyme scheme often suggest?', 'Order or control', 'Chaos and panic', 'Silence', 'Free thought', 'Link to meaning.']
    ],
    'Tone and voice': [
      ['Which question helps identify the speaker’s attitude?', 'How does the speaker feel about the subject?', 'How many lines are there?', 'When was it written?', 'What is the rhyme scheme?', 'Tone.']
    ],
    'The 24-mark question': [
      ['How many paragraphs should you write?', '4 or 5', '1 or 2', '10', '8', 'Language, structure, form.']
    ],
    'The 8-mark comparison': [
      ['How many short paragraphs should you write?', 'Two or three', 'Six', 'One sentence', 'Ten', 'Comparative.']
    ],
    'Timing and planning': [
      ['How long on the 8-mark question?', 'About 15 minutes', 'About 30 minutes', 'About 5 minutes', 'About 45 minutes', 'Including reading.']
    ]
  });
})();
