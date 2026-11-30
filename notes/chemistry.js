/* The Orchard: deeper Chemistry notes (AQA GCSE Chemistry 8462, Higher tier).
   Added to the notes in app.js by applyExtraNotes(): points and sections are appended, nothing is replaced.
   Spec references are in notes-progress/SPEC_CHECKLIST.md. "(HT)" marks Higher-tier-only content. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Atomic structure and the periodic table ============ */
  add('catom', {
    'Atoms, elements and compounds': {
      more: [
        ['In more depth', ['Atoms of each element are represented by a chemical symbol (O for oxygen, Na for sodium).', 'Compounds contain two or more elements chemically combined in fixed proportions; they can only be separated into elements by chemical reactions.', 'Chemical reactions can be represented by word equations or by symbol equations, using formulae.', 'In a reaction new substances are made, usually with an energy change; atoms are rearranged, not created or destroyed.']],
        ['Worked example', ['Balance: Mg + O₂ → MgO. There are 2 O on the left, so put 2 in front of MgO, then 2 in front of Mg: 2Mg + O₂ → 2MgO.']],
        ['Common mistakes', ['Changing the small numbers in a formula to balance an equation: only the big numbers in front can change.']],
      ],
    },
    'Mixtures and separation': {
      more: [
        ['In more depth', ['A mixture consists of two or more elements or compounds not chemically combined; each keeps its own chemical properties.', 'Mixtures are separated by physical processes, which involve no chemical reactions and make no new substances.', 'Filtration: separates an insoluble solid from a liquid. Crystallisation: gets a soluble solid from a solution by evaporating some solvent and leaving it to crystallise. Simple distillation: separates a solvent from a solution. Fractional distillation: separates liquids with different boiling points. Paper chromatography: separates dissolved substances.']],
        ['Common mistakes', ['Saying filtration separates salt from water: it can’t, as salt dissolves; use crystallisation or distillation.']],
      ],
    },
    'Development of the atomic model': {
      more: [
        ['In more depth', ['Before the discovery of the electron, atoms were thought to be tiny spheres that couldn’t be divided (Dalton).', 'The discovery of the electron (J.J. Thomson) led to the plum pudding model: a ball of positive charge with negative electrons embedded in it.', 'Rutherford’s alpha particle scattering experiment (Geiger and Marsden): most alpha particles passed straight through gold foil, but a few were deflected and a very few bounced back. This showed the mass is concentrated at a tiny, positively charged nucleus, and most of the atom is empty space: the nuclear model.', 'Niels Bohr adapted the nuclear model, suggesting electrons orbit the nucleus at specific distances (shells); his calculations agreed with experiments.', 'Later experiments showed the positive charge is divided into smaller particles (protons). James Chadwick provided evidence for neutrons about 20 years after the nucleus became accepted.']],
        ['Common mistakes', ['Saying the alpha particles were deflected by electrons: it was the positive nucleus.', 'Mixing up the order of the scientists.']],
      ],
    },
    'Subatomic particles': {
      more: [
        ['In more depth', ['Protons: relative charge +1, relative mass 1. Neutrons: charge 0, mass 1. Electrons: charge −1, very small mass (about 1/2000).', 'In an atom the number of electrons equals the number of protons, so atoms have no overall charge.', 'All atoms of an element have the same number of protons (the atomic number).', 'Atoms are very small, with a radius of about 0.1 nm (1 × 10⁻¹⁰ m); the radius of a nucleus is less than 1/10 000 of that of the atom (about 1 × 10⁻¹⁴ m).', 'Almost all the mass of an atom is in the nucleus. Mass number = protons + neutrons.']],
        ['Worked example', ['²³Na (atomic number 11): protons = 11, electrons = 11, neutrons = 23 − 11 = 12.']],
      ],
    },
    'Isotopes and relative atomic mass': {
      more: [
        ['In more depth', ['Isotopes are atoms of the same element with different numbers of neutrons: same atomic number, different mass number.', 'Isotopes have the same chemical properties because they have the same electronic structure.', 'Relative atomic mass (Ar) is an average value that takes account of the abundance of the isotopes of the element.']],
        ['Worked example', ['Chlorine is 75% ³⁵Cl and 25% ³⁷Cl.', 'Ar = (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5.']],
      ],
    },
    'Electronic structure': {
      more: [
        ['In more depth', ['Electrons occupy the lowest available energy levels (shells) first: up to 2 in the first shell, then 8, then 8 for the first 20 elements.', 'Write as numbers (sodium: 2,8,1) or draw as a diagram.', 'The number of outer electrons equals the group number; the number of shells equals the period number.', 'Elements in the same group have similar chemical properties because they have the same number of outer electrons.']],
      ],
    },
    'Development of the periodic table': {
      more: [
        ['In more depth', ['Before the discovery of protons, neutrons and electrons, scientists classified elements by arranging them in order of their atomic weights.', 'Early periodic tables were incomplete and some elements were placed in inappropriate groups if the strict order of atomic weights was followed.', 'Mendeleev overcame some of these problems by leaving gaps for elements he thought had not been discovered, and in some places changed the order based on atomic weights (for example tellurium and iodine).', 'Elements discovered later (such as gallium and germanium) fitted the gaps and had the properties he predicted, which strongly supported his table.', 'Knowledge of isotopes made it possible to explain why the order based on atomic weights was not always correct: the modern table is ordered by atomic (proton) number.']],
      ],
    },
    'Metals and non-metals': {
      more: [
        ['In more depth', ['Metals are elements that react to form positive ions; they are found to the left and towards the bottom of the periodic table.', 'Non-metals do not form positive ions; they are found towards the right and top.', 'Metals: shiny, high melting points, good conductors of heat and electricity, malleable, form basic oxides. Non-metals: dull, low melting points, poor conductors (except graphite), brittle when solid, form acidic oxides.']],
      ],
    },
    'Group 0': {
      more: [
        ['In more depth', ['The noble gases are unreactive and don’t easily form molecules because their atoms have stable arrangements of electrons: a full outer shell (helium has 2; the rest have 8).', 'Boiling points increase going down the group, as the atoms get larger and the forces between them get stronger.']],
      ],
    },
    'Group 1': {
      more: [
        ['In more depth', ['The alkali metals all have one electron in their outer shell, so they react by losing it to form +1 ions.', 'Reactions with oxygen form metal oxides; with chlorine form metal chlorides (white solids); with water form a metal hydroxide (alkaline) and hydrogen: 2Na + 2H₂O → 2NaOH + H₂.', 'Reactivity increases going down the group because the outer electron is further from the nucleus and more shielded, so it is lost more easily.', 'Observations with water: lithium fizzes steadily; sodium melts into a ball and whizzes around; potassium ignites with a lilac flame.']],
        ['Common mistakes', ['Saying reactivity increases “because there are more electrons”: explain distance and shielding of the outer electron.']],
      ],
    },
    'Group 7': {
      more: [
        ['In more depth', ['The halogens have seven electrons in their outer shell and consist of diatomic molecules (F₂, Cl₂, Br₂, I₂).', 'Going down the group, relative molecular mass, melting point and boiling point increase: fluorine is a pale yellow gas, chlorine a green gas, bromine a red-brown liquid, iodine a grey solid (purple vapour).', 'Reactivity decreases down the group, because it gets harder to gain an electron as the outer shell is further from the nucleus.', 'They react with metals to form ionic salts (halides) and with non-metals to form covalent compounds.', 'A more reactive halogen displaces a less reactive halogen from an aqueous solution of its salt: Cl₂ + 2KBr → 2KCl + Br₂ (solution turns orange).']],
      ],
    },
    'Transition metals': {
      more: [
        ['In more depth (separate chemistry)', ['Compared with Group 1, transition metals (such as Cr, Mn, Fe, Co, Ni, Cu) have higher melting points (except mercury), higher densities, greater strength and hardness, and are much less reactive (they don’t react as vigorously with water or oxygen).', 'Many transition metals have ions with different charges (Fe²⁺ and Fe³⁺), form coloured compounds (copper sulfate is blue), and are useful as catalysts (iron in the Haber process, nickel in hydrogenation).']],
      ],
    },
  });

  /* ============ 4.2 Bonding, structure and properties ============ */
  add('cbond', {
    'Ionic bonding': {
      more: [
        ['In more depth', ['There are three types of strong chemical bonds: ionic, covalent and metallic.', 'Ionic bonding happens between metals and non-metals: electrons are transferred from the metal atom to the non-metal atom; both become ions with full outer shells (a noble gas structure).', 'Metal atoms lose electrons to become positive ions; non-metal atoms gain electrons to become negative ions.', 'The ions are held together by strong electrostatic forces of attraction between oppositely charged ions.', 'Ions of Group 1 have a +1 charge, Group 2 +2, Group 6 −2, Group 7 −1.', 'Represent with dot and cross diagrams, showing the outer shells and the charges in square brackets.']],
        ['Common mistakes', ['Drawing shared electrons in an ionic diagram: electrons are transferred, not shared.', 'Forgetting the charges on the ions.']],
      ],
    },
    'Ionic compounds': {
      more: [
        ['In more depth', ['An ionic compound is a giant structure of ions, held together by strong electrostatic forces acting in all directions in the lattice.', 'Sodium chloride: each Na⁺ is surrounded by six Cl⁻ and vice versa.', 'Work out the formula from the charges so they cancel: Mg²⁺ and Cl⁻ give MgCl₂; Al³⁺ and O²⁻ give Al₂O₃.', 'Models (dot and cross, ball and stick, 2D and 3D diagrams) each have limitations; for example ball and stick shows gaps between ions that aren’t really there.']],
        ['Properties', ['High melting and boiling points: lots of energy is needed to break the many strong bonds.', 'Conduct electricity when melted or dissolved, because the ions are free to move and carry charge; not when solid, as the ions are fixed in place.']],
      ],
    },
    'Covalent bonding': {
      more: [
        ['In more depth', ['When atoms share pairs of electrons they form covalent bonds; these bonds between atoms are strong.', 'Covalently bonded substances may be small molecules (H₂, Cl₂, O₂, N₂, HCl, H₂O, NH₃, CH₄), very large molecules such as polymers, or giant covalent structures (diamond, graphite, silicon dioxide).', 'Represent with dot and cross diagrams (overlapping outer shells, shared pairs in the overlap), displayed formulae (lines for bonds) or 3D models.', 'Double bonds share two pairs (O₂, CO₂); nitrogen has a triple bond.']],
      ],
    },
    'Metallic bonding': {
      more: [
        ['In more depth', ['Metals consist of giant structures of atoms arranged in a regular pattern.', 'The outer electrons are delocalised, so they are free to move through the whole structure.', 'Metallic bonding is the strong electrostatic attraction between the positive metal ions and the sea of delocalised electrons.']],
      ],
    },
    'States of matter': {
      p: ['<b>State symbols:</b> (s) solid, (l) liquid, (g) gas, (aq) aqueous, meaning dissolved in water.'],
      more: [
        ['In more depth', ['The three states are solid, liquid and gas; melting and freezing happen at the melting point, boiling and condensing at the boiling point.', 'The amount of energy needed to change state depends on the strength of the forces between particles; the stronger the forces, the higher the melting or boiling point.', 'The particle model has limitations: it shows particles as solid spheres with no forces between them.', 'Predict the state at a given temperature: below the melting point it is solid; between melting and boiling point it is liquid; above the boiling point it is gas.']],
        ['Worked example', ['Bromine melts at −7 °C and boils at 59 °C. At 25 °C it is a liquid (between the two).']],
      ],
    },
    'Simple molecules': {
      more: [
        ['In more depth', ['Substances made of small molecules are usually gases or liquids with relatively low melting and boiling points.', 'They have only weak intermolecular forces between molecules; these, not the strong covalent bonds, are overcome when the substance melts or boils.', 'Intermolecular forces increase with the size of the molecules, so larger molecules have higher melting and boiling points.', 'They don’t conduct electricity because the molecules have no overall electric charge.']],
        ['Common mistakes', ['Saying covalent bonds break when a simple molecular substance boils: only the intermolecular forces are overcome.']],
      ],
    },
    'Polymers': {
      more: [
        ['In more depth', ['Polymers have very large molecules; the atoms in each molecule are linked by strong covalent bonds.', 'The intermolecular forces between polymer molecules are relatively strong (because the molecules are large), so these substances are solids at room temperature.', 'Thermosoftening polymers have no cross-links and soften on heating; thermosetting polymers have cross-links and don’t melt.']],
      ],
    },
    'Giant covalent structures': {
      more: [
        ['In more depth', ['Substances made of giant covalent structures are solids with very high melting points.', 'All the atoms are linked by strong covalent bonds, which must be broken to melt or boil the substance.', 'Examples: diamond and graphite (carbon), and silicon dioxide (silica).']],
      ],
    },
    'Metals and alloys': {
      more: [
        ['In more depth', ['Metals have giant structures with strong metallic bonding, so most have high melting and boiling points.', 'In pure metals, atoms are arranged in layers that can slide over each other, so metals can be bent and shaped (malleable).', 'Pure metals are too soft for many uses, so they are mixed with other metals to make alloys, which are harder.', 'In an alloy, different-sized atoms distort the layers, making it harder for them to slide.', 'Metals are good conductors of electricity because delocalised electrons carry charge through the metal, and good conductors of heat because energy is transferred by the delocalised electrons.']],
      ],
    },
    'Diamond and graphite': {
      more: [
        ['In more depth', ['Diamond: each carbon atom forms four covalent bonds in a giant covalent structure, so it is very hard, has a very high melting point and does not conduct electricity (no free electrons).', 'Graphite: each carbon atom forms three covalent bonds with three others, forming layers of hexagonal rings with no covalent bonds between the layers; the layers slide over each other, so it is soft and slippery.', 'In graphite, one electron from each carbon atom is delocalised, so graphite conducts thermal energy and electricity, similar to metals.']],
      ],
    },
    'Graphene and fullerenes': {
      more: [
        ['In more depth', ['Graphene is a single layer of graphite; it has properties that make it useful in electronics and composites (very strong, conducts electricity, nearly transparent).', 'Fullerenes are molecules of carbon atoms with hollow shapes, based on hexagonal rings of carbon atoms (sometimes with rings of five or seven).', 'Buckminsterfullerene (C₆₀) was the first fullerene discovered; it has a spherical shape.', 'Carbon nanotubes are cylindrical fullerenes with very high length-to-diameter ratios; their properties make them useful for nanotechnology, electronics and materials.', 'Uses of fullerenes: delivering drugs into the body, lubricants, catalysts, reinforcing materials such as tennis rackets.']],
      ],
    },
    'Nanoparticles': {
      more: [
        ['In more depth (separate chemistry)', ['Nanoscience refers to structures 1–100 nm in size, of the order of a few hundred atoms.', 'Nanoparticles are smaller than fine particles (PM2.5, 100–2500 nm), which are smaller than coarse particles (PM10, 2.5–10 µm, also called dust).', 'As the side of a cube decreases by a factor of 10, the surface area to volume ratio increases by a factor of 10.', 'Nanoparticles may have properties different from those of the same material in bulk because of their high SA:V ratio; smaller quantities may be needed to be effective (for example as catalysts).', 'Uses: medicine (drug delivery), electronics, cosmetics and sun creams, deodorants and catalysts.', 'Risks: possible harm to health and the environment because they may be absorbed into cells; their effects are not fully understood.']],
      ],
    },
  });

  /* ============ 4.3 Quantitative chemistry ============ */
  add('cquant', {
    'Conservation of mass': {
      more: [
        ['In more depth', ['The law of conservation of mass states that no atoms are lost or made during a chemical reaction, so the mass of the products equals the mass of the reactants.', 'This means chemical reactions can be represented by symbol equations that are balanced in terms of the numbers of atoms of each element on both sides.']],
      ],
    },
    'Relative formula mass': {
      more: [
        ['In more depth', ['The relative formula mass (Mr) of a compound is the sum of the relative atomic masses of the atoms in the numbers shown in the formula.', 'In a balanced equation, the sum of the Mr of the reactants (taking account of the numbers in front) equals the sum of the Mr of the products.']],
        ['Worked example', ['Mr of CaCO₃ = 40 + 12 + (3 × 16) = 100.', 'Mr of Ca(OH)₂ = 40 + 2 × (16 + 1) = 74.', 'Percentage by mass of Ca in CaCO₃ = 40 ÷ 100 × 100 = 40%.']],
      ],
    },
    'Apparent mass changes': {
      more: [
        ['In more depth', ['Some reactions appear to involve a change in mass, but this can usually be explained because a reactant or product is a gas and its mass hasn’t been taken into account.', 'Metal + oxygen → metal oxide: the mass increases because oxygen from the air has combined with the metal.', 'Thermal decomposition of a carbonate: the mass decreases because carbon dioxide escapes.']],
      ],
    },
    'Uncertainty': {
      more: [
        ['In more depth', ['Whenever a measurement is made there is always some uncertainty about the result obtained.', 'The range of a set of repeated measurements about the mean gives an estimate of the uncertainty: uncertainty ≈ ± half the range.']],
        ['Worked example', ['Readings: 24.0, 24.4, 24.2 cm³. Mean = 24.2 cm³. Range = 24.4 − 24.0 = 0.4, so uncertainty = ±0.2 cm³.']],
      ],
    },
    'The mole': {
      more: [
        ['In more depth (HT)', ['Chemical amounts are measured in moles (symbol mol). The mass of one mole of a substance in grams is numerically equal to its relative formula mass.', 'One mole of a substance contains the same number of particles as one mole of any other substance: the Avogadro constant, 6.02 × 10²³ per mole.', 'Moles = mass (g) ÷ Mr.']],
        ['Worked example (HT)', ['How many moles in 22 g of CO₂? Mr = 12 + 32 = 44. Moles = 22 ÷ 44 = 0.5 mol.', 'Number of molecules = 0.5 × 6.02 × 10²³ = 3.01 × 10²³.']],
      ],
    },
    'Masses from equations': {
      more: [
        ['Worked example (HT)', ['What mass of magnesium oxide forms from 6 g of magnesium? 2Mg + O₂ → 2MgO.', 'Moles of Mg = 6 ÷ 24 = 0.25 mol.', 'Ratio Mg : MgO = 2 : 2, so 0.25 mol MgO.', 'Mass of MgO = 0.25 × 40 = 10 g.']],
      ],
    },
    'Balancing using moles': {
      more: [
        ['Worked example (HT)', ['8 g of methane (CH₄) reacts with 32 g of oxygen to give 22 g of CO₂ and 18 g of water.', 'Moles: CH₄ 8 ÷ 16 = 0.5; O₂ 32 ÷ 32 = 1; CO₂ 22 ÷ 44 = 0.5; H₂O 18 ÷ 18 = 1.', 'Divide by the smallest (0.5): 1 : 2 : 1 : 2, so CH₄ + 2O₂ → CO₂ + 2H₂O.']],
      ],
    },
    'Limiting reactants': {
      more: [
        ['In more depth (HT)', ['In a reaction with two reactants, it is common to use an excess of one to ensure the other is all used up.', 'The reactant that is completely used up is the limiting reactant, because it limits the amount of products.', 'The amount of product depends on the number of moles of the limiting reactant.']],
        ['Worked example (HT)', ['2.4 g of magnesium with 0.1 mol of HCl: Mg + 2HCl → MgCl₂ + H₂. Moles Mg = 2.4 ÷ 24 = 0.1 mol, which needs 0.2 mol HCl.', 'Only 0.1 mol HCl is present, so HCl is limiting; moles of H₂ = 0.1 ÷ 2 = 0.05 mol.']],
      ],
    },
    'Concentration of solutions': {
      more: [
        ['In more depth', ['Many reactions take place in solutions. The concentration of a solution can be measured in mass per given volume of solution, e.g. grams per dm³ (g/dm³).', 'Concentration (g/dm³) = mass of solute (g) ÷ volume (dm³). 1 dm³ = 1000 cm³.', '(HT) A more concentrated solution has more solute in the same volume; changing the mass or volume changes the concentration.']],
        ['Worked example', ['10 g of salt in 250 cm³: volume = 250 ÷ 1000 = 0.25 dm³. Concentration = 10 ÷ 0.25 = 40 g/dm³.']],
        ['Common mistakes', ['Forgetting to convert cm³ to dm³ (divide by 1000).']],
      ],
    },
    'Percentage yield': {
      more: [
        ['In more depth (separate chemistry)', ['Even when no atoms are gained or lost, it isn’t always possible to obtain the calculated amount of product: the reaction may not go to completion because it is reversible; some product may be lost when separated; some reactants may react in unexpected ways.', 'Percentage yield = mass of product actually made ÷ maximum theoretical mass × 100.', '(HT) Calculate the theoretical mass from the balanced equation using moles.']],
        ['Worked example', ['Theoretical yield 20 g; actual yield 15 g. Percentage yield = 15 ÷ 20 × 100 = 75%.']],
      ],
    },
    'Atom economy': {
      more: [
        ['In more depth', ['Atom economy is a measure of the amount of starting materials that end up as useful products: atom economy = Mr of desired product ÷ sum of Mr of all reactants × 100.', 'High atom economy is important for sustainable development and economic reasons: less waste and fewer resources used.', 'Choosing a reaction pathway depends on atom economy, yield, rate, equilibrium position and usefulness of by-products.']],
        ['Worked example', ['CaCO₃ → CaO + CO₂ (making quicklime). Atom economy = 56 ÷ 100 × 100 = 56%.']],
      ],
    },
    'Concentration in mol/dm³': {
      more: [
        ['In more depth (separate chemistry, HT)', ['Concentration (mol/dm³) = moles ÷ volume (dm³).', 'If the volumes of two solutions that react completely are known, and the concentration of one is known, the concentration of the other can be calculated (titration).', 'To convert mol/dm³ to g/dm³, multiply by Mr.']],
        ['Worked example (HT)', ['25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol/dm³ HCl. NaOH + HCl → NaCl + H₂O.', 'Moles HCl = 0.100 × 20.0 ÷ 1000 = 0.00200 mol, so moles NaOH = 0.00200 mol (1 : 1).', 'Concentration NaOH = 0.00200 ÷ (25.0 ÷ 1000) = 0.0800 mol/dm³.']],
      ],
    },
    'Volumes of gases': {
      more: [
        ['In more depth (separate chemistry, HT)', ['Equal amounts in moles of gases occupy the same volume under the same conditions of temperature and pressure.', 'The volume of one mole of any gas at room temperature and pressure (20 °C and 1 atmosphere) is 24 dm³.', 'Volume (dm³) = moles × 24.']],
        ['Worked example (HT)', ['Volume of 0.25 mol of CO₂ at RTP = 0.25 × 24 = 6 dm³ (6000 cm³).', 'For gas reactions the volume ratio equals the mole ratio: in N₂ + 3H₂ → 2NH₃, 10 dm³ of N₂ needs 30 dm³ of H₂.']],
      ],
    },
  });
  /* ============ 4.4 Chemical changes ============ */
  add('cchange', {
    'Metal oxides': {
      more: [['In more depth', ['Metals react with oxygen to produce metal oxides; these are oxidation reactions because the metals gain oxygen.', 'Reduction is the loss of oxygen.', 'Example: 2Ca + O₂ → 2CaO.']]],
    },
    'The reactivity series': {
      more: [
        ['In more depth', ['Order (most to least reactive): potassium, sodium, lithium, calcium, magnesium, (carbon), zinc, iron, (hydrogen), copper, silver, gold.', 'When metals react with other substances, the metal atoms form positive ions; the reactivity of a metal is related to its tendency to form positive ions.', 'Potassium, sodium and lithium react with water; calcium reacts slowly; magnesium only reacts with steam. Metals above hydrogen react with dilute acids.', 'A more reactive metal can displace a less reactive metal from a compound: Mg + CuSO₄ → MgSO₄ + Cu.', 'Use results of reactions (how vigorous) to put metals in order.']],
      ],
    },
    'Extracting metals': {
      more: [
        ['In more depth', ['Unreactive metals such as gold are found in the Earth as the metal itself; most metals are found as compounds that require chemical reactions to extract the metal.', 'Metals less reactive than carbon can be extracted from their oxides by reduction with carbon: 2Fe₂O₃ + 3C → 4Fe + 3CO₂.', 'Metals more reactive than carbon (such as aluminium) are extracted by electrolysis, which is expensive because of the energy needed.']],
      ],
    },
    'Oxidation and reduction in terms of electrons': {
      more: [
        ['In more depth (HT)', ['Oxidation is loss of electrons; reduction is gain of electrons (OIL RIG).', 'Ionic equations show only the particles that change: in Mg + Cu²⁺ → Mg²⁺ + Cu, magnesium is oxidised (loses 2 electrons) and copper ions are reduced (gain 2 electrons).', 'Half equations: Mg → Mg²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu.']],
      ],
    },
    'Acids and metals': {
      more: [
        ['In more depth', ['Acids react with some metals to produce salts and hydrogen: metal + acid → salt + hydrogen. Zn + 2HCl → ZnCl₂ + H₂.', 'Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates.', '(HT) These are redox reactions: the metal is oxidised (loses electrons) and hydrogen ions are reduced to hydrogen gas.']],
      ],
    },
    'Neutralisation': {
      more: [
        ['In more depth', ['Acids are neutralised by alkalis (soluble metal hydroxides) and bases (insoluble metal hydroxides and metal oxides) to produce salts and water, and by metal carbonates to produce salts, water and carbon dioxide.', 'In neutralisation, hydrogen ions react with hydroxide ions to produce water: H⁺(aq) + OH⁻(aq) → H₂O(l).', 'Work out formulae of salts from the ions: CuO + H₂SO₄ → CuSO₄ + H₂O.']],
      ],
    },
    'Making soluble salts': {
      more: [
        ['Method', ['Soluble salts can be made from acids by reacting them with solid insoluble substances such as metals, metal oxides, hydroxides or carbonates.', 'Add the solid to the acid (warmed) until no more reacts (it is in excess); filter off the excess solid; heat the solution to evaporate some water, then leave it to crystallise; dry the crystals.', 'Required practical: make pure, dry copper sulfate crystals from copper oxide and dilute sulfuric acid.']],
      ],
    },
    'The pH scale': {
      more: [
        ['In more depth', ['Acids produce hydrogen ions (H⁺) in aqueous solutions; aqueous solutions of alkalis contain hydroxide ions (OH⁻).', 'The pH scale, from 0 to 14, measures acidity or alkalinity; a neutral solution has pH 7; acids below 7; alkalis above 7.', 'pH can be measured using universal indicator (colour) or a pH probe (more precise).']],
      ],
    },
    'Strong and weak acids': {
      more: [
        ['In more depth (HT)', ['A strong acid is completely ionised in aqueous solution (hydrochloric, nitric and sulfuric acids); a weak acid is only partially ionised (ethanoic, citric and carbonic acids).', 'For a given concentration, the stronger the acid, the lower the pH.', 'As the pH decreases by one unit, the hydrogen ion concentration increases by a factor of 10.', 'Strength (how ionised) is different from concentration (how much acid per volume): a dilute strong acid can have the same pH as a concentrated weak acid.']],
      ],
    },
    'Titrations': {
      more: [
        ['Method (separate chemistry)', ['Use a pipette to put 25.0 cm³ of alkali into a conical flask; add a few drops of indicator (phenolphthalein or methyl orange).', 'Fill a burette with acid; record the starting reading; add acid, swirling, then drop by drop near the end point until the indicator just changes colour.', 'Record the final reading; repeat until you get concordant titres (within 0.10 cm³); calculate the mean.', '(HT) Use the mean titre and moles to calculate the concentration of the unknown solution.']],
      ],
    },
    'The process of electrolysis': {
      more: [
        ['In more depth', ['When an ionic compound is melted or dissolved in water, the ions are free to move about within the liquid or solution: these liquids and solutions are electrolytes.', 'Passing an electric current through electrolytes causes the ions to move to the electrodes: positive ions (cations) go to the negative electrode (cathode), negative ions (anions) to the positive electrode (anode).', 'Ions are discharged at the electrodes, producing elements.']],
      ],
    },
    'Electrolysis of molten compounds': {
      more: [
        ['In more depth', ['When a simple ionic compound (such as lead bromide) is electrolysed in the molten state using inert electrodes, the metal (lead) is produced at the cathode and the non-metal (bromine) at the anode.', 'Molten lead bromide: Pb²⁺ + 2e⁻ → Pb at the cathode; 2Br⁻ → Br₂ + 2e⁻ at the anode.']],
      ],
    },
    'Extracting aluminium': {
      more: [
        ['In more depth', ['Metals more reactive than carbon, such as aluminium, are extracted by electrolysis of molten compounds.', 'Aluminium is made by electrolysis of a molten mixture of aluminium oxide and cryolite; cryolite lowers the melting point, saving energy.', 'Aluminium forms at the cathode (negative electrode); oxygen forms at the anode, which is made of carbon, so the anode reacts to form carbon dioxide and must be replaced regularly.', 'Large amounts of energy are used to melt the compounds and to produce the electric current, so the process is expensive.']],
      ],
    },
    'Electrolysis of solutions': {
      more: [
        ['In more depth', ['The ions discharged when an aqueous solution is electrolysed depend on the relative reactivity of the elements involved.', 'At the cathode: hydrogen is produced if the metal is more reactive than hydrogen; otherwise the metal is produced.', 'At the anode: oxygen is produced unless the solution contains halide ions, in which case the halogen is produced.', 'This happens because water contains hydrogen ions and hydroxide ions.', 'Required practical: electrolysis of aqueous solutions (for example copper chloride: copper at the cathode, chlorine at the anode; sodium chloride: hydrogen and chlorine, leaving sodium hydroxide).']],
        ['Common mistakes', ['Saying sodium is made at the cathode in sodium chloride solution: hydrogen is made because sodium is more reactive.']],
      ],
    },
    'Half equations': {
      more: [
        ['In more depth (HT)', ['During electrolysis, at the cathode positive ions gain electrons (reduction); at the anode negative ions lose electrons (oxidation).', 'Cathode: 2H⁺ + 2e⁻ → H₂; Cu²⁺ + 2e⁻ → Cu.', 'Anode: 2Cl⁻ → Cl₂ + 2e⁻ (or 2Cl⁻ − 2e⁻ → Cl₂); 4OH⁻ → O₂ + 2H₂O + 4e⁻.', 'Balance charge as well as atoms: the total charge must be the same on both sides.']],
      ],
    },
  });

  /* ============ 4.5 Energy changes ============ */
  add('cenergy', {
    'Exothermic and endothermic reactions': {
      more: [
        ['In more depth', ['Energy is conserved in chemical reactions: the amount of energy in the universe at the end of a reaction is the same as before.', 'An exothermic reaction transfers energy to the surroundings, so the temperature of the surroundings increases: combustion, many oxidation reactions and neutralisation. Uses: self-heating cans and hand warmers.', 'An endothermic reaction takes in energy from the surroundings, so the temperature of the surroundings decreases: thermal decompositions, citric acid with sodium hydrogencarbonate. Uses: some sports injury packs.', 'Required practical: investigate the variables that affect temperature changes in reacting solutions, such as acid plus metals, carbonates, neutralisation, or displacement of metals (use a polystyrene cup with a lid to reduce energy loss).']],
      ],
    },
    'Reaction profiles': {
      more: [
        ['In more depth', ['Chemical reactions can occur only when reacting particles collide with each other and with sufficient energy; the minimum amount of energy is the activation energy.', 'Reaction profiles show the relative energies of reactants and products, the activation energy and the overall energy change.', 'Exothermic: products lower than reactants (energy given out). Endothermic: products higher than reactants.']],
      ],
    },
    'Bond energies': {
      more: [
        ['In more depth (HT)', ['During a chemical reaction, energy must be supplied to break bonds in the reactants, and energy is released when bonds in the products are formed.', 'Overall energy change = energy needed to break bonds − energy released forming bonds.', 'If more energy is released forming bonds than is needed to break bonds, the reaction is exothermic (negative energy change); if less, it is endothermic (positive).']],
        ['Worked example (HT)', ['H₂ + Cl₂ → 2HCl. Bond energies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol.', 'Breaking: 436 + 243 = 679 kJ. Making: 2 × 432 = 864 kJ.', 'Energy change = 679 − 864 = −185 kJ/mol: exothermic.']],
      ],
    },
    'Cells and batteries': {
      more: [
        ['In more depth (separate chemistry)', ['Cells contain chemicals that react to produce electricity; the voltage depends on the type of electrode and the electrolyte.', 'A simple cell can be made by connecting two different metals in contact with an electrolyte; the bigger the difference in reactivity, the bigger the voltage.', 'Batteries consist of two or more cells connected in series to provide a greater voltage.', 'In non-rechargeable cells (alkaline batteries) the chemical reactions stop when one of the reactants has been used up; rechargeable cells can be recharged because the reactions are reversed when an external current is supplied.']],
      ],
    },
    'Fuel cells': {
      more: [
        ['In more depth (separate chemistry)', ['Fuel cells are supplied by an external source of fuel (such as hydrogen) and oxygen or air; the fuel is oxidised electrochemically within the fuel cell to produce a potential difference.', 'The overall reaction in a hydrogen fuel cell is the oxidation of hydrogen to produce water: 2H₂ + O₂ → 2H₂O.', 'Advantages over rechargeable cells and batteries: only water as a product, don’t need recharging, last longer, fewer disposal problems. Disadvantages: hydrogen is a flammable gas that is hard to store; it is often made from fossil fuels or using electricity.', '(HT) Half equations in a hydrogen fuel cell (acidic electrolyte): at the negative electrode 2H₂ → 4H⁺ + 4e⁻; at the positive electrode O₂ + 4H⁺ + 4e⁻ → 2H₂O.']],
      ],
    },
  });
  /* ============ 4.6 Rate and extent of chemical change ============ */
  add('crate', {
    'Calculating rates': {
      more: [
        ['In more depth', ['Mean rate of reaction = quantity of reactant used ÷ time taken, or quantity of product formed ÷ time taken.', 'Quantities can be measured as mass (g) or volume (cm³), giving units g/s or cm³/s; (HT) or in moles, giving mol/s.', 'Draw graphs of product formed (or reactant used) against time; the steeper the gradient, the faster the rate.', '(HT) The rate at a specific time is found by drawing a tangent to the curve and calculating its gradient.']],
        ['Worked example', ['60 cm³ of gas is collected in 30 s. Mean rate = 60 ÷ 30 = 2 cm³/s.', '(HT) A tangent drawn at 20 s passes through (0, 10) and (40, 70): gradient = (70 − 10) ÷ (40 − 0) = 1.5 cm³/s.']],
      ],
    },
    'Factors affecting rate': {
      more: [
        ['In more depth', ['Factors: concentrations of reactants in solution, pressure of reacting gases, surface area of solid reactants, temperature, and the presence of catalysts.', 'Required practical: investigate how changes in concentration affect the rate of reaction, by measuring the volume of gas produced (magnesium and hydrochloric acid) or a change in colour or turbidity (sodium thiosulfate and acid, timing until a cross disappears).']],
      ],
    },
    'Collision theory': {
      more: [
        ['In more depth', ['Collision theory: chemical reactions can occur only when reacting particles collide with each other with sufficient energy (at least the activation energy).', 'Increasing the concentration of reactants in solution, the pressure of reacting gases, or the surface area of solid reactants increases the frequency of collisions, so the rate increases.', 'Increasing the temperature makes particles move faster, so they collide more frequently and more of the collisions have energy greater than the activation energy: both increase the rate.']],
        ['Common mistakes', ['Saying “more collisions”: say “more frequent collisions” or “more collisions per second”.', 'Forgetting the energy part for temperature.']],
      ],
    },
    'Catalysts': {
      more: [
        ['In more depth', ['Catalysts change the rate of chemical reactions but are not used up during the reaction; different reactions need different catalysts.', 'Enzymes act as catalysts in biological systems.', 'Catalysts increase the rate by providing a different pathway for the reaction with a lower activation energy.', 'On a reaction profile, a catalysed reaction has a lower peak; the overall energy change is the same.']],
      ],
    },
    'Reversible reactions': {
      more: [
        ['In more depth', ['In some reactions the products can react to produce the original reactants: A + B ⇌ C + D.', 'The direction can be changed by changing conditions: ammonium chloride ⇌ ammonia + hydrogen chloride (heat forwards, cool backwards).', 'If a reversible reaction is exothermic in one direction, it is endothermic in the opposite direction, and the same amount of energy is transferred in each case.', 'Example: hydrated copper sulfate (blue) ⇌ anhydrous copper sulfate (white) + water; heating is endothermic; adding water back is exothermic.']],
      ],
    },
    'Equilibrium': {
      more: [
        ['In more depth', ['When a reversible reaction occurs in apparatus that prevents the escape of reactants and products (a closed system), equilibrium is reached when the forward and reverse reactions occur at exactly the same rate.', 'At equilibrium the amounts of reactants and products stay constant, but the reactions haven’t stopped (dynamic equilibrium).', '(HT) The relative amounts of all the substances at equilibrium depend on the conditions.', '(HT) Le Chatelier’s Principle: if a system at equilibrium is subjected to a change in conditions, the position of equilibrium shifts to counteract the change.']],
      ],
    },
    'Changing concentration': {
      more: [['In more depth (HT)', ['If the concentration of a reactant is increased, more products are formed until equilibrium is reached again.', 'If the concentration of a product is decreased, more reactants react until equilibrium is reached again.']]],
    },
    'Changing temperature': {
      more: [['In more depth (HT)', ['If the temperature of a system at equilibrium is increased, the relative amount of products increases for an endothermic reaction and decreases for an exothermic reaction.', 'If the temperature is decreased, the relative amount of products increases for an exothermic reaction and decreases for an endothermic reaction.']]],
    },
    'Changing pressure': {
      more: [['In more depth (HT)', ['For gaseous reactions, an increase in pressure shifts the equilibrium towards the side with fewer molecules (as shown by the balanced equation); a decrease shifts it towards the side with more molecules.', 'Example: N₂ + 3H₂ ⇌ 2NH₃: 4 molecules on the left, 2 on the right, so higher pressure gives more ammonia.']]],
    },
  });

  /* ============ 4.7 Organic chemistry ============ */
  add('corg', {
    'Crude oil and alkanes': {
      more: [
        ['In more depth', ['Crude oil is a finite resource found in rocks; it is the remains of an ancient biomass consisting mainly of plankton that was buried in mud.', 'Crude oil is a mixture of a very large number of compounds, most of them hydrocarbons (compounds of hydrogen and carbon only).', 'Most of the hydrocarbons are alkanes, with the general formula CₙH₂ₙ₊₂: methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.', 'Alkanes are saturated: they have only single C–C bonds.']],
      ],
    },
    'Fractional distillation': {
      more: [
        ['In more depth', ['The many hydrocarbons in crude oil may be separated into fractions, each containing molecules with a similar number of carbon atoms, by fractional distillation.', 'Crude oil is heated until it evaporates; the vapour rises up a column that is hot at the bottom and cooler at the top; each fraction condenses at its own boiling point and is collected.', 'Fractions (top to bottom): refinery gases, petrol, kerosene, diesel oil, heavy fuel oil, bitumen.', 'Fractions are processed to produce fuels and feedstock for the petrochemical industry: solvents, lubricants, polymers, detergents.', 'The vast array of natural and synthetic carbon compounds occurs because carbon atoms can form families of similar compounds.']],
      ],
    },
    'Properties of hydrocarbons': {
      more: [
        ['In more depth', ['As molecule size increases: boiling point increases, viscosity increases, and flammability decreases.', 'Complete combustion of hydrocarbons releases energy: the carbon and hydrogen are oxidised to carbon dioxide and water. CH₄ + 2O₂ → CO₂ + 2H₂O.', 'Short-chain hydrocarbons make better fuels: they ignite easily, flow easily and burn cleanly.']],
      ],
    },
    'Cracking': {
      more: [
        ['In more depth', ['Hydrocarbons can be broken down (cracked) to produce smaller, more useful molecules.', 'Catalytic cracking: vapour passed over a hot catalyst. Steam cracking: vapour mixed with steam at a very high temperature.', 'The products are alkanes and alkenes: C₁₀H₂₂ → C₈H₁₈ + C₂H₄.', 'There is a high demand for fuels with small molecules, so cracking helps match supply and demand; alkenes are used to produce polymers and as starting materials for other chemicals.', 'Alkenes are more reactive than alkanes and react with bromine water, which is used as a test: orange to colourless.']],
      ],
    },
    'Alkenes': {
      more: [
        ['In more depth (separate chemistry)', ['Alkenes are hydrocarbons with a double carbon–carbon bond; general formula CₙH₂ₙ.', 'Alkenes are unsaturated because they contain two fewer hydrogen atoms than the alkane with the same number of carbon atoms.', 'The first four: ethene C₂H₄, propene C₃H₆, butene C₄H₈, pentene C₅H₁₀.', 'Draw displayed formulae showing the C=C bond.']],
      ],
    },
    'Reactions of alkenes': {
      more: [
        ['In more depth (separate chemistry)', ['Alkenes burn with a smoky flame because of incomplete combustion.', 'Alkenes react with hydrogen (with a catalyst, giving an alkane), water (as steam with a catalyst, giving an alcohol) and halogens (giving a dihaloalkane): addition reactions, in which the C=C double bond opens.', 'Ethene + bromine → 1,2-dibromoethane, which is why bromine water is decolourised.']],
      ],
    },
    'Alcohols': {
      more: [
        ['In more depth (separate chemistry)', ['Alcohols contain the functional group –OH: methanol, ethanol, propanol, butanol.', 'Properties: they dissolve in water to form a neutral solution; react with sodium to give hydrogen; burn in air; are oxidised to carboxylic acids (for example by acidified potassium dichromate).', 'Uses: fuels and solvents; ethanol is the main alcohol in alcoholic drinks.', 'Aqueous solutions of ethanol are produced when sugar solutions are fermented using yeast (at about 30 °C, anaerobic).']],
      ],
    },
    'Carboxylic acids': {
      more: [
        ['In more depth (separate chemistry)', ['Carboxylic acids have the functional group –COOH: methanoic, ethanoic, propanoic and butanoic acids.', 'They dissolve in water to produce acidic solutions; react with carbonates to give carbon dioxide; react with alcohols (with an acid catalyst) to produce esters, such as ethyl ethanoate.', '(HT) Carboxylic acids are weak acids because they only partially ionise in water, so their solutions have a higher pH than strong acids of the same concentration.']],
      ],
    },
    'Addition polymerisation': {
      more: [
        ['In more depth (separate chemistry)', ['Alkenes can be used to make polymers such as poly(ethene) and poly(propene) by addition polymerisation.', 'Many small molecules (monomers) join together to form very large molecules (polymers); the C=C bond opens and links to the next monomer.', 'In addition polymers the repeating unit has the same atoms as the monomer, because no other molecule is formed.', 'Draw the repeating unit in brackets with an n, and bonds extending out of the brackets.']],
      ],
    },
    'Condensation polymerisation': {
      more: [
        ['In more depth (separate chemistry, HT)', ['Condensation polymerisation involves monomers with two functional groups.', 'When these types of monomers react they join together, usually losing small molecules such as water, so the reactions are called condensation reactions.', 'The simplest polymers are produced from two different monomers, each with two of the same functional groups: for example a diol and a dicarboxylic acid make a polyester and water.']],
      ],
    },
    'Amino acids and proteins': {
      more: [
        ['In more depth (separate chemistry, HT)', ['Amino acids have two different functional groups in a molecule: an amine group (–NH₂) and a carboxylic acid group (–COOH).', 'Amino acids react by condensation polymerisation to produce polypeptides; different amino acids can be combined in the same chain to produce proteins.', 'Glycine is the simplest amino acid.']],
      ],
    },
    'DNA and natural polymers': {
      more: [
        ['In more depth (separate chemistry)', ['DNA is a large molecule essential for life; it encodes genetic instructions for the development and functioning of living organisms and viruses.', 'Most DNA molecules are two polymer chains, made from four different monomers called nucleotides, in the form of a double helix.', 'Other naturally occurring polymers important for life: proteins (from amino acids), starch and cellulose (from glucose).']],
      ],
    },
  });

  /* ============ 4.8 Chemical analysis ============ */
  add('canal', {
    'Pure substances': {
      more: [
        ['In more depth', ['In chemistry, a pure substance is a single element or compound, not mixed with any other substance.', 'Pure elements and compounds melt and boil at specific temperatures; impurities lower the melting point and widen the range, and raise the boiling point.', 'In everyday language “pure” can mean a substance that has had nothing added to it, so it is unadulterated and in its natural state, such as pure milk.']],
      ],
    },
    'Formulations': {
      more: [
        ['In more depth', ['A formulation is a mixture designed as a useful product, made by mixing components in carefully measured quantities so the product has the required properties.', 'Examples: fuels, cleaning agents, paints, medicines, alloys, fertilisers and foods.']],
      ],
    },
    'Chromatography': {
      more: [
        ['In more depth', ['Chromatography can be used to separate mixtures and help identify substances. It involves a stationary phase (paper) and a mobile phase (the solvent).', 'Rf = distance moved by substance ÷ distance moved by solvent.', 'Different compounds have different Rf values in different solvents, which can be used to help identify them; a pure compound produces a single spot in all solvents.', 'Required practical: draw a pencil start line, spot the samples, place in solvent below the line, cover, remove before the solvent reaches the top, mark the solvent front.']],
        ['Worked example', ['A spot moves 3.6 cm while the solvent moves 9.0 cm. Rf = 3.6 ÷ 9.0 = 0.40.']],
        ['Common mistakes', ['Drawing the start line in pen: the ink would separate too.', 'Putting the start line below the solvent level: the samples would dissolve into the solvent.']],
      ],
    },
    'Tests for gases': {
      more: [
        ['In more depth', ['Hydrogen: a burning splint held at the open end of a test tube of the gas burns rapidly with a pop sound.', 'Oxygen: a glowing splint inserted into a test tube of the gas relights.', 'Carbon dioxide: bubbled through limewater (calcium hydroxide solution), it turns the limewater milky (cloudy).', 'Chlorine: damp litmus paper is bleached and turns white (blue litmus may turn red first).']],
      ],
    },
    'Flame tests': {
      more: [
        ['In more depth (separate chemistry)', ['Flame tests identify some metal ions: lithium crimson, sodium yellow, potassium lilac, calcium orange-red, copper green.', 'If a sample contains a mixture of ions, some flame colours can be masked.']],
      ],
    },
    'Metal hydroxides': {
      more: [
        ['In more depth (separate chemistry)', ['Sodium hydroxide solution identifies some metal ions by the colour of the precipitate (insoluble hydroxide) formed.', 'Aluminium, calcium and magnesium ions form white precipitates; only the aluminium hydroxide precipitate dissolves in excess sodium hydroxide.', 'Copper(II) gives a blue precipitate; iron(II) a green precipitate; iron(III) a brown precipitate.', 'Write balanced equations: Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s).']],
      ],
    },
    'Testing for negative ions': {
      more: [
        ['In more depth (separate chemistry)', ['Carbonates react with dilute acids to form carbon dioxide gas, identified with limewater.', 'Halide ions in solution give precipitates with silver nitrate solution in the presence of dilute nitric acid: chloride white, bromide cream, iodide yellow.', 'Sulfate ions in solution give a white precipitate with barium chloride solution in the presence of dilute hydrochloric acid.', 'Required practical: use chemical tests to identify the ions in unknown single ionic compounds.']],
        ['Common mistakes', ['Using hydrochloric acid in the halide test: it adds chloride ions; use nitric acid.']],
      ],
    },
    'Instrumental methods': {
      more: [
        ['In more depth (separate chemistry)', ['Elements and compounds can be detected and identified using instrumental methods, which are accurate, sensitive and rapid.', 'Flame emission spectroscopy: a sample is put into a flame and the light given out is passed through a spectroscope; the output is a line spectrum that can be analysed to identify the metal ions in solution and measure their concentrations.', 'Compare the spectrum with reference spectra to identify ions, even in a mixture.']],
      ],
    },
  });
  /* ============ 4.9 Chemistry of the atmosphere ============ */
  add('catmo', {
    'Today’s atmosphere': {
      more: [['In more depth', ['For 200 million years the proportions of different gases in the atmosphere have been much the same as today: about four-fifths (approximately 80%) nitrogen, about one-fifth (approximately 20%) oxygen, and small proportions of other gases including carbon dioxide (about 0.04%), water vapour and noble gases (mainly argon, about 0.9%).']]],
    },
    'The early atmosphere': {
      more: [['In more depth', ['Theories about the early atmosphere have changed and developed over time; evidence is limited because of the time scale of 4.6 billion years.', 'One theory: during the first billion years of the Earth’s existence there was intense volcanic activity that released gases forming the early atmosphere, and water vapour that condensed to form the oceans.', 'The early atmosphere is thought to have been mainly carbon dioxide with little or no oxygen, like Mars and Venus today; volcanoes also produced nitrogen, which gradually built up, and may have produced small amounts of methane and ammonia.', 'When the oceans formed, carbon dioxide dissolved in the water and carbonates were precipitated, producing sediments, reducing the amount of carbon dioxide in the atmosphere.']]],
    },
    'How oxygen increased': {
      more: [['In more depth', ['Algae and plants produced the oxygen that is now in the atmosphere by photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.', 'Algae first produced oxygen about 2.7 billion years ago; over the next billion years plants evolved and the percentage of oxygen gradually increased to a level that enabled animals to evolve.']]],
    },
    'How carbon dioxide decreased': {
      more: [['In more depth', ['Algae and plants decreased the percentage of carbon dioxide by photosynthesis.', 'Carbon dioxide was also decreased by the formation of sedimentary rocks (limestone from shells and skeletons of marine organisms) and fossil fuels (coal from deposits of plants; crude oil and natural gas from deposits of plankton) that contain carbon.']]],
    },
    'Greenhouse gases': {
      more: [['In more depth', ['Greenhouse gases in the atmosphere maintain temperatures on Earth high enough to support life. Water vapour, carbon dioxide and methane are greenhouse gases.', 'The greenhouse effect: short-wavelength radiation from the Sun passes through the atmosphere and is absorbed by the Earth’s surface; the surface emits longer-wavelength infrared radiation; greenhouse gases absorb and re-emit some of this, warming the atmosphere.', 'Human activities increase greenhouse gases: burning fossil fuels and deforestation (carbon dioxide); cattle farming, rice fields and landfill (methane).', 'Based on peer-reviewed evidence, many scientists believe that human activities will cause the temperature of the Earth’s atmosphere to increase at the surface and that this will result in global climate change. It is difficult to model such complex systems, which leads to simplified models, speculation and opinions in the media that may not be based on evidence.']]],
    },
    'Climate change': {
      more: [['In more depth', ['Potential effects of global climate change: sea level rise causing flooding and coastal erosion; more frequent and severe storms; changes in the amount, timing and distribution of rainfall; temperature and water stress for humans and wildlife; changes in the food-producing capacity of some regions; changes to the distribution of wildlife species.', 'These effects can be discussed in terms of scale, risk and environmental implications.']]],
    },
    'Carbon footprint': {
      more: [['In more depth', ['The carbon footprint is the total amount of carbon dioxide and other greenhouse gases emitted over the full life cycle of a product, service or event.', 'It can be reduced by reducing emissions of carbon dioxide and methane: alternative energy supplies, energy conservation, carbon capture and storage, carbon taxes and licences, carbon off-setting (including tree planting), and carbon-neutral activities.', 'Problems: scientific disagreement, economic considerations, incomplete international cooperation, lack of public information and education, lifestyle changes people are unwilling to make.']]],
    },
    'Atmospheric pollutants': {
      more: [['In more depth', ['The combustion of fuels is a major source of atmospheric pollutants; most fuels, including coal, contain carbon and/or hydrogen and may also contain some sulfur.', 'Carbon monoxide: from incomplete combustion; toxic, colourless and odourless, it binds to haemoglobin and reduces the blood’s capacity to carry oxygen.', 'Soot (carbon particulates): from incomplete combustion; causes global dimming and health problems in the lungs.', 'Sulfur dioxide: from sulfur impurities in fuels; causes acid rain and respiratory problems.', 'Oxides of nitrogen: from nitrogen and oxygen in air reacting at the high temperatures in engines; cause acid rain and respiratory problems.']]],
    },
  });

  /* ============ 4.10 Using resources ============ */
  add('cres', {
    'Using the Earth’s resources': {
      more: [['In more depth', ['Humans use the Earth’s resources to provide warmth, shelter, food and transport.', 'Natural resources, supplemented by agriculture, provide food, timber, clothing and fuels; finite resources from the Earth, oceans and atmosphere are processed to provide energy and materials.', 'Chemistry plays an important role in improving agricultural and industrial processes to provide new products and in sustainable development: development that meets the needs of current generations without compromising the ability of future generations to meet their own needs.', 'Distinguish between finite resources (will run out, such as crude oil and metal ores) and renewable resources (can be replaced, such as timber).']]],
    },
    'Potable water': {
      more: [['In more depth', ['Potable water is water that is safe to drink; it is not pure in the chemical sense because it contains dissolved substances.', 'In the UK, rain provides water with low levels of dissolved substances (fresh water) that collects in the ground and in lakes and rivers.', 'Treatment: choose a suitable source; pass it through filter beds to remove solids; sterilise it with chlorine, ozone or ultraviolet light to kill microbes.', 'If supplies of fresh water are limited, desalination of salty water or seawater may be required, using distillation or reverse osmosis (membranes); these need large amounts of energy.', 'Required practical: analysis and purification of water samples from different sources, including pH, dissolved solids (evaporate and weigh) and distillation.']]],
    },
    'Waste water treatment': {
      more: [['In more depth', ['Urban lifestyles and industrial processes produce large amounts of waste water that require treatment before being released into the environment; sewage and agricultural waste water need removal of organic matter and harmful microbes; industrial waste water may need removal of organic matter and harmful chemicals.', 'Sewage treatment: screening and grit removal; sedimentation to produce sewage sludge and effluent; anaerobic digestion of sewage sludge; aerobic biological treatment of effluent.', 'Obtaining potable water from waste, ground or salt water each has different costs and energy demands.']]],
    },
    'Alternative methods of extracting metals': {
      more: [['In more depth (HT)', ['The Earth’s resources of metal ores are limited. Copper ores are becoming scarce, and new ways of extracting copper from low-grade ores include phytomining and bioleaching; these avoid traditional mining methods of digging, moving and disposing of large amounts of rock.', 'Phytomining uses plants to absorb metal compounds; the plants are harvested and burned to produce ash that contains metal compounds.', 'Bioleaching uses bacteria to produce leachate solutions that contain metal compounds.', 'The metal compounds can be processed to obtain the metal: copper by displacement using scrap iron or by electrolysis.']]],
    },
    'Life cycle assessment': {
      more: [['In more depth', ['Life cycle assessments (LCAs) assess the environmental impact of products in each of these stages: extracting and processing raw materials; manufacturing and packaging; use and operation during its lifetime; disposal at the end of its useful life, including transport and distribution at each stage.', 'Use of water, resources, energy sources and production of some wastes can be fairly easily quantified; allocating numerical values to pollutant effects is less straightforward and requires value judgements, so LCA is not a purely objective process.', 'Selective or abbreviated LCAs can be devised to evaluate a product, but these can be misused to reach pre-determined conclusions, for example in support of claims for advertising purposes.', 'Example: comparing plastic (polythene) and paper shopping bags.']]],
    },
    'Reducing the use of resources': {
      more: [['In more depth', ['The reduction in use, reuse and recycling of materials by end users reduces the use of limited resources, use of energy sources, waste and environmental impacts.', 'Metals, glass, building materials, clay ceramics and most plastics are produced from limited raw materials, and much of the energy for the processes comes from limited resources; obtaining raw materials from the Earth by quarrying and mining causes environmental impacts.', 'Some products, such as glass bottles, can be reused; glass can be recycled by crushing and melting to make different glass products; metals can be recycled by melting and recasting or reforming.']]],
    },
    'Corrosion': {
      more: [['In more depth (separate chemistry)', ['Corrosion is the destruction of materials by chemical reactions with substances in the environment; rusting of iron needs both air (oxygen) and water.', 'Corrosion can be prevented by applying a coating that acts as a barrier, such as greasing, painting or electroplating.', 'Some coatings are reactive and contain a more reactive metal to provide sacrificial protection, such as zinc in galvanising iron: the zinc corrodes instead of the iron, even if the coating is scratched.', 'Aluminium has an oxide coating that protects the metal from further corrosion.']]],
    },
    'Alloys as useful materials': {
      more: [['In more depth (separate chemistry)', ['Most metals in everyday use are alloys.', 'Bronze is an alloy of copper and tin; brass is an alloy of copper and zinc.', 'Gold used as jewellery is usually an alloy with silver, copper and zinc; the proportion of gold is measured in carats (24 carat is 100% gold; 18 carat is 75%).', 'Steels are alloys of iron with specific amounts of carbon and other metals: high carbon steel is strong but brittle; low carbon steel is softer and more easily shaped; stainless steels containing chromium and nickel are hard and resistant to corrosion.', 'Aluminium alloys are low density.']]],
    },
    'Ceramics, polymers and composites': {
      more: [['In more depth (separate chemistry)', ['Most of the glass we use is soda-lime glass, made by heating a mixture of sand, sodium carbonate and limestone; borosilicate glass, made from sand and boron trioxide, melts at higher temperatures.', 'Clay ceramics, including pottery and bricks, are made by shaping wet clay and then heating in a furnace.', 'The properties of polymers depend on the monomers and the conditions: low density (LD) and high density (HD) poly(ethene) are made from ethene using different catalysts and reaction conditions.', 'Thermosoftening polymers melt when heated; thermosetting polymers do not melt when heated (cross-links).', 'Most composites are made of two materials: a matrix or binder surrounding and binding together fibres or fragments of the other material (the reinforcement), such as fibreglass, carbon fibre and concrete.']]],
    },
    'The Haber process': {
      more: [['In more depth (separate chemistry)', ['The Haber process is used to manufacture ammonia, which can be used to produce nitrogen-based fertilisers.', 'Raw materials: nitrogen from the air and hydrogen from natural gas or other sources. N₂ + 3H₂ ⇌ 2NH₃.', 'The purified gases are passed over a catalyst of iron at a high temperature (about 450 °C) and a high pressure (about 200 atmospheres); on cooling, the ammonia liquefies and is removed; the remaining unreacted gases are recycled.', '(HT) The forward reaction is exothermic, so a lower temperature would give a higher yield but a slower rate: 450 °C is a compromise. Higher pressure gives a higher yield (fewer molecules on the right) and a faster rate, but is expensive and dangerous: 200 atm is a compromise. The iron catalyst increases the rate but doesn’t affect the yield.']]],
    },
    'NPK fertilisers': {
      more: [['In more depth (separate chemistry)', ['Compounds of nitrogen, phosphorus and potassium are used as fertilisers to improve agricultural productivity; NPK fertilisers contain compounds of all three elements.', 'Industrial production involves several integrated processes using a variety of raw materials.', 'Ammonia can be used to manufacture ammonium salts and nitric acid.', 'Potassium chloride, potassium sulfate and phosphate rock are obtained by mining, but phosphate rock cannot be used directly as a fertiliser; it is treated with nitric acid or sulfuric acid to produce soluble salts that can be used.', 'Lab preparations of fertilisers use titration and crystallisation on a small scale; industrial production is continuous on a large scale.']]],
    },
  });

  /* ============ Required practicals and exam skills ============ */
  add('crp', {
    'Making salts': { more: [['Method and tips', ['Warm dilute sulfuric acid; add copper oxide until in excess (no more dissolves); filter; evaporate to about half, then leave to crystallise; pat crystals dry.', 'The excess solid makes sure all the acid has reacted.']]] },
    'Neutralisation titration': { more: [['Method and tips', ['Pipette 25.0 cm³ of alkali into a conical flask with indicator; titrate with acid from a burette until the colour just changes; repeat for concordant results (within 0.10 cm³).', 'Read the burette at eye level from the bottom of the meniscus.']]] },
    'Electrolysis': { more: [['Method and tips', ['Inert graphite electrodes in the solution, connected to a low-voltage supply; observe the products at each electrode and test any gases (chlorine bleaches damp litmus; hydrogen pops; oxygen relights a glowing splint).', 'Safety: chlorine is toxic, so use a fume cupboard or small currents and ventilation.']]] },
    'Temperature changes': { more: [['Method and tips', ['Measure the starting temperature of acid in a polystyrene cup with a lid; add a measured amount of alkali (or metal) and record the highest temperature; repeat with different volumes or masses.', 'Errors: energy lost to the surroundings, so use insulation and a lid.']]] },
    'Rates of reaction': { more: [['Method and tips', ['Disappearing cross: sodium thiosulfate with hydrochloric acid; time until a cross under the flask can’t be seen; change the concentration of thiosulfate.', 'Gas volume: magnesium ribbon with acid; collect hydrogen in a gas syringe and record volume every 10 s.']]] },
    'Chromatography practical': { more: [['Method and tips', ['Pencil line 1 cm from the bottom; small spots of each ink or food colouring; solvent below the line; lid on; remove before the solvent reaches the top; mark the solvent front; calculate Rf values.']]] },
    'Identifying ions': { more: [['Method and tips', ['Flame tests with a clean nichrome wire loop (dipped in acid); sodium hydroxide for metal ions; acid and limewater for carbonates; nitric acid then silver nitrate for halides; hydrochloric acid then barium chloride for sulfates.']]] },
    'Water purification': { more: [['Method and tips', ['Test pH with a probe or universal indicator; evaporate a known volume to dryness and weigh the residue for dissolved solids; distil salt water and test the distillate (pH 7, no residue).']]] },
  });
  add('csk', {
    'Command words': { more: [['Common mistakes', ['“Explain” needs a reason using particles, bonds or ions; “describe” only needs what you see or what happens.', 'Observation questions need what you would see (fizzing, colour change, solid disappearing), not the name of the product.']]] },
    'Six-mark answers': { more: [['How to score well', ['Structure-and-bonding answers: name the structure, the type of bond, how strong it is, and link it to the property.', 'Method answers: equipment, steps in order, variables controlled, and how to get a reliable result.']]] },
    'Maths skills': { more: [['Key skills', ['Mr and percentage by mass; moles (HT); concentration; percentage yield and atom economy; rate from gradients and tangents (HT); Rf values; bond energy calculations (HT); significant figures and standard form.']]] },
    'Equations and formulae': { more: [['Key skills', ['Learn the charges of common ions to write formulae: OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻, NH₄⁺.', 'Balance by changing numbers in front; include state symbols when asked; (HT) write ionic and half equations, balancing charge.']]] },
  });
})();
