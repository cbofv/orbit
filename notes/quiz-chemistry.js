/* Orbit: hand-written flashcards for Chemistry (AQA 8462).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('catom', {
    'Atoms, elements and compounds': [
      ['What is an element?', 'A substance made of only one type of atom', 'A substance made of two or more atoms bonded', 'A mixture of atoms that can be separated', 'The smallest part of a compound that exists', 'About 100 are known, shown in the periodic table.'],
      ['What is a compound?', 'Two or more elements chemically combined in fixed proportions', 'Two or more elements mixed but not chemically joined', 'A substance made of only one type of atom', 'A solution of a solid dissolved in a liquid', 'E.g. water, H₂O.'],
      ['How can a compound be separated into its elements?', 'Only by a chemical reaction', 'By filtration', 'By distillation', 'By chromatography', 'Physical methods only separate mixtures.'],
      ['What happens to atoms in a chemical reaction?', 'They are rearranged, not made or destroyed', 'Some are destroyed and new ones made', 'They change into atoms of other elements', 'They are all turned into ions', 'Mass is conserved.'],
      ['How many atoms are in one molecule of CO₂?', '3', '2', '1', '4', 'One carbon and two oxygen.'],
      ['What is the symbol for sodium?', 'Na', 'S', 'So', 'Sd', 'From its Latin name, natrium.']
    ],
    'Mixtures and separation': [
      ['What is a mixture?', 'Substances together but not chemically combined', 'Elements chemically joined in fixed amounts', 'A single substance with one type of atom', 'A compound that has been dissolved', 'E.g. air, sea water.'],
      ['Which method separates sand from water?', 'Filtration', 'Crystallisation', 'Simple distillation', 'Chromatography', 'Sand is an insoluble solid.'],
      ['Which method gets salt crystals from salt solution?', 'Crystallisation', 'Filtration', 'Fractional distillation', 'Chromatography', 'Evaporate some water, then let crystals form.'],
      ['Which method gets pure water from salt water?', 'Simple distillation', 'Filtration', 'Crystallisation', 'Chromatography', 'The water boils, then condenses.'],
      ['Which method separates a mixture of liquids with different boiling points?', 'Fractional distillation', 'Simple distillation', 'Filtration', 'Crystallisation', 'E.g. crude oil, or ethanol and water.'],
      ['Which method separates the dyes in an ink?', 'Paper chromatography', 'Fractional distillation', 'Filtration', 'Crystallisation', 'Different dyes travel different distances.']
    ],
    'Development of the atomic model': [
      ['What did Dalton think atoms were?', 'Tiny solid spheres that could not be divided', 'Balls of positive charge with electrons in them', 'A tiny nucleus with electrons in shells', 'Mostly empty space with a dense nucleus', 'Early 1800s.'],
      ['What was the plum pudding model?', 'A ball of positive charge with electrons embedded in it', 'A tiny positive nucleus with electrons orbiting it', 'Solid spheres that could not be divided', 'Electrons in fixed shells around a nucleus', 'Thomson, after discovering the electron.'],
      ['In the alpha scattering experiment, what did most alpha particles do?', 'Pass straight through the gold foil', 'Bounce straight back from the foil', 'Get absorbed by the gold foil', 'Get deflected through small angles', 'So most of the atom is empty space.'],
      ['What did a few alpha particles bouncing back show?', 'Mass and positive charge are in a tiny nucleus', 'Electrons are spread evenly through the atom', 'Atoms are solid spheres', 'Neutrons are found in the nucleus', 'This disproved the plum pudding model.'],
      ['What did Niels Bohr suggest?', 'Electrons orbit the nucleus at specific distances', 'The nucleus contains neutrons', 'Atoms are solid spheres', 'Positive charge is spread through the atom', 'Shells or energy levels.'],
      ['Who gave evidence for neutrons?', 'James Chadwick', 'Ernest Rutherford', 'J. J. Thomson', 'John Dalton', 'About 20 years after the nucleus.'],
      ['Who discovered the electron?', 'J. J. Thomson', 'James Chadwick', 'Niels Bohr', 'John Dalton', 'It led to the plum pudding model.']
    ],
    'Subatomic particles': [
      ['What is the relative charge of a neutron?', '0', '+1', '−1', '+2', 'Neutrons are neutral.'],
      ['What is the relative mass of an electron?', 'Very small (about 1/2000)', '1 (same as a proton)', '0 (it has no mass)', '2 (twice a proton)', 'Protons and neutrons have mass 1.'],
      ['What does the atomic number tell you?', 'The number of protons', 'The number of neutrons', 'The number of protons + neutrons', 'The number of shells', 'Every atom of an element has the same atomic number.'],
      ['What does the mass number tell you?', 'Protons + neutrons', 'Protons + electrons', 'Neutrons only', 'Protons only', 'Neutrons = mass number − atomic number.'],
      ['An atom has mass number 23 and atomic number 11. How many neutrons?', '12', '11', '23', '34', '23 − 11 = 12.'],
      ['Why does an atom have no overall charge?', 'It has equal numbers of protons and electrons', 'It has equal numbers of protons and neutrons', 'Neutrons cancel out the electrons', 'Its electrons have no charge', '+ and − cancel.'],
      ['Roughly what is the radius of an atom?', '0.1 nm', '1 mm', '1 µm', '100 nm', '1 × 10⁻¹⁰ m.']
    ],
    'Isotopes and relative atomic mass': [
      ['What are isotopes?', 'Atoms of an element with different numbers of neutrons', 'Atoms of an element with different numbers of protons', 'Atoms of different elements with the same mass', 'Atoms that have gained or lost electrons', 'Same atomic number, different mass number.'],
      ['Why do isotopes of an element react the same way?', 'They have the same electronic structure', 'They have the same mass number', 'They have the same number of neutrons', 'They are all radioactive', 'Reactions depend on electrons.'],
      ['Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. What is its relative atomic mass?', '35.5', '36.0', '35.0', '37.0', '(35 × 75 + 37 × 25) ÷ 100 = 35.5.'],
      ['What is relative atomic mass?', 'The average mass of an element’s atoms, allowing for isotopes', 'The mass of the most common isotope only', 'The number of protons in the nucleus', 'The mass of one mole of electrons', 'A weighted mean.'],
      ['What is the same in carbon-12 and carbon-14?', 'Number of protons', 'Number of neutrons', 'Mass number', 'Total number of particles', 'Both have 6 protons.']
    ],
    'Electronic structure': [
      ['How many electrons can the first shell hold?', '2', '8', '18', '1', 'The second and third hold up to 8.'],
      ['What is the electronic structure of sodium (11 electrons)?', '2,8,1', '2,9', '8,2,1', '2,8,8,1', '2 + 8 + 1.'],
      ['What does the group number tell you?', 'Number of outer-shell electrons', 'Number of occupied shells', 'Number of protons', 'Number of neutrons', 'For Groups 1–7.'],
      ['What does the period number tell you?', 'Number of occupied shells', 'Number of outer electrons', 'Number of protons', 'Number of bonds formed', 'Period 3 elements have three shells.'],
      ['Why do elements in the same group react similarly?', 'They have the same number of outer electrons', 'They have the same number of shells', 'They have the same mass', 'They are all metals', 'Reactions involve outer electrons.'],
      ['What is the electronic structure of chlorine (17 electrons)?', '2,8,7', '2,7,8', '2,8,8', '8,8,1', 'Group 7, period 3.']
    ],
    'Development of the periodic table': [
      ['How were elements ordered in early periodic tables?', 'By atomic weight', 'By atomic number', 'By number of neutrons', 'By date of discovery', 'Before protons were known.'],
      ['Why did Mendeleev leave gaps?', 'For elements not yet discovered', 'Because he ran out of space', 'For elements that are radioactive', 'For elements with no properties', 'Later filled by gallium and germanium.'],
      ['Why did Mendeleev swap some elements, e.g. tellurium and iodine?', 'So elements with similar properties were in the same group', 'To put heavier elements first', 'Because he made a mistake with their weights', 'To fill the gaps', 'Properties mattered more than weight.'],
      ['What evidence supported Mendeleev?', 'Elements found later matched his predicted properties', 'All his atomic weights were exactly right', 'Isotopes were discovered at the same time', 'Nobody disagreed with him', 'E.g. gallium and germanium.'],
      ['How is the modern periodic table ordered?', 'By atomic (proton) number', 'By atomic weight', 'By mass number', 'By boiling point', 'In groups and periods.'],
      ['How do isotopes explain Mendeleev’s swaps?', 'Atomic weight depends on neutrons, so weight order can differ from proton order', 'Some elements have more protons than their atomic mass suggests', 'Mendeleev measured some atomic masses wrongly in experiments', 'Elements were ordered by reactivity rather than by atomic mass', 'Order by proton number fixes it.']
    ],
    'Metals and non-metals': [
      ['What kind of ions do metals form?', 'Positive ions', 'Negative ions', 'No ions at all', 'Both positive and negative', 'They lose electrons.'],
      ['Where are metals found in the periodic table?', 'Left and towards the bottom', 'Right and towards the top', 'Only in Group 0', 'Only in the middle', 'Non-metals are towards the right and top.'],
      ['What type of oxide does a metal form?', 'Basic', 'Acidic', 'Neutral', 'Explosive', 'Metal oxides neutralise acids.'],
      ['Which is a property of non-metals?', 'Low melting points and poor conductors', 'Shiny and malleable', 'High density and good conductors', 'High melting points and strong', 'Graphite is an exception that conducts.'],
      ['What do CO₂ and SO₂ form when they dissolve in water?', 'Acidic solutions', 'Alkaline solutions', 'Neutral solutions', 'Insoluble solids', 'Non-metal oxides are acidic.']
    ],
    'Group 0': [
      ['Why are the noble gases unreactive?', 'They have full outer shells', 'They have no electrons', 'They are too heavy', 'They are all radioactive', 'They don’t easily gain, lose or share electrons.'],
      ['How many outer electrons does helium have?', '2', '8', '0', '1', 'The other noble gases have 8.'],
      ['What happens to boiling point going down Group 0?', 'It increases', 'It decreases', 'It stays the same', 'It increases then decreases', 'Bigger atoms, stronger forces between them.'],
      ['Why is argon used in light bulbs?', 'It is unreactive, so the filament doesn’t burn', 'It glows brightly when heated', 'It is less dense than air', 'It conducts electricity well', 'Helium is used in balloons (low density).'],
      ['How do noble gases exist?', 'As single atoms', 'As diatomic molecules', 'As giant lattices', 'As positive ions', 'They are monatomic.']
    ],
    'Group 1': [
      ['How does reactivity change going down Group 1?', 'It increases', 'It decreases', 'It stays the same', 'It decreases then increases', 'The outer electron is lost more easily.'],
      ['Why does reactivity increase down Group 1?', 'The outer electron is further from the nucleus and more shielded', 'More electrons in the outer shell make it easier to react', 'The atoms get smaller, so electrons are held more tightly', 'The metals get denser, so they collide with water harder', 'Less attraction, so easier to lose.'],
      ['What is made when sodium reacts with water?', 'Sodium hydroxide and hydrogen', 'Sodium oxide and hydrogen', 'Sodium hydroxide and oxygen', 'Sodium chloride and water', '2Na + 2H₂O → 2NaOH + H₂.'],
      ['Why are Group 1 metals stored in oil?', 'To stop them reacting with air and water', 'To stop them dissolving in the air', 'To keep them soft enough to cut', 'To stop them melting at room temperature', 'They tarnish quickly.'],
      ['What ion does potassium form?', 'K⁺', 'K⁻', 'K²⁺', 'K²⁻', 'It loses its one outer electron.'],
      ['What happens to melting point going down Group 1?', 'It decreases', 'It increases', 'It stays the same', 'It doubles', 'Opposite trend to Group 7.'],
      ['Which describes Group 1 metals?', 'Soft with low density', 'Hard with high density', 'Coloured with high melting points', 'Brittle and dull', 'Li, Na and K float on water.']
    ],
    'Group 7': [
      ['How does reactivity change going down Group 7?', 'It decreases', 'It increases', 'It stays the same', 'It increases then decreases', 'It is harder to gain an electron.'],
      ['Why does reactivity decrease down Group 7?', 'The outer shell is further away, so it’s harder to gain an electron', 'More electrons in the outer shell make gaining one harder', 'The atoms get smaller, so they repel incoming electrons', 'The molecules get lighter, so they collide less often', 'More shielding, less attraction.'],
      ['What is bromine like at room temperature?', 'A red-brown liquid', 'A green gas', 'A grey solid', 'A pale yellow gas', 'Chlorine is a green gas; iodine a grey solid.'],
      ['What happens to boiling point down Group 7?', 'It increases', 'It decreases', 'It stays the same', 'It falls then rises', 'Larger molecules, stronger intermolecular forces.'],
      ['Chlorine is added to potassium bromide solution. What happens?', 'Chlorine displaces bromine', 'Bromine displaces chlorine', 'No reaction happens', 'Potassium is displaced', 'A more reactive halogen displaces a less reactive one.'],
      ['Which pair would NOT react?', 'Iodine + potassium chloride', 'Chlorine + potassium iodide', 'Bromine + potassium iodide', 'Chlorine + potassium bromide', 'Iodine is less reactive than chlorine.'],
      ['What ion does chlorine form?', 'Cl⁻', 'Cl⁺', 'Cl²⁻', 'Cl₂⁺', 'It gains one electron.'],
      ['Why are halogens diatomic?', 'Two atoms share a pair of electrons to fill their shells', 'Each atom has two outer electrons', 'They form ionic bonds in pairs', 'They exist as two isotopes', 'E.g. Cl₂.']
    ],
    'Transition metals': [
      ['Which is a property of transition metals compared with Group 1?', 'Higher melting points', 'Lower density', 'More reactive with water', 'Softer', 'Also stronger and harder.'],
      ['Which is a typical feature of transition metal compounds?', 'They are often coloured', 'They are always white', 'They always explode in water', 'They are all gases', 'E.g. copper(II) sulfate is blue.'],
      ['Which catalyst is used in the Haber process?', 'Iron', 'Nickel', 'Platinum', 'Manganese(IV) oxide', 'Nickel is used to harden vegetable oils.'],
      ['Which shows a transition metal forming ions with different charges?', 'Fe²⁺ and Fe³⁺', 'Na⁺ and Na²⁺', 'Cl⁻ and Cl²⁻', 'Mg²⁺ and Mg³⁺', 'Iron can lose 2 or 3 electrons.'],
      ['Which is a transition metal?', 'Copper', 'Sodium', 'Calcium', 'Aluminium', 'Also iron, nickel, chromium, manganese, cobalt.']
    ]
  });
  Q('cbond', {
    'Ionic bonding': [
      ['Ionic bonding happens between which types of element?', 'A metal and a non-metal', 'Two non-metals', 'Two metals', 'A noble gas and a metal', 'Electrons are transferred.'],
      ['What happens to electrons in ionic bonding?', 'They are transferred from the metal to the non-metal', 'They are shared between two atoms', 'They are transferred from the non-metal to the metal', 'They become delocalised', 'Metals lose, non-metals gain.'],
      ['What is an ionic bond?', 'Electrostatic attraction between oppositely charged ions', 'A shared pair of electrons', 'Attraction between ions and delocalised electrons', 'A weak force between molecules', 'Strong and acting in all directions.'],
      ['What ion does a Group 2 element form?', '+2', '−2', '+1', '−6', 'It loses two electrons.'],
      ['What ion does oxygen (Group 6) form?', 'O²⁻', 'O²⁺', 'O⁻', 'O⁶⁻', 'It gains two electrons.'],
      ['Why do ions have the electronic structure of a noble gas?', 'They have full outer shells', 'They have no electrons', 'They have the same mass as noble gases', 'They are unreactive', 'Stable arrangement.']
    ],
    'Ionic compounds': [
      ['Why do ionic compounds have high melting points?', 'Lots of energy is needed to overcome strong electrostatic forces', 'The covalent bonds inside them are hard to break', 'Their delocalised electrons hold them together', 'Their weak intermolecular forces are numerous', 'Many strong bonds in a giant lattice.'],
      ['When can ionic compounds conduct electricity?', 'When melted or dissolved', 'Only when solid', 'Never', 'Only when cold', 'Ions are then free to move.'],
      ['Why doesn’t solid sodium chloride conduct?', 'The ions are fixed in place', 'It has no ions', 'Its electrons are delocalised', 'It is made of molecules', 'Ions must move to carry charge.'],
      ['What is the formula of magnesium chloride?', 'MgCl₂', 'MgCl', 'Mg₂Cl', 'Mg₂Cl₃', 'Mg²⁺ needs two Cl⁻.'],
      ['What is the formula of aluminium oxide?', 'Al₂O₃', 'AlO', 'Al₃O₂', 'AlO₃', 'Charges: 2 × (+3) = 3 × (−2).'],
      ['In sodium chloride, how many Cl⁻ ions surround each Na⁺?', '6', '4', '8', '2', 'A regular 3D lattice.']
    ],
    'Covalent bonding': [
      ['What is a covalent bond?', 'A shared pair of electrons', 'A transfer of electrons', 'Attraction between ions', 'A sea of delocalised electrons', 'Usually between non-metals.'],
      ['How many covalent bonds does carbon usually form?', '4', '2', '3', '1', 'H 1, O 2, N 3, C 4.'],
      ['How many covalent bonds does nitrogen usually form?', '3', '1', '2', '4', 'E.g. NH₃.'],
      ['What type of bond is in N₂?', 'Triple bond', 'Double bond', 'Single bond', 'Ionic bond', 'N≡N.'],
      ['How many shared pairs of electrons are in an O=O double bond?', '2', '1', '4', '3', 'A double bond is two shared pairs.'],
      ['Which is a simple molecule?', 'CH₄', 'NaCl', 'Diamond', 'Copper', 'Methane is a small covalent molecule.']
    ],
    'Metallic bonding': [
      ['What is metallic bonding?', 'Attraction between positive ions and delocalised electrons', 'Sharing of electron pairs between atoms', 'Transfer of electrons between atoms', 'Weak forces between metal molecules', 'Strong electrostatic attraction.'],
      ['Why do metals conduct electricity?', 'Delocalised electrons carry charge', 'Their ions are free to move', 'They have no electrons', 'Their atoms are close together', 'Electrons move through the structure.'],
      ['Why do most metals have high melting points?', 'Metallic bonding is strong', 'Their molecules are large', 'They contain covalent bonds', 'Their ions are fixed', 'Lots of energy is needed.'],
      ['What are delocalised electrons?', 'Outer electrons free to move through the metal', 'Electrons held in a covalent bond', 'Electrons in the inner shells', 'Electrons gained by non-metals', 'They leave their atoms.']
    ],
    'States of matter': [
      ['How are particles arranged in a solid?', 'Regular, close together, vibrating in place', 'Random, close together, moving around', 'Random, far apart, moving quickly', 'Regular, far apart, moving quickly', 'Fixed positions.'],
      ['How are particles arranged in a gas?', 'Random, far apart, moving quickly', 'Regular, close together, vibrating', 'Random, close together, moving around', 'Regular, far apart, still', 'Gases fill their container.'],
      ['What does the state symbol (aq) mean?', 'Dissolved in water', 'Liquid (melted)', 'Solid (in water)', 'Gas (in the air)', 'Aqueous.'],
      ['Why does a substance with stronger forces between particles have a higher melting point?', 'More energy is needed to overcome the forces', 'Its particles are lighter', 'Its particles move faster', 'It has more electrons', 'Energy is needed to separate particles.'],
      ['Which is a limitation of the particle model?', 'Particles are shown as solid spheres with no forces', 'It shows particles closer together in gases than solids', 'It treats particles as moving only in liquids', 'It includes the forces between every pair of particles', 'Real particles are not solid spheres.']
    ],
    'Simple molecules': [
      ['Why do simple molecular substances have low boiling points?', 'Only weak intermolecular forces are overcome', 'Their covalent bonds are weak', 'They have no bonds at all', 'Their ions move easily', 'The covalent bonds don’t break when boiling.'],
      ['Why don’t simple molecules conduct electricity?', 'They have no overall charge or free electrons', 'Their bonds are too strong', 'Their ions are fixed', 'They are always gases', 'No charged particles to move.'],
      ['How does molecule size affect boiling point?', 'Bigger molecules have higher boiling points', 'Bigger molecules have lower boiling points', 'Size has no effect', 'Only shape matters', 'Stronger intermolecular forces.'],
      ['What is broken when water boils?', 'Intermolecular forces', 'Covalent bonds', 'Ionic bonds', 'Metallic bonds', 'The H₂O molecules stay intact.']
    ],
    'Polymers': [
      ['What is a polymer?', 'A very large molecule made of many repeating units', 'A giant lattice of ions', 'A small molecule with double bonds', 'A mixture of metals', 'Made from monomers.'],
      ['Why are polymers solid at room temperature?', 'Their large molecules have relatively strong intermolecular forces', 'Strong covalent bonds between molecules must be broken to melt', 'Ionic bonds hold the long chains together in a lattice', 'Delocalised electrons hold the chains tightly together', 'Large molecules attract strongly.'],
      ['What is a thermosetting polymer?', 'Has cross-links, so it doesn’t melt when heated', 'Has no cross-links, so it softens when heated', 'Melts at room temperature', 'Is made of a single monomer', 'E.g. resins in plug sockets.'],
      ['What happens to a thermosoftening polymer when heated?', 'It softens and melts', 'It hardens permanently', 'It explodes', 'Nothing', 'No cross-links between chains.'],
      ['Which is a thermosoftening polymer?', 'Poly(ethene)', 'The resin in a plug socket', 'Diamond', 'Graphite', 'It can be remoulded.']
    ],
    'Giant covalent structures': [
      ['Why do giant covalent structures have very high melting points?', 'Many strong covalent bonds must be broken', 'Weak intermolecular forces must be overcome', 'Ions must be separated', 'Delocalised electrons must be removed', 'Lots of energy needed.'],
      ['Which is a giant covalent structure?', 'Silicon dioxide', 'Water', 'Sodium chloride', 'Copper', 'Also diamond and graphite.'],
      ['Why do most giant covalent structures not conduct?', 'No free electrons or ions', 'Their bonds are too weak', 'They are liquids', 'Their molecules are charged', 'Graphite and graphene are exceptions.']
    ],
    'Metals and alloys': [
      ['Why are pure metals malleable?', 'Layers of atoms can slide over each other', 'They have no bonds', 'Their electrons are fixed', 'They contain different-sized atoms', 'Regular layers.'],
      ['What is an alloy?', 'A mixture of a metal with other elements', 'A pure metal', 'A compound of two non-metals', 'A metal that has been melted', 'E.g. steel, brass.'],
      ['Why are alloys harder than pure metals?', 'Different-sized atoms distort the layers so they can’t slide', 'They have stronger ionic bonds', 'They contain no delocalised electrons', 'They are always heated first', 'Distorted layers.'],
      ['Why are pure metals often made into alloys?', 'Pure metals are too soft for many uses', 'Pure metals don’t conduct', 'Pure metals are too hard', 'Pure metals are too rare', 'Alloys are harder.']
    ],
    'Diamond and graphite': [
      ['How many covalent bonds does each carbon form in diamond?', '4', '3', '2', '1', 'Giant rigid structure.'],
      ['Why doesn’t diamond conduct electricity?', 'All outer electrons are in bonds; none are free', 'It has ions that are fixed', 'Its layers can slide', 'It is a simple molecule', 'No delocalised electrons.'],
      ['Why is graphite soft and slippery?', 'Its layers are held by weak forces and can slide', 'Its atoms form only one bond each', 'It has ionic bonds', 'It has a low melting point', 'Used as a lubricant.'],
      ['Why does graphite conduct electricity?', 'One electron per carbon is delocalised', 'Its ions are free to move', 'Its layers are charged', 'It has metallic bonds', 'Electrons move along the layers.'],
      ['How many covalent bonds does each carbon form in graphite?', '3', '4', '2', '1', 'Layers of hexagons.'],
      ['Why does graphite have a very high melting point?', 'Strong covalent bonds within layers must break', 'Weak forces between layers must break', 'It has many ionic bonds', 'Its electrons are delocalised', 'Like diamond.']
    ],
    'Graphene and fullerenes': [
      ['What is graphene?', 'A single layer of graphite', 'A hollow sphere of carbon', 'A cylinder of carbon atoms', 'A form of diamond', 'One atom thick.'],
      ['What is the formula of buckminsterfullerene?', 'C₆₀', 'C₇₀', 'C₁₂', 'C₆', 'A hollow sphere.'],
      ['What are carbon nanotubes?', 'Cylindrical fullerenes with a high length-to-diameter ratio', 'Flat sheets of carbon one atom thick', 'Hollow spheres of 60 carbon atoms', 'Diamond crystals shaped like tubes', 'Very strong; conduct electricity.'],
      ['Which is a use of fullerenes?', 'Delivering drugs into the body', 'Making jewellery', 'Lubricating pencils', 'Making light bulbs', 'Also lubricants and catalysts.'],
      ['Which property makes graphene useful in electronics?', 'It conducts electricity', 'It is an insulator', 'It is very heavy', 'It is soluble in water', 'Delocalised electrons.']
    ],
    'Nanoparticles': [
      ['What size are nanoparticles?', '1–100 nm', '100–2500 nm', '2500–10 000 nm', '1–100 µm', 'Fine particles are 100–2500 nm.'],
      ['What happens to surface area to volume ratio when cube side length falls by a factor of 10?', 'It increases by a factor of 10', 'It decreases by a factor of 10', 'It stays the same', 'It increases by a factor of 100', 'Nanoparticles have a huge SA:V.'],
      ['Why are nanoparticles good catalysts?', 'Their huge surface area means less material is needed', 'They have a very low surface area to volume ratio', 'They are made of more reactive atoms than bulk materials', 'They are used up quickly, so react faster', 'More surface for reactions.'],
      ['Which is a risk of nanoparticles?', 'They may be absorbed into cells, with unknown long-term effects', 'They are too large to pass through filters in the body', 'They break down into larger, toxic particles over time', 'They always react explosively with oxygen in the air', 'More research is needed.'],
      ['What are coarse particles (PM10) often called?', 'Dust', 'Nanoparticles', 'Fullerenes', 'Ions', '2500–10 000 nm.']
    ]
  });
  Q('cquant', {
    'Conservation of mass': [
      ['What does the law of conservation of mass state?', 'Mass of products equals mass of reactants', 'Mass of products is always greater', 'Mass is lost as heat in reactions', 'Mass of reactants is always greater', 'Atoms are not lost or made.'],
      ['When balancing equations, what can you change?', 'The big numbers in front of formulae', 'The small numbers in formulae', 'Both big and small numbers', 'The symbols', 'Never change a formula.'],
      ['10 g of calcium carbonate makes 5.6 g of calcium oxide. What mass of CO₂ is made?', '4.4 g', '5.6 g', '15.6 g', '2.2 g', '10 − 5.6 = 4.4.'],
      ['Balance: H₂ + O₂ → H₂O', '2H₂ + O₂ → 2H₂O', 'H₂ + O₂ → 2H₂O', '2H₂ + 2O₂ → 2H₂O', 'H₂ + 2O₂ → H₂O', 'Four H and two O each side.']
    ],
    'Relative formula mass': [
      ['What is the Mr of CO₂? (C = 12, O = 16)', '44', '28', '40', '56', '12 + 16 × 2.'],
      ['What is the Mr of Ca(OH)₂? (Ca = 40, O = 16, H = 1)', '74', '57', '58', '114', '40 + 2 × (16 + 1).'],
      ['What is the Mr of H₂O? (H = 1, O = 16)', '18', '17', '34', '16', '2 + 16.'],
      ['Why does Mr have no units?', 'It is relative to carbon-12', 'It is always a whole number', 'It is measured in grams', 'It is a ratio of volumes', 'It compares masses.'],
      ['What is the percentage by mass of carbon in CO₂? (Mr = 44)', '27%', '12%', '44%', '73%', '12 ÷ 44 × 100.']
    ],
    'Apparent mass changes': [
      ['Why does mass increase when magnesium burns in air?', 'Oxygen from the air is added to it', 'Magnesium atoms are created', 'Heat adds mass', 'Water condenses on it', 'Magnesium oxide is heavier than magnesium.'],
      ['Why does mass decrease when a metal carbonate is heated?', 'Carbon dioxide gas escapes', 'Atoms are destroyed', 'The metal evaporates', 'Water is absorbed', 'Thermal decomposition.'],
      ['What is thermal decomposition?', 'Breaking down a substance by heating', 'Burning a substance in oxygen', 'Dissolving a substance in water', 'Joining two substances together', 'E.g. CaCO₃ → CaO + CO₂.'],
      ['What happens to mass in a sealed flask?', 'It stays the same', 'It increases', 'It decreases', 'It doubles', 'A closed system: nothing can enter or leave.']
    ],
    'Uncertainty': [
      ['How do you estimate uncertainty from repeat readings?', '± half the range', '± the whole range', '± the mean', '± the smallest reading', 'Range = largest − smallest.'],
      ['Readings: 12.0, 12.4, 12.2 cm³. What is the range?', '0.4 cm³', '0.2 cm³', '12.2 cm³', '36.6 cm³', '12.4 − 12.0.'],
      ['What is the resolution of a burette?', '0.05 cm³', '0.5 cm³', '1 cm³', '0.005 cm³', 'The smallest change it can show.'],
      ['How can you reduce uncertainty?', 'Use higher-resolution instruments and repeat', 'Use apparatus with a larger scale range', 'Take one careful reading and round it up', 'Ignore readings that seem too high or low', 'Better instruments, more repeats.']
    ],
    'The mole': [
      ['What is the Avogadro constant?', '6.02 × 10²³ per mole', '6.02 × 10²² per mole', '24 per mole', '1.6 × 10⁻¹⁹ per mole', 'Particles in one mole.'],
      ['How many moles are in 88 g of CO₂? (Mr = 44)', '2', '0.5', '44', '132', '88 ÷ 44.'],
      ['What is the mass of 0.5 mol of NaCl? (Mr = 58.5)', '29.25 g', '117 g', '58.5 g', '0.5 g', '0.5 × 58.5.'],
      ['How many molecules are in 2 mol of water?', '1.204 × 10²⁴', '6.02 × 10²³', '3.01 × 10²³', '36', '2 × 6.02 × 10²³.'],
      ['What is the moles equation?', 'Moles = mass ÷ Mr', 'Moles = Mr ÷ mass', 'Moles = mass × Mr', 'Moles = volume ÷ mass', 'Mass in grams.']
    ],
    'Masses from equations': [
      ['2Mg + O₂ → 2MgO. What is the mole ratio of Mg to MgO?', '1 : 1', '2 : 1', '1 : 2', '2 : 3', '2 : 2 simplifies to 1 : 1.'],
      ['What is the first step to find a product’s mass from a reactant’s mass?', 'Find moles of the known substance (mass ÷ Mr)', 'Multiply the masses together', 'Find the Mr of the product only', 'Add up all the masses', 'Then use the ratio.'],
      ['CaCO₃ → CaO + CO₂. How much CaO from 100 g CaCO₃? (Mr: CaCO₃ 100, CaO 56)', '56 g', '100 g', '44 g', '28 g', '1 mol → 1 mol.'],
      ['What do the big numbers in a balanced equation give?', 'The ratio of moles', 'The ratio of masses', 'The number of atoms in each molecule', 'The Mr of each substance', 'Mole ratio.']
    ],
    'Balancing using moles': [
      ['After converting masses to moles, what do you do next?', 'Divide each by the smallest number of moles', 'Multiply each by the Mr', 'Add them together', 'Divide each by the largest number', 'Gives the simplest ratio.'],
      ['The mole ratio is 1 : 1.5 : 1. What whole-number ratio do you use?', '2 : 3 : 2', '1 : 2 : 1', '1 : 1 : 1', '3 : 4 : 3', 'Multiply by 2.'],
      ['What is the ratio used for at the end?', 'The big numbers in the equation', 'The small numbers in the formulae', 'The Mr of each substance', 'The volume of each gas', 'It balances the equation.']
    ],
    'Limiting reactants': [
      ['What is a limiting reactant?', 'The reactant that is used up and limits the product', 'The reactant that is left over at the end', 'The reactant with the largest Mr', 'A catalyst that slows the reaction', 'The other is in excess.'],
      ['Why is one reactant often used in excess?', 'To make sure all of the more valuable reactant reacts', 'To make the reaction take place at a lower temperature', 'To increase the mass of product above 100% yield', 'To stop the product reacting back into the reactants', 'Ensures complete reaction.'],
      ['What determines the amount of product?', 'Moles of the limiting reactant', 'Moles of the reactant in excess', 'Total mass of all reactants', 'Volume of the container', 'Once it runs out, the reaction stops.'],
      ['2H₂ + O₂ → 2H₂O. 4 mol H₂ reacts with 3 mol O₂. Which is limiting?', 'H₂', 'O₂', 'Neither', 'H₂O', '4 mol H₂ needs only 2 mol O₂.']
    ],
    'Concentration of solutions': [
      ['What is the solute?', 'The substance that dissolves', 'The liquid it dissolves in', 'The mixture formed', 'The undissolved solid', 'Solute + solvent = solution.'],
      ['How many cm³ are in 1 dm³?', '1000', '100', '10', '1 000 000', 'Divide cm³ by 1000 for dm³.'],
      ['20 g dissolved in 0.5 dm³. What is the concentration?', '40 g/dm³', '10 g/dm³', '20 g/dm³', '0.025 g/dm³', '20 ÷ 0.5.'],
      ['What is 250 cm³ in dm³?', '0.25 dm³', '2.5 dm³', '25 dm³', '0.025 dm³', '250 ÷ 1000.'],
      ['(HT) How does adding more solvent change concentration?', 'It decreases it', 'It increases it', 'No change', 'It doubles it', 'Dilution.']
    ],
    'Percentage yield': [
      ['What is the percentage yield formula?', 'Actual mass ÷ theoretical mass × 100', 'Theoretical mass ÷ actual mass × 100', 'Mr of product ÷ Mr of reactants × 100', 'Actual mass − theoretical mass', 'Atom economy uses Mr.'],
      ['Theoretical yield 20 g, actual 15 g. What is the percentage yield?', '75%', '133%', '25%', '5%', '15 ÷ 20 × 100.'],
      ['Which is a reason for a yield below 100%?', 'Product lost when separating it', 'Using a catalyst', 'Using pure reactants', 'Balancing the equation', 'Also reversible reactions and side reactions.'],
      ['Why does a reversible reaction lower the yield?', 'It may not go to completion', 'It goes too fast', 'It makes extra product', 'It uses a catalyst', 'Some product turns back into reactants.']
    ],
    'Atom economy': [
      ['What is atom economy?', 'The percentage of reactant mass that ends up in the useful product', 'The actual mass made as a percentage of the maximum', 'How quickly a reaction happens', 'The mass of reactants used', 'Uses Mr values.'],
      ['Which type of reaction has 100% atom economy?', 'One with only one product, e.g. addition', 'Any reaction with a catalyst', 'Thermal decomposition', 'Neutralisation making a salt and water', 'No waste products.'],
      ['Why is high atom economy important?', 'Less waste, more sustainable and cheaper', 'The reaction is faster', 'The yield is always 100%', 'It needs a higher temperature', 'Fewer by-products.'],
      ['Mr of desired product = 50; total Mr of reactants = 200. What is the atom economy?', '25%', '50%', '400%', '75%', '50 ÷ 200 × 100.'],
      ['How can the economics of a low atom economy reaction be improved?', 'By selling or using the by-products', 'By using less catalyst', 'By lowering the yield', 'By using more reactant', 'Waste becomes useful.']
    ],
    'Concentration in mol/dm³': [
      ['0.5 mol dissolved in 0.25 dm³. What is the concentration?', '2 mol/dm³', '0.125 mol/dm³', '0.5 mol/dm³', '8 mol/dm³', '0.5 ÷ 0.25.'],
      ['How many moles are in 25 cm³ of 0.1 mol/dm³ acid?', '0.0025 mol', '2.5 mol', '0.025 mol', '0.25 mol', '0.1 × 0.025.'],
      ['How do you convert mol/dm³ to g/dm³?', 'Multiply by Mr', 'Divide by Mr', 'Multiply by 1000', 'Divide by 24', 'g = mol × Mr.'],
      ['What is the first step in a titration calculation?', 'Find the moles of the solution of known concentration', 'Work out the concentration of the unknown in g/dm³', 'Divide the titre by 1000 to get its volume in cm³', 'Multiply the mean titre by the concentration in g/dm³', 'Then use the equation ratio.']
    ],
    'Volumes of gases': [
      ['What volume does one mole of any gas occupy at RTP?', '24 dm³', '22.4 dm³', '1 dm³', '24 cm³', 'Room temperature and pressure.'],
      ['What volume is 0.5 mol of oxygen at RTP?', '12 dm³', '48 dm³', '24 dm³', '0.5 dm³', '0.5 × 24.'],
      ['How many moles are in 4800 cm³ of gas at RTP?', '0.2 mol', '2 mol', '0.02 mol', '200 mol', '4800 ÷ 24 000.'],
      ['N₂ + 3H₂ → 2NH₃. What volume of H₂ reacts with 10 dm³ of N₂?', '30 dm³', '10 dm³', '20 dm³', '3 dm³', 'Volume ratio = mole ratio.']
    ]
  });
  Q('cchange', {
    'Metal oxides': [
      ['What is oxidation, in terms of oxygen?', 'The gain of oxygen', 'The loss of oxygen', 'The gain of hydrogen', 'The loss of electrons only', 'Reduction is the loss of oxygen.'],
      ['What is made when calcium reacts with oxygen?', 'Calcium oxide', 'Calcium hydroxide', 'Calcium carbonate', 'Calcium and water', '2Ca + O₂ → 2CaO.'],
      ['What is a redox reaction?', 'One where oxidation and reduction happen together', 'One where only oxidation happens', 'One that releases hydrogen gas', 'One that needs a catalyst', 'One substance is oxidised, another reduced.'],
      ['What do metal oxides form when they react with acids?', 'A salt and water', 'A salt and hydrogen', 'A salt, water and CO₂', 'An alkali and oxygen', 'Metal oxides are bases.']
    ],
    'The reactivity series': [
      ['Which metal is most reactive?', 'Potassium', 'Sodium', 'Calcium', 'Magnesium', 'K, Na, Li, Ca, Mg, (C), Zn, Fe, (H), Cu.'],
      ['What decides how reactive a metal is?', 'How easily it loses electrons to form positive ions', 'How easily it gains electrons', 'How many neutrons it has', 'How dense it is', 'More reactive metals lose electrons more easily.'],
      ['Which metal does NOT react with dilute acid?', 'Copper', 'Zinc', 'Iron', 'Magnesium', 'It is below hydrogen.'],
      ['Magnesium is added to copper sulfate solution. What happens?', 'Magnesium displaces copper', 'Copper displaces magnesium', 'No reaction', 'Hydrogen is given off', 'More reactive metals displace less reactive ones.'],
      ['Why are carbon and hydrogen included in the reactivity series?', 'To compare metals with them', 'Because they are metals', 'Because they are the most reactive', 'Because they are catalysts', 'Carbon decides extraction method.'],
      ['Which reacts with water vigorously?', 'Sodium', 'Copper', 'Iron', 'Zinc', 'K, Na and Li react vigorously.']
    ],
    'Extracting metals': [
      ['What is an ore?', 'A rock with enough metal compound to be worth extracting', 'A pure metal found in the ground', 'A mixture of metals melted together', 'Any rock that contains oxygen', 'E.g. bauxite, haematite.'],
      ['Why is gold found as the metal itself?', 'It is very unreactive', 'It is very reactive', 'It is a non-metal', 'It is extracted by electrolysis', 'Native metal.'],
      ['How is iron extracted?', 'Reduction with carbon', 'Electrolysis', 'Dissolving in acid', 'Heating with oxygen', 'Iron is less reactive than carbon.'],
      ['How is aluminium extracted?', 'Electrolysis', 'Reduction with carbon', 'Heating with hydrogen', 'Mining as pure metal', 'It is more reactive than carbon.'],
      ['In 2Fe₂O₃ + 3C → 4Fe + 3CO₂, what is reduced?', 'Iron oxide', 'Carbon', 'Carbon dioxide', 'Iron', 'It loses oxygen.']
    ],
    'Oxidation and reduction in terms of electrons': [
      ['What is oxidation in terms of electrons?', 'Loss of electrons', 'Gain of electrons', 'Gain of protons', 'Loss of neutrons', 'OIL RIG.'],
      ['What is reduction in terms of electrons?', 'Gain of electrons', 'Loss of electrons', 'Gain of oxygen', 'Loss of protons', 'OIL RIG.'],
      ['In Mg + Cu²⁺ → Mg²⁺ + Cu, what is oxidised?', 'Mg', 'Cu²⁺', 'Mg²⁺', 'Cu', 'Mg loses electrons.'],
      ['What are spectator ions?', 'Ions that don’t change in a reaction', 'Ions that are oxidised', 'Ions made at the anode', 'Ions with no charge', 'Left out of ionic equations.'],
      ['Which is a half equation for reduction?', 'Cu²⁺ + 2e⁻ → Cu', 'Mg → Mg²⁺ + 2e⁻', 'Zn → Zn²⁺ + 2e⁻', '2Cl⁻ → Cl₂ + 2e⁻', 'Electrons gained.']
    ],
    'Acids and metals': [
      ['What is made when a metal reacts with an acid?', 'A salt and hydrogen', 'A salt and water', 'A salt, water and CO₂', 'An oxide and hydrogen', 'E.g. Zn + 2HCl → ZnCl₂ + H₂.'],
      ['What salt is made from sulfuric acid?', 'A sulfate', 'A chloride', 'A nitrate', 'A sulfide', 'HCl → chlorides; HNO₃ → nitrates.'],
      ['What is the test for hydrogen?', 'A lit splint gives a squeaky pop', 'A glowing splint relights', 'Limewater turns milky', 'Damp litmus is bleached', 'Hydrogen burns with a pop.'],
      ['What salt does nitric acid make?', 'A nitrate', 'A nitride', 'A chloride', 'A sulfate', 'HNO₃.'],
      ['(HT) In metal + acid, what happens to the hydrogen ions?', 'They are reduced (gain electrons)', 'They are oxidised (lose electrons)', 'They become spectator ions', 'They form water', 'The metal is oxidised.']
    ],
    'Neutralisation': [
      ['What is an alkali?', 'A soluble base', 'An insoluble base', 'A strong acid', 'A salt solution', 'E.g. sodium hydroxide.'],
      ['What is made when an acid reacts with a metal carbonate?', 'Salt, water and carbon dioxide', 'Salt and hydrogen', 'Salt and water only', 'Metal oxide and water', 'It fizzes.'],
      ['What is the ionic equation for neutralisation?', 'H⁺ + OH⁻ → H₂O', 'H⁺ + Cl⁻ → HCl', 'Na⁺ + OH⁻ → NaOH', '2H⁺ + O²⁻ → H₂O₂', 'Acid ions + alkali ions.'],
      ['What is the formula of potassium sulfate?', 'K₂SO₄', 'KSO₄', 'K(SO₄)₂', 'K₂S', 'K⁺ and SO₄²⁻.'],
      ['Which is a base but not an alkali?', 'Copper oxide', 'Sodium hydroxide', 'Potassium hydroxide', 'Calcium hydroxide solution', 'It is insoluble.']
    ],
    'Making soluble salts': [
      ['Why is the insoluble solid added in excess?', 'So all the acid reacts', 'So more salt dissolves', 'To speed up crystallisation', 'To make the solution acidic', 'Unreacted acid would contaminate the salt.'],
      ['How is the excess solid removed?', 'Filtration', 'Evaporation', 'Distillation', 'Chromatography', 'It is insoluble.'],
      ['Why isn’t all the water boiled off?', 'Crystals form better as the solution cools', 'The salt would melt', 'The acid would come back', 'It would take too long', 'Heat some, then leave to crystallise.'],
      ['Which salt is made from copper oxide and sulfuric acid?', 'Copper sulfate', 'Copper chloride', 'Copper nitrate', 'Copper carbonate', 'Blue crystals.'],
      ['How do you know the excess solid has been added?', 'Some solid is left that doesn’t react', 'The solution turns colourless', 'Bubbles start to form', 'The solution boils', 'No more reacts.']
    ],
    'The pH scale': [
      ['What pH is neutral?', '7', '0', '14', '1', 'Acids below 7; alkalis above 7.'],
      ['Which ions do acids produce in water?', 'H⁺', 'OH⁻', 'Cl⁻', 'Na⁺', 'Alkalis produce OH⁻.'],
      ['What colour is universal indicator in a strong acid?', 'Red', 'Green', 'Purple', 'Blue', 'Green is neutral; purple is strong alkali.'],
      ['Why is a pH probe better than universal indicator?', 'It gives a more precise numerical value', 'It works without electricity', 'It changes colour more brightly', 'It is cheaper', 'No judging colours.'],
      ['What happens to pH when alkali is added to acid?', 'It rises towards 7', 'It falls', 'It stays the same', 'It jumps straight to 14', 'Neutralisation.']
    ],
    'Strong and weak acids': [
      ['What is a strong acid?', 'One that is completely ionised in water', 'One with a high concentration', 'One that is only partly ionised', 'One with a pH of exactly 7', 'Strength ≠ concentration.'],
      ['Which is a weak acid?', 'Ethanoic acid', 'Hydrochloric acid', 'Nitric acid', 'Sulfuric acid', 'Also citric and carbonic.'],
      ['What does “concentrated” mean for an acid?', 'A lot of acid in a given volume', 'It is completely ionised', 'It has a high pH', 'It is very reactive', 'Concentration is amount per volume.'],
      ['pH falls by one unit. What happens to the H⁺ concentration?', 'It increases by a factor of 10', 'It doubles', 'It halves', 'It increases by a factor of 100', 'Logarithmic scale.'],
      ['At the same concentration, which has the lower pH?', 'The stronger acid', 'The weaker acid', 'They have the same pH', 'It depends on the volume', 'More H⁺ ions.']
    ],
    'Titrations': [
      ['What measures exactly 25.0 cm³ of the alkali?', 'Pipette', 'Burette', 'Measuring cylinder', 'Beaker', 'The burette adds acid.'],
      ['What are concordant results?', 'Titres within 0.10 cm³ of each other', 'Titres that are exactly 25 cm³', 'The rough titre and one other', 'Results with no indicator', 'Use them to calculate the mean.'],
      ['What is the titre?', 'The volume added from the burette', 'The volume in the conical flask', 'The concentration of the acid', 'The colour change', 'Final − initial reading.'],
      ['Why is a single-colour-change indicator used?', 'Its colour change at the end point is sharp', 'It is cheaper', 'It works in all solutions', 'Universal indicator is toxic', 'E.g. phenolphthalein.'],
      ['What is a rough titration for?', 'Finding the approximate end point', 'Getting the final answer', 'Cleaning the burette', 'Measuring the pipette volume', 'Then add drop by drop near the end.']
    ],
    'The process of electrolysis': [
      ['What is electrolysis?', 'Splitting an ionic compound using electricity', 'Making electricity from chemicals', 'Dissolving a salt in water', 'Separating liquids by boiling point', 'The ions are discharged at electrodes.'],
      ['Why must the electrolyte be molten or dissolved?', 'So the ions can move', 'So it can conduct heat', 'So the electrodes don’t melt', 'So no gas is made', 'Ions are fixed in a solid.'],
      ['Which electrode do positive ions move to?', 'Cathode', 'Anode', 'Both equally', 'Neither', 'The cathode is negative.'],
      ['What is the anode?', 'The positive electrode', 'The negative electrode', 'The electrolyte', 'A positive ion', 'Anions move to it.'],
      ['Which is an inert electrode?', 'Graphite', 'Copper', 'Iron', 'Zinc', 'Also platinum.']
    ],
    'Electrolysis of molten compounds': [
      ['In molten lead bromide, what forms at the cathode?', 'Lead', 'Bromine', 'Hydrogen', 'Oxygen', 'Metal at the cathode.'],
      ['In molten lead bromide, what forms at the anode?', 'Bromine', 'Lead', 'Oxygen', 'Hydrogen', 'Non-metal at the anode.'],
      ['(HT) What is the cathode half equation for lead?', 'Pb²⁺ + 2e⁻ → Pb', 'Pb → Pb²⁺ + 2e⁻', '2Br⁻ → Br₂ + 2e⁻', 'Pb²⁺ − 2e⁻ → Pb', 'Lead ions gain electrons.'],
      ['What is a binary ionic compound?', 'An ionic compound of just two elements', 'Two ionic compounds mixed together', 'A compound with two charges', 'A compound with two metals', 'E.g. PbBr₂.']
    ],
    'Extracting aluminium': [
      ['What is the ore of aluminium?', 'Bauxite', 'Haematite', 'Cryolite', 'Limestone', 'It contains aluminium oxide.'],
      ['Why is cryolite used?', 'It lowers the melting point, saving energy', 'It reacts with oxygen at the anode', 'It makes aluminium more reactive', 'It stops the cathode corroding', 'From over 2000 °C to about 950 °C.'],
      ['Why must the anodes be replaced?', 'Oxygen reacts with the carbon, forming CO₂', 'Aluminium coats them', 'They melt in the cryolite', 'They dissolve in the electrolyte', 'They burn away.'],
      ['What is made at the anode?', 'Oxygen', 'Aluminium', 'Hydrogen', 'Carbon', 'Aluminium forms at the cathode.'],
      ['Why is aluminium extraction expensive?', 'It uses a lot of energy to melt and electrolyse', 'Bauxite is very rare', 'Cryolite costs more than gold', 'It needs a platinum catalyst', 'Large electrical current.']
    ],
    'Electrolysis of solutions': [
      ['In sodium chloride solution, what forms at the cathode?', 'Hydrogen', 'Sodium', 'Chlorine', 'Oxygen', 'Sodium is more reactive than hydrogen.'],
      ['In copper sulfate solution, what forms at the anode?', 'Oxygen', 'Sulfur', 'Copper', 'Hydrogen', 'No halide ions present.'],
      ['When is a metal produced at the cathode in a solution?', 'When it is less reactive than hydrogen', 'When it is more reactive than hydrogen', 'Always', 'Never', 'E.g. copper.'],
      ['When is a halogen produced at the anode?', 'When halide ions are in the solution', 'Always', 'When the metal is reactive', 'When oxygen is present', 'Otherwise oxygen forms.'],
      ['Where do the H⁺ and OH⁻ ions in a solution come from?', 'Water ionising slightly', 'The electrodes', 'The air', 'The salt only', 'They can also be discharged.'],
      ['In sodium sulfate solution, what is produced?', 'Hydrogen and oxygen', 'Sodium and oxygen', 'Hydrogen and sulfur', 'Sodium and sulfur', 'Effectively water is electrolysed.']
    ],
    'Half equations': [
      ['What happens to ions at the cathode?', 'They gain electrons and are reduced', 'They lose electrons and are oxidised', 'They gain protons', 'They lose protons', 'Positive ions are reduced.'],
      ['Which half equation shows chlorine forming?', '2Cl⁻ → Cl₂ + 2e⁻', 'Cl₂ + 2e⁻ → 2Cl⁻', '2Cl⁺ → Cl₂ − 2e⁻', 'Cl⁻ → Cl + e⁺', 'Chloride ions lose electrons.'],
      ['Which half equation shows hydrogen forming?', '2H⁺ + 2e⁻ → H₂', '2H⁺ → H₂ + 2e⁻', 'H₂ → 2H⁺ + 2e⁻', 'H⁻ → H + e⁻', 'Hydrogen ions are reduced.'],
      ['What is oxidised at the anode?', 'Negative ions', 'Positive ions', 'Water molecules only', 'The cathode', 'They lose electrons.']
    ]
  });
  Q('cenergy', {
    'Exothermic and endothermic reactions': [
      ['What happens to the temperature of the surroundings in an exothermic reaction?', 'It rises', 'It falls', 'It stays the same', 'It rises then falls', 'Energy is transferred to the surroundings.'],
      ['Which is endothermic?', 'Thermal decomposition', 'Combustion', 'Neutralisation', 'Respiration', 'It takes in energy.'],
      ['Which is a use of an exothermic reaction?', 'Hand warmers', 'Instant cold packs', 'Photosynthesis', 'Freezing food', 'Also self-heating cans.'],
      ['Which is a use of an endothermic reaction?', 'Sports injury cold packs', 'Self-heating cans', 'Hand warmers', 'Bonfires', 'They take in energy and cool down.'],
      ['Citric acid reacts with sodium hydrogencarbonate. What happens to the temperature?', 'It falls', 'It rises', 'It stays the same', 'It rises sharply', 'An endothermic reaction.']
    ],
    'Reaction profiles': [
      ['What is activation energy?', 'The minimum energy particles need to react', 'The total energy released by a reaction', 'The energy stored in the products', 'The energy needed to melt the reactants', 'From reactants up to the peak.'],
      ['On an exothermic profile, where are the products?', 'Lower in energy than the reactants', 'Higher in energy than the reactants', 'At the same level as the reactants', 'At the peak', 'Energy has been released.'],
      ['How does a catalyst change a reaction profile?', 'Lowers the peak but not the overall energy change', 'Raises the peak and the overall energy change', 'Lowers the products only', 'Removes the peak altogether', 'Lower activation energy.'],
      ['On an endothermic profile, the overall energy change is…', 'Positive: products are higher than reactants', 'Negative: products are lower than reactants', 'Zero: products equal reactants', 'Equal to the activation energy', 'Energy taken in.']
    ],
    'Bond energies': [
      ['Is breaking bonds exothermic or endothermic?', 'Endothermic', 'Exothermic', 'Neither', 'Both', 'Energy must be supplied.'],
      ['Is making bonds exothermic or endothermic?', 'Exothermic', 'Endothermic', 'Neither', 'Both', 'Energy is released.'],
      ['How is the overall energy change worked out?', 'Energy to break bonds − energy released making bonds', 'Energy released making bonds − energy to break bonds', 'Energy to break bonds + energy released', 'Activation energy − bond energy', 'Negative = exothermic.'],
      ['Bonds broken: 2000 kJ/mol. Bonds made: 2500 kJ/mol. What is the energy change?', '−500 kJ/mol', '+500 kJ/mol', '+4500 kJ/mol', '−4500 kJ/mol', 'Exothermic overall.'],
      ['When is a reaction exothermic overall?', 'More energy is released making bonds than is used breaking them', 'More energy is used breaking bonds than is released', 'No bonds are broken', 'A catalyst is used', 'Net release.']
    ],
    'Cells and batteries': [
      ['What is a battery?', 'Two or more cells in series', 'A single cell with two electrodes', 'A cell with a fuel supply', 'A wire connecting two metals', 'Bigger voltage.'],
      ['What sets the voltage of a cell?', 'The type of electrodes and the electrolyte', 'The length of the wires', 'The size of the cell only', 'The temperature of the room', 'Different metals give different voltages.'],
      ['How can you get a bigger voltage from a simple cell?', 'Use metals further apart in the reactivity series', 'Use two of the same metal', 'Use a longer wire', 'Use distilled water as electrolyte', 'Bigger difference in reactivity.'],
      ['Why do non-rechargeable batteries stop working?', 'A reactant is used up', 'The electrolyte freezes', 'The electrodes swap', 'The voltage reverses', 'E.g. alkaline batteries.'],
      ['How is a rechargeable cell recharged?', 'An external current reverses the reactions', 'Adding more electrolyte', 'Replacing the electrodes', 'Heating it up', 'E.g. phone batteries.']
    ],
    'Fuel cells': [
      ['What is the only product of a hydrogen fuel cell?', 'Water', 'Carbon dioxide', 'Hydrogen peroxide', 'Oxygen', '2H₂ + O₂ → 2H₂O.'],
      ['Which is an advantage of hydrogen fuel cells?', 'No pollution at the point of use', 'Hydrogen is easy to store', 'They need recharging often', 'Hydrogen is always made renewably', 'Only water is produced.'],
      ['Which is a disadvantage of hydrogen fuel cells?', 'Hydrogen is flammable and hard to store', 'They produce carbon dioxide', 'They need recharging for hours', 'They contain toxic metals', 'Needs bulky high-pressure tanks.'],
      ['Why are fuel cells not completely “green”?', 'Hydrogen is often made from fossil fuels', 'They release CO₂ when used', 'They produce acid rain', 'They use petrol', 'Or using electricity from fossil fuels.'],
      ['(HT) At the negative electrode, what happens to hydrogen?', 'It is oxidised to H⁺ ions', 'It is reduced to H⁻ ions', 'It reacts with water', 'It turns into oxygen', '2H₂ → 4H⁺ + 4e⁻.']
    ]
  });
  Q('crate', {
    'Calculating rates': [
      ['What is the mean rate of reaction?', 'Quantity of product made ÷ time taken', 'Time taken ÷ quantity of product', 'Quantity of product × time taken', 'Mass of reactants − mass of products', 'Or reactant used ÷ time.'],
      ['50 cm³ of gas is made in 25 s. What is the mean rate?', '2 cm³/s', '1250 cm³/s', '0.5 cm³/s', '75 cm³/s', '50 ÷ 25.'],
      ['Where is a rate graph steepest?', 'At the start', 'At the end', 'In the middle', 'It is the same throughout', 'Most reactant particles at the start.'],
      ['(HT) How do you find the rate at a particular time?', 'Draw a tangent and find its gradient', 'Read the y-value', 'Divide total product by total time', 'Find the area under the graph', 'Gradient of the tangent.'],
      ['Why does a reaction slow down and stop?', 'Reactants are being used up', 'The catalyst runs out', 'The temperature rises', 'The products block the reaction', 'Fewer particles to collide.'],
      ['What are the units of rate when measuring gas volume?', 'cm³/s', 'g/s', 'mol/dm³', 'cm³', 'Volume per time.']
    ],
    'Factors affecting rate': [
      ['Which change does NOT increase the rate?', 'Using larger lumps of solid', 'Raising the temperature', 'Increasing the concentration', 'Adding a catalyst', 'Larger lumps have a smaller surface area.'],
      ['Why does powder react faster than lumps?', 'It has a larger surface area', 'It has more mass', 'It has a higher temperature', 'It contains a catalyst', 'More particles exposed.'],
      ['What does increasing gas pressure do to rate?', 'Increases it', 'Decreases it', 'No effect', 'Stops the reaction', 'More particles in the same volume.'],
      ['How can the effect of concentration on rate be measured?', 'Gas produced, or time for a solution to go cloudy', 'Change in colour of the flame', 'Mass of the catalyst', 'Temperature of the room', 'The required practical.']
    ],
    'Collision theory': [
      ['What must happen for particles to react?', 'They must collide with at least the activation energy', 'They must collide at the same speed and direction', 'They must be heated until they all have the same energy', 'They must be close together without colliding', 'Successful collisions.'],
      ['Why does higher concentration increase the rate?', 'More particles in the same volume, so more frequent collisions', 'Particles move faster, so collide with more energy each time', 'Each collision has more energy than the activation energy', 'The activation energy is lowered, so more collisions succeed', 'More collisions per second.'],
      ['Why does higher temperature increase the rate? (two reasons)', 'More frequent collisions and more with enough energy', 'Lower activation energy and larger surface area', 'More particles and less space', 'Bigger particles and slower movement', 'The energy effect is the bigger one.'],
      ['How does a catalyst increase the rate?', 'It lowers the activation energy', 'It increases the temperature', 'It increases the concentration', 'It gives particles more energy', 'More collisions are successful.'],
      ['What is a successful collision?', 'One with at least the activation energy', 'Any collision between particles', 'One that makes the products lighter', 'One between identical particles', 'It leads to a reaction.']
    ],
    'Catalysts': [
      ['What is a catalyst?', 'A substance that speeds up a reaction without being used up', 'A reactant that is used up first', 'A product that speeds up the reaction', 'A substance that stops a reaction', 'It is not in the equation.'],
      ['How does a catalyst work?', 'It provides a pathway with lower activation energy', 'It gives the particles extra energy', 'It increases the concentration', 'It raises the temperature', 'Different route.'],
      ['Which catalyst decomposes hydrogen peroxide?', 'Manganese(IV) oxide', 'Iron', 'Nickel', 'Platinum', 'Iron is used in the Haber process.'],
      ['What are enzymes?', 'Biological catalysts', 'Synthetic catalysts', 'Inhibitors', 'Reactants', 'Proteins.'],
      ['Why isn’t a catalyst written as a reactant?', 'It is not used up', 'It is too small', 'It is always a gas', 'It is a product', 'It may appear above the arrow.']
    ]
  });
  Q('corg', {
    'Crude oil and alkanes': [
      ['What is a hydrocarbon?', 'A compound of hydrogen and carbon only', 'A compound of hydrogen, carbon and oxygen', 'A mixture of hydrogen and carbon atoms', 'Any compound found in crude oil', 'Alkanes and alkenes are hydrocarbons.'],
      ['What is the general formula of the alkanes?', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ', 'Alkenes are CₙH₂ₙ.'],
      ['What is the formula of propane?', 'C₃H₈', 'C₃H₆', 'C₂H₆', 'C₄H₁₀', 'n = 3: 2 × 3 + 2 = 8.'],
      ['Why are alkanes described as saturated?', 'They have only single C–C bonds', 'They contain a C=C double bond', 'They dissolve fully in water', 'They contain oxygen', 'No more hydrogen can be added.'],
      ['What is crude oil formed from?', 'Ancient biomass, mainly plankton', 'Volcanic rock', 'Dead trees from recent years', 'Sea salt', 'Buried in mud over millions of years.'],
      ['What is a homologous series?', 'A family with the same general formula and similar reactions', 'Molecules with the same number of carbon atoms', 'A group of isotopes of carbon', 'All the fractions of crude oil', 'E.g. alkanes, alkenes, alcohols.'],
      ['Why is crude oil called a finite resource?', 'It is used much faster than it forms', 'It forms every year', 'It can be recycled forever', 'It is made in factories', 'It will run out.']
    ],
    'Fractional distillation': [
      ['What is a fraction?', 'Hydrocarbons with similar numbers of carbon atoms', 'A single pure hydrocarbon', 'A mixture of crude oil and water', 'A part of the fractionating column', 'They have similar boiling points.'],
      ['Where is the fractionating column hottest?', 'At the bottom', 'At the top', 'In the middle', 'It is the same throughout', 'Hot at the bottom, cool at the top.'],
      ['Where do small molecules with low boiling points collect?', 'At the top', 'At the bottom', 'In the middle', 'They stay as liquid at the start', 'E.g. refinery gases.'],
      ['Which fraction comes out at the bottom?', 'Bitumen (residue)', 'Refinery gases', 'Petrol', 'Kerosene', 'Large molecules, high boiling points.'],
      ['How does fractional distillation separate crude oil?', 'Fractions condense at different temperatures', 'Fractions react with a catalyst', 'Fractions dissolve in water', 'Fractions are filtered out', 'By boiling point.'],
      ['Which fraction is used as aircraft fuel?', 'Kerosene', 'Bitumen', 'Diesel oil', 'LPG', 'Petrol is for cars.']
    ],
    'Properties of hydrocarbons': [
      ['As hydrocarbon chain length increases, what happens to viscosity?', 'It increases', 'It decreases', 'It stays the same', 'It falls to zero', 'Longer chains are thicker.'],
      ['As chain length increases, what happens to flammability?', 'It decreases', 'It increases', 'It stays the same', 'It doubles', 'Long chains are harder to ignite.'],
      ['What are the products of complete combustion of a hydrocarbon?', 'Carbon dioxide and water', 'Carbon monoxide and water', 'Carbon and hydrogen', 'Carbon dioxide and hydrogen', 'With plenty of oxygen.'],
      ['What can incomplete combustion produce?', 'Carbon monoxide and soot', 'Only carbon dioxide', 'Hydrogen and oxygen', 'Sulfur dioxide only', 'In limited oxygen.'],
      ['Why do short-chain hydrocarbons make good fuels?', 'They ignite easily and burn cleanly', 'They are very viscous', 'They have high boiling points', 'They don’t burn', 'They also flow easily.'],
      ['Balance: CH₄ + O₂ → CO₂ + H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄ + O₂ → CO₂ + 2H₂O', '2CH₄ + O₂ → 2CO₂ + H₂O', 'CH₄ + 3O₂ → CO₂ + 2H₂O', 'Four O atoms each side.']
    ],
    'Cracking': [
      ['What is cracking?', 'Breaking long hydrocarbons into shorter, more useful ones', 'Joining short hydrocarbons into polymers', 'Separating crude oil by boiling point', 'Burning hydrocarbons in oxygen', 'A thermal decomposition.'],
      ['What are the products of cracking?', 'Shorter alkanes and alkenes', 'Only long alkanes', 'Carbon dioxide and water', 'Alcohols and acids', 'Alkenes make polymers.'],
      ['Why is cracking needed?', 'Demand for short-chain fuels is higher than supply', 'Long chains burn too easily', 'It removes sulfur from fuels', 'It makes crude oil renewable', 'Also to make alkenes.'],
      ['What is the test for an alkene?', 'Bromine water turns from orange to colourless', 'Bromine water turns from colourless to orange', 'Limewater turns milky when the gas is bubbled', 'A glowing splint relights in the gas given off', 'Alkanes leave it orange.'],
      ['What is catalytic cracking?', 'Passing hot hydrocarbon vapour over a hot catalyst', 'Mixing vapour with steam at very high temperature', 'Heating crude oil in a column', 'Adding bromine to alkenes', 'Steam cracking uses steam.'],
      ['C₁₀H₂₂ → C₈H₁₈ + ?', 'C₂H₄', 'C₂H₆', 'CH₄', 'C₂H₂', 'Balance the atoms: ethene.']
    ]
  });
  Q('corg', {
    'Alkenes': [
      ['What functional group do alkenes have?', 'A C=C double bond', 'An –OH group', 'A –COOH group', 'Only C–C single bonds', 'It decides how they react.'],
      ['What is the general formula of alkenes?', 'CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₊₁OH', 'CₙHₙ', 'Two fewer H than the alkane.'],
      ['What is the formula of ethene?', 'C₂H₄', 'C₂H₆', 'CH₄', 'C₃H₆', 'The simplest alkene.'],
      ['Why are alkenes unsaturated?', 'They have a C=C bond, so atoms can be added', 'They contain oxygen', 'They dissolve in water', 'They have single bonds only', 'Addition reactions.'],
      ['Why do alkenes burn with a smoky flame?', 'They undergo incomplete combustion', 'They contain sulfur', 'They burn too fast', 'They contain oxygen', 'Sooty yellow flame.']
    ],
    'Reactions of alkenes': [
      ['What is made when ethene reacts with hydrogen?', 'Ethane', 'Ethanol', 'Poly(ethene)', 'Ethanoic acid', 'Using a nickel catalyst.'],
      ['What is made when ethene reacts with steam?', 'Ethanol', 'Ethane', 'Ethanoic acid', 'Ethyl ethanoate', 'Using a catalyst at high temperature.'],
      ['What type of reaction do alkenes have with halogens?', 'Addition', 'Displacement', 'Substitution', 'Neutralisation', 'The double bond opens.'],
      ['What is made when ethene reacts with bromine?', '1,2-dibromoethane', 'Bromoethene', 'Ethanol', 'Hydrogen bromide', 'Bromine adds across the double bond.'],
      ['Which catalyst is used to add hydrogen to alkenes?', 'Nickel', 'Iron', 'Platinum', 'Manganese(IV) oxide', 'At about 150 °C.']
    ],
    'Alcohols': [
      ['What functional group do alcohols have?', '–OH', '–COOH', 'C=C', '–NH₂', 'Hydroxyl.'],
      ['What is the formula of ethanol?', 'C₂H₅OH', 'CH₃OH', 'C₂H₄', 'CH₃COOH', 'Two carbons.'],
      ['What is made when an alcohol is oxidised?', 'A carboxylic acid', 'An alkene', 'An ester', 'An alkane', 'E.g. ethanol → ethanoic acid.'],
      ['What happens when sodium is added to an alcohol?', 'It fizzes, producing hydrogen', 'Nothing', 'It explodes violently', 'It produces oxygen', 'Slower than with water.'],
      ['At what temperature does fermentation work best?', 'About 30 °C', 'About 100 °C', 'About 0 °C', 'About 60 °C', 'Yeast enzymes; anaerobic conditions.'],
      ['Which is a use of alcohols?', 'Fuels and solvents', 'Fertilisers', 'Building materials', 'Lubricants only', 'Ethanol is in alcoholic drinks.']
    ],
    'Carboxylic acids': [
      ['What functional group do carboxylic acids have?', '–COOH', '–OH', 'C=C', '–COO–', 'Carboxyl.'],
      ['What is made when ethanoic acid reacts with sodium carbonate?', 'Sodium ethanoate, water and CO₂', 'Sodium ethanoate and hydrogen', 'Ethanol and sodium hydroxide', 'An ester and water', 'Salts are -anoates.'],
      ['What is made when an alcohol reacts with a carboxylic acid?', 'An ester and water', 'A salt and hydrogen', 'An alkene and water', 'A polymer only', 'Acid catalyst.'],
      ['What are esters like?', 'Volatile and fruity-smelling', 'Solid and odourless', 'Strongly acidic', 'Very reactive metals', 'Used in perfumes and flavourings.'],
      ['(HT) Why are carboxylic acids weak acids?', 'They only partially ionise in water', 'They have a low concentration', 'They have no hydrogen', 'They are insoluble', 'Higher pH than strong acids of the same concentration.'],
      ['What ester is made from ethanol and ethanoic acid?', 'Ethyl ethanoate', 'Methyl ethanoate', 'Ethyl methanoate', 'Ethanoic ethanol', 'Alcohol part first.']
    ],
    'Addition polymerisation': [
      ['What is a monomer?', 'A small molecule that joins with others to make a polymer', 'A long chain made from many repeating units joined', 'A small molecule released when a polymer is made', 'A bond that holds two separate polymer chains together', 'E.g. ethene.'],
      ['How many products are made in addition polymerisation?', 'One: the polymer', 'Two: the polymer and water', 'Three', 'None', 'No other molecule forms.'],
      ['Which monomer makes poly(propene)?', 'Propene', 'Propane', 'Ethene', 'Propanol', 'Alkenes are monomers.'],
      ['What happens to the C=C bond in addition polymerisation?', 'It opens to link with other monomers', 'It stays the same', 'It becomes a triple bond', 'It forms water', 'The repeating unit has single bonds.'],
      ['How do the repeating unit and monomer compare in addition polymers?', 'Same atoms', 'Fewer atoms in the repeating unit', 'More atoms in the repeating unit', 'Different elements', 'Nothing is lost.']
    ],
    'Condensation polymerisation': [
      ['How many functional groups does each monomer in condensation polymerisation have?', 'Two', 'One', 'None', 'Four', 'One at each end.'],
      ['What small molecule is usually made in condensation polymerisation?', 'Water', 'Hydrogen', 'Carbon dioxide', 'Oxygen', 'Two products.'],
      ['Which monomers make a polyester?', 'A diol and a dicarboxylic acid', 'Two alkenes', 'An alcohol and an alkane', 'Amino acids only', 'Ester links form.'],
      ['How does condensation polymerisation differ from addition?', 'It forms a small molecule as well as the polymer', 'It needs monomers with a C=C double bond', 'It makes only the polymer and nothing else', 'It joins monomers without any functional groups', 'E.g. water is lost.']
    ],
    'Amino acids and proteins': [
      ['Which two functional groups does an amino acid have?', 'Amine (–NH₂) and carboxyl (–COOH)', 'Hydroxyl (–OH) and carboxyl (–COOH)', 'Two hydroxyl groups', 'A C=C bond and –OH', 'They join by condensation.'],
      ['What is the simplest amino acid?', 'Glycine', 'Glucose', 'Glycerol', 'Ethanol', 'H₂NCH₂COOH.'],
      ['What do amino acids form when they join?', 'Polypeptides', 'Polyesters', 'Starch', 'Nucleotides', 'Proteins are polypeptide chains.'],
      ['What decides a protein’s shape and function?', 'The order of amino acids', 'The number of water molecules', 'The type of sugar', 'The temperature only', 'Different sequences, different proteins.']
    ],
    'DNA and natural polymers': [
      ['What are the monomers of DNA?', 'Nucleotides', 'Amino acids', 'Glucose', 'Fatty acids', 'Four different nucleotides.'],
      ['Starch is a polymer of what?', 'Glucose', 'Amino acids', 'Nucleotides', 'Ethene', 'Cellulose is too.'],
      ['What is the structure of DNA?', 'Two polymer chains in a double helix', 'A single straight chain', 'A ring of glucose units', 'A branched protein', 'It encodes genetic instructions.'],
      ['Which natural polymer makes plant cell walls?', 'Cellulose', 'Starch', 'Protein', 'DNA', 'A polymer of glucose.']
    ]
  });
  Q('canal', {
    'Pure substances': [
      ['What does “pure” mean in chemistry?', 'A single element or compound', 'Something with nothing added to it', 'A natural substance', 'A substance with no water', 'Everyday “pure” means something else.'],
      ['How does a pure substance melt?', 'At a sharp, specific temperature', 'Over a range of temperatures', 'Never', 'At room temperature', 'Impure substances melt over a range.'],
      ['How do impurities affect melting point?', 'Lower it and spread it over a range', 'Raise it to a sharp point', 'Have no effect', 'Make it exactly 0 °C', 'Impurities raise boiling point.'],
      ['How can you test if water is pure?', 'Check it boils at exactly 100 °C', 'Check it is clear', 'Check it has no smell', 'Check it is cold', 'Compare with the known value.']
    ],
    'Formulations': [
      ['What is a formulation?', 'A mixture designed as a useful product', 'A pure single compound', 'An impure substance', 'A chemical equation', 'Each component has a job.'],
      ['Which is a formulation?', 'Paint', 'Pure water', 'Oxygen gas', 'Sodium', 'Also medicines, fuels, alloys, fertilisers.'],
      ['How are formulations made?', 'Mixing components in measured quantities', 'Boiling a pure substance', 'Reacting an acid with a metal', 'Electrolysing a solution', 'Precise amounts.']
    ],
    'Chromatography': [
      ['What is the stationary phase in paper chromatography?', 'The paper', 'The solvent', 'The ink', 'The beaker', 'It doesn’t move.'],
      ['What is the Rf value?', 'Distance moved by substance ÷ distance moved by solvent', 'Distance moved by solvent ÷ distance moved by substance', 'Distance moved by substance × solvent', 'Number of spots ÷ distance', 'Always less than 1.'],
      ['A spot moves 3 cm; the solvent moves 6 cm. What is the Rf?', '0.5', '2', '3', '18', '3 ÷ 6.'],
      ['How does a pure substance appear on a chromatogram?', 'As a single spot', 'As several spots', 'As no spots', 'As a smear', 'In every solvent.'],
      ['Why is the start line drawn in pencil?', 'Pencil won’t dissolve and move with the solvent', 'Pencil is easier to see', 'Ink is toxic', 'Pencil absorbs the solvent', 'Ink would separate too.'],
      ['Why do substances travel different distances?', 'Different attraction to the paper and solvent', 'They have different colours, so absorb light', 'Heavier substances always travel further up', 'They are added at different heights on the line', 'Balance between phases.']
    ],
    'Tests for gases': [
      ['What is the test for oxygen?', 'A glowing splint relights', 'A lit splint gives a squeaky pop', 'Limewater turns milky', 'Damp litmus is bleached', 'Oxygen supports burning.'],
      ['What is the test for carbon dioxide?', 'Limewater turns milky (cloudy)', 'A glowing splint relights', 'A lit splint pops', 'Litmus turns blue', 'Limewater is calcium hydroxide solution.'],
      ['What is the test for chlorine?', 'Damp litmus paper is bleached', 'Limewater turns milky', 'A glowing splint relights', 'A lit splint pops', 'It may turn red first.'],
      ['What is the test for hydrogen?', 'A burning splint gives a squeaky pop', 'A glowing splint relights', 'Damp litmus is bleached', 'Limewater turns milky', 'Hydrogen burns rapidly.']
    ],
    'Flame tests': [
      ['What colour flame do lithium ions give?', 'Crimson', 'Yellow', 'Lilac', 'Green', 'Li⁺ crimson.'],
      ['What colour flame do potassium ions give?', 'Lilac', 'Crimson', 'Orange-red', 'Yellow', 'K⁺ lilac.'],
      ['What colour flame do copper ions give?', 'Green', 'Blue', 'Lilac', 'Crimson', 'Cu²⁺ green.'],
      ['What colour flame do calcium ions give?', 'Orange-red', 'Yellow', 'Green', 'Lilac', 'Ca²⁺ orange-red.'],
      ['What colour flame do sodium ions give?', 'Yellow', 'Lilac', 'Crimson', 'Green', 'Na⁺ yellow.'],
      ['What is a limitation of flame tests?', 'Some colours are masked in a mixture of ions', 'They only work for non-metals', 'They need an electric current', 'They destroy the sample', 'E.g. sodium’s yellow hides others.']
    ],
    'Metal hydroxides': [
      ['What colour precipitate do copper(II) ions give with sodium hydroxide?', 'Blue', 'Green', 'Brown', 'White', 'Cu²⁺ blue.'],
      ['What colour precipitate do iron(II) ions give?', 'Green', 'Brown', 'Blue', 'White', 'Fe²⁺ green; Fe³⁺ brown.'],
      ['What colour precipitate do iron(III) ions give?', 'Brown', 'Green', 'Blue', 'White', 'Fe³⁺ brown.'],
      ['Which ion gives a white precipitate that dissolves in excess sodium hydroxide?', 'Aluminium', 'Calcium', 'Magnesium', 'Copper(II)', 'Ca²⁺ and Mg²⁺ stay.'],
      ['How can you tell Ca²⁺ from Mg²⁺?', 'Use a flame test', 'Add excess sodium hydroxide', 'Add silver nitrate', 'Add limewater', 'Calcium gives orange-red; magnesium none.'],
      ['What is a precipitate?', 'An insoluble solid formed when two solutions react', 'A gas given off in a reaction', 'A coloured flame', 'A soluble salt', 'It makes the mixture cloudy.']
    ]
  });
  Q('canal', {
    'Testing for negative ions': [
      ['What precipitate do chloride ions give with silver nitrate?', 'White', 'Cream', 'Yellow', 'Blue', 'Silver chloride.'],
      ['What precipitate do iodide ions give with silver nitrate?', 'Yellow', 'White', 'Cream', 'Brown', 'Silver iodide.'],
      ['What precipitate do bromide ions give with silver nitrate?', 'Cream', 'White', 'Yellow', 'Green', 'Silver bromide.'],
      ['What is the test for sulfate ions?', 'Add HCl then barium chloride: white precipitate', 'Add nitric acid then silver nitrate: white precipitate', 'Add acid: gas turns limewater milky', 'Add sodium hydroxide: blue precipitate', 'Barium sulfate.'],
      ['How do you test for carbonate ions?', 'Add acid; the gas turns limewater milky', 'Add silver nitrate; a white precipitate forms', 'Do a flame test', 'Add barium chloride', 'CO₂ is given off.'],
      ['Why is acid added before testing for halides or sulfates?', 'To remove carbonate ions, which would also give a precipitate', 'To make the precipitate form faster and in larger amounts', 'To dissolve the metal ions so they don’t interfere', 'To change the colour of the precipitate so it shows clearly', 'Avoids a false positive.']
    ],
    'Instrumental methods': [
      ['Which is an advantage of instrumental methods?', 'Accurate, sensitive and rapid', 'Cheap and needs no training', 'Works without electricity', 'Gives colour changes you can see', 'Detects tiny amounts.'],
      ['What does flame emission spectroscopy produce?', 'A line spectrum', 'A coloured precipitate', 'A chromatogram', 'A gas', 'Each metal ion gives its own pattern.'],
      ['How is a metal ion identified by flame emission spectroscopy?', 'Comparing its spectrum with reference spectra', 'Measuring the mass of the sample', 'Adding sodium hydroxide', 'Counting the spots', 'Pattern matching.'],
      ['What shows the concentration of an ion in flame emission spectroscopy?', 'The intensity of the lines', 'The colour of the flame', 'The number of lines', 'The temperature of the flame', 'Brighter = more concentrated.']
    ]
  });
  Q('catmo', {
    'Today’s atmosphere': [
      ['What fraction of today’s atmosphere is nitrogen?', 'About four-fifths', 'About one-fifth', 'About half', 'About 1%', 'About 78%.'],
      ['What percentage of the atmosphere is oxygen?', 'About 21%', 'About 78%', 'About 0.04%', 'About 50%', 'About one-fifth.'],
      ['What percentage of the atmosphere is carbon dioxide?', 'About 0.04%', 'About 4%', 'About 21%', 'About 0.9%', 'Argon is about 0.9%.'],
      ['How long has the atmosphere had roughly today’s composition?', 'About 200 million years', 'About 4.6 billion years', 'About 10 000 years', 'About 2 million years', 'It has been stable.']
    ],
    'The early atmosphere': [
      ['What was the early atmosphere mainly?', 'Carbon dioxide', 'Oxygen', 'Nitrogen', 'Argon', 'Like Mars and Venus today.'],
      ['Where did the early atmosphere come from?', 'Volcanic activity', 'Photosynthesis', 'Burning fossil fuels', 'The Sun', 'Intense in the first billion years.'],
      ['How were the oceans formed?', 'Water vapour condensed as the Earth cooled', 'Ice melted from comets', 'Rain from photosynthesis', 'Volcanoes erupted water', 'Then CO₂ dissolved in them.'],
      ['Why is evidence about the early atmosphere limited?', 'It was so long ago (about 4.6 billion years)', 'Nobody has studied it', 'Rocks don’t form', 'The atmosphere has never changed', 'Theories change as evidence emerges.']
    ],
    'How oxygen increased': [
      ['What produced the oxygen in the atmosphere?', 'Photosynthesis by algae and plants', 'Volcanic eruptions', 'Respiration by animals', 'Dissolving in oceans', 'Algae started about 2.7 billion years ago.'],
      ['When did algae first produce oxygen?', 'About 2.7 billion years ago', 'About 200 million years ago', 'About 4.6 billion years ago', 'About 10 million years ago', 'Then plants evolved.'],
      ['What did rising oxygen allow?', 'Animals to evolve', 'Volcanoes to erupt', 'Oceans to form', 'Carbon dioxide to rise', 'Enough oxygen for respiration.']
    ],
    'How carbon dioxide decreased': [
      ['How did the oceans reduce CO₂?', 'CO₂ dissolved and formed carbonate precipitates', 'Oceans released CO₂ as oxygen', 'Oceans froze, trapping CO₂', 'Oceans boiled away CO₂', 'Forming sediments.'],
      ['What is limestone formed from?', 'Shells and skeletons of marine organisms', 'Ancient plants buried under mud', 'Plankton buried in the sea floor', 'Volcanic ash cooled by sea water', 'Calcium carbonate.'],
      ['What were coal deposits formed from?', 'Plants', 'Plankton', 'Shells', 'Volcanic rock', 'Crude oil and gas came from plankton.'],
      ['Where is the carbon removed from the early atmosphere now stored?', 'Fossil fuels and sedimentary rocks', 'The Sun', 'The upper atmosphere', 'Living animals only', 'Locked up.']
    ],
    'Greenhouse gases': [
      ['Which are greenhouse gases?', 'Carbon dioxide, methane and water vapour', 'Nitrogen, oxygen and argon', 'Oxygen, hydrogen and helium', 'Nitrogen, methane and argon', 'They trap heat.'],
      ['Which radiation do greenhouse gases absorb?', 'Long-wavelength infrared from the Earth', 'Short-wavelength light from the Sun', 'Ultraviolet from the Sun', 'Gamma rays from space', 'Then re-emit it.'],
      ['Why are greenhouse gases needed?', 'They keep Earth warm enough for life', 'They make oxygen', 'They protect against UV', 'They cause rain', 'Without them it would be too cold.'],
      ['Which activity increases methane?', 'Cattle farming', 'Planting trees', 'Using solar power', 'Recycling', 'Also rice fields and landfill.'],
      ['How does deforestation increase CO₂?', 'Fewer trees remove CO₂ by photosynthesis', 'Trees release methane', 'Bare soil releases oxygen', 'It adds water vapour', 'Plus burning releases CO₂.']
    ],
    'Climate change': [
      ['Which is a likely effect of global climate change?', 'Rising sea levels', 'Fewer storms', 'More oxygen in the air', 'Thicker ozone layer', 'Ice melts and water expands.'],
      ['How can climate change affect wildlife?', 'Changes to species’ distribution', 'All species grow larger', 'All species migrate south', 'It has no effect', 'Some may become extinct.'],
      ['How can climate change affect food production?', 'Changes in food-producing capacity of some regions', 'All crops grow faster everywhere', 'No crops are affected', 'It removes pests', 'Rainfall and temperature change.']
    ],
    'Carbon footprint': [
      ['What is a carbon footprint?', 'Total greenhouse gases emitted over a product’s or activity’s life cycle', 'The total carbon dioxide breathed out by one person over their life', 'The mass of carbon stored in a fuel before it is burned', 'The amount of carbon absorbed by forests in one country each year', 'Over the full life cycle.'],
      ['What does carbon neutral mean?', 'No net CO₂ is added', 'No carbon is used at all', 'Only CO₂ is released', 'The carbon is recycled into oil', 'E.g. biofuels in theory.'],
      ['What is carbon capture and storage?', 'Collecting CO₂ from power stations and storing it underground', 'Planting forests to absorb CO₂ from the air by photosynthesis', 'Turning CO₂ from power stations into oxygen using catalysts', 'Storing fossil fuels underground so they can’t be burned', 'Stored in rocks.'],
      ['Why is reducing carbon footprints difficult?', 'Economic costs and reluctance to change lifestyles', 'Scientists can’t measure CO₂ in the atmosphere', 'There are no alternatives to fossil fuels at all', 'CO₂ is removed naturally faster than it is made', 'Also lack of international agreement.']
    ],
    'Atmospheric pollutants': [
      ['What causes carbon monoxide?', 'Incomplete combustion', 'Complete combustion', 'Sulfur in fuels', 'Lightning', 'It is toxic and odourless.'],
      ['Why is carbon monoxide dangerous?', 'It stops blood carrying oxygen', 'It causes acid rain', 'It causes global dimming', 'It damages the ozone layer', 'Toxic, colourless, odourless.'],
      ['What causes sulfur dioxide pollution?', 'Sulfur impurities in fuels', 'Incomplete combustion of methane', 'Nitrogen reacting with oxygen', 'Cattle farming', 'It causes acid rain.'],
      ['What is global dimming?', 'Particulates reflect sunlight, so less reaches the ground', 'The Sun releasing less energy as it ages over time', 'Clouds of carbon dioxide blocking out sunlight', 'The ozone layer absorbing more visible light', 'Caused by soot.'],
      ['How are oxides of nitrogen formed?', 'Nitrogen and oxygen react at high temperatures in engines', 'Incomplete combustion of carbon-based fuels in limited oxygen', 'Sulfur impurities in fuels reacting with oxygen when burned', 'Fertilisers releasing nitrogen gas from the soil into the air', 'They cause acid rain and breathing problems.'],
      ['Which is an effect of acid rain?', 'Damages limestone buildings and kills trees', 'Makes lakes more alkaline', 'Increases crop yields', 'Thickens the ozone layer', 'Lakes become acidic.']
    ]
  });
  Q('cres', {
    'Using the Earth’s resources': [
      ['What is a finite resource?', 'One that will run out, e.g. crude oil', 'One replaced as fast as it is used', 'One made in a laboratory', 'One found only in the sea', 'Metal ores are finite too.'],
      ['What is a renewable resource?', 'One replaced as fast as it is used, e.g. timber', 'One that will run out, e.g. natural gas', 'One that can be recycled only once', 'One mined from the ground', 'Timber can be replanted.'],
      ['What is sustainable development?', 'Meeting current needs without harming future generations’ needs', 'Using as many resources as possible now', 'Only using renewable energy', 'Stopping all industry', 'Chemistry helps by improving processes.'],
      ['What are synthetic products used for?', 'Replacing or supplementing natural products', 'Replacing all metals with plastics', 'Making natural products renewable', 'Producing crude oil more quickly', 'E.g. synthetic fibres replace wool.']
    ],
    'Potable water': [
      ['What is potable water?', 'Water that is safe to drink', 'Pure water with nothing dissolved', 'Sea water', 'Distilled water only', 'Not chemically pure.'],
      ['Why is potable water not pure?', 'It contains dissolved substances at safe levels', 'It has microbes in it at safe levels', 'It has been sterilised with chlorine', 'It contains more than one isotope of oxygen', 'Pure means one substance.'],
      ['What is the order of treating fresh water in the UK?', 'Choose source, filter, sterilise', 'Sterilise, filter, choose source', 'Filter, distil, sterilise', 'Desalinate, filter, sterilise', 'Filter beds remove solids.'],
      ['Which can be used to sterilise water?', 'Chlorine, ozone or UV light', 'Sodium chloride', 'Carbon dioxide', 'Filter beds', 'Kills microbes.'],
      ['Why is desalination rarely used in the UK?', 'It needs lots of energy, so is expensive', 'It makes water unsafe', 'It is illegal', 'It is too slow to start', 'UK has plenty of fresh rain water.'],
      ['Which methods are used for desalination?', 'Distillation or reverse osmosis', 'Filtration and chlorination', 'Fractional distillation and cracking', 'Electrolysis and filtering', 'Removes dissolved salts.']
    ],
    'Waste water treatment': [
      ['What is the first stage of sewage treatment?', 'Screening and grit removal', 'Sedimentation', 'Anaerobic digestion', 'Aerobic treatment', 'Removes large objects.'],
      ['What happens in sedimentation?', 'Heavy solids settle as sludge, leaving effluent', 'Bacteria digest the sludge', 'Chlorine kills microbes', 'Water is distilled', 'Two parts form.'],
      ['How is sewage sludge treated?', 'Anaerobic digestion', 'Aerobic biological treatment', 'Distillation', 'Chlorination', 'Makes biogas.'],
      ['How is effluent treated?', 'Aerobic biological treatment', 'Anaerobic digestion', 'Reverse osmosis', 'Burning', 'Air is pumped in.'],
      ['What useful product comes from anaerobic digestion of sludge?', 'Biogas (methane)', 'Hydrogen', 'Chlorine', 'Ethanol', 'Digested waste can be fertiliser.']
    ],
    'Alternative methods of extracting metals': [
      ['What is phytomining?', 'Plants absorb metal compounds; they are burned and the ash processed', 'Bacteria release metal compounds into a solution', 'Electrolysis of metal ores', 'Heating ores with carbon', 'Ash contains the metal compound.'],
      ['What is bioleaching?', 'Bacteria produce leachate solutions containing metal compounds', 'Plants absorb metal compounds from soil and are then burned', 'Electrolysis of low-grade copper ore using graphite electrodes', 'Heating low-grade ores with carbon in a blast furnace', 'Leachate can be toxic.'],
      ['Why are these methods used for copper?', 'High-grade copper ores are running out', 'They are faster than smelting', 'Copper cannot be extracted otherwise', 'They make purer copper than electrolysis', 'Low-grade ores.'],
      ['How is copper obtained from the compounds made?', 'Displacement with scrap iron or electrolysis', 'Heating the compounds with oxygen gas', 'Filtering the leachate through charcoal', 'Dissolving the compounds in pure water', 'Iron is more reactive.'],
      ['What is a disadvantage of phytomining and bioleaching?', 'They are slow', 'They need high-grade ores', 'They damage more land than mining', 'They use huge amounts of energy', 'But less waste rock.']
    ],
    'Life cycle assessment': [
      ['What does a life cycle assessment measure?', 'Environmental impact at each stage of a product’s life', 'The total cost of making, selling and recycling a product', 'How long a product lasts before it needs replacing', 'How much profit a product makes over its whole lifetime', 'From raw materials to disposal.'],
      ['Which is the first stage of an LCA?', 'Extracting and processing raw materials', 'Manufacturing and packaging', 'Use during its lifetime', 'Disposal', 'Then making, using, disposing.'],
      ['Which is hard to measure in an LCA?', 'The effects of pollutants', 'The amount of energy used', 'The amount of water used', 'The mass of waste', 'Needs value judgements.'],
      ['How can LCAs be misused?', 'Selective or shortened LCAs support claims in adverts', 'By including every stage', 'By measuring energy accurately', 'By using scientific data', 'Bias.'],
      ['Why might a plastic bag score better than a paper bag in an LCA?', 'Less energy and water used to make it', 'It is biodegradable', 'It is made from a renewable resource', 'It cannot be reused', 'Paper bags need more energy.']
    ],
    'Reducing the use of resources': [
      ['How does recycling help?', 'It reduces use of limited resources and energy', 'It always costs nothing', 'It creates more waste', 'It makes resources renewable', 'And less mining or quarrying.'],
      ['How is glass recycled?', 'Crushed, melted and made into new glass products', 'Washed, sterilised and refilled as bottles', 'Burned in incinerators to release energy', 'Dissolved in acid and evaporated to get sand', 'Reusing is washing bottles.'],
      ['How are metals recycled?', 'Melted and recast into new products', 'Dissolved in acid', 'Ground into powder and buried', 'Electrolysed from ores', 'Needs less energy than extraction.'],
      ['Why does mining damage the environment?', 'It destroys habitats and produces waste and pollution', 'It removes oxygen from the air above the mine', 'It makes the soil too fertile for native plants', 'It releases radiation from all the rock it digs up', 'Plus energy use.']
    ],
    'Corrosion': [
      ['What does rusting need?', 'Both air (oxygen) and water', 'Only water', 'Only air', 'Salt and heat', 'Iron corrosion.'],
      ['How does sacrificial protection work?', 'A more reactive metal corrodes instead of the iron', 'A less reactive metal coats the iron', 'Paint keeps out air and water', 'Oil absorbs water', 'E.g. zinc or magnesium.'],
      ['What is galvanising?', 'Coating iron with zinc', 'Coating iron with paint', 'Coating iron with tin', 'Mixing iron with carbon', 'Barrier and sacrificial protection.'],
      ['Why doesn’t aluminium corrode much?', 'A thin oxide layer protects it', 'It is unreactive', 'It is coated with zinc', 'It is too soft to react', 'The layer forms naturally.'],
      ['Which is a barrier method?', 'Painting', 'Attaching zinc blocks', 'Adding magnesium', 'Galvanising only', 'Keeps out air and water.']
    ],
    'Alloys as useful materials': [
      ['What is bronze made of?', 'Copper and tin', 'Copper and zinc', 'Iron and carbon', 'Gold and silver', 'Used for statues.'],
      ['What is brass made of?', 'Copper and zinc', 'Copper and tin', 'Iron and chromium', 'Aluminium and copper', 'Gold-coloured.'],
      ['What percentage gold is 18 carat?', '75%', '18%', '50%', '100%', '18 ÷ 24 = 0.75.'],
      ['Why are metals alloyed?', 'To make them harder', 'To make them softer', 'To make them more reactive', 'To lower their density only', 'Different-sized atoms stop layers sliding.'],
      ['Which steel is used for car bodies?', 'Low carbon steel', 'High carbon steel', 'Stainless steel', 'Pure iron', 'Softer, easily shaped.'],
      ['What does stainless steel contain?', 'Chromium and nickel', 'Copper and tin', 'Zinc and lead', 'Only carbon', 'Resists corrosion.']
    ],
    'Ceramics, polymers and composites': [
      ['How is soda-lime glass made?', 'Heating sand, sodium carbonate and limestone', 'Heating sand and boron trioxide', 'Shaping wet clay and heating it', 'Polymerising ethene', 'Most everyday glass.'],
      ['Why is borosilicate glass used in labs?', 'It melts at a higher temperature', 'It is cheaper', 'It is softer', 'It conducts electricity', 'Withstands heating.'],
      ['How do thermosetting polymers differ from thermosoftening?', 'They have cross-links and don’t melt', 'They melt when heated', 'They have no cross-links', 'They are made from metals', 'Thermosoftening can be remoulded.'],
      ['What is a composite?', 'A matrix binding fibres or fragments of another material', 'A mixture of two or more metals melted together', 'A polymer with cross-links between its chains', 'A ceramic made by heating wet clay in a kiln', 'E.g. fibreglass, concrete.'],
      ['How are LD and HD poly(ethene) different?', 'Made with different catalysts and conditions', 'Made from different monomers', 'One contains chlorine', 'One is a natural polymer', 'Both from ethene.']
    ],
    'The Haber process': [
      ['What does the Haber process make?', 'Ammonia', 'Nitric acid', 'Sulfuric acid', 'Ammonium nitrate', 'For fertilisers.'],
      ['What is the equation for the Haber process?', 'N₂ + 3H₂ ⇌ 2NH₃', 'N₂ + H₂ ⇌ NH₃', 'N₂ + 3H₂ ⇌ NH₃', '2N + 3H₂ ⇌ 2NH₃', 'Reversible.'],
      ['Where does the nitrogen come from?', 'The air', 'Natural gas', 'Water', 'Crude oil', 'Hydrogen comes from natural gas.'],
      ['What are the conditions of the Haber process?', '450 °C, 200 atm, iron catalyst', '200 °C, 450 atm, nickel catalyst', '1000 °C, 1 atm, iron catalyst', '450 °C, 1 atm, no catalyst', 'Compromise conditions.'],
      ['How is ammonia removed?', 'Cooling, so ammonia liquefies', 'Filtering', 'Dissolving in acid', 'Heating', 'N₂ and H₂ are recycled.'],
      ['(HT) Why isn’t a lower temperature used?', 'The rate would be too slow', 'The yield would be lower', 'Ammonia would decompose', 'The catalyst would melt', 'Forward reaction is exothermic.'],
      ['(HT) Why isn’t a much higher pressure used?', 'Too expensive and dangerous', 'It lowers the yield', 'It slows the reaction', 'The catalyst stops working', 'Higher pressure does favour ammonia.']
    ],
    'NPK fertilisers': [
      ['Which elements do NPK fertilisers contain?', 'Nitrogen, phosphorus and potassium', 'Nitrogen, potassium and sodium', 'Neon, phosphorus and potassium', 'Nitrogen, phosphorus and carbon', 'Replace elements used by crops.'],
      ['Where does the potassium come from?', 'Potassium salts are mined', 'The Haber process', 'Phosphate rock', 'The air', 'Potassium chloride and sulfate.'],
      ['Why can’t phosphate rock be used directly?', 'It is insoluble', 'It is toxic', 'It is too reactive', 'It contains nitrogen', 'Treated with acid.'],
      ['Which salt is made from ammonia and nitric acid?', 'Ammonium nitrate', 'Ammonium sulfate', 'Calcium nitrate', 'Potassium nitrate', 'NH₃ + HNO₃ → NH₄NO₃.'],
      ['What does phosphate rock + sulfuric acid make?', 'Single superphosphate', 'Triple superphosphate', 'Phosphoric acid only', 'Ammonium phosphate', 'Calcium phosphate and calcium sulfate.']
    ]
  });
  Q('crp', {
    'Making salts': [
      ['Why is copper oxide added in excess?', 'To make sure all the acid reacts', 'To speed up the reaction', 'To make bigger crystals', 'To neutralise the copper sulfate', 'Excess is filtered off.'],
      ['How is excess copper oxide removed?', 'Filtration', 'Evaporation', 'Crystallisation', 'Distillation', 'It is insoluble.'],
      ['Why is the solution not boiled to dryness?', 'The crystals would be damaged and could spit', 'It would take too long', 'Copper sulfate would melt', 'It would form copper oxide again', 'Leave to crystallise.'],
      ['What is the equation for making copper sulfate?', 'CuO + H₂SO₄ → CuSO₄ + H₂O', 'Cu + H₂SO₄ → CuSO₄ + H₂', 'CuO + HCl → CuCl₂ + H₂O', 'CuCO₃ + H₂SO₄ → CuSO₄ + H₂O', 'Metal oxide + acid.'],
      ['Why is the acid warmed first?', 'To speed up the reaction', 'To make it stronger', 'To dissolve the crystals', 'To remove water', 'Gentle warming.']
    ],
    'Neutralisation titration': [
      ['What is used to measure 25.0 cm³ of alkali accurately?', 'A pipette', 'A burette', 'A measuring cylinder', 'A beaker', 'With a pipette filler.'],
      ['What are concordant results?', 'Titres within 0.10 cm³ of each other', 'Titres that are exactly 25.0 cm³', 'The first rough titre', 'Results with no anomalies', 'Use them for the mean.'],
      ['Why is acid added drop by drop near the end point?', 'To find the exact end point', 'To stop the burette breaking', 'To heat the mixture', 'To save acid', 'One drop changes the colour.'],
      ['Why is phenolphthalein suitable but universal indicator isn’t?', 'It has a sharp single colour change', 'It is cheaper', 'It works only in acids', 'It has many colours', 'Clear end point.'],
      ['How is the titre calculated?', 'Final burette reading − initial reading', 'Initial reading − final reading', 'Final reading + initial reading', 'Final reading only', 'Read at eye level.'],
      ['Why is the flask swirled?', 'To mix the acid and alkali', 'To speed up evaporation', 'To dissolve the indicator', 'To cool the mixture', 'Even reaction.']
    ],
    'Electrolysis': [
      ['Why are graphite electrodes used?', 'They are inert', 'They are cheap metal', 'They dissolve in the solution', 'They are good insulators', 'Won’t react.'],
      ['What forms at the cathode in copper chloride solution?', 'Copper', 'Chlorine', 'Hydrogen', 'Oxygen', 'Pink-brown coating.'],
      ['What forms at the cathode in sodium chloride solution?', 'Hydrogen', 'Sodium', 'Chlorine', 'Oxygen', 'Sodium is more reactive than hydrogen.'],
      ['How do you test for chlorine at the anode?', 'Damp blue litmus is bleached', 'Lit splint pops', 'Glowing splint relights', 'Limewater turns milky', 'Use a fume cupboard.'],
      ['Why should the room be well ventilated?', 'Chlorine is toxic', 'Hydrogen is toxic', 'The solution gets hot', 'Copper gives off fumes', 'Safety.']
    ],
    'Temperature changes': [
      ['Why is a polystyrene cup used?', 'It insulates, reducing energy transfer to the surroundings', 'It doesn’t react with the acid or the alkali', 'It conducts heat to the thermometer quickly', 'It is light, so its mass doesn’t affect the result', 'Plus a lid.'],
      ['What is the dependent variable?', 'Temperature change', 'Volume of alkali', 'Concentration of acid', 'Type of cup', 'What you measure.'],
      ['How is temperature change found?', 'Highest temperature − starting temperature', 'Starting − highest temperature', 'Highest temperature only', 'Average of all readings', 'For an exothermic reaction.'],
      ['Which is a control variable?', 'Volume and concentration of acid', 'Volume of alkali added', 'Temperature change', 'Highest temperature', 'Keep it the same.']
    ],
    'Rates of reaction': [
      ['In the thiosulfate experiment, what is timed?', 'Time for the cross to disappear', 'Volume of gas made', 'Mass lost', 'Temperature rise', 'Sulfur makes it cloudy.'],
      ['How is gas volume measured in the magnesium experiment?', 'With a gas syringe or upturned measuring cylinder', 'With a balance measuring mass lost over time', 'By timing how long the cross takes to disappear', 'With a thermometer measuring temperature rise', 'Collect hydrogen.'],
      ['What is the independent variable in this practical?', 'Concentration of one reactant', 'Volume of gas produced', 'Time taken to react', 'Temperature of the acid', 'What you change.'],
      ['Why is ventilation needed in the thiosulfate practical?', 'Sulfur dioxide is produced', 'Hydrogen is produced', 'Chlorine is produced', 'It gets very hot', 'Irritant gas.'],
      ['What result is expected?', 'Higher concentration gives a faster rate', 'Higher concentration slows the rate', 'Concentration has no effect', 'Rate halves as concentration doubles', 'More frequent collisions.']
    ],
    'Chromatography practical': [
      ['Why must the solvent be below the start line?', 'So the spots don’t dissolve into the solvent', 'So the paper stays dry', 'So the solvent evaporates', 'So the spots move faster', 'Otherwise they wash out.'],
      ['Why is a lid placed on the beaker?', 'To stop the solvent evaporating', 'To keep light out', 'To speed up the solvent', 'To stop the paper falling', 'Keeps the air saturated.'],
      ['What should you do before the solvent reaches the top?', 'Remove the paper and mark the solvent front', 'Add more solvent to the beaker', 'Measure the Rf value of each spot', 'Take off the lid to let air in', 'Needed for Rf.'],
      ['Why are spots kept small and concentrated?', 'To give clear, separate spots', 'To use less solvent', 'To make Rf larger', 'To stop pencil smudging', 'Large spots spread out.']
    ],
    'Identifying ions': [
      ['How is the wire loop cleaned for a flame test?', 'Dipping in hydrochloric acid', 'Washing in water', 'Wiping with a cloth', 'Dipping in sodium hydroxide', 'Nichrome wire.'],
      ['What is added before silver nitrate in the halide test?', 'Dilute nitric acid', 'Dilute hydrochloric acid', 'Sodium hydroxide', 'Barium chloride', 'HCl would add chloride ions.'],
      ['Why isn’t hydrochloric acid used before silver nitrate?', 'It adds chloride ions, giving a false positive', 'It reacts with silver to make a brown solid', 'It is too weak to remove carbonate ions', 'It dissolves any precipitate that forms', 'Use nitric acid.'],
      ['What is added in the sulfate test?', 'Dilute HCl then barium chloride', 'Nitric acid then silver nitrate', 'Sodium hydroxide', 'Limewater', 'White precipitate.']
    ],
    'Water purification': [
      ['How are dissolved solids measured?', 'Evaporating a known volume and weighing the residue', 'Using universal indicator', 'Filtering and weighing the paper', 'Measuring boiling point', 'Mass difference.'],
      ['Why are anti-bumping granules used?', 'To make boiling smoother', 'To speed up condensing', 'To remove salt', 'To test pH', 'Stops violent boiling.'],
      ['How do you know the distillate is pure water?', 'pH 7, no residue, boils at 100 °C', 'It is clear and colourless', 'It feels cold to the touch', 'It has no smell and no taste', 'Several tests.'],
      ['What happens in the condenser?', 'Steam cools and turns to liquid water', 'Salt is filtered out', 'Water evaporates', 'Microbes are killed', 'Cold water around it.']
    ]
  });
  Q('csk', {
    'Command words': [
      ['What does “describe” ask for?', 'What happens, without reasons', 'Reasons linking cause and effect', 'Points for and against with a conclusion', 'A single word', '“Explain” needs reasons.'],
      ['What does “explain” ask for?', 'Reasons, linking cause and effect', 'Just what you see', 'Only a number', 'Similarities only', 'Use “because” and “so”.'],
      ['What does “evaluate” ask for?', 'Points for and against, then a justified conclusion', 'A list of facts about each side with no decision', 'Your opinion, without needing any evidence', 'A description of what happens, step by step', 'Judgement needed.'],
      ['What does “suggest” mean?', 'Apply knowledge to an unfamiliar situation', 'Repeat a definition from memory', 'Give only one exact correct answer', 'Draw a labelled diagram of the apparatus', 'More than one answer may work.'],
      ['What does “compare” need?', 'Similarities and/or differences of both things', 'A description of one thing', 'A calculation', 'Only advantages', 'Use comparative words.']
    ],
    'Six-mark answers': [
      ['How are six-mark answers marked?', 'Levels based on overall quality', 'One mark per keyword', 'Only the conclusion counts', 'Half marks for length', 'Then a mark within the level.'],
      ['What should a method answer include?', 'Equipment, ordered steps with amounts, what to measure', 'A conclusion and an evaluation of the results', 'Only the safety precautions and risks involved', 'A results table and a graph of the expected data', 'Clear sequence.'],
      ['What should an evaluation answer end with?', 'A justified conclusion', 'A new question', 'A list of equipment', 'A definition', 'Weigh both sides.'],
      ['What helps when data is given?', 'Quoting figures with units', 'Ignoring the data', 'Copying the question', 'Rounding everything to 1', 'Use the data.']
    ],
    'Maths skills': [
      ['How is relative formula mass calculated?', 'Add the Ar values of all atoms', 'Multiply the Ar values', 'Count the atoms', 'Add the atomic numbers', 'E.g. H₂O = 18.'],
      ['How is percentage yield calculated?', 'Actual mass ÷ theoretical mass × 100', 'Theoretical ÷ actual × 100', 'Mr of product ÷ Mr of reactants × 100', 'Actual − theoretical', 'Atom economy uses Mr.'],
      ['How is atom economy calculated?', 'Mr of useful product ÷ total Mr of reactants × 100', 'Actual mass ÷ theoretical mass × 100', 'Mass of product ÷ time', 'Moles × 24', 'Higher = less waste.'],
      ['(HT) What is the volume of 2 moles of gas at room temperature?', '48 dm³', '24 dm³', '12 dm³', '2 dm³', 'Moles × 24.'],
      ['How do you find the rate at a point on a curve?', 'Gradient of a tangent', 'Area under the curve', 'Highest point', 'Total ÷ 2', 'HT.']
    ],
    'Equations and formulae': [
      ['What is the formula of the sulfate ion?', 'SO₄²⁻', 'SO₃²⁻', 'SO₄⁻', 'S²⁻', 'Nitrate is NO₃⁻.'],
      ['Which elements exist as diatomic molecules?', 'H, N, O and the halogens', 'All metals', 'The noble gases', 'Carbon and sulfur', 'E.g. Cl₂.'],
      ['When balancing, what can you change?', 'The big numbers in front of formulae', 'The small subscript numbers', 'The elements', 'State symbols', 'Never change formulae.'],
      ['What does (aq) mean?', 'Dissolved in water', 'Liquid (melted)', 'Solid (in water)', 'Gas (in the air)', 'Aqueous.'],
      ['What is the formula of aluminium oxide?', 'Al₂O₃', 'AlO', 'Al₃O₂', 'AlO₂', 'Charges +3 and −2 balance.'],
      ['(HT) What does an ionic equation leave out?', 'Spectator ions', 'All ions', 'Water', 'Electrons', 'Only ions that change.']
    ]
  });
  Q('crate', {
    'Reversible reactions': [
      ['Which symbol shows a reversible reaction?', '⇌', '→', '⇒', '↔', 'Two half-arrows.'],
      ['What happens when ammonium chloride is heated?', 'It breaks down into ammonia and hydrogen chloride', 'It melts into a colourless liquid', 'It reacts with oxygen to form nitrogen', 'It turns from white to blue', 'Cooling reverses it.'],
      ['What colour is anhydrous copper sulfate?', 'White', 'Blue', 'Green', 'Colourless', 'Add water: turns blue.'],
      ['If the forward reaction is exothermic, what is the reverse?', 'Endothermic, transferring the same energy', 'Exothermic, transferring more energy', 'Endothermic, transferring less energy', 'Neither; no energy is transferred', 'Same amount.'],
      ['How can the direction of a reversible reaction be changed?', 'By changing the conditions', 'By adding a catalyst', 'By stirring faster', 'It cannot be changed', 'E.g. heating or cooling.']
    ],
    'Equilibrium': [
      ['When is equilibrium reached?', 'When forward and reverse reactions occur at the same rate', 'When the reactants have all been used up', 'When the forward reaction stops completely', 'When the products have all been removed', 'Closed system.'],
      ['Why is equilibrium described as dynamic?', 'Both reactions are still happening', 'The amounts keep changing', 'The reaction has stopped', 'It happens very quickly', 'Constant amounts.'],
      ['What is needed for equilibrium to be reached?', 'A closed system', 'A catalyst', 'A high temperature', 'An open beaker', 'Nothing escapes.'],
      ['(HT) What does Le Chatelier’s Principle say?', 'A system at equilibrium counteracts a change in conditions', 'A catalyst shifts the position of equilibrium', 'Equilibrium can only be reached at high pressure', 'The forward reaction is always faster', 'Opposes change.']
    ],
    'Changing concentration': [
      ['(HT) What happens if a reactant’s concentration is increased?', 'More products form', 'More reactants form', 'Nothing changes', 'The reaction stops', 'Shifts right.'],
      ['(HT) What happens if a product is removed?', 'More reactants react to replace it', 'More product breaks down', 'The reaction stops', 'Equilibrium is never reached again', 'Shifts right.'],
      ['(HT) What happens if a product’s concentration is increased?', 'More reactants form', 'More products form', 'The temperature rises', 'Nothing changes', 'Shifts left.'],
      ['(HT) Why does the position shift?', 'The system counteracts the change', 'The catalyst is used up', 'The pressure always falls', 'The products evaporate', 'Le Chatelier.']
    ],
    'Changing temperature': [
      ['(HT) If temperature is increased, which way does equilibrium shift?', 'The endothermic direction', 'The exothermic direction', 'Towards fewer gas molecules', 'It does not shift', 'Absorbs energy.'],
      ['(HT) If the forward reaction is exothermic, what does raising temperature do?', 'Decreases the amount of product', 'Increases the amount of product', 'Has no effect on the yield', 'Stops the reaction', 'Shifts left.'],
      ['(HT) What does ΔH = −92 kJ/mol tell you about the forward reaction?', 'It is exothermic', 'It is endothermic', 'It is reversible', 'It needs a catalyst', 'Negative.'],
      ['(HT) If temperature is decreased, which way does equilibrium shift?', 'The exothermic direction', 'The endothermic direction', 'Towards more gas molecules', 'It does not shift', 'Releases energy.']
    ],
    'Changing pressure': [
      ['(HT) Increasing pressure shifts equilibrium towards…', 'the side with fewer gas molecules', 'the side with more gas molecules', 'the endothermic side', 'the exothermic side', 'Count gases.'],
      ['(HT) In N₂ + 3H₂ ⇌ 2NH₃, what does higher pressure do?', 'Gives more ammonia', 'Gives less ammonia', 'Has no effect', 'Stops the reaction', '4 molecules → 2.'],
      ['(HT) When does pressure have no effect on equilibrium?', 'When both sides have equal numbers of gas molecules', 'When the reaction is exothermic', 'When a catalyst is used', 'When the temperature is high', 'Equal moles.'],
      ['(HT) Which molecules do you count when judging pressure?', 'Only gases, using the big numbers', 'All substances, including solids', 'Only the products', 'Only the reactants', 'Balanced equation.']
    ]
  });
  Q('cbond', {
    'Giant covalent structures': [
      ['How many covalent bonds does each carbon atom form in diamond?', '4', '3', '2', '6', 'Rigid, very hard.']
    ]
  });
  Q('cquant', {
    'Balancing using moles': [
      ['(HT) 0.2 mol A reacts with 0.4 mol B to make 0.2 mol C. What is the balanced equation?', 'A + 2B → C', '2A + B → C', 'A + B → 2C', '2A + 4B → 2C', 'Divide by smallest.']
    ]
  });
  Q('canal', {
    'Formulations': [
      ['Why does each part of a formulation have a set amount?', 'So the product has the properties it needs', 'So the mixture can be separated easily', 'So it becomes a pure substance', 'So it has a single sharp melting point', 'E.g. medicines.']
    ]
  });
  Q('catmo', {
    'How oxygen increased': [
      ['What is the word equation for photosynthesis?', 'Carbon dioxide + water → glucose + oxygen', 'Glucose + oxygen → carbon dioxide + water', 'Methane + oxygen → carbon dioxide + water', 'Carbon + oxygen → carbon dioxide', 'Also reduced CO₂.']
    ],
    'Climate change': [
      ['How can climate change increase flooding?', 'Ice melts and sea levels rise', 'The ozone layer gets thicker', 'Less water evaporates', 'Rivers flow more slowly', 'Coastal erosion too.']
    ]
  });
})();
