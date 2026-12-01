/* The Orchard: Grade 9 insights for Chemistry subtopics that did not have one (AQA 8462).
   Added by applyExtraNotes(); an existing insight is never replaced. */
(function () {
  const G = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { g9: v }])) });

  G('catom', {
    'Atoms, elements and compounds': 'A compound has fixed proportions and different properties from its elements (sodium is reactive and chlorine toxic, but sodium chloride is table salt). Separating a compound needs a chemical reaction, which is the key contrast with mixtures.',
    'Mixtures and separation': 'Choose the method from the property that differs: solubility (filtration), boiling point (distillation), solubility in a solvent (chromatography). Top answers justify the choice, e.g. “simple distillation works because water has a much lower boiling point than the dissolved salt”.',
    'Subatomic particles': 'The number of protons defines the element; isotopes differ only in neutrons, so they have the same chemical properties (same electron arrangement). Relative atomic mass is a weighted mean of the isotopes’ masses.',
    'Electronic structure': 'Electronic structure explains everything in the periodic table: the group number is the number of outer electrons and the period is the number of shells. Use it to explain reactivity, not just to describe it.',
    'Development of the periodic table': 'Mendeleev left gaps and changed the order of some elements based on properties, then predicted undiscovered elements that were later found. The discovery of isotopes and protons later explained why his order worked.',
    'Metals and non-metals': 'Metals form positive ions because they lose electrons; non-metals tend to gain electrons. This explains why metals are on the left and why metal oxides are basic while non-metal oxides are acidic.',
    'Group 0': 'Noble gases are unreactive because they have full outer shells, so they don’t need to gain, lose or share electrons. Boiling points increase down the group because the atoms get bigger and the forces between them increase.',
    'Group 1': 'Reactivity increases down Group 1 because the outer electron is further from the nucleus and more shielded, so it is lost more easily. Always explain in terms of attraction to the nucleus, not just “more shells”.',
    'Group 7': 'Reactivity decreases down Group 7 because the atom is larger, so it is harder to gain an electron. A more reactive halogen displaces a less reactive one from its salt; write the ionic equation, e.g. Cl2 + 2Br⁻ → 2Cl⁻ + Br2.',
    'Transition metals': 'Compared with Group 1, transition metals have higher melting points and densities, are stronger and less reactive, form ions with different charges, form coloured compounds and are useful catalysts (iron in the Haber process).',
  });
  G('cbond', {
    'Ionic bonding': 'Draw dot-and-cross diagrams with square brackets and charges. Describe ionic bonding as electrostatic attraction between oppositely charged ions in all directions — the term “all directions” is what examiners reward.',
    'Ionic compounds': 'High melting points because of strong electrostatic forces in a giant lattice needing lots of energy to overcome. They conduct only when molten or dissolved because the ions are then free to move.',
    'Covalent bonding': 'A covalent bond is a shared pair of electrons, and bonds are strong. The low melting points of simple molecules come from weak intermolecular forces, not the bonds breaking — a classic trap.',
    'Metallic bonding': 'Metals are a giant structure of positive ions in a sea of delocalised electrons; the strong attraction explains high melting points; delocalised electrons explain conductivity of electricity and heat.',
    'States of matter': 'The amount of energy needed to change state depends on the strength of the forces between particles. Limitations of the particle model: particles are shown as solid spheres with no forces between them.',
    'Simple molecules': 'They don’t conduct electricity because they have no overall charge. Intermolecular forces increase with the size of the molecule, so larger molecules have higher boiling points.',
    'Polymers': 'Polymers are large molecules with strong covalent bonds; intermolecular forces between chains are relatively strong, so polymers are solids at room temperature.',
    'Giant covalent structures': 'Very high melting points because many strong covalent bonds must be broken. Examples are diamond, graphite and silicon dioxide.',
    'Metals and alloys': 'Pure metals are soft because layers of atoms slide over each other; in alloys, different-sized atoms distort the layers so they can’t slide as easily.',
    'Diamond and graphite': 'Diamond: each carbon bonded to four others, very hard, no free electrons so no conductivity. Graphite: each carbon bonded to three, layers with weak forces between them so soft, one delocalised electron per atom so it conducts.',
    'Graphene and fullerenes': 'Graphene is a single layer of graphite: strong, light and conductive. Fullerenes (e.g. buckminsterfullerene, C60) are hollow; nanotubes have high length-to-diameter ratios — used in electronics, lubricants and drug delivery.',
    'Nanoparticles': 'Nanoparticles (1–100 nm) have a very high surface area to volume ratio, so smaller amounts are needed as catalysts. Evaluate their use: possible health risks are not yet fully understood.',
  });
  G('cquant', {
    'Conservation of mass': 'No atoms are lost or made in a chemical reaction, so mass is conserved. A balanced equation shows this: the number of each type of atom is the same on both sides.',
    'Relative formula mass': 'Mr is the sum of the relative atomic masses of all the atoms shown in the formula. In a balanced equation, the sum of the Mr of reactants equals the sum of the Mr of products.',
    'Apparent mass changes': 'An increase in mass is usually because a gas from the air has reacted (e.g. oxygen with a metal); a decrease is because a gas product has escaped. Explain using the particle model.',
    'Uncertainty': 'Uncertainty = range ÷ 2. Use the mean ± uncertainty; a smaller range means more precise results.',
    'The mole': 'One mole contains 6.02 × 10²³ particles (Avogadro’s constant). Moles = mass ÷ Mr. Getting this equation right is the key to every quantitative question.',
    'Masses from equations': 'Use the balanced equation’s ratio to find moles of the product, then multiply by Mr. Show every step so that one slip doesn’t cost all the marks.',
    'Balancing using moles': 'Convert masses to moles, then divide by the smallest number to get the simplest ratio; this gives the balancing numbers.',
    'Limiting reactants': 'The limiting reactant is completely used up, which limits the amount of product. The other reactant is in excess.',
    'Concentration of solutions': 'Concentration (g/dm³) = mass ÷ volume. Convert cm³ to dm³ by dividing by 1000.',
    'Percentage yield': 'Percentage yield = actual ÷ theoretical × 100. Yield is less than 100% because of incomplete reactions, losses during separation and side reactions.',
    'Atom economy': 'Atom economy = Mr of desired product ÷ total Mr of reactants × 100. A high atom economy is more sustainable and profitable because there is less waste.',
    'Concentration in mol/dm³': 'Moles = concentration × volume (dm³). Used in titrations to find unknown concentrations.',
    'Volumes of gases': 'One mole of any gas occupies 24 dm³ at room temperature and pressure. Volume = moles × 24.',
  });
  G('cchange', {
    'Metal oxides': 'Oxidation is the gain of oxygen; reduction is the loss of oxygen. Metals react with oxygen to form metal oxides, which are bases.',
    'The reactivity series': 'Reactivity depends on how easily a metal forms positive ions (loses electrons). A more reactive metal displaces a less reactive metal from its compound.',
    'Extracting metals': 'Metals less reactive than carbon are extracted by reduction with carbon. More reactive metals need electrolysis, which is expensive because of the energy needed.',
    'Oxidation and reduction in terms of electrons': 'OIL RIG: oxidation is loss of electrons, reduction is gain. Write ionic equations and half equations to show which species is oxidised and which is reduced.',
    'Acids and metals': 'Metal + acid → salt + hydrogen. It is a redox reaction: the metal is oxidised and the hydrogen ions are reduced.',
    'Neutralisation': 'H⁺ + OH⁻ → H2O is the ionic equation for all acid–alkali neutralisations. Bases include metal oxides, hydroxides and carbonates.',
    'Making soluble salts': 'Add an excess of insoluble base (metal, oxide or carbonate) to the acid; filter to remove the excess; evaporate and crystallise. The excess ensures all the acid has reacted.',
    'The pH scale': 'pH measures the concentration of H⁺ ions; a decrease of 1 pH unit is a tenfold increase in H⁺ concentration.',
    'Strong and weak acids': 'Strong acids are fully ionised in water; weak acids are only partially ionised. Concentration is how much acid is dissolved; strength is how much ionises — never confuse the two.',
    'Titrations': 'Use a pipette for accurate volumes and a burette for the titre. Repeat until concordant results (within 0.10 cm³) and calculate a mean.',
    'The process of electrolysis': 'Positive ions move to the cathode and gain electrons (reduction); negative ions move to the anode and lose electrons (oxidation).',
    'Electrolysis of molten compounds': 'The metal forms at the cathode and the non-metal forms at the anode. The compound must be molten so the ions are free to move.',
    'Extracting aluminium': 'Aluminium oxide is dissolved in molten cryolite to lower the melting point, saving energy. The carbon anodes react with oxygen to form CO2, so they must be replaced regularly.',
    'Electrolysis of solutions': 'At the cathode, hydrogen is produced if the metal is more reactive than hydrogen. At the anode, oxygen is produced unless halide ions are present (then the halogen is produced).',
    'Half equations': 'At the cathode: 2H⁺ + 2e⁻ → H2. At the anode: 4OH⁻ → O2 + 2H2O + 4e⁻. Balance the charge with electrons.',
  });
  G('cenergy', {
    'Exothermic and endothermic reactions': 'Exothermic reactions transfer energy to the surroundings (temperature rises), e.g. combustion. Endothermic reactions take in energy (temperature falls), e.g. thermal decomposition.',
    'Reaction profiles': 'The activation energy is the minimum energy needed for particles to react. Exothermic profiles have products lower than reactants; endothermic profiles have products higher.',
    'Bond energies': 'Breaking bonds is endothermic; making bonds is exothermic. Overall energy change = bonds broken − bonds made.',
    'Cells and batteries': 'The voltage depends on the difference in reactivity of the electrodes and the electrolyte. Non-rechargeable cells stop when a reactant is used up.',
    'Fuel cells': 'Hydrogen fuel cells produce only water but need hydrogen, which is hard to store and often made from fossil fuels. Evaluate against rechargeable batteries.',
  });
  G('crate', {
    'Calculating rates': 'Rate = amount of reactant used or product formed ÷ time. The gradient of a tangent gives the rate at a specific time.',
    'Factors affecting rate': 'Increasing temperature, concentration, pressure or surface area increases the rate by increasing the frequency of successful collisions.',
    'Catalysts': 'Catalysts provide an alternative reaction pathway with lower activation energy; they are not used up. Enzymes are biological catalysts.',
    'Reversible reactions': 'If a reaction is exothermic in one direction, it is endothermic in the other, with the same amount of energy transferred.',
    'Equilibrium': 'At equilibrium, the forward and reverse reactions happen at the same rate in a closed system, so the amounts of reactants and products stay constant.',
    'Changing concentration': 'If the concentration of a reactant increases, the position of equilibrium shifts to the right to make more products.',
    'Changing temperature': 'Increasing temperature shifts the equilibrium in the endothermic direction.',
    'Changing pressure': 'Increasing pressure shifts the equilibrium towards the side with fewer molecules of gas.',
  });
  G('corg', {
    'Crude oil and alkanes': 'Crude oil is a finite resource made of the remains of ancient biomass (mainly plankton). Alkanes have the general formula CnH2n+2 and are saturated hydrocarbons.',
    'Fractional distillation': 'The column is hot at the bottom and cool at the top; each fraction condenses at a different height according to its boiling point.',
    'Properties of hydrocarbons': 'Longer chains have higher boiling points, higher viscosity and lower flammability. Short chains are better fuels.',
    'Cracking': 'Cracking breaks long-chain alkanes into shorter alkanes and alkenes. There is more demand for short chains, which are more useful as fuels.',
    'Alkenes': 'Alkenes have the general formula CnH2n and contain a C=C double bond, so they are unsaturated. They decolourise bromine water.',
    'Reactions of alkenes': 'Alkenes react with hydrogen (hydrogenation), water (hydration, to make alcohols) and halogens (addition).',
    'Alcohols': 'Alcohols contain the –OH group. Methanol, ethanol, propanol and butanol react with sodium, burn in air and can be oxidised to carboxylic acids.',
    'Carboxylic acids': 'They contain –COOH. They are weak acids because they only partially ionise in water.',
    'Addition polymerisation': 'Many small alkene monomers join together to form a long polymer chain. The repeating unit has the same atoms as the monomer, with the double bond opened.',
    'Condensation polymerisation': 'Two different monomers, each with two functional groups, join together and release a small molecule (often water).',
    'Amino acids and proteins': 'Amino acids have an amine group and a carboxylic acid group. They form proteins by condensation polymerisation.',
    'DNA and natural polymers': 'DNA is a polymer of nucleotides, starch and cellulose are polymers of glucose, and proteins are polymers of amino acids.',
  });
  G('canal', {
    'Pure substances': 'A pure substance melts and boils at a fixed temperature; impurities lower the melting point and broaden the melting range.',
    'Formulations': 'Formulations are mixtures designed for a specific use (e.g. medicines, paints, fuels) with each component in measured quantities.',
    'Chromatography': 'Rf = distance moved by substance ÷ distance moved by solvent. A pure substance gives a single spot.',
    'Tests for gases': 'Hydrogen: squeaky pop with a lit splint. Oxygen: relights a glowing splint. Carbon dioxide: limewater turns milky. Chlorine: bleaches damp litmus paper.',
    'Flame tests': 'Lithium (crimson), sodium (yellow), potassium (lilac), calcium (orange-red), copper (green). Mixtures can mask colours, so flame emission spectroscopy is used.',
    'Metal hydroxides': 'Sodium hydroxide gives coloured precipitates: Cu²⁺ (blue), Fe²⁺ (green), Fe³⁺ (brown). Aluminium gives a white precipitate that dissolves in excess.',
    'Testing for negative ions': 'Carbonates fizz with acid (CO2 turns limewater milky). Halides: add nitric acid then silver nitrate — Cl⁻ white, Br⁻ cream, I⁻ yellow. Sulfates: add HCl then barium chloride — white precipitate.',
    'Instrumental methods': 'Instrumental methods are accurate, sensitive and rapid. Flame emission spectroscopy identifies ions and measures concentration.',
  });
  G('catmo', {
    'Today’s atmosphere': 'About 80% nitrogen, 20% oxygen and small amounts of CO2, water vapour and noble gases.',
    'The early atmosphere': 'Volcanoes released CO2, water vapour and nitrogen; as the Earth cooled, water vapour condensed to form oceans.',
    'How oxygen increased': 'Algae and plants produced oxygen by photosynthesis, gradually increasing the level.',
    'How carbon dioxide decreased': 'CO2 dissolved in oceans, was used in photosynthesis, and was locked into sedimentary rocks and fossil fuels.',
    'Greenhouse gases': 'Water vapour, carbon dioxide and methane absorb infrared radiation emitted from the Earth, keeping it warm.',
    'Climate change': 'Most scientists agree human activities are increasing greenhouse gases and causing climate change. Explain why the issue is complex: models simplify, media may present biased views.',
    'Carbon footprint': 'Total greenhouse gases emitted over the full life cycle of a product, service or event. Reduce it with renewable energy, carbon capture and energy conservation.',
    'Atmospheric pollutants': 'Carbon monoxide is toxic; sulfur dioxide and nitrogen oxides cause acid rain and respiratory problems; particulates cause global dimming and health problems.',
  });
  G('cres', {
    'Using the Earth’s resources': 'Sustainable development meets present needs without compromising future generations. Chemistry improves agricultural and industrial processes to provide food and products sustainably.',
    'Potable water': 'Potable water is safe to drink, not pure. In the UK it comes from fresh water sources, filtered and sterilised (chlorine, ozone or UV). Desalination is expensive due to energy use.',
    'Waste water treatment': 'Screening and grit removal; sedimentation to produce sludge and effluent; anaerobic digestion of sludge; aerobic treatment of effluent.',
    'Alternative methods of extracting metals': 'Phytomining uses plants to absorb metal compounds; bioleaching uses bacteria to produce leachate solutions. Both avoid traditional mining.',
    'Life cycle assessment': 'LCAs assess the environmental impact at each stage of a product’s life. Some values are hard to quantify, so LCAs can be biased.',
    'Reducing the use of resources': 'Reuse and recycling reduce the use of limited resources, energy and waste.',
    'Corrosion': 'Rusting needs both air (oxygen) and water. Prevent with barriers (painting, oiling) or sacrificial protection (galvanising with zinc).',
    'Alloys as useful materials': 'Bronze (copper + tin), brass (copper + zinc), gold alloys, steel alloys and aluminium alloys each have useful properties for specific jobs.',
    'Ceramics, polymers and composites': 'Composites combine a reinforcement and a matrix (e.g. carbon fibre, concrete). Thermosoftening polymers melt when heated; thermosetting polymers do not, because they have cross-links.',
    'The Haber process': 'N2 + 3H2 ⇌ 2NH3 (exothermic forward). Conditions: about 450 °C, 200 atm, iron catalyst. A compromise: high pressure and low temperature give a better yield, but low temperature is slow and high pressure is expensive.',
    'NPK fertilisers': 'Fertilisers provide nitrogen, phosphorus and potassium. Ammonia is used to make ammonium salts and nitric acid.',
  });
  G('crp', {
    'Making salts': 'Use excess insoluble base, filter, then evaporate to produce crystals. Use a water bath to avoid boiling dry.',
    'Neutralisation titration': 'Use an indicator (phenolphthalein or methyl orange) and swirl the flask. Record to 2 decimal places and use concordant results.',
    'Electrolysis': 'Use inert electrodes and collect gases at each electrode. Test the gases to identify them.',
    'Temperature changes': 'Use a polystyrene cup with a lid to reduce heat loss. Record the maximum temperature change.',
    'Rates of reaction': 'Measure the volume of gas produced or time for a cross to disappear. Repeat for different concentrations.',
    'Chromatography practical': 'Draw the baseline in pencil and keep it above the solvent level. Calculate Rf values.',
    'Identifying ions': 'Use flame tests, sodium hydroxide, and tests for carbonates, halides and sulfates.',
    'Water purification': 'Test pH and the mass of dissolved solids, then distil the sample to purify it.',
  });
  G('csk', {
    'Command words': '“Explain” needs a reason; “describe” needs what happens; “compare” needs similarities and differences.',
    'Six-mark answers': 'Plan your answer in a logical order, use key words and link points with “because” and “so”.',
    'Maths skills': 'Use standard form and significant figures carefully. Show working so you can earn method marks.',
    'Equations and formulae': 'Balance equations, use state symbols, and write ionic and half equations where needed.',
  });
})();
