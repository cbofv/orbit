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
  /* ============ 3.1.3 Physical landscapes in the UK ============ */
  add('gcoast', {
    'Waves': {
      more: [['In more depth', ['Waves are formed by wind blowing over the sea; their size depends on wind strength, duration and the fetch (distance of open water the wind blows over).', 'Constructive waves: low, long wavelength, strong swash and weak backwash; they build up beaches.', 'Destructive waves: high, steep, frequent, with a strong backwash; they erode beaches.']]],
    },
    'Weathering and mass movement': {
      more: [['In more depth', ['Mechanical weathering: freeze-thaw breaks rock when water in cracks freezes and expands. Chemical weathering: e.g. carbonation of limestone by weak acid in rainwater.', 'Mass movement: sliding (landslides), slumping (rotational slips, common on clay cliffs when saturated), rockfalls.']]],
    },
    'Erosion, transport and deposition': {
      more: [['In more depth', ['Erosion: hydraulic action (force of water and compressed air in cracks), abrasion (rocks thrown at the cliff), attrition (rocks knock together and become smaller and rounder).', 'Transport: solution, suspension, saltation, traction; longshore drift moves sediment along the coast in the direction of the prevailing wind (swash at an angle, backwash straight down).', 'Deposition happens when the sea loses energy, in sheltered bays or where waves are constructive.']]],
    },
    'Landforms of erosion': {
      more: [['In more depth', ['Headlands and bays form on discordant coastlines, where bands of hard and soft rock meet the coast at right angles; soft rock erodes faster to form bays.', 'Cave → arch → stack → stump: waves erode a crack in a headland into a cave; caves on both sides break through to form an arch; the roof collapses leaving a stack, which erodes into a stump.', 'Wave-cut platforms: erosion between high and low tide forms a notch; the cliff above collapses; repeated, the cliff retreats, leaving a rocky platform.']]],
    },
    'Landforms of deposition': {
      more: [['In more depth', ['Beaches: sand (gently sloping) and shingle (steeper).', 'Sand dunes form where sand is blown inland and trapped by vegetation (marram grass), developing from embryo to mature dunes.', 'Spits: longshore drift carries sediment past a bend in the coastline; it builds out into the sea; the end curves (recurved) when the wind changes; a salt marsh forms behind it.', 'Bars: a spit grows across a bay, cutting off a lagoon.']]],
    },
    'Hard engineering': {
      more: [['In more depth', ['Sea walls: concrete walls that reflect waves; effective but expensive (about £10,000 per metre) and can increase erosion at the base.', 'Groynes: wooden or rock barriers that trap sediment moved by longshore drift, building a wider beach; but starve beaches further down the coast.', 'Rock armour (rip-rap): large boulders absorb wave energy; relatively cheap but can look out of place.', 'Gabions: wire cages of rocks; cheap but ugly and short-lived.']]],
    },
    'Soft engineering': {
      more: [['In more depth', ['Beach nourishment (replenishment): adding sand or shingle to make the beach wider, absorbing wave energy; looks natural but must be repeated.', 'Beach reprofiling: moving sediment from the lower to the upper beach.', 'Dune regeneration: planting marram grass, fencing off areas, creating boardwalks.']]],
    },
    'Managed retreat': {
      more: [['In more depth', ['Allowing the sea to flood low-value land, creating salt marshes that absorb wave energy and provide habitats.', 'Example: the Medmerry managed realignment scheme in West Sussex (2013), the UK’s largest at the time, creating new intertidal habitat while protecting homes behind new embankments.', 'Shoreline Management Plans decide whether to “hold the line”, “advance the line”, carry out “managed realignment” or take “no active intervention”.']]],
    },
    'Coastal landforms: the Dorset coast': {
      s: 'A named UK coastline with landforms of erosion and deposition: the Isle of Purbeck, Dorset (Jurassic Coast).',
      p: ['<b>Location:</b> the Isle of Purbeck on the Jurassic Coast, a World Heritage Site in Dorset.', '<b>Discordant coast:</b> bands of chalk, clay and limestone meet the coast at right angles, forming headlands (Ballard Point, Durlston Head) and bays (Swanage Bay in soft clay, Studland Bay).', '<b>Erosional landforms:</b> Old Harry Rocks is a chalk stack and stump at Handfast Point; Durdle Door is a limestone arch.', '<b>Concordant coast:</b> further west, Lulworth Cove formed where the sea broke through hard limestone and eroded the softer clay behind.', '<b>Depositional landforms:</b> Studland Bay has sand dunes, and Swanage Bay has a sandy beach.'],
      g9: 'Name a specific landform, say which rock it is in, and explain the process that formed it. That earns more marks than a general description.',
    },
    'Coastal management: Lyme Regis': {
      s: 'A coastal management scheme in Dorset that protects the town from erosion and landslides.',
      p: ['<b>Location:</b> Lyme Regis, a small town on the Dorset coast with about 3,500 residents and many tourists.', '<b>Problem:</b> weak clay and limestone cliffs, landslides and erosion threatened homes, roads and the seafront.', '<b>Scheme:</b> a multi-phase Environmental Improvement Scheme run by the council and Environment Agency since the 1990s.', '<b>Hard engineering:</b> new sea walls and promenades, rock armour and a rock revetment.', '<b>Soft engineering:</b> beach nourishment with sand and shingle; a wider beach for tourists.', '<b>Slope stabilisation:</b> drainage and soil nails to stop landslides.', '<b>Phase IV:</b> a new 390 m sea wall completed in 2015 at a cost of about £20 million.'],
      more: [['Evaluation', ['Benefits: homes and businesses protected; the beach attracts more tourists; better access to the seafront.', 'Problems: very expensive; some people felt the hard engineering looked unnatural; it can affect sediment supply further along the coast.']]],
    },
  }, { 'Case studies': ['Coastal landforms: the Dorset coast', 'Coastal management: Lyme Regis'] });

  add('griver', {
    'River profiles': {
      more: [['In more depth', ['Long profile: steep in the upper course, getting gentler towards the mouth. Cross profile: a narrow, steep V-shaped valley in the upper course; wider and flatter downstream with a wide floodplain in the lower course.']]],
    },
    'River processes': {
      more: [['In more depth', ['Erosion: hydraulic action, abrasion, attrition and solution (dissolving soluble rock). Vertical erosion deepens the channel in the upper course; lateral erosion widens it further downstream.', 'Transport: traction, saltation, suspension and solution.', 'Deposition happens when the river loses energy: on the inside of meanders, on floodplains during floods, and at the mouth.']]],
    },
    'Upper course landforms': {
      more: [['In more depth', ['Interlocking spurs: the river winds around areas of hard rock, eroding vertically.', 'Waterfalls form where hard rock lies on top of softer rock: the soft rock erodes faster, undercutting the hard rock and forming an overhang, which collapses; a plunge pool forms below and the waterfall retreats upstream, leaving a gorge.']]],
    },
    'Middle and lower course landforms': {
      more: [['In more depth', ['Meanders: fastest flow on the outside bend erodes a river cliff; slower flow on the inside deposits a slip-off slope.', 'Ox-bow lakes: erosion narrows the neck of a meander; during a flood the river cuts through; deposition seals off the old loop.', 'Floodplains are built up by deposition during floods; levées form because the coarsest sediment is dropped first next to the channel.', 'Estuaries: tidal river mouths with mudflats and salt marshes.']]],
    },
    'Causes of flooding': {
      more: [['In more depth', ['Physical: prolonged rainfall saturating the soil, heavy rainfall, steep slopes, impermeable rock, snowmelt.', 'Human: urbanisation (impermeable surfaces and drains increase run-off), deforestation (less interception), agriculture.']]],
    },
    'Flood hydrographs': {
      more: [['In more depth', ['A hydrograph shows rainfall (bars) and discharge (line) over time.', 'Lag time: the time between peak rainfall and peak discharge. A short lag time and high peak mean a “flashy” river with higher flood risk.', 'Factors: steep slopes, impermeable surfaces, saturated ground, small circular drainage basins and lack of vegetation shorten the lag time.']]],
    },
    'Hard engineering': {
      more: [['In more depth', ['Dams and reservoirs: control discharge; also provide water and hydro-electric power; very expensive and flood land.', 'Channel straightening: water flows away faster; can increase flooding downstream.', 'Embankments (artificial levées): raise the banks; can fail catastrophically.', 'Flood relief channels: divert water around a town.']]],
    },
    'Soft engineering': {
      more: [['In more depth', ['Flood warnings and preparation (Environment Agency warnings, sandbags, raising electrics).', 'Floodplain zoning: restricting building on high-risk land.', 'Planting trees (afforestation) increases interception and lag time.', 'River restoration: returning the river to its natural course and wetlands so the floodplain stores water.']]],
    },
    'River landforms: the River Tees': {
      s: 'A named UK river valley showing landforms from source to mouth.',
      p: ['<b>Location:</b> rises in the North Pennines on Cross Fell and flows about 137 km east to the North Sea at Middlesbrough.', '<b>Upper course:</b> High Force, a waterfall about 21 m high, forms where hard whinstone (dolerite) overlies softer limestone and shale. A gorge about 700 m long has formed below as the waterfall retreated.', '<b>Middle course:</b> meanders and interlocking spurs; near Yarm the river forms large meanders.', '<b>Lower course:</b> ox-bow lakes and floodplains; the Tees estuary has mudflats and salt marshes at Teesmouth.'],
      g9: 'Name the rock types at High Force: examiners reward explaining why the waterfall formed there.',
    },
    'Flood management: Banbury': {
      s: 'A flood management scheme in Banbury, Oxfordshire.',
      p: ['<b>Problem:</b> Banbury, on the River Cherwell, flooded in 1998 and 2007. Homes, businesses, roads and the railway were affected.', '<b>Scheme:</b> completed in 2012 at a cost of about £18.5 million.', '<b>Embankment:</b> 2.9 km long; with Hardwick Hill, it creates a flood storage area holding about 3 million m³ of water.', '<b>Other measures:</b> a raised section of the A361 road, a new pumping station, and wildlife habitats such as ponds and hedgerows.'],
      more: [['Evaluation', ['Social: over 400 homes and 70 businesses better protected; less stress and fewer insurance problems.', 'Economic: cost-benefit analysis showed damage avoided outweighs the cost; the main road and railway stay open.', 'Environmental: the new habitats increased biodiversity; the embankment changes the landscape.']]],
    },
  }, { 'Case studies': ['River landforms: the River Tees', 'Flood management: Banbury'] });

  add('gglac', {
    'Glacial processes': {
      more: [['In more depth', ['The UK was covered by ice during the last glacial period, ending about 10,000 years ago; ice reached as far south as the Bristol Channel.', 'Erosion: freeze-thaw weathering, abrasion (rocks in the base of the glacier scrape the bedrock), plucking (meltwater freezes onto rock and pulls it away when the glacier moves).', 'Movement: rotational slip in corries, basal sliding. Transport: material carried on, in and under the ice; bulldozing. Deposition: when the ice melts, it drops unsorted till.']]],
    },
    'Landforms of erosion': {
      more: [['In more depth', ['Corrie: an armchair-shaped hollow formed by rotational slip, plucking and abrasion; often contains a tarn.', 'Arête: a knife-edge ridge between two corries. Pyramidal peak: three or more corries form a peak.', 'Glacial trough (U-shaped valley): ice erodes a V-shaped river valley into a wide, steep-sided valley; truncated spurs and hanging valleys form; ribbon lakes fill hollows on the valley floor.']]],
    },
    'Landforms of transport and deposition': {
      more: [['In more depth', ['Erratics: boulders carried far from their source and dropped on different rock.', 'Moraine: lateral (sides), medial (middle, where glaciers join), terminal (end) and ground moraine.', 'Drumlins: egg-shaped hills of till, with the steep end facing the direction the ice came from.']]],
    },
    'Land use in glaciated areas': {
      more: [['In more depth', ['Uses: farming (sheep on the uplands), forestry, quarrying (slate), water supply (reservoirs such as Thirlmere), tourism.', 'Conflicts: tourism v farming (gates left open, dogs worrying sheep), quarrying v conservation, development v the national park.']]],
    },
    'Tourism in glaciated areas': {
      more: [['Example: the Lake District', ['The Lake District National Park in Cumbria attracts over 15 million visitors a year and is a World Heritage Site (2017).', 'Attractions: lakes (Windermere), mountains (Scafell Pike, Helvellyn), walking, water sports, Beatrix Potter heritage.', 'Impacts: tourism supports thousands of jobs, but brings traffic congestion, footpath erosion, litter and high house prices (second homes) that push out local people.', 'Management: the “Fix the Fells” project repairs eroded footpaths; park-and-ride and bus services; speed limits on Windermere; encouraging visitors to spread out across the year.']]],
    },
    'Glacial landforms: the Lake District': {
      s: 'A named UK upland area with landforms of glacial erosion and deposition.',
      p: ['<b>Helvellyn:</b> Red Tarn sits in a corrie, with arêtes on either side: Striding Edge and Swirral Edge.', '<b>Pyramidal peak:</b> Pike of Stickle and similar sharp peaks.', '<b>Glacial troughs:</b> U-shaped valleys such as Great Langdale.', '<b>Ribbon lakes:</b> Windermere, England’s largest lake, and Wast Water.', '<b>Hanging valleys and waterfalls:</b> Aira Force, for example.', '<b>Deposition:</b> moraines and drumlins in the valley floors.'],
    },
  }, { 'Case studies': ['Glacial landforms: the Lake District'] });
})();
