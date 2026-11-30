/* The Orchard: deeper Geography notes (AQA GCSE Geography 8035).
   Added to the notes in app.js by applyExtraNotes(). New case-study subtopics are added with `groups`.
   Case studies follow the examples most used with AQA (Oxford/Hodder textbooks); schools may teach others. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 3.1.1 The challenge of natural hazards ============ */
  add('ghaz', {
    'What is a natural hazard?': {
      more: [['In more depth', ['A natural event becomes a hazard only when it affects people: an earthquake in an empty desert is a natural event, not a hazard.', 'Hazard risk increases with vulnerability (poverty, poor buildings, lack of warning systems) and exposure (more people living in hazardous places), and falls with capacity to cope (wealth, planning, emergency services).', 'Climate change is increasing the risk from some weather hazards, such as flooding and heatwaves.']]],
    },
    'Plate tectonics': {
      more: [['In more depth', ['Plate tectonics theory explains that the lithosphere is broken into plates that move a few centimetres a year.', 'Earthquakes and volcanoes are concentrated in belts along plate margins, especially the “Ring of Fire” around the Pacific Ocean.', 'Some volcanoes form away from margins over hotspots, such as Hawaii.']], ['Common mistakes', ['Saying the core moves the plates directly: heat from the core drives convection in the mantle, and slab pull at subduction zones is now thought to be very important.']]],
    },
    'Plate margins': {
      more: [['In more depth', ['Destructive: oceanic crust subducts beneath continental crust; friction and pressure build up, then release as earthquakes; the melting plate creates magma that rises to form steep composite volcanoes (e.g. the Andes, Japan).', 'Constructive: plates move apart; magma rises to fill the gap, forming shield volcanoes and gentle eruptions; small earthquakes (e.g. Iceland on the Mid-Atlantic Ridge).', 'Conservative: plates move past each other in the same or different directions; they stick, pressure builds, then they slip suddenly causing earthquakes (e.g. San Andreas Fault, California).', 'Collision: two continental plates meet; neither subducts, so rock is pushed up into fold mountains (the Himalayas) with earthquakes.']], ['Common mistakes', ['Saying volcanoes form at conservative margins: they don’t, because no crust is created or destroyed.']]],
    },
    'Effects and responses': {
      more: [['In more depth', ['Effects and responses vary with wealth: HICs usually have fewer deaths (stronger buildings, warning systems, emergency services) but higher economic losses (expensive property and infrastructure); LICs often have more deaths and rely on international aid.', 'Exam questions often ask you to “compare” two named examples: use specific figures and link each difference to a reason.']]],
    },
    'Christchurch earthquake 2011': {
      more: [['More facts and figures', ['Shallow focus about 5 km deep, about 10 km from the city centre, so shaking was very strong.', 'About 7,000 people were injured; roughly 100,000 buildings were damaged and around 10,000 homes had to be demolished.', 'Liquefaction brought up hundreds of thousands of tonnes of silt; around 80% of the city lost electricity.', 'Rebuilding cost was estimated at around NZ$40 billion; much was covered by insurance (New Zealand’s Earthquake Commission).', 'The Cricket World Cup matches due in Christchurch were moved, and tourism fell.']], ['Exam tip', ['A strong answer explains why deaths were relatively low (building codes, emergency services) while economic costs were high (expensive infrastructure).']]],
    },
    'Nepal earthquake 2015': {
      more: [['More facts and figures', ['The epicentre was about 80 km north-west of Kathmandu, with a shallow focus.', 'Around 22,000 people were injured and about 3 million were made homeless; about 600,000 homes were destroyed.', 'Damage was estimated at about US$5 billion, around a quarter of Nepal’s GDP.', 'Tourism, a key source of income, fell sharply; aftershocks (including a 7.3 magnitude on 12 May) caused further damage.', 'Aid came from countries including the UK, India and China; charities such as the Red Cross provided tents and medical care.']]],
    },
    'Why people live near tectonic hazards': {
      more: [['In more depth', ['Example: about 2 million people live near Mount Etna in Sicily because of fertile volcanic soils for vineyards and citrus, tourism and jobs.', 'Iceland uses geothermal energy to heat most of its homes.', 'Better monitoring and building design make people feel safer, and in poorer areas people may have no choice.']]],
    },
    'Reducing tectonic risk': {
      more: [['In more depth', ['Monitoring volcanoes: tiltmeters, seismometers, gas sampling and satellite images detect magma moving.', 'Earthquake-resistant buildings: deep foundations, steel frames, cross-bracing, shock absorbers in foundations (base isolation), shatterproof glass.', 'Japan holds national earthquake drills on 1 September each year; hazard maps keep building away from high-risk areas.', 'These measures cost money, so HICs can do more than LICs.']]],
    },
    'Global atmospheric circulation': {
      more: [['In more depth', ['At the equator, intense heating makes air rise, forming low pressure, clouds and heavy rain (tropical rainforests).', 'The air spreads out and sinks at about 30° north and south, forming high pressure and dry conditions (hot deserts).', 'Surface winds blow from high to low pressure: the trade winds blow towards the equator; westerlies blow towards the poles, bringing the UK’s mild, wet weather.']]],
    },
    'Tropical storms': {
      more: [['How a tropical storm forms', ['Warm ocean (27 °C or more) heats air, which rises rapidly, creating very low pressure.', 'Water vapour condenses as the air rises, releasing heat energy that powers the storm.', 'The Coriolis effect makes the storm spin; it moves westwards with the trade winds.', 'More air is drawn in and rises, and the storm grows; it weakens over land or cooler water as its energy supply is cut off.'], ], ['Climate change', ['Warmer oceans may make tropical storms more intense (stronger winds, heavier rain) and may extend the areas where they form, though the total number may not increase.']]],
    },
    'Typhoon Haiyan 2013': {
      more: [['More facts and figures', ['Struck the Philippines on 8 November 2013; one of the strongest tropical storms ever recorded at landfall, with winds of about 315 km/h.', 'A storm surge of about 5 m flooded coastal areas, especially the city of Tacloban.', 'About 6,300 people died and around 4 million were displaced; about 1 million homes were damaged or destroyed.', 'Immediate responses: the government evacuated around 800,000 people beforehand; international aid (including from the UK) sent food, water and field hospitals.', 'Long-term responses: rebuilding with storm-resistant buildings, new storm shelters, mangrove replanting and a “no-build zone” along the coast.']]],
    },
    'Reducing tropical storm risk': {
      more: [['In more depth', ['Monitoring: satellites, aircraft and weather stations track storms. Prediction: computer models forecast paths several days ahead (the US National Hurricane Center).', 'Protection: storm shelters, sea walls, buildings on stilts, strengthened roofs. Planning: evacuation routes, warnings, education and drills.']]],
    },
    'UK weather hazards': {
      more: [['In more depth', ['Types: storms and strong winds, heavy rain and flooding, snow and ice, drought, heatwaves, fog.', 'Weather in the UK is becoming more extreme: evidence includes more frequent record temperatures and heavy rainfall events.']]],
    },
    'UK heatwave 2022': {
      more: [['More facts and figures', ['On 19 July 2022 the UK recorded its first temperature above 40 °C: 40.3 °C at Coningsby, Lincolnshire.', 'Cause: a plume of hot air from Africa and Europe, held in place by high pressure.', 'Social impacts: excess deaths, mainly among older people; heat-related illness. Economic: rail lines buckled and services were cancelled; lost productivity. Environmental: wildfires (for example at Wennington, east London, where homes were destroyed); drought and hosepipe bans followed.', 'Management: the Met Office issued its first red extreme-heat warning; advice to stay indoors and drink water; water companies imposed hosepipe bans.']]],
    },
    'Evidence for climate change': {
      more: [['In more depth', ['The Quaternary period (the last 2.6 million years) has had glacial and interglacial periods.', 'Evidence: ice cores (bubbles of air show past CO₂ and temperatures over 800,000 years), tree rings, pollen analysis, historical records (dates of harvests and frost fairs), temperature records since 1850, retreating glaciers and rising sea levels.', 'Global average temperature has risen by about 1.1–1.2 °C since the late 19th century.']]],
    },
    'Causes of climate change': {
      more: [['In more depth', ['Natural: Milankovitch cycles (changes in the Earth’s orbit), solar output (sunspots), volcanic eruptions (ash and sulfur dioxide reflect sunlight, cooling the Earth for a year or two).', 'Human: burning fossil fuels (CO₂), agriculture (methane from cattle and rice), deforestation (less CO₂ absorbed) — the enhanced greenhouse effect.']]],
    },
    'Effects of climate change': {
      more: [['In more depth', ['On people: flooding of low-lying coasts (Bangladesh, the Maldives), crop failure and food shortages, water shortages, more heat-related deaths, climate migration.', 'On the environment: melting ice and rising sea levels, coral bleaching, species extinctions, changing ecosystems and more extreme weather.']]],
    },
    'Mitigation': {
      more: [['In more depth', ['Mitigation reduces the causes of climate change: alternative energy (wind, solar, nuclear), carbon capture and storage, planting trees, international agreements (the Paris Agreement, 2015).']]],
    },
    'Adaptation': {
      more: [['In more depth', ['Adaptation responds to the effects: changing farming (drought-resistant crops), managing water supply (reservoirs, water meters), reducing risk from sea level rise (sea walls, raised homes, managed retreat).']]],
    },
  });

  /* ============ 3.1.2 The living world ============ */
  add('gliv', {
    'Ecosystem basics': {
      more: [['In more depth', ['An ecosystem is a natural system of plants, animals (biotic) and their environment (abiotic: climate, soil, water).', 'Producers, consumers, decomposers, food chains and food webs show how energy and nutrients move.', 'Nutrient cycling: nutrients move between the biomass, litter and soil.', 'A change to one component (for example removing a predator or draining a pond) affects the others.']]],
    },
    'Global ecosystems': {
      more: [['In more depth', ['Large-scale ecosystems (biomes): tropical rainforest near the equator; hot desert around 30° north and south; temperate deciduous forest (UK); tundra and polar in high latitudes; grasslands (savanna); coral reefs.', 'Their distribution is controlled mainly by climate (temperature and rainfall), linked to global atmospheric circulation.']]],
    },
    'Small-scale UK ecosystem: Lower Lea Valley': {
      more: [['In more depth', ['A small-scale UK ecosystem example: wetlands and rivers in the Lower Lea Valley in east London, restored as part of the 2012 Olympic Park.', 'Producers (reeds, grasses), consumers (insects, fish, kingfishers, otters), decomposers (fungi, bacteria); nutrients recycled from dead material.', 'Restoration created new wetland habitats, cleaned the river and increased biodiversity, showing how changes to one component affect the whole ecosystem.']]],
    },
    'Rainforest characteristics': {
      more: [['In more depth', ['Climate: hot (about 27 °C all year) and wet (over 2000 mm rainfall), with little seasonal change.', 'Soils: thin, nutrient-poor latosols, because heavy rain leaches nutrients and nutrients are quickly taken up by plants.', 'Layers: emergents (up to 50 m), canopy, under-canopy, shrub layer and forest floor.', 'Interdependence: plants, animals, soil, climate, water and people depend on each other; high biodiversity.', 'Issues: deforestation threatens biodiversity, and rainforests store large amounts of carbon.']]],
    },
    'Rainforest adaptations': {
      more: [['In more depth', ['Plants: drip tips shed water; buttress roots support tall trees in shallow soil; lianas climb to the light; epiphytes grow on other plants to reach light.', 'Animals: camouflage (chameleons), climbing (spider monkeys with prehensile tails), nocturnal behaviour, specialised diets.']]],
    },
    'Deforestation in Malaysia': {
      more: [['More facts and figures', ['Malaysia, in South-East Asia, has some of the world’s oldest rainforests; it has lost a large share of its forest since the 1970s, with one of the highest deforestation rates in the world in the 2000s.', 'Causes: logging (timber is a valuable export), palm oil plantations (Malaysia is one of the world’s largest producers), commercial farming, mineral extraction (tin, copper), road building, population pressure, and energy development: the Bakun Dam in Sarawak flooded about 700 km² of forest.', 'Impacts: economic development and jobs (palm oil employs hundreds of thousands); but soil erosion, loss of biodiversity, river pollution, displacement of indigenous people, and contribution to climate change.']]],
    },
    'Value of rainforests': {
      more: [['In more depth', ['Goods: timber, food (nuts, fruit), medicines (about a quarter of modern medicines come from rainforest plants), rubber.', 'Services: absorb CO₂ (carbon sink), produce oxygen, regulate the water cycle, protect soils, home to indigenous people, tourism.']]],
    },
    'Managing rainforests sustainably': {
      more: [['In more depth', ['Selective logging and replanting (only mature trees felled); conservation and national parks; ecotourism; international agreements (FSC certification of timber, CITES); debt reduction (debt-for-nature swaps); education.']]],
    },
    'Cold environment characteristics': {
      more: [['In more depth', ['Polar (very cold, dry, ice-covered: Antarctica) and tundra (long cold winters, short summers, permafrost, low-growing plants: northern Canada, Alaska, Svalbard).', 'Permafrost: ground frozen for at least two years; the top active layer thaws in summer.', 'Low biodiversity, slow growth and slow decomposition make these environments fragile.']]],
    },
    'Cold environment adaptations': {
      more: [['In more depth', ['Plants: low-growing to avoid wind; shallow roots above the permafrost; small leaves to reduce water loss; dark colours to absorb heat; short life cycles in the brief summer.', 'Animals: thick fur and fat (polar bears, Arctic foxes), white camouflage, small ears to reduce heat loss, migration (caribou) and hibernation.']]],
    },
    'Svalbard': {
      more: [['More facts and figures', ['Svalbard is a Norwegian archipelago at about 78° north in the Arctic Ocean; about 60% is covered by glaciers.', 'Population about 2,500–3,000, mostly in Longyearbyen.', 'Opportunities: coal mining (historically the main industry, now being phased out), tourism (cruise ships, wildlife and Northern Lights), scientific research (the Svalbard Global Seed Vault), fishing.', 'Challenges: extreme cold, darkness for four months of winter, inaccessibility, building on permafrost (buildings on stilts so heat doesn’t melt it), polar bears.']]],
    },
    'Value and threats': {
      more: [['In more depth', ['Value: wilderness areas with unique ecosystems; scientific research (ice cores); resources (oil, gas, minerals, fish); tourism; indigenous cultures.', 'Threats: oil spills, mining, tourism pressure, climate change melting permafrost and sea ice.']]],
    },
    'Managing cold environments': {
      more: [['In more depth', ['Strategies: international agreements (the Antarctic Treaty bans mining and military activity), conservation groups (WWF), government controls on development, use of technology (raised pipelines such as the Trans-Alaska pipeline, built on stilts so warm oil doesn’t melt permafrost and wildlife can pass), careful tourism management.']]],
    },
  });
})();
