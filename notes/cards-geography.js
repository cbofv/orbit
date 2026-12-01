/* The Orchard: hand-written flashcards for Geography (AQA 8035), including case-study facts. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });

  C('ghaz', {
    'What is a natural hazard?': [['Define a natural hazard.', 'A natural process that could cause death, injury or damage to property.'], ['Give three factors that increase hazard risk.', 'Population density, poverty, urbanisation, climate change, poor ability to cope (any three).']],
    'Plate margins': [['What happens at a destructive margin?', 'Denser oceanic crust subducts under continental crust, causing earthquakes and explosive volcanoes.'], ['What happens at a constructive margin?', 'Plates move apart; magma rises to form new crust and gentle volcanoes.'], ['Why are there no volcanoes at conservative margins?', 'Crust is neither created nor destroyed, so no magma rises.']],
    'Effects and responses': [['Define primary effects.', 'Effects caused directly by the hazard.'], ['Define secondary effects.', 'Effects that happen later as a result of the primary effects.']],
    'Christchurch earthquake 2011': [['When and what magnitude was the Christchurch earthquake?', '22 February 2011; magnitude 6.3.'], ['How many people died in Christchurch?', '185.'], ['What is liquefaction?', 'Shaking turns waterlogged ground into a liquid-like mud, damaging buildings.']],
    'Nepal earthquake 2015': [['When and what magnitude was the Nepal earthquake?', '25 April 2015; magnitude 7.8.'], ['About how many people died in Nepal?', 'Nearly 9,000.'], ['Give two secondary effects of the Nepal earthquake.', 'Landslides blocked roads; an avalanche on Everest; tourism fell.']],
    'Why people live near tectonic hazards': [['Give three reasons people live near volcanoes.', 'Fertile soil, geothermal energy, tourism, minerals (any three).']],
    'Reducing tectonic risk': [['Name the four ways to reduce tectonic risk.', 'Monitoring, prediction, protection and planning.'], ['Give two features of earthquake-resistant buildings.', 'Cross-bracing, rubber shock absorbers (base isolation), deep foundations, shatterproof glass.']],
    'Global atmospheric circulation': [['What happens to air at the equator?', 'It rises, forming low pressure, clouds and heavy rain.'], ['Why are hot deserts at about 30° north and south?', 'Air sinks there, forming high pressure and dry conditions.']],
    'Tropical storms': [['What sea temperature is needed for a tropical storm?', 'At least 27 °C.'], ['Why don’t tropical storms form at the equator?', 'The Coriolis effect is too weak to make them spin.'], ['What is a storm surge?', 'A rise in sea level caused by low pressure and strong winds pushing water onto the coast.']],
    'Typhoon Haiyan 2013': [['Which country did Typhoon Haiyan hit, and when?', 'The Philippines, 8 November 2013.'], ['About how many people died in Typhoon Haiyan?', 'About 6,300.'], ['Which city was worst hit by the storm surge?', 'Tacloban.']],
    'UK heatwave 2022': [['What was the UK’s record temperature in 2022?', '40.3 °C at Coningsby, Lincolnshire, on 19 July 2022.']],
    'Evidence for climate change': [['Give three pieces of evidence for climate change.', 'Ice cores, tree rings, temperature records, retreating glaciers, rising sea levels.']],
    'Causes of climate change': [['Give two natural causes of climate change.', 'Orbital changes (Milankovitch cycles), solar output, volcanic eruptions.'], ['Give two human causes of climate change.', 'Burning fossil fuels, deforestation, agriculture (methane).']],
    'Mitigation': [['Define mitigation.', 'Reducing the causes of climate change.']],
    'Adaptation': [['Define adaptation.', 'Responding to the effects of climate change.']],
  });
  C('gliv', {
    'Ecosystem basics': [['Define an ecosystem.', 'A natural system of plants and animals (biotic) and their environment (abiotic).'], ['What do decomposers do?', 'Break down dead material, recycling nutrients into the soil.']],
    'Rainforest characteristics': [['Describe the rainforest climate.', 'Hot (about 27 °C) and wet (over 2000 mm rain a year) all year.'], ['Why are rainforest soils poor?', 'Heavy rain leaches nutrients; nutrients are quickly taken up by plants.']],
    'Rainforest adaptations': [['Why do rainforest leaves have drip tips?', 'To shed heavy rain quickly.'], ['What are buttress roots for?', 'Supporting tall trees in shallow soil.']],
    'Deforestation in Malaysia': [['Give four causes of deforestation in Malaysia.', 'Logging, palm oil plantations, mineral extraction, roads, hydro-electric power (Bakun Dam), population pressure.'], ['Give two environmental impacts of deforestation.', 'Soil erosion, loss of biodiversity, climate change, river pollution.']],
    'Value of rainforests': [['Give three goods from rainforests.', 'Timber, food, medicines, rubber.'], ['Give two services from rainforests.', 'Absorb CO₂, regulate the water cycle, protect soils.']],
    'Managing rainforests sustainably': [['Give four ways to manage rainforests sustainably.', 'Selective logging and replanting, conservation, ecotourism, international agreements, debt reduction, education.']],
    'Cold environment characteristics': [['What is permafrost?', 'Ground that remains frozen for at least two years.']],
    'Svalbard': [['Where is Svalbard?', 'A Norwegian archipelago in the Arctic, about 78° north.'], ['Give two opportunities in Svalbard.', 'Tourism, scientific research, fishing, (historically) coal mining.'], ['Why are buildings in Svalbard on stilts?', 'So heat from them doesn’t melt the permafrost.']],
    'Managing cold environments': [['Give two strategies to protect cold environments.', 'International agreements (Antarctic Treaty), conservation groups, technology (raised pipelines), government control.']],
  });
  C('gcoast', {
    'Waves': [['Compare constructive and destructive waves.', 'Constructive: strong swash, weak backwash, build beaches. Destructive: weak swash, strong backwash, erode beaches.'], ['What is fetch?', 'The distance of open water the wind blows over.']],
    'Erosion, transport and deposition': [['Name three processes of coastal erosion.', 'Hydraulic action, abrasion, attrition (also solution).'], ['Describe longshore drift.', 'Swash carries sediment up the beach at an angle (prevailing wind); backwash carries it straight down; sediment zigzags along the coast.']],
    'Landforms of erosion': [['Describe the formation of a stack.', 'A crack is eroded into a cave, then an arch through the headland; the arch collapses leaving a stack.'], ['How does a wave-cut platform form?', 'Erosion between high and low tide forms a notch; the cliff collapses and retreats, leaving a platform.']],
    'Landforms of deposition': [['How does a spit form?', 'Longshore drift carries sediment past a bend in the coast; it builds out into the sea and its end curves when the wind changes.']],
    'Hard engineering': [['Give one advantage and one disadvantage of a sea wall.', 'Effective protection; but expensive and can increase erosion at the base.'], ['What do groynes do?', 'Trap sediment moved by longshore drift, building a wider beach.']],
    'Soft engineering': [['What is beach nourishment?', 'Adding sand or shingle to make a beach wider.']],
    'Coastal landforms: the Dorset coast': [['Name a stack on the Dorset coast.', 'Old Harry Rocks.'], ['Name an arch on the Dorset coast.', 'Durdle Door.']],
    'Coastal management: Lyme Regis': [['Give three methods used at Lyme Regis.', 'Sea walls, rock armour, beach nourishment, slope drainage and stabilisation.']],
  });
  C('griver', {
    'River processes': [['Name four processes of river erosion.', 'Hydraulic action, abrasion, attrition, solution.'], ['Name four processes of river transport.', 'Traction, saltation, suspension, solution.']],
    'Upper course landforms': [['How does a waterfall form?', 'Hard rock over soft rock; soft rock erodes faster, creating an overhang that collapses; it retreats, leaving a gorge.']],
    'Middle and lower course landforms': [['How does an ox-bow lake form?', 'Erosion narrows a meander neck; the river cuts through in a flood; deposition seals off the old loop.'], ['How do levées form?', 'In floods, the coarsest sediment is dropped first, next to the channel, building banks up.']],
    'Flood hydrographs': [['What is lag time?', 'The time between peak rainfall and peak discharge.'], ['Give three factors that shorten lag time.', 'Steep slopes, impermeable rock or urban surfaces, saturated soil, lack of vegetation.']],
    'River landforms: the River Tees': [['Name the waterfall on the River Tees and its rock types.', 'High Force (about 21 m): hard whinstone (dolerite) over softer limestone and shale.']],
    'Flood management: Banbury': [['Give three features of the Banbury flood scheme.', 'A 2.9 km embankment, a flood storage area, a raised road, a pumping station, new habitats.']],
  });
  C('gglac', {
    'Glacial processes': [['Name two processes of glacial erosion.', 'Abrasion and plucking.'], ['What is till?', 'Unsorted material deposited when a glacier melts.']],
    'Landforms of erosion': [['How does a corrie form?', 'Snow collects in a hollow and turns to ice; plucking and abrasion deepen it; rotational slip forms an armchair shape.'], ['What is an arête?', 'A knife-edge ridge between two corries.']],
    'Landforms of transport and deposition': [['What is an erratic?', 'A boulder carried by ice and dropped far from its source.'], ['What is a drumlin?', 'An egg-shaped hill of till.']],
    'Glacial landforms: the Lake District': [['Name a corrie and two arêtes in the Lake District.', 'Red Tarn on Helvellyn; Striding Edge and Swirral Edge.'], ['Name a ribbon lake in the Lake District.', 'Windermere (or Wast Water).']],
  });
  C('gurb', {
    'Urbanisation': [['Define urbanisation.', 'An increase in the proportion of people living in towns and cities.'], ['Give two causes of urbanisation.', 'Rural–urban migration and natural increase.']],
    'Rio de Janeiro': [['Give two opportunities in Rio.', 'Better healthcare and education; jobs; improved water and electricity.'], ['Give two challenges in Rio.', 'Favelas, unemployment, crime, traffic and pollution.']],
    'Favela Bairro Project': [['Give three improvements made by the Favela Bairro Project.', 'Paved roads, sanitation and water, electricity, health and education centres, land rights.']],
    'London': [['Give two challenges facing London.', 'Inequality and deprivation, high house prices, traffic and air pollution, waste.']],
    'Curitiba': [['Why is Curitiba seen as sustainable?', 'Bus Rapid Transit, lots of green space, the Green Exchange recycling scheme.']],
    'Managing traffic': [['Give three ways to manage urban traffic.', 'Congestion charge, park and ride, cycle lanes, better public transport.']],
  });
  C('geco', {
    'Development indicators': [['Give three development indicators.', 'GNI per head, infant mortality, life expectancy, literacy rate, HDI.'], ['What does HDI combine?', 'Income, education and life expectancy.']],
    'Demographic Transition Model': [['What happens in stage 2 of the DTM?', 'Death rate falls; birth rate stays high; population grows rapidly.']],
    'Causes of uneven development': [['Give one physical, one economic and one historical cause of uneven development.', 'Physical: extreme climate or hazards. Economic: poor trade links or debt. Historical: colonialism.']],
    'Reducing the gap': [['Give four strategies to reduce the development gap.', 'Investment, aid, tourism, fairtrade, debt relief, microfinance, intermediate technology.']],
    'Nigeria: a newly emerging economy': [['Why is Nigeria important?', 'Africa’s most populous country and one of its largest economies; major oil producer.'], ['Give one advantage and one disadvantage of Shell in Nigeria.', 'Jobs and tax income; but oil spills and pollution in the Niger Delta.']],
    'Tourism in Jamaica': [['How does tourism help Jamaica develop?', 'Jobs, foreign income, multiplier effect, better infrastructure.'], ['Give one problem with tourism in Jamaica.', 'Leakage of profits to foreign companies; seasonal low-paid jobs; damage to reefs.']],
    'Changes in the UK economy': [['What is deindustrialisation?', 'The decline of manufacturing industry.']],
    'Post-industrial economy': [['Give an example of a UK science park.', 'Cambridge Science Park (founded 1970).']],
  });
  C('gres', {
    'Global resources': [['Name the three key resources in the specification.', 'Food, water and energy.']],
    'Food in the UK': [['What are food miles?', 'The distance food travels from producer to consumer.']],
    'Water in the UK': [['Where are the UK’s areas of water surplus and deficit?', 'Surplus in the north and west; deficit in the south and east.']],
    'Global food security': [['Define food security.', 'When all people have access to enough safe, nutritious food.']],
    'Indus Basin Irrigation System': [['Give one advantage and one disadvantage of the Indus Basin Irrigation System.', 'Higher crop yields and HEP; but salinisation and waterlogging, high cost.']],
  });
})();
