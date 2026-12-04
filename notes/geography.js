/* The Orchard: Geography notes (AQA GCSE Geography 8035).
   This file is the single source for these notes: app.js starts each NOTES entry empty and applyExtraNotes()
   fills it from here. Each subtopic has a summary (s), key points (p), sections such as case-study facts and
   evaluation, an exam-style question with mark-scheme points, common mistakes, diagrams (figs, drawn in
   notes/figs-geography.js) and a Grade 9 tip. Case-study subtopics not listed in GEO_DEF are added with the
   third argument of add() (groups). Hand-written flashcards are in notes/cards-geography.js. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ Paper 1A: The challenge of natural hazards ============ */
  add('ghaz', {

    /* ---- Natural hazards ---- */
    'What is a natural hazard?': {
      s: 'A natural event that threatens people and property.',
      p: [
        '<b>Natural hazard:</b> a natural process that could cause death, injury or damage to property.',
        '<b>Tectonic hazards:</b> earthquakes and volcanoes.',
        '<b>Atmospheric hazards:</b> tropical storms, drought, extreme heat and cold.',
        '<b>Geomorphological hazards:</b> landslides and floods.',
        '<b>Hazard risk:</b> the chance of being affected by a hazard.',
        '<b>Factors affecting risk:</b> population density, poverty, urbanisation, climate change and how well an area can cope.',
        'A natural event becomes a hazard only when it affects people: an earthquake in an empty desert is a natural event, not a hazard.',
        'Hazard risk increases with vulnerability (poverty, poor buildings, lack of warning systems) and exposure (more people living in hazardous places), and falls with capacity to cope (wealth, planning, emergency services).',
        'Climate change is increasing the risk from some weather hazards, such as flooding and heatwaves.',
        '<b>Vulnerability:</b> how easily people are harmed: poverty, weak buildings, no warnings and poor healthcare all raise it.',
        '<b>Capacity to cope:</b> money, planning, emergency services and insurance that reduce the damage.',
        'A simple way to remember it: risk rises with how often and how strongly a hazard strikes, how many people are exposed and how vulnerable they are; it falls with their capacity to cope.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the risk from natural hazards is increasing in some parts of the world. [4 marks]',
          '✓ Population growth and urbanisation put more people in hazard zones, e.g. cities on floodplains or fault lines (1), and more people means more can be harmed (+1 for development)',
          '✓ Poverty: people cannot afford strong buildings or to move away, so they are more vulnerable (1+1)',
          '✓ Climate change makes some weather hazards, such as heatwaves, floods and intense storms, more frequent or severe (1+1)',
          '✓ Maximum 4: two points, each explained, or four simple points',
        ]],
        ['Common mistakes', [
          'Calling every natural event a hazard: it is only a hazard if it threatens people or property.',
          'Mixing up hazard (the event) and risk (the chance of it causing harm).',
        ]],
      ],
      g9: 'Risk depends on vulnerability and capacity to cope, not just the size of the event. The same hazard can be a minor event in a wealthy country and a disaster in a poorer one — use this idea to frame any hazard essay.',
    },

    /* ---- Tectonic hazards ---- */
    'Plate tectonics': {
      s: 'The Earth’s crust is broken into plates that move.',
      p: [
        '<b>Crust:</b> the thin outer layer; oceanic crust is thinner and denser than continental crust.',
        '<b>Mantle:</b> semi-molten rock beneath the crust.',
        '<b>Core:</b> the very hot centre, made of iron and nickel.',
        '<b>Convection currents:</b> heat from the core makes the mantle circulate, moving the plates.',
        '<b>Slab pull:</b> a sinking oceanic plate pulls the rest of the plate with it.',
        'Earthquakes and volcanoes mostly happen along plate margins.',
        'Plate tectonics theory explains that the lithosphere is broken into plates that move a few centimetres a year.',
        'Earthquakes and volcanoes are concentrated in belts along plate margins, especially the “Ring of Fire” around the Pacific Ocean.',
        'Some volcanoes form away from margins over hotspots, such as Hawaii.',
        '<b>Lithosphere:</b> the crust plus the rigid top of the mantle; it is this that is broken into plates.',
        '<b>Oceanic v continental crust:</b> oceanic crust is about 5–10 km thick, dense and can sink; continental crust is about 30–70 km thick, lighter and does not sink.',
        '<b>Ring of Fire:</b> the belt of volcanoes and earthquakes around the Pacific, where many plates meet.',
        '<b>Hotspot:</b> a place away from a margin where a plume of hot mantle rises, such as Hawaii.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the global distribution of earthquakes and volcanoes. [4 marks]',
          '✓ Mostly found in long, narrow belts along plate margins (1)',
          '✓ A ring around the edge of the Pacific Ocean: the Ring of Fire (1), e.g. Japan, the Andes, the west coast of the USA (1)',
          '✓ A line down the middle of the Atlantic (the Mid-Atlantic Ridge) (1); a belt across southern Europe and Asia to the Himalayas (1)',
          '✓ A few away from margins at hotspots, e.g. Hawaii (1); use a named place or direction for each mark',
        ]],
        ['Common mistakes', [
          'Saying the core moves the plates directly: heat from the core drives convection in the mantle, and slab pull at subduction zones is now thought to be very important.',
          'Writing that plates float on liquid magma: the mantle is mostly solid rock that flows very slowly.',
        ]],
      ],
      figs: [
        ['', 'g-earth', 'The structure of the Earth, and how convection and slab pull move the plates.'],
      ],
      g9: 'Convection currents were the traditional explanation, but slab pull (the weight of sinking oceanic crust) is now thought to be the main driving force. Mentioning this shows up-to-date understanding.',
    },
    'Plate margins': {
      s: 'What happens where plates meet.',
      p: [
        '<b>Destructive margin:</b> plates move towards each other; denser oceanic crust sinks (subducts), causing explosive volcanoes and strong earthquakes.',
        '<b>Collision margin:</b> two continental plates push together, forming fold mountains such as the Himalayas, with earthquakes.',
        '<b>Constructive margin:</b> plates move apart; magma rises to form new crust and gentle volcanoes, as at the Mid-Atlantic Ridge.',
        '<b>Conservative margin:</b> plates slide past each other; earthquakes but no volcanoes, as at the San Andreas Fault.',
        'Destructive: oceanic crust subducts beneath continental crust; friction and pressure build up, then release as earthquakes; the melting plate creates magma that rises to form steep composite volcanoes (e.g. the Andes, Japan).',
        'Constructive: plates move apart; magma rises to fill the gap, forming shield volcanoes and gentle eruptions; small earthquakes (e.g. Iceland on the Mid-Atlantic Ridge).',
        'Conservative: plates move past each other in the same or different directions; they stick, pressure builds, then they slip suddenly causing earthquakes (e.g. San Andreas Fault, California).',
        'Collision: two continental plates meet; neither subducts, so rock is pushed up into fold mountains (the Himalayas) with earthquakes.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how physical processes at a destructive plate margin can lead to a volcanic eruption. [4 marks]',
          '✓ The denser oceanic plate is forced down (subducts) beneath the lighter continental plate (1)',
          '✓ As it sinks it heats up and melts in the mantle, forming magma (1)',
          '✓ The magma is less dense, so it rises through cracks in the crust (1)',
          '✓ Pressure builds up until it erupts explosively at the surface, forming composite volcanoes, e.g. the Andes (1)',
          'Explain why earthquakes happen at conservative plate margins. [2 marks]',
          '✓ The plates slide past each other but get stuck because of friction (1)',
          '✓ Pressure builds up until they slip suddenly, releasing energy as seismic waves (1)',
        ]],
        ['Common mistakes', [
          'Saying volcanoes form at conservative margins: they don’t, because no crust is created or destroyed.',
          'Saying the continental plate subducts: it is always the denser oceanic plate that sinks.',
        ]],
      ],
      figs: [
        ['', 'g-margins', 'The four types of plate margin and what happens at each.'],
      ],
      g9: 'Link each margin to its hazards: destructive margins produce the most explosive volcanoes and largest earthquakes; constructive margins produce gentler basaltic eruptions; conservative margins produce earthquakes but no volcanoes.',
    },
    'Effects and responses': {
      s: 'How hazards affect people, and what is done.',
      p: [
        '<b>Primary effects:</b> caused directly by the hazard: buildings collapse, people are killed.',
        '<b>Secondary effects:</b> happen later as a result: fires, disease, landslides, job losses.',
        '<b>Immediate responses:</b> rescue, medical care, food, water and shelter in the first days.',
        '<b>Long-term responses:</b> rebuilding, improving building rules, restoring the economy.',
        'Effects and responses vary with wealth: HICs usually have fewer deaths (stronger buildings, warning systems, emergency services) but higher economic losses (expensive property and infrastructure); LICs often have more deaths and rely on international aid.',
        'Exam questions often ask you to “compare” two named examples: use specific figures and link each difference to a reason.',
        'Primary and secondary effects can be <b>social</b> (people), <b>economic</b> (money and jobs) or <b>environmental</b>: sort your examples this way in longer answers.',
        'Responses depend on wealth, government organisation and how remote the area is: Nepal’s mountain villages took days to reach.',
      ],
      more: [
        ['Exam-style question', [
          'Compare the effects of a tectonic hazard in two areas of contrasting wealth. [6 marks]',
          '✓ Level 3 (5–6): clear comparisons using connectives (whereas, however), with specific figures from both named examples',
          '✓ e.g. Nepal (LIC) had about 9,000 deaths whereas Christchurch (HIC) had 185, because of weaker buildings and less money for emergency services',
          '✓ e.g. Christchurch had higher economic losses (about NZ$40 billion) because property and infrastructure are more valuable, but Nepal’s loss (about US$5 billion) was a bigger share of its GDP',
          '✓ Secondary effects compared, e.g. liquefaction in Christchurch v landslides and an Everest avalanche in Nepal',
          '✓ Level 1 (1–2): effects of each example listed separately with no comparison',
        ]],
        ['Common mistakes', [
          'Writing two separate case studies when the question says compare: link them in the same sentence.',
          'Mixing up primary effects (caused directly by the shaking) and secondary effects (that follow later, such as fires or disease).',
        ]],
      ],
      figs: [
        ['', 'g-quake-compare', 'Christchurch and Nepal side by side.'],
      ],
      g9: 'Compare a richer and a poorer country: wealth affects how many die and how fast an area recovers. This is the point of learning Christchurch and Nepal together.',
    },
    'Christchurch earthquake 2011': {
      s: 'An earthquake in a high-income country (HIC): New Zealand.',
      p: [
        '<b>Date:</b> 22 February 2011.',
        '<b>Magnitude:</b> 6.3, very shallow and close to the city centre.',
        '<b>Cause:</b> stress near the boundary between the Pacific and Indo-Australian plates.',
        '<b>Deaths:</b> 185 people.',
        '<b>Primary effects:</b> buildings collapsed, including the CTV building and the cathedral spire; roads and pipes broke.',
        '<b>Liquefaction:</b> shaking turned waterlogged ground to mud, damaging homes and covering streets in silt.',
        '<b>Immediate responses:</b> rescue teams, a state of emergency, temporary toilets, water tankers.',
        '<b>Long-term responses:</b> worst-hit areas became a “red zone” where homes were not rebuilt; government insurance helped pay to rebuild.',
      ],
      more: [
        ['More facts and figures', [
          'Shallow focus about 5 km deep, about 10 km from the city centre, so shaking was very strong.',
          'About 7,000 people were injured; roughly 100,000 buildings were damaged and around 10,000 homes had to be demolished.',
          'Liquefaction brought up hundreds of thousands of tonnes of silt; around 80% of the city lost electricity.',
          'Rebuilding cost was estimated at around NZ$40 billion; much was covered by insurance (New Zealand’s Earthquake Commission).',
          'The Cricket World Cup matches due in Christchurch were moved, and tourism fell.',
        ]],
        ['Exam tip', [
          'A strong answer explains why deaths were relatively low (building codes, emergency services) while economic costs were high (expensive infrastructure).',
        ]],
        ['Exam-style question', [
          'Using a named example, explain the primary and secondary effects of an earthquake in a higher-income country. [6 marks]',
          '✓ Primary: 185 deaths, partly from the collapse of the CTV building; the cathedral spire fell; roads, bridges and water pipes broke',
          '✓ Secondary: liquefaction covered streets in silt and damaged homes; about 80% of the city lost power; tourism fell and the Cricket World Cup matches were moved',
          '✓ Explained: shallow focus (about 5 km) close to the city made shaking very strong; the city had been weakened by an earthquake in 2010',
          '✓ Level 3 needs detail specific to Christchurch, not effects that could be any earthquake',
        ]],
        ['Common mistakes', [
          'Saying few people died because the earthquake was weak: it was very strong and shallow; deaths were relatively low because of building codes and emergency services.',
        ]],
      ],
      figs: [
        ['', 'g-quake-compare', 'How Christchurch compares with Nepal.'],
      ],
      g9: 'Christchurch shows a high-income country still suffering serious effects (185 deaths, liquefaction, damage to the cathedral and CBD), but its strong building codes, emergency services and insurance meant a faster recovery than in a lower-income country. Use it to compare with a poorer country’s earthquake.',
    },
    'Nepal earthquake 2015': {
      s: 'An earthquake in a low-income country (LIC).',
      p: [
        '<b>Date:</b> 25 April 2015.',
        '<b>Magnitude:</b> 7.8.',
        '<b>Cause:</b> the Indian plate pushing into the Eurasian plate at a collision margin.',
        '<b>Deaths:</b> nearly 9,000 people.',
        '<b>Primary effects:</b> homes, schools and historic buildings in Kathmandu collapsed, including the Dharahara tower.',
        '<b>Secondary effects:</b> landslides blocked roads; an avalanche on Mount Everest killed climbers.',
        '<b>Immediate responses:</b> international aid and search teams, helicopters to reach remote villages, field hospitals.',
        '<b>Long-term responses:</b> rebuilding with international help; repairing roads and historic sites, which took years.',
      ],
      more: [
        ['More facts and figures', [
          'The epicentre was about 80 km north-west of Kathmandu, with a shallow focus.',
          'Around 22,000 people were injured and about 3 million were made homeless; about 600,000 homes were destroyed.',
          'Damage was estimated at about US$5 billion, around a quarter of Nepal’s GDP.',
          'Tourism, a key source of income, fell sharply; aftershocks (including a 7.3 magnitude on 12 May) caused further damage.',
          'Aid came from countries including the UK, India and China; charities such as the Red Cross provided tents and medical care.',
        ]],
        ['Exam-style question', [
          'Using a named example, evaluate the immediate and long-term responses to a tectonic hazard in a lower-income country. [9 marks + 3 SPaG]',
          '✓ Immediate: international search teams, helicopters to remote villages, field hospitals, tents from charities such as the Red Cross',
          '✓ But: landslides blocked roads, so aid took days to reach mountain villages; the airport was congested',
          '✓ Long-term: rebuilding homes and historic sites in Kathmandu, repairing roads, restoring tourism',
          '✓ But: rebuilding was slow, with many families still in temporary shelters years later, partly because of delays in distributing reconstruction money',
          '✓ Level 3 (7–9): a clear judgement on how effective the responses were, supported by Nepal-specific evidence and linked to Nepal’s wealth and mountainous terrain',
        ]],
        ['Common mistakes', [
          'Getting the cause wrong: Nepal is at a collision margin (Indian and Eurasian plates), not a destructive margin with subduction.',
          'Describing responses without saying whether they worked, when the question says evaluate.',
        ]],
      ],
      figs: [
        ['', 'g-quake-compare', 'How Nepal compares with Christchurch.'],
      ],
      g9: 'Nepal had a higher death toll from a similar-scale event because of poorer buildings, remote mountain villages and less money to respond.',
    },
    'Why people live near tectonic hazards': {
      s: 'Many people choose to live in hazard zones.',
      p: [
        '<b>Fertile soil:</b> volcanic soils are good for farming.',
        '<b>Geothermal energy:</b> heat can generate electricity, as in Iceland.',
        '<b>Tourism:</b> volcanoes attract visitors and jobs.',
        '<b>Minerals:</b> volcanic areas can have valuable deposits.',
        'Some people cannot afford to move, have family ties, or believe the risk is low.',
        'Example: about 2 million people live near Mount Etna in Sicily because of fertile volcanic soils for vineyards and citrus, tourism and jobs.',
        'Iceland uses geothermal energy to heat most of its homes.',
        'Better monitoring and building design make people feel safer, and in poorer areas people may have no choice.',
      ],
      more: [
        ['Exam-style question', [
          'Suggest why people continue to live in areas at risk from volcanic eruptions. [4 marks]',
          '✓ Volcanic soils are very fertile, so farming is productive, e.g. vineyards and citrus on Mount Etna (1+1)',
          '✓ Geothermal energy provides cheap electricity and heating, e.g. Iceland (1+1)',
          '✓ Tourism brings jobs and income (1); people have family ties or cannot afford to move (1)',
          '✓ Monitoring makes people feel safer because eruptions can often be predicted (1)',
        ]],
        ['Common mistakes', [
          'Saying people live there because they do not know about the risk: most do know, and choose to stay for the benefits.',
        ]],
      ],
      g9: 'Explain why people stay even though they know the risks: fertile volcanic soils, geothermal energy, tourism, mineral resources, and because many cannot afford to move. Top answers recognise that the perception of risk varies.',
    },
    'Reducing tectonic risk': {
      s: 'The four Ps of hazard management.',
      p: [
        '<b>Monitoring:</b> measuring signs of an eruption, such as gas, small earthquakes and ground swelling.',
        '<b>Prediction:</b> volcanoes can sometimes be predicted; earthquakes cannot.',
        '<b>Protection:</b> earthquake-resistant buildings, such as cross-bracing and rubber shock absorbers.',
        '<b>Planning:</b> hazard maps, land-use zoning, evacuation routes and earthquake drills.',
        'Monitoring volcanoes: tiltmeters, seismometers, gas sampling and satellite images detect magma moving.',
        'Earthquake-resistant buildings: deep foundations, steel frames, cross-bracing, shock absorbers in foundations (base isolation), shatterproof glass.',
        'Japan holds national earthquake drills on 1 September each year; hazard maps keep building away from high-risk areas.',
        'These measures cost money, so HICs can do more than LICs.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how monitoring and planning can reduce the risks from a tectonic hazard. [6 marks]',
          '✓ Monitoring volcanoes (tiltmeters for swelling, seismometers for small earthquakes, gas sampling) can give warning, so people can be evacuated in time',
          '✓ Earthquakes cannot be predicted, so planning matters more: hazard maps keep schools and homes away from the most dangerous land',
          '✓ Drills (Japan, 1 September) mean people know to “drop, cover and hold on”, cutting injuries',
          '✓ Evacuation routes and stockpiled supplies speed up the emergency response',
          '✓ Level 3: each strategy is explained (how it reduces risk), not just named',
        ]],
        ['Common mistakes', [
          'Saying scientists can predict earthquakes: they can say where they are likely, but not when.',
          'Listing the four Ps without explaining how each one saves lives or money.',
        ]],
      ],
      figs: [
        ['', 'g-4ps', 'The four Ps of hazard management.'],
      ],
      g9: 'Use the four Ps: monitoring, prediction, protection and planning. Evaluate: earthquakes cannot be predicted accurately, so protection (building design) and planning (drills, emergency kits) are the most effective.',
    },

    /* ---- Weather hazards ---- */
    'Global atmospheric circulation': {
      s: 'Air moves in cells, creating belts of pressure and wind.',
      p: [
        '<b>Hadley cell:</b> nearest the equator, between about 0° and 30°.',
        '<b>Ferrel cell:</b> in the middle latitudes, about 30° to 60°.',
        '<b>Polar cell:</b> nearest the poles, about 60° to 90°.',
        '<b>Low pressure:</b> rising air, clouds and rain, as at the equator.',
        '<b>High pressure:</b> sinking air, dry and clear conditions, as at 30°, where many deserts are.',
        '<b>Surface winds:</b> blow from high to low pressure.',
        'At the equator, intense heating makes air rise, forming low pressure, clouds and heavy rain (tropical rainforests).',
        'The air spreads out and sinks at about 30° north and south, forming high pressure and dry conditions (hot deserts).',
        'Surface winds blow from high to low pressure: the trade winds blow towards the equator; westerlies blow towards the poles, bringing the UK’s mild, wet weather.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how global atmospheric circulation leads to areas of high pressure. [4 marks]',
          '✓ At the equator, intense heating makes air rise (1), creating low pressure (1)',
          '✓ The air cools and spreads out towards the poles at high altitude (1)',
          '✓ It sinks at about 30° north and south, creating high pressure (1); sinking air warms, so clouds do not form and it is dry, e.g. the Sahara (1)',
          '✓ Air also sinks at the poles, creating high pressure (1)',
        ]],
        ['Common mistakes', [
          'Saying winds blow from low to high pressure: surface winds blow from high to low pressure.',
          'Muddling the cells: Hadley is nearest the equator, then Ferrel, then Polar.',
        ]],
      ],
      figs: [
        ['', 'g-circulation', 'The three cells, pressure belts and surface winds.'],
      ],
      g9: 'Use the three cells (Hadley, Ferrel and Polar) to explain world weather patterns: low pressure and heavy rain at the equator, high pressure and deserts at about 30°N and S.',
    },
    'Tropical storms': {
      s: 'Intense low-pressure systems: hurricanes, typhoons and cyclones.',
      p: [
        '<b>Sea temperature:</b> at least 27°C, which provides energy.',
        '<b>Location:</b> between about 5° and 30° north and south of the equator.',
        '<b>Coriolis effect:</b> the Earth’s spin makes the storm rotate; it is too weak right at the equator.',
        '<b>Eye:</b> the calm centre, with sinking air.',
        '<b>Eyewall:</b> the band around the eye with the strongest winds and heaviest rain.',
        '<b>Storm surge:</b> a rise in sea level caused by low pressure and strong winds pushing water onshore.',
        '<b>Climate change:</b> warmer seas may make storms more intense and spread them over a wider area.',
        '<b>Distribution:</b> they form over warm oceans in the tropics, then move west with the trade winds; they are called hurricanes in the Atlantic, typhoons in the north-west Pacific and cyclones in the Indian Ocean.',
        '<b>Saffir–Simpson scale:</b> grades storms 1 to 5 by wind speed.',
      ],
      more: [
        ['How a tropical storm forms', [
          'Warm ocean (27 °C or more) heats air, which rises rapidly, creating very low pressure.',
          'Water vapour condenses as the air rises, releasing heat energy that powers the storm.',
          'The Coriolis effect makes the storm spin; it moves westwards with the trade winds.',
          'More air is drawn in and rises, and the storm grows; it weakens over land or cooler water as its energy supply is cut off.',
        ]],
        ['Climate change', [
          'Warmer oceans may make tropical storms more intense (stronger winds, heavier rain) and may extend the areas where they form, though the total number may not increase.',
        ]],
        ['Exam-style question', [
          'Explain how tropical storms form. [6 marks]',
          '✓ Sea temperatures of at least 27 °C heat the air above, which rises rapidly, creating very low pressure',
          '✓ As the air rises it cools and the water vapour condenses, releasing heat energy that powers the storm',
          '✓ More warm, moist air is drawn in, so the storm grows; the Coriolis effect makes it spin (which is why storms do not form within about 5° of the equator)',
          '✓ Cool air sinks in the centre, forming the calm eye; the strongest winds and rain are in the eyewall',
          '✓ It weakens over land or cooler water because its supply of heat and moisture is cut off',
          '✓ Level 3: a clear sequence with links between each stage',
        ]],
        ['Common mistakes', [
          'Saying storms form at the equator: they form between about 5° and 30°, because the Coriolis effect is too weak at the equator.',
          'Saying climate change will definitely mean more storms: the evidence points to stronger storms, not necessarily more of them.',
        ]],
      ],
      figs: [
        ['', 'g-storm', 'A cross-section through a tropical storm.'],
        ['How a tropical storm forms', 'g-storm-steps', 'How a tropical storm forms, step by step.'],
      ],
      g9: 'Tropical storms need sea temperatures of at least 26–27 °C, form between 5° and 30° from the equator, and lose energy over land. Climate change may increase their intensity, though not necessarily their frequency.',
    },
    'Typhoon Haiyan 2013': {
      s: 'One of the strongest tropical storms ever recorded to reach land.',
      p: [
        '<b>Date:</b> 8 November 2013.',
        '<b>Location:</b> the Philippines; the city of Tacloban was worst hit.',
        '<b>Deaths:</b> over 6,000 people.',
        '<b>Storm surge:</b> about 5 metres high, flooding coastal areas.',
        '<b>Primary effects:</b> homes flattened, the airport badly damaged, power lost.',
        '<b>Secondary effects:</b> shortages of food and water, looting, disease, and around 4 million people displaced.',
        '<b>Immediate responses:</b> international aid, including UK and US military help, evacuation centres and emergency supplies.',
        '<b>Long-term responses:</b> rebuilding with stronger homes, “no-build zones” on the coast, replanting mangroves.',
      ],
      more: [
        ['More facts and figures', [
          'Struck the Philippines on 8 November 2013; one of the strongest tropical storms ever recorded at landfall, with winds of about 315 km/h.',
          'A storm surge of about 5 m flooded coastal areas, especially the city of Tacloban.',
          'About 6,300 people died and around 4 million were displaced; about 1 million homes were damaged or destroyed.',
          'Immediate responses: the government evacuated around 800,000 people beforehand; international aid (including from the UK) sent food, water and field hospitals.',
          'Long-term responses: rebuilding with storm-resistant buildings, new storm shelters, mangrove replanting and a “no-build zone” along the coast.',
        ]],
        ['Exam-style question', [
          'Using a named example, explain how tropical storms can affect people. [6 marks]',
          '✓ Primary: about 6,300 deaths; a 5 m storm surge flooded Tacloban; about 1 million homes damaged or destroyed; the airport was wrecked',
          '✓ Secondary: about 4 million displaced; food and water shortages and looting; disease spread from contaminated water; jobs lost as rice crops and fishing boats were destroyed',
          '✓ Explained: the Philippines had less money for strong buildings; many people lived in flimsy coastal homes',
          '✓ Level 3: named, specific effects with figures, explained (why they happened), covering people not just property',
        ]],
        ['Common mistakes', [
          'Confusing the storm surge (sea level rising) with the rain: most deaths were caused by the storm surge.',
        ]],
      ],
      figs: [
        ['', 'g-haiyan', 'Typhoon Haiyan: path, effects and responses.'],
      ],
      g9: 'Haiyan (Philippines, November 2013) killed over 6000 people, mainly from the storm surge. Its impacts were worsened by poverty and poorly built housing; compare with a storm in a richer country for a strong answer.',
    },
    'Reducing tropical storm risk': {
      s: 'The four Ps again.',
      p: [
        '<b>Monitoring:</b> satellites track storms as they form.',
        '<b>Prediction:</b> forecasts show the likely path and strength, giving time to evacuate.',
        '<b>Protection:</b> storm shelters, sea walls, and stronger buildings on stilts.',
        '<b>Planning:</b> evacuation routes, warning systems and drills.',
        'Monitoring: satellites, aircraft and weather stations track storms. Prediction: computer models forecast paths several days ahead (the US National Hurricane Center).',
        'Protection: storm shelters, sea walls, buildings on stilts, strengthened roofs. Planning: evacuation routes, warnings, education and drills.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how prediction and planning can reduce the effects of tropical storms. [6 marks]',
          '✓ Satellites and aircraft track storms, and computer models forecast the path and strength days ahead, so warnings can be issued',
          '✓ This gives time to evacuate: about 800,000 people were evacuated before Haiyan',
          '✓ Planning: evacuation routes, storm shelters and drills mean people know where to go',
          '✓ Land-use planning keeps homes out of the most exposed coastal zones (the no-build zone after Haiyan)',
          '✓ Level 3: each strategy linked to a reduced effect (fewer deaths, less damage)',
        ]],
        ['Common mistakes', [
          'Saying warnings stop damage: they save lives, but buildings and crops are still damaged.',
        ]],
      ],
      figs: [
        ['', 'g-4ps', 'The four Ps applied to tropical storms.'],
      ],
      g9: 'Monitoring and prediction (satellites, the National Hurricane Center) give warnings; planning (evacuation routes, shelters) and protection (sea walls, storm-proof buildings) reduce deaths. Explain why warnings save more lives than buildings in poorer countries.',
    },
    'UK weather hazards': {
      s: 'The UK’s weather can be extreme.',
      p: [
        '<b>UK weather hazards:</b> heavy rain and flooding, strong winds, snow and ice, heatwaves, drought.',
        '<b>Evidence of more extreme weather:</b> more frequent record temperatures and more intense rainfall events.',
        '<b>Why the UK’s weather varies so much:</b> it sits where warm tropical air meets cold polar air, and the westerly winds bring a series of depressions (low-pressure systems) from the Atlantic.',
        '<b>Recent examples:</b> Storm Desmond and the Cumbria floods (2015), the “Beast from the East” cold snap (2018), the 2022 heatwave and drought.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the UK’s weather appears to be becoming more extreme. [4 marks]',
          '✓ Climate change is warming the atmosphere (1); warmer air holds more moisture, so rainfall is more intense (1)',
          '✓ Record temperatures are being broken more often, e.g. 40.3 °C in 2022 (1)',
          '✓ The jet stream may be getting stuck more often, holding weather patterns in place for longer (1)',
        ]],
        ['Common mistakes', [
          'Writing about tropical storms hitting the UK: the UK gets mid-latitude storms (depressions), not hurricanes.',
        ]],
      ],
      g9: 'The UK has a range of hazards: storms, floods, droughts, heatwaves and snow. Evidence suggests extreme weather is becoming more frequent, possibly due to climate change.',
    },
    'UK heatwave 2022': {
      s: 'Record-breaking heat in the UK.',
      p: [
        '<b>When:</b> mid-July 2022.',
        '<b>Record temperature:</b> 40.3°C at Coningsby, Lincolnshire, on 19 July 2022, the first time the UK passed 40°C.',
        '<b>Warning:</b> the Met Office issued its first ever red extreme heat warning.',
        '<b>Effects on people:</b> extra heat-related deaths, especially among older people.',
        '<b>Effects on transport:</b> rail lines buckled and trains were cancelled or slowed.',
        '<b>Wildfires:</b> grass fires destroyed homes, including in Wennington, east London.',
        '<b>Drought:</b> a dry summer led to drought being declared in parts of England and hosepipe bans.',
        '<b>Responses:</b> public health advice, cooling measures, and planning for hotter summers.',
      ],
      more: [
        ['More facts and figures', [
          'On 19 July 2022 the UK recorded its first temperature above 40 °C: 40.3 °C at Coningsby, Lincolnshire.',
          'Cause: a plume of hot air from Africa and Europe, held in place by high pressure.',
          'Social impacts: excess deaths, mainly among older people; heat-related illness. Economic: rail lines buckled and services were cancelled; lost productivity. Environmental: wildfires (for example at Wennington, east London, where homes were destroyed); drought and hosepipe bans followed.',
          'Management: the Met Office issued its first red extreme-heat warning; advice to stay indoors and drink water; water companies imposed hosepipe bans.',
        ]],
        ['Exam-style question', [
          'Using a named example, assess the social, economic and environmental effects of an extreme weather event in the UK. [9 marks]',
          '✓ Social: extra heat-related deaths, mostly older people; pressure on hospitals and ambulances',
          '✓ Economic: rail lines buckled and trains were cancelled; lost working hours; crops stressed by drought',
          '✓ Environmental: wildfires such as Wennington destroyed homes and grassland; drought lowered rivers and reservoirs',
          '✓ Management: the first red extreme heat warning, public health advice, hosepipe bans',
          '✓ Level 3 (7–9): a judgement on which effects were most serious, with specific evidence (dates, places, temperatures)',
        ]],
        ['Common mistakes', [
          'Getting the record wrong: it was 40.3 °C at Coningsby, Lincolnshire, on 19 July 2022.',
        ]],
      ],
      figs: [
        ['', 'g-heatwave', 'The 2022 heatwave: cause, effects and responses.'],
      ],
      g9: 'In July 2022, the UK recorded over 40 °C for the first time (40.3 °C at Coningsby, Lincolnshire). Impacts included excess deaths, wildfires and transport disruption — evidence the UK is not adapted to extreme heat.',
    },

    /* ---- Climate change ---- */
    'Evidence for climate change': {
      s: 'The climate has changed naturally over the Quaternary period (the last 2.6 million years), but recent warming is much faster.',
      p: [
        '<b>Ice cores:</b> trapped air bubbles show past temperatures and carbon dioxide levels.',
        '<b>Tree rings:</b> wider rings show warmer, wetter years.',
        '<b>Temperature records:</b> global average temperatures have risen since the late 1800s.',
        '<b>Sea level rise:</b> water expands as it warms and melting ice adds water.',
        '<b>Retreating glaciers:</b> most glaciers worldwide are shrinking.',
        'The Quaternary period (the last 2.6 million years) has had glacial and interglacial periods.',
        'Evidence: ice cores (bubbles of air show past CO₂ and temperatures over 800,000 years), tree rings, pollen analysis, historical records (dates of harvests and frost fairs), temperature records since 1850, retreating glaciers and rising sea levels.',
        '<b>How much warming:</b> about 1.2–1.3 °C since the late 1800s; 2024 was the first calendar year about 1.5 °C above pre-industrial levels.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the evidence that suggests climate change is happening. [4 marks]',
          '✓ Global average temperature has risen by about 1.2–1.3 °C since the late 1800s (1), and recent years such as 2024 have been the warmest on record (1)',
          '✓ Sea levels are rising, as water expands and ice melts (1)',
          '✓ Glaciers and Arctic sea ice are retreating (1)',
          '✓ Ice cores show CO₂ is now far higher than at any time in the last 800,000 years (1)',
        ]],
        ['Common mistakes', [
          'Saying ice cores show today’s warming: they show past climate; the recent rise comes from temperature records.',
        ]],
      ],
      figs: [
        ['', 'g-temp-rise', 'Global temperature since 1850.'],
      ],
      g9: 'Combine long-term evidence (ice cores, tree rings, pollen) with recent data (temperature records, sea level rise, shrinking glaciers). Recognise that the climate has always changed, but the current rate is unusual.',
    },
    'Causes of climate change': {
      s: 'Natural and human causes.',
      p: [
        '<b>Orbital changes:</b> natural variations in the Earth’s orbit change how much sunlight it receives (Milankovitch cycles).',
        '<b>Solar output:</b> the Sun’s energy varies slightly.',
        '<b>Volcanic eruptions:</b> ash and gases can block sunlight and cool the planet for a short time.',
        '<b>Enhanced greenhouse effect:</b> extra greenhouse gases trap more heat.',
        '<b>Burning fossil fuels:</b> releases carbon dioxide, the main human cause.',
        '<b>Agriculture:</b> cattle and rice paddies release methane.',
        '<b>Deforestation:</b> fewer trees to absorb carbon dioxide, and burning releases it.',
        'Natural: Milankovitch cycles (changes in the Earth’s orbit), solar output (sunspots), volcanic eruptions (ash and sulfur dioxide reflect sunlight, cooling the Earth for a year or two).',
        'Human: burning fossil fuels (CO₂), agriculture (methane from cattle and rice), deforestation (less CO₂ absorbed) — the enhanced greenhouse effect.',
        '<b>Greenhouse effect:</b> sunlight passes through the atmosphere and warms the Earth; the Earth gives off heat, and greenhouse gases (carbon dioxide, methane, water vapour) trap some of it. Without it, the Earth would be about 33 °C colder.',
        '<b>Enhanced greenhouse effect:</b> extra gases from human activity trap more heat, warming the planet.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how human activity contributes to climate change. [4 marks]',
          '✓ Burning fossil fuels in power stations and vehicles releases carbon dioxide (1)',
          '✓ This adds to the greenhouse gases that trap heat in the atmosphere: the enhanced greenhouse effect (1)',
          '✓ Cattle and rice paddies release methane, a powerful greenhouse gas (1)',
          '✓ Deforestation means fewer trees absorb CO₂, and burning them releases it (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the greenhouse effect with the hole in the ozone layer: they are different problems.',
          'Saying the greenhouse effect is bad: it is natural and keeps the Earth warm; it is the enhanced effect that causes warming.',
        ]],
      ],
      figs: [
        ['', 'g-greenhouse', 'The natural and enhanced greenhouse effect.'],
      ],
      g9: 'Natural causes (orbital changes, solar output, volcanic eruptions) cannot explain the rapid warming since 1850; the enhanced greenhouse effect from burning fossil fuels, farming and deforestation does.',
    },
    'Effects of climate change': {
      s: 'Effects on people and the environment.',
      p: [
        '<b>On the environment:</b> melting ice, rising sea levels, more extreme weather, coral bleaching, species loss.',
        '<b>On people:</b> flooding of coastal areas, water shortages, crop failure, heat-related deaths, climate migration.',
        'On people: flooding of low-lying coasts (Bangladesh, the Maldives), crop failure and food shortages, water shortages, more heat-related deaths, climate migration.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how climate change may affect people. [4 marks]',
          '✓ Rising sea levels flood low-lying coasts, e.g. Bangladesh and the Maldives, so people lose homes and land (1+1)',
          '✓ Droughts and heat cause crop failure, raising food prices and causing hunger (1+1)',
          '✓ More extreme weather causes deaths and damage, e.g. heatwaves (1); people may be forced to migrate (1)',
        ]],
        ['Common mistakes', [
          'Only writing about the environment when the question asks about people, or the other way round.',
        ]],
      ],
      g9: 'Effects are uneven: rising sea levels threaten low-lying countries such as Bangladesh and the Maldives; droughts and changing rainfall patterns affect food security.',
    },
    'Mitigation': {
      s: 'Reducing the causes of climate change.',
      p: [
        '<b>Mitigation:</b> reducing the causes, mainly cutting greenhouse gas emissions.',
        '<b>Alternative energy:</b> wind, solar and nuclear instead of fossil fuels.',
        '<b>Carbon capture:</b> capturing carbon dioxide from power stations and storing it underground.',
        '<b>Planting trees:</b> trees absorb carbon dioxide.',
        '<b>International agreements:</b> countries agree to cut emissions, as in the Paris Agreement.',
        'Mitigation reduces the causes of climate change: alternative energy (wind, solar, nuclear), carbon capture and storage, planting trees, international agreements (the Paris Agreement, 2015).',
      ],
      more: [
        ['Exam-style question', [
          'Evaluate the strategies used to mitigate climate change. [6 marks]',
          '✓ Renewable energy cuts emissions from electricity, e.g. UK coal power ended in 2024, but wind and solar depend on the weather',
          '✓ Carbon capture removes CO₂ at source, but it is expensive and only works at a few sites',
          '✓ Planting trees absorbs CO₂ cheaply, but takes decades and needs a lot of land',
          '✓ International agreements such as the Paris Agreement involve almost every country, but targets are voluntary',
          '✓ Level 3: strengths and weaknesses of each, with a judgement on which is most effective',
        ]],
        ['Common mistakes', [
          'Mixing up mitigation (reducing the causes) and adaptation (coping with the effects): a sea wall is adaptation, not mitigation.',
        ]],
      ],
      figs: [
        ['', 'g-mit-adapt', 'Mitigation v adaptation.'],
      ],
      g9: 'Mitigation reduces the causes: renewable energy, carbon capture, planting trees and international agreements. Evaluate: action depends on cooperation between countries.',
    },
    'The Paris Agreement': {
      s: 'The main international agreement on climate change.',
      p: [
        '<b>When:</b> agreed in December 2015.',
        '<b>Who:</b> almost every country in the world.',
        '<b>Aim:</b> keep global warming well below 2°C, and try to limit it to 1.5°C, above pre-industrial levels.',
        '<b>How:</b> each country sets its own targets to cut emissions and updates them every five years.',
        '<b>Finance:</b> richer countries help poorer countries pay to cut emissions and adapt.',
        '<b>Weakness:</b> targets are set by each country, and there is no punishment for missing them.',
        'Each country’s plan is called a nationally determined contribution (NDC).',
        'The UK has a legal target of net zero greenhouse gas emissions by 2050.',
        'The USA left in 2020, rejoined in 2021 and withdrew again (taking effect in 2026), showing a weakness: countries can walk away.',
      ],
      more: [
        ['Exam-style question', [
          'Assess how effective international agreements are in reducing climate change. [6 marks]',
          '✓ For: almost every country signed; it set a shared target (well below 2 °C, aiming for 1.5 °C); targets are reviewed every five years',
          '✓ Against: targets are voluntary with no penalties; current pledges are not enough to stay under 1.5 °C; big emitters can leave',
          '✓ Level 3: a clear judgement, e.g. “they provide the framework, but have not yet cut emissions fast enough”',
        ]],
        ['Common mistakes', [
          'Saying the Paris Agreement sets each country’s targets: each country sets its own.',
        ]],
      ],
      g9: 'Countries agreed in 2015 to keep warming well below 2 °C, aiming for 1.5 °C. Its weakness is that targets are set by each country and are not legally binding.',
    },
    'Adaptation': {
      s: 'Living with the effects of climate change.',
      p: [
        '<b>Adaptation:</b> changing how we live to cope with the effects of climate change.',
        '<b>Agriculture:</b> growing drought-resistant crops, changing planting times.',
        '<b>Water supply:</b> desalination, water transfer, using water more efficiently.',
        '<b>Sea level rise:</b> flood barriers, raising buildings, managed retreat.',
        'Adaptation responds to the effects: changing farming (drought-resistant crops), managing water supply (reservoirs, water meters), reducing risk from sea level rise (sea walls, raised homes, managed retreat).',
      ],
      more: [
        ['Exam-style question', [
          'Explain how people can adapt to the effects of climate change. [4 marks]',
          '✓ Farmers grow drought-resistant crops or change planting times (1), so harvests survive hotter, drier summers (1)',
          '✓ Water supply: reservoirs, desalination and water meters reduce shortages in droughts (1+1)',
          '✓ Coastal areas build flood defences or raise buildings to cope with sea level rise (1+1)',
        ]],
        ['Common mistakes', [
          'Describing ways to cut emissions: that is mitigation, not adaptation.',
        ]],
      ],
      figs: [
        ['', 'g-mit-adapt', 'Mitigation v adaptation.'],
      ],
      g9: 'Adaptation responds to the effects: changing farming, managing water supply, and reducing risk from rising sea levels. Poorer countries often have less capacity to adapt.',
    },
  });

  /* ============ Paper 1B: The living world ============ */
  add('gliv', {

    /* ---- Ecosystems ---- */
    'Ecosystem basics': {
      s: 'An ecosystem is a community of plants and animals and their environment.',
      p: [
        '<b>Ecosystem:</b> living (biotic) and non-living (abiotic) parts interacting.',
        '<b>Producer:</b> converts sunlight into energy, such as a plant.',
        '<b>Consumer:</b> gets energy by eating other organisms.',
        '<b>Decomposer:</b> breaks down dead material and returns nutrients to the soil, such as fungi and bacteria.',
        '<b>Food chain:</b> one line of feeding relationships.',
        '<b>Food web:</b> many linked food chains.',
        '<b>Nutrient cycling:</b> nutrients move between the soil, plants and leaf litter.',
        'A change to one part, such as removing a species, affects the whole ecosystem.',
        'An ecosystem is a natural system of plants, animals (biotic) and their environment (abiotic: climate, soil, water).',
        'Producers, consumers, decomposers, food chains and food webs show how energy and nutrients move.',
        'A change to one component (for example removing a predator or draining a pond) affects the others.',
        '<b>Biotic:</b> the living parts (plants, animals, fungi). <b>Abiotic:</b> the non-living parts (climate, soil, water, rock).',
        'Energy flows through a food chain from the Sun to producers to consumers; at each step most energy is lost, so there are fewer top predators.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how a change to one part of an ecosystem can affect other parts. [4 marks]',
          '✓ e.g. if a predator is removed, the population of its prey increases (1), so the prey eat more plants, which decline (1)',
          '✓ e.g. if fertiliser runs into a pond, algae grow rapidly (1), blocking light and using up oxygen, so fish die (1)',
          '✓ Credit any chain of linked effects with a clear “so” or “which means”',
        ]],
        ['Common mistakes', [
          'Drawing food-chain arrows the wrong way: the arrow points to the organism that does the eating (the way energy flows).',
        ]],
      ],
      figs: [
        ['', 'g-foodweb', 'A simple pond food web.'],
      ],
      g9: 'An ecosystem is interdependent: changing one part (e.g. removing a predator, or adding fertiliser to a pond) affects the rest. Use food webs to explain chain reactions.',
    },
    'Global ecosystems': {
      s: 'Large ecosystems are called biomes, and follow climate.',
      p: [
        '<b>Tropical rainforest:</b> near the equator: hot and wet all year.',
        '<b>Hot desert:</b> around 30° north and south: very dry.',
        '<b>Temperate forest:</b> mid-latitudes, such as the UK: mild and wet.',
        '<b>Tundra:</b> near the poles: very cold, little vegetation.',
        'Large-scale ecosystems (biomes): tropical rainforest near the equator; hot desert around 30° north and south; temperate deciduous forest (UK); tundra and polar in high latitudes; grasslands (savanna); coral reefs.',
        'Their distribution is controlled mainly by climate (temperature and rainfall), linked to global atmospheric circulation.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the global distribution of tropical rainforests. [2 marks]',
          '✓ Found near the equator, between the Tropics of Cancer and Capricorn (1)',
          '✓ In South America (the Amazon), central Africa (the Congo) and South-East Asia (e.g. Malaysia, Indonesia) (1)',
          'Explain why hot deserts are found at about 30° north and south of the equator. [2 marks]',
          '✓ Air sinks here as part of global atmospheric circulation, creating high pressure (1)',
          '✓ Sinking air warms and does not form clouds, so there is very little rain (1)',
        ]],
        ['Common mistakes', [
          'Describing distribution with no place names or lines of latitude: always name continents and use the equator and tropics.',
        ]],
      ],
      figs: [
        ['', 'g-biomes', 'Where the main biomes are found.'],
      ],
      g9: 'Distribution is controlled by climate (temperature and rainfall), which links back to global atmospheric circulation.',
    },
    'Small-scale UK ecosystem: Lower Lea Valley': {
      s: 'A small-scale UK freshwater and wetland ecosystem in east London.',
      p: [
        '<b>Location:</b> the valley of the River Lea in east London.',
        '<b>Producers:</b> reeds, water plants and algae.',
        '<b>Consumers:</b> insects, fish, water birds such as herons and ducks.',
        '<b>Human change:</b> once heavily industrial and polluted; regenerated, including for the 2012 Olympics, with new wetlands and reedbeds to improve habitats and reduce flooding.',
        'A small-scale UK ecosystem example: wetlands and rivers in the Lower Lea Valley in east London, restored as part of the 2012 Olympic Park.',
        'Producers (reeds, grasses), consumers (insects, fish, kingfishers, otters), decomposers (fungi, bacteria); nutrients recycled from dead material.',
        'Restoration created new wetland habitats, cleaned the river and increased biodiversity, showing how changes to one component affect the whole ecosystem.',
      ],
      more: [
        ['Exam-style question', [
          'Using a small-scale UK ecosystem you have studied, explain how its parts depend on each other. [4 marks]',
          '✓ Reeds and water plants are producers, providing food and shelter for insects (1+1)',
          '✓ Fish eat insects, and kingfishers and herons eat fish (1)',
          '✓ Decomposers break down dead reeds, returning nutrients to the water and soil for new plants (1)',
        ]],
        ['Common mistakes', [
          'Writing about a large biome when asked for a small-scale UK ecosystem.',
        ]],
      ],
      figs: [
        ['', 'g-foodweb', 'Feeding links in a freshwater ecosystem.'],
      ],
      g9: 'Show interdependence: if water quality falls, insects decline, and so do the fish and birds that feed on them. Add the specific details from your class notes.',
    },

    /* ---- Tropical rainforests ---- */
    'Rainforest characteristics': {
      s: 'The most biodiverse ecosystem on Earth.',
      p: [
        '<b>Climate:</b> hot (about 27°C) and wet (over 2,000 mm of rain a year), with little seasonal change.',
        '<b>Emergent layer:</b> the tallest trees that stick out above the canopy.',
        '<b>Canopy:</b> a dense layer of treetops that blocks most sunlight.',
        '<b>Understorey:</b> young trees and shrubs in low light.',
        '<b>Forest floor:</b> dark, with leaf litter that decomposes quickly.',
        '<b>Soil:</b> nutrient-poor, because heavy rain washes nutrients away (leaching).',
        '<b>Biodiversity:</b> very high: a huge variety of plants and animals.',
        'Soils: thin, nutrient-poor latosols, because heavy rain leaches nutrients and nutrients are quickly taken up by plants.',
        'Layers: emergents (up to 50 m), canopy, under-canopy, shrub layer and forest floor.',
        'Interdependence: plants, animals, soil, climate, water and people depend on each other; high biodiversity.',
        'Issues: deforestation threatens biodiversity, and rainforests store large amounts of carbon.',
        '<b>Nutrient cycle:</b> most nutrients are stored in the plants (biomass), not the soil; leaf litter rots fast in the heat and the nutrients are quickly taken up again. Clear the forest and the nutrient store goes with it.',
        '<b>Daily weather:</b> hot, sunny mornings; air rises, clouds build, and heavy convectional rain falls in the afternoon.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why tropical rainforest soils are infertile. [3 marks]',
          '✓ Heavy rainfall washes nutrients deep into the soil, out of reach of plants (leaching) (1)',
          '✓ Most nutrients are stored in the vegetation, not the soil (1)',
          '✓ Leaf litter decomposes very quickly and nutrients are taken up straight away by plants, so few build up in the soil (1)',
        ]],
        ['Common mistakes', [
          'Saying rainforest soils are rich because the plants grow so well: the soil is poor; the nutrients are in the plants.',
        ]],
      ],
      figs: [
        ['', 'g-rf-layers', 'The layers of a tropical rainforest.'],
        ['', 'g-nutrient', 'The rainforest nutrient cycle: most nutrients are in the biomass.'],
        ['', 'g-climate-graph', 'A climate graph for a rainforest: hot and wet all year.'],
      ],
      g9: 'Rainforests have high temperatures (about 27 °C) and high rainfall all year; most nutrients are in the biomass, not the soil, so clearing the forest quickly leads to infertile soils.',
    },
    'Rainforest adaptations': {
      s: 'How plants and animals survive.',
      p: [
        '<b>Drip tips:</b> pointed leaves let rain run off quickly.',
        '<b>Buttress roots:</b> large roots support tall trees in shallow soil.',
        '<b>Lianas:</b> woody vines that climb trees to reach sunlight.',
        '<b>Epiphytes:</b> plants that grow on other plants to reach light.',
        '<b>Camouflage:</b> animals such as sloths blend in to avoid predators.',
        '<b>Strong limbs:</b> monkeys and orangutans climb and swing through the canopy.',
        'Plants: drip tips shed water; buttress roots support tall trees in shallow soil; lianas climb to the light; epiphytes grow on other plants to reach light.',
        'Animals: camouflage (chameleons), climbing (spider monkeys with prehensile tails), nocturnal behaviour, specialised diets.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how plants have adapted to the physical conditions in tropical rainforests. [4 marks]',
          '✓ Drip tips let heavy rain run off quickly (1), so the leaf does not rot or grow algae (1)',
          '✓ Buttress roots support tall trees (1) in the shallow, nutrient-poor soil (1)',
          '✓ Lianas and epiphytes grow up or on other plants (1) to reach sunlight above the dark forest floor (1)',
        ]],
        ['Common mistakes', [
          'Naming an adaptation without explaining what problem it solves: the mark is for the “so that”.',
        ]],
      ],
      figs: [
        ['', 'g-rf-layers', 'Each layer has its own adaptations.'],
      ],
      g9: 'Link each adaptation to the environment: drip tips shed heavy rain, buttress roots support tall trees in shallow soil, lianas climb to reach light.',
    },
    'Deforestation in Malaysia': {
      s: 'Malaysia has lost forest quickly, mainly for farming and logging.',
      p: [
        '<b>Palm oil:</b> the main cause; Malaysia is one of the world’s biggest producers.',
        '<b>Logging:</b> valuable hardwoods are cut for export.',
        '<b>Road building:</b> opens up the forest to more clearance.',
        '<b>Mineral extraction:</b> mining, for example for tin.',
        '<b>Energy:</b> hydroelectric dams flood large areas of forest, such as the Bakun Dam in Sarawak.',
        '<b>Settlement and population growth:</b> land cleared for new homes and farms.',
        '<b>Economic impacts:</b> jobs and export income from palm oil and timber.',
        '<b>Environmental impacts:</b> soil erosion, loss of biodiversity (including orangutan habitat), and more carbon dioxide released.',
      ],
      more: [
        ['More facts and figures', [
          'Malaysia, in South-East Asia, has some of the world’s oldest rainforests; it has lost a large share of its forest since the 1970s, with one of the highest deforestation rates in the world in the 2000s.',
          'Causes: logging (timber is a valuable export), palm oil plantations (Malaysia is one of the world’s largest producers), commercial farming, mineral extraction (tin, copper), road building, population pressure, and energy development: the Bakun Dam in Sarawak flooded about 700 km² of forest.',
          'Impacts: economic development and jobs (palm oil employs hundreds of thousands); but soil erosion, loss of biodiversity, river pollution, displacement of indigenous people, and contribution to climate change.',
        ]],
        ['Exam-style question', [
          'To what extent do the economic benefits of deforestation outweigh the environmental costs? Use a named example. [9 marks + 3 SPaG]',
          '✓ Economic benefits: palm oil and timber exports earn money; hundreds of thousands of jobs; roads and energy (Bakun Dam) support development',
          '✓ Environmental costs: loss of biodiversity and orangutan habitat; soil erosion and polluted rivers; carbon released, adding to climate change',
          '✓ Social costs: indigenous people displaced (e.g. by the Bakun Dam)',
          '✓ Level 3 (7–9): a clear judgement, e.g. short-term benefits for Malaysia v long-term global costs, supported with Malaysia-specific evidence',
        ]],
        ['Common mistakes', [
          'Writing about deforestation in general (or the Amazon) when the question asks for your named example.',
        ]],
      ],
      figs: [
        ['', 'g-malaysia', 'Causes and impacts of deforestation in Malaysia.'],
      ],
      g9: 'Causes include palm oil plantations, logging, mining, road building and settlement. Evaluate economic gains (jobs, exports) against environmental costs (biodiversity loss, soil erosion, climate change).',
    },
    'Value of rainforests': {
      s: 'Why rainforests matter.',
      p: [
        '<b>Biodiversity:</b> home to over half the world’s plant and animal species.',
        '<b>Medicines:</b> many come from rainforest plants.',
        '<b>Carbon store:</b> trees absorb carbon dioxide, reducing climate change.',
        '<b>Water cycle:</b> forests release moisture that forms rain.',
        '<b>Indigenous people:</b> forests are home to many communities.',
        'Goods: timber, food (nuts, fruit), medicines (about a quarter of modern medicines come from rainforest plants), rubber.',
        'Services: absorb CO₂ (carbon sink), produce oxygen, regulate the water cycle, protect soils, home to indigenous people, tourism.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why tropical rainforests are valuable to people and the environment. [4 marks]',
          '✓ Goods such as timber, fruit and nuts, and medicines from plants (1)',
          '✓ They store carbon and absorb CO₂, reducing climate change (1)',
          '✓ They recycle water, releasing moisture that forms rain (1)',
          '✓ Home to indigenous people and over half the world’s species (1)',
        ]],
        ['Common mistakes', [
          'Only listing products: the services (carbon store, water cycle) are often worth more.',
        ]],
      ],
      g9: 'Rainforests provide medicines, food, timber, carbon storage and biodiversity. Their value is both local (people living in the forest) and global.',
    },
    'Managing rainforests sustainably': {
      s: 'Using the forest without destroying it for the future.',
      p: [
        '<b>Selective logging:</b> only some trees are felled, so the forest can recover.',
        '<b>Replanting:</b> new trees replace those cut down.',
        '<b>Conservation and education:</b> protected areas such as national parks.',
        '<b>Ecotourism:</b> small-scale tourism that brings income without damage.',
        '<b>International agreements:</b> controlling the trade in hardwoods.',
        '<b>Debt reduction:</b> some countries’ debts are cancelled in return for protecting forest.',
        'Selective logging and replanting (only mature trees felled); conservation and national parks; ecotourism; international agreements (FSC certification of timber, CITES); debt reduction (debt-for-nature swaps); education.',
      ],
      more: [
        ['Exam-style question', [
          'Evaluate strategies used to manage tropical rainforests sustainably. [6 marks]',
          '✓ Selective logging keeps the forest cover and lets it recover, but is hard to police',
          '✓ Ecotourism brings income to local people without clearing land, but only small numbers of visitors and can still cause damage',
          '✓ International agreements and FSC certification limit illegal timber, but rely on consumers and enforcement',
          '✓ Debt-for-nature swaps protect forest in return for cancelling debt, but cover small areas',
          '✓ Level 3: strengths and weaknesses, with a judgement',
        ]],
        ['Common mistakes', [
          'Describing conservation (keeping it untouched) when asked about sustainable use: sustainable management lets people use the forest without destroying it.',
        ]],
      ],
      figs: [
        ['', 'g-rf-manage', 'Ways to manage rainforests sustainably.'],
      ],
      g9: 'Selective logging, replanting, conservation, ecotourism, international agreements and debt reduction. Evaluate which methods balance development with conservation.',
    },

    /* ---- Cold environments ---- */
    'Cold environment characteristics': {
      s: 'Polar and tundra environments.',
      p: [
        '<b>Polar:</b> around the poles: extremely cold, with ice sheets.',
        '<b>Tundra:</b> on the edges of polar areas: very cold, with low plants.',
        '<b>Permafrost:</b> ground that stays frozen all year.',
        '<b>Active layer:</b> the top layer of soil that thaws in summer.',
        '<b>Low biodiversity:</b> few species can survive.',
        '<b>Polar night:</b> weeks of darkness in winter.',
        'Polar (very cold, dry, ice-covered: Antarctica) and tundra (long cold winters, short summers, permafrost, low-growing plants: northern Canada, Alaska, Svalbard).',
        'Permafrost: ground frozen for at least two years; the top active layer thaws in summer.',
        'Low biodiversity, slow growth and slow decomposition make these environments fragile.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the climate of tundra areas. [2 marks]',
          '✓ Long, very cold winters, often below −20 °C (1)',
          '✓ Short, cool summers just above freezing, and low precipitation (1)',
          'Explain why cold environments are fragile. [3 marks]',
          '✓ Plants grow very slowly in the cold and short summer (1), so damage takes a long time to recover (1)',
          '✓ Decomposition is slow, so soils are thin and poor (1); food webs are simple, so losing one species affects the rest (1)',
        ]],
        ['Common mistakes', [
          'Confusing polar (ice-covered, like Antarctica) with tundra (frozen ground with low plants, like northern Canada).',
        ]],
      ],
      figs: [
        ['', 'g-permafrost', 'Permafrost and the active layer.'],
      ],
      g9: 'Polar and tundra environments have very low temperatures, low precipitation, permafrost and limited plant growth.',
    },
    'Cold environment adaptations': {
      s: 'How plants and animals survive.',
      p: [
        '<b>Low-growing plants:</b> stay out of the wind and are protected by snow.',
        '<b>Short growing season:</b> plants grow, flower and seed quickly in summer.',
        '<b>Thick fur and fat:</b> keep animals such as polar bears warm.',
        '<b>White fur:</b> camouflage in snow, as for Arctic foxes.',
        '<b>Migration and hibernation:</b> animals leave or sleep through the harsh winter.',
        'Plants: low-growing to avoid wind; shallow roots above the permafrost; small leaves to reduce water loss; dark colours to absorb heat; short life cycles in the brief summer.',
        'Animals: thick fur and fat (polar bears, Arctic foxes), white camouflage, small ears to reduce heat loss, migration (caribou) and hibernation.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how animals are adapted to cold environments. [4 marks]',
          '✓ Thick fur and a layer of fat (1) insulate against heat loss (1), e.g. polar bears',
          '✓ White fur provides camouflage in snow (1) for hunting or hiding, e.g. Arctic foxes (1)',
          '✓ Some migrate, e.g. caribou, or hibernate to avoid the harshest winter (1)',
        ]],
        ['Common mistakes', [
          'Writing adaptations for plants when the question asks about animals, or the other way round.',
        ]],
      ],
      figs: [
        ['', 'g-cold-adapt', 'How plants and animals cope with the cold.'],
      ],
      g9: 'Plants grow low to the ground and have short life cycles; animals have thick fur, fat layers and small ears.',
    },
    'Svalbard': {
      s: 'A group of Norwegian islands in the Arctic: opportunities and challenges.',
      p: [
        '<b>Location:</b> a Norwegian archipelago in the Arctic Ocean, between Norway and the North Pole.',
        '<b>Main settlement:</b> Longyearbyen.',
        '<b>Mining:</b> coal mining built the settlements, but has largely closed down.',
        '<b>Tourism:</b> cruises, glaciers, the Northern Lights and wildlife such as polar bears.',
        '<b>Research:</b> scientists study the Arctic; the Svalbard Global Seed Vault stores seeds from around the world.',
        '<b>Fishing:</b> rich Arctic waters.',
        '<b>Extreme cold:</b> very low temperatures and months of polar night.',
        '<b>Inaccessibility:</b> reached only by plane or ship; no roads between settlements.',
        '<b>Permafrost:</b> buildings are built on stilts so their heat doesn’t melt the ground.',
        '<b>Polar bears:</b> people must carry protection outside settlements.',
      ],
      more: [
        ['More facts and figures', [
          'Svalbard is a Norwegian archipelago at about 78° north in the Arctic Ocean; about 60% is covered by glaciers.',
          'Population about 2,500–3,000, mostly in Longyearbyen.',
          'Opportunities: coal mining (historically the main industry, now being phased out), tourism (cruise ships, wildlife and Northern Lights), scientific research (the Svalbard Global Seed Vault), fishing.',
          'Challenges: extreme cold, darkness for four months of winter, inaccessibility, building on permafrost (buildings on stilts so heat doesn’t melt it), polar bears.',
        ]],
        ['Exam-style question', [
          'Using a named example, explain the challenges of developing a cold environment. [6 marks]',
          '✓ Extreme cold and four months of polar night make outdoor work and building difficult',
          '✓ Inaccessibility: no roads between settlements; reached only by plane or ship, so supplies are expensive',
          '✓ Permafrost: buildings and pipes must be raised on stilts so their heat does not melt the ground and cause subsidence',
          '✓ Polar bears: people must carry protection outside settlements',
          '✓ Level 3: Svalbard-specific detail (Longyearbyen, the Seed Vault, mine closures) explained',
        ]],
        ['Common mistakes', [
          'Forgetting the opportunities: questions often ask for both opportunities and challenges.',
        ]],
      ],
      figs: [
        ['', 'g-svalbard', 'Svalbard: opportunities and challenges.'],
        ['', 'g-permafrost', 'Why buildings on permafrost are raised on stilts.'],
      ],
      g9: 'Svalbard shows both opportunities (mining, tourism, research, fishing) and challenges (extreme cold, inaccessibility, providing buildings and infrastructure on permafrost).',
    },
    'Value and threats': {
      s: 'Why cold environments matter and what endangers them.',
      p: [
        '<b>Value:</b> unique wildlife, scientific research, and wilderness areas.',
        '<b>Fragile:</b> plants grow slowly, so damage lasts a long time.',
        '<b>Threats:</b> climate change, oil and gas extraction, mining, fishing and tourism.',
        'Value: wilderness areas with unique ecosystems; scientific research (ice cores); resources (oil, gas, minerals, fish); tourism; indigenous cultures.',
        'Threats: oil spills, mining, tourism pressure, climate change melting permafrost and sea ice.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why cold environments are at risk from economic development. [4 marks]',
          '✓ Oil and gas extraction can cause spills that are slow to clean up in the cold (1+1)',
          '✓ Mining and building damage fragile plants that take decades to regrow (1+1)',
          '✓ Tourism brings pollution and disturbs wildlife (1); climate change melts permafrost and sea ice (1)',
        ]],
        ['Common mistakes', [
          'Forgetting that the value of cold environments includes wilderness and science, not just resources.',
        ]],
      ],
      g9: 'Cold environments are fragile because growth is slow, so damage takes a long time to recover. Climate change threatens them most.',
    },
    'Managing cold environments': {
      s: 'Balancing development and conservation.',
      p: [
        '<b>Technology:</b> building on stilts, pipelines raised above permafrost.',
        '<b>Government:</b> laws limiting development and protecting wildlife.',
        '<b>International agreements:</b> the Antarctic Treaty bans mining and protects Antarctica for science.',
        '<b>Conservation groups:</b> campaign and monitor wildlife.',
        'Strategies: international agreements (the Antarctic Treaty bans mining and military activity), conservation groups (WWF), government controls on development, use of technology (raised pipelines such as the Trans-Alaska pipeline, built on stilts so warm oil doesn’t melt permafrost and wildlife can pass), careful tourism management.',
      ],
      more: [
        ['Exam-style question', [
          'Assess how successful strategies are in balancing development and conservation in cold environments. [6 marks]',
          '✓ Technology: raised pipelines (Trans-Alaska) protect permafrost and let caribou pass, but spills still happen',
          '✓ International agreements: the Antarctic Treaty has kept Antarctica free of mining, but there is no equivalent for the Arctic',
          '✓ Government controls and conservation groups protect wildlife, but depend on funding and enforcement',
          '✓ Level 3: a judgement on how well each balances the two aims',
        ]],
        ['Common mistakes', [
          'Mixing up the Arctic and the Antarctic: the Antarctic Treaty only covers Antarctica.',
        ]],
      ],
      figs: [
        ['', 'g-permafrost', 'Building on permafrost.'],
      ],
      g9: 'Management balances economic development and conservation through international agreements, controlled tourism and government regulation.',
    },
  });

  /* ============ Paper 1C: Coastal landscapes ============ */
  add('gcoast', {

    /* ---- Coastal processes ---- */
    'Waves': {
      s: 'Waves are formed by wind blowing over the sea.',
      p: [
        '<b>Fetch:</b> the distance the wind blows over open water; a longer fetch makes bigger waves.',
        '<b>Constructive waves:</b> low and gentle; strong swash and weak backwash, so they build beaches.',
        '<b>Destructive waves:</b> tall and steep; weak swash and strong backwash, so they erode beaches.',
        '<b>Swash:</b> water moving up the beach.',
        '<b>Backwash:</b> water moving back down the beach.',
        'Waves are formed by wind blowing over the sea; their size depends on wind strength, duration and the fetch (distance of open water the wind blows over).',
        '<b>Prevailing wind:</b> the most common wind direction; in the UK it is from the south-west, across the long fetch of the Atlantic, which is why south-west England gets big waves.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the differences between constructive and destructive waves. [4 marks]',
          '✓ Constructive waves are low with a long wavelength; destructive waves are tall and steep (1)',
          '✓ Constructive waves have a strong swash and weak backwash (1), so they deposit material and build up beaches (1)',
          '✓ Destructive waves have a weak swash and strong backwash (1), so they drag material away and erode the beach (1)',
          '✓ Destructive waves break more often (about 10–14 a minute) than constructive ones (about 6–9) (1)',
        ]],
        ['Common mistakes', [
          'Swapping swash and backwash: swash goes up the beach, backwash comes back down.',
        ]],
      ],
      figs: [
        ['', 'g-waves', 'Constructive and destructive waves.'],
      ],
      g9: 'Constructive waves have a strong swash and weak backwash, building beaches; destructive waves have a strong backwash and remove material. Link the wave type to the landforms it creates.',
    },
    'Weathering and mass movement': {
      s: 'Processes that break down and move cliff material.',
      p: [
        '<b>Mechanical weathering:</b> breaking rock without changing it, such as freeze-thaw.',
        '<b>Freeze-thaw:</b> water in cracks freezes and expands, widening the crack.',
        '<b>Chemical weathering:</b> rock is broken down by a chemical change, such as rainwater dissolving limestone.',
        '<b>Mass movement:</b> material moving downslope due to gravity.',
        '<b>Sliding:</b> material moves down in a straight line.',
        '<b>Slumping:</b> saturated material moves down a curved surface.',
        '<b>Rockfall:</b> rock breaks off a cliff face.',
        'Mechanical weathering: freeze-thaw breaks rock when water in cracks freezes and expands. Chemical weathering: e.g. carbonation of limestone by weak acid in rainwater.',
        'Mass movement: sliding (landslides), slumping (rotational slips, common on clay cliffs when saturated), rockfalls.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how weathering and mass movement cause cliffs to retreat. [4 marks]',
          '✓ Freeze-thaw: water in cracks freezes and expands by about 9%, widening cracks until rock breaks off (1+1)',
          '✓ Rain soaks into clay cliffs, making them heavy and weak (1), so they slump down a curved surface (1)',
          '✓ Rockfalls happen when undercut or weathered rock breaks away from the cliff face (1)',
        ]],
        ['Common mistakes', [
          'Calling weathering erosion: weathering breaks rock down in place; erosion is wearing away by moving water, ice or wind.',
        ]],
      ],
      g9: 'Mechanical (freeze-thaw), chemical (carbonation) and biological weathering weaken cliffs; mass movement (slumping, sliding, rockfalls) moves material down slope.',
    },
    'Erosion, transport and deposition': {
      s: 'How the sea shapes the coast.',
      p: [
        '<b>Hydraulic action:</b> waves force air and water into cracks, breaking rock apart.',
        '<b>Abrasion:</b> rocks thrown by waves scrape the cliff.',
        '<b>Attrition:</b> rocks knock together and become smaller and rounder.',
        '<b>Solution:</b> seawater dissolves some rocks, such as chalk.',
        '<b>Longshore drift:</b> waves move sediment along the coast, following the direction of the wind.',
        '<b>Traction:</b> large boulders rolled along the seabed.',
        '<b>Saltation:</b> pebbles bounced along.',
        '<b>Suspension:</b> fine material carried in the water.',
        '<b>Deposition:</b> material is dropped when waves lose energy, as in sheltered bays.',
        'Erosion: hydraulic action (force of water and compressed air in cracks), abrasion (rocks thrown at the cliff), attrition (rocks knock together and become smaller and rounder).',
        'Transport: solution, suspension, saltation, traction; longshore drift moves sediment along the coast in the direction of the prevailing wind (swash at an angle, backwash straight down).',
        'Deposition happens when the sea loses energy, in sheltered bays or where waves are constructive.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how longshore drift moves material along a coastline. [4 marks]',
          '✓ The prevailing wind makes waves approach the beach at an angle (1)',
          '✓ The swash carries material up the beach at that angle (1)',
          '✓ The backwash pulls it straight back down the beach, at right angles, because of gravity (1)',
          '✓ This zigzag movement is repeated, moving material along the coast (1)',
        ]],
        ['Common mistakes', [
          'Saying the backwash also moves at an angle: it goes straight down the beach, under gravity.',
          'Muddling abrasion (rocks thrown against the cliff) with attrition (rocks knocking each other).',
        ]],
      ],
      figs: [
        ['', 'g-lsd', 'How longshore drift moves sediment along the coast.'],
      ],
      g9: 'Erosion processes: hydraulic power, abrasion, attrition and solution. Transport: traction, saltation, suspension and solution. Longshore drift moves material along the coast in the direction of the prevailing wind.',
    },

    /* ---- Coastal landforms ---- */
    'Landforms of erosion': {
      s: 'Features carved by the sea.',
      p: [
        '<b>Headlands and bays:</b> form where bands of hard and soft rock meet the coast; soft rock erodes faster into bays.',
        '<b>Wave-cut notch:</b> erosion at the base of a cliff between high and low tide.',
        '<b>Wave-cut platform:</b> a flat rocky area left as the cliff retreats.',
        '<b>Cave, arch, stack, stump:</b> a crack in a headland widens into a cave, erodes through to an arch, the arch collapses leaving a stack, which erodes to a stump.',
        'Cave → arch → stack → stump: waves erode a crack in a headland into a cave; caves on both sides break through to form an arch; the roof collapses leaving a stack, which erodes into a stump.',
        'Wave-cut platforms: erosion between high and low tide forms a notch; the cliff above collapses; repeated, the cliff retreats, leaving a rocky platform.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the formation of a stack. You may use a diagram. [6 marks]',
          '✓ Hydraulic action and abrasion widen a crack (a line of weakness) in a headland',
          '✓ The crack becomes a cave; continued erosion breaks through the headland to form an arch',
          '✓ The base of the arch is eroded, and weathering (freeze-thaw) weakens the roof',
          '✓ The roof collapses under gravity, leaving an isolated pillar of rock: a stack',
          '✓ Level 3: a clear sequence, with named processes linked to each stage; a labelled diagram can earn marks',
          'Explain how a wave-cut platform forms. [4 marks]',
          '✓ Destructive waves erode the base of the cliff between high and low tide (1), forming a wave-cut notch (1)',
          '✓ The cliff above is undercut and collapses (1)',
          '✓ This repeats and the cliff retreats, leaving a flat, rocky platform exposed at low tide (1)',
        ]],
        ['Common mistakes', [
          'Naming processes without saying where they act, e.g. “abrasion makes a cave”: say what is being worn away, and how.',
          'Leaving out the stump: a stack is eroded further into a stump.',
        ]],
      ],
      figs: [
        ['', 'g-cave-stack', 'From crack to cave, arch, stack and stump.'],
        ['', 'g-wavecut', 'How a wave-cut platform forms.'],
      ],
      g9: 'Explain landforms as sequences: headlands and bays form from alternating hard and soft rock; caves, arches, stacks and stumps form from the erosion of a headland.',
    },
    'Landforms of deposition': {
      s: 'Features built by the sea.',
      p: [
        '<b>Beach:</b> sand and shingle deposited by constructive waves.',
        '<b>Sand dunes:</b> sand blown inland and trapped by vegetation such as marram grass.',
        '<b>Spit:</b> a long ridge of sand formed by longshore drift where the coast changes direction.',
        '<b>Bar:</b> a spit that grows across a bay, trapping a lagoon behind it.',
        'Beaches: sand (gently sloping) and shingle (steeper).',
        'Sand dunes form where sand is blown inland and trapped by vegetation (marram grass), developing from embryo to mature dunes.',
        'Spits: longshore drift carries sediment past a bend in the coastline; it builds out into the sea; the end curves (recurved) when the wind changes; a salt marsh forms behind it.',
        'Bars: a spit grows across a bay, cutting off a lagoon.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the formation of a spit. [4 marks]',
          '✓ Longshore drift moves sediment along the coast (1)',
          '✓ Where the coastline changes direction, material is deposited into the sea in more sheltered water (1)',
          '✓ It builds up into a long ridge sticking out into the sea (1)',
          '✓ A change in wind direction curves the end (a recurved end) (1); salt marsh forms in the sheltered water behind (1)',
        ]],
        ['Common mistakes', [
          'Mixing up a spit (joined to the land at one end) and a bar (joins two headlands, trapping a lagoon).',
        ]],
      ],
      figs: [
        ['', 'g-spit', 'How a spit forms.'],
      ],
      g9: 'Beaches, spits and bars form where waves lose energy. Spits form when longshore drift carries material past a change in the coastline.',
    },

    /* ---- Managing coasts ---- */
    'Hard engineering': {
      s: 'Man-made structures to control the sea.',
      p: [
        '<b>Sea wall:</b> a concrete wall that reflects waves; effective but expensive.',
        '<b>Rock armour:</b> large boulders at the foot of a cliff that absorb wave energy.',
        '<b>Gabions:</b> wire cages of rocks that absorb wave energy; cheap but unattractive.',
        '<b>Groynes:</b> wooden or rock barriers that trap sediment moving by longshore drift; can starve beaches further along of sand.',
        'Sea walls: concrete walls that reflect waves; effective but expensive (about £10,000 per metre) and can increase erosion at the base.',
        'Groynes: wooden or rock barriers that trap sediment moved by longshore drift, building a wider beach; but starve beaches further down the coast.',
        'Rock armour (rip-rap): large boulders absorb wave energy; relatively cheap but can look out of place.',
        'Gabions: wire cages of rocks; cheap but ugly and short-lived.',
      ],
      more: [
        ['Exam-style question', [
          'Evaluate the use of hard engineering to protect coastlines. [6 marks]',
          '✓ Sea walls are very effective at stopping erosion and protect promenades, but cost about £10,000 or more per metre and reflect waves, scouring the beach',
          '✓ Groynes build a wider beach, which absorbs wave energy and attracts tourists, but starve beaches further along of sediment',
          '✓ Rock armour is cheaper and absorbs energy, but looks out of place and can be dangerous to climb on',
          '✓ Level 3: costs and benefits weighed, with a judgement (e.g. worth it only where valuable property is at risk)',
        ]],
        ['Common mistakes', [
          'Saying groynes stop longshore drift altogether: they trap some sediment on one side; the beach downdrift loses sediment.',
        ]],
      ],
      figs: [
        ['', 'g-coast-mgmt', 'Hard and soft engineering at the coast.'],
      ],
      g9: 'Sea walls, groynes, rock armour and gabions are effective but expensive and can cause problems further along the coast (terminal groyne syndrome).',
    },
    'Soft engineering': {
      s: 'Working with natural processes.',
      p: [
        '<b>Beach nourishment:</b> adding sand or shingle to a beach.',
        '<b>Beach reprofiling:</b> reshaping the beach using existing material.',
        '<b>Dune regeneration:</b> planting marram grass and fencing off dunes to stabilise them.',
        'Beach nourishment (replenishment): adding sand or shingle to make the beach wider, absorbing wave energy; looks natural but must be repeated.',
        'Beach reprofiling: moving sediment from the lower to the upper beach.',
        'Dune regeneration: planting marram grass, fencing off areas, creating boardwalks.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how soft engineering can protect a coastline. [4 marks]',
          '✓ Beach nourishment adds sand or shingle, making a wider beach (1) that absorbs wave energy before it reaches the cliff (1)',
          '✓ Dune regeneration: planting marram grass binds the sand (1), so the dunes act as a natural barrier against the sea (1)',
          '✓ It looks natural and supports tourism and wildlife (1), but needs repeating (1)',
        ]],
        ['Common mistakes', [
          'Saying soft engineering is cheap in every case: beach nourishment has to be repeated, so it costs a lot over time.',
        ]],
      ],
      figs: [
        ['', 'g-coast-mgmt', 'Hard and soft engineering at the coast.'],
      ],
      g9: 'Beach nourishment, dune regeneration and managed retreat work with nature and are cheaper, but need regular maintenance.',
    },
    'Managed retreat': {
      s: 'Letting the sea flood low-value land.',
      p: [
        '<b>Managed retreat:</b> allowing the coast to erode or flood naturally where land is of low value.',
        'Creates salt marsh habitats that absorb wave energy.',
        'Cheap, but landowners lose land and may not be compensated.',
        'Allowing the sea to flood low-value land, creating salt marshes that absorb wave energy and provide habitats.',
        'Example: the Medmerry managed realignment scheme in West Sussex (2013), the UK’s largest at the time, creating new intertidal habitat while protecting homes behind new embankments.',
        'Shoreline Management Plans decide whether to “hold the line”, “advance the line”, carry out “managed realignment” or take “no active intervention”.',
      ],
      more: [
        ['Exam-style question', [
          'Assess the advantages and disadvantages of managed retreat. [4 marks]',
          '✓ Advantage: cheap compared with building and maintaining defences (1)',
          '✓ Advantage: creates salt marsh, which absorbs wave energy and gives habitats for birds (1)',
          '✓ Disadvantage: farmers and landowners lose land, often with little compensation (1)',
          '✓ Disadvantage: only suitable where land is low value, not where homes are at risk (1)',
        ]],
        ['Common mistakes', [
          'Thinking managed retreat means doing nothing: it is planned, often with new embankments built further inland.',
        ]],
      ],
      figs: [
        ['', 'g-coast-mgmt', 'Managed retreat compared with other strategies.'],
      ],
      g9: 'Choosing an approach is about costs and benefits: expensive defences protect towns, while managed retreat suits farmland.',
    },

    /* ---- Case studies ---- */
    'Coastal landforms: the Dorset coast': {
      s: 'A named UK coastline with landforms of erosion and deposition: the Isle of Purbeck, Dorset (Jurassic Coast).',
      p: [
        '<b>Location:</b> the Isle of Purbeck on the Jurassic Coast, a World Heritage Site in Dorset.',
        '<b>Discordant coast:</b> bands of chalk, clay and limestone meet the coast at right angles, forming headlands (Ballard Point, Durlston Head) and bays (Swanage Bay in soft clay, Studland Bay).',
        '<b>Erosional landforms:</b> Old Harry Rocks is a chalk stack and stump at Handfast Point; Durdle Door is a limestone arch.',
        '<b>Concordant coast:</b> further west, Lulworth Cove formed where the sea broke through hard limestone and eroded the softer clay behind.',
        '<b>Depositional landforms:</b> Studland Bay has sand dunes, and Swanage Bay has a sandy beach.',
      ],
      more: [
        ['Exam-style question', [
          'Using a named example, describe the landforms of erosion and deposition on a section of UK coastline. [6 marks]',
          '✓ Erosion: headlands (Ballard Point, Durlston Head) in hard chalk and limestone; Swanage Bay in soft clay',
          '✓ Old Harry Rocks: a chalk stack and stump at Handfast Point; Durdle Door: a limestone arch',
          '✓ Lulworth Cove: a cove formed where the sea broke through hard limestone into soft clay',
          '✓ Deposition: Studland Bay’s beach and sand dunes; Swanage Bay’s sandy beach',
          '✓ Level 3: landforms named, located and linked to rock type',
        ]],
        ['Common mistakes', [
          'Saying Durdle Door is chalk: it is limestone. Old Harry Rocks are chalk.',
        ]],
      ],
      figs: [
        ['', 'g-dorset', 'The Isle of Purbeck, Dorset: rock bands and landforms.'],
      ],
      g9: 'Name a specific landform, say which rock it is in, and explain the process that formed it. That earns more marks than a general description.',
    },
    'Coastal management: Lyme Regis': {
      s: 'A coastal management scheme in Dorset that protects the town from erosion and landslides.',
      p: [
        '<b>Location:</b> Lyme Regis, a small town on the Dorset coast with about 3,500 residents and many tourists.',
        '<b>Problem:</b> weak clay and limestone cliffs, landslides and erosion threatened homes, roads and the seafront.',
        '<b>Scheme:</b> a multi-phase Environmental Improvement Scheme run by the council and Environment Agency since the 1990s.',
        '<b>Hard engineering:</b> new sea walls and promenades, rock armour and a rock revetment.',
        '<b>Soft engineering:</b> beach nourishment with sand and shingle; a wider beach for tourists.',
        '<b>Slope stabilisation:</b> drainage and soil nails to stop landslides.',
        '<b>Phase IV:</b> a new 390 m sea wall completed in 2015 at a cost of about £20 million.',
      ],
      more: [
        ['Evaluation', [
          'Benefits: homes and businesses protected; the beach attracts more tourists; better access to the seafront.',
          'Problems: very expensive; some people felt the hard engineering looked unnatural; it can affect sediment supply further along the coast.',
        ]],
        ['Exam-style question', [
          'Using a named example, evaluate a coastal management scheme. [6 marks]',
          '✓ Why needed: weak cliffs, landslides and erosion threatened homes, roads and the seafront',
          '✓ What was done: sea walls, rock armour, beach nourishment, and drainage and soil nails to stabilise the slopes',
          '✓ Benefits: homes protected; wider beach brought more tourists; better seafront access',
          '✓ Problems: about £20 million for Phase IV alone; hard engineering looks unnatural; can reduce sediment further along the coast',
          '✓ Level 3: a judgement, supported by specific evidence from Lyme Regis',
        ]],
        ['Common mistakes', [
          'Writing only what was built: evaluate means saying how well it worked, with evidence.',
        ]],
      ],
      figs: [
        ['', 'g-coast-mgmt', 'The kinds of defences used at Lyme Regis.'],
      ],
      g9: 'Lyme Regis used a mix of hard and soft engineering to protect the town and its tourist economy. Evaluate the costs, benefits and any problems caused elsewhere.',
    },
  }, { 'Case studies': ['Coastal landforms: the Dorset coast', 'Coastal management: Lyme Regis'] });

  /* ============ Paper 1C: River landscapes ============ */
  add('griver', {

    /* ---- River processes ---- */
    'River profiles': {
      s: 'How a river changes from source to mouth.',
      p: [
        '<b>Long profile:</b> shows the gradient from source to mouth; steep in the upper course, gentle near the mouth.',
        '<b>Cross profile:</b> a slice across the valley.',
        '<b>Upper course:</b> narrow, steep V-shaped valley.',
        '<b>Lower course:</b> wide, flat valley with a floodplain.',
        'Long profile: steep in the upper course, getting gentler towards the mouth. Cross profile: a narrow, steep V-shaped valley in the upper course; wider and flatter downstream with a wide floodplain in the lower course.',
        '<b>Source:</b> where the river starts. <b>Mouth:</b> where it meets the sea. <b>Tributary:</b> a smaller river that joins a bigger one. <b>Confluence:</b> where two rivers meet. <b>Watershed:</b> the boundary of a drainage basin.',
        'Downstream, the gradient gets gentler, but the river gets wider, deeper and carries more water (discharge rises).',
      ],
      more: [
        ['Exam-style question', [
          'Describe how the long profile and cross profile of a river change downstream. [4 marks]',
          '✓ The long profile is steep near the source (1) and becomes gentler towards the mouth (1)',
          '✓ In the upper course the valley cross profile is a narrow, steep-sided V shape (1)',
          '✓ In the lower course it is wide and flat, with a floodplain (1)',
        ]],
        ['Common mistakes', [
          'Saying the river flows fastest in the upper course: it often flows faster downstream, where the channel is smoother and deeper, despite the gentler gradient.',
        ]],
      ],
      figs: [
        ['', 'g-long-profile', 'How a river changes from source to mouth.'],
      ],
      g9: 'The long profile shows the gradient decreasing downstream; the cross profile changes from a narrow V-shape upstream to a wide, flat valley downstream.',
    },
    'River processes': {
      s: 'Erosion, transport and deposition in rivers.',
      p: [
        '<b>Vertical erosion:</b> deepens the channel, mainly in the upper course.',
        '<b>Lateral erosion:</b> widens the channel, mainly in the middle and lower course.',
        '<b>Hydraulic action:</b> the force of water breaks rock from the bed and banks.',
        '<b>Abrasion:</b> stones carried by the river scrape the bed and banks.',
        '<b>Attrition:</b> stones knock into each other and become smaller and rounder.',
        '<b>Solution:</b> water dissolves some rocks, such as limestone.',
        '<b>Traction, saltation, suspension, solution:</b> the four ways a river transports material.',
        '<b>Deposition:</b> happens when the river loses energy, for example on the inside of a bend.',
        'Erosion: hydraulic action, abrasion, attrition and solution (dissolving soluble rock). Vertical erosion deepens the channel in the upper course; lateral erosion widens it further downstream.',
        'Deposition happens when the river loses energy: on the inside of meanders, on floodplains during floods, and at the mouth.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the processes of river erosion. [4 marks]',
          '✓ Hydraulic action: the force of the water breaks rock from the bed and banks (1)',
          '✓ Abrasion: stones carried by the river scrape the bed and banks (1)',
          '✓ Attrition: stones knock into each other and become smaller and rounder (1)',
          '✓ Solution: soluble rock such as limestone is dissolved (1)',
        ]],
        ['Common mistakes', [
          'Mixing up attrition and abrasion: attrition wears the load down; abrasion wears the bed and banks.',
        ]],
      ],
      g9: 'Vertical erosion dominates in the upper course; lateral erosion in the middle and lower course. Deposition happens where the river loses energy.',
    },

    /* ---- River landforms ---- */
    'Upper course landforms': {
      s: 'Erosion features in the steep upper course.',
      p: [
        '<b>Interlocking spurs:</b> the river winds around hard rock, creating ridges that interlock.',
        '<b>Waterfall:</b> forms where hard rock lies over soft rock; the soft rock erodes, leaving an overhang that collapses.',
        '<b>Plunge pool:</b> a deep pool at the base of a waterfall.',
        '<b>Gorge:</b> a steep-sided valley left as a waterfall retreats upstream.',
        'Interlocking spurs: the river winds around areas of hard rock, eroding vertically.',
        'Waterfalls form where hard rock lies on top of softer rock: the soft rock erodes faster, undercutting the hard rock and forming an overhang, which collapses; a plunge pool forms below and the waterfall retreats upstream, leaving a gorge.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how a waterfall and gorge form. [6 marks]',
          '✓ A waterfall forms where a band of hard rock lies over softer rock',
          '✓ The soft rock is eroded faster by hydraulic action and abrasion, undercutting the hard rock and leaving an overhang',
          '✓ The overhang collapses under its own weight; the fallen rocks swirl in the plunge pool, deepening it by abrasion',
          '✓ This repeats, so the waterfall retreats upstream, leaving a steep-sided gorge',
          '✓ Level 3: a clear sequence with processes named; a labelled diagram can help',
        ]],
        ['Common mistakes', [
          'Forgetting to say which rock is hard and which is soft: the hard rock is on top.',
        ]],
      ],
      figs: [
        ['', 'g-waterfall', 'How a waterfall retreats to form a gorge.'],
      ],
      g9: 'Waterfalls form where hard rock overlies soft rock; the soft rock is eroded, undercutting the hard rock until it collapses, forming a gorge as the waterfall retreats.',
    },
    'Middle and lower course landforms': {
      s: 'Erosion and deposition features further downstream.',
      p: [
        '<b>Meander:</b> a bend; fastest flow erodes the outside (river cliff), slower flow deposits on the inside (slip-off slope).',
        '<b>Ox-bow lake:</b> forms when the neck of a meander is cut through, often in a flood, and the old bend is sealed off.',
        '<b>Floodplain:</b> flat land built up by deposits when the river floods.',
        '<b>Levees:</b> raised banks formed when the river floods and drops its heaviest material nearest the channel.',
        '<b>Estuary:</b> the tidal mouth of a river, with mudflats.',
        'Ox-bow lakes: erosion narrows the neck of a meander; during a flood the river cuts through; deposition seals off the old loop.',
        'Floodplains are built up by deposition during floods; levées form because the coarsest sediment is dropped first next to the channel.',
        'Estuaries: tidal river mouths with mudflats and salt marshes.',
      ],
      more: [
        ['Exam-style question', [
          'Explain the formation of an ox-bow lake. [6 marks]',
          '✓ On a meander, the fastest flow is on the outside of the bend, which is eroded (lateral erosion) to form a river cliff; deposition on the inside forms a slip-off slope',
          '✓ Erosion on the outside of two bends narrows the neck of the meander',
          '✓ During a flood, the river cuts through the neck, taking the shortest, straightest route',
          '✓ Deposition seals off the old bend, which becomes an ox-bow lake',
          '✓ Level 3: processes named and the sequence clearly linked',
          'Explain how levees form. [4 marks]',
          '✓ When the river floods it spreads out over the floodplain and loses energy (1)',
          '✓ The heaviest, coarsest material is deposited first, next to the channel (1)',
          '✓ Finer material is carried further across the floodplain (1)',
          '✓ After repeated floods, raised banks (levees) build up along the river (1)',
        ]],
        ['Common mistakes', [
          'Saying the slip-off slope is on the outside of the bend: it is on the inside, where the flow is slowest.',
        ]],
      ],
      figs: [
        ['', 'g-meander', 'Erosion and deposition on a meander.'],
        ['', 'g-oxbow', 'How an ox-bow lake forms.'],
        ['', 'g-levee', 'How levees build up.'],
      ],
      g9: 'Meanders form through erosion on the outside bend and deposition on the inside. Oxbow lakes form when the neck of a meander is cut through during a flood.',
    },

    /* ---- Flooding ---- */
    'Causes of flooding': {
      s: 'Physical and human factors increase flood risk.',
      p: [
        '<b>Heavy or prolonged rain:</b> the ground becomes saturated.',
        '<b>Steep slopes:</b> water runs off quickly.',
        '<b>Impermeable rock:</b> water cannot soak in.',
        '<b>Urbanisation:</b> concrete and tarmac stop water soaking in, and drains carry it quickly to rivers.',
        '<b>Deforestation:</b> fewer trees to intercept rain.',
        'Physical: prolonged rainfall saturating the soil, heavy rainfall, steep slopes, impermeable rock, snowmelt.',
        'Human: urbanisation (impermeable surfaces and drains increase run-off), deforestation (less interception), agriculture.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how physical and human factors can increase the risk of flooding. [6 marks]',
          '✓ Physical: prolonged rain saturates the soil, so more water runs off the surface into the river',
          '✓ Physical: steep slopes and impermeable rock (e.g. clay or granite) make water reach the river quickly',
          '✓ Human: urbanisation replaces soil with tarmac and concrete, and drains carry water straight to rivers',
          '✓ Human: deforestation means less interception, so more rain reaches the ground and runs off',
          '✓ Level 3: both physical and human factors, each linked to faster or greater run-off',
        ]],
        ['Common mistakes', [
          'Writing “more water” without explaining why it reaches the river faster or in greater amounts.',
        ]],
      ],
      g9: 'Physical factors (heavy rainfall, steep slopes, impermeable rock) and human factors (urbanisation, deforestation) increase flood risk.',
    },
    'Flood hydrographs': {
      s: 'A graph of rainfall and river discharge over time.',
      p: [
        '<b>Discharge:</b> the volume of water flowing past a point, measured in cumecs.',
        '<b>Peak discharge:</b> the highest flow.',
        '<b>Lag time:</b> the time between peak rainfall and peak discharge.',
        '<b>Rising limb:</b> discharge increasing.',
        '<b>Falling limb:</b> discharge decreasing.',
        'A short lag time and high peak mean greater flood risk.',
        'A hydrograph shows rainfall (bars) and discharge (line) over time.',
        'Lag time: the time between peak rainfall and peak discharge. A short lag time and high peak mean a “flashy” river with higher flood risk.',
        'Factors: steep slopes, impermeable surfaces, saturated ground, small circular drainage basins and lack of vegetation shorten the lag time.',
      ],
      more: [
        ['Exam-style question', [
          'Study a flood hydrograph. Calculate the lag time and explain why it might be short. [4 marks]',
          '✓ Lag time = time of peak discharge − time of peak rainfall, with units in hours (1+1)',
          '✓ It may be short because of impermeable surfaces in urban areas or saturated ground (1)',
          '✓ or steep slopes and a small basin, so water reaches the river quickly (1)',
        ]],
        ['Common mistakes', [
          'Measuring lag time from the start of the rain instead of from peak rainfall.',
          'Forgetting units: discharge is in cumecs (cubic metres per second) and lag time in hours.',
        ]],
      ],
      figs: [
        ['', 'g-hydrograph', 'A flood hydrograph with lag time and peak discharge.'],
      ],
      g9: 'A short lag time and high peak discharge make flooding more likely. Explain what makes a hydrograph “flashy”.',
    },
    'Hard engineering': {
      s: 'Man-made structures to control rivers.',
      p: [
        '<b>Dams and reservoirs:</b> store water and control flow; expensive and flood land.',
        '<b>Straightening:</b> moves water away faster, but may increase flooding downstream.',
        '<b>Embankments:</b> raise the banks so more water can be held.',
        '<b>Flood relief channel:</b> an extra channel that carries excess water.',
        'Dams and reservoirs: control discharge; also provide water and hydro-electric power; very expensive and flood land.',
        'Embankments (artificial levées): raise the banks; can fail catastrophically.',
        'Flood relief channels: divert water around a town.',
      ],
      more: [
        ['Exam-style question', [
          'Evaluate the use of hard engineering to reduce flood risk. [6 marks]',
          '✓ Dams and reservoirs control discharge and can provide water and hydroelectric power, but are very expensive, flood land and trap sediment',
          '✓ Embankments let the channel hold more water, but can fail and cause sudden flooding',
          '✓ Straightening moves water away faster, but can increase flooding downstream',
          '✓ Flood relief channels divert water around a town, but are costly',
          '✓ Level 3: a judgement weighing the benefits against costs and side effects',
        ]],
        ['Common mistakes', [
          'Assuming hard engineering always works: defences can be overtopped by floods bigger than they were designed for.',
        ]],
      ],
      figs: [
        ['', 'g-river-mgmt', 'Hard and soft flood management.'],
      ],
      g9: 'Dams, reservoirs, straightening, embankments and flood relief channels. They are effective but expensive and can affect the environment.',
    },
    'Soft engineering': {
      s: 'Working with natural processes.',
      p: [
        '<b>Flood warnings:</b> give people time to prepare.',
        '<b>Floodplain zoning:</b> limits building on land at high risk of flooding.',
        '<b>Planting trees:</b> trees intercept rain and slow run-off.',
        '<b>River restoration:</b> returning a river to its natural course so it floods less valuable land.',
        'Flood warnings and preparation (Environment Agency warnings, sandbags, raising electrics).',
        'Planting trees (afforestation) increases interception and lag time.',
        'River restoration: returning the river to its natural course and wetlands so the floodplain stores water.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how soft engineering strategies reduce the risk of flooding. [4 marks]',
          '✓ Planting trees increases interception and infiltration (1), so lag time is longer and peak discharge lower (1)',
          '✓ Floodplain zoning keeps buildings off high-risk land (1), so less damage is done when it floods (1)',
          '✓ Flood warnings give people time to move belongings and leave (1)',
          '✓ River restoration lets the floodplain store water naturally (1)',
        ]],
        ['Common mistakes', [
          'Saying soft engineering stops floods: it reduces their impact, often by letting low-value land flood.',
        ]],
      ],
      figs: [
        ['', 'g-river-mgmt', 'Hard and soft flood management.'],
      ],
      g9: 'Flood warnings, planning, and river restoration work with natural processes.',
    },

    /* ---- Case studies ---- */
    'River landforms: the River Tees': {
      s: 'A named UK river valley showing landforms from source to mouth.',
      p: [
        '<b>Location:</b> rises in the North Pennines on Cross Fell and flows about 137 km east to the North Sea at Middlesbrough.',
        '<b>Upper course:</b> High Force, a waterfall about 21 m high, forms where hard whinstone (dolerite) overlies softer limestone and shale. A gorge about 700 m long has formed below as the waterfall retreated.',
        '<b>Middle course:</b> meanders and interlocking spurs; near Yarm the river forms large meanders.',
        '<b>Lower course:</b> ox-bow lakes and floodplains; the Tees estuary has mudflats and salt marshes at Teesmouth.',
      ],
      more: [
        ['Exam-style question', [
          'Using a named example, identify landforms of erosion and deposition along a UK river valley. [6 marks]',
          '✓ Upper course: High Force waterfall (about 21 m), with hard whinstone over softer limestone; a gorge about 700 m long below it',
          '✓ Interlocking spurs in the upper and middle course',
          '✓ Middle and lower course: large meanders near Yarm; ox-bow lakes and a wide floodplain',
          '✓ Mouth: the Tees estuary with mudflats and salt marshes at Teesmouth',
          '✓ Level 3: named landforms, located along the river and linked to processes',
        ]],
        ['Common mistakes', [
          'Describing landforms without naming where on the Tees they are.',
        ]],
      ],
      figs: [
        ['', 'g-tees', 'Landforms along the River Tees.'],
      ],
      g9: 'Name the rock types at High Force: examiners reward explaining why the waterfall formed there.',
    },
    'Flood management: Banbury': {
      s: 'A flood management scheme in Banbury, Oxfordshire.',
      p: [
        '<b>Problem:</b> Banbury, on the River Cherwell, flooded in 1998 and 2007. Homes, businesses, roads and the railway were affected.',
        '<b>Scheme:</b> completed in 2012 at a cost of about £18.5 million.',
        '<b>Embankment:</b> 2.9 km long; with Hardwick Hill, it creates a flood storage area holding about 3 million m³ of water.',
        '<b>Other measures:</b> a raised section of the A361 road, a new pumping station, and wildlife habitats such as ponds and hedgerows.',
      ],
      more: [
        ['Evaluation', [
          'Social: over 400 homes and 70 businesses better protected; less stress and fewer insurance problems.',
          'Economic: cost-benefit analysis showed damage avoided outweighs the cost; the main road and railway stay open.',
          'Environmental: the new habitats increased biodiversity; the embankment changes the landscape.',
        ]],
        ['Exam-style question', [
          'Using a named example, assess the social, economic and environmental issues of a flood management scheme. [9 marks + 3 SPaG]',
          '✓ Social: over 400 homes and 70 businesses better protected; less worry and easier insurance',
          '✓ Economic: about £18.5 million, but damage avoided outweighs the cost; the A361 and railway stay open',
          '✓ Environmental: new ponds and hedgerows increased biodiversity, but the 2.9 km embankment changes the landscape',
          '✓ Level 3 (7–9): a judgement on which issues matter most, supported by Banbury-specific evidence',
        ]],
        ['Common mistakes', [
          'Getting the river wrong: Banbury is on the River Cherwell.',
        ]],
      ],
      figs: [
        ['', 'g-river-mgmt', 'The kinds of measures used at Banbury.'],
      ],
      g9: 'The Banbury flood scheme (completed 2012) used a large flood storage area, an embankment and raised road to protect homes and businesses. Evaluate the cost-benefit and environmental impacts.',
    },
  }, { 'Case studies': ['River landforms: the River Tees', 'Flood management: Banbury'] });

  /* ============ Paper 1C: Glacial landscapes ============ */
  add('gglac', {

    /* ---- Glacial processes ---- */
    'Glacial processes': {
      s: 'How ice shaped the UK uplands during the last ice age.',
      p: [
        '<b>Freeze-thaw weathering:</b> water freezes in cracks and expands, breaking rock.',
        '<b>Plucking:</b> ice freezes onto rock and pulls pieces away as it moves.',
        '<b>Abrasion:</b> rock carried in the ice scrapes the valley floor and sides.',
        '<b>Rotational slip:</b> ice moving in a curve, deepening a hollow.',
        '<b>Bulldozing:</b> ice pushing material in front of it.',
        '<b>Till:</b> unsorted material deposited directly by ice.',
        '<b>Outwash:</b> sorted material deposited by meltwater.',
        'The UK was covered by ice during the last glacial period, ending about 10,000 years ago; ice reached as far south as the Bristol Channel.',
        'Erosion: freeze-thaw weathering, abrasion (rocks in the base of the glacier scrape the bedrock), plucking (meltwater freezes onto rock and pulls it away when the glacier moves).',
        'Movement: rotational slip in corries, basal sliding. Transport: material carried on, in and under the ice; bulldozing. Deposition: when the ice melts, it drops unsorted till.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how ice erodes the landscape. [4 marks]',
          '✓ Plucking: meltwater freezes onto rock at the base and sides of a glacier (1); as the ice moves, it pulls loose pieces away (1)',
          '✓ Abrasion: rocks frozen into the ice scrape the valley floor and sides like sandpaper (1), leaving scratches called striations (1)',
          '✓ Freeze-thaw weathering loosens rock on the valley sides above the ice (1)',
        ]],
        ['Common mistakes', [
          'Writing that glaciers erode by melting: they erode as they move, by plucking and abrasion.',
        ]],
      ],
      figs: [
        ['', 'g-glacial-erosion', 'Plucking and abrasion beneath a glacier.'],
      ],
      g9: 'Freeze-thaw weathering, abrasion and plucking erode the landscape; glaciers transport material and deposit it as moraine.',
    },

    /* ---- Glacial landforms ---- */
    'Landforms of erosion': {
      s: 'Features carved by ice.',
      p: [
        '<b>Corrie:</b> a deep armchair-shaped hollow, often with a small lake (tarn).',
        '<b>Arête:</b> a knife-edged ridge between two corries.',
        '<b>Pyramidal peak:</b> a sharp peak formed by three or more corries.',
        '<b>Glacial trough:</b> a wide, steep-sided U-shaped valley.',
        '<b>Truncated spurs:</b> spurs cut off by the glacier.',
        '<b>Hanging valley:</b> a smaller valley left high above the main trough, often with a waterfall.',
        '<b>Ribbon lake:</b> a long, narrow lake in a trough.',
        'Corrie: an armchair-shaped hollow formed by rotational slip, plucking and abrasion; often contains a tarn.',
        'Arête: a knife-edge ridge between two corries. Pyramidal peak: three or more corries form a peak.',
        'Glacial trough (U-shaped valley): ice erodes a V-shaped river valley into a wide, steep-sided valley; truncated spurs and hanging valleys form; ribbon lakes fill hollows on the valley floor.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how a corrie forms. [6 marks]',
          '✓ Snow collects in a north-facing hollow, where it is shaded, and is compressed into ice',
          '✓ The ice moves downhill with a rotational slip, deepening the hollow by abrasion',
          '✓ Plucking steepens the back wall; freeze-thaw weathering adds rock to the ice',
          '✓ At the front the ice has less erosive power, leaving a raised rock lip',
          '✓ When the ice melts, water may be trapped behind the lip, forming a tarn',
          '✓ Level 3: a clear sequence with processes named',
        ]],
        ['Common mistakes', [
          'Confusing an arête (a ridge between two corries) with a pyramidal peak (three or more corries).',
        ]],
      ],
      figs: [
        ['', 'g-corrie', 'How a corrie forms, with arête and pyramidal peak.'],
        ['', 'g-uvalley', 'A U-shaped glacial trough with its features.'],
      ],
      g9: 'Corries, arêtes, pyramidal peaks, glacial troughs and hanging valleys. Explain how each forms, not just what it looks like.',
    },
    'Landforms of transport and deposition': {
      s: 'Features left by ice and meltwater.',
      p: [
        '<b>Erratic:</b> a large boulder carried by ice and dropped far from its source.',
        '<b>Drumlin:</b> an egg-shaped hill of till, pointing in the direction the ice moved.',
        '<b>Lateral moraine:</b> material along the sides of a glacier.',
        '<b>Medial moraine:</b> material down the middle where two glaciers meet.',
        '<b>Terminal moraine:</b> a ridge marking the furthest point the ice reached.',
        '<b>Ground moraine:</b> material spread across the valley floor.',
        'Erratics: boulders carried far from their source and dropped on different rock.',
        'Moraine: lateral (sides), medial (middle, where glaciers join), terminal (end) and ground moraine.',
        'Drumlins: egg-shaped hills of till, with the steep end facing the direction the ice came from.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the characteristics of a drumlin. [2 marks]',
          '✓ A smooth, egg-shaped hill of till, often up to about 50 m high (1)',
          '✓ The steep end (stoss) faces the direction the ice came from; the long, tapering end points the way the ice moved (1)',
          'Explain how a terminal moraine forms. [3 marks]',
          '✓ Material is pushed in front of the glacier (bulldozing) and carried in the ice (1)',
          '✓ When the glacier stops advancing and melts at the snout, the material is dropped (1)',
          '✓ It forms a ridge across the valley marking the furthest point the ice reached (1)',
        ]],
        ['Common mistakes', [
          'Getting the drumlin the wrong way round: the blunt, steep end faces up-glacier.',
        ]],
      ],
      figs: [
        ['', 'g-moraine', 'Types of moraine.'],
      ],
      g9: 'Erratics, drumlins and moraines are deposited when glaciers melt.',
    },

    /* ---- Glaciated uplands today ---- */
    'Land use in glaciated areas': {
      s: 'How people use glaciated uplands.',
      p: [
        '<b>Farming:</b> mainly sheep farming, because of thin soils and steep slopes.',
        '<b>Forestry:</b> conifer plantations on hillsides.',
        '<b>Quarrying:</b> extracting hard rock such as slate.',
        '<b>Tourism:</b> walking, climbing and sightseeing.',
        'These can conflict, such as quarrying spoiling the view for tourists.',
        'Uses: farming (sheep on the uplands), forestry, quarrying (slate), water supply (reservoirs such as Thirlmere), tourism.',
        'Conflicts: tourism v farming (gates left open, dogs worrying sheep), quarrying v conservation, development v the national park.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how economic activities in glaciated areas can conflict. [4 marks]',
          '✓ Quarrying creates noise, dust and lorries (1), which spoils the area for tourists (1)',
          '✓ Tourists may leave gates open or let dogs worry sheep (1), causing problems for farmers (1)',
          '✓ Forestry plantations change the landscape (1), which conservationists may object to (1)',
        ]],
        ['Common mistakes', [
          'Listing land uses without saying how they conflict.',
        ]],
      ],
      g9: 'Farming, forestry, quarrying and tourism all happen in glaciated areas, sometimes causing conflict.',
    },
    'Tourism in glaciated areas': {
      s: 'Benefits and problems of tourism.',
      p: [
        '<b>Benefits:</b> jobs and income for local businesses.',
        '<b>Footpath erosion:</b> heavy use wears paths away.',
        '<b>Traffic congestion:</b> narrow roads are crowded in summer.',
        '<b>Rising house prices:</b> second homes push out local people.',
        '<b>Management:</b> path repairs, park-and-ride schemes and parking controls.',
      ],
      more: [
        ['Example: the Lake District', [
          'The Lake District National Park in Cumbria attracts over 15 million visitors a year and is a World Heritage Site (2017).',
          'Attractions: lakes (Windermere), mountains (Scafell Pike, Helvellyn), walking, water sports, Beatrix Potter heritage.',
          'Impacts: tourism supports thousands of jobs, but brings traffic congestion, footpath erosion, litter and high house prices (second homes) that push out local people.',
          'Management: the “Fix the Fells” project repairs eroded footpaths; park-and-ride and bus services; speed limits on Windermere; encouraging visitors to spread out across the year.',
        ]],
        ['Exam-style question', [
          'Using a named example, assess the effectiveness of strategies to manage tourism in a glaciated upland area. [6 marks]',
          '✓ Fix the Fells repairs eroded footpaths, keeping popular routes usable, but needs constant funding and volunteers',
          '✓ Park-and-ride and buses reduce congestion in villages such as Grasmere, but most visitors still come by car',
          '✓ The 10 mph speed limit on Windermere reduces noise and erosion, but upset some water-sports users',
          '✓ Level 3: a judgement on which strategies work best, with Lake District evidence',
        ]],
        ['Common mistakes', [
          'Writing about tourism in general without a named area such as the Lake District.',
        ]],
      ],
      g9: 'Tourism brings money and jobs but causes footpath erosion, traffic and conflict with locals. Use management strategies and evaluate their success.',
    },

    /* ---- Case studies ---- */
    'Glacial landforms: the Lake District': {
      s: 'A named UK upland area with landforms of glacial erosion and deposition.',
      p: [
        '<b>Helvellyn:</b> Red Tarn sits in a corrie, with arêtes on either side: Striding Edge and Swirral Edge.',
        '<b>Pyramidal peak:</b> Pike of Stickle and similar sharp peaks.',
        '<b>Glacial troughs:</b> U-shaped valleys such as Great Langdale.',
        '<b>Ribbon lakes:</b> Windermere, England’s largest lake, and Wast Water.',
        '<b>Hanging valleys and waterfalls:</b> Aira Force, for example.',
        '<b>Deposition:</b> moraines and drumlins in the valley floors.',
      ],
      more: [
        ['Exam-style question', [
          'Using a named example, describe the main landforms of glacial erosion and deposition in an upland area of the UK. [6 marks]',
          '✓ Erosion: Red Tarn on Helvellyn sits in a corrie, with Striding Edge and Swirral Edge as arêtes',
          '✓ Pike of Stickle is a pyramidal peak; Great Langdale is a glacial trough',
          '✓ Windermere and Wast Water are ribbon lakes; Aira Force is in a hanging valley',
          '✓ Deposition: moraines and drumlins on valley floors',
          '✓ Level 3: named landforms located and linked to glacial processes',
        ]],
        ['Common mistakes', [
          'Calling Windermere a tarn: it is a ribbon lake in a glacial trough. Tarns sit in corries.',
        ]],
      ],
      figs: [
        ['', 'g-corrie', 'Corries, arêtes and peaks, as on Helvellyn.'],
        ['', 'g-uvalley', 'A glacial trough with ribbon lake and hanging valley.'],
      ],
      g9: 'Use specific named landforms from the Lake District (e.g. Striding Edge, Red Tarn) as examples of glacial erosion and deposition.',
    },
  }, { 'Case studies': ['Glacial landforms: the Lake District'] });

  /* ============ Paper 2A: Urban issues and challenges ============ */
  add('gurb', {

    /* ---- Global urbanisation ---- */
    'Urbanisation': {
      s: 'The increase in the proportion of people living in towns and cities.',
      p: [
        '<b>Urbanisation:</b> the increasing percentage of people living in urban areas.',
        '<b>Global trend:</b> over half the world’s population now lives in cities, and the fastest growth is in LICs and NEEs.',
        '<b>Push factors:</b> things that drive people away from rural areas, such as poverty, drought and lack of services.',
        '<b>Pull factors:</b> things that attract people to cities, such as jobs, schools and healthcare.',
        '<b>Natural increase:</b> more births than deaths, as many migrants are young.',
        '<b>Megacity:</b> a city with over 10 million people.',
        'Urbanisation is the increase in the proportion of people living in towns and cities. Over half the world’s population is now urban.',
        'Rates are fastest in LICs and NEEs, driven by rural–urban migration (push factors: poverty, lack of services, conflict; pull factors: jobs, services, safety) and natural increase (young migrants have children).',
        'Megacities have over 10 million people; most are in LICs and NEEs (e.g. Lagos, Mumbai).',
        '<b>Rural–urban migration:</b> people moving from the countryside to towns and cities.',
        '<b>Informal sector:</b> jobs that are not officially recorded or taxed, such as street selling: common for new migrants in LIC and NEE cities.',
        'In HICs, urbanisation happened long ago (most people already live in cities), and some cities now see counter-urbanisation, as people move out to smaller towns and villages.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the rate of urbanisation is faster in LICs and NEEs than in HICs. [4 marks]',
          '✓ Push factors from rural areas, such as poverty, drought and lack of services, drive people to cities (1)',
          '✓ Pull factors such as jobs in new industries, schools and healthcare attract migrants (1)',
          '✓ Migrants are often young, so birth rates in cities are high: natural increase (1)',
          '✓ HICs are already mostly urban, so there is less room for growth (1)',
        ]],
        ['Common mistakes', [
          'Defining urbanisation as cities getting bigger: it is the rising proportion (percentage) of people living in urban areas.',
        ]],
      ],
      figs: [
        ['', 'g-urban-growth', 'How the urban share of the world’s population has grown.'],
        ['', 'g-push-pull', 'Push and pull factors in rural–urban migration.'],
      ],
      g9: 'Urbanisation is fastest in lower-income countries due to rural–urban migration and natural increase. Link push and pull factors to urban growth.',
    },
    'Rio de Janeiro': {
      s: 'A major city in an NEE: Brazil.',
      p: [
        '<b>Location:</b> on the Atlantic coast of south-east Brazil.',
        '<b>Importance:</b> a major port and tourist city; hosted the 2014 World Cup final and the 2016 Olympics; Brazil’s capital until 1960.',
        '<b>Growth:</b> mainly from migration from poorer rural areas, plus natural increase.',
        '<b>Social opportunities:</b> better access to healthcare, education, water and electricity than in rural areas.',
        '<b>Economic opportunities:</b> jobs in industry, services and tourism.',
        '<b>Favelas:</b> informal settlements; around a fifth of the city’s people live in them; Rocinha is the largest.',
        '<b>Challenges:</b> poor housing, lack of clean water and sanitation, crime, unemployment, traffic congestion and pollution.',
      ],
      more: [
        ['More facts and figures', [
          'Rio is Brazil’s second-largest city (about 6.2 million in the city in the 2022 census, about 13 million in the metropolitan area), in the south-east of Brazil.',
          'Importance: a major port; tourism (Christ the Redeemer, Copacabana); offshore oil; hosted the 2014 World Cup final and 2016 Olympics.',
          'Growth: migration from poorer north-east Brazil and natural increase.',
          'Opportunities: better healthcare and education, jobs in industry and services, water and electricity supplies improved.',
          'Challenges: around 1.4 million people live in favelas such as Rocinha; lack of sanitation; unemployment and informal work; crime and drug gangs; traffic congestion and air and water pollution (Guanabara Bay).',
        ]],
        ['Exam-style question', [
          'Using a named example of a city in an LIC or NEE, explain how urban growth has created challenges. [6 marks]',
          '✓ Housing: rapid migration outpaced building, so around a fifth of people live in favelas such as Rocinha',
          '✓ Services: many favelas lack clean water, sewerage and rubbish collection, spreading disease',
          '✓ Jobs: many work in the informal sector, with low and unreliable pay',
          '✓ Crime: drug gangs control some favelas; traffic congestion and pollution in Guanabara Bay',
          '✓ Level 3: Rio-specific evidence, with each challenge linked to rapid growth',
        ]],
        ['Common mistakes', [
          'Writing only about problems when the question asks about opportunities, or the other way round.',
        ]],
      ],
      figs: [
        ['', 'g-rio', 'Rio de Janeiro: opportunities and challenges.'],
      ],
      g9: 'Rio offers opportunities (jobs, services) and challenges (favelas, crime, pollution). Use specific examples of both.',
    },
    'Favela Bairro Project': {
      s: 'An urban planning scheme to improve Rio’s favelas.',
      p: [
        '<b>What:</b> a project, begun in the 1990s, to upgrade favelas rather than demolish them.',
        '<b>Improvements:</b> paved roads, water supply, sewerage, street lighting, health centres and schools.',
        '<b>Land rights:</b> residents were given legal ownership of their homes.',
        '<b>Successes:</b> better living conditions and services; residents encouraged to improve their homes.',
        '<b>Problems:</b> expensive, did not reach every favela, and some improvements were not maintained.',
      ],
      more: [
        ['More facts and figures', [
          'A site-and-service scheme from 1995 to 2008, improving about 250 favelas and helping around 250,000 people.',
          'Improvements: paved roads, sanitation and water, electricity, health and education centres, legal land rights so people could improve their homes.',
          'Evaluation: living conditions improved, but the money ran out, the scheme didn’t reach every favela, and rents rose in improved areas, pushing some poorer residents out.',
        ]],
        ['Exam-style question', [
          'Using an example, assess how urban planning is improving the quality of life for the urban poor. [6 marks]',
          '✓ Favela Bairro upgraded favelas instead of demolishing them: paved roads, water, sewerage, lighting, schools and health centres',
          '✓ Legal land rights encouraged people to invest in their homes',
          '✓ About 250,000 people in about 250 favelas benefited',
          '✓ But: money ran out; not every favela was reached; rents rose in improved areas, pushing some poorer residents out',
          '✓ Level 3: a judgement on how far quality of life improved',
        ]],
        ['Common mistakes', [
          'Saying the project cleared the favelas: it improved them where they stood.',
        ]],
      ],
      g9: 'The project improved favelas with services, sanitation and legal ownership. Evaluate: it improved lives, but some problems remained and residents sometimes moved out.',
    },

    /* ---- UK cities ---- */
    'UK population and cities': {
      s: 'Where people live in the UK.',
      p: [
        '<b>Distribution:</b> most people live in cities in lowland England; upland areas such as the Scottish Highlands are sparsely populated.',
        '<b>Major cities:</b> London, Birmingham, Manchester, Glasgow and Leeds.',
        'The UK population (about 69 million in 2024) is unevenly distributed: dense in the south-east and major cities, sparse in upland Scotland and Wales.',
      ],
      more: [
        ['Exam-style question', [
          'Describe the distribution of population in the UK. [3 marks]',
          '✓ Uneven: densest in the south-east, especially London (1)',
          '✓ High densities in major cities such as Birmingham, Manchester, Leeds and Glasgow (1)',
          '✓ Sparse in upland areas, such as the Scottish Highlands and central Wales (1)',
        ]],
        ['Common mistakes', [
          'Describing without place names: name cities and regions.',
        ]],
      ],
      g9: 'The UK’s population is unevenly distributed, with most people living in urban areas in the south-east.',
    },
    'London': {
      s: 'A major UK city: the capital.',
      p: [
        '<b>Location:</b> south-east England, on the River Thames.',
        '<b>Importance:</b> the UK’s capital, home to government and one of the world’s leading financial centres.',
        '<b>Population:</b> about 9 million people.',
        '<b>Migration:</b> people move in from the rest of the UK and abroad, creating a very diverse city.',
        '<b>Cultural opportunities:</b> museums, theatres, food and festivals from many cultures.',
        '<b>Economic opportunities:</b> jobs in finance, technology and the creative industries.',
        '<b>Transport:</b> an integrated network including the Underground and the Elizabeth line, opened in 2022.',
        '<b>Urban greening:</b> parks and green spaces, such as the Queen Elizabeth Olympic Park.',
        '<b>Challenges:</b> high housing costs, inequality and deprivation, pressure on greenfield land, and waste.',
      ],
      more: [
        ['More facts and figures', [
          'London is the UK capital, with about 9 million people; a global financial centre with major airports and ports.',
          'Migration: national (young people for jobs and university) and international (London is one of the world’s most diverse cities).',
          'Opportunities: culture (museums, theatres), jobs, transport (the Elizabeth line opened 2022), green spaces (Queen Elizabeth Olympic Park).',
          'Challenges: urban deprivation and inequality (e.g. between Kensington and Newham), high house prices, brownfield v greenfield development, waste disposal, traffic and air pollution.',
          'Urban regeneration: the Lower Lea Valley and Stratford were regenerated for the 2012 Olympics, creating housing, jobs, parks and transport links.',
        ]],
        ['Exam-style question', [
          'Using a named example, explain how urban change has created opportunities in a UK city. [6 marks]',
          '✓ Cultural mix: migration has created one of the world’s most diverse cities, with food, festivals and culture from many countries',
          '✓ Jobs: finance, technology and creative industries; London is a global financial centre',
          '✓ Transport: the Elizabeth line (2022) improved links across the city',
          '✓ Green space: the Queen Elizabeth Olympic Park, created on former industrial land in the Lower Lea Valley',
          '✓ Level 3: London-specific detail, explained',
        ]],
        ['Common mistakes', [
          'Mixing up brownfield sites (previously built on) and greenfield sites (never built on).',
        ]],
      ],
      g9: 'London offers opportunities (cultural diversity, jobs, transport) and faces challenges (inequality, housing shortages, pollution).',
    },
    'Brick Lane regeneration': {
      s: 'Regeneration in east London.',
      p: [
        '<b>Location:</b> Spitalfields, in Tower Hamlets, east London.',
        '<b>Community:</b> home to a large Bangladeshi community; the area is known as Banglatown.',
        '<b>Why regeneration was needed:</b> decline of local industry left derelict buildings and deprivation.',
        '<b>Old Truman Brewery:</b> the former brewery was turned into a hub for shops, markets, galleries and creative businesses.',
        '<b>Successes:</b> more visitors, jobs and businesses; the area is now a cultural and food destination.',
        '<b>Problems:</b> rising rents and property prices (gentrification) can push out long-standing residents and businesses.',
        'Brick Lane in Tower Hamlets (east London) declined after the docks and factories closed; it was revitalised through the Bangladeshi community’s “Banglatown” curry houses, markets, art and creative industries.',
        'Effects: more tourists and jobs, but rising rents and gentrification may push out long-standing residents and businesses.',
      ],
      more: [
        ['Exam-style question', [
          'Using an example, evaluate how successful an urban regeneration project has been. [6 marks]',
          '✓ Success: the Old Truman Brewery became shops, markets, galleries and offices, bringing jobs and visitors',
          '✓ Success: Banglatown’s restaurants and markets attract tourists and support the Bangladeshi community',
          '✓ Problem: gentrification: rising rents and property prices push out long-standing residents and small businesses',
          '✓ Level 3: a judgement on who has benefited and who has not',
        ]],
        ['Common mistakes', [
          'Describing what Brick Lane is like without explaining what changed and who benefited.',
        ]],
      ],
      g9: 'Regeneration brought new businesses and tourists but also gentrification. Evaluate who benefited.',
    },

    /* ---- Sustainable cities ---- */
    'Sustainable urban living': {
      s: 'Meeting people’s needs now without harming future generations.',
      p: [
        '<b>Water conservation:</b> collecting rainwater, using water-saving devices.',
        '<b>Energy conservation:</b> solar panels, insulation, renewable energy.',
        '<b>Waste recycling:</b> more recycling and less landfill.',
        '<b>Green space:</b> parks cool the city and improve wellbeing.',
        'Features: water conservation (rainwater harvesting), energy conservation (insulation, renewable energy), green spaces, waste recycling, sustainable transport.',
        'Example: BedZED in Sutton, a sustainable housing development.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how urban areas can become more sustainable. [4 marks]',
          '✓ Water: rainwater harvesting and water meters cut demand (1+1)',
          '✓ Energy: solar panels and insulation reduce the use of fossil fuels (1+1)',
          '✓ Waste: recycling reduces landfill (1); green spaces cool the city and absorb floodwater (1)',
        ]],
        ['Common mistakes', [
          'Defining sustainable as “good for the environment” only: it also means meeting people’s needs now without harming future generations.',
        ]],
      ],
      figs: [
        ['', 'g-sust-city', 'Features of a sustainable city.'],
      ],
      g9: 'Sustainable cities use water and energy efficiently, recycle waste, create green spaces and reduce traffic.',
    },
    'Curitiba': {
      s: 'A Brazilian city famous for sustainable planning.',
      p: [
        '<b>Bus Rapid Transit:</b> dedicated bus lanes and tube-shaped stations make buses fast and cheap; the system has been copied around the world.',
        '<b>Pedestrianised streets:</b> the city centre’s main shopping street was pedestrianised in the 1970s.',
        '<b>Green space:</b> lots of parks, some designed to store floodwater.',
        '<b>Green Exchange:</b> people swap recyclable rubbish for food or bus tickets.',
        '<b>Result:</b> less traffic and pollution than many cities of its size.',
      ],
      more: [
        ['More facts and figures', [
          'Curitiba in southern Brazil is often called one of the world’s greenest cities.',
          'Bus Rapid Transit (BRT) system since 1974, with dedicated lanes and tube stations; carries over a million passengers a day, reducing car use.',
          'Over 50 m² of green space per person; parks double as flood control areas.',
          'Green Exchange: people swap recyclable waste for food or bus tickets; about 70% of waste is recycled.',
        ]],
        ['Exam-style question', [
          'Using an example, explain how a city has become more sustainable. [6 marks]',
          '✓ Bus Rapid Transit with dedicated lanes carries over a million passengers a day, reducing car use and pollution',
          '✓ Over 50 m² of green space per person; parks double as flood storage',
          '✓ The Green Exchange swaps recyclable waste for food or bus tickets; about 70% of waste is recycled',
          '✓ Level 3: each strategy linked to a sustainable outcome (social, economic or environmental)',
        ]],
        ['Common mistakes', [
          'Placing Curitiba in the wrong country or confusing it with Rio: both are in Brazil, but Curitiba is in the south.',
        ]],
      ],
      figs: [
        ['', 'g-sust-city', 'Features of a sustainable city.'],
      ],
      g9: 'Curitiba (Brazil) is famous for its sustainable public transport system (bus rapid transit), green spaces and recycling schemes.',
    },
    'Managing traffic': {
      s: 'Reducing congestion and pollution.',
      p: [
        '<b>Problems of traffic:</b> congestion, air pollution, accidents and wasted time.',
        '<b>Congestion charge:</b> drivers pay to enter the city centre, as in London.',
        '<b>Park and ride:</b> parking outside the city with buses into the centre.',
        '<b>Cycle lanes and bike hire:</b> encourage cycling.',
        '<b>Better public transport:</b> trams, buses and trains.',
        'Problems: congestion, air pollution, accidents, longer journey times.',
        'Strategies: the London Congestion Charge (2003) and ULEZ; park and ride; cycle lanes (Santander Cycles); improved public transport (Crossrail, trams); bus lanes.',
      ],
      more: [
        ['Exam-style question', [
          'Assess how effective urban transport strategies are at reducing traffic congestion. [6 marks]',
          '✓ The London Congestion Charge (2003) cut traffic in central London, but critics say congestion has crept back',
          '✓ ULEZ reduced air pollution, but was unpopular with drivers of older cars',
          '✓ Improved public transport (Elizabeth line, trams, BRT in Curitiba) gives an alternative to driving',
          '✓ Cycle lanes and bike hire help, but depend on safety and weather',
          '✓ Level 3: a judgement with named examples',
        ]],
        ['Common mistakes', [
          'Listing strategies without saying how well they work.',
        ]],
      ],
      g9: 'Congestion charges, cycle lanes, park and ride, and public transport reduce traffic and pollution.',
    },
  });

  /* ============ Paper 2B: The changing economic world ============ */
  add('geco', {

    /* ---- Measuring development ---- */
    'Development indicators': {
      s: 'Ways of measuring how developed a country is.',
      p: [
        '<b>Development:</b> improvement in people’s standard of living and quality of life.',
        '<b>GNI per head:</b> the total income of a country divided by its population.',
        '<b>Birth rate:</b> births per 1,000 people per year.',
        '<b>Death rate:</b> deaths per 1,000 people per year.',
        '<b>Infant mortality:</b> deaths of babies under one per 1,000 live births.',
        '<b>Life expectancy:</b> the average age a person can expect to live to.',
        '<b>Literacy rate:</b> the percentage of adults who can read and write.',
        '<b>HDI:</b> the Human Development Index, combining income, education and life expectancy.',
        '<b>HIC:</b> high-income country.',
        '<b>NEE:</b> newly emerging economy, developing rapidly.',
        '<b>LIC:</b> low-income country.',
        'Economic: GNI per head. Social: birth rate, death rate, infant mortality, life expectancy, people per doctor, literacy rate, access to safe water. The HDI combines income, education and life expectancy.',
        'Limitations: one indicator can be misleading; averages hide inequality within countries.',
        'Countries are classified as HICs, NEEs (e.g. Brazil, China, India, Nigeria) and LICs.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why using one measure of development can be misleading. [4 marks]',
          '✓ GNI per head is an average, so it hides inequality within a country (1+1)',
          '✓ It does not show quality of life, e.g. a wealthy oil state may still have poor healthcare (1+1)',
          '✓ Composite measures such as HDI combine income, education and life expectancy, so give a fuller picture (1)',
        ]],
        ['Common mistakes', [
          'Confusing infant mortality (deaths under one per 1,000 live births) with death rate (deaths per 1,000 people).',
          'Saying a high birth rate means a country is developed: it usually means the opposite.',
        ]],
      ],
      figs: [
        ['', 'g-dev-indicators', 'Key development indicators compared.'],
      ],
      g9: 'Single indicators can mislead: a high average income can hide inequality. That is why combined measures like HDI are used.',
    },
    'Demographic Transition Model': {
      s: 'How birth and death rates change as a country develops.',
      p: [
        '<b>Stage 1:</b> high birth and death rates; low population growth.',
        '<b>Stage 2:</b> death rate falls quickly thanks to better healthcare; rapid population growth.',
        '<b>Stage 3:</b> birth rate falls with contraception and education; growth slows.',
        '<b>Stage 4:</b> low birth and death rates; stable population.',
        '<b>Stage 5:</b> birth rate falls below death rate; the population declines and ages.',
        'Stage 1: high birth and death rates, low population. Stage 2: death rate falls (better healthcare, clean water), population grows rapidly. Stage 3: birth rate falls (contraception, women in work), growth slows. Stage 4: both low, stable. Stage 5: birth rate below death rate, population declines (ageing).',
        'LICs are often in stages 2–3; HICs in stages 4–5.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the death rate falls in stage 2 of the Demographic Transition Model. [3 marks]',
          '✓ Improvements in healthcare, such as vaccinations (1)',
          '✓ Clean water and better sanitation reduce disease (1)',
          '✓ More reliable food supply (1)',
          'Explain why the birth rate falls in stage 3. [3 marks]',
          '✓ Contraception becomes more available (1); more women are educated and work (1); falling infant mortality means people do not need as many children (1)',
        ]],
        ['Common mistakes', [
          'Saying the population falls in stage 2: it grows rapidly, because births stay high while deaths fall.',
        ]],
      ],
      figs: [
        ['', 'g-dtm', 'The five stages of the Demographic Transition Model.'],
        ['', 'g-pyramids', 'Population pyramids for an LIC and an HIC.'],
      ],
      g9: 'The DTM shows how birth and death rates change as a country develops. Its limitation is that it is based on European countries and may not apply to all countries.',
    },

    /* ---- Uneven development ---- */
    'Causes of uneven development': {
      s: 'Why some countries are richer than others.',
      p: [
        '<b>Physical causes:</b> few natural resources, extreme climate, natural hazards, being landlocked.',
        '<b>Economic causes:</b> dependence on low-value raw materials, unfair trade, debt.',
        '<b>Historical causes:</b> colonialism took resources and left weak economies.',
        'Physical: extreme climate, natural hazards, landlocked location, poor soils, disease (malaria).',
        'Economic: poor trade links, reliance on primary products, debt.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how historical factors have contributed to uneven development. [4 marks]',
          '✓ Colonialism: European powers took raw materials and wealth from colonies (1), leaving them without industry (1)',
          '✓ Borders were drawn with little regard for ethnic groups (1), leading to later conflict (1)',
          '✓ Former colonies were left exporting low-value primary products (1)',
        ]],
        ['Common mistakes', [
          'Only giving one type of cause: questions often expect physical, economic and historical causes.',
        ]],
      ],
      g9: 'Physical (climate, natural hazards, landlocked location), economic (trade, debt) and historical (colonialism) factors all contribute to uneven development.',
    },
    'Consequences of uneven development': {
      s: 'The results of the development gap.',
      p: [
        '<b>Wealth:</b> large differences in income between countries.',
        '<b>Health:</b> poorer access to healthcare and clean water in LICs.',
        '<b>Migration:</b> people move to richer countries for work and safety.',
        'Disparities in wealth and health between and within countries.',
        'International migration from poorer to richer countries (economic migrants and refugees).',
      ],
      more: [
        ['Exam-style question', [
          'Explain how uneven development can lead to international migration. [4 marks]',
          '✓ Low wages and few jobs in poorer countries push people to leave (1)',
          '✓ Higher wages and better services in richer countries pull migrants (1)',
          '✓ Migrants often send money home (remittances), helping families (1)',
          '✓ Conflict and poverty create refugees (1)',
        ]],
        ['Common mistakes', [
          'Mixing up economic migrants (who choose to move for work) and refugees (forced to flee).',
        ]],
      ],
      g9: 'Uneven development leads to differences in wealth, health and international migration.',
    },
    'Reducing the gap': {
      s: 'Strategies to help poorer countries develop.',
      p: [
        '<b>Investment:</b> foreign companies set up factories, bringing jobs.',
        '<b>Industrial development:</b> moving from farming to manufacturing.',
        '<b>Tourism:</b> brings income and jobs.',
        '<b>Aid:</b> help from other countries or charities.',
        '<b>Intermediate technology:</b> simple, affordable technology that local people can use and repair.',
        '<b>Fair trade:</b> producers get a fair price for their goods.',
        '<b>Debt relief:</b> cancelling debts so money can be spent on development.',
        '<b>Microfinance:</b> small loans to help people start businesses.',
        'Strategies: investment (TNCs), industrial development, tourism, aid, intermediate technology, fairtrade, debt relief, microfinance loans.',
      ],
      more: [
        ['Exam-style question', [
          'Evaluate the strategies used to reduce the development gap. [6 marks]',
          '✓ Aid: can fund healthcare and education, but may be lost to corruption or create dependency',
          '✓ Fair trade: guarantees a fair price, but only a small share of trade',
          '✓ Debt relief: frees money for schools and hospitals, but only if governments spend it well',
          '✓ Intermediate technology: cheap, sustainable and locally run, e.g. water pumps, but small scale',
          '✓ Level 3: weighs several strategies with a justified judgement',
        ]],
        ['Common mistakes', [
          'Confusing intermediate technology (simple, affordable, locally maintained) with high-tech aid.',
        ]],
      ],
      figs: [
        ['', 'g-gap', 'Strategies to reduce the development gap.'],
      ],
      g9: 'Strategies include investment, industrial development, tourism, aid, intermediate technology, fair trade and debt relief. Evaluate which are most effective.',
    },

    /* ---- The UK economy ---- */
    'Changes in the UK economy': {
      s: 'How the UK economy has changed.',
      p: [
        '<b>Deindustrialisation:</b> the decline of manufacturing industry, such as coal, steel and shipbuilding.',
        '<b>Globalisation:</b> manufacturing moved to countries with cheaper labour.',
        '<b>Primary sector:</b> raw materials, such as farming and mining.',
        '<b>Secondary sector:</b> manufacturing.',
        '<b>Tertiary sector:</b> services, such as retail and finance.',
        '<b>Quaternary sector:</b> research and information, such as IT and scientific research.',
        'Causes: deindustrialisation and the decline of traditional manufacturing (coal, steel, shipbuilding), globalisation (manufacturing moved to cheaper countries), government policies.',
        'The UK moved to a post-industrial economy based on services, information technology, finance, research and science and business parks.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the UK economy has changed since the 1950s. [4 marks]',
          '✓ Deindustrialisation: coal, steel and shipbuilding declined (1)',
          '✓ Globalisation: manufacturing moved to countries with cheaper labour, such as China (1)',
          '✓ Government policies, e.g. privatisation and support for financial services (1)',
          '✓ Growth of services and the quaternary sector (research, IT) (1)',
        ]],
        ['Common mistakes', [
          'Mixing up the sectors: tertiary is services; quaternary is research, information and IT.',
        ]],
      ],
      figs: [
        ['', 'g-sectors', 'How UK employment by sector has changed.'],
      ],
      g9: 'The UK has moved from primary and secondary industries to the tertiary and quaternary sectors due to deindustrialisation and globalisation.',
    },
    'Post-industrial economy': {
      s: 'The UK now relies mainly on services and research.',
      p: [
        '<b>Post-industrial economy:</b> most jobs are in services, IT, finance and research.',
        '<b>Science parks:</b> groups of high-tech businesses, often near universities.',
        '<b>Business parks:</b> offices on the edge of towns with good road access.',
        '<b>Environmental impact:</b> modern industry can be more sustainable, with landscaping and lower pollution.',
        'Development of IT, service industries, finance, research and science and business parks.',
        'Science park example: Cambridge Science Park, founded by Trinity College in 1970, with about 100 companies and 7,000 workers in high-tech industries, near the university, the M11 and A14.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why science parks are often located near universities. [3 marks]',
          '✓ Access to research and skilled graduates (1)',
          '✓ Businesses can work with universities on new ideas (1)',
          '✓ Good transport links and pleasant environments attract highly qualified staff (1), e.g. Cambridge Science Park',
        ]],
        ['Common mistakes', [
          'Mixing up a science park (high-tech research firms) with a business park (offices, often on the edge of town).',
        ]],
      ],
      g9: 'Science parks and business parks support high-tech and research industries.',
    },
    'Regional differences and transport': {
      s: 'Differences within the UK.',
      p: [
        '<b>North-south divide:</b> on average, the south-east has higher incomes and life expectancy than parts of the north.',
        '<b>Rural change:</b> some rural areas are growing as commuters and retirees move in; others decline as young people leave.',
        '<b>Transport improvements:</b> new rail links, road upgrades and port and airport expansion.',
        '<b>UK links to the world:</b> trade, culture, transport and electronic communication, and membership of groups such as the Commonwealth.',
        'North–south divide: higher wages, house prices and life expectancy in the south-east; strategies to reduce it include the Northern Powerhouse, enterprise zones and better transport.',
        'Transport improvements: road schemes, rail (HS2, Crossrail), port and airport expansion (Liverpool2 port, Heathrow third runway debate).',
      ],
      more: [
        ['Exam-style question', [
          'Explain why there is a north–south divide in the UK. [4 marks]',
          '✓ The north depended on heavy industry, which declined, leaving unemployment (1+1)',
          '✓ The south-east has London, finance and quaternary jobs, so wages are higher (1+1)',
          '✓ Government and investment are concentrated in London (1)',
        ]],
        ['Common mistakes', [
          'Saying everyone in the north is poorer: averages hide wealthy northern areas and poor southern ones.',
        ]],
      ],
      figs: [
        ['', 'g-north-south', 'Differences between the north and the south-east.'],
      ],
      g9: 'The north–south divide shows economic differences. Transport improvements (roads, rail, ports and airports) aim to reduce inequality.',
    },
    'Rural change in the UK': {
      s: 'Social and economic changes in the rural landscape.',
      p: [
        '<b>Population growth:</b> south Cambridgeshire has grown because of commuters, new housing and high-tech jobs. Pressure on services and house prices has followed.',
        '<b>Population decline:</b> remote areas such as the Outer Hebrides (Isle of Lewis) are losing young people. Services close and the population is ageing; tourism, renewable energy and crofting support the economy.',
        '<b>Counter-urbanisation:</b> people moving out of cities into rural areas, often commuters and retired people.',
        'In growing areas, house prices rise and local young people are priced out; in declining areas, schools, shops and bus services close.',
      ],
      more: [
        ['Exam-style question', [
          'Using examples, compare the social and economic changes in a rural area with population growth and one with population decline. [6 marks]',
          '✓ South Cambridgeshire (growth): new housing and high-tech jobs; but rising house prices, congestion and pressure on schools',
          '✓ Outer Hebrides (decline): young people leave for work and education; an ageing population; services close',
          '✓ Economic: growth area attracts investment, whereas the Hebrides relies on crofting, tourism and renewable energy',
          '✓ Level 3: clear comparisons with specific examples from both areas',
        ]],
        ['Common mistakes', [
          'Writing about two separate places without comparing them.',
        ]],
      ],
      g9: 'Some rural areas are growing (commuters, retirees), while others decline (young people leaving). Use examples to show both sides.',
    },
    'The UK in the wider world': {
      s: 'The UK’s links with the rest of the world.',
      p: [
        '<b>Trade:</b> trade with Europe, the USA and China.',
        '<b>Culture:</b> music, film, TV and the Premier League.',
        '<b>Transport:</b> Heathrow is one of the world’s busiest airports, and the Channel Tunnel links the UK to Europe.',
        '<b>Electronic communication:</b> undersea internet cables, and London as a global hub.',
        '<b>Political links:</b> the Commonwealth, the UN and NATO. The UK left the EU in 2020, which changed its trade and migration links.',
        '<b>Commonwealth:</b> a group of 56 countries, most of them former parts of the British Empire.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how the UK is linked to other countries. [4 marks]',
          '✓ Trade: the EU, USA and China are major trading partners (1)',
          '✓ Transport: Heathrow, ports and the Channel Tunnel (1)',
          '✓ Electronic communication: undersea cables; London is a global internet hub (1)',
          '✓ Culture and politics: the Premier League and music; membership of the Commonwealth, UN and NATO (1)',
        ]],
        ['Common mistakes', [
          'Saying the UK is still in the EU: it left in 2020.',
        ]],
      ],
      g9: 'The UK is connected globally through trade, culture, transport, electronic communication and organisations such as the Commonwealth.',
    },
    'Industry and the environment': {
      s: 'Making industry more environmentally sustainable.',
      p: [
        '<b>Torr Quarry, Somerset:</b> one of the UK’s largest limestone quarries. Stone travels by rail to reduce lorry traffic, and landscaping, tree planting and a planned lake and nature reserve will restore the site after quarrying ends.',
        '<b>Wider strategies:</b> cleaner technology, renewable energy and tighter environmental laws.',
        'Torr Quarry’s stone moves by rail rather than by lorry, which keeps heavy traffic off local roads; when quarrying ends, the site is planned to become a lake and nature reserve.',
        'Restoration, landscaping and tree planting reduce the visual impact while the quarry is working.',
      ],
      more: [
        ['Exam-style question', [
          'Using an example, explain how modern industrial development can be more environmentally sustainable. [4 marks]',
          '✓ Torr Quarry moves stone by rail, cutting lorry journeys and emissions (1+1)',
          '✓ Landscaping and tree planting hide the quarry and create habitats (1)',
          '✓ Restoration plans will turn the site into a lake and nature reserve (1)',
        ]],
        ['Common mistakes', [
          'Writing about industry in general without a named example.',
        ]],
      ],
      g9: 'Modern industry can be more environmentally sustainable, using renewable energy, recycling and reducing pollution.',
    },

    /* ---- Case studies ---- */
    'Nigeria: a newly emerging economy': {
      s: 'The case study of an NEE experiencing rapid economic development and change.',
      p: [
        '<b>Location and importance:</b> West Africa, on the Gulf of Guinea. Africa’s most populous country, with over 200 million people. One of Africa’s largest economies since its GDP was recalculated in 2014.',
        '<b>Context:</b> a former British colony, independent since 1960; many ethnic groups and religions; the north is mainly Muslim and drier, the south mainly Christian with more oil and industry.',
        '<b>Changing economy:</b> oil and gas make up about 90% of exports. Manufacturing is growing, and services such as telecoms, banking and the Nollywood film industry are expanding.',
        '<b>TNCs:</b> Shell has invested in the Niger Delta, bringing jobs and tax but also oil spills and pollution. Unilever has factories in Lagos. Chinese firms are investing in railways and roads.',
        '<b>Aid:</b> it targets health (polio and malaria programmes), education and food, including UK aid and NGOs such as Nets for Life. Corruption can divert some of it.',
        '<b>Environmental impacts:</b> oil spills, gas flaring, deforestation, and air and water pollution in Lagos.',
        '<b>Quality of life:</b> rising incomes, better healthcare and more phones for many. But wealth is unequal and many people live in poverty, especially in the north.',
      ],
      more: [
        ['Exam-style question', [
          'Using a named example, assess the impact of a transnational corporation (TNC) on an NEE. [9 marks + 3 SPaG]',
          '✓ Advantages of Shell in Nigeria: jobs, tax revenue and investment in infrastructure',
          '✓ Disadvantages: oil spills and gas flaring in the Niger Delta damage farmland, fishing and health; profits leave the country',
          '✓ Unilever: factories in Lagos create jobs, but wages can be low',
          '✓ Level 3 (7–9): a balanced judgement supported by Nigeria-specific evidence',
          'Explain how Nigeria’s economy has changed. [4 marks]',
          '✓ Oil and gas became the main export (about 90% of exports) (1)',
          '✓ Manufacturing has grown, increasing exports and jobs (1)',
          '✓ Services such as telecoms, banking and Nollywood have expanded (1)',
          '✓ TNCs and Chinese investment have built infrastructure (1)',
        ]],
        ['Common mistakes', [
          'Saying Nigeria is an LIC: it is an NEE, with fast growth but much inequality.',
        ]],
      ],
      figs: [
        ['', 'g-nigeria', 'Nigeria: location, economy and change.'],
      ],
      g9: 'Balance positive and negative effects, and link each one to a specific cause such as TNCs, aid or oil.',
    },
    'Tourism in Jamaica': {
      s: 'An example of tourism reducing the development gap.',
      p: [
        '<b>Jamaica:</b> a Caribbean island country with beaches, warm climate, coral reefs and culture (Bob Marley, Blue Mountains).',
        '<b>Economy:</b> tourism is the main industry and brings in over 4 million visitors a year; it provides a large share of GDP and jobs.',
        '<b>Benefits:</b> jobs in hotels and tours, multiplier effect, foreign currency, and better infrastructure (airports, roads).',
        '<b>Problems:</b> many jobs are seasonal or low-paid; profits leak to foreign-owned resorts; environmental damage to reefs; all-inclusive resorts keep tourists (and their spending) inside.',
      ],
      more: [
        ['Exam-style question', [
          'Using an example, explain how tourism can help to reduce the development gap. [6 marks]',
          '✓ Jobs in hotels, tours and restaurants; the multiplier effect spreads money to farmers and suppliers',
          '✓ Foreign currency earned helps pay for imports and development',
          '✓ Tourist demand improves airports, roads and water supply, which local people also use',
          '✓ But: many jobs are seasonal and low-paid; profits leak to foreign-owned resorts; reefs are damaged',
          '✓ Level 3: Jamaica-specific evidence and a judgement',
        ]],
        ['Common mistakes', [
          'Forgetting “leakage”: much tourist money leaves the country through foreign-owned hotels and airlines.',
        ]],
      ],
      g9: 'Tourism brings jobs, income and infrastructure but can cause leakage (profits going abroad) and environmental damage.',
    },
  }, { 'Case studies': ['Nigeria: a newly emerging economy', 'Tourism in Jamaica'], 'The UK economy': ['Rural change in the UK', 'The UK in the wider world', 'Industry and the environment'] });

  /* ============ Paper 2C: The challenge of resource management ============ */
  add('gres', {

    /* ---- Resources ---- */
    'Global resources': {
      s: 'Food, water and energy are vital and unevenly spread.',
      p: [
        '<b>Resource:</b> a stock or supply of something useful, such as food, water or energy.',
        '<b>Uneven distribution:</b> richer countries consume far more resources than poorer ones.',
        'Food, water and energy are fundamental to human development; their consumption is uneven: HICs consume far more per person.',
        'Supply is uneven because of climate, geology, wealth and technology; demand rises with population and economic development.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the consumption of resources is uneven. [4 marks]',
          '✓ HICs are wealthier, so people use more energy, food and water per person (1+1)',
          '✓ Population growth increases demand in NEEs and LICs (1)',
          '✓ Economic development and industrialisation raise demand, e.g. China (1)',
        ]],
        ['Common mistakes', [
          'Confusing supply (how much is available) with consumption (how much is used).',
        ]],
      ],
      g9: 'Food, water and energy are unevenly distributed and used. Demand is increasing as populations grow and become richer.',
    },
    'Food in the UK': {
      s: 'How the UK gets its food.',
      p: [
        '<b>Demand:</b> growing demand for exotic and out-of-season foods all year.',
        '<b>Imports:</b> the UK imports a large share of its food.',
        '<b>Food miles:</b> the distance food travels from producer to consumer.',
        '<b>Carbon footprint:</b> the greenhouse gases produced by an activity.',
        '<b>Organic produce:</b> grown without artificial chemicals; demand has grown.',
        '<b>Agribusiness:</b> large-scale, intensive farming run like a business.',
        'Growing demand for high-value foods all year (exotic fruit, out-of-season vegetables); about half the UK’s food is imported, increasing food miles and the carbon footprint.',
        'Trends: organic produce, local sourcing (farmers’ markets), agribusiness (large-scale intensive farming).',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the UK imports so much of its food. [4 marks]',
          '✓ Demand for exotic food that cannot be grown in the UK’s climate (1)',
          '✓ Demand for food all year round, even when it is out of season in the UK (1)',
          '✓ Imported food can be cheaper, e.g. lower labour costs abroad (1)',
          '✓ Not enough farmland to feed the whole population (1)',
        ]],
        ['Common mistakes', [
          'Thinking food miles always means a bigger carbon footprint: transport method matters; some UK greenhouse crops use more energy than imports.',
        ]],
      ],
      g9: 'The UK imports a lot of food; there is growing demand for seasonal, organic and local food to reduce food miles.',
    },
    'Water in the UK': {
      s: 'Water supply and demand.',
      p: [
        '<b>Water surplus:</b> more supply than demand, as in the wetter north and west.',
        '<b>Water deficit:</b> more demand than supply, as in the drier and more crowded south-east.',
        '<b>Water transfer:</b> moving water from surplus to deficit areas.',
        '<b>Water quality:</b> managed by treating water and reducing pollution.',
        'Water surplus in the north and west (high rainfall, low population); deficit in the south and east (lower rainfall, high population).',
        'Water transfer schemes move water from surplus to deficit areas, but are expensive and can affect ecosystems; water quality is managed to reduce pollution.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why there is a water deficit in the south-east of England. [3 marks]',
          '✓ Lower rainfall than the north and west (1)',
          '✓ Higher population density, so demand is high (1)',
          '✓ Higher water use from homes and industry (1)',
        ]],
        ['Common mistakes', [
          'Mixing up surplus (more supply than demand) and deficit (more demand than supply).',
        ]],
      ],
      figs: [
        ['', 'g-water-uk', 'Water surplus and deficit in the UK.'],
      ],
      g9: 'The UK has a water surplus in the north and west and a deficit in the south-east. Water transfer schemes can help but are expensive.',
    },
    'Energy in the UK': {
      s: 'The UK’s changing energy mix.',
      p: [
        '<b>Energy mix:</b> the combination of sources used to produce energy.',
        '<b>Decline of coal:</b> coal power has been phased out to cut emissions.',
        '<b>North Sea oil and gas:</b> reserves are declining, so more is imported.',
        '<b>Renewables:</b> wind and solar now produce a large share of electricity.',
        '<b>Fracking:</b> extracting gas from shale rock; controversial because of earthquakes and pollution.',
        'The energy mix has shifted from coal (the last coal power station, Ratcliffe-on-Soar, closed in 2024) to gas, nuclear and renewables; renewables (especially wind) now provide a large share of electricity.',
        'Issues: reliance on imported gas; nuclear power is low-carbon but costly (Hinkley Point C); onshore wind and fracking are controversial.',
        '<b>2024 electricity mix:</b> renewables provided about half of UK electricity for the first time (about 50%), gas about 30% and nuclear about 14%; coal was under 1% before the last station closed.',
        '<b>Energy security:</b> having a reliable, affordable supply: imported gas makes the UK vulnerable to global price rises, as in 2022.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how the UK’s energy mix has changed. [4 marks]',
          '✓ Coal has declined sharply; the last coal power station, Ratcliffe-on-Soar, closed in 2024 (1+1)',
          '✓ North Sea oil and gas production has fallen, so more gas is imported (1)',
          '✓ Renewables, especially wind, now produce about half of the UK’s electricity (1)',
        ]],
        ['Common mistakes', [
          'Saying the UK no longer uses fossil fuels: gas still produces about a third of electricity, and most heating uses gas.',
        ]],
      ],
      figs: [
        ['', 'g-energy-mix', 'How the UK’s electricity mix changed from 2010 to 2024.'],
      ],
      g9: 'The UK’s energy mix is changing: coal has gone, gas has fallen and renewables now make about half of our electricity. Evaluate the economic and environmental issues.',
    },

    /* ---- Food (option) ---- */
    'Global food security': {
      s: 'Whether everyone has enough safe, nutritious food.',
      p: [
        '<b>Food security:</b> having access to enough affordable, nutritious food.',
        '<b>Food insecurity:</b> not having reliable access to enough food.',
        '<b>Factors:</b> climate, technology, pests and disease, water stress, conflict and poverty.',
        '<b>Impacts:</b> famine, undernutrition, soil erosion, rising prices and social unrest.',
        'Food security: when all people have access to enough safe, nutritious food. Food insecurity is common in parts of Africa and South Asia.',
        'Impacts of food insecurity: famine, undernutrition, soil erosion from overgrazing, rising prices, social unrest.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how physical and human factors affect food supply. [6 marks]',
          '✓ Climate: drought or extreme weather reduces yields',
          '✓ Water stress: not enough water for irrigation',
          '✓ Pests and disease destroy crops and livestock',
          '✓ Technology: fertilisers, machinery and irrigation raise yields where people can afford them',
          '✓ Poverty and conflict: farmers cannot buy inputs; war destroys crops and disrupts supply',
          '✓ Level 3: both physical and human factors, each explained',
        ]],
        ['Common mistakes', [
          'Saying food insecurity only means famine: it also means not being able to rely on enough nutritious food.',
        ]],
      ],
      figs: [
        ['', 'g-food-security', 'Factors affecting food security.'],
      ],
      g9: 'Food security depends on climate, technology, pests and diseases, conflict, poverty and water stress.',
    },
    'Increasing food supply': {
      s: 'Ways to grow more food.',
      p: [
        '<b>Irrigation:</b> artificially watering land.',
        '<b>Aeroponics:</b> growing plants in air with a nutrient mist.',
        '<b>Hydroponics:</b> growing plants in nutrient-rich water instead of soil.',
        '<b>New Green Revolution:</b> improving yields with sustainable methods and better seeds.',
        '<b>Biotechnology:</b> genetically modified (GM) crops that resist pests or drought.',
        '<b>Appropriate technology:</b> simple, affordable tools suited to local needs.',
        'Irrigation, aeroponics and hydroponics, the new green revolution (higher-yield crops, GM crops), biotechnology, appropriate technology (e.g. small-scale irrigation).',
      ],
      more: [
        ['Exam-style question', [
          'Assess whether new technology is the best way to increase food supply. [6 marks]',
          '✓ For: GM crops resist pests and drought; hydroponics and aeroponics produce high yields in small spaces',
          '✓ Against: high-tech methods are expensive and need energy; GM crops are controversial',
          '✓ Appropriate technology (e.g. small-scale irrigation) may help poorer farmers more',
          '✓ Level 3: a clear judgement',
        ]],
        ['Common mistakes', [
          'Saying the new green revolution is the same as the original one: the new one focuses on sustainable methods and local needs.',
        ]],
      ],
      g9: 'Irrigation, aeroponics, hydroponics, the Green Revolution and GM crops can increase food supply. Evaluate their sustainability.',
    },
    'Indus Basin Irrigation System': {
      s: 'A large-scale agricultural development in Pakistan.',
      p: [
        '<b>What:</b> one of the world’s largest connected irrigation systems, using water from the River Indus and its tributaries.',
        '<b>Structures:</b> large dams such as Tarbela and Mangla, barrages and long link canals.',
        '<b>Indus Waters Treaty:</b> a 1960 agreement sharing the rivers between India and Pakistan.',
        '<b>Advantages:</b> irrigates most of Pakistan’s farmland, increases crop yields, and generates hydroelectric power.',
        '<b>Disadvantages:</b> waterlogging and salinisation of soils, sediment filling reservoirs, people displaced by dams, and water shared unequally.',
        'A large-scale agricultural development in Pakistan: dams (Tarbela, Mangla), barrages and thousands of kilometres of canals, irrigating much of Pakistan’s farmland.',
        'Advantages: increased crop yields, hydro-electric power, water for millions of people.',
        'Disadvantages: waterlogging and salinisation of soil, high costs, disputes with India over water, displacement of people by dams.',
      ],
      more: [
        ['Exam-style question', [
          'Using an example of a large-scale agricultural development, evaluate its advantages and disadvantages. [6 marks]',
          '✓ Advantages: irrigates most of Pakistan’s farmland, raising yields; hydroelectric power from Tarbela and Mangla dams',
          '✓ Disadvantages: waterlogging and salinisation of soils; sediment fills reservoirs; people displaced by dams',
          '✓ Tension: India and Pakistan share the rivers under the 1960 Indus Waters Treaty',
          '✓ Level 3: a judgement weighing benefits against problems',
        ]],
        ['Common mistakes', [
          'Placing it in India: the system is in Pakistan, though the rivers are shared with India.',
        ]],
      ],
      figs: [
        ['', 'g-indus', 'The Indus Basin Irrigation System.'],
      ],
      g9: 'The Indus Basin Irrigation System in Pakistan is one of the largest irrigation systems in the world. It has increased food production but caused problems such as waterlogging and salinisation.',
    },
    'Rice-fish farming': {
      s: 'A local scheme that increases food supply sustainably.',
      p: [
        '<b>What:</b> raising fish in flooded rice paddies.',
        '<b>Where:</b> practised in parts of Asia, including China, Bangladesh and Indonesia.',
        '<b>Pest control:</b> fish eat insects and weeds, so fewer pesticides are needed.',
        '<b>Fertiliser:</b> fish droppings fertilise the rice.',
        '<b>Benefits:</b> two foods from one field: extra protein and income for farmers.',
        'A sustainable food supply example: fish are raised in flooded rice fields, eating weeds and pests and fertilising the rice with their waste; farmers get two products from the same land and use fewer chemicals.',
      ],
      more: [
        ['Exam-style question', [
          'Using an example, explain how a local scheme can increase sustainable food supplies. [4 marks]',
          '✓ Fish are raised in flooded rice paddies (1)',
          '✓ Fish eat pests and weeds, so fewer pesticides are needed (1)',
          '✓ Fish droppings fertilise the rice, reducing chemical fertiliser (1)',
          '✓ Farmers get two foods and more income from the same land (1)',
        ]],
        ['Common mistakes', [
          'Describing it as large-scale: it is a local, small-scale scheme.',
        ]],
      ],
      figs: [
        ['', 'g-rice-fish', 'How rice and fish benefit each other.'],
      ],
      g9: 'Rice-fish farming increases food supply sustainably: fish eat pests and fertilise the rice, reducing the need for chemicals.',
    },
    'Sustainable food supply': {
      s: 'Producing food without harming the future.',
      p: [
        '<b>Organic farming:</b> no artificial chemicals.',
        '<b>Permaculture:</b> farming that works with nature to be self-sustaining.',
        '<b>Urban farming:</b> growing food in cities, such as rooftop gardens.',
        '<b>Sustainable fishing:</b> quotas and controls to protect fish stocks.',
        '<b>Seasonal food:</b> eating food in season, locally grown.',
        '<b>Reducing waste:</b> a large share of food is wasted.',
        'Strategies: organic farming, permaculture, urban farming initiatives, sustainable fishing, seasonal and local food, reducing food waste.',
      ],
      more: [
        ['Exam-style question', [
          'Explain how food can be produced more sustainably. [4 marks]',
          '✓ Organic farming avoids artificial chemicals, protecting soils and wildlife (1+1)',
          '✓ Permaculture works with natural systems to be self-sustaining (1)',
          '✓ Sustainable fishing quotas protect fish stocks for the future (1)',
          '✓ Reducing food waste means less food has to be produced (1)',
        ]],
        ['Common mistakes', [
          'Saying sustainable means organic: it means meeting needs now without harming future supply.',
        ]],
      ],
      g9: 'Organic farming, permaculture, urban farming and reducing waste can improve food security sustainably.',
    },
  });

  /* ============ Paper 3A: Issue evaluation ============ */
  add('gissue', {

    /* ---- The pre-release ---- */
    'How it works': {
      s: 'Section A of Paper 3 is based on a resource booklet you see in advance.',
      p: [
        '<b>Pre-release:</b> a resource booklet released about 12 weeks before the exam.',
        '<b>The issue:</b> a real-world issue that links topics from Papers 1 and 2.',
        '<b>The final question:</b> you choose and justify an option, usually worth 9 marks plus SPaG.',
        '<b>In the exam:</b> you get a clean copy of the booklet; you cannot take notes in.',
        'The pre-release resource booklet is published 12 weeks before Paper 3; it introduces a geographical issue (often linking physical and human geography) and a decision to make.',
        'Section A questions test understanding of the resources; the final question asks you to choose an option and justify it (9 marks + 3 SPaG).',
        '<b>Marks:</b> Paper 3 is worth 76 marks, including 6 for SPaG: 3 on the issue evaluation’s final question and 3 in the fieldwork section.',
        'Questions build up: short questions on reading the resources, then longer ones on the issue, then the final decision-making question.',
      ],
      more: [
        ['Exam-style question', [
          'Which option do you think is the best way to [solve the issue in the booklet]? Use evidence from the resource booklet and your own knowledge to support your answer. [9 marks + 3 SPaG]',
          '✓ A clear choice stated at the start',
          '✓ Evidence from several resources in the booklet (figures, maps, quotations), referred to by number',
          '✓ Social, economic and environmental effects considered',
          '✓ Why the other options are less good: the weaknesses of the alternatives',
          '✓ Level 3 (7–9): a well-justified decision, using evidence throughout; any option can score full marks if justified',
        ]],
        ['Common mistakes', [
          'Thinking there is a right answer: any option can get full marks if it is well justified.',
          'Ignoring the options you did not choose: explain why they are weaker.',
        ]],
      ],
      figs: [
        ['', 'g-papers', 'How the three papers are structured.'],
      ],
      g9: 'The issue evaluation question asks you to use the pre-release resources to make and justify a decision. Use evidence from the resources and your own knowledge.',
    },
    'Using the resource booklet': {
      s: 'Step by step once the booklet is out.',
      p: [
        'Read it fully and look up any unfamiliar terms.',
        'Link each resource to topics you have studied.',
        'Practise reading every graph, map and photo in it.',
        'Prepare arguments for and against each possible option.',
        'Learn a few key figures from the booklet to use as evidence.',
      ],
      more: [
        ['Tips', [
          'Annotate every figure; learn the key data; consider social, economic and environmental impacts; be ready to argue both for and against each option.',
        ]],
        ['Exam-style question', [
          'Suggest one advantage and one disadvantage of the proposed development shown in the resource booklet. [4 marks]',
          '✓ An advantage, developed with evidence from the booklet (1+1)',
          '✓ A disadvantage, developed with evidence from the booklet (1+1)',
          '✓ Use specific figures or features from the resources, not general points',
        ]],
        ['Common mistakes', [
          'Not using the booklet: examiners reward evidence taken from the resources.',
        ]],
      ],
      g9: 'Annotate the booklet before the exam; know the facts and figures and consider different viewpoints.',
    },
  });

  /* ============ Paper 3B: Fieldwork ============ */
  add('gfield', {

    /* ---- The enquiry process ---- */
    'Enquiry questions and risk': {
      s: 'You complete two enquiries: one physical, one human, in contrasting places.',
      p: [
        '<b>Enquiry question:</b> a clear question or hypothesis that can be tested with data.',
        '<b>Hypothesis:</b> a statement you test, such as “river velocity increases downstream”.',
        '<b>Risk assessment:</b> identifying hazards, such as fast water or traffic, and how to reduce them.',
        'Two enquiries in contrasting environments, one physical and one human, each linked to a question or hypothesis that can be tested.',
        'Explain why the location was suitable and how risks (tides, traffic, weather) were managed.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the location you chose was suitable for your physical geography enquiry. [3 marks]',
          '✓ It allowed you to test your question, e.g. a river with clear changes downstream (1)',
          '✓ It was safe and accessible, with low risks that could be managed (1)',
          '✓ It was close enough to reach in a day, and you had permission to use it (1)',
        ]],
        ['Common mistakes', [
          'Writing about fieldwork in general instead of your own named enquiry.',
        ]],
      ],
      figs: [
        ['', 'g-enquiry', 'The six stages of a geographical enquiry.'],
      ],
      g9: 'A good enquiry question is clear, focused and can be answered with data. Assess risks and how to reduce them.',
    },
    'Collecting data': {
      s: 'How data is gathered.',
      p: [
        '<b>Primary data:</b> collected yourself, such as measurements and questionnaires.',
        '<b>Secondary data:</b> collected by others, such as census data or maps.',
        '<b>Quantitative data:</b> numbers.',
        '<b>Qualitative data:</b> descriptions, photos, opinions.',
        '<b>Random sampling:</b> every point has an equal chance of being chosen.',
        '<b>Systematic sampling:</b> collecting at regular intervals.',
        '<b>Stratified sampling:</b> sampling in proportion to different groups.',
        'Primary data (measured yourself) and secondary data (census, maps, Environment Agency data); quantitative and qualitative.',
        'Sampling: random, systematic, stratified; justify your choice.',
      ],
      more: [
        ['Exam-style question', [
          'Justify one primary data collection method used in your enquiry. [3 marks]',
          '✓ Name the method, e.g. measuring river velocity with a float over 10 m (1)',
          '✓ Say why it was suitable for your question (1)',
          '✓ Explain how you made it reliable, e.g. repeated three times and took the mean (1)',
        ]],
        ['Common mistakes', [
          'Mixing up primary (collected yourself) and secondary data (collected by someone else).',
          'Describing a method without saying why it was chosen when the question says justify.',
        ]],
      ],
      figs: [
        ['', 'g-enquiry', 'Where data collection fits in the enquiry.'],
      ],
      g9: 'Use appropriate sampling methods (random, systematic, stratified). Explain why you chose them.',
    },
    'Presenting and analysing data': {
      s: 'Making sense of your results.',
      p: [
        '<b>Presentation:</b> choose suitable graphs and maps, such as bar charts, scatter graphs and annotated photos.',
        '<b>Analysis:</b> describe patterns and trends, with figures, and note anomalies.',
        '<b>Anomaly:</b> a result that does not fit the pattern.',
        'Choose appropriate graphs (scatter graphs for relationships, bar charts, maps); describe patterns with data; identify anomalies.',
      ],
      more: [
        ['Exam-style question', [
          'Explain why the data presentation method you used was appropriate. [2 marks]',
          '✓ Name the method and link it to the data type, e.g. a scatter graph to test a relationship between two variables (1)',
          '✓ Explain what it showed clearly, e.g. a positive correlation between distance downstream and width (1)',
        ]],
        ['Common mistakes', [
          'Describing a pattern without using figures from the data.',
        ]],
      ],
      figs: [
        ['', 'g-enquiry', 'Where analysis fits in the enquiry.'],
      ],
      g9: 'Choose the right graph for the data; use statistics such as mean, median, mode and range to describe patterns.',
    },
    'Conclusions and evaluation': {
      s: 'Answering the question and judging the method.',
      p: [
        '<b>Conclusion:</b> answer the enquiry question using evidence from your data.',
        '<b>Evaluation:</b> judge how reliable the method and results were, and suggest improvements.',
        '<b>Reliability:</b> whether repeating the method would give similar results.',
        'Answer the enquiry question; say whether the hypothesis is supported, with data; evaluate reliability (sample size, timing, equipment errors) and suggest improvements.',
      ],
      more: [
        ['Exam-style question', [
          'To what extent were your conclusions reliable? [9 marks + 3 SPaG]',
          '✓ Restate your conclusion and the evidence it was based on',
          '✓ Strengths: e.g. a large sample, repeated measurements, a clear method',
          '✓ Weaknesses: e.g. one day only, equipment errors, small sample size, anomalies',
          '✓ Improvements: more sites, different times of year',
          '✓ Level 3: a clear judgement on how reliable the conclusions are, with specific details from your own enquiry',
        ]],
        ['Common mistakes', [
          'Saying the results were reliable because they matched what you expected: reliability is about whether the method gives consistent results.',
        ]],
      ],
      figs: [
        ['', 'g-enquiry', 'Evaluation is the last stage of the enquiry.'],
      ],
      g9: 'Learn the specific details of your own two enquiries: location, question, methods and findings. Exam questions ask about “your” fieldwork.',
    },
  });

  /* ============ Skills and exam technique ============ */
  add('gskill', {

    /* ---- Geographical skills ---- */
    'Map skills': {
      s: 'Ordnance Survey (OS) and atlas skills.',
      p: [
        '<b>Four-figure grid reference:</b> identifies a grid square; go along the corridor, then up the stairs.',
        '<b>Six-figure grid reference:</b> identifies a point within a square, to the nearest tenth.',
        '<b>Contour lines:</b> join points of equal height; close together means steep.',
        '<b>Scale:</b> on a 1:50,000 map, 2 cm represents 1 km; on 1:25,000, 4 cm represents 1 km.',
        '<b>Compass directions:</b> use the eight points (N, NE, E, SE, S, SW, W, NW).',
        'Four- and six-figure grid references, scale and distance, contour lines and spot heights, compass directions, map symbols, describing location and relief.',
        '<b>Grid references:</b> “along the corridor and up the stairs”: eastings (across) first, then northings (up).',
        '<b>Distance:</b> measure on the map, then use the scale; on a 1:50,000 map, 1 cm is 500 m.',
        '<b>Relief:</b> the shape and height of the land, shown by contours, spot heights and triangulation pillars.',
      ],
      more: [
        ['Exam-style question', [
          'Give the six-figure grid reference of the church in the map extract. [1 mark]',
          '✓ Eastings first (along the bottom), then northings (up the side), each estimated to tenths of a square',
          'Using the map extract, describe the relief of the area. [3 marks]',
          '✓ Use heights with units from contours or spot heights (1)',
          '✓ Say where it is steep (contours close together) and where it is gentle (1)',
          '✓ Use grid references and compass directions to locate features (1)',
        ]],
        ['Common mistakes', [
          'Giving northings before eastings.',
          'Forgetting units or direction when describing location.',
        ]],
      ],
      figs: [
        ['', 'g-gridref', 'Four- and six-figure grid references.'],
        ['', 'g-contours', 'Reading contours: steep and gentle slopes.'],
      ],
      g9: 'Use four- and six-figure grid references, scale, contour lines and compass directions accurately.',
    },
    'Graphs and charts': {
      s: 'Choosing and reading graphs.',
      p: [
        '<b>Line graph:</b> shows change over time.',
        '<b>Bar chart:</b> compares categories.',
        '<b>Scatter graph:</b> shows a relationship between two variables.',
        '<b>Choropleth map:</b> areas shaded by value.',
        '<b>Population pyramid:</b> shows the age and sex structure of a population.',
        '<b>Climate graph:</b> bars for rainfall and a line for temperature.',
        'Line, bar, pie, scatter, population pyramids, climate graphs, choropleth maps, flow lines. Describe trends with figures (“rose from 20% to 45% between 2000 and 2020”).',
      ],
      more: [
        ['Exam-style question', [
          'Describe the pattern shown on the graph. [3 marks]',
          '✓ State the overall trend (1)',
          '✓ Use figures from the graph, with units (1)',
          '✓ Identify any anomaly or change in the trend (1)',
        ]],
        ['Common mistakes', [
          'Describing a graph without using numbers from it.',
          'Explaining when asked to describe: say what it shows, not why.',
        ]],
      ],
      figs: [
        ['', 'g-climate-graph', 'Reading a climate graph.'],
      ],
      g9: 'Choose the right graph, label axes, and describe trends using data.',
    },
    'Statistics': {
      s: 'Calculations you may be asked to do.',
      p: [
        '<b>Mean:</b> total divided by the number of values.',
        '<b>Median:</b> the middle value when in order.',
        '<b>Mode:</b> the most common value.',
        '<b>Range:</b> highest minus lowest.',
        '<b>Interquartile range:</b> upper quartile minus lower quartile; shows the spread of the middle half.',
        '<b>Percentage change:</b> (new − old) ÷ old × 100.',
        'Mean, median, mode, range, interquartile range, percentage change; lines of best fit; identify correlation.',
      ],
      more: [
        ['Exam-style question', [
          'The values are 4, 7, 9, 9, 12, 15, 21. Calculate the median and the range. [2 marks]',
          '✓ Median: the middle value, 9 (1)',
          '✓ Range: 21 − 4 = 17 (1)',
          'A town’s population grew from 40,000 to 52,000. Calculate the percentage increase. [2 marks]',
          '✓ (52,000 − 40,000) ÷ 40,000 × 100 (1)',
          '✓ = 30% (1)',
        ]],
        ['Common mistakes', [
          'Forgetting to put the values in order before finding the median.',
          'Dividing by the new value instead of the old one in percentage change.',
        ]],
      ],
      g9: 'Use mean, median, mode, range, interquartile range and percentages to describe data.',
    },

    /* ---- Exam technique ---- */
    'Command words': {
      s: 'The command word tells you what to do.',
      p: [
        '<b>Describe:</b> say what something is like or what a graph shows, with figures.',
        '<b>Explain:</b> give reasons why.',
        '<b>Suggest:</b> apply your knowledge to an unfamiliar situation.',
        '<b>Assess:</b> weigh up how important or effective something is.',
        '<b>Evaluate:</b> judge strengths and weaknesses and reach a conclusion.',
        '<b>To what extent:</b> argue both sides and give a clear judgement.',
        '<b>Compare:</b> say how two things are similar and different, using words like whereas and however.',
        '<b>Justify:</b> give evidence to support your decision.',
        '<b>Calculate:</b> work out a value; show your working and units.',
        '<b>Identify / state:</b> name or give a short fact; no explanation needed.',
      ],
      more: [
        ['Exam-style question', [
          'What is the difference between “describe” and “explain”? [2 marks]',
          '✓ Describe means say what something is like or what a graph shows (1)',
          '✓ Explain means give reasons why it happens, using “because” or “so” (1)',
        ]],
        ['Common mistakes', [
          'Describing when the question says explain: describing earns no marks for reasons.',
        ]],
      ],
      figs: [
        ['', 'g-command', 'Command words and what they want.'],
      ],
      g9: '“Describe” means say what you see; “explain” means give reasons; “evaluate” means weigh up and reach a judgement.',
    },
    'The 9-mark question': {
      s: 'The biggest questions on each paper, often with 3 extra marks for SPaG.',
      p: [
        'Plan for a minute: decide your judgement first.',
        'Make 3 developed points, each with case study evidence such as dates and figures.',
        'Consider the other side.',
        'Finish with a clear, justified conclusion.',
        'Check spelling, punctuation and key terms for the SPaG marks.',
      ],
      more: [
        ['How to score well', [
          'Use specific case-study detail; consider both sides; reach a clear conclusion that answers the question; check spelling, punctuation and grammar (SPaG marks on some questions).',
        ]],
        ['Exam-style question', [
          'How are 9-mark questions marked? [Exam technique]',
          '✓ Level 3 (7–9): thorough knowledge, well-developed points, specific case-study detail, a clear and justified conclusion',
          '✓ Level 2 (4–6): reasonable knowledge, some development, some evaluation',
          '✓ Level 1 (1–3): basic, simple points with little evaluation',
          '✓ SPaG (up to 3 extra on some questions): accurate spelling, punctuation and grammar, with specialist terms used well',
        ]],
        ['Common mistakes', [
          'Leaving the conclusion to the last line: decide your view first and argue it all the way through.',
          'Writing lots of points without developing any of them.',
        ]],
      ],
      figs: [
        ['', 'g-9mark', 'A plan for a 9-mark answer.'],
      ],
      g9: 'Make a clear argument, use case study evidence, and reach a justified conclusion.',
    },
    'Timing': {
      s: 'About a minute per mark.',
      p: [
        '<b>Papers 1 and 2:</b> 90 minutes for 88 marks.',
        '<b>Paper 3:</b> 75 minutes for 76 marks.',
        'Spend about 13–14 minutes on each 9-mark question, including planning.',
        'On Paper 1 you answer two of the three landscapes (coasts, rivers, glacial): only the two you studied.',
        'Leave five minutes at the end to check your answers and SPaG.',
      ],
      more: [
        ['Exam-style question', [
          'How long should you spend on a 6-mark question in Paper 1? [Exam technique]',
          '✓ About a minute per mark: roughly 6–7 minutes, including reading the question and planning',
        ]],
        ['Common mistakes', [
          'Answering all three Paper 1 landscapes: answer only the two you studied.',
        ]],
      ],
      figs: [
        ['', 'g-papers', 'The three papers at a glance.'],
      ],
      g9: 'Spend about a minute per mark and leave time to check your answers.',
    },
  });
})();
