/* Orbit: hand-written flashcards for Geography (AQA 8035).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('ghaz', {
    'What is a natural hazard?': [
      ['What makes a natural event a natural hazard?', 'It threatens people or property', 'It happens at a plate margin', 'It is caused by the weather', 'It lasts longer than a day', 'An earthquake in an empty desert isn’t a hazard.'],
      ['Which type of hazard is a landslide?', 'Geomorphological', 'Tectonic', 'Atmospheric', 'Biological', 'Floods are too.'],
      ['Which type of hazard is a drought?', 'Atmospheric', 'Tectonic', 'Geomorphological', 'Coastal', 'Weather-related.'],
      ['What is hazard risk?', 'The chance of being affected by a hazard', 'The strength of a hazard', 'The cost of rebuilding after a hazard', 'How often a hazard happens', 'Rises with vulnerability.'],
      ['Which increases vulnerability to hazards?', 'Poverty and poorly built homes', 'Insurance and warning systems', 'Emergency planning and drills', 'Low population density', 'Capacity to cope reduces risk.'],
      ['How is climate change affecting hazard risk?', 'Increasing risk from flooding and storms', 'Reducing the number of earthquakes', 'Making volcanoes less active', 'Making droughts much rarer', 'Weather hazards.']
    ],
    'Plate tectonics': [
      ['How does oceanic crust differ from continental crust?', 'Thinner and denser, so it can sink', 'Thicker and lighter, so it floats', 'Older and lighter, so it rises', 'Thicker and denser, so it can’t move', 'About 5–10 km thick.'],
      ['What drives plates in the convection current theory?', 'Heat from the core makes the mantle circulate', 'The Moon’s gravity pulls the crust', 'Winds push the oceans against the land', 'The Earth’s spin flings plates outwards', 'Slab pull also matters.'],
      ['What is slab pull?', 'A sinking oceanic plate pulling the rest of the plate', 'Rising magma pushing two plates apart at a ridge', 'Two continental plates colliding and folding up', 'The mantle dragging plates upwards from below', 'At subduction zones.'],
      ['What is the Ring of Fire?', 'A belt of volcanoes and earthquakes around the Pacific', 'A chain of volcanoes across the Atlantic', 'A hotspot under Hawaii', 'The boundary of the Earth’s core', 'Many plate margins.'],
      ['Why are there volcanoes in Hawaii, far from a margin?', 'It sits over a hotspot', 'It is on a conservative margin', 'It is on a collision margin', 'Its crust is thicker', 'A plume of hot mantle.'],
      ['What is the lithosphere?', 'The crust plus the rigid top of the mantle', 'The liquid outer core', 'The semi-molten middle of the mantle', 'The atmosphere above the crust', 'Broken into plates.']
    ],
    'Plate margins': [
      ['What happens at a destructive margin?', 'Oceanic crust subducts under continental crust', 'Plates move apart and magma rises to the surface', 'Two plates slide past each other in the same direction', 'Two continental plates collide and neither sinks', 'Explosive volcanoes and earthquakes.'],
      ['What forms at a collision margin?', 'Fold mountains such as the Himalayas', 'Shield volcanoes', 'Ocean trenches with volcanoes', 'Rift valleys with lava flows', 'Neither plate subducts.'],
      ['Why are there no volcanoes at conservative margins?', 'No crust is destroyed or created, so no magma', 'The plates are too thick for magma to break through', 'Constant earthquakes stop magma rising to the surface', 'The crust there is too cold for any rock to melt', 'Earthquakes still happen.'],
      ['What type of volcano forms at constructive margins?', 'Gentle shield volcanoes', 'Explosive composite volcanoes', 'No volcanoes', 'Fold mountains', 'Runny lava.'],
      ['Which is an example of a constructive margin?', 'The Mid-Atlantic Ridge', 'The San Andreas Fault', 'The Himalayas', 'The Andes', 'Iceland sits on it.'],
      ['What is an example of a conservative margin?', 'The San Andreas Fault', 'The Mid-Atlantic Ridge', 'The Himalayas', 'Hawaii', 'California.']
    ],
    'Effects and responses': [
      ['Which is a primary effect of an earthquake?', 'Buildings collapse', 'Disease spreads', 'Jobs are lost later', 'Fires break out from gas pipes', 'Direct effect.'],
      ['Which is a secondary effect?', 'Fires from broken gas pipes', 'Buildings collapsing', 'Roads cracking', 'People killed by falling debris', 'Happens later.'],
      ['Which is a long-term response?', 'Improving building rules', 'Search and rescue', 'Handing out bottled water', 'Treating the injured', 'Months to years.'],
      ['Why do HICs usually have fewer deaths in hazards?', 'Stronger buildings and better emergency services', 'Hazards are weaker in rich countries', 'HICs have fewer people', 'HICs are never on plate margins', 'But higher costs.'],
      ['Which is an immediate response?', 'Providing food, water and shelter', 'Rebuilding damaged schools', 'Changing the building laws', 'Restoring the local economy', 'First days.']
    ],
    'Christchurch earthquake 2011': [
      ['When was the Christchurch earthquake?', '22 February 2011', '25 April 2015', '8 November 2013', '11 March 2011', 'Nepal was 2015.'],
      ['What was its magnitude?', '6.3', '7.8', '9.0', '5.1', 'Shallow and close to the city.'],
      ['How many people died?', '185', 'Nearly 9,000', 'Over 6,000', 'About 20', 'Nepal nearly 9,000.'],
      ['What is liquefaction?', 'Shaking turns waterlogged ground into mud', 'Lava flowing into the sea', 'Melting of glaciers after shaking', 'Flooding from a tsunami', 'Silt covered streets.'],
      ['What happened to the worst-hit areas long term?', 'They became a “red zone” with no rebuilding', 'They were completely rebuilt within a year', 'They were turned into a new national park', 'They were flooded to create farmland', 'Homes not rebuilt.'],
      ['Why was the shaking so strong?', 'Shallow focus close to the city centre', 'Very deep focus under the sea', 'It was on a constructive margin', 'It lasted for several days', 'About 5 km deep.']
    ],
    'Nepal earthquake 2015': [
      ['What was the magnitude of the Nepal earthquake?', '7.8', '6.3', '9.1', '5.5', '25 April 2015.'],
      ['What caused the Nepal earthquake?', 'Indian plate pushing into the Eurasian plate', 'Pacific plate sliding past the Indo-Australian plate', 'Plates moving apart at a ridge', 'A volcanic eruption nearby', 'Collision margin.'],
      ['About how many people died?', 'Nearly 9,000', '185', 'About 600', 'Over 50,000', 'Far more than Christchurch.'],
      ['Which secondary effect happened in Nepal?', 'An avalanche on Mount Everest', 'Liquefaction across the city', 'A tsunami hitting the coast', 'A volcanic eruption', 'Landslides too.'],
      ['Why was the response in Nepal slower?', 'Remote mountain areas and less money', 'No international aid was offered', 'The government refused help', 'It happened at night', 'Helicopters were needed.'],
      ['About how many people were made homeless?', 'About 3 million', 'About 30,000', 'About 300', 'About 30 million', 'Huge impact for an LIC.']
    ],
    'Why people live near tectonic hazards': [
      ['Why do farmers live near volcanoes?', 'Volcanic soils are fertile', 'Land is cheaper near volcanoes', 'Volcanoes protect from storms', 'Rainfall is lower there', 'E.g. Mount Etna.'],
      ['How does Iceland benefit from tectonic activity?', 'Geothermal energy heats most homes', 'Fertile soil for rice farming', 'Earthquakes create new harbours', 'Volcanoes block cold winds', 'Constructive margin.'],
      ['Which is a social reason people stay near hazards?', 'Family ties or can’t afford to move', 'Geothermal power for their homes', 'Valuable mineral deposits nearby', 'Income from volcano tourism', 'Some believe the risk is low.'],
      ['About how many people live near Mount Etna?', 'About 2 million', 'About 2,000', 'About 200 million', 'About 20,000', 'Sicily.']
    ],
    'Reducing tectonic risk': [
      ['Which can be predicted with some success?', 'Volcanic eruptions', 'Earthquakes', 'Both equally', 'Neither', 'Earthquakes can’t be predicted.'],
      ['Which signs are monitored before an eruption?', 'Gas, small earthquakes and ground swelling', 'Wind speed, air pressure and rainfall', 'Sea temperature and tide heights', 'River levels and soil moisture', 'Tiltmeters and seismometers.'],
      ['How do cross-bracing and rubber shock absorbers help?', 'They help buildings withstand shaking', 'They give early warning of earthquakes', 'They stop lava flows reaching towns', 'They detect gas leaking from the ground', 'Protection.'],
      ['Which is an example of planning?', 'Hazard maps and earthquake drills', 'Seismometers on a volcano', 'Steel-framed buildings', 'Satellite images of ground swelling', 'Japan holds drills on 1 September.'],
      ['Why can HICs reduce tectonic risk more than LICs?', 'These measures cost money', 'HICs have fewer hazards', 'LICs refuse to use them', 'HICs are further from margins', 'Wealth matters.']
    ],
    'Global atmospheric circulation': [
      ['What is the Hadley cell?', 'The cell between 0° and 30°', 'The cell between 30° and 60°', 'The cell between 60° and 90°', 'The cell over the poles only', 'Nearest the equator.'],
      ['What happens at the equator?', 'Air rises: low pressure, clouds and rain', 'Air sinks: high pressure and dry', 'Air stays still with no wind', 'Cold air forms high pressure', 'Intense heating.'],
      ['Why are many deserts at about 30°?', 'Air sinks there, forming high pressure', 'Air rises there, forming low pressure', 'Winds blow from the sea', 'It is closest to the Sun', 'Dry, clear skies.'],
      ['Which way do surface winds blow?', 'From high to low pressure', 'From low to high pressure', 'Always from west to east', 'Always towards the poles', 'E.g. trade winds.']
    ],
    'Tropical storms': [
      ['What sea temperature do tropical storms need?', 'At least 27°C', 'At least 17°C', 'At least 37°C', 'Below 10°C', 'Provides energy.'],
      ['Why don’t tropical storms form right on the equator?', 'The Coriolis effect is too weak', 'The sea is too cold', 'There is no wind', 'Air pressure is too high', 'Needed for spin.'],
      ['What is the eye of a storm?', 'The calm centre with sinking air', 'The band with the strongest winds', 'The leading edge of the storm', 'The area of heaviest rain', 'Eyewall is strongest.'],
      ['What is a storm surge?', 'A rise in sea level from low pressure and wind', 'A sudden drop in wind speed', 'Heavy rain falling in one hour', 'A wave from an underwater earthquake', 'Floods coasts.'],
      ['What scale grades tropical storms?', 'Saffir–Simpson', 'Richter', 'Beaufort', 'Mercalli', '1 to 5 by wind speed.'],
      ['How might climate change affect tropical storms?', 'More intense storms over a wider area', 'Fewer and weaker storms everywhere', 'Storms would only form at the poles', 'No effect on storms', 'Warmer seas.']
    ],
    'Typhoon Haiyan 2013': [
      ['Which country did Typhoon Haiyan hit?', 'The Philippines', 'Japan', 'Bangladesh', 'Indonesia', 'November 2013.'],
      ['Which city was worst hit?', 'Tacloban', 'Manila', 'Kathmandu', 'Christchurch', 'Storm surge.'],
      ['How high was the storm surge?', 'About 5 metres', 'About 50 centimetres', 'About 50 metres', 'About 1 metre', 'Flooded coasts.'],
      ['About how many people died?', 'Over 6,000', 'About 185', 'About 60,000', 'About 600', 'Around 4 million displaced.'],
      ['Which long-term response was used?', 'No-build zones on the coast', 'Evacuating people before the storm', 'Handing out food packs', 'Search and rescue teams', 'Plus stronger homes.']
    ],
    'Reducing tropical storm risk': [
      ['How are tropical storms monitored?', 'Satellites track them as they form', 'Seismometers detect them', 'Tiltmeters measure them', 'Ice cores record them', 'Also aircraft.'],
      ['Why is prediction useful?', 'It gives time to evacuate', 'It stops the storm', 'It weakens the storm', 'It changes its path', 'Forecasts the path.'],
      ['Which is a protection method?', 'Storm shelters and buildings on stilts', 'Satellites tracking the storm path', 'Computer forecasts of storm strength', 'Evacuation drills held every year', 'Physical defences.'],
      ['Which is a planning method?', 'Evacuation routes and warning systems', 'Sea walls built along the coast', 'Strengthened roofs on new houses', 'Storm shelters raised on stilts', 'Preparing people.']
    ],
    'UK weather hazards': [
      ['Why does UK weather vary so much?', 'Warm tropical air meets cold polar air', 'It lies on the edge of a plate margin', 'It is close to the equator all year', 'It has very high mountains in the south', 'Several air masses.'],
      ['Which is a UK weather hazard?', 'Flooding from heavy rain', 'Tropical storms', 'Volcanic eruptions', 'Monsoon rains', 'Also snow, heat, wind.'],
      ['Which caused the Cumbria floods of 2015?', 'Storm Desmond', 'The Beast from the East', 'Typhoon Haiyan', 'The 2022 heatwave', 'Very heavy rain.'],
      ['What is evidence of more extreme UK weather?', 'More frequent record temperatures', 'Fewer storms each year', 'Colder winters every year', 'Less rainfall overall', 'And more intense rain.']
    ],
    'UK heatwave 2022': [
      ['What was the UK’s record temperature in July 2022?', '40.3°C', '38.5°C', '43.1°C', '35.7°C', 'First time over 40°C.'],
      ['Where was the record set?', 'Coningsby, Lincolnshire', 'Wennington, east London', 'Tacloban', 'Cumbria', '19 July 2022.'],
      ['What did the Met Office issue for the first time?', 'A red extreme heat warning', 'An amber flood warning', 'A yellow wind warning', 'A snow warning in summer', 'First ever.'],
      ['How was transport affected?', 'Rail lines buckled and trains were cancelled', 'Roads were blocked by snow and ice', 'Airports were flooded and closed', 'Bridges were washed away by storms', 'Heat expands metal.'],
      ['What caused the heatwave?', 'Hot air from Africa held by high pressure', 'A deep low-pressure storm from the Atlantic', 'Cold polar air pushing down from the north', 'Ash from a volcanic eruption trapping heat', 'Plume of hot air.'],
      ['Which happened in Wennington?', 'Grass fires destroyed homes', 'Liquefaction damaged homes', 'A storm surge flooded homes', 'Snow collapsed roofs', 'East London.']
    ],
    'Evidence for climate change': [
      ['What do ice cores show?', 'Past temperatures and CO₂ levels', 'Past earthquakes and eruptions', 'The age of the oldest rocks', 'Past population sizes of cities', 'Trapped air bubbles.'],
      ['What do wider tree rings show?', 'Warmer, wetter years', 'Colder, drier years', 'Years with more storms', 'Older trees', 'Growth.'],
      ['About how much has the world warmed since the late 1800s?', 'About 1.2–1.3°C', 'About 5°C', 'About 0.1°C', 'About 10°C', 'Temperature records.'],
      ['Why is sea level rising?', 'Water expands as it warms and ice melts', 'More rain falls on the oceans', 'Plates are sinking', 'Rivers carry more sediment', 'Two reasons.'],
      ['What is the Quaternary period?', 'The last 2.6 million years', 'The last 10,000 years', 'The last 200 years', 'The last 100 million years', 'Glacials and interglacials.']
    ],
    'Causes of climate change': [
      ['Which is a natural cause of climate change?', 'Changes in the Earth’s orbit', 'Burning fossil fuels', 'Deforestation', 'Cattle farming', 'Milankovitch cycles.'],
      ['How can volcanic eruptions affect climate?', 'Ash blocks sunlight, cooling briefly', 'Lava heats the oceans for centuries', 'They release oxygen', 'They thicken the ozone layer', 'Short term.'],
      ['What is the main human cause of climate change?', 'Burning fossil fuels', 'Volcanic eruptions', 'Solar output', 'Orbital changes', 'Releases CO₂.'],
      ['Which human activity releases methane?', 'Cattle farming and rice paddies', 'Planting new forests', 'Building wind turbines', 'Fitting solar panels on roofs', 'Agriculture.'],
      ['What is the enhanced greenhouse effect?', 'Extra gases from humans trap more heat', 'Sunlight being reflected back to space', 'Ozone blocking UV', 'Clouds cooling the Earth', 'Warming the planet.']
    ],
    'Effects of climate change': [
      ['Which is an environmental effect of climate change?', 'Coral bleaching', 'More volcanic eruptions', 'More earthquakes', 'Thicker ice sheets', 'Warmer seas.'],
      ['Which places are threatened by sea level rise?', 'Bangladesh and the Maldives', 'Nepal and Switzerland', 'Mongolia and Bolivia', 'Chad and Niger', 'Low-lying coasts.'],
      ['Which is an effect on people?', 'Crop failure and water shortages', 'More fertile volcanic soil', 'Fewer heat deaths', 'Lower sea levels', 'Food and water.']
    ],
    'Mitigation': [
      ['What is mitigation?', 'Reducing the causes of climate change', 'Adapting to the effects of climate change', 'Measuring temperature change', 'Predicting storms', 'Cutting emissions.'],
      ['Which is a mitigation strategy?', 'Planting trees', 'Growing drought-resistant crops', 'Building flood barriers', 'Raising buildings', 'Trees absorb CO₂.'],
      ['What is carbon capture?', 'Storing CO₂ from power stations underground', 'Planting forests to absorb CO₂ from the air', 'Using solar power instead of burning coal', 'Burning less fuel at home in winter', 'Technology.'],
      ['Which is an international mitigation agreement?', 'The Paris Agreement', 'The Antarctic Treaty', 'The Kyoto River Plan', 'The Shoreline Management Plan', '2015.']
    ],
    'The Paris Agreement': [
      ['When was the Paris Agreement made?', 'December 2015', 'December 2005', 'June 1992', 'November 2021', 'Almost every country.'],
      ['What is its main aim?', 'Keep warming well below 2°C, aiming for 1.5°C', 'Stop all fossil fuel use by 2025', 'Bring warming back down to 0°C', 'Keep warming below 5°C by 2100', 'Above pre-industrial.'],
      ['What is a weakness of the Paris Agreement?', 'No punishment for missing targets', 'Only rich countries signed', 'It bans all coal', 'Targets are set by the UN', 'Self-set targets.'],
      ['What is the UK’s legal target?', 'Net zero emissions by 2050', 'Net zero emissions by 2030', 'Half emissions by 2100', 'No fossil fuels by 2025', 'Law.'],
      ['What is an NDC?', 'A country’s own plan to cut emissions', 'A global carbon tax on fuels', 'A UN fund for disaster relief', 'A type of renewable energy', 'Nationally determined contribution.']
    ],
    'Adaptation': [
      ['What is adaptation?', 'Changing how we live to cope with the effects', 'Reducing the causes of climate change', 'Measuring rising temperatures', 'Cutting greenhouse gases', 'Responds to effects.'],
      ['Which is an adaptation strategy?', 'Growing drought-resistant crops', 'Switching to wind power', 'Planting new forests', 'Capturing CO₂ from factories', 'Agriculture.'],
      ['How can water supply be adapted?', 'Desalination and water transfer', 'Burning less coal', 'International agreements', 'Building wind farms', 'Managing supply.'],
      ['Which adapts to sea level rise?', 'Flood barriers and managed retreat', 'Installing solar panels', 'Switching to electric cars', 'Planting drought-resistant crops', 'Coastal management.']
    ]
  });
  Q('gliv', {
    'Ecosystem basics': [
      ['What is an ecosystem?', 'Living and non-living parts interacting', 'Only the animals living in an area', 'Only the plants growing in an area', 'The climate and weather of a region', 'Biotic and abiotic.'],
      ['What does a decomposer do?', 'Breaks down dead material, returning nutrients', 'Makes its own food using energy from sunlight', 'Eats other animals to gain energy from them', 'Carries pollen between flowers so seeds form', 'E.g. fungi.'],
      ['Which is abiotic?', 'Climate', 'Plants', 'Fungi', 'Insects', 'Non-living.'],
      ['What happens to energy along a food chain?', 'Some is lost at each step', 'It increases at each step', 'It stays the same', 'It returns to the Sun', 'Fewer top predators.'],
      ['What is a food web?', 'Many linked food chains', 'One line of feeding', 'The nutrient cycle', 'A group of producers', 'Shows connections.'],
      ['What happens if one part of an ecosystem changes?', 'It affects the whole ecosystem', 'Only that part is affected', 'Nothing changes', 'Only plants are affected', 'Interdependence.']
    ],
    'Global ecosystems': [
      ['Where are tropical rainforests found?', 'Near the equator', 'Around 30° north and south', 'Near the poles', 'In the mid-latitudes', 'Hot and wet.'],
      ['Where are hot deserts mainly found?', 'Around 30° north and south', 'Along the equator', 'Near both poles', 'Around 60° north and south', 'High pressure.'],
      ['Which ecosystem is found in the UK?', 'Temperate forest', 'Tropical rainforest', 'Hot desert', 'Tundra', 'Mild and wet.'],
      ['What mainly controls where biomes are found?', 'Climate (temperature and rainfall)', 'The position of plate margins', 'Population density of the area', 'The type of rock underneath', 'Linked to circulation.']
    ],
    'Small-scale UK ecosystem: Lower Lea Valley': [
      ['Where is the Lower Lea Valley?', 'East London', 'Cumbria', 'The Lake District', 'Dorset', 'River Lea.'],
      ['Which is a producer in the Lower Lea Valley?', 'Reeds', 'Herons', 'Fish', 'Fungi', 'Also algae.'],
      ['What changed the Lower Lea Valley?', 'Regeneration, including for the 2012 Olympics', 'A volcanic eruption covering it with ash', 'A new motorway built along the river', 'Coal mining that drained the wetlands', 'Was industrial.'],
      ['What did restoration achieve?', 'New wetlands and more biodiversity', 'More factories along the river', 'A drained, dry valley', 'Fewer birds and fish', 'Cleaner river.']
    ],
    'Rainforest characteristics': [
      ['What is the typical rainforest temperature?', 'About 27°C all year', 'About 10°C all year', 'About 40°C in summer, 0°C in winter', 'About 15°C', 'Little seasonal change.'],
      ['Why are rainforest soils nutrient-poor?', 'Heavy rain leaches nutrients away', 'There are no decomposers', 'Trees don’t drop leaves', 'The ground is frozen', 'Latosols.'],
      ['Where are most rainforest nutrients stored?', 'In the plants (biomass)', 'In the deep soil', 'In the rivers and lakes', 'In the bedrock', 'Fast nutrient cycle.'],
      ['What is the canopy?', 'A dense layer of treetops blocking sunlight', 'The tallest trees above the forest', 'The dark forest floor', 'Young trees in low light', 'Emergents stick out.'],
      ['How much rain does a rainforest get a year?', 'Over 2,000 mm', 'About 250 mm', 'About 500 mm', 'Under 100 mm', 'Convectional rain.']
    ],
    'Rainforest adaptations': [
      ['What are drip tips?', 'Pointed leaves that shed rain quickly', 'Roots that support tall trees', 'Vines that climb trees', 'Plants growing on other plants', 'Stops rot.'],
      ['Why do trees have buttress roots?', 'To support tall trees in shallow soil', 'To store water in the dry season', 'To reach nutrients deep underground', 'To climb up other trees towards light', 'Large roots.'],
      ['What are epiphytes?', 'Plants growing on other plants to reach light', 'Woody vines rooted in soil that climb up trees', 'The tallest trees that grow above the canopy', 'Fungi that break down leaves on the forest floor', 'E.g. orchids.'],
      ['How are sloths adapted?', 'Camouflage to avoid predators', 'Thick fur for the cold', 'Hibernation in winter', 'White fur for snow', 'Blend in.']
    ],
    'Deforestation in Malaysia': [
      ['What is the main cause of deforestation in Malaysia?', 'Palm oil plantations', 'Cattle ranching', 'Tourism', 'Urban sprawl', 'Big producer.'],
      ['Which dam flooded rainforest in Sarawak?', 'Bakun Dam', 'Three Gorges Dam', 'Hoover Dam', 'Aswan Dam', 'Hydroelectric power.'],
      ['Which is an economic benefit of deforestation?', 'Jobs and export income', 'Increased biodiversity', 'Less soil erosion', 'More orangutan habitat', 'Palm oil and timber.'],
      ['Which is an environmental impact?', 'Soil erosion and loss of biodiversity', 'More rainfall in the area', 'Higher soil fertility', 'More carbon stored in the land', 'Orangutans affected.'],
      ['Why does road building increase deforestation?', 'It opens up the forest to more clearance', 'Roads absorb rainfall from the forest', 'It brings more rain to the cleared land', 'Roads make the soil more fertile', 'Access.']
    ],
    'Value of rainforests': [
      ['What share of species live in rainforests?', 'Over half', 'About 1%', 'About a tenth', 'All of them', 'Biodiversity.'],
      ['How do rainforests help reduce climate change?', 'Trees store carbon dioxide', 'They release methane', 'They reflect sunlight', 'They cool the oceans', 'Carbon sink.'],
      ['Which is a good from rainforests?', 'Medicines', 'Oil', 'Coal', 'Plastic', 'About a quarter of modern medicines.'],
      ['How do rainforests affect the water cycle?', 'They release moisture that forms rain', 'They stop rain from reaching the ground', 'They drain water away from nearby rivers', 'They reduce evaporation from the oceans', 'Transpiration.']
    ],
    'Managing rainforests sustainably': [
      ['What is selective logging?', 'Only some trees are felled so the forest recovers', 'All the trees are cut down in one area at once', 'Trees are burnt to clear land for farming', 'Fast-growing trees are planted in neat rows', 'Mature trees.'],
      ['What is ecotourism?', 'Small-scale tourism with little damage', 'Large hotels built deep in the forest', 'Tours that show visitors logging sites', 'Mass tourism based in nearby cities', 'Brings income.'],
      ['What is a debt-for-nature swap?', 'Debt cancelled in return for protecting forest', 'Selling timber abroad to pay off a country’s debt', 'Borrowing money from banks to expand logging', 'Charging tourists more to enter the forest', 'Debt reduction.'],
      ['How do international agreements help?', 'Control the trade in hardwoods', 'Ban all tourism in forests', 'Increase the amount of logging', 'Fund new roads into forests', 'Reduce illegal logging.']
    ],
    'Cold environment characteristics': [
      ['What is permafrost?', 'Ground frozen for at least two years', 'Snow that melts each spring', 'Ice floating on the sea', 'A glacier on a mountain', 'Active layer thaws.'],
      ['What is the active layer?', 'Top soil that thaws in summer', 'The deepest frozen layer', 'Ice on top of the sea', 'Layer of snow in winter', 'Above permafrost.'],
      ['Why are cold environments fragile?', 'Slow growth and decomposition', 'High biodiversity', 'Fast-growing plants', 'Rich, deep soils', 'Damage lasts.'],
      ['What is the difference between polar and tundra?', 'Polar is colder with ice sheets', 'Tundra is colder with ice sheets', 'Polar areas have more plant life', 'Polar areas have a longer summer', 'Tundra has low plants.']
    ],
    'Cold environment adaptations': [
      ['Why do tundra plants grow low?', 'To avoid wind and be protected by snow', 'To reach water deep under the permafrost', 'To get more sunlight in the long summer', 'To hide from animals that eat them', 'Shallow roots too.'],
      ['How are Arctic foxes adapted?', 'White fur for camouflage', 'Drip tips', 'Buttress roots', 'Large ears to lose heat', 'Small ears save heat.'],
      ['Why do tundra plants flower quickly?', 'The growing season is short', 'There is too much rain', 'The soil is too rich', 'Animals eat the flowers', 'Short summer.'],
      ['How do some animals cope with harsh winters?', 'Migration and hibernation', 'Growing drip tips', 'Shedding fur', 'Camouflage in leaves', 'Leave or sleep.']
    ],
    'Svalbard': [
      ['Which country does Svalbard belong to?', 'Norway', 'Iceland', 'Canada', 'Denmark', 'Arctic archipelago.'],
      ['What is the main settlement?', 'Longyearbyen', 'Reykjavik', 'Tromsø', 'Nuuk', 'Most people live there.'],
      ['Why are buildings on stilts?', 'So their heat doesn’t melt the permafrost', 'To stay above the deep snow in winter', 'To keep polar bears out of homes', 'To catch more sunlight in the polar night', 'Stable ground.'],
      ['Which historic industry built Svalbard’s settlements?', 'Coal mining', 'Palm oil', 'Fishing only', 'Oil drilling', 'Now largely closed.'],
      ['What is stored in the Svalbard Global Seed Vault?', 'Seeds from around the world', 'Coal from the closed mines', 'Ice cores from the glaciers', 'Emergency oil supplies', 'Research.'],
      ['Which is a challenge of living in Svalbard?', 'Months of polar night', 'Tropical storms', 'Volcanic eruptions', 'Very high rainfall', 'Darkness in winter.']
    ],
    'Value and threats': [
      ['Which is a value of cold environments?', 'Scientific research such as ice cores', 'Fast-growing timber for export', 'High biodiversity of insects', 'Rich farmland for arable crops', 'Wilderness too.'],
      ['Which is a threat to cold environments?', 'Oil spills and mining', 'Drip-tip plants', 'Selective logging', 'Volcanic soil', 'Also tourism.'],
      ['Why does damage last a long time in cold environments?', 'Plants grow slowly', 'There is too much rain', 'Animals grow quickly', 'Soils are very deep', 'Fragile.']
    ],
    'Managing cold environments': [
      ['What does the Antarctic Treaty do?', 'Bans mining and protects Antarctica', 'Allows oil drilling in Antarctica', 'Divides Antarctica between countries', 'Encourages mass tourism', 'Science only.'],
      ['How can technology help?', 'Raising pipelines above permafrost', 'Burning more coal', 'Building on the active layer', 'Removing ice sheets', 'Stops melting.'],
      ['How do conservation groups help?', 'Campaign and monitor wildlife', 'Mine for valuable minerals', 'Build new hotels for tourists', 'Drill for oil offshore', 'Pressure groups.']
    ]
  });
  Q('gcoast', {
    'Waves': [
      ['What is fetch?', 'The distance wind blows over open water', 'The height of a wave from trough to crest', 'The time between two waves breaking', 'The direction the tide is moving in', 'Longer fetch, bigger waves.'],
      ['What are constructive waves like?', 'Low and gentle, strong swash', 'Tall and steep, strong backwash', 'Tall and gentle, weak swash', 'Low and steep, strong backwash', 'They build beaches.'],
      ['Why do destructive waves erode beaches?', 'Their backwash is stronger than their swash', 'Their swash is stronger than their backwash', 'They are low and far apart', 'They only break at high tide', 'Drag material away.'],
      ['What is swash?', 'Water moving up the beach', 'Water moving back down the beach', 'Sand blown inland', 'A wave breaking at sea', 'Backwash is down.'],
      ['What is the UK’s prevailing wind direction?', 'South-west', 'North-east', 'South-east', 'North-west', 'Over the Atlantic.']
    ],
    'Weathering and mass movement': [
      ['What is freeze-thaw weathering?', 'Water in cracks freezes, expands and widens them', 'Rainwater dissolving rock by a chemical reaction', 'Waves forcing air and water into cracks in cliffs', 'Plant roots growing into cracks and widening them', 'Mechanical.'],
      ['What is chemical weathering?', 'Rock broken down by a chemical change', 'Rock broken without being changed', 'Rock moved by gravity', 'Rock scraped by other rocks', 'E.g. rainwater dissolving limestone.'],
      ['What is slumping?', 'Saturated material moving down a curved surface', 'Rock breaking off a cliff face', 'Material sliding in a straight line', 'Rocks knocking together', 'Common on clay cliffs.'],
      ['What causes mass movement?', 'Gravity', 'Wind', 'Tides', 'Longshore drift', 'Downslope.']
    ],
    'Erosion, transport and deposition': [
      ['What is hydraulic action?', 'Waves forcing air and water into cracks', 'Rocks thrown by waves scraping the cliff', 'Rocks knocking together and wearing down', 'Seawater dissolving rocks such as chalk', 'Breaks rock apart.'],
      ['What is attrition?', 'Rocks knocking together and becoming rounder', 'Rocks thrown by waves scraping the cliff', 'Seawater dissolving chalk and limestone', 'Waves compressing air in cracks in the cliff', 'Smaller and rounder.'],
      ['What is saltation?', 'Pebbles bounced along', 'Boulders rolled along the seabed', 'Fine material carried in the water', 'Minerals dissolved in water', 'Traction is rolling.'],
      ['What is longshore drift?', 'Waves moving sediment along the coast', 'Sand blown inland by wind', 'Rock falling from a cliff', 'Sediment carried out to sea', 'Follows prevailing wind.'],
      ['Where does coastal deposition happen?', 'Where waves lose energy, such as sheltered bays', 'At the foot of exposed headlands facing the waves', 'Where waves are strongest during winter storms', 'On wave-cut platforms as the tide goes out', 'Low energy.']
    ],
    'Landforms of erosion': [
      ['How do headlands and bays form?', 'Soft rock erodes faster than hard rock', 'Hard rock erodes faster than soft rock', 'Longshore drift builds them', 'Rivers deposit them', 'Discordant coasts.'],
      ['What is the order of erosion of a headland?', 'Cave, arch, stack, stump', 'Arch, cave, stump, stack', 'Stack, cave, arch, stump', 'Stump, stack, arch, cave', 'Crack widens first.'],
      ['How does a wave-cut platform form?', 'A notch is eroded, the cliff collapses and retreats', 'Sediment is deposited in a bay by constructive waves', 'A spit grows across a river mouth and fills with sand', 'The sea level falls, leaving the old seabed exposed', 'Flat rock left.'],
      ['Where does a wave-cut notch form?', 'At the base of a cliff between high and low tide', 'At the top of the cliff where rain hits', 'In the roof of a cave in the headland', 'On the beach above the high tide line', 'Undercutting.']
    ],
    'Landforms of deposition': [
      ['How does a spit form?', 'Longshore drift carries sediment past a bend in the coast', 'Waves erode a headland into a long ridge', 'Wind blows sand inland and dunes join up', 'A river deposits sediment at its mouth', 'Builds out to sea.'],
      ['What is a bar?', 'A spit that grows across a bay, trapping a lagoon', 'A rock stack left standing in the sea', 'A dune ridge running behind a beach', 'A flat rocky platform at the cliff foot', 'Closes the bay.'],
      ['What traps sand to form dunes?', 'Vegetation such as marram grass', 'Groynes along the beach', 'Sea walls at the back', 'Rock armour at the cliff', 'Blown inland.'],
      ['Why are shingle beaches steeper than sand beaches?', 'Larger pebbles let water drain through quickly', 'They are formed by destructive waves only', 'They are found only in bays', 'They are made of clay', 'Weak backwash.']
    ],
    'Hard engineering': [
      ['What does a sea wall do?', 'Reflects wave energy', 'Traps sediment from longshore drift', 'Adds sand to the beach', 'Lets the sea flood land', 'Expensive.'],
      ['What do groynes do?', 'Trap sediment moving by longshore drift', 'Reflect waves back out to sea', 'Absorb wave energy with boulders', 'Stabilise sand dunes', 'Can starve beaches downdrift.'],
      ['What are gabions?', 'Wire cages of rocks that absorb wave energy', 'Large single boulders at a cliff foot', 'Concrete curved walls', 'Wooden fences across a beach', 'Cheap but ugly.'],
      ['What is a disadvantage of groynes?', 'Beaches further along lose sediment', 'They are very expensive', 'They reflect waves upwards', 'They need replanting', 'Starve downdrift.'],
      ['What does rock armour do?', 'Boulders absorb wave energy', 'Reflects waves with concrete', 'Adds sand to beaches', 'Plants grass on dunes', 'Rip-rap.']
    ],
    'Soft engineering': [
      ['What is beach nourishment?', 'Adding sand or shingle to a beach', 'Moving sediment up the beach', 'Planting marram grass', 'Building groynes', 'Wider beach absorbs waves.'],
      ['What is beach reprofiling?', 'Moving sediment from the lower to upper beach', 'Adding new sand brought from elsewhere', 'Building a sea wall at the back of the beach', 'Letting the beach erode naturally over time', 'Uses existing material.'],
      ['How does dune regeneration work?', 'Planting marram grass and fencing off areas', 'Removing vegetation from dunes', 'Building a concrete wall in front', 'Digging out the dunes', 'Stabilises them.'],
      ['Why is soft engineering often preferred?', 'It works with natural processes and looks natural', 'It lasts forever with no upkeep', 'It is always cheaper than doing nothing', 'It stops all erosion', 'Sustainable.']
    ],
    'Managed retreat': [
      ['What is managed retreat?', 'Letting low-value land erode or flood', 'Building a sea wall further inland', 'Adding sand to a beach', 'Moving the whole town inland', 'Natural.'],
      ['What habitat does managed retreat create?', 'Salt marsh', 'Sand dunes', 'Tropical rainforest', 'Coral reef', 'Absorbs wave energy.'],
      ['Which is a UK example of managed retreat?', 'Medmerry, West Sussex', 'Lyme Regis', 'Banbury', 'Old Harry Rocks', '2013.'],
      ['What is a disadvantage of managed retreat?', 'Landowners lose land', 'It is very expensive', 'It destroys habitats', 'It increases erosion elsewhere always', 'May not be compensated.'],
      ['What do Shoreline Management Plans decide?', 'Whether to hold, advance or retreat the line', 'Where new homes can be built on the coast', 'Which beaches must close in bad weather', 'How to predict storms and warn people', 'Coastal policy.']
    ],
    'Coastal landforms: the Dorset coast': [
      ['What is Old Harry Rocks?', 'A chalk stack and stump', 'A limestone arch', 'A sand spit', 'A wave-cut platform', 'At Handfast Point.'],
      ['Why is the Isle of Purbeck a discordant coast?', 'Bands of rock meet the coast at right angles', 'Rock bands run parallel to the coast', 'It is all one rock type', 'It has no headlands', 'Headlands and bays.'],
      ['How did Lulworth Cove form?', 'The sea broke through hard limestone and eroded softer rock behind', 'A river deposited sand behind a band of hard chalk', 'A glacier carved a hollow into the soft clay cliffs', 'Longshore drift built a bar across an older bay', 'Concordant coast.'],
      ['Where are sand dunes found on the Dorset coast?', 'Studland Bay', 'Lulworth Cove', 'Handfast Point', 'Durdle Door', 'Deposition.'],
      ['What World Heritage Site is the Dorset coast part of?', 'The Jurassic Coast', 'The Lake District', 'The North Pennines', 'The Norfolk Broads', 'Dorset and Devon.']
    ]
  });
  Q('gcoast', {
    'Coastal management: Lyme Regis': [
      ['Why did Lyme Regis need protecting?', 'Weak clay cliffs caused landslides and erosion', 'It was regularly hit by tropical storms', 'Glaciers moving downhill threatened the town', 'Its river flooded the town centre every year', 'Homes and roads at risk.'],
      ['Which is a hard engineering method used at Lyme Regis?', 'New sea walls and rock armour', 'Beach nourishment with sand', 'Managed retreat of the coast', 'Dune regeneration with grass', 'Plus a revetment.'],
      ['Which soft engineering was used at Lyme Regis?', 'Beach nourishment with sand and shingle', 'Groynes and rock armour', 'A new 390 m sea wall', 'Soil nails in the cliffs', 'Wider beach for tourists.'],
      ['How were the cliffs stabilised?', 'Drainage and soil nails', 'Planting marram grass', 'Building groynes', 'Blasting the cliffs', 'Stops landslides.'],
      ['When was the Phase IV sea wall completed?', '2015', '2005', '1998', '2022', 'About £20 million.']
    ]
  });
  Q('griver', {
    'River profiles': [
      ['What does a long profile show?', 'The gradient from source to mouth', 'A slice across the valley', 'The river’s discharge over time', 'The width of the river', 'Steep then gentle.'],
      ['What shape is an upper course valley?', 'Narrow, steep V-shape', 'Wide and flat', 'U-shaped', 'Flat with levees', 'Vertical erosion.'],
      ['What is a tributary?', 'A smaller river joining a larger one', 'Where the river meets the sea', 'Where the river starts', 'A bend in the river', 'Source and mouth.'],
      ['How does the river change downstream?', 'Wider and deeper, carrying more water', 'Narrower and shallower', 'Steeper and faster-flowing on the bed', 'Carries less water', 'Gradient gentler.']
    ],
    'River processes': [
      ['What is vertical erosion?', 'Erosion that deepens the channel', 'Erosion that widens the channel', 'Deposition on the bed', 'Rocks dissolving', 'Upper course.'],
      ['What is lateral erosion?', 'Erosion that widens the channel', 'Erosion that deepens the channel', 'Erosion of the source', 'Material carried in suspension', 'Middle and lower course.'],
      ['What is traction?', 'Large boulders rolled along the bed', 'Small pebbles bounced along', 'Fine material carried in water', 'Minerals dissolved in water', 'Highest energy.'],
      ['Where does a river deposit material on a bend?', 'On the inside, where flow is slower', 'On the outside, where flow is faster', 'In the middle of the channel', 'At the source', 'Slip-off slope.'],
      ['What is abrasion in a river?', 'Stones scraping the bed and banks', 'Stones knocking each other', 'Force of water breaking rock', 'Rock dissolving in water', 'Sandpaper effect.']
    ],
    'Upper course landforms': [
      ['How does a waterfall form?', 'Soft rock under hard rock erodes, leaving an overhang', 'Hard rock under soft rock erodes faster, making a step', 'Deposition builds up a step of sediment in the channel', 'A glacier cuts a deep hollow into the river bed', 'Overhang collapses.'],
      ['What is a gorge?', 'A steep valley left as a waterfall retreats', 'A deep pool at the foot of a waterfall', 'A tight bend in the lower course', 'A flat area of land beside the river', 'Retreats upstream.'],
      ['What is a plunge pool?', 'A deep pool at the base of a waterfall', 'A lake left in an old meander', 'A raised bank beside a river', 'A tidal mudflat at the mouth', 'Hydraulic action and abrasion.'],
      ['How do interlocking spurs form?', 'The river winds round hard rock, eroding vertically', 'The river deposits sediment on both banks', 'A glacier cuts the spurs off as it moves', 'Lateral erosion widens the valley floor', 'Upper course.']
    ]
  });
  Q('griver', {
    'Middle and lower course landforms': [
      ['Where is the river cliff on a meander?', 'On the outside of the bend', 'On the inside of the bend', 'In the middle of the channel', 'At the river mouth', 'Fastest flow erodes.'],
      ['How does an ox-bow lake form?', 'A meander neck is cut through, often in a flood', 'A waterfall retreats upstream, leaving a pool', 'A glacier leaves a hollow that fills with water', 'A dam is built and blocks the river channel', 'Deposition seals it off.'],
      ['Why do levees form?', 'Coarsest material is dropped first near the banks in floods', 'Fine material is dropped first near the banks in floods', 'Erosion of the bed raises the banks over time', 'People pile up sandbags along the banks', 'Natural raised banks.'],
      ['What is a floodplain?', 'Flat land built up by flood deposits', 'A steep side of a V-shaped valley', 'A deep pool in the river bed', 'A step in the river at a waterfall', 'Wide, flat valley floor.'],
      ['What is an estuary?', 'The tidal mouth of a river', 'The source of a river', 'A bend in the river', 'A lake on a floodplain', 'Mudflats.']
    ],
    'Causes of flooding': [
      ['How does prolonged rain cause flooding?', 'The ground becomes saturated', 'It increases evaporation', 'It makes rivers shallower', 'It dries the soil out', 'Water runs off.'],
      ['How does urbanisation increase flooding?', 'Impermeable surfaces and drains speed up run-off', 'Buildings and gardens absorb more rainwater', 'Cities have less rainfall than the countryside', 'More trees are planted along city streets', 'Concrete.'],
      ['Why does deforestation increase flood risk?', 'Fewer trees intercept rain', 'Trees cause more rainfall', 'Soil becomes more permeable', 'Rivers get wider', 'Less interception.'],
      ['Which physical factor increases flooding?', 'Impermeable rock', 'Permeable rock', 'Gentle slopes', 'Dry, unsaturated soil', 'Water can’t soak in.']
    ],
    'Flood hydrographs': [
      ['What is lag time?', 'Time between peak rainfall and peak discharge', 'The length of time the river stays in flood', 'Time from the start of rain to its end', 'Time taken for discharge to fall again', 'Short = flashy.'],
      ['What is discharge measured in?', 'Cumecs', 'Millimetres', 'Kilometres per hour', 'Litres per day', 'Cubic metres per second.'],
      ['Which hydrograph shows greatest flood risk?', 'Short lag time and high peak', 'Long lag time and low peak', 'Long lag time and high base flow', 'Gentle rising limb', 'Flashy.'],
      ['What is the rising limb?', 'Where discharge is increasing', 'Where discharge is decreasing', 'The highest rainfall', 'The normal flow', 'Before peak.'],
      ['Which would shorten lag time?', 'Steep slopes and urban areas', 'Forests and gentle slopes', 'Permeable rock', 'Dry soil', 'Faster run-off.']
    ],
    'Hard engineering': [
      ['What do dams and reservoirs do?', 'Store water and control river flow', 'Make the river flow faster', 'Remove sediment from the river', 'Warn people of floods', 'Also water supply and HEP.'],
      ['What is a disadvantage of straightening a river?', 'May increase flooding downstream', 'It slows the river down', 'It costs nothing to maintain', 'It creates new wetland habitats', 'Water moves faster.'],
      ['What is a flood relief channel?', 'An extra channel diverting excess water', 'A wall raising the river banks', 'A lake behind a dam', 'A warning system', 'Around a town.'],
      ['What is a risk of embankments?', 'They can fail catastrophically', 'They make rivers wider', 'They are very cheap', 'They increase lag time', 'Artificial levees.']
    ],
    'Soft engineering': [
      ['What is floodplain zoning?', 'Limiting building on high-risk land', 'Building walls along rivers', 'Planting trees on hills', 'Straightening the river', 'Land-use planning.'],
      ['How does planting trees reduce flooding?', 'Increases interception and lag time', 'Makes the river channel deeper', 'Blocks the river channel with roots', 'Speeds up surface run-off', 'Afforestation.'],
      ['What is river restoration?', 'Returning a river to its natural course', 'Building a new dam', 'Lining the river with concrete', 'Dredging the riverbed', 'Floods less valuable land.'],
      ['How do flood warnings help?', 'Give people time to prepare', 'Stop the river flooding', 'Lower the water level', 'Increase lag time', 'Environment Agency.']
    ],
    'River landforms: the River Tees': [
      ['Where does the River Tees rise?', 'Cross Fell in the North Pennines', 'Helvellyn in the Lake District', 'The Cotswolds', 'Dartmoor', 'Flows east.'],
      ['What is High Force?', 'A waterfall about 21 m high', 'An ox-bow lake', 'A meander near Yarm', 'The Tees estuary', 'Hard whinstone over softer rock.'],
      ['What hard rock forms High Force?', 'Whinstone (dolerite)', 'Chalk', 'Clay', 'Sandstone', 'Over softer limestone.'],
      ['Where are large meanders found on the Tees?', 'Near Yarm', 'At High Force', 'On Cross Fell', 'At Cauldron Snout', 'Middle course.'],
      ['What does the Tees estuary have?', 'Mudflats and salt marshes', 'Waterfalls', 'Interlocking spurs', 'A gorge', 'Lower course.']
    ],
    'Flood management: Banbury': [
      ['Which river flows through Banbury?', 'The River Cherwell', 'The River Tees', 'The River Lea', 'The River Thames', 'Flooded 1998 and 2007.'],
      ['When was the Banbury scheme completed?', '2012', '1998', '2007', '2020', 'About £18.5 million.'],
      ['What is the main part of the Banbury scheme?', 'A 2.9 km embankment creating a flood storage area', 'A new concrete sea wall along the town centre', 'Straightening the whole river through the town', 'A large dam and reservoir in the nearby hills', 'Stores floodwater.'],
      ['Which is another measure at Banbury?', 'Raising part of the A361 road', 'Managed retreat of farmland', 'Beach nourishment upstream', 'Building groynes in the river', 'Plus a pumping station.']
    ]
  });
  Q('gglac', {
    'Glacial processes': [
      ['What is plucking?', 'Ice freezes onto rock and pulls pieces away', 'Rocks in ice scrape the valley floor', 'Water freezes in cracks and expands', 'Ice pushes material in front of it', 'Erosion.'],
      ['What is abrasion by ice?', 'Rock carried in ice scraping the valley floor', 'Ice freezing onto rock and pulling it away', 'Meltwater sorting material by size', 'Ice moving in a curve and deepening a hollow', 'Sandpaper effect.'],
      ['What is till?', 'Unsorted material deposited by ice', 'Sorted material deposited by meltwater', 'Fine sand blown by wind', 'Rock dissolved in water', 'Outwash is sorted.'],
      ['What is rotational slip?', 'Ice moving in a curve, deepening a hollow', 'Ice sliding in a straight line', 'Rock falling from a cliff', 'Meltwater flowing under ice', 'Forms corries.'],
      ['When did the last glacial period end?', 'About 10,000 years ago', 'About 1,000 years ago', 'About 1 million years ago', 'About 100 years ago', 'UK covered in ice.']
    ],
    'Landforms of erosion': [
      ['What is a corrie?', 'An armchair-shaped hollow, often with a tarn', 'A knife-edged ridge between peaks', 'A sharp peak with steep sides', 'A long U-shaped valley with a lake', 'Rotational slip.'],
      ['What is an arête?', 'A knife-edged ridge between two corries', 'A sharp peak from three corries', 'A long lake in a trough', 'A valley above the main trough', 'E.g. Striding Edge.'],
      ['What is a pyramidal peak?', 'A sharp peak formed by three or more corries', 'A knife-edged ridge between two corries', 'An egg-shaped hill of till in a valley', 'A boulder carried far from its source', 'Pike of Stickle.'],
      ['How does a glacial trough form?', 'Ice erodes a V-shaped valley into a U-shape', 'A river deepens a valley', 'Ice deposits material in a valley', 'Meltwater floods a valley', 'Wide, steep-sided.'],
      ['What is a hanging valley?', 'A small valley left high above the main trough', 'A valley containing a long ribbon lake', 'A valley blocked by a terminal moraine', 'A gorge left below a retreating waterfall', 'Often a waterfall.'],
      ['What is a ribbon lake?', 'A long, narrow lake in a trough', 'A small lake in a corrie', 'A lake behind a dam', 'An ox-bow lake', 'E.g. Windermere.']
    ],
    'Landforms of transport and deposition': [
      ['What is an erratic?', 'A boulder dropped far from its source', 'An egg-shaped hill of till', 'A ridge of moraine at the snout', 'A knife-edged ridge between corries', 'Different rock type.'],
      ['What is a drumlin?', 'An egg-shaped hill of till', 'A sharp mountain peak', 'A ridge across the valley', 'A boulder on different rock', 'Points the way ice moved.'],
      ['What is terminal moraine?', 'A ridge marking the furthest point ice reached', 'Material along the sides of a glacier', 'Material where two glaciers meet', 'Material spread on the valley floor', 'End of the glacier.'],
      ['What is medial moraine?', 'Material down the middle where glaciers meet', 'Material piled up at the snout', 'Material along the sides of the glacier', 'Material spread under the ice', 'Two laterals join.']
    ],
    'Land use in glaciated areas': [
      ['Why is sheep farming common in glaciated uplands?', 'Thin soils and steep slopes', 'Rich soils and flat land', 'Hot, dry climate', 'Lots of factories', 'Little else grows.'],
      ['Which rock is quarried in glaciated areas?', 'Slate', 'Chalk', 'Clay', 'Coal', 'Hard rock.'],
      ['Which is a land-use conflict?', 'Quarrying spoiling the view for tourists', 'Farming creating local jobs', 'Forestry storing extra carbon', 'Tourism bringing income to shops', 'Competing uses.'],
      ['How can tourism conflict with farming?', 'Gates left open and dogs worrying sheep', 'Tourists buy local produce from farms', 'Tourism creates jobs for farmers’ families', 'Footpaths are repaired by park rangers', 'Conflict.']
    ],
    'Tourism in glaciated areas': [
      ['What is a negative impact of tourism?', 'Footpath erosion', 'More local jobs', 'Income for shops', 'Better roads', 'Heavy use.'],
      ['Why do house prices rise?', 'Second homes push out local people', 'More farmland is available', 'Quarries close', 'Fewer tourists visit', 'Holiday homes.'],
      ['How is traffic congestion managed?', 'Park-and-ride and parking controls', 'Building more quarries', 'Closing footpaths', 'Building motorways through valleys', 'Fewer cars.'],
      ['Which is a benefit of tourism?', 'Jobs and income for local businesses', 'Footpath erosion on popular routes', 'Rising house prices for local people', 'Traffic congestion on narrow roads', 'Economic.']
    ],
    'Glacial landforms: the Lake District': [
      ['What is Red Tarn?', 'A lake in a corrie on Helvellyn', 'England’s largest ribbon lake', 'A waterfall in a hanging valley', 'A drumlin', 'Corrie lake.'],
      ['Which are arêtes on Helvellyn?', 'Striding Edge and Swirral Edge', 'Pike of Stickle and Great Langdale', 'Windermere and Wast Water', 'Aira Force and Red Tarn', 'Ridges.'],
      ['Which is England’s largest lake?', 'Windermere', 'Wast Water', 'Red Tarn', 'Ullswater', 'Ribbon lake.'],
      ['Which is a glacial trough in the Lake District?', 'Great Langdale', 'Striding Edge', 'Red Tarn', 'Aira Force', 'U-shaped valley.'],
      ['What is Aira Force?', 'A waterfall from a hanging valley', 'A pyramidal peak', 'A corrie lake on Helvellyn', 'A terminal moraine', 'Hanging valley.']
    ]
  });
  Q('gurb', {
    'Urbanisation': [
      ['What is urbanisation?', 'An increasing percentage of people living in urban areas', 'People moving from cities to the countryside', 'The growth of a city’s land area only', 'Building new towns in rural areas', 'Proportion, not just number.'],
      ['Which is a push factor?', 'Drought and poverty in rural areas', 'Jobs in the city', 'Better schools in the city', 'Hospitals in the city', 'Drives people away.'],
      ['Which is a pull factor?', 'Jobs and healthcare in cities', 'Crop failure in villages', 'Conflict in rural areas', 'Lack of services in the countryside', 'Attracts people.'],
      ['What is a megacity?', 'A city with over 10 million people', 'A capital city', 'A city with over 1 million people', 'A city in an HIC', 'E.g. Lagos.'],
      ['Where is urbanisation fastest?', 'LICs and NEEs', 'HICs', 'Polar regions', 'It is the same everywhere', 'Rural–urban migration.'],
      ['What is the informal sector?', 'Jobs not officially recorded or taxed', 'Government jobs', 'Factory jobs with contracts', 'Jobs in agriculture only', 'E.g. street selling.'],
      ['Why does natural increase add to city growth?', 'Many migrants are young and have children', 'Death rates are higher in cities', 'Cities have fewer young people', 'Migrants are mostly elderly', 'More births than deaths.']
    ],
    'Rio de Janeiro': [
      ['Where is Rio de Janeiro?', 'On the Atlantic coast of south-east Brazil', 'In the Amazon rainforest', 'On the Pacific coast of Brazil', 'In northern Brazil near the equator', 'Major port.'],
      ['Which major events did Rio host?', 'The 2014 World Cup final and 2016 Olympics', 'The 2012 Olympics and 2010 World Cup', 'The 2022 World Cup final and 2020 Olympics', 'The 2010 Commonwealth Games and 2018 Olympics', 'Global importance.'],
      ['What are favelas?', 'Informal settlements', 'Gated communities', 'Industrial estates', 'National parks', 'Around a fifth of Rio lives in them.'],
      ['What is the main cause of Rio’s growth?', 'Migration from poorer rural areas', 'International tourism', 'Falling birth rates', 'People leaving the city', 'Plus natural increase.'],
      ['Which is a challenge in Rio’s favelas?', 'Lack of clean water and sanitation', 'Too many hospitals nearby', 'Very low crime rates', 'Too much green space', 'Also crime and unemployment.'],
      ['Which is Rio’s largest favela?', 'Rocinha', 'Copacabana', 'Ipanema', 'Barra da Tijuca', 'Hillside.']
    ],
    'Favela Bairro Project': [
      ['What was the aim of the Favela Bairro Project?', 'Upgrade favelas rather than demolish them', 'Move favela residents to new towns', 'Demolish all the favelas in Rio', 'Replace favelas with tourist hotels', 'Started in the 1990s.'],
      ['Which improvement was made?', 'Paved roads, water and sewerage', 'New motorways through favelas', 'A new airport', 'Removing all residents', 'Plus lighting, health centres.'],
      ['How did land rights help residents?', 'They got legal ownership, so improved their homes', 'They had to start paying rent to the city', 'They could no longer sell their homes', 'They were moved off the land to new towns', 'Security.'],
      ['Which was a problem with the project?', 'Expensive and didn’t reach every favela', 'It made homes worse', 'It increased crime everywhere', 'It closed schools', 'Maintenance issues.']
    ],
    'UK population and cities': [
      ['Where do most people in the UK live?', 'In cities in lowland England', 'In the Scottish Highlands', 'In upland rural areas', 'In coastal villages only', 'Uneven distribution.'],
      ['About what was the UK population in 2024?', 'About 69 million', 'About 49 million', 'About 89 million', 'About 9 million', 'Unevenly spread.'],
      ['Which area is sparsely populated?', 'The Scottish Highlands', 'Greater London', 'The West Midlands', 'Greater Manchester', 'Upland.']
    ],
    'London': [
      ['About how many people live in London?', 'About 9 million', 'About 2 million', 'About 20 million', 'About 69 million', 'Capital city.'],
      ['Why is London important globally?', 'A leading financial centre', 'The world’s biggest port', 'Its oil reserves', 'Its manufacturing of steel', 'Government too.'],
      ['Which is a transport improvement in London?', 'The Elizabeth line', 'HS2 to Scotland', 'A new airport in Kent', 'The Channel Tunnel', 'Integrated network.'],
      ['Which is an example of urban greening in London?', 'Queen Elizabeth Olympic Park', 'The Elizabeth line', 'The Old Truman Brewery', 'Brick Lane market', 'Green space.'],
      ['Which is a challenge in London?', 'High housing costs and inequality', 'Too few people', 'No jobs in services', 'Lack of cultural diversity', 'Also pressure on greenfield land.']
    ],
    'Brick Lane regeneration': [
      ['Which borough is Brick Lane in?', 'Tower Hamlets', 'Westminster', 'Camden', 'Croydon', 'East London.'],
      ['Which community is Brick Lane known for?', 'Bangladeshi (Banglatown)', 'Brazilian (Little Rio)', 'Nigerian (Little Lagos)', 'Polish (Little Warsaw)', 'Spitalfields.'],
      ['What did the Old Truman Brewery become?', 'A hub for shops, markets and galleries', 'A new large factory for beer', 'Social housing for local families', 'A multi-storey car park', 'Regeneration.'],
      ['Which is a problem of regeneration in Brick Lane?', 'Gentrification pushing out long-standing residents', 'Fewer visitors coming to the area each year', 'Loss of all jobs in the area’s restaurants', 'Closure of the markets and art galleries', 'Rising rents.'],
      ['Why was regeneration needed?', 'Local industry declined, leaving derelict buildings', 'The area flooded badly every winter', 'It was too crowded with new offices', 'A new motorway cut the area in half', 'Deprivation.']
    ],
    'Sustainable urban living': [
      ['Which is a feature of sustainable urban living?', 'Rainwater harvesting', 'More car parks', 'More landfill sites', 'Building on green space', 'Water conservation.'],
      ['What is BedZED?', 'A sustainable housing development in Sutton', 'A favela upgraded in Rio de Janeiro', 'A bus rapid transit system in Curitiba', 'A large park in the east of London', 'Example.'],
      ['How does green space help cities?', 'Cools the city and improves wellbeing', 'Increases traffic in the centre', 'Raises the levels of air pollution', 'Increases the risk of flooding', 'Parks.']
    ],
    'Curitiba': [
      ['What is Curitiba known for?', 'Bus Rapid Transit', 'Its underground railway', 'A huge motorway network', 'Its congestion charge', 'Dedicated bus lanes.'],
      ['What is the Green Exchange?', 'Swapping recyclable rubbish for food or bus tickets', 'Trading carbon credits with other countries', 'Swapping cars for bikes in the city centre', 'A weekly market selling local organic food', 'Encourages recycling.'],
      ['How are some of Curitiba’s parks designed?', 'To store floodwater', 'As car parks', 'For industry', 'For landfill', 'Dual purpose.'],
      ['Which country is Curitiba in?', 'Brazil', 'Nigeria', 'Jamaica', 'Pakistan', 'Sustainable city.']
    ],
    'Managing traffic': [
      ['What is a congestion charge?', 'Drivers pay to enter the city centre', 'A fine for speeding in town', 'A tax added to petrol', 'A charge for bus travel', 'London, 2003.'],
      ['What is park and ride?', 'Parking outside the city and taking a bus in', 'Paying to park in the city centre', 'Cycling to work on cycle lanes', 'Driving in bus lanes at peak times', 'Fewer cars in centre.'],
      ['What is ULEZ?', 'Ultra Low Emission Zone', 'Urban Land Enterprise Zone', 'Underground Line Extension Zone', 'Unified Local Energy Zone', 'London.'],
      ['Which is a problem caused by traffic?', 'Air pollution', 'More green space', 'Fewer accidents', 'Shorter journeys', 'Also congestion.']
    ]
  });
  Q('geco', {
    'Development indicators': [
      ['What is GNI per head?', 'A country’s total income divided by its population', 'The number of people in work in a country', 'The number of births per 1,000 people', 'The average age at which people die', 'Economic indicator.'],
      ['What is infant mortality?', 'Deaths of babies under one per 1,000 live births', 'Deaths of children under five per year', 'Births per 1,000 people', 'Deaths per 1,000 people', 'Social indicator.'],
      ['What does the HDI combine?', 'Income, education and life expectancy', 'Birth rate, death rate and GNI', 'Literacy, population and area', 'Exports, imports and debt', 'Human Development Index.'],
      ['What is an NEE?', 'A newly emerging economy, developing rapidly', 'A country with no economy at all', 'A high-income, fully developed country', 'A low-income country with little growth', 'E.g. Nigeria, Brazil.'],
      ['Why can one indicator be misleading?', 'Averages hide inequality within a country', 'Indicators are never measured', 'All countries have the same values', 'Indicators only measure weather', 'Use several.'],
      ['What is literacy rate?', 'Percentage of adults who can read and write', 'Number of schools per 1,000 people', 'Percentage of children in school', 'Number of books sold', 'Social.']
    ],
    'Demographic Transition Model': [
      ['What happens in stage 2 of the DTM?', 'Death rate falls quickly; population grows rapidly', 'Birth rate falls; growth slows', 'Both rates are low; stable population', 'Birth rate below death rate', 'Better healthcare.'],
      ['What happens in stage 3?', 'Birth rate falls with contraception and education', 'Death rate rises because of disease', 'Both birth and death rates stay high', 'Population declines as people emigrate', 'Growth slows.'],
      ['What happens in stage 5?', 'Birth rate falls below death rate; population declines', 'Both birth and death rates are high and unstable', 'Death rate falls quickly because of better healthcare', 'Rapid population growth as birth rate stays high', 'Ageing population.'],
      ['Which stages are LICs often in?', 'Stages 2–3', 'Stages 4–5', 'Stage 1 only', 'Stage 5 only', 'HICs in 4–5.']
    ],
    'Causes of uneven development': [
      ['Which is a physical cause of uneven development?', 'Being landlocked', 'Debt', 'Colonialism', 'Unfair trade', 'Also extreme climate.'],
      ['Which is an economic cause?', 'Dependence on low-value raw materials', 'Frequent natural hazards', 'Poor soils for farming', 'Extreme climate and drought', 'Primary products.'],
      ['How did colonialism cause uneven development?', 'It took resources and left weak economies', 'It brought rapid growth to colonies', 'It cancelled debt', 'It created fair trade', 'Historical cause.']
    ],
    'Consequences of uneven development': [
      ['Which is a consequence of uneven development?', 'International migration to richer countries', 'Equal wealth in every country', 'Better healthcare in LICs than HICs', 'Fewer economic migrants each year', 'Economic migrants and refugees.'],
      ['How does uneven development affect health?', 'Poorer access to healthcare and clean water in LICs', 'Everyone around the world has equal healthcare', 'LICs usually have better hospitals than HICs', 'Health is not affected by a country’s wealth', 'Disparities.']
    ],
    'Reducing the gap': [
      ['What is intermediate technology?', 'Simple, affordable technology local people can use', 'Advanced machines imported from HICs', 'High-tech factories run by TNCs', 'Computer software given to schools', 'E.g. water pumps.'],
      ['What is fair trade?', 'Producers get a fair price for their goods', 'Countries trade with each other without taxes', 'Goods are sold as cheaply as possible', 'Only rich countries are allowed to trade', 'Better pay.'],
      ['What is microfinance?', 'Small loans to start businesses', 'Large loans to governments', 'Cancelling debt', 'Aid from charities', 'Helps the poorest.'],
      ['How does debt relief help?', 'Money can be spent on development instead', 'It gives countries more loans to spend', 'It increases interest rates on old debts', 'It brings more tourists to the country', 'Cancelling debt.'],
      ['How does TNC investment help reduce the gap?', 'Brings jobs and factories', 'Cancels debt', 'Gives food aid', 'Builds fair trade shops', 'Investment.']
    ],
    'Changes in the UK economy': [
      ['What is deindustrialisation?', 'Decline of manufacturing industry', 'Growth of manufacturing', 'Building new factories', 'An increase in farming', 'Coal, steel, shipbuilding.'],
      ['Which sector involves research and IT?', 'Quaternary', 'Primary', 'Secondary', 'Tertiary', 'Information.'],
      ['Which sector is retail and finance?', 'Tertiary', 'Primary', 'Secondary', 'Quaternary', 'Services.'],
      ['Why did manufacturing move abroad?', 'Cheaper labour elsewhere (globalisation)', 'UK workers were too young', 'Factories were too modern', 'UK had too many raw materials', 'Globalisation.']
    ],
    'Post-industrial economy': [
      ['What is a post-industrial economy?', 'Most jobs are in services, IT, finance and research', 'Most jobs are in farming and fishing', 'Most jobs are in coal mining and quarrying', 'Most jobs are in factories making goods', 'UK today.'],
      ['What is a science park?', 'High-tech businesses grouped near universities', 'A park with science museums', 'An industrial estate for factories', 'A large out-of-town shopping centre', 'E.g. Cambridge.'],
      ['When was Cambridge Science Park founded?', '1970', '1990', '1950', '2010', 'By Trinity College.'],
      ['Where are business parks usually built?', 'On the edge of towns with good road access', 'In historic city centres with narrow streets', 'Inside national parks with beautiful views', 'On the coast next to busy fishing ports', 'Offices.']
    ],
    'Regional differences and transport': [
      ['What is the north–south divide?', 'Higher incomes and life expectancy in the south-east', 'Higher incomes and life expectancy in the north', 'Equal wealth across every region of the UK', 'More jobs and higher wages in Scotland and Wales', 'On average.'],
      ['Which is a UK rail improvement?', 'HS2 and Crossrail', 'The M25', 'Heathrow’s new runway', 'The Channel ferry', 'Transport.'],
      ['Why invest in transport?', 'To improve links and boost the economy', 'To reduce tourism in the regions', 'To close smaller ports and airports', 'To stop people commuting to work', 'Rebalancing.']
    ],
    'Rural change in the UK': [
      ['Why has south Cambridgeshire grown?', 'Commuters, new housing and jobs', 'People leaving for cities', 'Decline in farming', 'Closure of schools', 'Population growth.'],
      ['Which area is losing population?', 'The Outer Hebrides', 'South Cambridgeshire', 'London', 'Manchester', 'Isle of Lewis.'],
      ['What is counter-urbanisation?', 'People moving from cities to rural areas', 'People moving from rural areas to cities', 'Cities growing outwards', 'Migrants arriving from abroad', 'Often commuters.'],
      ['What problem do growing rural areas face?', 'Rising house prices pricing out young locals', 'Schools and shops closing down', 'Too few jobs for young people', 'Population decline and ageing', 'Affordability.']
    ],
    'The UK in the wider world': [
      ['Which is a UK cultural link with the world?', 'The Premier League', 'The Channel Tunnel', 'Undersea cables', 'NATO', 'Music, film, TV.'],
      ['When did the UK leave the EU?', '2020', '2016', '2018', '2022', 'Referendum in 2016.'],
      ['How many countries are in the Commonwealth?', '56', '27', '193', '12', 'Most former British Empire.'],
      ['Which is a UK transport link with the world?', 'Heathrow Airport', 'The Commonwealth', 'The UN', 'The Premier League', 'Busy airport.']
    ],
    'Industry and the environment': [
      ['What is Torr Quarry?', 'A large limestone quarry in Somerset', 'A coal mine in Wales', 'A steelworks in Sheffield', 'A science park in Cambridge', 'Example.'],
      ['How does Torr Quarry reduce its impact?', 'Moves stone by rail and landscapes the site', 'Moves stone by lorry only at night', 'Dumps its waste rock in local rivers', 'Closes completely every winter', 'Less traffic.'],
      ['Which is a wider strategy to reduce industry’s impact?', 'Cleaner technology and stricter laws', 'More landfill', 'Burning more coal', 'Fewer environmental checks', 'Sustainable.']
    ],
    'Nigeria: a newly emerging economy': [
      ['Where is Nigeria?', 'West Africa, on the Gulf of Guinea', 'East Africa, on the Indian Ocean', 'Southern Africa', 'North Africa, on the Mediterranean', 'Most populous African country.'],
      ['What share of Nigeria’s exports is oil and gas?', 'About 90%', 'About 10%', 'About 50%', 'About 25%', 'Dependent on oil.'],
      ['When did Nigeria gain independence?', '1960', '1945', '1980', '1900', 'From Britain.'],
      ['Which TNC operates in the Niger Delta?', 'Shell', 'Toyota', 'Apple', 'Tesco', 'Jobs but oil spills.'],
      ['Which is an environmental impact of Nigeria’s development?', 'Oil spills and gas flaring', 'Rising sea ice', 'More rainforest cover', 'Cleaner rivers', 'Niger Delta.'],
      ['What does aid to Nigeria target?', 'Health, education and food', 'Military weapons only', 'Building luxury hotels', 'Oil drilling', 'E.g. polio and malaria.']
    ],
    'Tourism in Jamaica': [
      ['About how many tourists visit Jamaica each year?', 'Over 4 million', 'About 400,000', 'About 40 million', 'About 40,000', 'Main industry.'],
      ['Which is a problem with tourism in Jamaica?', 'Profits leak to foreign-owned resorts', 'No jobs are created', 'It brings no foreign currency', 'Tourists never visit', 'Leakage.'],
      ['What is the multiplier effect?', 'Spending creates more jobs and income locally', 'The number of tourists doubles each year', 'Prices in resorts double in the summer', 'Profits from tourism leave the country', 'Benefit.'],
      ['Why are many tourism jobs a problem?', 'They are seasonal or low-paid', 'They are too well paid', 'They are all government jobs', 'They need degrees', 'Quality of jobs.']
    ]
  });
  Q('gres', {
    'Global resources': [
      ['What is a resource?', 'A stock or supply of something useful', 'Any natural hazard', 'A type of sedimentary rock', 'A country’s total income', 'Food, water, energy.'],
      ['Why is resource consumption uneven?', 'Richer countries consume far more', 'Poorer countries consume more', 'Everyone uses the same amount', 'Resources are spread evenly', 'Wealth.'],
      ['Which three resources are fundamental to development?', 'Food, water and energy', 'Gold, oil and coal', 'Timber, fish and steel', 'Land, labour and money', 'Basic needs.']
    ],
    'Food in the UK': [
      ['What are food miles?', 'The distance food travels from producer to consumer', 'The cost of transporting food per mile', 'The area of farmland used to grow food', 'The weight of food imported each year', 'Carbon footprint.'],
      ['What is agribusiness?', 'Large-scale, intensive farming run like a business', 'Small organic farms selling food locally', 'Growing food on rooftops and in cities', 'Subsistence farming to feed one family', 'Big farms.'],
      ['Why does the UK import a lot of food?', 'Demand for exotic and out-of-season food', 'UK farms are banned from growing crops', 'UK soil is infertile', 'Imported food has fewer food miles', 'All year demand.'],
      ['What is organic produce?', 'Grown without artificial chemicals', 'Grown in heated greenhouses', 'Imported from abroad', 'Genetically modified for yield', 'Demand has grown.']
    ],
    'Water in the UK': [
      ['Where is there a water deficit in the UK?', 'The drier, more crowded south-east', 'The wetter north and west', 'Scotland', 'Wales', 'More demand than supply.'],
      ['What is water transfer?', 'Moving water from surplus to deficit areas', 'Cleaning water for drinking', 'Storing water in reservoirs only', 'Desalinating sea water', 'Expensive.'],
      ['Why does the north and west have a water surplus?', 'High rainfall and low population', 'Low rainfall and high population', 'More reservoirs were built by people', 'Warmer temperatures', 'Supply exceeds demand.']
    ],
    'Energy in the UK': [
      ['What is the energy mix?', 'The combination of sources used for energy', 'The total amount of energy used', 'Mixing oil and gas for fuel', 'The average price of energy', 'Shifting to renewables.'],
      ['When did the UK’s last coal power station close?', '2024', '2004', '2014', '2030', 'Ratcliffe-on-Soar.'],
      ['Why is fracking controversial?', 'Risk of small earthquakes and pollution', 'It produces no usable gas', 'It relies on wind turbines', 'It is too cheap to profit from', 'Shale gas.'],
      ['Why is North Sea gas a concern?', 'Reserves are declining, so more is imported', 'It is a renewable resource', 'Supplies are increasing rapidly', 'It has been banned by law', 'Energy security.'],
      ['What is energy security?', 'Having a reliable, affordable energy supply', 'Guarding power stations from attack', 'Only using renewable energy sources', 'Having no energy imports at all', 'Imported gas risk.']
    ],
    'Global food security': [
      ['What is food security?', 'Access to enough affordable, nutritious food', 'Growing all food in the local area', 'Storing food in large warehouses', 'Eating only organic, local food', 'Opposite is insecurity.'],
      ['Which factor affects food supply?', 'Water stress', 'Population pyramids', 'Plate margins', 'Longshore drift', 'Also climate, conflict, pests.'],
      ['Which is an impact of food insecurity?', 'Undernutrition and famine', 'Falling food prices', 'More soil fertility', 'Less social unrest', 'Also rising prices.']
    ],
    'Increasing food supply': [
      ['What is hydroponics?', 'Growing plants in nutrient-rich water', 'Growing plants in air with mist', 'Watering fields artificially', 'Raising fish in rice fields', 'No soil.'],
      ['What is aeroponics?', 'Growing plants in air with a nutrient mist', 'Growing plants in water', 'Spraying pesticides from planes', 'Irrigating with canals', 'No soil.'],
      ['What is appropriate technology?', 'Simple, affordable tools suited to local needs', 'Expensive machinery imported from abroad', 'Only using genetically modified crops', 'Building large dams for irrigation', 'Local.'],
      ['What is biotechnology in farming?', 'GM crops that resist pests or drought', 'Ploughing fields using animals', 'Making organic compost', 'Rotating crops each year', 'Genetic modification.']
    ],
    'Indus Basin Irrigation System': [
      ['Which country is the Indus Basin Irrigation System in?', 'Pakistan', 'India', 'Bangladesh', 'Nigeria', 'Large-scale.'],
      ['Which dams are part of the system?', 'Tarbela and Mangla', 'Bakun and Aswan', 'Hoover and Kariba', 'Three Gorges and Itaipu', 'Plus barrages and canals.'],
      ['What did the 1960 Indus Waters Treaty do?', 'Shared the rivers between India and Pakistan', 'Paid for building the Tarbela Dam', 'Banned irrigation from the Indus', 'Gave control of the rivers to China', 'Water sharing.'],
      ['Which is a disadvantage of the scheme?', 'Waterlogging and salinisation of soil', 'Lower crop yields', 'No electricity produced', 'Less water for farms', 'Soil problems.'],
      ['Which is an advantage of the scheme?', 'Increased crop yields and HEP', 'Less sediment in reservoirs', 'No disputes with India', 'Cheap to build', 'Irrigates farmland.']
    ],
    'Rice-fish farming': [
      ['What is rice-fish farming?', 'Raising fish in flooded rice paddies', 'Feeding rice to farmed fish', 'Growing rice on fish farms', 'Alternating rice and fish each year', 'Asia.'],
      ['How do fish help the rice?', 'They eat pests and their droppings fertilise it', 'They pollinate the rice plants as they swim', 'They shade the rice from strong sunlight', 'They drain water from the paddy fields', 'Fewer chemicals.'],
      ['What is a benefit for farmers?', 'Two foods from one field', 'Less water needed', 'No labour needed', 'Higher pesticide use', 'Protein and income.']
    ],
    'Sustainable food supply': [
      ['What is permaculture?', 'Farming that works with nature to be self-sustaining', 'Farming that relies on heavy use of chemicals', 'Growing the same single crop year after year', 'Farming only inside heated greenhouses', 'Sustainable.'],
      ['How do fishing quotas help?', 'Protect fish stocks', 'Increase fish catches', 'Ban all fishing', 'Lower fish prices', 'Sustainable fishing.'],
      ['Which is an urban farming example?', 'Rooftop gardens', 'Large cattle ranches', 'Palm oil plantations', 'Irrigation canals', 'In cities.'],
      ['Why is reducing food waste sustainable?', 'A large share of food is wasted', 'It increases food miles', 'It uses more land', 'It raises food prices', 'Use what we grow.']
    ]
  });
  Q('gissue', {
    'How it works': [
      ['When is the pre-release booklet published?', 'About 12 weeks before the exam', 'On the day of the exam', 'One week before the exam', 'At the start of Year 10', 'Paper 3.'],
      ['Can you take notes into the exam?', 'No, you get a clean copy', 'Yes, notes are allowed', 'Only one page of notes', 'Only annotated booklets', 'Clean copy.'],
      ['What does the final question ask you to do?', 'Choose and justify an option', 'Describe a graph', 'Draw a sketch map', 'Define key terms', 'Usually 9 marks + SPaG.'],
      ['How many marks is Paper 3?', '76', '88', '90', '60', 'Including 6 SPaG.']
    ],
    'Using the resource booklet': [
      ['What should you do with unfamiliar terms?', 'Look them up', 'Ignore them', 'Guess their meaning in the exam', 'Write them on your hand', 'Be prepared.'],
      ['Why prepare arguments for each option?', 'You may need to argue for or against any', 'The exam tells you which option', 'Only one option is allowed', 'Options aren’t marked', 'Be ready.'],
      ['Why learn key figures from the booklet?', 'To use as evidence in answers', 'They are the only marks available', 'To copy them into a graph', 'They will be tested as a quiz', 'Support points.']
    ]
  });
  Q('gfield', {
    'Enquiry questions and risk': [
      ['What is a hypothesis?', 'A statement you test with data', 'A conclusion you have proved', 'A method of sampling', 'A type of graph', 'E.g. velocity increases downstream.'],
      ['What is a risk assessment?', 'Identifying hazards and how to reduce them', 'Measuring river speed at each site', 'Choosing a hypothesis to test with data', 'Writing a conclusion about the results', 'Tides, traffic.'],
      ['How many enquiries must you do?', 'Two: one physical and one human', 'One physical only', 'Three human', 'Four in any environment', 'Contrasting environments.']
    ],
    'Collecting data': [
      ['What is primary data?', 'Data you collect yourself', 'Data from the census', 'Data from websites', 'Data from maps', 'Secondary is collected by others.'],
      ['What is systematic sampling?', 'Collecting at regular intervals', 'Every point has an equal chance', 'Sampling in proportion to groups', 'Choosing the easiest sites', 'E.g. every 10 m.'],
      ['What is stratified sampling?', 'Sampling in proportion to different groups', 'Collecting at regular intervals', 'Choosing points at random', 'Only sampling one group', 'Fair representation.'],
      ['What is qualitative data?', 'Descriptions, photos and opinions', 'Numbers and measurements', 'Census figures', 'River velocity readings', 'Quantitative is numbers.'],
      ['What is random sampling?', 'Every point has an equal chance of being chosen', 'Collecting data at fixed intervals', 'Choosing the sites that look best', 'Sampling in proportion to each group', 'Avoids bias.']
    ],
    'Presenting and analysing data': [
      ['Which graph shows a relationship between two variables?', 'Scatter graph', 'Pie chart', 'Bar chart', 'Population pyramid', 'Correlation.'],
      ['What is an anomaly?', 'A result that does not fit the pattern', 'The average of all the results', 'The highest value in the data', 'A result repeated several times', 'Comment on it.'],
      ['What should analysis include?', 'Patterns and trends with figures', 'Only a list of equipment', 'A new hypothesis', 'A risk assessment', 'Use data.']
    ],
    'Conclusions and evaluation': [
      ['What should a conclusion do?', 'Answer the enquiry question using evidence', 'Describe all the equipment used', 'Repeat the hypothesis word for word', 'List the risks you identified', 'With data.'],
      ['What is reliability?', 'Whether repeating the method gives similar results', 'Whether the results are interesting', 'Whether the data you used is primary', 'Whether the hypothesis turned out right', 'Consistency.'],
      ['What does evaluation involve?', 'Judging the method and results and suggesting improvements', 'Repeating the data collection at new sites', 'Drawing graphs of all the data collected', 'Choosing a suitable location for the enquiry', 'Strengths and limitations.']
    ]
  });
  Q('gskill', {
    'Map skills': [
      ['What does a six-figure grid reference identify?', 'A point within a square', 'A whole grid square', 'A compass direction', 'The map scale', 'Nearest tenth.'],
      ['Which comes first in a grid reference?', 'Eastings (across)', 'Northings (up)', 'Height', 'Compass direction', 'Along the corridor, up the stairs.'],
      ['What do contour lines close together show?', 'Steep land', 'Flat land', 'A river', 'A road', 'Equal height lines.'],
      ['On a 1:50,000 map, what does 1 cm represent?', '500 m', '50 m', '5 km', '1 km', '2 cm = 1 km.'],
      ['On a 1:25,000 map, how many cm represent 1 km?', '4 cm', '2 cm', '1 cm', '25 cm', '1 cm = 250 m.']
    ],
    'Graphs and charts': [
      ['What is a choropleth map?', 'Areas shaded by value', 'Arrows showing movement', 'Dots showing locations', 'Lines joining equal heights', 'Darker = higher.'],
      ['What does a population pyramid show?', 'Age and sex structure', 'Population over time', 'Population density', 'Migration routes', 'Bars by age group.'],
      ['How is rainfall shown on a climate graph?', 'Bars', 'A line', 'Dots', 'Shading', 'Temperature is a line.'],
      ['Which graph shows change over time?', 'Line graph', 'Pie chart', 'Choropleth map', 'Scatter graph', 'Trends.']
    ],
    'Statistics': [
      ['What is the median?', 'The middle value when in order', 'The most common value', 'The total divided by the count', 'Highest minus lowest', 'Order first.'],
      ['What is the mode?', 'The most common value', 'The middle value', 'The average', 'The range', 'Most frequent.'],
      ['How do you calculate percentage change?', '(New − old) ÷ old × 100', '(Old − new) ÷ new × 100', 'New ÷ old', '(New + old) ÷ 2', 'Compare with original.'],
      ['What does interquartile range show?', 'Spread of the middle half of the data', 'Highest value minus lowest value', 'The average of all the values', 'The most common value in the data', 'UQ − LQ.'],
      ['Values 3, 5, 9, 11. What is the range?', '8', '7', '28', '11', '11 − 3.']
    ],
    'Command words': [
      ['What does “describe” ask for?', 'What something is like, with figures', 'Reasons why something happens', 'A judgement on importance', 'Your own opinion with examples', 'Use data.'],
      ['What does “to what extent” need?', 'Both sides and a clear judgement', 'One side argued in detail', 'A definition of the key term', 'A calculation with units', 'Argue.'],
      ['What does “justify” mean?', 'Give evidence to support your decision', 'Describe a graph with figures', 'List facts about a place', 'Name and locate a place', 'Back it up.'],
      ['What does “assess” mean?', 'Weigh up how important or effective something is', 'Draw and fully label a diagram', 'State one fact briefly with no reason', 'Copy a figure from the resource booklet', 'Judgement.'],
      ['What words help in “compare” questions?', 'Whereas and however', 'Firstly and secondly', 'Because and so', 'In conclusion', 'Similarities and differences.']
    ],
    'The 9-mark question': [
      ['What should you decide first for a 9-mark question?', 'Your judgement', 'Your final sentence', 'Your SPaG', 'How long to write', 'Plan for a minute.'],
      ['How many developed points should you aim for?', 'Three', 'One', 'Ten', 'Six', 'With case study evidence.'],
      ['What should the answer finish with?', 'A clear, justified conclusion', 'A new question', 'A list of facts', 'A labelled diagram', 'Answer the question.'],
      ['What gives extra marks on some 9-mark questions?', 'Spelling, punctuation and grammar', 'Drawing a map', 'Writing in bullet points', 'Using colour', 'SPaG.']
    ],
    'Timing': [
      ['How long are Papers 1 and 2?', '90 minutes for 88 marks', '75 minutes for 76 marks', '60 minutes for 60 marks', '120 minutes for 100 marks', 'About a minute a mark.'],
      ['How long is Paper 3?', '75 minutes for 76 marks', '90 minutes for 88 marks', '60 minutes for 50 marks', '2 hours for 100 marks', 'Issue evaluation and fieldwork.'],
      ['How many physical landscapes do you answer on Paper 1?', 'Two of the three', 'All three', 'One of the three', 'None', 'Coasts, rivers, glacial.'],
      ['About how long should a 9-mark answer take?', '13–14 minutes', '5 minutes', '30 minutes', '2 minutes', 'Including planning.']
    ]
  });
  Q('ghaz', {
    'Effects of climate change': [
      ['How might climate change affect UK weather?', 'More frequent heatwaves and heavy rainfall', 'Colder winters with more snow every year', 'Fewer storms and steadier temperatures', 'A permanent end to summer droughts', 'Extremes.']
    ]
  });
  Q('gliv', {
    'Value and threats': [
      ['Why are cold environments valuable for wildlife?', 'They are fragile habitats for specially adapted species', 'They have the highest biodiversity on Earth', 'They contain most of the world’s rainforest', 'Animals there need no adaptations', 'E.g. polar bears.']
    ],
    'Managing cold environments': [
      ['How can governments protect cold environments?', 'Laws limiting development and protecting wildlife', 'Encouraging mass tourism to the area', 'Selling land to mining companies', 'Building new cities on permafrost', 'Regulation.']
    ]
  });
  Q('gurb', {
    'UK population and cities': [
      ['Which is the UK’s largest city?', 'London', 'Birmingham', 'Manchester', 'Glasgow', 'Capital.']
    ],
    'Sustainable urban living': [
      ['How does good public transport make cities sustainable?', 'Fewer cars, so less congestion and pollution', 'More cars can use the roads at once', 'It encourages people to move to rural areas', 'It means cities need no green space', 'Lower emissions.']
    ]
  });
  Q('geco', {
    'Causes of uneven development': [
      ['How can frequent natural hazards slow development?', 'Money goes on rebuilding instead of investment', 'They increase tourism to the area', 'They make the land more fertile', 'They encourage foreign investment', 'Setbacks.']
    ],
    'Consequences of uneven development': [
      ['Which is an economic consequence of uneven development?', 'Large gaps in income between countries', 'Equal access to clean water', 'Similar life expectancy everywhere', 'Equal levels of education', 'Disparities.'],
      ['Why do people migrate from poorer countries?', 'To seek better jobs and quality of life', 'Because richer countries pay them to leave', 'Because the climate is always better', 'To avoid paying taxes at home', 'Push and pull.']
    ],
    'Regional differences and transport': [
      ['Why have ports such as Liverpool been improved?', 'To handle larger ships and boost trade', 'To reduce the number of ships arriving', 'To turn them into housing estates', 'To stop imports from Europe', 'Deep-water berths.']
    ],
    'Industry and the environment': [
      ['Which is a way modern industry reduces pollution?', 'Stricter environmental laws and cleaner technology', 'Moving all factories into city centres', 'Burning more coal for energy', 'Dumping waste in rivers', 'Sustainability.']
    ]
  });
  Q('gres', {
    'Global resources': [
      ['Which is an example of global inequality in resources?', 'Richer countries use far more energy per person', 'Every country has equal access to water', 'Poorer countries consume the most food', 'Energy use is the same everywhere', 'Uneven.']
    ],
    'Water in the UK': [
      ['Why is water quality managed in the UK?', 'Pollution from farms and sewage harms rivers', 'Rainwater is naturally unsafe to drink', 'There is too much water everywhere', 'Rivers in the UK never flood', 'Regulations.']
    ],
    'Global food security': [
      ['Which physical factor can reduce food supply?', 'Drought', 'A growing tourism industry', 'Rising incomes', 'Better irrigation', 'Climate.']
    ],
    'Rice-fish farming': [
      ['Why is rice-fish farming sustainable?', 'It needs fewer chemical fertilisers and pesticides', 'It uses huge amounts of fresh water', 'It relies on large machinery', 'It clears rainforest for new fields', 'Natural pest control.']
    ]
  });
  Q('gissue', {
    'Using the resource booklet': [
      ['When is the resource booklet released?', 'About 12 weeks before the exam', 'On the morning of the exam', 'At the start of Year 10', 'After the exam is marked', 'Study it in advance.']
    ]
  });
  Q('gfield', {
    'Enquiry questions and risk': [
      ['Why must a fieldwork location be suitable?', 'It must let you collect data that answers the question', 'It must be as far from school as possible', 'It must be somewhere you have never been', 'It must have no risks at all', 'Justify the site.']
    ],
    'Presenting and analysing data': [
      ['Which method shows data linked to places on a map?', 'Proportional symbols', 'A pie chart only', 'A line graph', 'A table of raw data', 'Spatial.']
    ],
    'Conclusions and evaluation': [
      ['How could you improve the reliability of fieldwork?', 'Collect more data at more sites', 'Use only one measurement', 'Change the method each time', 'Ignore anomalies', 'Repeat.']
    ]
  });
})();
