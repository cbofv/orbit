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
  /* ============ 3.2.1 Urban issues and challenges ============ */
  add('gurb', {
    'Urbanisation': {
      more: [['In more depth', ['Urbanisation is the increase in the proportion of people living in towns and cities. Over half the world’s population is now urban.', 'Rates are fastest in LICs and NEEs, driven by rural–urban migration (push factors: poverty, lack of services, conflict; pull factors: jobs, services, safety) and natural increase (young migrants have children).', 'Megacities have over 10 million people; most are in LICs and NEEs (e.g. Lagos, Mumbai).']]],
    },
    'Rio de Janeiro': {
      more: [['More facts and figures', ['Rio is Brazil’s second-largest city (about 6.7 million in the city, about 13 million in the metropolitan area), in the south-east of Brazil.', 'Importance: a major port; tourism (Christ the Redeemer, Copacabana); offshore oil; hosted the 2014 World Cup final and 2016 Olympics.', 'Growth: migration from poorer north-east Brazil and natural increase.', 'Opportunities: better healthcare and education, jobs in industry and services, water and electricity supplies improved.', 'Challenges: around 1.4 million people live in favelas such as Rocinha; lack of sanitation; unemployment and informal work; crime and drug gangs; traffic congestion and air and water pollution (Guanabara Bay).']]],
    },
    'Favela Bairro Project': {
      more: [['More facts and figures', ['A site-and-service scheme from 1995 to 2008, improving about 250 favelas and helping around 250,000 people.', 'Improvements: paved roads, sanitation and water, electricity, health and education centres, legal land rights so people could improve their homes.', 'Evaluation: living conditions improved, but the money ran out, the scheme didn’t reach every favela, and rents rose in improved areas, pushing some poorer residents out.']]],
    },
    'UK population and cities': {
      more: [['In more depth', ['The UK population (about 67 million) is unevenly distributed: dense in the south-east and major cities, sparse in upland Scotland and Wales.', 'Major cities: London, Birmingham, Manchester, Leeds, Glasgow.']]],
    },
    'London': {
      more: [['More facts and figures', ['London is the UK capital, with about 9 million people; a global financial centre with major airports and ports.', 'Migration: national (young people for jobs and university) and international (London is one of the world’s most diverse cities).', 'Opportunities: culture (museums, theatres), jobs, transport (the Elizabeth line opened 2022), green spaces (Queen Elizabeth Olympic Park).', 'Challenges: urban deprivation and inequality (e.g. between Kensington and Newham), high house prices, brownfield v greenfield development, waste disposal, traffic and air pollution.', 'Urban regeneration: the Lower Lea Valley and Stratford were regenerated for the 2012 Olympics, creating housing, jobs, parks and transport links.']]],
    },
    'Brick Lane regeneration': {
      more: [['In more depth', ['Brick Lane in Tower Hamlets (east London) declined after the docks and factories closed; it was revitalised through the Bangladeshi community’s “Banglatown” curry houses, markets, art and creative industries.', 'Effects: more tourists and jobs, but rising rents and gentrification may push out long-standing residents and businesses.']]],
    },
    'Sustainable urban living': {
      more: [['In more depth', ['Features: water conservation (rainwater harvesting), energy conservation (insulation, renewable energy), green spaces, waste recycling, sustainable transport.', 'Example: BedZED in Sutton, a sustainable housing development.']]],
    },
    'Curitiba': {
      more: [['More facts and figures', ['Curitiba in southern Brazil is often called one of the world’s greenest cities.', 'Bus Rapid Transit (BRT) system since 1974, with dedicated lanes and tube stations; carries over a million passengers a day, reducing car use.', 'Over 50 m² of green space per person; parks double as flood control areas.', 'Green Exchange: people swap recyclable waste for food or bus tickets; about 70% of waste is recycled.']]],
    },
    'Managing traffic': {
      more: [['In more depth', ['Problems: congestion, air pollution, accidents, longer journey times.', 'Strategies: the London Congestion Charge (2003) and ULEZ; park and ride; cycle lanes (Santander Cycles); improved public transport (Crossrail, trams); bus lanes.']]],
    },
  });

  /* ============ 3.2.2 The changing economic world ============ */
  add('geco', {
    'Development indicators': {
      more: [['In more depth', ['Economic: GNI per head. Social: birth rate, death rate, infant mortality, life expectancy, people per doctor, literacy rate, access to safe water. The HDI combines income, education and life expectancy.', 'Limitations: one indicator can be misleading; averages hide inequality within countries.', 'Countries are classified as HICs, NEEs (e.g. Brazil, China, India, Nigeria) and LICs.']]],
    },
    'Demographic Transition Model': {
      more: [['In more depth', ['Stage 1: high birth and death rates, low population. Stage 2: death rate falls (better healthcare, clean water), population grows rapidly. Stage 3: birth rate falls (contraception, women in work), growth slows. Stage 4: both low, stable. Stage 5: birth rate below death rate, population declines (ageing).', 'LICs are often in stages 2–3; HICs in stages 4–5.']]],
    },
    'Causes of uneven development': {
      more: [['In more depth', ['Physical: extreme climate, natural hazards, landlocked location, poor soils, disease (malaria).', 'Economic: poor trade links, reliance on primary products, debt.', 'Historical: colonialism exploited resources and left weak economies; conflict.']]],
    },
    'Consequences of uneven development': {
      more: [['In more depth', ['Disparities in wealth and health between and within countries.', 'International migration from poorer to richer countries (economic migrants and refugees).']]],
    },
    'Reducing the gap': {
      more: [['In more depth', ['Strategies: investment (TNCs), industrial development, tourism, aid, intermediate technology, fairtrade, debt relief, microfinance loans.']]],
    },
    'Changes in the UK economy': {
      more: [['In more depth', ['Causes: deindustrialisation and the decline of traditional manufacturing (coal, steel, shipbuilding), globalisation (manufacturing moved to cheaper countries), government policies.', 'The UK moved to a post-industrial economy based on services, information technology, finance, research and science and business parks.']]],
    },
    'Post-industrial economy': {
      more: [['In more depth', ['Development of IT, service industries, finance, research and science and business parks.', 'Science park example: Cambridge Science Park, founded by Trinity College in 1970, with about 100 companies and 7,000 workers in high-tech industries, near the university, the M11 and A14.']]],
    },
    'Regional differences and transport': {
      more: [['In more depth', ['North–south divide: higher wages, house prices and life expectancy in the south-east; strategies to reduce it include the Northern Powerhouse, enterprise zones and better transport.', 'Transport improvements: road schemes, rail (HS2, Crossrail), port and airport expansion (Liverpool2 port, Heathrow third runway debate).']]],
    },
    'Nigeria: a newly emerging economy': {
      s: 'The case study of an NEE experiencing rapid economic development and change.',
      p: ['<b>Location and importance:</b> West Africa, on the Gulf of Guinea. Africa’s most populous country, with over 200 million people. One of Africa’s largest economies since its GDP was recalculated in 2014.', '<b>Context:</b> a former British colony, independent since 1960; many ethnic groups and religions; the north is mainly Muslim and drier, the south mainly Christian with more oil and industry.', '<b>Changing economy:</b> oil and gas make up about 90% of exports. Manufacturing is growing, and services such as telecoms, banking and the Nollywood film industry are expanding.', '<b>TNCs:</b> Shell has invested in the Niger Delta, bringing jobs and tax but also oil spills and pollution. Unilever has factories in Lagos. Chinese firms are investing in railways and roads.', '<b>Aid:</b> it targets health (polio and malaria programmes), education and food, including UK aid and NGOs such as Nets for Life. Corruption can divert some of it.', '<b>Environmental impacts:</b> oil spills, gas flaring, deforestation, and air and water pollution in Lagos.', '<b>Quality of life:</b> rising incomes, better healthcare and more phones for many. But wealth is unequal and many people live in poverty, especially in the north.'],
      g9: 'Balance positive and negative effects, and link each one to a specific cause such as TNCs, aid or oil.',
    },
    'Tourism in Jamaica': {
      s: 'An example of tourism reducing the development gap.',
      p: ['<b>Jamaica:</b> a Caribbean island country with beaches, warm climate, coral reefs and culture (Bob Marley, Blue Mountains).', '<b>Economy:</b> tourism is the main industry and brings in over 4 million visitors a year; it provides a large share of GDP and jobs.', '<b>Benefits:</b> jobs in hotels and tours, multiplier effect, foreign currency, and better infrastructure (airports, roads).', '<b>Problems:</b> many jobs are seasonal or low-paid; profits leak to foreign-owned resorts; environmental damage to reefs; all-inclusive resorts keep tourists (and their spending) inside.'],
    },
    'Rural change in the UK': {
      s: 'Social and economic changes in the rural landscape.',
      p: ['<b>Population growth:</b> south Cambridgeshire has grown because of commuters, new housing and high-tech jobs. Pressure on services and house prices has followed.', '<b>Population decline:</b> remote areas such as the Outer Hebrides (Isle of Lewis) are losing young people. Services close and the population is ageing; tourism, renewable energy and crofting support the economy.'],
    },
    'The UK in the wider world': {
      s: 'The UK’s links with the rest of the world.',
      p: ['<b>Trade:</b> trade with Europe, the USA and China.', '<b>Culture:</b> music, film, TV and the Premier League.', '<b>Transport:</b> Heathrow is one of the world’s busiest airports, and the Channel Tunnel links the UK to Europe.', '<b>Electronic communication:</b> undersea internet cables, and London as a global hub.', '<b>Political links:</b> the Commonwealth, the UN and NATO. The UK left the EU in 2020, which changed its trade and migration links.'],
    },
    'Industry and the environment': {
      s: 'Making industry more environmentally sustainable.',
      p: ['<b>Torr Quarry, Somerset:</b> one of the UK’s largest limestone quarries. Stone travels by rail to reduce lorry traffic, and landscaping, tree planting and a planned lake and nature reserve will restore the site after quarrying ends.', '<b>Wider strategies:</b> cleaner technology, renewable energy and tighter environmental laws.'],
    },
  }, { 'Case studies': ['Nigeria: a newly emerging economy', 'Tourism in Jamaica'], 'The UK economy': ['Rural change in the UK', 'The UK in the wider world', 'Industry and the environment'] });

  /* ============ 3.2.3 The challenge of resource management ============ */
  add('gres', {
    'Global resources': {
      more: [['In more depth', ['Food, water and energy are fundamental to human development; their consumption is uneven: HICs consume far more per person.', 'Supply is uneven because of climate, geology, wealth and technology; demand rises with population and economic development.']]],
    },
    'Food in the UK': {
      more: [['In more depth', ['Growing demand for high-value foods all year (exotic fruit, out-of-season vegetables); about half the UK’s food is imported, increasing food miles and the carbon footprint.', 'Trends: organic produce, local sourcing (farmers’ markets), agribusiness (large-scale intensive farming).']]],
    },
    'Water in the UK': {
      more: [['In more depth', ['Water surplus in the north and west (high rainfall, low population); deficit in the south and east (lower rainfall, high population).', 'Water transfer schemes move water from surplus to deficit areas, but are expensive and can affect ecosystems; water quality is managed to reduce pollution.']]],
    },
    'Energy in the UK': {
      more: [['In more depth', ['The energy mix has shifted from coal (the last coal power station, Ratcliffe-on-Soar, closed in 2024) to gas, nuclear and renewables; renewables (especially wind) now provide a large share of electricity.', 'Issues: reliance on imported gas; nuclear power is low-carbon but costly (Hinkley Point C); onshore wind and fracking are controversial.']]],
    },
    'Global food security': {
      more: [['In more depth', ['Food security: when all people have access to enough safe, nutritious food. Food insecurity is common in parts of Africa and South Asia.', 'Factors: climate, technology, pests and disease, water stress, conflict, poverty.', 'Impacts of food insecurity: famine, undernutrition, soil erosion from overgrazing, rising prices, social unrest.']]],
    },
    'Increasing food supply': {
      more: [['In more depth', ['Irrigation, aeroponics and hydroponics, the new green revolution (higher-yield crops, GM crops), biotechnology, appropriate technology (e.g. small-scale irrigation).']]],
    },
    'Indus Basin Irrigation System': {
      more: [['In more depth', ['A large-scale agricultural development in Pakistan: dams (Tarbela, Mangla), barrages and thousands of kilometres of canals, irrigating much of Pakistan’s farmland.', 'Advantages: increased crop yields, hydro-electric power, water for millions of people.', 'Disadvantages: waterlogging and salinisation of soil, high costs, disputes with India over water, displacement of people by dams.']]],
    },
    'Rice-fish farming': {
      more: [['In more depth', ['A sustainable food supply example: fish are raised in flooded rice fields, eating weeds and pests and fertilising the rice with their waste; farmers get two products from the same land and use fewer chemicals.']]],
    },
    'Sustainable food supply': {
      more: [['In more depth', ['Strategies: organic farming, permaculture, urban farming initiatives, sustainable fishing, seasonal and local food, reducing food waste.']]],
    },
  });

  /* ============ Paper 3 and skills ============ */
  add('gissue', {
    'How it works': { more: [['In more depth', ['The pre-release resource booklet is published 12 weeks before Paper 3; it introduces a geographical issue (often linking physical and human geography) and a decision to make.', 'Section A questions test understanding of the resources; the final question asks you to choose an option and justify it (9 marks + 3 SPaG).']]] },
    'Using the resource booklet': { more: [['Tips', ['Annotate every figure; learn the key data; consider social, economic and environmental impacts; be ready to argue both for and against each option.']]] },
  });
  add('gfield', {
    'Enquiry questions and risk': { more: [['In more depth', ['Two enquiries in contrasting environments, one physical and one human, each linked to a question or hypothesis that can be tested.', 'Explain why the location was suitable and how risks (tides, traffic, weather) were managed.']]] },
    'Collecting data': { more: [['In more depth', ['Primary data (measured yourself) and secondary data (census, maps, Environment Agency data); quantitative and qualitative.', 'Sampling: random, systematic, stratified; justify your choice.']]] },
    'Presenting and analysing data': { more: [['In more depth', ['Choose appropriate graphs (scatter graphs for relationships, bar charts, maps); describe patterns with data; identify anomalies.']]] },
    'Conclusions and evaluation': { more: [['In more depth', ['Answer the enquiry question; say whether the hypothesis is supported, with data; evaluate reliability (sample size, timing, equipment errors) and suggest improvements.']]] },
  });
  add('gskill', {
    'Map skills': { more: [['In more depth', ['Four- and six-figure grid references, scale and distance, contour lines and spot heights, compass directions, map symbols, describing location and relief.']]] },
    'Graphs and charts': { more: [['In more depth', ['Line, bar, pie, scatter, population pyramids, climate graphs, choropleth maps, flow lines. Describe trends with figures (“rose from 20% to 45% between 2000 and 2020”).']]] },
    'Statistics': { more: [['In more depth', ['Mean, median, mode, range, interquartile range, percentage change; lines of best fit; identify correlation.']]] },
    'The 9-mark question': { more: [['How to score well', ['Use specific case-study detail; consider both sides; reach a clear conclusion that answers the question; check spelling, punctuation and grammar (SPaG marks on some questions).']]] },
  });
})();
