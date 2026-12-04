/* The Orchard: Grade 9 insights for Geography subtopics that did not have one (AQA 8035).
   Added by applyExtraNotes(); an existing insight is never replaced. */
(function () {
  const G = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { g9: v }])) });

  G('ghaz', {
    'What is a natural hazard?': 'Risk depends on vulnerability and capacity to cope, not just the size of the event. The same hazard can be a minor event in a wealthy country and a disaster in a poorer one — use this idea to frame any hazard essay.',
    'Plate tectonics': 'Convection currents were the traditional explanation, but slab pull (the weight of sinking oceanic crust) is now thought to be the main driving force. Mentioning this shows up-to-date understanding.',
    'Plate margins': 'Link each margin to its hazards: destructive margins produce the most explosive volcanoes and largest earthquakes; constructive margins produce gentler basaltic eruptions; conservative margins produce earthquakes but no volcanoes.',
    'Christchurch earthquake 2011': 'Christchurch shows a high-income country still suffering serious effects (185 deaths, liquefaction, damage to the cathedral and CBD), but its strong building codes, emergency services and insurance meant a faster recovery than in a lower-income country. Use it to compare with a poorer country’s earthquake.',
    'Why people live near tectonic hazards': 'Explain why people stay even though they know the risks: fertile volcanic soils, geothermal energy, tourism, mineral resources, and because many cannot afford to move. Top answers recognise that the perception of risk varies.',
    'Reducing tectonic risk': 'Use the four Ps: monitoring, prediction, protection and planning. Evaluate: earthquakes cannot be predicted accurately, so protection (building design) and planning (drills, emergency kits) are the most effective.',
    'Global atmospheric circulation': 'Use the three cells (Hadley, Ferrel and Polar) to explain world weather patterns: low pressure and heavy rain at the equator, high pressure and deserts at about 30°N and S.',
    'Tropical storms': 'Tropical storms need sea temperatures of at least 26–27 °C, form between 5° and 30° from the equator, and lose energy over land. Climate change may increase their intensity, though not necessarily their frequency.',
    'Typhoon Haiyan 2013': 'Haiyan (Philippines, November 2013) killed over 6000 people, mainly from the storm surge. Its impacts were worsened by poverty and poorly built housing; compare with a storm in a richer country for a strong answer.',
    'Reducing tropical storm risk': 'Monitoring and prediction (satellites, the National Hurricane Center) give warnings; planning (evacuation routes, shelters) and protection (sea walls, storm-proof buildings) reduce deaths. Explain why warnings save more lives than buildings in poorer countries.',
    'UK weather hazards': 'The UK has a range of hazards: storms, floods, droughts, heatwaves and snow. Evidence suggests extreme weather is becoming more frequent, possibly due to climate change.',
    'UK heatwave 2022': 'In July 2022, the UK recorded over 40 °C for the first time (40.3 °C at Coningsby, Lincolnshire). Impacts included excess deaths, wildfires and transport disruption — evidence the UK is not adapted to extreme heat.',
    'Evidence for climate change': 'Combine long-term evidence (ice cores, tree rings, pollen) with recent data (temperature records, sea level rise, shrinking glaciers). Recognise that the climate has always changed, but the current rate is unusual.',
    'Causes of climate change': 'Natural causes (orbital changes, solar output, volcanic eruptions) cannot explain the rapid warming since 1850; the enhanced greenhouse effect from burning fossil fuels, farming and deforestation does.',
    'Effects of climate change': 'Effects are uneven: rising sea levels threaten low-lying countries such as Bangladesh and the Maldives; droughts and changing rainfall patterns affect food security.',
    'Mitigation': 'Mitigation reduces the causes: renewable energy, carbon capture, planting trees and international agreements. Evaluate: action depends on cooperation between countries.',
    'The Paris Agreement': 'Countries agreed in 2015 to keep warming well below 2 °C, aiming for 1.5 °C. Its weakness is that targets are set by each country and are not legally binding.',
    'Adaptation': 'Adaptation responds to the effects: changing farming, managing water supply, and reducing risk from rising sea levels. Poorer countries often have less capacity to adapt.',
  });
  G('gliv', {
    'Ecosystem basics': 'An ecosystem is interdependent: changing one part (e.g. removing a predator, or adding fertiliser to a pond) affects the rest. Use food webs to explain chain reactions.',
    'Global ecosystems': 'Distribution is controlled by climate (temperature and rainfall), which links back to global atmospheric circulation.',
    'Rainforest characteristics': 'Rainforests have high temperatures (about 27 °C) and high rainfall all year; most nutrients are in the biomass, not the soil, so clearing the forest quickly leads to infertile soils.',
    'Rainforest adaptations': 'Link each adaptation to the environment: drip tips shed heavy rain, buttress roots support tall trees in shallow soil, lianas climb to reach light.',
    'Deforestation in Malaysia': 'Causes include palm oil plantations, logging, mining, road building and settlement. Evaluate economic gains (jobs, exports) against environmental costs (biodiversity loss, soil erosion, climate change).',
    'Value of rainforests': 'Rainforests provide medicines, food, timber, carbon storage and biodiversity. Their value is both local (people living in the forest) and global.',
    'Managing rainforests sustainably': 'Selective logging, replanting, conservation, ecotourism, international agreements and debt reduction. Evaluate which methods balance development with conservation.',
    'Cold environment characteristics': 'Polar and tundra environments have very low temperatures, low precipitation, permafrost and limited plant growth.',
    'Cold environment adaptations': 'Plants grow low to the ground and have short life cycles; animals have thick fur, fat layers and small ears.',
    'Svalbard': 'Svalbard shows both opportunities (mining, tourism, research, fishing) and challenges (extreme cold, inaccessibility, providing buildings and infrastructure on permafrost).',
    'Value and threats': 'Cold environments are fragile because growth is slow, so damage takes a long time to recover. Climate change threatens them most.',
    'Managing cold environments': 'Management balances economic development and conservation through international agreements, controlled tourism and government regulation.',
  });
  G('gcoast', {
    'Waves': 'Constructive waves have a strong swash and weak backwash, building beaches; destructive waves have a strong backwash and remove material. Link the wave type to the landforms it creates.',
    'Weathering and mass movement': 'Mechanical (freeze-thaw), chemical (carbonation) and biological weathering weaken cliffs; mass movement (slumping, sliding, rockfalls) moves material down slope.',
    'Erosion, transport and deposition': 'Erosion processes: hydraulic power, abrasion, attrition and solution. Transport: traction, saltation, suspension and solution. Longshore drift moves material along the coast in the direction of the prevailing wind.',
    'Landforms of erosion': 'Explain landforms as sequences: headlands and bays form from alternating hard and soft rock; caves, arches, stacks and stumps form from the erosion of a headland.',
    'Landforms of deposition': 'Beaches, spits and bars form where waves lose energy. Spits form when longshore drift carries material past a change in the coastline.',
    'Hard engineering': 'Sea walls, groynes, rock armour and gabions are effective but expensive and can cause problems further along the coast (terminal groyne syndrome).',
    'Soft engineering': 'Beach nourishment, dune regeneration and managed retreat work with nature and are cheaper, but need regular maintenance.',
    'Coastal management: Lyme Regis': 'Lyme Regis used a mix of hard and soft engineering to protect the town and its tourist economy. Evaluate the costs, benefits and any problems caused elsewhere.',
  });
  G('griver', {
    'River profiles': 'The long profile shows the gradient decreasing downstream; the cross profile changes from a narrow V-shape upstream to a wide, flat valley downstream.',
    'River processes': 'Vertical erosion dominates in the upper course; lateral erosion in the middle and lower course. Deposition happens where the river loses energy.',
    'Upper course landforms': 'Waterfalls form where hard rock overlies soft rock; the soft rock is eroded, undercutting the hard rock until it collapses, forming a gorge as the waterfall retreats.',
    'Middle and lower course landforms': 'Meanders form through erosion on the outside bend and deposition on the inside. Oxbow lakes form when the neck of a meander is cut through during a flood.',
    'Causes of flooding': 'Physical factors (heavy rainfall, steep slopes, impermeable rock) and human factors (urbanisation, deforestation) increase flood risk.',
    'Flood hydrographs': 'A short lag time and high peak discharge make flooding more likely. Explain what makes a hydrograph “flashy”.',
    'Hard engineering': 'Dams, reservoirs, straightening, embankments and flood relief channels. They are effective but expensive and can affect the environment.',
    'Soft engineering': 'Flood warnings, planning, and river restoration work with natural processes.',
    'Flood management: Banbury': 'The Banbury flood scheme (completed 2012) used a large flood storage area, an embankment and raised road to protect homes and businesses. Evaluate the cost-benefit and environmental impacts.',
  });
  G('gglac', {
    'Glacial processes': 'Freeze-thaw weathering, abrasion and plucking erode the landscape; glaciers transport material and deposit it as moraine.',
    'Landforms of erosion': 'Corries, arêtes, pyramidal peaks, glacial troughs and hanging valleys. Explain how each forms, not just what it looks like.',
    'Landforms of transport and deposition': 'Erratics, drumlins and moraines are deposited when glaciers melt.',
    'Land use in glaciated areas': 'Farming, forestry, quarrying and tourism all happen in glaciated areas, sometimes causing conflict.',
    'Tourism in glaciated areas': 'Tourism brings money and jobs but causes footpath erosion, traffic and conflict with locals. Use management strategies and evaluate their success.',
    'Glacial landforms: the Lake District': 'Use specific named landforms from the Lake District (e.g. Striding Edge, Red Tarn) as examples of glacial erosion and deposition.',
  });
  G('gurb', {
    'Urbanisation': 'Urbanisation is fastest in lower-income countries due to rural–urban migration and natural increase. Link push and pull factors to urban growth.',
    'Rio de Janeiro': 'Rio offers opportunities (jobs, services) and challenges (favelas, crime, pollution). Use specific examples of both.',
    'Favela Bairro Project': 'The project improved favelas with services, sanitation and legal ownership. Evaluate: it improved lives, but some problems remained and residents sometimes moved out.',
    'UK population and cities': 'The UK’s population is unevenly distributed, with most people living in urban areas in the south-east.',
    'London': 'London offers opportunities (cultural diversity, jobs, transport) and faces challenges (inequality, housing shortages, pollution).',
    'Brick Lane regeneration': 'Regeneration brought new businesses and tourists but also gentrification. Evaluate who benefited.',
    'Sustainable urban living': 'Sustainable cities use water and energy efficiently, recycle waste, create green spaces and reduce traffic.',
    'Curitiba': 'Curitiba (Brazil) is famous for its sustainable public transport system (bus rapid transit), green spaces and recycling schemes.',
    'Managing traffic': 'Congestion charges, cycle lanes, park and ride, and public transport reduce traffic and pollution.',
  });
  G('geco', {
    'Demographic Transition Model': 'The DTM shows how birth and death rates change as a country develops. Its limitation is that it is based on European countries and may not apply to all countries.',
    'Causes of uneven development': 'Physical (climate, natural hazards, landlocked location), economic (trade, debt) and historical (colonialism) factors all contribute to uneven development.',
    'Consequences of uneven development': 'Uneven development leads to differences in wealth, health and international migration.',
    'Reducing the gap': 'Strategies include investment, industrial development, tourism, aid, intermediate technology, fair trade and debt relief. Evaluate which are most effective.',
    'Changes in the UK economy': 'The UK has moved from primary and secondary industries to the tertiary and quaternary sectors due to deindustrialisation and globalisation.',
    'Post-industrial economy': 'Science parks and business parks support high-tech and research industries.',
    'Regional differences and transport': 'The north–south divide shows economic differences. Transport improvements (roads, rail, ports and airports) aim to reduce inequality.',
    'Rural change in the UK': 'Some rural areas are growing (commuters, retirees), while others decline (young people leaving). Use examples to show both sides.',
    'The UK in the wider world': 'The UK is connected globally through trade, culture, transport, electronic communication and organisations such as the Commonwealth.',
    'Industry and the environment': 'Modern industry can be more environmentally sustainable, using renewable energy, recycling and reducing pollution.',
    'Tourism in Jamaica': 'Tourism brings jobs, income and infrastructure but can cause leakage (profits going abroad) and environmental damage.',
  });
  G('gres', {
    'Global resources': 'Food, water and energy are unevenly distributed and used. Demand is increasing as populations grow and become richer.',
    'Food in the UK': 'The UK imports a lot of food; there is growing demand for seasonal, organic and local food to reduce food miles.',
    'Water in the UK': 'The UK has a water surplus in the north and west and a deficit in the south-east. Water transfer schemes can help but are expensive.',
    'Energy in the UK': 'The UK’s energy mix is changing: coal has gone, gas has fallen and renewables now make about half of our electricity. Evaluate the economic and environmental issues.',
    'Global food security': 'Food security depends on climate, technology, pests and diseases, conflict, poverty and water stress.',
    'Increasing food supply': 'Irrigation, aeroponics, hydroponics, the Green Revolution and GM crops can increase food supply. Evaluate their sustainability.',
    'Indus Basin Irrigation System': 'The Indus Basin Irrigation System in Pakistan is one of the largest irrigation systems in the world. It has increased food production but caused problems such as waterlogging and salinisation.',
    'Rice-fish farming': 'Rice-fish farming increases food supply sustainably: fish eat pests and fertilise the rice, reducing the need for chemicals.',
    'Sustainable food supply': 'Organic farming, permaculture, urban farming and reducing waste can improve food security sustainably.',
  });
  G('gissue', {
    'How it works': 'The issue evaluation question asks you to use the pre-release resources to make and justify a decision. Use evidence from the resources and your own knowledge.',
    'Using the resource booklet': 'Annotate the booklet before the exam; know the facts and figures and consider different viewpoints.',
  });
  G('gfield', {
    'Enquiry questions and risk': 'A good enquiry question is clear, focused and can be answered with data. Assess risks and how to reduce them.',
    'Collecting data': 'Use appropriate sampling methods (random, systematic, stratified). Explain why you chose them.',
    'Presenting and analysing data': 'Choose the right graph for the data; use statistics such as mean, median, mode and range to describe patterns.',
  });
  G('gskill', {
    'Map skills': 'Use four- and six-figure grid references, scale, contour lines and compass directions accurately.',
    'Graphs and charts': 'Choose the right graph, label axes, and describe trends using data.',
    'Statistics': 'Use mean, median, mode, range, interquartile range and percentages to describe data.',
    'Command words': '“Describe” means say what you see; “explain” means give reasons; “evaluate” means weigh up and reach a judgement.',
    'The 9-mark question': 'Make a clear argument, use case study evidence, and reach a justified conclusion.',
    'Timing': 'Spend about a minute per mark and leave time to check your answers.',
  });
})();
