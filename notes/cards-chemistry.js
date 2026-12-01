/* The Orchard: hand-written flashcards for Chemistry (AQA 8462), in exam wording. */
(function () {
  const C = (topic, subs) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { cards: v }])) });

  C('catom', {
    'Atoms, elements and compounds': [['Define an element.', 'A substance made of only one type of atom.'], ['Define a compound.', 'Two or more elements chemically combined in fixed proportions.'], ['Can compounds be separated by physical methods?', 'No, only by chemical reactions.']],
    'Mixtures and separation': [['Define a mixture.', 'Two or more elements or compounds not chemically combined.'], ['Which method separates an insoluble solid from a liquid?', 'Filtration.'], ['Which method separates liquids with different boiling points?', 'Fractional distillation.'], ['How do you get pure water from salt water?', 'Simple distillation.']],
    'Development of the atomic model': [['Describe the plum pudding model.', 'A ball of positive charge with negative electrons embedded in it.'], ['What did the alpha scattering experiment show?', 'The mass is concentrated in a small, positively charged nucleus; most of the atom is empty space.'], ['What did Bohr suggest?', 'Electrons orbit the nucleus at specific distances (energy levels/shells).'], ['Who discovered the neutron?', 'James Chadwick.']],
    'Subatomic particles': [['Give the relative charge and mass of a proton, neutron and electron.', 'Proton +1, 1; neutron 0, 1; electron −1, very small (about 1/2000).'], ['Why do atoms have no overall charge?', 'The number of electrons equals the number of protons.'], ['How many neutrons in ³⁹K (atomic number 19)?', '39 − 19 = 20.'], ['What is the approximate radius of an atom?', '0.1 nm (1 × 10⁻¹⁰ m).']],
    'Isotopes and relative atomic mass': [['Define isotopes.', 'Atoms of the same element with the same number of protons but different numbers of neutrons.'], ['Why do isotopes have the same chemical properties?', 'They have the same electronic structure.'], ['Boron is 20% ¹⁰B and 80% ¹¹B. Calculate Ar.', '(10 × 20 + 11 × 80) ÷ 100 = 10.8.']],
    'Electronic structure': [['Give the electronic structure of sodium (11).', '2,8,1.'], ['Give the electronic structure of chlorine (17).', '2,8,7.'], ['How is group number linked to electronic structure?', 'Group number = number of outer-shell electrons.']],
    'Development of the periodic table': [['How did Mendeleev improve the periodic table?', 'He left gaps for undiscovered elements and changed the order of some elements based on their properties.'], ['Why was Mendeleev’s table accepted?', 'Elements discovered later fitted his gaps and had the properties he predicted.'], ['How is the modern periodic table ordered?', 'By atomic (proton) number.']],
    'Metals and non-metals': [['How do metals react to form ions?', 'They lose electrons to form positive ions.'], ['Where are non-metals in the periodic table?', 'Towards the right and top.']],
    'Group 0': [['Why are noble gases unreactive?', 'They have a full outer shell of electrons (a stable arrangement).'], ['How do boiling points change down Group 0?', 'They increase.']],
    'Group 1': [['Why does reactivity increase down Group 1?', 'The outer electron is further from the nucleus and more shielded, so less strongly attracted and more easily lost.'], ['Write the word equation for sodium with water.', 'Sodium + water → sodium hydroxide + hydrogen.'], ['Describe potassium reacting with water.', 'Floats, fizzes, melts, moves around and burns with a lilac flame.']],
    'Group 7': [['How does reactivity change down Group 7, and why?', 'Decreases: the outer shell is further from the nucleus, so it is harder to gain an electron.'], ['Describe the state and colour of chlorine, bromine and iodine.', 'Chlorine: green gas. Bromine: red-brown liquid. Iodine: grey solid.'], ['What happens when chlorine is bubbled through potassium bromide?', 'Chlorine displaces bromine; the solution turns orange.']],
    'Transition metals': [['Give three typical properties of transition metals.', 'Ions with different charges; coloured compounds; useful as catalysts.'], ['Compare transition metals with Group 1.', 'Transition metals have higher melting points and densities, are stronger and harder, and are much less reactive.']],
  });

  C('cbond', {
    'Ionic bonding': [['What happens to electrons in ionic bonding?', 'They are transferred from the metal atom to the non-metal atom.'], ['What charge does a Group 2 ion have?', '+2.'], ['What holds ions together in an ionic compound?', 'Strong electrostatic forces of attraction between oppositely charged ions.']],
    'Ionic compounds': [['Why do ionic compounds have high melting points?', 'Lots of energy is needed to break the many strong electrostatic forces in the giant lattice.'], ['When do ionic compounds conduct electricity?', 'When melted or dissolved, because the ions are free to move and carry charge.'], ['Give the formula of aluminium oxide.', 'Al₂O₃.']],
    'Covalent bonding': [['What is a covalent bond?', 'A shared pair of electrons between two atoms.'], ['How many covalent bonds does carbon form?', 'Four.'], ['Give an example of a giant covalent structure.', 'Diamond, graphite or silicon dioxide.']],
    'Metallic bonding': [['Describe metallic bonding.', 'Strong electrostatic attraction between positive metal ions and a sea of delocalised electrons.']],
    'States of matter': [['What does (aq) mean?', 'Aqueous: dissolved in water.'], ['A substance melts at −39 °C and boils at 357 °C. What state is it at 20 °C?', 'Liquid.'], ['What affects the energy needed to change state?', 'The strength of the forces between the particles.']],
    'Simple molecules': [['Why do simple molecular substances have low boiling points?', 'Only weak intermolecular forces need to be overcome, not the covalent bonds.'], ['Why don’t simple molecules conduct electricity?', 'The molecules have no overall charge.'], ['Why do larger molecules have higher boiling points?', 'Intermolecular forces increase with molecule size.']],
    'Polymers': [['Why are polymers solid at room temperature?', 'The large molecules have relatively strong intermolecular forces.'], ['Compare thermosoftening and thermosetting polymers.', 'Thermosoftening: no cross-links, soften when heated. Thermosetting: cross-links, don’t melt.']],
    'Giant covalent structures': [['Why do giant covalent structures have very high melting points?', 'Many strong covalent bonds must be broken.']],
    'Metals and alloys': [['Why are pure metals malleable?', 'Layers of atoms can slide over each other.'], ['Why are alloys harder than pure metals?', 'Different-sized atoms distort the layers, so they can’t slide easily.'], ['Why do metals conduct electricity?', 'Delocalised electrons carry charge through the metal.']],
    'Diamond and graphite': [['Why is diamond hard?', 'Each carbon forms four strong covalent bonds in a giant structure.'], ['Why does graphite conduct electricity?', 'Each carbon forms three bonds, so one electron per atom is delocalised.'], ['Why is graphite soft and slippery?', 'Layers have no covalent bonds between them, so they slide over each other.']],
    'Graphene and fullerenes': [['What is graphene?', 'A single layer of graphite.'], ['What is buckminsterfullerene?', 'C₆₀, a spherical fullerene molecule.'], ['Give two uses of carbon nanotubes.', 'Nanotechnology, electronics, reinforcing materials.']],
    'Nanoparticles': [['What size are nanoparticles?', '1–100 nm.'], ['Why do nanoparticles have different properties from bulk material?', 'Their very high surface area to volume ratio.'], ['Give two uses of nanoparticles.', 'Sun creams, catalysts, medicine (drug delivery), electronics, deodorants.']],
  });

  C('cquant', {
    'Conservation of mass': [['State the law of conservation of mass.', 'No atoms are lost or made in a reaction, so the mass of products equals the mass of reactants.']],
    'Relative formula mass': [['Calculate Mr of H₂SO₄ (H = 1, S = 32, O = 16).', '2 + 32 + 64 = 98.'], ['Calculate Mr of Mg(OH)₂ (Mg = 24).', '24 + 2 × 17 = 58.']],
    'Apparent mass changes': [['Why does mass increase when magnesium burns?', 'Oxygen from the air combines with the magnesium.'], ['Why does mass decrease when calcium carbonate is heated?', 'Carbon dioxide gas escapes.']],
    'Uncertainty': [['How do you estimate uncertainty from repeat readings?', 'Half the range about the mean.']],
    'The mole': [['What is the Avogadro constant?', '6.02 × 10²³ particles per mole.'], ['How many moles in 36 g of water (Mr 18)?', '36 ÷ 18 = 2 mol.']],
    'Masses from equations': [['What mass of CO₂ forms from 50 g CaCO₃? (CaCO₃ → CaO + CO₂; Mr 100 and 44)', '(HT) 0.5 mol CaCO₃ → 0.5 mol CO₂ = 22 g.']],
    'Balancing using moles': [['How do you balance an equation from reacting masses?', '(HT) Convert each mass to moles, divide by the smallest to get the ratio, then use it as the balancing numbers.']],
    'Limiting reactants': [['What is a limiting reactant?', '(HT) The reactant that is completely used up, limiting the amount of product.'], ['Why is one reactant often used in excess?', '(HT) To make sure all of the other reactant reacts.']],
    'Concentration of solutions': [['Calculate the concentration of 5 g in 250 cm³.', '5 ÷ 0.25 = 20 g/dm³.'], ['How many cm³ in 1 dm³?', '1000.']],
    'Percentage yield': [['Write the percentage yield equation.', 'Mass of product actually made ÷ maximum theoretical mass × 100.'], ['Give three reasons the yield is less than 100%.', 'Reaction is reversible; product lost when separated; other reactions happen.']],
    'Atom economy': [['Write the atom economy equation.', 'Mr of desired product ÷ sum of Mr of all reactants × 100.'], ['Why is a high atom economy important?', 'Less waste, more sustainable, more profitable.']],
    'Concentration in mol/dm³': [['Calculate moles in 25.0 cm³ of 0.200 mol/dm³ acid.', '(HT) 0.200 × 0.0250 = 0.00500 mol.']],
    'Volumes of gases': [['What volume does 1 mole of gas occupy at RTP?', '(HT) 24 dm³.'], ['What is the volume of 0.5 mol of O₂ at RTP?', '(HT) 12 dm³.']],
  });

  C('cchange', {
    'Metal oxides': [['Define oxidation in terms of oxygen.', 'Gain of oxygen.'], ['Define reduction in terms of oxygen.', 'Loss of oxygen.']],
    'The reactivity series': [['What happens when a more reactive metal is added to a salt of a less reactive metal?', 'A displacement reaction: the more reactive metal displaces the less reactive one.'], ['Which metals react with cold water?', 'Potassium, sodium, lithium (and calcium slowly).']],
    'Extracting metals': [['How is iron extracted from iron oxide?', 'By reduction with carbon.'], ['Why is aluminium extracted by electrolysis?', 'It is more reactive than carbon.'], ['Why is gold found as the metal itself?', 'It is very unreactive.']],
    'Oxidation and reduction in terms of electrons': [['Define oxidation and reduction in terms of electrons.', '(HT) Oxidation is loss of electrons; reduction is gain of electrons (OIL RIG).'], ['In Zn + Cu²⁺ → Zn²⁺ + Cu, which is oxidised?', '(HT) Zinc (it loses electrons).']],
    'Acids and metals': [['Write the general equation for a metal reacting with an acid.', 'Metal + acid → salt + hydrogen.'], ['Which salt does sulfuric acid make?', 'A sulfate.']],
    'Neutralisation': [['Write the ionic equation for neutralisation.', 'H⁺(aq) + OH⁻(aq) → H₂O(l).'], ['What are the products of an acid and a metal carbonate?', 'Salt, water and carbon dioxide.']],
    'Making soluble salts': [['Why is the solid added in excess when making a salt?', 'To make sure all the acid has reacted.'], ['How is the excess solid removed?', 'Filtration.']],
    'The pH scale': [['What ions do acids produce in water?', 'Hydrogen ions (H⁺).'], ['What ions do alkalis produce in water?', 'Hydroxide ions (OH⁻).']],
    'Strong and weak acids': [['Define a strong acid.', '(HT) An acid that is completely ionised in aqueous solution.'], ['Name a weak acid.', '(HT) Ethanoic, citric or carbonic acid.'], ['If pH falls by 1, how does H⁺ concentration change?', '(HT) It increases by a factor of 10.']],
    'Titrations': [['What are concordant results?', 'Titres within 0.10 cm³ of each other.'], ['Why add the acid drop by drop near the end point?', 'To find the exact volume at which the indicator changes colour.']],
    'The process of electrolysis': [['Define an electrolyte.', 'A molten or dissolved ionic compound in which the ions are free to move.'], ['To which electrode do positive ions move?', 'The cathode (negative electrode).']],
    'Electrolysis of molten compounds': [['What forms at each electrode when molten lead bromide is electrolysed?', 'Lead at the cathode; bromine at the anode.']],
    'Extracting aluminium': [['Why is cryolite used in aluminium extraction?', 'To lower the melting point of aluminium oxide, saving energy.'], ['Why must the carbon anodes be replaced?', 'Oxygen reacts with them to form carbon dioxide.']],
    'Electrolysis of solutions': [['What forms at the cathode when sodium chloride solution is electrolysed?', 'Hydrogen (sodium is more reactive than hydrogen).'], ['What forms at the anode if no halide ions are present?', 'Oxygen.']],
    'Half equations': [['Write the half equation at the cathode for copper ions.', '(HT) Cu²⁺ + 2e⁻ → Cu.'], ['Write the half equation for chloride ions at the anode.', '(HT) 2Cl⁻ → Cl₂ + 2e⁻.']],
  });

  C('cenergy', {
    'Exothermic and endothermic reactions': [['Define an exothermic reaction.', 'A reaction that transfers energy to the surroundings, so the temperature of the surroundings increases.'], ['Give two examples of exothermic reactions.', 'Combustion, neutralisation, many oxidation reactions.'], ['Give an example of an endothermic reaction.', 'Thermal decomposition; citric acid with sodium hydrogencarbonate.']],
    'Reaction profiles': [['What is activation energy?', 'The minimum energy that particles must have to react.'], ['How does an exothermic reaction profile look?', 'Products are lower in energy than reactants.']],
    'Bond energies': [['How do you calculate the overall energy change from bond energies?', '(HT) Energy to break bonds − energy released forming bonds.'], ['If more energy is released forming bonds than needed to break them, is the reaction exo- or endothermic?', '(HT) Exothermic.']],
    'Cells and batteries': [['What affects the voltage of a cell?', 'The type of electrodes and the electrolyte.'], ['Why do non-rechargeable cells stop working?', 'One of the reactants has been used up.']],
    'Fuel cells': [['What is the only product of a hydrogen fuel cell?', 'Water.'], ['Give one disadvantage of hydrogen fuel cells.', 'Hydrogen is flammable and hard to store; often produced from fossil fuels.']],
  });

  C('crate', {
    'Calculating rates': [['Write the mean rate of reaction equation.', 'Quantity of reactant used (or product formed) ÷ time taken.'], ['How do you find the rate at a specific time from a curve?', '(HT) Draw a tangent and calculate its gradient.']],
    'Factors affecting rate': [['Name five factors that affect rate of reaction.', 'Concentration, pressure, surface area, temperature, catalysts.']],
    'Collision theory': [['Explain why increasing temperature increases rate.', 'Particles move faster, so collisions are more frequent and more collisions have energy greater than the activation energy.'], ['Explain why increasing concentration increases rate.', 'More particles in the same volume, so more frequent collisions.']],
    'Catalysts': [['How do catalysts increase the rate of reaction?', 'They provide a different pathway with a lower activation energy.'], ['Are catalysts used up?', 'No.']],
    'Reversible reactions': [['What does ⇌ mean?', 'The reaction is reversible.'], ['If a reversible reaction is exothermic forwards, what is it backwards?', 'Endothermic, transferring the same amount of energy.']],
    'Equilibrium': [['What is dynamic equilibrium?', 'In a closed system, the forward and reverse reactions occur at the same rate, so amounts stay constant.'], ['State Le Chatelier’s Principle.', '(HT) If a system at equilibrium is changed, the position of equilibrium shifts to counteract the change.']],
    'Changing concentration': [['What happens if a reactant’s concentration is increased?', '(HT) More products form until equilibrium is reached again.']],
    'Changing temperature': [['What happens to an exothermic reaction’s yield if temperature is increased?', '(HT) The yield of products decreases.']],
    'Changing pressure': [['What happens if pressure is increased?', '(HT) Equilibrium shifts to the side with fewer gas molecules.']],
  });

  C('corg', {
    'Crude oil and alkanes': [['What is crude oil?', 'A finite mixture of hydrocarbons formed from the remains of ancient biomass, mainly plankton.'], ['Give the general formula of alkanes.', 'CₙH₂ₙ₊₂.'], ['Name the first four alkanes.', 'Methane, ethane, propane, butane.']],
    'Fractional distillation': [['Describe fractional distillation of crude oil.', 'Oil is heated to vapour; vapour rises up a column that is hotter at the bottom; fractions condense at their boiling points and are collected.']],
    'Properties of hydrocarbons': [['How do properties change as hydrocarbon chains get longer?', 'Higher boiling point, more viscous, less flammable.'], ['What are the products of complete combustion of a hydrocarbon?', 'Carbon dioxide and water.']],
    'Cracking': [['Why is cracking carried out?', 'To produce smaller, more useful molecules (fuels) and alkenes to make polymers.'], ['Name two types of cracking.', 'Catalytic cracking and steam cracking.'], ['Describe the test for alkenes.', 'Bromine water turns from orange to colourless.']],
    'Alkenes': [['Give the general formula of alkenes.', 'CₙH₂ₙ.'], ['Why are alkenes unsaturated?', 'They have a C=C double bond.']],
    'Reactions of alkenes': [['What is produced when ethene reacts with steam?', 'Ethanol.'], ['What type of reaction occurs with hydrogen, water and halogens?', 'Addition.']],
    'Alcohols': [['What is the functional group of alcohols?', '–OH.'], ['How is ethanol made by fermentation?', 'Sugar solution with yeast, at about 30 °C, without air.'], ['What is produced when an alcohol is oxidised?', 'A carboxylic acid.']],
    'Carboxylic acids': [['What is the functional group of carboxylic acids?', '–COOH.'], ['What forms when a carboxylic acid reacts with an alcohol?', 'An ester (and water).'], ['Why are carboxylic acids weak acids?', '(HT) They only partially ionise in water.']],
    'Addition polymerisation': [['What is a polymer?', 'A very large molecule made from many small monomers joined together.'], ['What happens to the C=C bond in addition polymerisation?', 'It opens and links to the next monomer.']],
    'Condensation polymerisation': [['What is lost in condensation polymerisation?', '(HT) A small molecule, usually water.'], ['What two types of monomer make a polyester?', '(HT) A diol and a dicarboxylic acid.']],
    'Amino acids and proteins': [['What two functional groups do amino acids have?', '(HT) An amine group (–NH₂) and a carboxylic acid group (–COOH).']],
    'DNA and natural polymers': [['Name three naturally occurring polymers.', 'DNA, proteins, starch and cellulose.'], ['What monomers make DNA?', 'Four different nucleotides.']],
  });

  C('canal', {
    'Pure substances': [['How can you tell a substance is pure from its melting point?', 'It melts at a specific, sharp temperature.']],
    'Formulations': [['What is a formulation?', 'A mixture designed as a useful product, with components in measured quantities.'], ['Give three examples of formulations.', 'Fuels, paints, medicines, alloys, fertilisers, foods, cleaning agents.']],
    'Chromatography': [['Write the Rf equation.', 'Rf = distance moved by substance ÷ distance moved by solvent.'], ['How does a pure substance appear on a chromatogram?', 'As a single spot.'], ['Why is the start line drawn in pencil?', 'Pencil doesn’t dissolve in the solvent.']],
    'Tests for gases': [['Test for hydrogen.', 'A burning splint gives a squeaky pop.'], ['Test for oxygen.', 'Relights a glowing splint.'], ['Test for carbon dioxide.', 'Turns limewater milky (cloudy).'], ['Test for chlorine.', 'Bleaches damp litmus paper white.']],
    'Flame tests': [['Give the flame colours for Li⁺, Na⁺, K⁺, Ca²⁺ and Cu²⁺.', 'Crimson, yellow, lilac, orange-red, green.']],
    'Metal hydroxides': [['What colour precipitate does Cu²⁺ form with NaOH?', 'Blue.'], ['What colour precipitates do Fe²⁺ and Fe³⁺ form with NaOH?', 'Fe²⁺: green. Fe³⁺: brown.'], ['How do you tell Al³⁺ from Ca²⁺ and Mg²⁺?', 'All give white precipitates, but only aluminium hydroxide dissolves in excess NaOH.']],
    'Testing for negative ions': [['Describe the test for carbonate ions.', 'Add dilute acid: fizzing; the gas turns limewater milky.'], ['Describe the test for halide ions.', 'Add dilute nitric acid then silver nitrate: chloride white, bromide cream, iodide yellow precipitate.'], ['Describe the test for sulfate ions.', 'Add dilute hydrochloric acid then barium chloride: white precipitate.']],
    'Instrumental methods': [['Give three advantages of instrumental methods.', 'Accurate, sensitive and rapid.'], ['What does flame emission spectroscopy produce?', 'A line spectrum, used to identify metal ions and measure their concentrations.']],
  });

  C('catmo', {
    'Today’s atmosphere': [['Give the approximate proportions of nitrogen and oxygen in the air.', 'About 80% nitrogen and 20% oxygen.']],
    'The early atmosphere': [['What was the early atmosphere mainly made of?', 'Carbon dioxide, with little or no oxygen.'], ['Where did the early atmosphere come from?', 'Volcanic activity.'], ['How did the oceans form?', 'Water vapour condensed.']],
    'How oxygen increased': [['How did oxygen levels increase?', 'Algae and plants produced oxygen by photosynthesis.']],
    'How carbon dioxide decreased': [['Give three ways carbon dioxide decreased.', 'Photosynthesis; dissolving in oceans and forming carbonate precipitates; forming sedimentary rocks and fossil fuels.']],
    'Greenhouse gases': [['Name three greenhouse gases.', 'Water vapour, carbon dioxide and methane.'], ['Give two human activities that increase methane.', 'Cattle farming and rice fields (also landfill).']],
    'Climate change': [['Give four effects of global climate change.', 'Sea level rise, more extreme weather, changes in rainfall, changes in species distribution and food production.']],
    'Carbon footprint': [['Define carbon footprint.', 'The total amount of carbon dioxide and other greenhouse gases emitted over the full life cycle of a product, service or event.'], ['Give three ways to reduce carbon footprint.', 'Renewable energy, energy conservation, carbon capture and storage, carbon taxes, planting trees.']],
    'Atmospheric pollutants': [['How is carbon monoxide formed and why is it dangerous?', 'Incomplete combustion; it is toxic, colourless and odourless and reduces the blood’s ability to carry oxygen.'], ['Which pollutants cause acid rain?', 'Sulfur dioxide and oxides of nitrogen.'], ['What problems do particulates cause?', 'Global dimming and lung problems.']],
  });

  C('cres', {
    'Using the Earth’s resources': [['Define sustainable development.', 'Development that meets the needs of current generations without compromising the ability of future generations to meet their own needs.']],
    'Potable water': [['What is potable water?', 'Water that is safe to drink.'], ['Describe how fresh water is treated in the UK.', 'Filter beds remove solids; sterilised with chlorine, ozone or UV.'], ['Name two methods of desalination.', 'Distillation and reverse osmosis.']],
    'Waste water treatment': [['List the stages of sewage treatment.', 'Screening and grit removal; sedimentation; anaerobic digestion of sludge; aerobic treatment of effluent.']],
    'Alternative methods of extracting metals': [['Describe phytomining.', '(HT) Plants absorb metal compounds; they are harvested and burned; the ash contains metal compounds.'], ['Describe bioleaching.', '(HT) Bacteria produce leachate solutions containing metal compounds.']],
    'Life cycle assessment': [['Name the four stages of an LCA.', 'Extracting and processing raw materials; manufacturing and packaging; use; disposal.'], ['Why is an LCA not fully objective?', 'Values for pollutant effects need value judgements.']],
    'Reducing the use of resources': [['Give three ways to reduce the use of resources.', 'Reduce, reuse and recycle.']],
    'Corrosion': [['What does iron need to rust?', 'Air (oxygen) and water.'], ['Explain sacrificial protection.', 'A more reactive metal (e.g. zinc) corrodes instead of the iron.']],
    'Alloys as useful materials': [['What is brass made of?', 'Copper and zinc.'], ['What is bronze made of?', 'Copper and tin.'], ['What does 18 carat gold mean?', '75% gold.']],
    'Ceramics, polymers and composites': [['What is a composite?', 'A material made of a matrix (binder) surrounding a reinforcement.'], ['How is soda-lime glass made?', 'By heating sand, sodium carbonate and limestone.']],
    'The Haber process': [['Write the equation for the Haber process.', 'N₂ + 3H₂ ⇌ 2NH₃.'], ['Give the conditions for the Haber process.', 'About 450 °C, 200 atmospheres, iron catalyst.'], ['Why is 450 °C a compromise?', '(HT) Lower temperatures give a higher yield but a slower rate.']],
    'NPK fertilisers': [['What do NPK fertilisers contain?', 'Compounds of nitrogen, phosphorus and potassium.'], ['Why is phosphate rock treated with acid?', 'To produce soluble salts plants can use.']],
  });
})();
