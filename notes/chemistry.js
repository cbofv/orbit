/* The Orchard: complete Chemistry notes (AQA GCSE Chemistry 8462, separate science, Higher tier).
   This file is the only source of the Chemistry notes: app.js keeps empty NOTES objects for Chemistry and
   applyExtraNotes() fills them from here. Each subtopic has:
     s     a one-line summary
     p     the key facts, as labelled points (these become flashcards)
     more  [heading, points] sections that explain everything in full
     figs  [where, key, caption] diagrams from notes/figs-chemistry.js ('top', '' = after the key facts, or a section heading)
     g9    a Grade 9 insight (notes/g9-chemistry.js fills any that are missing)
   "(HT)" marks Higher-tier-only content. Spec references: notes-progress/SPEC_CHECKLIST.md. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Atomic structure and the periodic table ============ */
  add('catom', {
    'Atoms, elements and compounds': {
      s: 'Everything is made of atoms. An element contains one type of atom; a compound contains two or more elements chemically joined in fixed proportions.',
      p: [
        '<b>Atom:</b> the smallest part of an element that can exist.',
        '<b>Element:</b> a substance made of only one type of atom; about 100 are known, shown in the periodic table.',
        '<b>Chemical symbol:</b> one or two letters for an atom of an element, e.g. O for oxygen, Na for sodium. Only the first letter is a capital.',
        '<b>Compound:</b> two or more elements chemically combined in fixed proportions, e.g. water, H₂O.',
        '<b>Separating compounds:</b> only possible by chemical reactions, not by physical methods such as filtering.',
        '<b>Chemical reaction:</b> makes new substances; atoms are rearranged, never created or destroyed. It usually involves an energy change.',
        '<b>Formula:</b> shows the elements in a compound and the ratio of atoms, e.g. CO₂ has one carbon atom for every two oxygen atoms.',
      ],
      more: [
        ['Reading formulae', [
          'A small number after a symbol applies only to that atom: H₂O has 2 H and 1 O.',
          'A small number after a bracket applies to everything inside: Ca(OH)₂ has 1 Ca, 2 O and 2 H.',
          'A big number in front multiplies the whole formula: 3H₂O has 6 H and 3 O.',
          'Elements that exist as molecules of two atoms (diatomic): H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂. Write them like this in equations.',
        ]],
        ['Word and symbol equations', [
          'Word equation: magnesium + oxygen → magnesium oxide. Reactants on the left, products on the right.',
          'Symbol equation: 2Mg + O₂ → 2MgO. It must be balanced: the same number of each type of atom on both sides.',
          'To balance, change only the big numbers in front of formulae. Never change the small numbers, because that changes the substance.',
          'State symbols (s) solid, (l) liquid, (g) gas, (aq) dissolved in water can be added: 2Mg(s) + O₂(g) → 2MgO(s).',
        ]],
        ['Worked example', [
          'Balance Mg + O₂ → MgO.',
          'Left: 2 O. Right: 1 O. Put 2 in front of MgO: Mg + O₂ → 2MgO.',
          'Now right has 2 Mg, so put 2 in front of Mg: 2Mg + O₂ → 2MgO. Check: 2 Mg and 2 O each side ✓.',
          'Harder: CH₄ + O₂ → CO₂ + H₂O. Balance C (already 1), then H: 2H₂O. Now right has 2 + 2 = 4 O, so 2O₂: CH₄ + 2O₂ → CO₂ + 2H₂O.',
        ]],
        ['Common mistakes', [
          'Changing the small numbers in a formula to balance an equation: only the big numbers in front can change.',
          'Writing oxygen as O in an equation: it is O₂.',
          'Calling a mixture a compound: in a compound the elements are chemically joined, in a mixture they are not.',
        ]],
      ],
      g9: 'Balance one element at a time, leaving elements that appear on their own (like O₂ or Mg) until last, then do a final atom count of every element on both sides.',
    },
    'Mixtures and separation': {
      s: 'In a mixture the substances are not chemically joined, so each keeps its own properties and they can be separated by physical methods.',
      p: [
        '<b>Mixture:</b> two or more elements or compounds not chemically combined, e.g. air, sea water, crude oil.',
        '<b>Physical separation:</b> no chemical reaction happens and no new substances are made.',
        '<b>Filtration:</b> separates an insoluble solid from a liquid, e.g. sand from water.',
        '<b>Crystallisation:</b> gets a soluble solid from a solution by heating to evaporate some solvent, then leaving it to cool and crystallise.',
        '<b>Simple distillation:</b> separates a solvent from a solution, e.g. pure water from salt water.',
        '<b>Fractional distillation:</b> separates a mixture of liquids with different boiling points, e.g. crude oil or ethanol and water.',
        '<b>Paper chromatography:</b> separates dissolved substances, e.g. the dyes in an ink.',
      ],
      figs: [['', 'separation', ''], ['Simple and fractional distillation', 'distillation', 'Simple distillation of salt water']],
      more: [
        ['Choosing a method', [
          'Ask: is the thing you want a solid or a liquid? Is the solid soluble or insoluble?',
          'Insoluble solid + liquid → filter. The solid stays on the filter paper (residue); the liquid passes through (filtrate).',
          'Soluble solid wanted from a solution → crystallise. Heat gently in an evaporating basin until crystals start to form, then leave to cool. Heating to dryness can break down some salts and makes small crystals.',
          'Liquid wanted from a solution → simple distillation.',
          'Two or more liquids that mix → fractional distillation.',
        ]],
        ['Simple and fractional distillation', [
          'In simple distillation the solution is heated; the solvent boils, the vapour passes into a condenser (cooled by cold water flowing in at the bottom), condenses and drips into a beaker. The solute stays behind.',
          'The thermometer bulb sits level with the side arm, so it reads the temperature of the vapour leaving.',
          'Fractional distillation adds a fractionating column packed with glass beads. It is hot at the bottom and cooler at the top. The liquid with the lowest boiling point reaches the top first and is collected; the temperature then rises and the next liquid is collected.',
        ]],
        ['Worked example', [
          'How would you get pure, dry copper sulfate crystals from a mixture of copper sulfate and sand?',
          'Add water and stir: the copper sulfate dissolves, the sand does not ✓.',
          'Filter to remove the sand ✓.',
          'Heat the filtrate to evaporate some water, then leave to cool and crystallise ✓. Pat the crystals dry with filter paper ✓.',
        ]],
        ['Common mistakes', [
          'Saying filtration separates salt from water: it can’t, because salt dissolves; use crystallisation or distillation.',
          'Putting the condenser water in at the top: it goes in at the bottom so the condenser fills completely.',
        ]],
      ],
      g9: 'In method questions, link each step to a property: “filter because sand is insoluble”, “distil because water has a lower boiling point than the salt”. Naming the property earns the explanation marks.',
    },
    'Development of the atomic model': {
      s: 'The model of the atom changed as new experiments produced evidence the old model could not explain: from solid spheres, to the plum pudding, to the nuclear model with shells, protons and neutrons.',
      p: [
        '<b>Dalton (early 1800s):</b> atoms were tiny solid spheres that could not be divided.',
        '<b>Thomson’s plum pudding model:</b> after the electron was discovered: a ball of positive charge with negative electrons embedded in it.',
        '<b>Alpha scattering experiment:</b> Rutherford, with Geiger and Marsden, fired alpha particles at thin gold foil.',
        '<b>Alpha scattering result:</b> most went straight through; a few were deflected; a very few bounced back.',
        '<b>Nuclear model:</b> mass is concentrated in a tiny, positively charged nucleus, and most of the atom is empty space. It replaced the plum pudding model.',
        '<b>Niels Bohr:</b> electrons orbit the nucleus at specific distances (shells or energy levels); his calculations agreed with experiments.',
        '<b>Protons:</b> later experiments showed the positive charge of the nucleus is split into smaller particles, each with the same charge.',
        '<b>James Chadwick:</b> gave evidence for neutrons in the nucleus, about 20 years after the nucleus was accepted.',
      ],
      figs: [['', 'atom-models', ''], ['Explaining the alpha scattering results', 'alpha-scattering', '']],
      more: [
        ['Explaining the alpha scattering results', [
          '<b>Most passed straight through:</b> most of the atom is empty space.',
          '<b>A few were deflected:</b> the nucleus is positively charged, so it repels the positive alpha particles that pass close to it.',
          '<b>A very few bounced straight back:</b> the mass and charge are concentrated in a very small nucleus; only particles heading straight at it bounce back.',
          'The plum pudding model predicted that all the particles would pass through with tiny deflections, because its positive charge was spread out. The results did not match, so the model had to change.',
        ]],
        ['How science works here', [
          'A new model is accepted when it explains all the evidence, including results the old one could not explain.',
          'Bohr’s model was accepted because calculations based on it agreed with experimental observations (the light given out by atoms).',
          'Models are still changing: today’s model is the best so far, not a final answer.',
        ]],
        ['Exam-style question', [
          'Explain how the alpha scattering experiment led to the nuclear model replacing the plum pudding model. [4 marks]',
          '✓ Most alpha particles passed straight through, so the atom is mostly empty space.',
          '✓ Some were deflected, so the centre (nucleus) is positively charged.',
          '✓ A few bounced back, so the mass is concentrated in a tiny nucleus.',
          '✓ The plum pudding model could not explain these results (it predicted almost no deflection).',
        ]],
        ['Common mistakes', [
          'Saying the alpha particles were deflected by electrons: it was the positive nucleus.',
          'Mixing up the order: Dalton → Thomson (plum pudding) → Rutherford (nucleus) → Bohr (shells) → Chadwick (neutron).',
        ]],
      ],
      g9: 'Explain why the model changed: each new experiment produced evidence the old model could not explain.',
    },
    'Subatomic particles': {
      s: 'Atoms contain protons and neutrons in a tiny nucleus, surrounded by electrons in shells. Atoms are neutral because they have equal numbers of protons and electrons.',
      p: [
        '<b>Proton:</b> relative mass 1, relative charge +1; found in the nucleus.',
        '<b>Neutron:</b> relative mass 1, relative charge 0; found in the nucleus.',
        '<b>Electron:</b> very small relative mass (about 1/2000), relative charge −1; found in shells around the nucleus.',
        '<b>Atomic number:</b> the number of protons; every atom of an element has the same atomic number.',
        '<b>Mass number:</b> the number of protons + neutrons.',
        '<b>Number of neutrons:</b> mass number − atomic number.',
        '<b>Neutral atom:</b> the number of electrons equals the number of protons, so there is no overall charge.',
        '<b>Size of an atom:</b> radius about 0.1 nm (1 × 10⁻¹⁰ m).',
        '<b>Size of a nucleus:</b> less than 1/10 000 of the atom’s radius (about 1 × 10⁻¹⁴ m), but it holds almost all the mass.',
      ],
      figs: [['top', 'atom-structure', ''], ['', 'subatomic', ''], ['Reading the periodic table', 'notation', '']],
      more: [
        ['Reading the periodic table', [
          'Each element has two numbers. The bigger one is the mass number (top); the smaller is the atomic number (bottom).',
          'For ions: a positive ion has lost electrons (Na⁺ has 10 electrons, not 11); a negative ion has gained them (Cl⁻ has 18, not 17). Protons never change.',
        ]],
        ['Worked example', [
          '²³Na (atomic number 11): protons = 11, electrons = 11, neutrons = 23 − 11 = 12.',
          'An oxide ion, O²⁻ (mass number 16, atomic number 8): protons = 8, neutrons = 8, electrons = 8 + 2 = 10.',
          'How many times bigger is an atom than its nucleus? 1 × 10⁻¹⁰ ÷ 1 × 10⁻¹⁴ = 1 × 10⁴ = 10 000 times.',
        ]],
        ['Common mistakes', [
          'Saying electrons have no mass: their mass is very small, not zero.',
          'Using the mass number as the number of neutrons: subtract the atomic number first.',
          'Changing the number of protons when an ion forms: only electrons are lost or gained.',
        ]],
      ],
      g9: 'Size questions are standard-form maths: divide the atom’s radius by the nucleus’s radius and give the answer as a power of ten (about 10 000, or 10⁴).',
    },
    'Isotopes and relative atomic mass': {
      s: 'Isotopes are atoms of the same element with different numbers of neutrons. Relative atomic mass is the average mass of the atoms, weighted by how common each isotope is.',
      p: [
        '<b>Isotopes:</b> atoms of the same element with the same number of protons but different numbers of neutrons.',
        '<b>Isotopes compared:</b> same atomic number, different mass number.',
        '<b>Chemical properties of isotopes:</b> the same, because they have the same electronic structure.',
        '<b>Relative atomic mass (Ar):</b> the average mass of an element’s atoms, taking account of the abundance of each isotope.',
        '<b>Calculating Ar:</b> (mass₁ × % abundance₁ + mass₂ × % abundance₂) ÷ 100.',
        '<b>Example isotopes:</b> carbon-12 and carbon-14; chlorine-35 and chlorine-37.',
      ],
      more: [
        ['Worked example', [
          'Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.',
          'Ar = (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5 ✓.',
          'Check: the answer must lie between the two masses, nearer the more common one. 35.5 is nearer 35 ✓.',
        ]],
        ['Exam-style question', [
          'Copper is 69% ⁶³Cu and 31% ⁶⁵Cu. Calculate Ar to 1 decimal place. [2 marks]',
          '✓ (63 × 69 + 65 × 31) ÷ 100 = (4347 + 2015) ÷ 100',
          '✓ = 63.6',
        ]],
        ['Common mistakes', [
          'Saying isotopes have different numbers of protons: then they would be different elements.',
          'Saying isotopes react differently: they have the same electrons, so they react the same way.',
          'Averaging the two masses without using the abundances.',
        ]],
      ],
      g9: 'Chlorine: (35 × 75 + 37 × 25) ÷ 100 = 35.5. Show this working for full marks.',
    },
    'Electronic structure': {
      s: 'Electrons fill the lowest energy shells first: 2 in the first shell, then 8, then 8 for the first 20 elements. The outer electrons decide how an element reacts.',
      p: [
        '<b>Shell capacities:</b> the first shell holds up to 2 electrons; the second and third hold up to 8 each (for the first 20 elements).',
        '<b>Filling order:</b> electrons go into the lowest available energy level (innermost shell) first.',
        '<b>Writing it:</b> as numbers separated by commas, e.g. sodium (11 electrons) is 2,8,1.',
        '<b>Group number:</b> equals the number of electrons in the outer shell (for Groups 1–7).',
        '<b>Period number:</b> equals the number of occupied shells.',
        '<b>Similar reactions:</b> elements in the same group react in similar ways because they have the same number of outer electrons.',
      ],
      figs: [['', 'shells-examples', '']],
      more: [
        ['How to work it out', [
          'Find the atomic number: that is the number of electrons in a neutral atom.',
          'Fill shells in order: 2, then 8, then 8, then the rest in the fourth shell. Calcium (20): 2,8,8,2.',
          'Draw it as circles around the nucleus with dots or crosses for electrons; put electrons in pairs as the shell fills.',
          'Ions: Na⁺ is 2,8 (lost 1); Cl⁻ is 2,8,8 (gained 1). Both now have a full outer shell, like a noble gas.',
        ]],
        ['Worked example', [
          'Aluminium has atomic number 13. Give its electronic structure, group and period.',
          '13 = 2 + 8 + 3, so 2,8,3 ✓. Three outer electrons → Group 3 ✓. Three shells → Period 3 ✓.',
        ]],
        ['Common mistakes', [
          'Putting 8 electrons in the first shell: it holds only 2.',
          'Using the mass number instead of the atomic number to count electrons.',
        ]],
      ],
      g9: 'Link structure to behaviour: same outer electrons → same group → similar reactions. Most “explain why” questions on groups start from the outer shell.',
    },
    'Development of the periodic table': {
      s: 'Early tables ordered elements by atomic weight. Mendeleev left gaps and swapped some elements to fit their properties; the elements discovered later proved him right. Today’s table is ordered by atomic number.',
      p: [
        '<b>Early tables:</b> elements were ordered by atomic weight, before protons, neutrons and electrons were known.',
        '<b>Problems with early tables:</b> they were incomplete, and some elements were put in the wrong groups by strictly following atomic weight.',
        '<b>Mendeleev’s gaps:</b> he left gaps for elements he thought had not been discovered yet.',
        '<b>Mendeleev’s swaps:</b> he changed the order where properties did not fit, e.g. tellurium and iodine.',
        '<b>Evidence for Mendeleev:</b> elements discovered later (e.g. gallium and germanium) filled the gaps and had the properties he predicted.',
        '<b>Isotopes explain the swaps:</b> atomic weight depends on neutrons too, so order by weight is not always the true order.',
        '<b>Modern periodic table:</b> ordered by atomic (proton) number, in groups (columns) and periods (rows).',
      ],
      figs: [['', 'periodic-table', '']],
      more: [
        ['Why it is called “periodic”', [
          'When elements are arranged by atomic number, similar properties occur at regular intervals (periodically).',
          'Elements with similar properties are placed in the same column (group).',
        ]],
        ['Exam-style question', [
          'Give two reasons why Mendeleev’s table was accepted by other scientists. [2 marks]',
          '✓ Elements were later discovered that fitted the gaps he left.',
          '✓ Their properties matched his predictions.',
        ]],
        ['Common mistakes', [
          'Saying Mendeleev ordered by atomic number: protons had not been discovered; he used atomic weight.',
          'Saying he left gaps “because he didn’t know enough”: he left them deliberately to keep similar elements in the same group.',
        ]],
      ],
      g9: 'The key idea is prediction: a model that predicts something which is later found to be true gains huge support. Use that phrase in evaluation answers.',
    },
    'Metals and non-metals': {
      s: 'Most elements are metals. Metals are on the left and towards the bottom of the table and react to form positive ions; non-metals are on the right and towards the top.',
      p: [
        '<b>Metals:</b> elements that react to form positive ions; found to the left and towards the bottom of the periodic table.',
        '<b>Non-metals:</b> elements that do not form positive ions; found towards the right and top.',
        '<b>Physical properties of metals:</b> shiny, high melting points, high density, good conductors of heat and electricity, malleable and ductile.',
        '<b>Physical properties of non-metals:</b> dull, low melting points, poor conductors (except graphite), brittle when solid.',
        '<b>Metal oxides:</b> basic; they neutralise acids.',
        '<b>Non-metal oxides:</b> acidic, e.g. CO₂ and SO₂ dissolve to form acidic solutions.',
      ],
      figs: [['', 'periodic-table', '']],
      more: [
        ['Why the position matters', [
          'Metals have few outer electrons (1, 2 or 3), so they lose them to form positive ions.',
          'Non-metals have more outer electrons (4–7), so they gain electrons or share them.',
          'Going across a period, elements change from metal to non-metal; the dividing line is a staircase from boron to astatine.',
        ]],
        ['Common mistakes', [
          'Saying all metals are solid with high melting points: mercury is a liquid at room temperature.',
          'Saying no non-metal conducts: graphite does.',
        ]],
      ],
      g9: 'Classify using chemistry, not looks: the defining test of a metal is that it forms positive ions and a basic oxide.',
    },
    'Group 0': {
      s: 'The noble gases (Group 0) are unreactive, single atoms because they have full outer shells. Their boiling points increase going down the group.',
      p: [
        '<b>Group 0:</b> the noble gases: helium, neon, argon, krypton, xenon, radon.',
        '<b>Full outer shell:</b> helium has 2 outer electrons; the others have 8. This is a stable arrangement.',
        '<b>Unreactive:</b> they do not easily gain, lose or share electrons, so they exist as single atoms (monatomic) and rarely form compounds.',
        '<b>Boiling point trend:</b> increases going down the group.',
        '<b>Why the trend:</b> the atoms get bigger (higher relative atomic mass), so the forces between atoms are stronger and need more energy to overcome.',
        '<b>Uses:</b> argon in light bulbs (unreactive, stops the filament burning); helium in balloons (low density, non-flammable); neon in signs.',
      ],
      more: [
        ['Exam-style question', [
          'Predict the boiling point of xenon, given krypton −153 °C and radon −62 °C. [1 mark]',
          '✓ Any value between −153 and −62 °C; the real value is −108 °C.',
        ]],
        ['Common mistakes', [
          'Saying noble gases have 8 outer electrons: helium has 2.',
          'Saying “covalent bonds break” when they boil: they are single atoms; it is the weak forces between atoms that are overcome.',
        ]],
      ],
      g9: 'For trend predictions, use the data given: your answer should sit between the neighbouring values, and you should name the trend (“increases down the group”).',
    },
    'Group 1': {
      s: 'The alkali metals (Group 1) have one outer electron, react vigorously with water, oxygen and chlorine, and get more reactive going down the group.',
      p: [
        '<b>Group 1:</b> the alkali metals: lithium, sodium, potassium, rubidium, caesium, francium.',
        '<b>Outer shell:</b> one electron, which they lose to form +1 ions, e.g. Na⁺.',
        '<b>Physical properties:</b> soft (can be cut with a knife), low density (Li, Na and K float on water), low melting points; shiny when freshly cut.',
        '<b>With water:</b> form a metal hydroxide (an alkaline solution) and hydrogen: 2Na + 2H₂O → 2NaOH + H₂.',
        '<b>With oxygen:</b> form a metal oxide: 4Na + O₂ → 2Na₂O. They tarnish quickly, so are stored under oil.',
        '<b>With chlorine:</b> form white metal chlorides: 2Na + Cl₂ → 2NaCl.',
        '<b>Reactivity:</b> increases going down the group.',
        '<b>Why reactivity increases:</b> the outer electron is further from the nucleus and more shielded by inner shells, so there is weaker attraction and it is lost more easily.',
        '<b>Melting point trend:</b> decreases going down the group.',
      ],
      figs: [['', 'group1', '']],
      more: [
        ['Observations with water', [
          '<b>Lithium:</b> fizzes steadily and moves slowly on the surface.',
          '<b>Sodium:</b> melts into a ball, fizzes rapidly and whizzes around.',
          '<b>Potassium:</b> ignites the hydrogen with a lilac flame, and may spark.',
          'Universal indicator in the water turns purple: the hydroxide is alkaline.',
        ]],
        ['Exam-style question', [
          'Explain why potassium is more reactive than sodium. [3 marks]',
          '✓ Potassium’s outer electron is further from the nucleus (more shells).',
          '✓ There is more shielding by inner electrons, so the attraction to the nucleus is weaker.',
          '✓ So the outer electron is lost more easily.',
        ]],
        ['Common mistakes', [
          'Saying reactivity increases “because there are more electrons”: explain distance and shielding of the outer electron.',
          'Writing Na₂ or H for hydrogen in equations: sodium is Na, hydrogen is H₂.',
        ]],
      ],
      g9: 'Predict unseen members: rubidium and caesium would react even more violently than potassium (explosively), with the same products. Always give the products as well as the description.',
    },
    'Group 7': {
      s: 'The halogens (Group 7) are non-metals made of diatomic molecules. Going down the group they become darker, have higher boiling points and become less reactive.',
      p: [
        '<b>Group 7:</b> the halogens: fluorine, chlorine, bromine, iodine, astatine.',
        '<b>Diatomic molecules:</b> F₂, Cl₂, Br₂, I₂ (two atoms joined by a covalent bond).',
        '<b>Outer shell:</b> seven electrons; they gain one to form −1 ions (halide ions, e.g. Cl⁻).',
        '<b>Going down the group:</b> relative molecular mass, melting point and boiling point increase.',
        '<b>Appearance at room temperature:</b> fluorine pale yellow gas; chlorine green gas; bromine red-brown liquid; iodine grey-black solid (purple vapour).',
        '<b>Reactivity:</b> decreases going down the group.',
        '<b>Why reactivity decreases:</b> the outer shell is further from the nucleus and more shielded, so an extra electron is attracted less strongly and gained less easily.',
        '<b>With metals:</b> form ionic salts called halides, e.g. sodium chloride.',
        '<b>With non-metals:</b> form covalent compounds, e.g. hydrogen chloride (HCl).',
        '<b>Displacement:</b> a more reactive halogen displaces a less reactive halogen from a solution of its salt.',
      ],
      figs: [['', 'group7', ''], ['Displacement reactions', 'displacement', '']],
      more: [
        ['Displacement reactions', [
          'Chlorine + potassium bromide → potassium chloride + bromine: Cl₂ + 2KBr → 2KCl + Br₂. The solution turns orange (bromine).',
          'Chlorine + potassium iodide → potassium chloride + iodine: the solution turns brown (iodine).',
          'Bromine + potassium chloride: no reaction, because bromine is less reactive than chlorine.',
          '(HT) Ionic equation: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Chlorine gains electrons (reduced); bromide ions lose electrons (oxidised).',
        ]],
        ['Exam-style question', [
          'Predict the state of astatine at room temperature and its reaction with sodium iodide solution. [2 marks]',
          '✓ Solid (boiling points increase down the group).',
          '✓ No reaction, because astatine is less reactive than iodine.',
        ]],
        ['Common mistakes', [
          'Saying halogens get more reactive down the group: that is Group 1. Group 7 gets less reactive.',
          'Mixing up chlorine (the element, Cl₂) and chloride (the ion, Cl⁻).',
          'Explaining with “more electrons”: it is about how strongly the nucleus attracts an incoming electron.',
        ]],
      ],
      g9: 'Group 1 and Group 7 trends are opposite for the same reason. Bigger atoms mean the outer shell is further from the nucleus: easier to lose an electron (Group 1 more reactive), harder to gain one (Group 7 less reactive).',
    },
    'Transition metals': {
      s: 'The transition metals sit in the middle block. Compared with Group 1 they are harder, denser, have higher melting points and are much less reactive. They form ions with different charges, coloured compounds and useful catalysts.',
      p: [
        '<b>Examples:</b> chromium, manganese, iron, cobalt, nickel, copper.',
        '<b>Melting points:</b> much higher than Group 1 (except mercury).',
        '<b>Density, strength and hardness:</b> all greater than Group 1.',
        '<b>Reactivity:</b> much less reactive than Group 1; they do not react as vigorously with water or oxygen.',
        '<b>Ions with different charges:</b> e.g. Fe²⁺ and Fe³⁺, Cu⁺ and Cu²⁺.',
        '<b>Coloured compounds:</b> e.g. copper(II) sulfate is blue; iron(II) compounds are often green; iron(III) compounds are often brown/orange.',
        '<b>Catalysts:</b> iron in the Haber process; nickel in hydrogenating vegetable oils; manganese(IV) oxide in decomposing hydrogen peroxide.',
      ],
      figs: [['', 'transition', '']],
      more: [
        ['Roman numerals in names', [
          'The Roman numeral gives the charge on the metal ion: iron(II) oxide contains Fe²⁺ (FeO); iron(III) oxide contains Fe³⁺ (Fe₂O₃).',
          'These colours are used to identify the ions in tests: copper(II) hydroxide is a blue precipitate, iron(II) green, iron(III) brown.',
        ]],
        ['Common mistakes', [
          'Saying transition metals are “more reactive” because they are used as catalysts: catalysts are not used up; it is a separate property.',
          'Saying all transition metal compounds are coloured: zinc compounds, for example, are white.',
        ]],
      ],
      g9: 'In comparison questions, give the property for both groups (“iron has a higher melting point than sodium”), not just one; a comparative word is needed for the mark.',
    },
  });

  /* ============ 4.2 Bonding, structure and the properties of matter ============ */
  add('cbond', {
    'Ionic bonding': {
      s: 'There are three types of strong chemical bond: ionic, covalent and metallic. In ionic bonding a metal transfers electrons to a non-metal, making oppositely charged ions that attract.',
      p: [
        '<b>Three types of strong bond:</b> ionic (metal + non-metal), covalent (non-metals), metallic (metals).',
        '<b>Ionic bonding:</b> electrons are transferred from a metal atom to a non-metal atom.',
        '<b>Metal atoms:</b> lose their outer electrons to form positive ions.',
        '<b>Non-metal atoms:</b> gain electrons to form negative ions.',
        '<b>Full outer shells:</b> the ions formed have the electronic structure of a noble gas (Group 0).',
        '<b>Ionic bond:</b> the strong electrostatic attraction between oppositely charged ions.',
        '<b>Ion charges from the group:</b> Group 1 → +1, Group 2 → +2, Group 3 → +3, Group 6 → −2, Group 7 → −1.',
        '<b>Dot and cross diagram:</b> shows the electron transfer; each ion is drawn in square brackets with its charge.',
      ],
      figs: [['', 'ionic-nacl', ''], ['Charges on ions', 'ion-charges', '']],
      more: [
        ['How to draw a dot and cross diagram', [
          'Draw the metal’s electrons as crosses and the non-metal’s as dots, so you can see where each electron came from.',
          'Show the metal ion with an empty outer shell (or its full inner shell) and the non-metal ion with a full outer shell of 8, including the transferred cross.',
          'Put each ion in square brackets with the charge at the top right, e.g. [Na]⁺ [Cl]⁻.',
          'Magnesium oxide: Mg (2,8,2) gives 2 electrons to O (2,6) → Mg²⁺ and O²⁻.',
          'Magnesium chloride: Mg gives one electron to each of two chlorine atoms → Mg²⁺ and 2 Cl⁻.',
        ]],
        ['Charges on ions', []],
        ['Exam-style question', [
          'Describe what happens when sodium reacts with chlorine to form sodium chloride. Use electrons in your answer. [4 marks]',
          '✓ Sodium atom loses one electron (its outer electron).',
          '✓ Chlorine atom gains one electron.',
          '✓ Forming Na⁺ and Cl⁻ ions, each with a full outer shell / noble gas structure.',
          '✓ The oppositely charged ions attract by strong electrostatic forces.',
        ]],
        ['Common mistakes', [
          'Drawing shared electrons in an ionic diagram: electrons are transferred, not shared.',
          'Forgetting the charges on the ions or the square brackets.',
          'Saying the ions are held by “weak forces”: ionic bonds are strong.',
        ]],
      ],
      g9: 'Always say both: which atom loses or gains how many electrons, and that the resulting ions attract electrostatically. Many students describe the transfer but forget the bond itself.',
    },
    'Ionic compounds': {
      s: 'Ionic compounds form giant lattices of oppositely charged ions held by strong electrostatic forces in all directions. They have high melting points and conduct only when melted or dissolved.',
      p: [
        '<b>Giant ionic lattice:</b> a regular, repeating 3D arrangement of oppositely charged ions.',
        '<b>Forces in the lattice:</b> strong electrostatic forces of attraction acting in all directions.',
        '<b>Sodium chloride lattice:</b> each Na⁺ is surrounded by six Cl⁻, and each Cl⁻ by six Na⁺.',
        '<b>High melting and boiling points:</b> lots of energy is needed to overcome the many strong ionic bonds.',
        '<b>Conducts when melted or dissolved:</b> the ions are free to move and carry charge.',
        '<b>Does not conduct when solid:</b> the ions are fixed in place and cannot move.',
        '<b>Working out a formula:</b> the charges must cancel, e.g. Mg²⁺ and Cl⁻ give MgCl₂; Al³⁺ and O²⁻ give Al₂O₃.',
        '<b>Empirical formula of an ionic compound:</b> the simplest whole-number ratio of ions, found from a diagram of the lattice.',
      ],
      figs: [['', 'nacl-lattice', '']],
      more: [
        ['Working out formulae', [
          'Write the two ions with charges: calcium Ca²⁺, chloride Cl⁻.',
          'Find how many of each make the charges add to zero: Ca²⁺ needs 2 Cl⁻ → CaCl₂.',
          'A shortcut: swap the charge numbers. Al³⁺ and O²⁻ → Al₂O₃.',
          'Compound ions keep their brackets: calcium hydroxide, Ca²⁺ and OH⁻ → Ca(OH)₂. See the common ions table in Exam skills.',
        ]],
        ['Models and their limitations', [
          '<b>Dot and cross:</b> shows where electrons come from, but not the 3D lattice or relative sizes of ions.',
          '<b>Ball and stick:</b> shows the 3D arrangement, but the sticks suggest bonds in fixed directions and gaps that aren’t really there.',
          '<b>2D drawing:</b> shows one layer only.',
          '<b>3D space-filling:</b> shows relative ion sizes, but you can only see the outer layer.',
        ]],
        ['Common mistakes', [
          'Saying ionic compounds conduct when solid.',
          'Saying “molecules” of sodium chloride: ionic compounds are giant lattices, not molecules.',
          'Saying the electrons move when molten salt conducts: it is the ions that move.',
        ]],
      ],
      g9: 'For the conductivity mark, name the charged particle and say it is free to move: “ions are free to move and carry charge”. For metals the particle is delocalised electrons; mixing these up loses the mark.',
    },
    'Covalent bonding': {
      s: 'A covalent bond is a shared pair of electrons between two non-metal atoms. Covalent bonds are strong. They form small molecules, very large molecules (polymers) or giant covalent structures.',
      p: [
        '<b>Covalent bond:</b> a shared pair of electrons between two atoms (usually non-metals).',
        '<b>Strength:</b> covalent bonds between atoms are very strong.',
        '<b>Why atoms share:</b> each atom gains a full outer shell by sharing.',
        '<b>Number of bonds:</b> H forms 1, O forms 2, N forms 3, C forms 4.',
        '<b>Double bond:</b> two shared pairs, e.g. O=O in oxygen, O=C=O in carbon dioxide.',
        '<b>Triple bond:</b> three shared pairs, e.g. N≡N in nitrogen.',
        '<b>Small molecules:</b> H₂, Cl₂, O₂, N₂, HCl, H₂O, NH₃, CH₄.',
        '<b>Three kinds of covalent structure:</b> small molecules, very large molecules (polymers), giant covalent structures (diamond, graphite, silicon dioxide).',
      ],
      figs: [['', 'covalent', '']],
      more: [
        ['Ways of showing covalent bonds', [
          '<b>Dot and cross:</b> overlapping outer shells, with the shared pair in the overlap. Shows which atom each electron came from, but not the shape.',
          '<b>Displayed formula:</b> each bond is a line, e.g. H–O–H. Shows the bonds, but not the 3D shape or the electrons.',
          '<b>3D ball and stick:</b> shows the shape of the molecule, but not the electrons.',
          '<b>Molecular formula:</b> shows the number of each atom, e.g. C₂H₆, but not how they are joined.',
        ]],
        ['Worked example', [
          'Draw a dot and cross diagram for ammonia, NH₃.',
          'N has 5 outer electrons; each H has 1. N shares one electron with each of three H atoms → three shared pairs ✓.',
          'N is left with one lone pair (two unshared electrons), giving it 8 outer electrons; each H has 2 ✓.',
        ]],
        ['Common mistakes', [
          'Forgetting lone pairs (non-bonding pairs) on N, O and Cl.',
          'Saying covalent bonds are weak: the bonds are strong; it is the forces between molecules that are weak.',
          'Drawing H with more than 2 electrons.',
        ]],
      ],
      g9: 'Check every atom after drawing: H must have 2 electrons, others 8. Count total outer electrons drawn against the total from all the atoms: they must match.',
    },
    'Metallic bonding': {
      s: 'Metals are giant structures of positive ions in a regular arrangement, surrounded by a sea of delocalised electrons. The attraction between them is the metallic bond.',
      p: [
        '<b>Metal structure:</b> a giant structure of atoms arranged in a regular pattern (layers).',
        '<b>Delocalised electrons:</b> the outer electrons leave each atom and are free to move through the whole structure.',
        '<b>Metallic bond:</b> the strong electrostatic attraction between positive metal ions and the shared delocalised electrons.',
        '<b>Strength:</b> metallic bonding is strong, so most metals have high melting and boiling points.',
        '<b>Conducting electricity:</b> delocalised electrons carry charge through the metal.',
        '<b>Conducting heat:</b> energy is transferred by the delocalised electrons.',
      ],
      figs: [['', 'metallic', '']],
      more: [
        ['Linking structure to properties', [
          'More outer electrons delocalised and a higher ion charge (e.g. Mg²⁺ compared with Na⁺) give stronger metallic bonding, so a higher melting point.',
          'Malleable (can be hammered into shape): the layers of ions can slide over each other while still held by the electrons.',
        ]],
        ['Common mistakes', [
          'Saying metals contain “negative ions” or “atoms”: they contain positive ions and delocalised electrons.',
          'Saying the ions move when a metal conducts: it is the electrons.',
        ]],
      ],
      g9: 'Use the precise phrase “electrostatic attraction between positive metal ions and delocalised electrons”. Examiners reject “a sea of electrons holding the atoms together” without the word attraction.',
    },
    'States of matter': {
      s: 'Solids, liquids and gases differ in how their particles are arranged and move. Changing state needs energy to overcome the forces between particles; stronger forces mean higher melting and boiling points.',
      p: [
        '<b>Solid:</b> particles in a regular arrangement, very close together, vibrating in fixed positions.',
        '<b>Liquid:</b> particles close together but randomly arranged, moving around each other.',
        '<b>Gas:</b> particles far apart, randomly arranged, moving quickly in all directions.',
        '<b>Melting and freezing:</b> happen at the melting point.',
        '<b>Boiling and condensing:</b> happen at the boiling point.',
        '<b>Energy and state changes:</b> the stronger the forces between particles, the more energy is needed, so the higher the melting or boiling point.',
        '<b>State symbols:</b> (s) solid, (l) liquid, (g) gas, (aq) aqueous, meaning dissolved in water.',
        '<b>Limitations of the particle model:</b> particles are drawn as solid spheres with no forces between them, and are not really inelastic spheres.',
      ],
      figs: [['', 'states', '']],
      more: [
        ['Predicting the state', [
          'Below the melting point: solid.',
          'Between the melting and boiling points: liquid.',
          'Above the boiling point: gas.',
        ]],
        ['Worked example', [
          'Bromine melts at −7 °C and boils at 59 °C. What is its state at 25 °C?',
          '25 °C is above −7 °C but below 59 °C, so it is a liquid ✓.',
          'Which state is it in at −20 °C? Below −7 °C, so solid ✓.',
        ]],
        ['Common mistakes', [
          'Saying particles in a solid don’t move: they vibrate.',
          'Saying “the bonds break” when water boils: the forces between molecules are overcome, not the O–H bonds.',
          'Writing (aq) for a pure liquid such as water: water is (l).',
        ]],
      ],
      g9: 'Careful with negative numbers: −20 °C is colder than −7 °C. Sketch a quick number line with the melting and boiling points marked before deciding.',
    },
    'Simple molecules': {
      s: 'Substances made of small molecules have strong covalent bonds inside each molecule but only weak intermolecular forces between molecules, so they have low melting and boiling points and don’t conduct.',
      p: [
        '<b>Intermolecular forces:</b> weak forces of attraction between molecules.',
        '<b>Melting or boiling:</b> only the weak intermolecular forces are overcome; the covalent bonds do not break.',
        '<b>Low melting and boiling points:</b> usually gases or liquids at room temperature.',
        '<b>Size and boiling point:</b> bigger molecules have stronger intermolecular forces, so higher melting and boiling points.',
        '<b>Do not conduct electricity:</b> the molecules have no overall charge, and there are no free electrons or ions.',
      ],
      figs: [['', 'structures', 'The four types of structure compared']],
      more: [
        ['Examples', [
          'Hydrogen, oxygen, chlorine, carbon dioxide, methane, water and ammonia are all simple molecular.',
          'Going down Group 7, the halogen molecules get bigger, so the boiling points rise: Cl₂ gas, Br₂ liquid, I₂ solid.',
          'Longer alkane molecules have higher boiling points than short ones for the same reason.',
        ]],
        ['Exam-style question', [
          'Explain why methane (CH₄) has a low boiling point. [2 marks]',
          '✓ Methane is made of small molecules with weak intermolecular forces.',
          '✓ Little energy is needed to overcome these forces (the covalent bonds don’t break).',
        ]],
        ['Common mistakes', [
          'Saying covalent bonds break when a simple molecular substance boils: only the intermolecular forces are overcome.',
          'Saying water conducts because it is a liquid: pure water hardly conducts.',
        ]],
      ],
      g9: 'Compare two substances by naming the force for both: “diamond: many strong covalent bonds must break; methane: only weak intermolecular forces are overcome”.',
    },
    'Polymers': {
      s: 'Polymers are very large molecules made of many repeating units joined by strong covalent bonds. Their intermolecular forces are relatively strong, so they are solids at room temperature.',
      p: [
        '<b>Polymer:</b> a very large molecule made from many small repeating units (monomers).',
        '<b>Bonds in a polymer chain:</b> atoms joined by strong covalent bonds.',
        '<b>Intermolecular forces:</b> relatively strong (because the molecules are so large), so polymers are solids at room temperature.',
        '<b>Thermosoftening polymers:</b> no cross-links between chains; they soften and melt when heated and can be reshaped.',
        '<b>Thermosetting polymers:</b> strong cross-links (covalent bonds) between chains; they do not melt when heated, but char.',
        '<b>Examples:</b> poly(ethene) (thermosoftening); the resins in kitchen worktops and plug sockets (thermosetting).',
      ],
      figs: [['', 'thermo-polymers', '']],
      more: [
        ['Representing a polymer', [
          'A repeating unit is drawn in brackets with an n outside: –[CH₂–CH₂]ₙ– for poly(ethene).',
          'n is a very large number: thousands of repeating units in each chain.',
          'How polymers are made is covered in Organic chemistry: Addition polymerisation and Condensation polymerisation.',
        ]],
        ['Common mistakes', [
          'Saying polymers have weak intermolecular forces like small molecules: theirs are stronger because the chains are long.',
          'Saying thermosetting polymers melt: their cross-links stop the chains moving apart.',
        ]],
      ],
      g9: 'Explain properties from structure: thermosoftening chains are held only by intermolecular forces, which heating overcomes; thermosetting chains are tied together by covalent cross-links, which heating doesn’t break before the polymer decomposes.',
    },
    'Giant covalent structures': {
      s: 'In giant covalent structures every atom is joined to others by strong covalent bonds in a huge network. They have very high melting points because many strong bonds must break.',
      p: [
        '<b>Giant covalent structure:</b> a huge network of atoms all linked by strong covalent bonds.',
        '<b>Examples:</b> diamond and graphite (carbon), silicon dioxide (silica, sand).',
        '<b>Very high melting and boiling points:</b> lots of energy is needed to break the many strong covalent bonds.',
        '<b>Usually do not conduct:</b> no free electrons or ions (graphite and graphene are exceptions).',
        '<b>Solubility:</b> insoluble in water.',
      ],
      figs: [['', 'structures', '']],
      more: [
        ['Silicon dioxide', [
          'Each silicon atom is bonded to four oxygen atoms, and each oxygen to two silicon atoms, in a giant structure.',
          'This is why sand is hard and has a melting point of about 1700 °C.',
        ]],
        ['Common mistakes', [
          'Saying giant covalent substances have high melting points because of “strong intermolecular forces”: there are no separate molecules; the covalent bonds themselves must break.',
        ]],
      ],
      g9: 'The word “giant” is the key: it means there are no intermolecular forces to overcome, so melting means breaking covalent bonds. That is the difference between CO₂ (gas) and SiO₂ (solid).',
    },
    'Metals and alloys': {
      s: 'Pure metals are soft because their layers of ions can slide. Alloys mix in different-sized atoms that distort the layers, so alloys are harder. Delocalised electrons make metals good conductors.',
      p: [
        '<b>High melting points:</b> most metals have strong metallic bonding.',
        '<b>Malleable:</b> layers of atoms in a pure metal can slide over each other, so it can be bent and shaped.',
        '<b>Pure metals:</b> too soft for many uses.',
        '<b>Alloy:</b> a mixture of a metal with one or more other elements (usually metals, or carbon in steel).',
        '<b>Why alloys are harder:</b> the different-sized atoms distort the regular layers, so they cannot slide over each other as easily.',
        '<b>Electrical conductors:</b> delocalised electrons carry electrical charge through the metal.',
        '<b>Thermal conductors:</b> energy is transferred by the delocalised electrons.',
      ],
      figs: [['', 'alloy', '']],
      more: [
        ['Exam-style question', [
          'Explain why an alloy of copper is harder than pure copper. [3 marks]',
          '✓ Pure copper has atoms in regular layers that can slide over each other.',
          '✓ In the alloy, atoms of a different size distort the layers.',
          '✓ So the layers cannot slide as easily.',
        ]],
        ['Common mistakes', [
          'Saying an alloy is a compound: it is a mixture.',
          'Saying the alloy is harder because it has “stronger bonds”: it is about the layers being unable to slide.',
        ]],
      ],
      g9: 'Named alloys and uses (bronze, brass, steels, gold carats) are in Using resources: Alloys as useful materials. Link any use back to the distorted layers.',
    },
    'Diamond and graphite': {
      s: 'Diamond and graphite are both giant covalent forms of carbon. In diamond each carbon makes four bonds, so it is very hard; in graphite each makes three, in layers, so it is soft and conducts.',
      p: [
        '<b>Diamond structure:</b> each carbon atom forms four covalent bonds with other carbon atoms in a rigid giant covalent structure.',
        '<b>Diamond properties:</b> very hard, very high melting point, does not conduct electricity.',
        '<b>Why diamond doesn’t conduct:</b> all four outer electrons are in bonds; there are no free electrons.',
        '<b>Graphite structure:</b> each carbon forms three covalent bonds, making layers of hexagonal rings.',
        '<b>Graphite layers:</b> no covalent bonds between layers, only weak intermolecular forces, so the layers slide over each other.',
        '<b>Graphite is soft and slippery:</b> used as a lubricant and in pencils.',
        '<b>Graphite conducts:</b> one electron from each carbon atom is delocalised and can move along the layers, carrying charge (similar to metals).',
        '<b>Graphite melting point:</b> very high, because the strong covalent bonds within layers must break.',
      ],
      figs: [['', 'diamond-graphite', '']],
      more: [
        ['Uses linked to properties', [
          '<b>Diamond:</b> cutting tools and drill tips (hardest natural substance).',
          '<b>Graphite:</b> electrodes in electrolysis (conducts, high melting point), lubricants and pencils (layers slide).',
        ]],
        ['Exam-style question', [
          'Explain why graphite conducts electricity but diamond does not. [3 marks]',
          '✓ In graphite each carbon forms 3 bonds, so one electron per atom is delocalised.',
          '✓ Delocalised electrons can move through the structure / carry charge.',
          '✓ In diamond each carbon forms 4 bonds, so there are no delocalised electrons.',
        ]],
        ['Common mistakes', [
          'Saying graphite is soft because its covalent bonds are weak: the covalent bonds are strong; it is the forces between layers that are weak.',
          'Saying graphite has a low melting point: it is very high.',
        ]],
      ],
      g9: 'Graphite is the classic “two-force” question: strong covalent bonds within layers (high melting point) and weak forces between layers (soft). Mention both to show you understand it.',
    },
    'Graphene and fullerenes': {
      s: 'Graphene is a single layer of graphite. Fullerenes are hollow carbon molecules: balls such as buckminsterfullerene (C₆₀) and tubes (carbon nanotubes). They have unusual properties used in electronics, medicine and materials.',
      p: [
        '<b>Graphene:</b> a single layer of graphite, one atom thick.',
        '<b>Graphene properties:</b> very strong, conducts electricity (delocalised electrons), very light, almost transparent.',
        '<b>Graphene uses:</b> electronics and composites.',
        '<b>Fullerenes:</b> molecules of carbon atoms with hollow shapes, based on hexagonal rings (sometimes with rings of five or seven atoms).',
        '<b>Buckminsterfullerene:</b> C₆₀, the first fullerene discovered; a hollow sphere like a football.',
        '<b>Carbon nanotubes:</b> cylindrical fullerenes with a very high length-to-diameter ratio.',
        '<b>Nanotube properties:</b> very high tensile strength and conduct electricity and heat.',
        '<b>Uses of fullerenes:</b> delivering drugs into the body, lubricants, catalysts (huge surface area), reinforcing materials such as tennis rackets.',
      ],
      figs: [['', 'carbon-forms', '']],
      more: [
        ['Why fullerenes are useful', [
          'Hollow cages can carry drug molecules inside them to a target in the body.',
          'Spherical molecules roll, which makes them good lubricants.',
          'Their huge surface area makes them good catalyst supports.',
          'Nanotubes are strong and light, so they reinforce materials.',
        ]],
        ['Common mistakes', [
          'Calling fullerenes giant covalent structures: they are molecules (C₆₀ has a fixed number of atoms), so C₆₀ has a much lower melting point than diamond.',
        ]],
      ],
      g9: 'Link each use to a property in one sentence: “nanotubes reinforce tennis rackets because they have high tensile strength and are light”.',
    },
    'Nanoparticles': {
      s: 'Nanoparticles are 1–100 nm across, only a few hundred atoms. Their huge surface area to volume ratio gives them properties different from the bulk material. They are useful but may carry health risks.',
      p: [
        '<b>Nanoscience:</b> the study of structures 1–100 nm in size, of the order of a few hundred atoms.',
        '<b>Nanoparticles:</b> 1–100 nm (1 × 10⁻⁹ to 1 × 10⁻⁷ m) across.',
        '<b>Fine particles (PM2.5):</b> 100–2500 nm (1 × 10⁻⁷ to 2.5 × 10⁻⁶ m).',
        '<b>Coarse particles (PM10):</b> 2500–10 000 nm (2.5 × 10⁻⁶ to 1 × 10⁻⁵ m); often called dust.',
        '<b>Surface area to volume ratio:</b> as the side of a cube decreases by a factor of 10, the surface area to volume ratio increases by a factor of 10.',
        '<b>Different properties:</b> nanoparticles may behave differently from the same material in bulk because of their high surface area to volume ratio.',
        '<b>Less material needed:</b> e.g. smaller amounts of a nanoparticle catalyst are needed.',
        '<b>Uses:</b> medicine (drug delivery), electronics, cosmetics and sun creams, deodorants, catalysts; silver nanoparticles are antibacterial.',
        '<b>Risks:</b> they may be absorbed into the body and cells, and their long-term effects on health and the environment are not yet fully understood.',
      ],
      figs: [['', 'particle-size', ''], ['Surface area to volume ratio', 'sav-cubes', 'Smaller cubes have a bigger surface area to volume ratio']],
      more: [
        ['Surface area to volume ratio', [
          'A cube of side 1 cm: surface area 6 × 1² = 6 cm²; volume 1³ = 1 cm³; ratio 6 : 1.',
          'A cube of side 0.1 cm: surface area 6 × 0.01 = 0.06 cm²; volume 0.001 cm³; ratio 60 : 1. Ten times smaller side → ten times bigger ratio.',
          'More of the atoms are on the surface, where reactions happen, so nanoparticles make very effective catalysts.',
        ]],
        ['Evaluating sun creams', [
          'For: nanoparticles of titanium dioxide or zinc oxide block UV well, give better skin coverage and don’t leave white marks.',
          'Against: they might enter cells and cause damage; they may harm aquatic life when washed off; long-term effects are unknown.',
        ]],
        ['Common mistakes', [
          'Mixing up nm and µm: 1 µm = 1000 nm.',
          'Saying nanoparticles are definitely harmful: the honest answer is the risks are not yet known.',
        ]],
      ],
      g9: 'Size conversions are free marks: 1 nm = 1 × 10⁻⁹ m. To compare, put both sizes in the same unit and divide; each factor of 10 is one order of magnitude.',
    },
  });

  /* ============ 4.3 Quantitative chemistry ============ */
  add('cquant', {
    'Conservation of mass': {
      s: 'Atoms are never made or destroyed in a chemical reaction, only rearranged. So the total mass of the products equals the total mass of the reactants, and equations must balance.',
      p: [
        '<b>Law of conservation of mass:</b> no atoms are lost or made during a chemical reaction, so the mass of the products equals the mass of the reactants.',
        '<b>Balanced equation:</b> has the same number of atoms of each element on both sides.',
        '<b>Balancing rule:</b> change only the big numbers in front of formulae, never the small numbers within them.',
        '<b>Using the law:</b> if you know all but one mass in a reaction, subtract to find the missing one.',
      ],
      more: [
        ['Worked example', [
          '12 g of magnesium burns to make 20 g of magnesium oxide. What mass of oxygen reacted?',
          'Mass of reactants = mass of products, so 12 + oxygen = 20 → oxygen = 8 g ✓.',
          'Balance Al + O₂ → Al₂O₃: O needs a common multiple of 2 and 3 = 6, so 3O₂ and 2Al₂O₃; then 4Al. 4Al + 3O₂ → 2Al₂O₃ ✓.',
        ]],
        ['Common mistakes', [
          'Saying mass is “used up” in a reaction: it is conserved; any apparent loss is a gas escaping (see Apparent mass changes).',
          'Changing H₂O to H₂O₂ to balance oxygen: that makes a different substance (hydrogen peroxide).',
        ]],
      ],
      g9: 'For tricky equations, balance the element that appears in the fewest formulae first, and use the lowest common multiple when one side has an odd number of atoms (as with O in Al₂O₃).',
    },
    'Relative formula mass': {
      s: 'The relative formula mass (Mr) is the sum of the relative atomic masses of all the atoms in a formula. In a balanced equation, the total Mr of the reactants equals the total Mr of the products.',
      p: [
        '<b>Relative formula mass (Mr):</b> the sum of the relative atomic masses (Ar) of all the atoms shown in the formula.',
        '<b>Example:</b> Mr of CO₂ = 12 + (16 × 2) = 44.',
        '<b>Brackets:</b> multiply everything inside by the number outside, e.g. Ca(OH)₂ = 40 + 2 × (16 + 1) = 74.',
        '<b>In a balanced equation:</b> the sum of Mr of reactants (times the big numbers) equals the sum of Mr of products.',
        '<b>Percentage by mass of an element:</b> (Ar × number of atoms of that element) ÷ Mr × 100.',
        '<b>Units:</b> Mr has no units, because it is relative to carbon-12.',
      ],
      more: [
        ['Worked example', [
          'Mr of CaCO₃ = 40 + 12 + (3 × 16) = 100 ✓.',
          'Mr of Ca(OH)₂ = 40 + 2 × (16 + 1) = 74 ✓.',
          'Percentage by mass of Ca in CaCO₃ = 40 ÷ 100 × 100 = 40% ✓.',
          'Percentage by mass of N in NH₄NO₃ (Mr = 14 + 4 + 14 + 48 = 80): (2 × 14) ÷ 80 × 100 = 35% ✓.',
        ]],
        ['Check with an equation', [
          '2Mg + O₂ → 2MgO: reactants 2 × 24 + 32 = 80; products 2 × 40 = 80 ✓. Equal totals confirm the equation balances.',
        ]],
        ['Common mistakes', [
          'Forgetting to multiply the whole bracket: in Ca(OH)₂ both O and H are doubled.',
          'Using atomic numbers instead of relative atomic masses (use the bigger number in the periodic table).',
        ]],
      ],
      g9: 'For percentage by mass, count how many atoms of the element are in the formula: in NH₄NO₃ there are two nitrogens, which is the step most students miss.',
    },
    'Apparent mass changes': {
      s: 'Some reactions seem to gain or lose mass. This is because a gas has joined from the air or escaped into it; mass is still conserved.',
      p: [
        '<b>Apparent mass change:</b> mass seems to change because a reactant or product is a gas that hasn’t been accounted for.',
        '<b>Mass increases:</b> a reactant is a gas from the air, e.g. metal + oxygen → metal oxide.',
        '<b>Mass decreases:</b> a product is a gas that escapes, e.g. thermal decomposition of a carbonate releases CO₂.',
        '<b>Closed system:</b> if nothing can enter or leave (e.g. a sealed flask), the mass stays the same.',
        '<b>Thermal decomposition:</b> breaking down a substance by heating, e.g. CaCO₃ → CaO + CO₂.',
      ],
      figs: [['', 'mass-change', '']],
      more: [
        ['Worked example', [
          '10.0 g of copper carbonate is heated and the mass falls to 6.4 g. Explain why. [2 marks]',
          '✓ Carbon dioxide gas is produced (CuCO₃ → CuO + CO₂).',
          '✓ It escapes into the air, so its mass (3.6 g) is not measured.',
        ]],
        ['Common mistakes', [
          'Saying mass has been “destroyed” or “used up”.',
          'Saying burning magnesium gains mass “because it gets heavier when hot”: it gains oxygen atoms from the air.',
        ]],
      ],
      g9: 'Always name the gas and say whether it enters or leaves; for full marks, show the mass of gas by subtraction.',
    },
    'Uncertainty': {
      s: 'Every measurement has some uncertainty. Repeat readings let you calculate a mean, and half the range gives an estimate of the uncertainty.',
      p: [
        '<b>Uncertainty:</b> the amount by which a measurement could differ from the true value.',
        '<b>Mean:</b> add the repeat readings and divide by how many there are (leave out anomalies).',
        '<b>Range:</b> largest reading − smallest reading.',
        '<b>Estimating uncertainty:</b> ± half the range, written as mean ± uncertainty.',
        '<b>Resolution:</b> the smallest change an instrument can show; a burette reads to 0.05 cm³.',
        '<b>Reducing uncertainty:</b> use instruments with a higher resolution and take repeat readings.',
      ],
      more: [
        ['Worked example', [
          'Readings: 24.0, 24.4, 24.2 cm³. Mean = 72.6 ÷ 3 = 24.2 cm³ ✓.',
          'Range = 24.4 − 24.0 = 0.4 cm³, so uncertainty = ±0.2 cm³ ✓.',
          'Result: 24.2 ± 0.2 cm³.',
        ]],
        ['Key words in practicals', [
          '<b>Accurate:</b> close to the true value.',
          '<b>Precise:</b> repeat readings are close together.',
          '<b>Repeatable:</b> the same person with the same method gets similar results.',
          '<b>Reproducible:</b> a different person or method gets similar results.',
          '<b>Random error:</b> unpredictable scatter; reduced by repeating and averaging.',
          '<b>Systematic error:</b> every reading out by the same amount, e.g. a balance not zeroed.',
        ]],
        ['Common mistakes', [
          'Giving the whole range as the uncertainty: it is half the range.',
          'Including an anomalous result in the mean.',
        ]],
      ],
      g9: 'If two means have uncertainty ranges that overlap, you can’t be sure they are really different. Saying this shows a top-level understanding of data.',
    },
    'The mole': {
      s: '(HT) Chemists count particles in moles. One mole contains 6.02 × 10²³ particles, and its mass in grams equals the relative formula mass.',
      p: [
        '<b>Mole (mol):</b> the unit for amount of substance.',
        '<b>Avogadro constant:</b> 6.02 × 10²³ particles (atoms, molecules or ions) per mole.',
        '<b>Mass of one mole:</b> the relative formula mass in grams, e.g. 1 mol of CO₂ = 44 g.',
        '<b>Moles equation:</b> moles = mass (g) ÷ Mr.',
        '<b>Rearranged:</b> mass = moles × Mr; Mr = mass ÷ moles.',
        '<b>Number of particles:</b> moles × 6.02 × 10²³.',
        '<b>Same number:</b> one mole of any substance contains the same number of particles as one mole of any other.',
      ],
      figs: [['', 'moles-triangle', 'Cover the quantity you want']],
      more: [
        ['Worked example', [
          'How many moles in 22 g of CO₂? Mr = 12 + 32 = 44. Moles = 22 ÷ 44 = 0.5 mol ✓.',
          'Number of molecules = 0.5 × 6.02 × 10²³ = 3.01 × 10²³ ✓.',
          'Number of atoms in that CO₂: each molecule has 3 atoms, so 3 × 3.01 × 10²³ = 9.03 × 10²³.',
          'Mass of 0.2 mol of NaOH (Mr 40): 0.2 × 40 = 8 g.',
        ]],
        ['Common mistakes', [
          'Using Ar for an element that exists as molecules: 1 mol of O₂ is 32 g, not 16 g.',
          'Writing 6.02 × 10²³ as 6.02²³ on a calculator: use the ×10ˣ (EXP) button.',
        ]],
      ],
      g9: 'Watch whether the question asks for molecules or atoms: multiply by the number of atoms in the formula to go from molecules to atoms.',
    },
    'Masses from equations': {
      s: '(HT) A balanced equation gives the ratio of moles that react. Convert mass to moles, use the ratio, then convert back to mass.',
      p: [
        '<b>Big numbers in an equation:</b> give the ratio of moles of each substance.',
        '<b>Step 1:</b> moles of the substance you know = mass ÷ Mr.',
        '<b>Step 2:</b> use the ratio from the balanced equation to find the moles of the substance you want.',
        '<b>Step 3:</b> mass of the substance you want = moles × Mr.',
      ],
      figs: [['', 'reacting-mass', '']],
      more: [
        ['Worked example', [
          'What mass of magnesium oxide forms from 6 g of magnesium? 2Mg + O₂ → 2MgO.',
          'Moles of Mg = 6 ÷ 24 = 0.25 mol ✓.',
          'Ratio Mg : MgO = 2 : 2 = 1 : 1, so 0.25 mol MgO ✓.',
          'Mass of MgO = 0.25 × 40 = 10 g ✓.',
        ]],
        ['Exam-style question', [
          'What mass of iron is made from 32 g of iron(III) oxide? Fe₂O₃ + 3CO → 2Fe + 3CO₂ (Ar: Fe 56, O 16). [3 marks]',
          '✓ Mr Fe₂O₃ = 160; moles = 32 ÷ 160 = 0.2 mol.',
          '✓ Ratio 1 : 2, so moles of Fe = 0.4 mol.',
          '✓ Mass of Fe = 0.4 × 56 = 22.4 g.',
        ]],
        ['Common mistakes', [
          'Using the ratio on masses instead of moles.',
          'Multiplying the Mr by the big number as well as using the ratio (counting it twice).',
        ]],
      ],
      g9: 'Lay out the three steps on separate lines with units. If you slip in step 3, the method marks for steps 1 and 2 are still awarded.',
    },
    'Balancing using moles': {
      s: '(HT) Reacting masses can be used to work out a balanced equation: convert each mass to moles and find the simplest whole-number ratio.',
      p: [
        '<b>Step 1:</b> convert each mass to moles (mass ÷ Mr).',
        '<b>Step 2:</b> divide every answer by the smallest number of moles.',
        '<b>Step 3:</b> if needed, multiply to get whole numbers.',
        '<b>Step 4:</b> use the whole-number ratio as the big numbers in the equation.',
      ],
      more: [
        ['Worked example', [
          '8 g of methane (CH₄) reacts with 32 g of oxygen to give 22 g of CO₂ and 18 g of water.',
          'Moles: CH₄ 8 ÷ 16 = 0.5; O₂ 32 ÷ 32 = 1; CO₂ 22 ÷ 44 = 0.5; H₂O 18 ÷ 18 = 1 ✓.',
          'Divide by the smallest (0.5): 1 : 2 : 1 : 2 ✓.',
          'So CH₄ + 2O₂ → CO₂ + 2H₂O ✓.',
        ]],
        ['Exam-style question', [
          '4.6 g of sodium reacts with 1.6 g of oxygen to make sodium oxide (Na₂O). Write the balanced equation. [3 marks]',
          '✓ Moles Na = 4.6 ÷ 23 = 0.2; moles O₂ = 1.6 ÷ 32 = 0.05; moles Na₂O = 6.2 ÷ 62 = 0.1.',
          '✓ Ratio 0.2 : 0.05 : 0.1 = 4 : 1 : 2.',
          '✓ 4Na + O₂ → 2Na₂O.',
        ]],
      ],
      g9: 'If a mass of a product isn’t given, find it with conservation of mass first (total reactant mass − other products).',
    },
    'Limiting reactants': {
      s: '(HT) The reactant that is completely used up is the limiting reactant; it decides how much product forms. The other reactant is in excess.',
      p: [
        '<b>Limiting reactant:</b> the reactant that is completely used up, which limits the amount of product.',
        '<b>In excess:</b> the other reactant; some is left over at the end.',
        '<b>Why use an excess:</b> to make sure all of the more valuable reactant reacts.',
        '<b>Amount of product:</b> depends on the moles of the limiting reactant.',
        '<b>Finding it:</b> work out the moles of each reactant, then use the equation ratio to see which runs out first.',
      ],
      more: [
        ['Worked example', [
          '2.4 g of magnesium with 0.1 mol of HCl: Mg + 2HCl → MgCl₂ + H₂.',
          'Moles Mg = 2.4 ÷ 24 = 0.1 mol, which needs 2 × 0.1 = 0.2 mol HCl ✓.',
          'Only 0.1 mol HCl is present, so HCl is limiting and Mg is in excess ✓.',
          'Moles of H₂ = 0.1 ÷ 2 = 0.05 mol (ratio HCl : H₂ = 2 : 1) ✓.',
        ]],
        ['Graphs', [
          'If you add more and more of one reactant, the amount of product rises then levels off: the levelling off shows the other reactant has become limiting.',
        ]],
        ['Common mistakes', [
          'Deciding the limiting reactant from the smaller mass or the smaller number of moles without using the ratio.',
        ]],
      ],
      g9: 'Divide each reactant’s moles by its big number in the equation: the smaller answer is the limiting reactant. This shortcut always works.',
    },
    'Concentration of solutions': {
      s: 'Concentration tells you how much solute is dissolved in a volume of solution. In g/dm³, it is the mass of solute divided by the volume in dm³.',
      p: [
        '<b>Solute:</b> the substance that dissolves; <b>solvent:</b> the liquid it dissolves in; together they make a solution.',
        '<b>Concentration (g/dm³):</b> mass of solute (g) ÷ volume of solution (dm³).',
        '<b>Converting volume:</b> 1 dm³ = 1000 cm³, so divide cm³ by 1000 to get dm³.',
        '<b>Mass of solute:</b> concentration × volume (dm³).',
        '<b>More concentrated:</b> more solute in the same volume of solution.',
        '<b>(HT) Changing concentration:</b> adding more solute increases it; adding more solvent (diluting) decreases it.',
      ],
      figs: [['', 'conc-triangle', '']],
      more: [
        ['Worked example', [
          '10 g of salt in 250 cm³: volume = 250 ÷ 1000 = 0.25 dm³ ✓.',
          'Concentration = 10 ÷ 0.25 = 40 g/dm³ ✓.',
          'What mass is in 50 cm³ of this solution? 40 × 0.050 = 2 g.',
        ]],
        ['Common mistakes', [
          'Forgetting to convert cm³ to dm³ (divide by 1000).',
          'Dividing volume by mass instead of mass by volume.',
        ]],
      ],
      g9: 'Check your answer makes sense: a smaller volume with the same mass must give a bigger concentration. If halving the volume didn’t double your answer, recheck the conversion.',
    },
    'Percentage yield': {
      s: 'The yield is the amount of product made. It is usually less than the maximum possible, so percentage yield compares what you made with what you should have made.',
      p: [
        '<b>Yield:</b> the amount of product obtained.',
        '<b>Theoretical (maximum) yield:</b> the mass calculated from the balanced equation, if all the reactant turned into product.',
        '<b>Percentage yield:</b> (mass of product actually made ÷ maximum theoretical mass) × 100.',
        '<b>Reason for low yield 1:</b> the reaction may not go to completion because it is reversible.',
        '<b>Reason for low yield 2:</b> some product may be lost when it is separated from the reaction mixture (e.g. left on filter paper).',
        '<b>Reason for low yield 3:</b> some reactants may react in unexpected ways (side reactions).',
      ],
      figs: [['', 'yield-economy', '']],
      more: [
        ['Worked example', [
          'Theoretical yield 20 g; actual yield 15 g. Percentage yield = 15 ÷ 20 × 100 = 75% ✓.',
          '(HT) 4.0 g of calcium carbonate is heated. 2.0 g of calcium oxide is collected. CaCO₃ → CaO + CO₂.',
          'Moles CaCO₃ = 4.0 ÷ 100 = 0.04; ratio 1 : 1 so 0.04 mol CaO; theoretical mass = 0.04 × 56 = 2.24 g ✓.',
          'Percentage yield = 2.0 ÷ 2.24 × 100 = 89% ✓.',
        ]],
        ['Common mistakes', [
          'Dividing the theoretical by the actual mass (gives over 100%).',
          'Saying atoms are “lost” in the reaction: atoms are conserved; product is lost in handling.',
        ]],
      ],
      g9: 'A yield over 100% means the product is impure or still wet (e.g. contains water). Spotting that in an evaluation question earns credit.',
    },
    'Atom economy': {
      s: 'Atom economy measures how much of the starting materials ends up in the useful product. A high atom economy means less waste.',
      p: [
        '<b>Atom economy:</b> a measure of the amount of starting materials that end up as useful products.',
        '<b>Calculating atom economy:</b> (Mr of desired product ÷ sum of Mr of all reactants) × 100, using the balanced equation.',
        '<b>100% atom economy:</b> only one product, e.g. addition reactions such as ethene + hydrogen → ethane.',
        '<b>Why high atom economy matters:</b> it is better for sustainable development and cheaper, because fewer resources are wasted.',
        '<b>By-products:</b> selling or using them improves the economics of a low atom economy reaction.',
        '<b>Choosing a reaction pathway:</b> depends on atom economy, yield, rate, equilibrium position and how useful the by-products are.',
      ],
      figs: [['', 'yield-economy', '']],
      more: [
        ['Worked example', [
          'Making quicklime: CaCO₃ → CaO + CO₂. Atom economy = 56 ÷ 100 × 100 = 56% ✓.',
          'Making hydrogen: CH₄ + H₂O → CO + 3H₂. Atom economy for hydrogen = (3 × 2) ÷ (16 + 18) × 100 = 17.6% ✓. Use the big number for the product.',
        ]],
        ['Atom economy vs yield', [
          'Yield is about how much product you actually get; atom economy is about how much of the reactants could possibly end up in the product.',
          'A reaction can have a 100% yield and still a low atom economy, if it makes lots of waste by-product.',
        ]],
        ['Common mistakes', [
          'Using only one reactant’s Mr: add the Mr of all the reactants (times their big numbers).',
        ]],
      ],
      g9: 'In evaluation questions, compare two routes on more than atom economy: a route with a lower atom economy but useful by-products, a faster rate or a higher yield may still be chosen.',
    },
    'Concentration in mol/dm³': {
      s: '(HT) Concentration can be given in mol/dm³: moles divided by volume in dm³. Titration results are used with this to find an unknown concentration.',
      p: [
        '<b>Concentration (mol/dm³):</b> moles of solute ÷ volume of solution (dm³).',
        '<b>Moles in a solution:</b> concentration (mol/dm³) × volume (dm³).',
        '<b>Converting mol/dm³ to g/dm³:</b> multiply by Mr.',
        '<b>Converting g/dm³ to mol/dm³:</b> divide by Mr.',
        '<b>Titration calculation:</b> moles of the known solution → ratio from the equation → moles of the other → concentration = moles ÷ volume.',
      ],
      figs: [['', 'titration-calc', '']],
      more: [
        ['Worked example', [
          '25.0 cm³ of NaOH is neutralised by 20.0 cm³ of 0.100 mol/dm³ HCl. NaOH + HCl → NaCl + H₂O.',
          'Moles HCl = 0.100 × 20.0 ÷ 1000 = 0.00200 mol ✓.',
          'Ratio 1 : 1, so moles NaOH = 0.00200 mol ✓.',
          'Concentration NaOH = 0.00200 ÷ (25.0 ÷ 1000) = 0.0800 mol/dm³ ✓.',
          'In g/dm³: 0.0800 × 40 = 3.20 g/dm³ ✓.',
        ]],
        ['Exam-style question', [
          '25.0 cm³ of sulfuric acid is neutralised by 30.0 cm³ of 0.200 mol/dm³ NaOH. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O. Find the acid’s concentration. [3 marks]',
          '✓ Moles NaOH = 0.200 × 0.0300 = 0.00600 mol.',
          '✓ Ratio 1 : 2, so moles H₂SO₄ = 0.00300 mol.',
          '✓ Concentration = 0.00300 ÷ 0.0250 = 0.120 mol/dm³.',
        ]],
        ['Common mistakes', [
          'Forgetting the ratio when it isn’t 1 : 1 (sulfuric acid needs 2 NaOH).',
          'Using the wrong volume: each solution’s own volume goes with its own concentration.',
        ]],
      ],
      g9: 'Keep 3 significant figures throughout and don’t round in the middle; titration answers are usually marked to 3 s.f.',
    },
    'Volumes of gases': {
      s: '(HT) At the same temperature and pressure, one mole of any gas has the same volume: 24 dm³ at room temperature and pressure.',
      p: [
        '<b>Equal volumes:</b> equal amounts (moles) of gases occupy the same volume under the same conditions of temperature and pressure.',
        '<b>Molar volume:</b> one mole of any gas occupies 24 dm³ at room temperature and pressure (RTP: 20 °C and 1 atmosphere).',
        '<b>Volume of gas (dm³):</b> moles × 24.',
        '<b>Moles of gas:</b> volume (dm³) ÷ 24, or volume (cm³) ÷ 24 000.',
        '<b>Volume ratios:</b> for reacting gases, the volume ratio equals the mole ratio from the equation.',
      ],
      figs: [['', 'gas-volume', '']],
      more: [
        ['Worked example', [
          'Volume of 0.25 mol of CO₂ at RTP = 0.25 × 24 = 6 dm³ (6000 cm³) ✓.',
          'In N₂ + 3H₂ → 2NH₃, 10 dm³ of N₂ needs 30 dm³ of H₂ and makes 20 dm³ of NH₃ ✓.',
          'What volume of CO₂ forms when 5.0 g of CaCO₃ reacts with excess acid? Moles = 5.0 ÷ 100 = 0.05 mol; ratio 1 : 1; volume = 0.05 × 24 = 1.2 dm³ ✓.',
        ]],
        ['Common mistakes', [
          'Using 24 with a volume in cm³: use 24 000 for cm³.',
          'Applying volume ratios to solids or liquids: they only work for gases.',
        ]],
      ],
      g9: 'Mass to gas volume is two steps: mass → moles (÷ Mr), then moles → volume (× 24). Use the equation ratio in between if the gas is a different substance.',
    },
  });

  /* ============ 4.4 Chemical changes ============ */
  add('cchange', {
    'Metal oxides': {
      s: 'Metals react with oxygen to form metal oxides. Gaining oxygen is oxidation; losing oxygen is reduction.',
      p: [
        '<b>Metal + oxygen:</b> → metal oxide, e.g. 2Mg + O₂ → 2MgO; 2Ca + O₂ → 2CaO.',
        '<b>Oxidation (oxygen definition):</b> the gain of oxygen.',
        '<b>Reduction (oxygen definition):</b> the loss of oxygen.',
        '<b>Redox reaction:</b> one where oxidation and reduction happen at the same time.',
        '<b>Metal oxides are bases:</b> they react with acids to make a salt and water.',
      ],
      more: [
        ['Spotting oxidation and reduction', [
          'In 2CuO + C → 2Cu + CO₂, copper oxide loses oxygen (reduced) and carbon gains oxygen (oxidised).',
          'The substance that removes the oxygen (carbon here) is called the reducing agent.',
          'Rusting and burning (combustion) are oxidation reactions.',
        ]],
        ['Common mistakes', [
          'Saying “oxidation is adding oxygen to a reaction”: it is a substance gaining oxygen.',
          'Forgetting that oxygen is O₂ when balancing.',
        ]],
      ],
      g9: 'In a redox question, name which substance is oxidised and which is reduced, and say what each gains or loses. One without the other is only half the answer.',
    },
    'The reactivity series': {
      s: 'The reactivity series lists metals by how easily they form positive ions. A more reactive metal displaces a less reactive metal from its compounds.',
      p: [
        '<b>Order (most to least reactive):</b> potassium, sodium, lithium, calcium, magnesium, (carbon), zinc, iron, (hydrogen), copper, silver, gold.',
        '<b>Reactivity:</b> depends on how easily a metal loses electrons to form positive ions.',
        '<b>With water:</b> potassium, sodium and lithium react vigorously; calcium reacts more slowly; magnesium reacts only very slowly (faster with steam); metals below are very slow or don’t react.',
        '<b>With dilute acids:</b> metals above hydrogen react to produce hydrogen; copper, silver and gold do not react.',
        '<b>Displacement:</b> a more reactive metal displaces a less reactive metal from its compound, e.g. Mg + CuSO₄ → MgSO₄ + Cu.',
        '<b>Carbon and hydrogen:</b> non-metals included in the series to compare with metals.',
      ],
      figs: [['', 'reactivity-series', '']],
      more: [
        ['Placing metals in order', [
          'Compare how vigorously metals react with water or dilute acid: count bubbles, measure temperature rise or time to dissolve.',
          'Use displacement: if metal X displaces metal Y from a solution, X is more reactive.',
          'Displacing copper from copper sulfate: the blue colour fades and a brown/pink solid forms on the more reactive metal.',
        ]],
        ['Exam-style question', [
          'Iron is added to copper sulfate solution. Describe and explain what you would see. [3 marks]',
          '✓ A brown/pink coating (copper) forms on the iron.',
          '✓ The blue solution fades (becomes pale green).',
          '✓ Because iron is more reactive than copper and displaces it.',
        ]],
        ['Common mistakes', [
          'Saying a less reactive metal displaces a more reactive one.',
          'Writing “copper sulfate is displaced”: the copper is displaced from copper sulfate.',
        ]],
      ],
      g9: 'A mnemonic for the order: “Please Send Lions, Cats, Monkeys, Cute Zebras In Hot Countries, Signed Gordon” (K, Na, Li, Ca, Mg, C, Zn, Fe, H, Cu, Ag, Au).',
    },
    'Extracting metals': {
      s: 'Unreactive metals such as gold are found as the element. Metals less reactive than carbon are extracted by reduction with carbon; metals more reactive than carbon need electrolysis.',
      p: [
        '<b>Ore:</b> a rock containing enough metal compound to make it worth extracting the metal.',
        '<b>Native metals:</b> unreactive metals such as gold are found in the Earth as the metal itself.',
        '<b>Most metals:</b> are found as compounds (often oxides) and need chemical reactions to extract them.',
        '<b>Reduction with carbon:</b> metals less reactive than carbon (e.g. iron, zinc, copper) are extracted by heating their oxides with carbon.',
        '<b>Iron extraction:</b> 2Fe₂O₃ + 3C → 4Fe + 3CO₂. Iron oxide is reduced; carbon is oxidised.',
        '<b>Electrolysis:</b> metals more reactive than carbon (e.g. aluminium) are extracted by electrolysis, which is expensive because it uses a lot of energy.',
      ],
      figs: [['', 'reactivity-series', 'Carbon’s position decides the method']],
      more: [
        ['Choosing the method', [
          'The method depends on the metal’s reactivity: carbon can only take oxygen away from a metal that is less reactive than carbon.',
          'Reduction with carbon is cheaper than electrolysis, so it is used wherever possible.',
          'Low-grade ores (little metal) can be used with biological methods: see Using resources: Alternative methods of extracting metals.',
        ]],
        ['Exam-style question', [
          'Explain why aluminium is extracted by electrolysis and not by heating with carbon. [2 marks]',
          '✓ Aluminium is more reactive than carbon.',
          '✓ So carbon cannot reduce aluminium oxide / remove the oxygen.',
        ]],
        ['Common mistakes', [
          'Saying iron is extracted by electrolysis.',
          'Saying carbon is “more reactive than all metals”: it is between magnesium and zinc.',
        ]],
      ],
      g9: 'The economic argument earns extra marks: electrolysis needs huge amounts of electricity (and heat to melt the ore), so it is only used when carbon reduction is impossible.',
    },
    'Oxidation and reduction in terms of electrons': {
      s: '(HT) OIL RIG: Oxidation Is Loss of electrons; Reduction Is Gain of electrons. Ionic equations show only the particles that change.',
      p: [
        '<b>Oxidation:</b> loss of electrons.',
        '<b>Reduction:</b> gain of electrons.',
        '<b>OIL RIG:</b> Oxidation Is Loss, Reduction Is Gain (of electrons).',
        '<b>Ionic equation:</b> shows only the particles that change, e.g. Mg + Cu²⁺ → Mg²⁺ + Cu.',
        '<b>Spectator ions:</b> ions that are not changed in the reaction, so are left out of ionic equations (e.g. SO₄²⁻).',
        '<b>Half equation:</b> shows the electrons for just the oxidation or just the reduction, e.g. Mg → Mg²⁺ + 2e⁻.',
      ],
      figs: [['', 'oilrig', '']],
      more: [
        ['Worked example', [
          'Mg + CuSO₄ → MgSO₄ + Cu. Write the ionic equation and say what is oxidised and reduced.',
          'Sulfate ions are unchanged (spectators), so: Mg + Cu²⁺ → Mg²⁺ + Cu ✓.',
          'Half equations: Mg → Mg²⁺ + 2e⁻ (oxidation) ✓; Cu²⁺ + 2e⁻ → Cu (reduction) ✓.',
          'Magnesium atoms are oxidised (lose 2 electrons); copper ions are reduced (gain 2 electrons) ✓.',
        ]],
        ['Common mistakes', [
          'Saying the copper sulfate is reduced: be precise, it is the copper ions.',
          'Putting electrons on the wrong side: in oxidation they are products (right side).',
        ]],
      ],
      g9: 'Check a half equation by charge: Mg → Mg²⁺ + 2e⁻ has 0 on the left and +2 − 2 = 0 on the right. If the charges don’t balance, the electrons are wrong.',
    },
    'Acids and metals': {
      s: 'Acids react with metals above hydrogen in the reactivity series to make a salt and hydrogen. The acid decides the type of salt.',
      p: [
        '<b>Metal + acid:</b> → salt + hydrogen, e.g. Zn + 2HCl → ZnCl₂ + H₂.',
        '<b>Hydrochloric acid (HCl):</b> makes chlorides.',
        '<b>Sulfuric acid (H₂SO₄):</b> makes sulfates.',
        '<b>Nitric acid (HNO₃):</b> makes nitrates.',
        '<b>Which metals react:</b> only those above hydrogen in the reactivity series; copper, silver and gold don’t react.',
        '<b>Test for hydrogen:</b> a lit splint gives a squeaky pop.',
        '<b>(HT) Redox:</b> the metal is oxidised (loses electrons) and hydrogen ions are reduced (gain electrons) to hydrogen gas.',
      ],
      figs: [['', 'acid-reactions', ''], ['Naming salts', 'salt-names', '']],
      more: [
        ['Naming salts', [
          'The first part comes from the metal; the second from the acid: magnesium + sulfuric acid → magnesium sulfate + hydrogen.',
        ]],
        ['Worked example (HT)', [
          'Zn + 2H⁺ → Zn²⁺ + H₂.',
          'Zn → Zn²⁺ + 2e⁻: zinc is oxidised ✓.',
          '2H⁺ + 2e⁻ → H₂: hydrogen ions are reduced ✓.',
        ]],
        ['Common mistakes', [
          'Saying the salt from hydrochloric acid is a “chlorate”: it is a chloride.',
          'Writing H instead of H₂ for hydrogen gas.',
        ]],
      ],
      g9: 'More reactive metals fizz faster with acid. Use the rate of bubbling as evidence for the order of reactivity and link it to how easily the metal forms positive ions.',
    },
    'Neutralisation': {
      s: 'Acids are neutralised by alkalis and bases to make a salt and water, and by carbonates to make a salt, water and carbon dioxide. The key reaction is H⁺ + OH⁻ → H₂O.',
      p: [
        '<b>Base:</b> a substance that neutralises an acid, e.g. metal oxides and metal hydroxides.',
        '<b>Alkali:</b> a soluble base, e.g. sodium hydroxide; it forms OH⁻ ions in water.',
        '<b>Acid + metal hydroxide:</b> → salt + water, e.g. HCl + NaOH → NaCl + H₂O.',
        '<b>Acid + metal oxide:</b> → salt + water, e.g. CuO + H₂SO₄ → CuSO₄ + H₂O.',
        '<b>Acid + metal carbonate:</b> → salt + water + carbon dioxide, e.g. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.',
        '<b>Neutralisation ionic equation:</b> H⁺(aq) + OH⁻(aq) → H₂O(l).',
        '<b>Formula of a salt:</b> worked out from the charges on its ions, e.g. K⁺ and SO₄²⁻ give K₂SO₄.',
      ],
      figs: [['', 'acid-reactions', '']],
      more: [
        ['Worked example', [
          'Write the balanced equation for magnesium oxide + nitric acid.',
          'Salt: magnesium nitrate, Mg²⁺ and NO₃⁻ → Mg(NO₃)₂ ✓.',
          'MgO + 2HNO₃ → Mg(NO₃)₂ + H₂O ✓.',
        ]],
        ['Observations', [
          'With a carbonate you see fizzing; the gas turns limewater milky (carbon dioxide).',
          'Insoluble bases (e.g. black copper oxide) disappear as they react, often giving a coloured solution (blue copper sulfate).',
        ]],
        ['Common mistakes', [
          'Saying all bases are alkalis: only soluble bases are alkalis.',
          'Forgetting carbon dioxide as a product with carbonates.',
        ]],
      ],
      g9: 'Remember the products by pattern: every acid reaction gives a salt; metals add hydrogen; bases add water; carbonates add water and carbon dioxide.',
    },
    'Making soluble salts': {
      s: 'A soluble salt is made by adding an excess of an insoluble solid (metal, oxide, hydroxide or carbonate) to an acid, filtering off the excess, then crystallising the salt from the solution.',
      p: [
        '<b>Step 1:</b> warm the dilute acid and add the insoluble solid a little at a time, stirring.',
        '<b>Step 2:</b> keep adding until no more reacts and some solid is left: it is in excess.',
        '<b>Why excess:</b> makes sure all the acid has reacted, so the salt is not contaminated with acid.',
        '<b>Step 3:</b> filter to remove the excess solid.',
        '<b>Step 4:</b> heat the solution in an evaporating basin to evaporate some of the water, until crystals start to form.',
        '<b>Step 5:</b> leave to cool so crystals form, then pat dry with filter paper.',
        '<b>Required practical:</b> making pure, dry copper sulfate crystals from copper oxide and dilute sulfuric acid.',
      ],
      figs: [['', 'soluble-salt', '']],
      more: [
        ['Copper sulfate practical in detail', [
          'Warm 50 cm³ of dilute sulfuric acid gently (it speeds up the reaction). Don’t boil it.',
          'Add black copper oxide powder a spatula at a time; it dissolves and the solution turns blue.',
          'When black powder stays undissolved, the copper oxide is in excess and all the acid has reacted.',
          'Filter; the blue filtrate is copper sulfate solution.',
          'Evaporate to about half its volume on a water bath, then leave to crystallise. Blue copper sulfate crystals form.',
          'Safety: wear eye protection; copper oxide and copper sulfate are harmful.',
        ]],
        ['Exam-style question', [
          'Why is the copper oxide added in excess? [1 mark]',
          '✓ To make sure all the acid reacts / is used up.',
          'How do you know when it is in excess? [1 mark]',
          '✓ Solid copper oxide is left / no longer dissolves.',
        ]],
        ['Common mistakes', [
          'Heating to dryness: it makes small crystals and can decompose the salt (it drives off water of crystallisation).',
          'Filtering before the solid is in excess.',
        ]],
      ],
      g9: 'For a 6-mark method, give the reason for each step: excess (all acid reacts), filter (remove unreacted solid), evaporate partly then cool (larger, purer crystals).',
    },
    'The pH scale': {
      s: 'pH measures how acidic or alkaline a solution is, on a scale from 0 to 14. Acids make H⁺ ions in water; alkalis make OH⁻ ions.',
      p: [
        '<b>pH scale:</b> 0–14; pH 7 is neutral.',
        '<b>Acids:</b> produce hydrogen ions (H⁺) in aqueous solution; pH below 7.',
        '<b>Alkalis:</b> produce hydroxide ions (OH⁻) in aqueous solution; pH above 7.',
        '<b>Universal indicator:</b> changes colour to show pH: red (strong acid), orange/yellow (weak acid), green (neutral), blue (weak alkali), purple (strong alkali).',
        '<b>pH probe (pH meter):</b> gives a more precise numerical value.',
        '<b>Neutralisation and pH:</b> adding alkali to acid raises the pH towards 7; adding acid to alkali lowers it.',
      ],
      figs: [['', 'ph-scale', '']],
      more: [
        ['pH curves', [
          'If alkali is added to acid gradually, the pH starts low, rises slowly, jumps sharply near the neutralisation point, then levels off high.',
          'The middle of the steep part shows the volume needed for neutralisation.',
        ]],
        ['Common mistakes', [
          'Saying a low pH means a weak acid: a lower pH means more acidic.',
          'Saying an alkali contains H⁺ ions.',
        ]],
      ],
      g9: 'Prefer a pH probe in evaluations: it gives a precise reading and avoids judging colours by eye, which is subjective.',
    },
    'Strong and weak acids': {
      s: '(HT) A strong acid is fully ionised in water; a weak acid is only partly ionised. Strength is different from concentration. A fall of 1 pH unit means 10 times more H⁺ ions.',
      p: [
        '<b>Strong acid:</b> completely ionised in aqueous solution, e.g. hydrochloric, nitric and sulfuric acids.',
        '<b>Weak acid:</b> only partially ionised in aqueous solution, e.g. ethanoic, citric and carbonic acids.',
        '<b>Concentration:</b> the amount of acid in a given volume of solution (dilute or concentrated).',
        '<b>Strength:</b> how completely the acid ionises (strong or weak).',
        '<b>Strength and pH:</b> for a given concentration, the stronger the acid, the lower the pH.',
        '<b>pH and H⁺:</b> as pH decreases by one unit, the hydrogen ion concentration increases by a factor of 10.',
      ],
      figs: [['', 'strong-weak', '']],
      more: [
        ['Equations', [
          'Strong: HCl → H⁺ + Cl⁻ (all molecules ionise).',
          'Weak: CH₃COOH ⇌ H⁺ + CH₃COO⁻ (reversible; most molecules stay un-ionised).',
        ]],
        ['Worked example', [
          'How many times more H⁺ ions are in a solution of pH 2 than pH 5?',
          'Difference = 3 pH units → 10 × 10 × 10 = 10³ = 1000 times ✓.',
        ]],
        ['Comparing reactions', [
          'Same concentration of hydrochloric and ethanoic acid with magnesium: both make the same total volume of hydrogen, but hydrochloric acid reacts faster because it has a higher concentration of H⁺ ions.',
        ]],
        ['Common mistakes', [
          'Using “strong” to mean concentrated, or “weak” to mean dilute.',
          'Saying a pH change of 2 means twice as many H⁺ ions: it is 100 times.',
        ]],
      ],
      g9: 'A dilute strong acid and a concentrated weak acid can have the same pH. Use both words correctly in the same answer to show you understand the difference.',
    },
    'Titrations': {
      s: 'A titration measures exactly how much acid neutralises a known volume of alkali (or the reverse). The results can be used to find an unknown concentration.',
      p: [
        '<b>Pipette:</b> measures exactly 25.0 cm³ of one solution (usually the alkali) into a conical flask.',
        '<b>Burette:</b> adds the other solution (usually the acid) and measures the volume added, to 0.05 cm³.',
        '<b>Indicator:</b> a single-colour-change indicator, e.g. phenolphthalein (pink in alkali → colourless) or methyl orange (yellow in alkali → red in acid).',
        '<b>End point:</b> when the indicator just changes colour permanently.',
        '<b>Titre:</b> the volume of solution added from the burette (final reading − initial reading).',
        '<b>Concordant results:</b> titres within 0.10 cm³ of each other; use these to calculate the mean.',
        '<b>Rough titration:</b> a first, quick run to find the approximate end point.',
      ],
      figs: [['', 'titration', ''], ['Calculating the result (HT)', 'titration-calc', '']],
      more: [
        ['Method (required practical)', [
          'Rinse the pipette with the alkali and the burette with the acid first.',
          'Use a pipette and filler to put 25.0 cm³ of alkali into a conical flask; add a few drops of indicator.',
          'Fill the burette with acid (using a funnel, then remove the funnel); read the starting volume at eye level from the bottom of the meniscus.',
          'Add acid while swirling the flask; near the end point add it drop by drop.',
          'Stop when the indicator changes colour permanently; record the final reading.',
          'Repeat until you have concordant titres; calculate the mean of these only.',
          'A white tile under the flask makes the colour change easier to see.',
        ]],
        ['Calculating the result (HT)', [
          'See Quantitative chemistry: Concentration in mol/dm³ for worked examples.',
        ]],
        ['Common mistakes', [
          'Using universal indicator: its gradual colour change makes the end point unclear.',
          'Including the rough titration in the mean.',
          'Reading the top of the meniscus.',
        ]],
      ],
      g9: 'Precision words win marks: “add dropwise near the end point”, “swirl”, “read at eye level”, “concordant within 0.10 cm³”.',
    },
    'The process of electrolysis': {
      s: 'Electrolysis uses electricity to break down an ionic compound that is molten or dissolved. Positive ions move to the negative cathode; negative ions move to the positive anode.',
      p: [
        '<b>Electrolysis:</b> splitting up an ionic compound using electricity.',
        '<b>Electrolyte:</b> the molten or dissolved ionic compound; its ions are free to move.',
        '<b>Why molten or dissolved:</b> in a solid the ions are fixed and can’t move to the electrodes.',
        '<b>Cathode:</b> the negative electrode; positive ions (cations) move to it.',
        '<b>Anode:</b> the positive electrode; negative ions (anions) move to it.',
        '<b>Discharged:</b> ions gain or lose electrons at the electrodes and become elements.',
        '<b>Inert electrodes:</b> electrodes that don’t react, e.g. graphite or platinum.',
      ],
      figs: [['', 'electrolysis-cell', '']],
      more: [
        ['Memory aids', [
          'PANCake: Positive Anode, Negative Cathode.',
          'Opposites attract: positive ions go to the negative cathode.',
          'Metals and hydrogen (positive ions) are always made at the cathode; non-metals (except hydrogen) at the anode.',
        ]],
        ['Common mistakes', [
          'Saying electrons flow through the electrolyte: ions move in the electrolyte; electrons move in the wires.',
          'Mixing up anode and cathode.',
        ]],
      ],
      g9: 'Explain electrolysis in three linked steps: ions free to move → attracted to the oppositely charged electrode → gain or lose electrons to form atoms or molecules.',
    },
    'Electrolysis of molten compounds': {
      s: 'When a molten binary ionic compound is electrolysed with inert electrodes, the metal forms at the cathode and the non-metal at the anode.',
      p: [
        '<b>Binary ionic compound:</b> made of just two elements, e.g. lead bromide, PbBr₂.',
        '<b>At the cathode:</b> the metal is produced.',
        '<b>At the anode:</b> the non-metal is produced.',
        '<b>Molten lead bromide:</b> lead (grey liquid) at the cathode; bromine (brown gas) at the anode.',
        '<b>(HT) Cathode half equation:</b> Pb²⁺ + 2e⁻ → Pb.',
        '<b>(HT) Anode half equation:</b> 2Br⁻ → Br₂ + 2e⁻.',
      ],
      figs: [['', 'electrolysis-products', 'Products of electrolysis']],
      more: [
        ['Worked example', [
          'Predict the products of electrolysing molten zinc chloride.',
          'Cathode: zinc ✓. Anode: chlorine ✓.',
          '(HT) Zn²⁺ + 2e⁻ → Zn; 2Cl⁻ → Cl₂ + 2e⁻.',
        ]],
        ['Practical notes', [
          'This is done in a fume cupboard because bromine and chlorine are toxic.',
          'The compound must be heated until molten before current flows; a bulb or ammeter in the circuit shows when it starts conducting.',
        ]],
      ],
      g9: 'For molten compounds there is no water, so there is no competition: the metal and non-metal from the compound are always the products.',
    },
    'Extracting aluminium': {
      s: 'Aluminium is more reactive than carbon, so it is extracted by electrolysis of aluminium oxide dissolved in molten cryolite. The carbon anodes burn away and must be replaced.',
      p: [
        '<b>Ore:</b> bauxite, which contains aluminium oxide, Al₂O₃.',
        '<b>Electrolyte:</b> aluminium oxide dissolved in molten cryolite.',
        '<b>Cryolite:</b> lowers the melting point (from over 2000 °C to about 950 °C), saving energy and money.',
        '<b>At the cathode:</b> aluminium is made; molten aluminium sinks to the bottom and is tapped off.',
        '<b>At the anode:</b> oxygen is made.',
        '<b>Anodes replaced:</b> the anodes are carbon; oxygen reacts with them to form carbon dioxide, so they burn away.',
        '<b>Cost:</b> high, because of the large amounts of energy used to melt the compounds and produce the current.',
        '<b>(HT) Half equations:</b> Al³⁺ + 3e⁻ → Al; 2O²⁻ → O₂ + 4e⁻.',
      ],
      figs: [['', 'aluminium-cell', '']],
      more: [
        ['Exam-style question', [
          'Explain why the positive electrodes must be replaced regularly. [2 marks]',
          '✓ Oxygen is produced at the anode.',
          '✓ It reacts with the carbon anode to form carbon dioxide, so the anode wears away.',
        ]],
        ['Common mistakes', [
          'Saying cryolite is a catalyst: it is a solvent that lowers the melting point.',
          'Saying aluminium forms at the anode.',
        ]],
      ],
      g9: 'Link each feature to cost: cryolite reduces energy for melting; replacing anodes and the electricity used both add cost. Recycling aluminium saves most of that energy.',
    },
    'Electrolysis of solutions': {
      s: 'In a solution, water provides H⁺ and OH⁻ ions that compete with the compound’s ions. The less reactive element at each electrode is usually the one produced.',
      p: [
        '<b>Ions from water:</b> water ionises slightly into H⁺ and OH⁻ ions, which can also be discharged.',
        '<b>At the cathode:</b> hydrogen is produced if the metal is more reactive than hydrogen; otherwise the metal is produced.',
        '<b>At the anode:</b> oxygen is produced unless the solution contains halide ions (Cl⁻, Br⁻, I⁻); then the halogen is produced.',
        '<b>Copper chloride solution:</b> copper at the cathode; chlorine at the anode.',
        '<b>Sodium chloride solution (brine):</b> hydrogen at the cathode; chlorine at the anode; sodium hydroxide solution is left.',
        '<b>Copper sulfate solution:</b> copper at the cathode; oxygen at the anode.',
        '<b>Sodium sulfate solution:</b> hydrogen at the cathode; oxygen at the anode (just water is split).',
      ],
      figs: [['', 'electrolysis-rules', ''], ['Required practical', 'electrolysis-products', '']],
      more: [
        ['Required practical', [
          'Electrolyse solutions such as copper chloride and sodium chloride using inert graphite electrodes and a low-voltage power supply.',
          'Collect any gas in small test tubes over each electrode and test it: hydrogen (squeaky pop), oxygen (relights glowing splint), chlorine (bleaches damp litmus).',
          'Copper shows as a pink/brown coating on the cathode.',
          'Use a fume cupboard or small currents because chlorine is toxic.',
        ]],
        ['Common mistakes', [
          'Saying sodium is made at the cathode in sodium chloride solution: hydrogen is made because sodium is more reactive than hydrogen.',
          'Forgetting that sulfate and nitrate ions give oxygen at the anode, not sulfur or nitrogen.',
        ]],
      ],
      g9: 'Work out products with two questions: cathode — “is the metal above hydrogen?” (yes → H₂); anode — “is there a halide?” (yes → halogen; no → O₂).',
    },
    'Half equations': {
      s: '(HT) Half equations show the electrons gained at the cathode (reduction) and lost at the anode (oxidation). Atoms and charges must both balance.',
      p: [
        '<b>At the cathode:</b> positive ions gain electrons, so they are reduced.',
        '<b>At the anode:</b> negative ions lose electrons, so they are oxidised.',
        '<b>Hydrogen at the cathode:</b> 2H⁺ + 2e⁻ → H₂.',
        '<b>Copper at the cathode:</b> Cu²⁺ + 2e⁻ → Cu.',
        '<b>Chlorine at the anode:</b> 2Cl⁻ → Cl₂ + 2e⁻ (also written 2Cl⁻ − 2e⁻ → Cl₂).',
        '<b>Oxygen at the anode:</b> 4OH⁻ → O₂ + 2H₂O + 4e⁻.',
        '<b>Balancing:</b> balance the atoms, then add electrons so the total charge is the same on both sides.',
      ],
      figs: [['', 'half-equations', '']],
      more: [
        ['Worked example', [
          'Write the half equation for aluminium forming at the cathode.',
          'Al³⁺ needs 3 electrons to become a neutral atom: Al³⁺ + 3e⁻ → Al ✓. Charge: +3 − 3 = 0 on the left; 0 on the right ✓.',
          'Bromine at the anode: two Br⁻ make one Br₂, losing 2 electrons: 2Br⁻ → Br₂ + 2e⁻ ✓.',
        ]],
        ['Common mistakes', [
          'Writing Cl⁻ → Cl + e⁻: chlorine is diatomic, Cl₂.',
          'Electrons on the wrong side: at the cathode they are added on the left; at the anode they appear on the right.',
        ]],
      ],
      g9: 'RED CAT and AN OX: REDuction at the CAThode, oxidation at the ANode. Combine with OIL RIG and you can check any half equation.',
    },
  });

  /* ============ 4.5 Energy changes ============ */
  add('cenergy', {
    'Exothermic and endothermic reactions': {
      s: 'Energy is conserved in reactions. Exothermic reactions transfer energy to the surroundings, so the temperature rises; endothermic reactions take energy in, so the temperature falls.',
      p: [
        '<b>Conservation of energy:</b> the total energy in the universe is the same before and after a reaction; it is only transferred.',
        '<b>Exothermic reaction:</b> transfers energy to the surroundings, so the temperature of the surroundings increases.',
        '<b>Exothermic examples:</b> combustion, many oxidation reactions, neutralisation, respiration.',
        '<b>Uses of exothermic reactions:</b> self-heating cans and hand warmers.',
        '<b>Endothermic reaction:</b> takes in energy from the surroundings, so the temperature of the surroundings decreases.',
        '<b>Endothermic examples:</b> thermal decomposition, citric acid + sodium hydrogencarbonate, photosynthesis.',
        '<b>Uses of endothermic reactions:</b> some sports injury (instant cold) packs.',
      ],
      figs: [['', 'exo-endo', ''], ['Required practical: temperature changes', 'calorimeter', '']],
      more: [
        ['Required practical: temperature changes', [
          'Investigate a variable that affects the temperature change, e.g. the volume of sodium hydroxide added to hydrochloric acid.',
          'Put 30 cm³ of acid in a polystyrene cup inside a beaker; record the starting temperature.',
          'Add 5 cm³ of alkali, stir, put the lid on and record the highest temperature. Repeat adding 5 cm³ at a time.',
          'Polystyrene is a good insulator and the lid reduces energy loss, so the temperature change is more accurate.',
          'Plot temperature against volume: the temperature rises, then falls once neutralisation is complete (extra cold alkali cools the mixture).',
        ]],
        ['Common mistakes', [
          'Saying an endothermic reaction “gives out cold”: it takes in energy, so the surroundings get colder.',
          'Saying energy is “made” or “used up” in a reaction: it is transferred.',
        ]],
      ],
      g9: 'Say where the energy goes: in an exothermic reaction energy is transferred from the chemicals to the surroundings (the solution, the thermometer), which is why the thermometer reading rises.',
    },
    'Reaction profiles': {
      s: 'Particles only react if they collide with at least the activation energy. A reaction profile shows the energy of reactants and products, the activation energy and the overall energy change.',
      p: [
        '<b>Activation energy:</b> the minimum amount of energy that particles must have to react when they collide.',
        '<b>Reaction profile:</b> a diagram of energy against progress of reaction.',
        '<b>Exothermic profile:</b> products lower in energy than reactants; the energy difference is given out.',
        '<b>Endothermic profile:</b> products higher in energy than reactants; the energy difference is taken in.',
        '<b>On the profile:</b> activation energy is from the reactants up to the peak; overall energy change is from reactants to products.',
        '<b>Catalysed reaction:</b> has a lower peak (lower activation energy) but the same overall energy change.',
      ],
      figs: [['', 'profiles', ''], ['Catalysts on a profile', 'catalyst-profile', '']],
      more: [
        ['Drawing a profile', [
          'Label the axes: energy (y) and progress of reaction (x).',
          'Draw reactants and products as short horizontal lines at the right heights and label them (use formulae if given).',
          'Draw the curve rising from the reactants to a peak, then down to the products.',
          'Draw arrows: activation energy from the reactant line to the peak; overall energy change from reactants to products (pointing down for exothermic, up for endothermic).',
        ]],
        ['Catalysts on a profile', []],
        ['Common mistakes', [
          'Drawing the activation energy arrow from the products.',
          'Drawing the catalysed curve with different reactant or product levels.',
        ]],
      ],
      g9: 'Arrow heads matter: the activation energy arrow points up from the reactants; the energy change arrow points from reactants to products (down for exothermic).',
    },
    'Bond energies': {
      s: '(HT) Breaking bonds takes in energy; making bonds gives energy out. The overall energy change is the energy taken in to break bonds minus the energy released making new ones.',
      p: [
        '<b>Breaking bonds:</b> endothermic; energy must be supplied.',
        '<b>Making bonds:</b> exothermic; energy is released.',
        '<b>Overall energy change:</b> energy needed to break bonds in reactants − energy released forming bonds in products.',
        '<b>Exothermic overall:</b> more energy is released making bonds than is needed to break them; the energy change is negative.',
        '<b>Endothermic overall:</b> more energy is needed to break bonds than is released making them; the energy change is positive.',
        '<b>Units:</b> kJ/mol (kilojoules per mole).',
      ],
      figs: [['', 'bond-steps', '']],
      more: [
        ['Worked example', [
          'H₂ + Cl₂ → 2HCl. Bond energies: H–H 436, Cl–Cl 243, H–Cl 432 kJ/mol.',
          'Breaking: 436 + 243 = 679 kJ ✓.',
          'Making: 2 × 432 = 864 kJ ✓.',
          'Energy change = 679 − 864 = −185 kJ/mol: exothermic ✓.',
        ]],
        ['Exam-style question', [
          'CH₄ + 2O₂ → CO₂ + 2H₂O. C–H 413, O=O 498, C=O 805, O–H 464 kJ/mol. Calculate the energy change. [3 marks]',
          '✓ Breaking: 4 × 413 + 2 × 498 = 1652 + 996 = 2648 kJ.',
          '✓ Making: 2 × 805 + 4 × 464 = 1610 + 1856 = 3466 kJ.',
          '✓ 2648 − 3466 = −818 kJ/mol.',
        ]],
        ['Common mistakes', [
          'Doing “making − breaking”: it is breaking − making.',
          'Not counting all the bonds: CH₄ has 4 C–H bonds; 2H₂O has 4 O–H bonds.',
          'Saying breaking bonds releases energy.',
        ]],
      ],
      g9: 'Draw displayed formulae and tick off each bond as you count it. Most lost marks come from missed bonds, not the subtraction.',
    },
    'Cells and batteries': {
      s: 'A chemical cell uses a reaction to produce a voltage. Two different metals in an electrolyte make a simple cell; the more different their reactivity, the bigger the voltage. A battery is cells joined in series.',
      p: [
        '<b>Cell:</b> contains chemicals that react to produce electricity.',
        '<b>What sets the voltage:</b> the type of electrodes and the electrolyte.',
        '<b>Simple cell:</b> two different metals dipped in an electrolyte and connected by a wire.',
        '<b>Bigger voltage:</b> the further apart the two metals are in the reactivity series.',
        '<b>Battery:</b> two or more cells connected in series to give a bigger voltage.',
        '<b>Non-rechargeable cells:</b> e.g. alkaline batteries; the reactions stop when one reactant is used up.',
        '<b>Rechargeable cells:</b> the chemical reactions are reversed when an external electric current is supplied.',
        '<b>Direction:</b> the more reactive metal becomes the negative electrode (it loses electrons).',
      ],
      figs: [['', 'simple-cell', '']],
      more: [
        ['Worked example', [
          'Which pair gives the biggest voltage: zinc and copper, or magnesium and copper?',
          'Magnesium is further from copper in the reactivity series than zinc, so magnesium and copper ✓.',
          'If both electrodes are the same metal the voltage is 0 V, because there is no difference in reactivity.',
        ]],
        ['Common mistakes', [
          'Saying a battery is one cell: technically it is two or more joined together.',
          'Saying cells “store electricity”: they store chemical energy.',
        ]],
      ],
      g9: 'If a table of voltages is given, use it to put metals in reactivity order: a bigger voltage with the same partner metal means a more reactive metal.',
    },
    'Fuel cells': {
      s: 'A fuel cell is supplied continuously with a fuel (such as hydrogen) and oxygen. The fuel is oxidised to produce a voltage. A hydrogen fuel cell makes only water.',
      p: [
        '<b>Fuel cell:</b> supplied by an external source of fuel and oxygen (or air); the fuel is oxidised electrochemically to produce a potential difference.',
        '<b>Hydrogen fuel cell overall reaction:</b> 2H₂ + O₂ → 2H₂O.',
        '<b>Advantage: no pollution:</b> only water is produced; no CO₂ at the point of use.',
        '<b>Advantage: no recharging:</b> keeps working as long as fuel is supplied; lasts longer and has fewer disposal problems than batteries.',
        '<b>Disadvantage: storing hydrogen:</b> it is a flammable gas, hard to store and needs bulky high-pressure tanks.',
        '<b>Disadvantage: making hydrogen:</b> it is often made from fossil fuels or using electricity, which may release CO₂.',
        '<b>(HT) Negative electrode:</b> 2H₂ → 4H⁺ + 4e⁻ (hydrogen is oxidised).',
        '<b>(HT) Positive electrode:</b> O₂ + 4H⁺ + 4e⁻ → 2H₂O (oxygen is reduced).',
      ],
      figs: [['', 'fuel-cell', '']],
      more: [
        ['Comparing fuel cells with rechargeable batteries', [
          'Batteries contain toxic metal compounds that are hard to dispose of; fuel cells don’t.',
          'Batteries need recharging, which takes time; fuel cells are refuelled quickly.',
          'Batteries are easier to store and use than hydrogen, and can be made small.',
        ]],
        ['Common mistakes', [
          'Saying fuel cells are completely “green”: making the hydrogen may produce CO₂.',
          'Saying hydrogen is burned in a fuel cell: it is oxidised electrochemically, not burned.',
        ]],
      ],
      g9: 'Evaluate both sides and give a judgement: “a fuel cell is better at the point of use, but only truly low-carbon if the hydrogen is made by electrolysis powered by renewable electricity”.',
    },
  });

  /* ============ 4.6 The rate and extent of chemical change ============ */
  add('crate', {
    'Calculating rates': {
      s: 'Rate of reaction is how quickly reactants are used up or products are made. The mean rate is quantity ÷ time; the rate at an instant is the gradient of a tangent.',
      p: [
        '<b>Mean rate of reaction:</b> quantity of reactant used ÷ time taken, or quantity of product formed ÷ time taken.',
        '<b>Units:</b> g/s (mass), cm³/s (volume of gas); (HT) mol/s (moles).',
        '<b>Graph gradient:</b> on a graph of product against time, the steeper the curve, the faster the rate.',
        '<b>Shape of the graph:</b> steepest at the start (most reactant particles), then less steep, then flat when a reactant is used up.',
        '<b>(HT) Rate at a specific time:</b> draw a tangent to the curve at that time and calculate its gradient.',
        '<b>Measuring rate:</b> loss of mass, volume of gas produced, or time for a solution to go cloudy or change colour.',
      ],
      figs: [['', 'rate-graph', ''], ['Ways to measure rate', 'rate-methods', '']],
      more: [
        ['Worked example', [
          '60 cm³ of gas is collected in 30 s. Mean rate = 60 ÷ 30 = 2 cm³/s ✓.',
          '(HT) A tangent drawn at 20 s passes through (0, 10) and (40, 70): gradient = (70 − 10) ÷ (40 − 0) = 1.5 cm³/s ✓.',
          '(HT) 0.12 g of magnesium (Ar 24) reacts completely in 60 s: 0.12 ÷ 24 = 0.005 mol; rate = 0.005 ÷ 60 = 8.3 × 10⁻⁵ mol/s ✓.',
        ]],
        ['Ways to measure rate', [
          '<b>Mass loss:</b> reaction on a balance; gas escapes through cotton wool. Not good for hydrogen (too light).',
          '<b>Gas volume:</b> collected in a gas syringe or an upturned measuring cylinder over water.',
          '<b>Disappearing cross:</b> time how long until a cross under the flask can’t be seen (a precipitate forms).',
        ]],
        ['Common mistakes', [
          'Drawing a tangent that cuts through the curve: it should just touch it at one point.',
          'Using small triangles for the gradient: use a long tangent and large distances for accuracy.',
        ]],
      ],
      g9: 'For a rate from a “time to disappear” experiment, rate is proportional to 1/time: a shorter time means a faster rate.',
    },
    'Factors affecting rate': {
      s: 'Five factors change the rate of reaction: concentration, pressure (gases), surface area (solids), temperature and catalysts.',
      p: [
        '<b>Concentration of solutions:</b> higher concentration, faster rate.',
        '<b>Pressure of gases:</b> higher pressure, faster rate.',
        '<b>Surface area of solids:</b> smaller pieces (powder) have a bigger surface area, so a faster rate.',
        '<b>Temperature:</b> higher temperature, faster rate.',
        '<b>Catalyst:</b> speeds up the reaction without being used up.',
        '<b>Required practical:</b> investigate how concentration affects rate by measuring gas volume or the time for a solution to go cloudy.',
      ],
      figs: [['', 'rate-factors', '']],
      more: [
        ['Required practical: rate and concentration', [
          '<b>Method 1, gas volume:</b> add magnesium ribbon to hydrochloric acid of different concentrations; collect the hydrogen in a gas syringe and record the volume every 10 s.',
          '<b>Method 2, cloudiness:</b> mix sodium thiosulfate solution with hydrochloric acid in a flask over a pencil cross; time until the cross disappears. Repeat with different thiosulfate concentrations.',
          'Control variables: volume of solutions, temperature, the same length of magnesium, the same person judging the cross.',
          'Results: higher concentration → more gas per second, or shorter time for the cross to disappear.',
        ]],
        ['Reading graphs', [
          'A faster reaction gives a steeper curve that levels off sooner.',
          'If the same amounts of reactants are used, the curves level off at the same final volume: rate changes speed, not the amount of product.',
          'If the amount of the limiting reactant is doubled, the final volume doubles.',
        ]],
        ['Common mistakes', [
          'Saying a bigger lump has a bigger surface area: for the same mass, smaller pieces have a larger total surface area.',
          'Thinking faster reactions make more product.',
        ]],
      ],
      g9: 'The disappearing cross method is subjective (people judge “disappeared” differently). Suggest a light sensor and data logger as an improvement.',
    },
    'Collision theory': {
      s: 'Particles only react when they collide with at least the activation energy. Anything that makes successful collisions more frequent increases the rate.',
      p: [
        '<b>Collision theory:</b> reactions happen only when particles collide with enough energy (at least the activation energy).',
        '<b>Successful collision:</b> one with at least the activation energy, which leads to a reaction.',
        '<b>Concentration and pressure:</b> more particles in the same volume, so more frequent collisions.',
        '<b>Surface area:</b> more particles exposed to collide, so more frequent collisions.',
        '<b>Temperature (1):</b> particles move faster, so they collide more frequently.',
        '<b>Temperature (2):</b> particles have more energy, so a greater proportion of collisions have at least the activation energy.',
        '<b>Catalyst:</b> lowers the activation energy, so a greater proportion of collisions are successful.',
      ],
      figs: [['', 'collisions', '']],
      more: [
        ['Exam-style question', [
          'Explain why increasing the temperature increases the rate of reaction. [3 marks]',
          '✓ Particles move faster / have more kinetic energy.',
          '✓ So they collide more frequently.',
          '✓ And more of the collisions have energy greater than or equal to the activation energy.',
        ]],
        ['Common mistakes', [
          'Saying “more collisions”: say “more frequent collisions” or “more collisions per second”.',
          'Forgetting the energy part for temperature.',
          'Saying higher concentration makes particles move faster.',
        ]],
      ],
      g9: 'Say “frequency of successful collisions”, not just “more collisions”. Temperature is the only factor that also increases the energy of collisions.',
    },
    'Catalysts': {
      s: 'A catalyst speeds up a reaction without being used up, by providing a different pathway with a lower activation energy. Enzymes are biological catalysts.',
      p: [
        '<b>Catalyst:</b> changes the rate of a chemical reaction but is not used up.',
        '<b>Not in the equation:</b> because it is not used up, a catalyst is not a reactant; it may be written above the arrow.',
        '<b>How it works:</b> provides a different pathway for the reaction with a lower activation energy.',
        '<b>Specific:</b> different reactions need different catalysts.',
        '<b>Enzymes:</b> catalysts in biological systems.',
        '<b>Reaction profile:</b> a catalysed reaction has a lower peak; the overall energy change stays the same.',
        '<b>Examples:</b> iron (Haber process), manganese(IV) oxide (decomposing hydrogen peroxide), nickel (hydrogenating oils).',
      ],
      figs: [['', 'catalyst-profile', '']],
      more: [
        ['Why industry uses catalysts', [
          'Reactions go faster at lower temperatures, saving energy and money.',
          'Equilibrium is reached sooner (though the position of equilibrium doesn’t change).',
          'The catalyst can be used again and again.',
        ]],
        ['Showing something is a catalyst', [
          'Weigh the catalyst before and after the reaction: the mass is unchanged.',
          'Compare the rate with and without it (e.g. volume of oxygen from hydrogen peroxide per minute).',
        ]],
        ['Common mistakes', [
          'Saying a catalyst gives particles more energy: it lowers the energy needed.',
          'Saying a catalyst increases the yield.',
        ]],
      ],
      g9: 'To prove a catalyst is unchanged, filter, dry and reweigh it after the reaction, and show it still speeds up a fresh batch.',
    },
    'Reversible reactions': {
      s: 'In a reversible reaction the products can react to make the original reactants again; the sign ⇌ is used. If one direction is exothermic, the other is endothermic by the same amount.',
      p: [
        '<b>Reversible reaction:</b> the products can react to produce the original reactants: A + B ⇌ C + D.',
        '<b>Symbol:</b> ⇌ shows a reversible reaction.',
        '<b>Changing direction:</b> the direction can be changed by changing the conditions, e.g. heating or cooling.',
        '<b>Ammonium chloride:</b> ammonium chloride ⇌ ammonia + hydrogen chloride (heat → forwards; cool → backwards).',
        '<b>Energy in reversible reactions:</b> if the forward reaction is exothermic, the reverse is endothermic, and the same amount of energy is transferred each way.',
        '<b>Copper sulfate:</b> hydrated copper sulfate (blue) ⇌ anhydrous copper sulfate (white) + water. Heating is endothermic; adding water is exothermic.',
      ],
      figs: [['', 'copper-sulfate', '']],
      more: [
        ['Uses', [
          'Anhydrous (white) copper sulfate is used as a test for water: it turns blue.',
          'The same idea, with cobalt chloride paper, turns blue paper pink when water is present.',
        ]],
        ['Common mistakes', [
          'Saying reversible reactions only happen in one direction at a time: they can go both ways.',
          'Saying the reverse reaction transfers a different amount of energy.',
        ]],
      ],
      g9: 'The copper sulfate test confirms water is present but not that it is pure: test purity by boiling point (pure water boils at exactly 100 °C).',
    },
    'Equilibrium': {
      s: 'In a closed system, a reversible reaction reaches equilibrium: the forward and reverse reactions happen at the same rate, so the amounts of everything stay constant.',
      p: [
        '<b>Closed system:</b> apparatus that prevents the escape of reactants and products.',
        '<b>Equilibrium:</b> reached when the forward and reverse reactions occur at exactly the same rate.',
        '<b>At equilibrium:</b> the amounts (concentrations) of reactants and products stay constant.',
        '<b>Dynamic:</b> both reactions are still happening; they haven’t stopped.',
        '<b>(HT) Position of equilibrium:</b> the relative amounts of reactants and products depend on the conditions.',
        '<b>(HT) Le Chatelier’s Principle:</b> if a system at equilibrium is subjected to a change in conditions, the system responds to counteract the change.',
      ],
      figs: [['', 'equilibrium-graph', ''], ['Le Chatelier’s Principle (HT)', 'le-chatelier', '']],
      more: [
        ['How equilibrium is reached', [
          'At the start only reactants are present, so the forward rate is high and the reverse rate is zero.',
          'As products build up, the forward rate falls and the reverse rate rises.',
          'When the two rates become equal, equilibrium is reached.',
        ]],
        ['Le Chatelier’s Principle (HT)', [
          '“Position of equilibrium shifts to the right” means more products are made; “to the left” means more reactants.',
          'The system “opposes” the change: add something and it uses it up; remove something and it makes more; heat it and it absorbs the heat.',
        ]],
        ['Common mistakes', [
          'Saying the amounts of reactants and products are equal at equilibrium: they are constant, not necessarily equal.',
          'Saying the reactions stop at equilibrium.',
        ]],
      ],
      g9: 'Use “rate” for the definition and “amount/concentration” for the result: “the forward and reverse rates are equal, so the concentrations stay constant”.',
    },
    'Changing concentration': {
      s: '(HT) Increasing the concentration of a reactant shifts the equilibrium to make more product. Removing a product shifts it to make more product too.',
      p: [
        '<b>Increase a reactant’s concentration:</b> more products form until equilibrium is reached again (shifts right).',
        '<b>Decrease a product’s concentration:</b> more reactants react to replace it (shifts right).',
        '<b>Increase a product’s concentration:</b> more reactants form (shifts left).',
        '<b>Why:</b> the system counteracts the change by using up what was added or replacing what was removed.',
      ],
      figs: [['', 'le-chatelier', '']],
      more: [
        ['Worked example', [
          'N₂ + 3H₂ ⇌ 2NH₃. In industry ammonia is removed as it forms. Explain how this helps.',
          'Removing ammonia lowers its concentration ✓.',
          'The equilibrium shifts to the right to replace it, so more ammonia is made ✓.',
        ]],
        ['Common mistakes', [
          'Saying “the equilibrium shifts to the side with more”: it shifts away from what was added.',
        ]],
      ],
      g9: 'Write the full chain: change → which way it shifts → what happens to the yield. All three are usually needed for the marks.',
    },
    'Changing temperature': {
      s: '(HT) Raising the temperature favours the endothermic direction; lowering it favours the exothermic direction.',
      p: [
        '<b>Increase temperature:</b> the equilibrium shifts in the endothermic direction (to absorb the extra energy).',
        '<b>Decrease temperature:</b> the equilibrium shifts in the exothermic direction (to release energy).',
        '<b>Exothermic forward reaction:</b> raising the temperature decreases the amount of product.',
        '<b>Endothermic forward reaction:</b> raising the temperature increases the amount of product.',
        '<b>Reading the equation:</b> a negative energy change for the forward reaction (e.g. ΔH = −92 kJ/mol) means it is exothermic.',
      ],
      figs: [['', 'le-chatelier', '']],
      more: [
        ['Worked example', [
          'N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic). What happens to the yield of ammonia if the temperature is increased?',
          'Increasing temperature favours the endothermic reaction, which is the reverse ✓.',
          'So the equilibrium shifts left and the yield of ammonia decreases ✓.',
        ]],
        ['Rate vs yield', [
          'Higher temperature always increases the rate, even if it lowers the yield. This is why industry often chooses a compromise temperature (see Using resources: The Haber process).',
        ]],
        ['Common mistakes', [
          'Saying higher temperature always increases yield.',
        ]],
      ],
      g9: 'Keep rate and yield separate in every answer: temperature affects both, and the best answers say what happens to each.',
    },
    'Changing pressure': {
      s: '(HT) For reactions involving gases, raising the pressure shifts the equilibrium towards the side with fewer gas molecules; lowering it favours the side with more.',
      p: [
        '<b>Increase pressure:</b> the equilibrium shifts towards the side with fewer molecules of gas.',
        '<b>Decrease pressure:</b> the equilibrium shifts towards the side with more molecules of gas.',
        '<b>Counting molecules:</b> use the big numbers in the balanced equation; count only gases.',
        '<b>Equal numbers of gas molecules:</b> changing pressure has no effect on the position of equilibrium.',
        '<b>Example:</b> N₂ + 3H₂ ⇌ 2NH₃: 4 molecules on the left, 2 on the right, so higher pressure gives more ammonia.',
      ],
      figs: [['', 'le-chatelier', '']],
      more: [
        ['Worked example', [
          '2SO₂(g) + O₂(g) ⇌ 2SO₃(g). How does increasing the pressure affect the yield of SO₃?',
          'Left: 2 + 1 = 3 gas molecules; right: 2 ✓.',
          'Higher pressure shifts the equilibrium to the side with fewer molecules, the right, so the yield of SO₃ increases ✓.',
          'H₂(g) + I₂(g) ⇌ 2HI(g): 2 molecules each side, so pressure has no effect on the yield.',
        ]],
        ['Common mistakes', [
          'Counting atoms instead of molecules.',
          'Including solids or liquids in the count.',
        ]],
      ],
      g9: 'High pressure is expensive (strong equipment, energy for compressors) and dangerous, so industrial pressures are a compromise between yield and cost.',
    },
  });

  /* ============ 4.7 Organic chemistry ============ */
  add('corg', {
    'Crude oil and alkanes': {
      s: 'Crude oil is a finite resource made from ancient plankton. It is a mixture of hydrocarbons, mostly alkanes: saturated hydrocarbons with the general formula CₙH₂ₙ₊₂.',
      p: [
        '<b>Crude oil:</b> a finite resource found in rocks; the remains of an ancient biomass, mainly plankton buried in mud over millions of years.',
        '<b>Mixture:</b> crude oil contains a very large number of compounds, most of them hydrocarbons.',
        '<b>Hydrocarbon:</b> a compound of hydrogen and carbon atoms only.',
        '<b>Alkanes:</b> the main hydrocarbons in crude oil; general formula CₙH₂ₙ₊₂.',
        '<b>First four alkanes:</b> methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀.',
        '<b>Saturated:</b> contains only single C–C bonds, so no more hydrogen can be added.',
        '<b>Homologous series:</b> a family of compounds with the same general formula, the same functional group and similar chemical properties; each member differs by CH₂.',
        '<b>Finite:</b> crude oil is being used up much faster than it forms, so it will run out.',
      ],
      figs: [['', 'alkanes', '']],
      more: [
        ['Naming and formulae', [
          'The start of the name tells you the number of carbons: meth- 1, eth- 2, prop- 3, but- 4 (“Monkeys Eat Peanut Butter”).',
          'Use the general formula: an alkane with 8 carbons has 2 × 8 + 2 = 18 hydrogens: C₈H₁₈ (octane).',
          'Displayed formulae show every atom and bond; each carbon must have four bonds.',
        ]],
        ['Common mistakes', [
          'Saying hydrocarbons contain other elements such as oxygen.',
          'Saying “saturated” means dissolved: in organic chemistry it means only single bonds.',
        ]],
      ],
      g9: 'Carbon forms so many compounds because each carbon makes four bonds and can join to other carbons in chains and rings. That is why there are families (homologous series) of similar compounds.',
    },
    'Fractional distillation': {
      s: 'Crude oil is separated into fractions by fractional distillation. Each fraction contains hydrocarbons with a similar number of carbon atoms and similar boiling points.',
      p: [
        '<b>Fraction:</b> a group of hydrocarbons with a similar number of carbon atoms, so similar boiling points.',
        '<b>Step 1:</b> crude oil is heated until it evaporates (turns to vapour).',
        '<b>Step 2:</b> the vapour enters a fractionating column that is hot at the bottom and cooler at the top.',
        '<b>Step 3:</b> the vapour rises; each fraction condenses when it reaches the level where the temperature is below its boiling point, and is collected.',
        '<b>Top of the column:</b> small molecules with low boiling points (e.g. refinery gases, petrol).',
        '<b>Bottom of the column:</b> large molecules with high boiling points (e.g. heavy fuel oil, bitumen).',
        '<b>Fractions (top to bottom):</b> refinery gases (LPG), petrol, kerosene, diesel oil, heavy fuel oil, bitumen.',
        '<b>Petrochemical industry:</b> uses fractions as feedstock to make solvents, lubricants, polymers and detergents.',
      ],
      figs: [['', 'fractionating-column', '']],
      more: [
        ['Uses of fractions', [
          'Most fractions are used as fuels: petrol (cars), kerosene (aircraft), diesel (lorries, trains), heavy fuel oil (ships, power stations), LPG (bottled gas for heating and cooking).',
          'Bitumen is used for roads and roofs.',
        ]],
        ['Exam-style question', [
          'Explain how crude oil is separated into fractions. [4 marks]',
          '✓ Crude oil is heated / evaporated.',
          '✓ The column has a temperature gradient: hot at the bottom, cooler at the top.',
          '✓ Vapours rise and condense at different heights.',
          '✓ Because the fractions have different boiling points (depending on chain length).',
        ]],
        ['Common mistakes', [
          'Saying the fractions are separated by “weight” or “density”: it is boiling point.',
          'Saying each fraction is a pure compound: it is still a mixture of similar-sized molecules.',
        ]],
      ],
      g9: 'Link chain length → strength of intermolecular forces → boiling point → height in the column. Using that chain shows full understanding.',
    },
    'Properties of hydrocarbons': {
      s: 'The properties of hydrocarbons depend on the size of the molecules. Longer chains have higher boiling points, are more viscous and are less flammable. Burning hydrocarbons oxidises them.',
      p: [
        '<b>Longer chain, boiling point:</b> increases.',
        '<b>Longer chain, viscosity:</b> increases (thicker, flows less easily).',
        '<b>Longer chain, flammability:</b> decreases (harder to ignite).',
        '<b>Complete combustion:</b> hydrocarbon + oxygen → carbon dioxide + water, releasing energy.',
        '<b>Example:</b> CH₄ + 2O₂ → CO₂ + 2H₂O.',
        '<b>Oxidation:</b> during combustion the carbon and hydrogen are oxidised.',
        '<b>Incomplete combustion:</b> in limited oxygen, carbon monoxide and soot (carbon) form as well as water.',
        '<b>Good fuels:</b> short chains: they ignite easily, flow easily and burn cleanly.',
      ],
      figs: [['', 'hydrocarbon-trend', '']],
      more: [
        ['Balancing combustion equations', [
          'Balance C first, then H, then O last. Use halves if needed, then double everything.',
          'Propane: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O ✓.',
          'Ethane: C₂H₆ + 3½O₂ → 2CO₂ + 3H₂O, so 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O ✓.',
          'Incomplete combustion of methane: 2CH₄ + 3O₂ → 2CO + 4H₂O.',
        ]],
        ['Testing the products', [
          'Draw the gases from a burning fuel through a cooled U-tube (water collects; it turns anhydrous copper sulfate blue) and then through limewater (turns milky: CO₂).',
        ]],
        ['Common mistakes', [
          'Saying longer chains are more flammable.',
          'Forgetting water as a product of combustion.',
        ]],
      ],
      g9: 'Explain the trends with intermolecular forces: longer molecules have stronger forces between them, so more energy is needed to separate them (higher boiling point) and they slide past each other less easily (more viscous).',
    },
    'Cracking': {
      s: 'Cracking breaks long-chain hydrocarbons into shorter, more useful alkanes and alkenes. It helps match supply with demand for fuels and provides alkenes for making polymers.',
      p: [
        '<b>Cracking:</b> breaking long-chain hydrocarbons into smaller, more useful molecules.',
        '<b>Thermal decomposition:</b> cracking is a thermal decomposition reaction.',
        '<b>Catalytic cracking:</b> heat the hydrocarbon to vaporise it, then pass the vapour over a hot catalyst.',
        '<b>Steam cracking:</b> mix the vapour with steam and heat to a very high temperature.',
        '<b>Products:</b> shorter alkanes and alkenes, e.g. C₁₀H₂₂ → C₈H₁₈ + C₂H₄.',
        '<b>Why crack (fuels):</b> there is more demand for short-chain fuels such as petrol than crude oil supplies, and too much of the long chains.',
        '<b>Why crack (alkenes):</b> alkenes are used to make polymers and as starting materials for many other chemicals.',
        '<b>Test for alkenes:</b> bromine water changes from orange to colourless.',
      ],
      figs: [['', 'cracking', '']],
      more: [
        ['Balancing cracking equations', [
          'The total numbers of C and H atoms must be the same on both sides.',
          'C₁₂H₂₆ → C₈H₁₈ + ? : 12 − 8 = 4 C, 26 − 18 = 8 H → C₄H₈ (butene) ✓.',
          'There can be more than one product: C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄.',
        ]],
        ['Supply and demand', [
          'A table often shows the percentage of each fraction in crude oil and the percentage demanded. Fractions where demand is higher than supply (e.g. petrol) are made by cracking fractions where supply is higher than demand (e.g. heavy fuel oil).',
        ]],
        ['Common mistakes', [
          'Saying cracking only makes alkenes: at least one product is usually an alkane.',
          'Forgetting to say the alkane is heated to a vapour first.',
        ]],
      ],
      g9: 'An alkane can’t be the only product of cracking, because there aren’t enough hydrogen atoms: CₙH₂ₙ₊₂ splitting into two alkanes would need extra hydrogen. So at least one alkene must form.',
    },
    'Alkenes': {
      s: 'Alkenes are hydrocarbons with a C=C double bond, general formula CₙH₂ₙ. They are unsaturated, more reactive than alkanes, and decolourise bromine water.',
      p: [
        '<b>Alkenes:</b> hydrocarbons with a carbon–carbon double bond (C=C).',
        '<b>General formula:</b> CₙH₂ₙ.',
        '<b>Unsaturated:</b> they have two fewer hydrogen atoms than the alkane with the same number of carbons; atoms can be added across the double bond.',
        '<b>First four alkenes:</b> ethene C₂H₄, propene C₃H₆, butene C₄H₈, pentene C₅H₁₀.',
        '<b>Functional group:</b> the C=C double bond, which decides how alkenes react.',
        '<b>Bromine water test:</b> alkenes turn bromine water from orange to colourless; alkanes leave it orange.',
        '<b>Combustion:</b> alkenes burn with a smoky (yellow, sooty) flame because of incomplete combustion.',
      ],
      figs: [['', 'alkenes', ''], ['Alkanes and alkenes compared', 'alkane-alkene', '']],
      more: [
        ['Alkanes and alkenes compared', []],
        ['Common mistakes', [
          'Saying bromine water goes “clear”: clear means see-through; the correct word is colourless.',
          'Drawing ethene with a single bond, or with too many hydrogens: each carbon still has four bonds in total.',
        ]],
      ],
      g9: 'Alkenes burn with a smokier flame because they have a higher ratio of carbon to hydrogen than alkanes, so more carbon is left unburned as soot.',
    },
    'Reactions of alkenes': {
      s: 'Alkenes react by addition: the C=C double bond opens and atoms add on. They react with hydrogen, water (steam) and halogens.',
      p: [
        '<b>Addition reaction:</b> the double bond opens and atoms add to each carbon; only one product forms.',
        '<b>With hydrogen:</b> make an alkane, using a nickel catalyst at about 150 °C (hydrogenation), e.g. ethene + hydrogen → ethane.',
        '<b>With water (steam):</b> make an alcohol, using a catalyst at high temperature and pressure (hydration), e.g. ethene + steam → ethanol.',
        '<b>With halogens:</b> make a dihaloalkane, e.g. ethene + bromine → 1,2-dibromoethane.',
        '<b>Bromine water test:</b> decolourised because the bromine adds across the double bond.',
        '<b>With oxygen:</b> burn (often incompletely, giving a smoky flame).',
      ],
      figs: [['', 'alkene-reactions', '']],
      more: [
        ['Drawing products', [
          'Draw the alkene, break one bond of the C=C, and add one atom to each of the two carbons.',
          'Ethene + Br₂: H₂C=CH₂ becomes CH₂Br–CH₂Br.',
          'Propene + H₂O gives propanol (C₃H₇OH).',
        ]],
        ['Uses', [
          'Hydrogenation hardens vegetable oils to make margarine.',
          'Hydration of ethene is a fast, continuous way to make ethanol, but it uses ethene from crude oil (non-renewable).',
        ]],
        ['Common mistakes', [
          'Writing two products for an addition reaction.',
          'Calling hydrogenation “hydration” (water) or vice versa.',
        ]],
      ],
      g9: 'Addition reactions have 100% atom economy because there is only one product. Mention this when comparing ways of making ethanol.',
    },
    'Alcohols': {
      s: 'Alcohols contain the –OH functional group. They dissolve in water, react with sodium, burn as fuels and are oxidised to carboxylic acids. Ethanol can be made by fermentation.',
      p: [
        '<b>Functional group:</b> –OH (hydroxyl).',
        '<b>First four alcohols:</b> methanol CH₃OH, ethanol C₂H₅OH, propanol C₃H₇OH, butanol C₄H₉OH.',
        '<b>In water:</b> dissolve to form a neutral solution.',
        '<b>With sodium:</b> fizz, producing hydrogen (more slowly than water).',
        '<b>Combustion:</b> burn in air to form carbon dioxide and water: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.',
        '<b>Oxidation:</b> oxidising agents (or microbes in air) turn alcohols into carboxylic acids, e.g. ethanol → ethanoic acid (vinegar).',
        '<b>Uses:</b> fuels, solvents and (ethanol) the main alcohol in alcoholic drinks.',
        '<b>Fermentation:</b> yeast converts sugar solution into ethanol and CO₂ at about 30 °C with no oxygen (anaerobic).',
      ],
      figs: [['', 'functional-groups', ''], ['Reactions of alcohols', 'alcohol-reactions', '']],
      more: [
        ['Reactions of alcohols', []],
        ['Fermentation vs hydration', [
          '<b>Fermentation:</b> renewable sugar, low temperature, but slow, batch process, and gives a dilute solution that must be distilled.',
          '<b>Hydration of ethene:</b> fast, continuous, pure product, but uses non-renewable crude oil and high temperature and pressure.',
          'Fermentation conditions: about 30 °C (warm enough for fast enzyme action without denaturing), anaerobic (to stop ethanol being oxidised to ethanoic acid).',
        ]],
        ['Common mistakes', [
          'Writing ethanol as C₂H₆O without showing the –OH: write C₂H₅OH.',
          'Saying alcohols are acidic: their solutions are neutral.',
        ]],
      ],
      g9: 'Displayed formulae must show the O–H bond, not just “OH” joined to carbon. Examiners check that every carbon has four bonds and the oxygen has two.',
    },
    'Carboxylic acids': {
      s: 'Carboxylic acids contain the –COOH group. They are weak acids that react with carbonates to give carbon dioxide, and with alcohols to make esters.',
      p: [
        '<b>Functional group:</b> –COOH (carboxyl).',
        '<b>First four:</b> methanoic acid HCOOH, ethanoic acid CH₃COOH, propanoic acid C₂H₅COOH, butanoic acid C₃H₇COOH.',
        '<b>In water:</b> dissolve to form acidic solutions.',
        '<b>With carbonates:</b> make a salt, water and carbon dioxide, e.g. ethanoic acid + sodium carbonate → sodium ethanoate + water + CO₂.',
        '<b>Salts:</b> named -anoates, e.g. sodium ethanoate.',
        '<b>With alcohols:</b> make an ester and water, using an acid catalyst (concentrated sulfuric acid).',
        '<b>Ethyl ethanoate:</b> the ester made from ethanol and ethanoic acid.',
        '<b>Esters:</b> volatile, sweet- or fruity-smelling; used in perfumes and flavourings.',
        '<b>(HT) Weak acids:</b> carboxylic acids only partially ionise in water, so their solutions have a higher pH than strong acids of the same concentration.',
      ],
      figs: [['', 'ester', '']],
      more: [
        ['Naming esters', [
          'The alcohol gives the first part (ethanol → ethyl); the acid gives the second (ethanoic acid → ethanoate).',
          'Methanol + propanoic acid → methyl propanoate.',
        ]],
        ['Common mistakes', [
          'Counting the carbon in –COOH wrongly: ethanoic acid has 2 carbons (CH₃COOH), including the one in the COOH.',
          'Naming the ester the wrong way round (ethanoyl ethyl).',
        ]],
      ],
      g9: 'Compare with hydrochloric acid at the same concentration: ethanoic acid fizzes more slowly with carbonates and has a higher pH because fewer H⁺ ions are released (partial ionisation).',
    },
    'Addition polymerisation': {
      s: 'In addition polymerisation, many alkene monomers join together: the C=C bonds open and link up. The polymer is the only product, and its repeating unit has the same atoms as the monomer.',
      p: [
        '<b>Monomer:</b> a small molecule that joins with many others to make a polymer.',
        '<b>Addition polymerisation:</b> many alkene monomers join to form one very large molecule; the C=C double bond opens to link to the next monomer.',
        '<b>Examples:</b> ethene → poly(ethene); propene → poly(propene); chloroethene → poly(chloroethene) (PVC).',
        '<b>Only one product:</b> the polymer; no other molecule is formed.',
        '<b>Repeating unit:</b> has the same atoms as the monomer.',
        '<b>Drawing the repeating unit:</b> the two carbons with a single bond between them, bonds extending through square brackets, and n outside.',
      ],
      figs: [['', 'addition-polymer', '']],
      more: [
        ['Going between monomer and polymer', [
          'Monomer → polymer: change C=C to C–C, draw bonds out to the sides through brackets, add n.',
          'Polymer → monomer: take the two carbons inside the brackets, remove the side bonds and put back the C=C.',
          'Any groups attached to the carbons (Cl, CH₃) stay in the same positions.',
        ]],
        ['Common mistakes', [
          'Leaving the double bond in the polymer.',
          'Forgetting the bonds that cross the brackets, or the n.',
        ]],
      ],
      g9: 'Name a polymer by putting the monomer in brackets after “poly”: poly(propene). The brackets are expected in exam answers.',
    },
    'Condensation polymerisation': {
      s: '(HT) In condensation polymerisation, monomers with two functional groups join and a small molecule (usually water) is released at each link.',
      p: [
        '<b>Condensation polymerisation:</b> monomers with two functional groups join together, losing a small molecule such as water each time.',
        '<b>Monomers:</b> each has two functional groups (one at each end), often two different monomers.',
        '<b>Polyester:</b> made from a diol (two –OH groups) and a dicarboxylic acid (two –COOH groups); water is lost at each ester link.',
        '<b>Two products:</b> the polymer and a small molecule (water).',
        '<b>Repeating unit:</b> contains fewer atoms than the two monomers added together.',
      ],
      figs: [['', 'condensation-polymer', ''], ['Addition vs condensation', 'polymer-compare', '']],
      more: [
        ['Drawing the repeating unit', [
          'Monomers can be shown with blocks for the carbon chains: HO–□–OH and HOOC–■–COOH.',
          'Remove OH from one acid group and H from the alcohol group: they make H₂O.',
          'Join the remaining parts: –O–□–O–CO–■–CO–, in brackets with n. For each repeat unit, 2n H₂O are given off.',
        ]],
        ['Addition vs condensation', []],
        ['Common mistakes', [
          'Forgetting water as a product.',
          'Using alkenes as monomers for condensation polymers.',
        ]],
      ],
      g9: 'Count the water: a polymer of n repeating units from a diol and a dicarboxylic acid releases 2n molecules of water, because each repeat unit contains two ester links.',
    },
    'Amino acids and proteins': {
      s: '(HT) Amino acids have an amine group and a carboxylic acid group. They join by condensation polymerisation to make polypeptides and proteins.',
      p: [
        '<b>Amino acid:</b> a molecule with two functional groups: an amine group (–NH₂) and a carboxylic acid group (–COOH).',
        '<b>Glycine:</b> the simplest amino acid, H₂NCH₂COOH.',
        '<b>Polypeptide:</b> made when amino acids join by condensation polymerisation; water is released at each link.',
        '<b>Protein:</b> one or more polypeptide chains; different amino acids combine in the same chain.',
        '<b>Different proteins:</b> the order of amino acids decides the protein’s shape and job.',
      ],
      figs: [['', 'amino-acid', '']],
      more: [
        ['How amino acids join', [
          'The –COOH of one amino acid reacts with the –NH₂ of the next, losing H₂O.',
          'Glycine polymerises: n H₂NCH₂COOH → –(HNCH₂CO)ₙ– + n H₂O.',
          'Because one molecule has both groups, a single type of amino acid can form a polymer on its own.',
        ]],
        ['Common mistakes', [
          'Calling proteins addition polymers.',
          'Writing the amine group as –NH₃.',
        ]],
      ],
      g9: 'Link to biology: digestion is the reverse of this (hydrolysis), breaking proteins back into amino acids using water and enzymes.',
    },
    'DNA and natural polymers': {
      s: 'Many molecules in living things are polymers. DNA is made of two chains of nucleotides in a double helix; proteins are polymers of amino acids; starch and cellulose are polymers of glucose.',
      p: [
        '<b>DNA (deoxyribonucleic acid):</b> a large molecule that encodes genetic instructions for the development and functioning of living organisms and viruses.',
        '<b>DNA structure:</b> two polymer chains in the form of a double helix.',
        '<b>Nucleotides:</b> the four different monomers that make up DNA.',
        '<b>Proteins:</b> polymers of amino acids.',
        '<b>Starch:</b> a polymer of glucose; an energy store in plants.',
        '<b>Cellulose:</b> a polymer of glucose; makes plant cell walls.',
        '<b>Sugars:</b> small molecules such as glucose, the monomers of starch and cellulose.',
      ],
      figs: [['', 'natural-polymers', '']],
      more: [
        ['Common mistakes', [
          'Saying DNA is made of amino acids: it is made of nucleotides.',
          'Saying starch and cellulose are made of different monomers: both are glucose, joined differently.',
        ]],
      ],
      g9: 'In comparison tables, give the monomer for each natural polymer. That is what most of the marks are for.',
    },
  });

  /* ============ 4.8 Chemical analysis ============ */
  add('canal', {
    'Pure substances': {
      s: 'In chemistry a pure substance is a single element or compound. Pure substances melt and boil at a fixed temperature, so melting and boiling points can test purity.',
      p: [
        '<b>Pure substance (chemistry):</b> a single element or compound, not mixed with any other substance.',
        '<b>Pure (everyday language):</b> a substance that has had nothing added to it, in its natural state, e.g. “pure” milk or orange juice.',
        '<b>Melting and boiling points of pure substances:</b> sharp, specific temperatures.',
        '<b>Impure substances:</b> melt over a range of temperatures, and at a lower temperature than the pure substance.',
        '<b>Impurities and boiling:</b> impurities raise the boiling point and make it boil over a range.',
        '<b>Testing purity:</b> compare the melting or boiling point with the known value for the pure substance.',
      ],
      more: [
        ['Worked example', [
          'Pure water boils at 100 °C. A sample boils between 101 and 104 °C. What does this tell you?',
          'It is impure: the boiling point is higher than 100 °C and over a range ✓.',
          'A sample of aspirin melts at exactly 136 °C, the same as pure aspirin: it is likely to be pure ✓.',
        ]],
        ['Common mistakes', [
          'Saying “pure” orange juice is pure in the chemical sense: it is a mixture of many substances.',
        ]],
      ],
      g9: 'Always use data: “it is pure because it melts at a single, sharp temperature that matches the known value”. Both parts (sharp and matching) are needed.',
    },
    'Formulations': {
      s: 'A formulation is a mixture designed as a useful product. Each component is added in a carefully measured amount to give the required properties.',
      p: [
        '<b>Formulation:</b> a mixture designed as a useful product, made by mixing components in carefully measured quantities.',
        '<b>Purpose:</b> each component has a job, so the product has the required properties.',
        '<b>Examples:</b> fuels, cleaning agents, paints, medicines, alloys, fertilisers and foods.',
        '<b>Identifying formulations:</b> from information about a product, e.g. a list of ingredients with percentages.',
      ],
      more: [
        ['Example: paint', [
          '<b>Pigment:</b> gives the colour.',
          '<b>Binder:</b> sticks the pigment to the surface.',
          '<b>Solvent:</b> thins the paint so it spreads, then evaporates.',
          '<b>Additives:</b> e.g. to make it dry faster or last longer.',
        ]],
        ['Example: medicine tablet', [
          'Contains the active drug plus fillers, binders, and coatings to make it easy to swallow and release the drug at the right rate.',
        ]],
        ['Common mistakes', [
          'Saying any mixture is a formulation: the quantities must be measured and designed for a purpose.',
        ]],
      ],
      g9: 'If asked why the amounts matter, give a consequence: too little active ingredient and a medicine won’t work; too much and it could be harmful.',
    },
    'Chromatography': {
      s: 'Paper chromatography separates the substances in a mixture as a solvent moves up paper. Each substance has an Rf value, which can be compared with known substances to identify it.',
      p: [
        '<b>Stationary phase:</b> the paper (it doesn’t move).',
        '<b>Mobile phase:</b> the solvent, which moves through the paper carrying the substances.',
        '<b>How it separates:</b> each substance is attracted differently to the paper and the solvent, so they travel different distances.',
        '<b>Rf value:</b> distance moved by the substance ÷ distance moved by the solvent (always less than 1).',
        '<b>Identifying:</b> compare Rf values (in the same solvent) with known substances; matching spots and Rf values mean the same substance.',
        '<b>Pure compound:</b> produces a single spot in all solvents.',
        '<b>Mixture:</b> separates into two or more spots.',
      ],
      figs: [['', 'chromatogram', '']],
      more: [
        ['Required practical', [
          'Draw a start line in pencil about 2 cm from the bottom of the paper.',
          'Put small spots of each sample on the line, spaced apart.',
          'Stand the paper in a beaker of solvent, with the solvent below the start line; cover with a lid to stop evaporation.',
          'Remove the paper when the solvent nearly reaches the top; mark the solvent front in pencil straight away.',
          'Let it dry, then measure from the start line to the centre of each spot and to the solvent front.',
        ]],
        ['Worked example', [
          'A spot moves 3.6 cm while the solvent moves 9.0 cm. Rf = 3.6 ÷ 9.0 = 0.40 ✓.',
          'A spot that doesn’t move is insoluble in that solvent; try a different solvent.',
        ]],
        ['Common mistakes', [
          'Drawing the start line in pen: the ink would separate too.',
          'Putting the start line below the solvent level: the samples would dissolve into the solvent.',
          'Measuring from the bottom of the paper instead of the start line.',
        ]],
      ],
      g9: 'An Rf value has no units and must be less than 1. If you get more than 1, you have divided the wrong way round.',
    },
    'Tests for gases': {
      s: 'Four common gases each have a simple test: hydrogen pops, oxygen relights a glowing splint, carbon dioxide turns limewater milky, and chlorine bleaches damp litmus paper.',
      p: [
        '<b>Hydrogen:</b> a burning splint held at the open end of a test tube of the gas gives a squeaky pop.',
        '<b>Oxygen:</b> a glowing splint inserted into a test tube of the gas relights.',
        '<b>Carbon dioxide:</b> bubbling the gas through limewater (calcium hydroxide solution) turns it milky (cloudy).',
        '<b>Chlorine:</b> damp litmus paper is bleached white (blue litmus may turn red first).',
      ],
      figs: [['', 'gas-tests', '']],
      more: [
        ['Why the tests work', [
          'Hydrogen burns rapidly with oxygen in the air, making the pop.',
          'Oxygen supports combustion, so a glowing splint bursts into flame.',
          'CO₂ reacts with calcium hydroxide to form insoluble calcium carbonate: the cloudiness.',
          'Chlorine is a bleach; the litmus must be damp because chlorine dissolves in the water to bleach it.',
        ]],
        ['Common mistakes', [
          'Saying a lit splint for oxygen or a glowing splint for hydrogen: hydrogen uses a lit (burning) splint; oxygen a glowing one.',
          'Saying limewater turns “cloudy white precipitate” without naming CO₂, or using dry litmus for chlorine.',
        ]],
      ],
      g9: 'Write test and result as a pair every time: “test: bubble through limewater; result: turns milky”. A result without the test, or the reverse, scores only half.',
    },
    'Flame tests': {
      s: 'Some metal ions give characteristic flame colours, which can identify them: lithium crimson, sodium yellow, potassium lilac, calcium orange-red, copper green.',
      p: [
        '<b>Lithium (Li⁺):</b> crimson flame.',
        '<b>Sodium (Na⁺):</b> yellow flame.',
        '<b>Potassium (K⁺):</b> lilac flame.',
        '<b>Calcium (Ca²⁺):</b> orange-red flame.',
        '<b>Copper (Cu²⁺):</b> green flame.',
        '<b>Method:</b> dip a clean nichrome wire loop in the sample and hold it in a blue Bunsen flame.',
        '<b>Limitation:</b> if a sample contains a mixture of ions, some colours can be masked (e.g. sodium’s strong yellow hides others).',
      ],
      figs: [['', 'flame-colours', '']],
      more: [
        ['Getting a reliable result', [
          'Clean the wire loop by dipping it in hydrochloric acid and holding it in the flame until there is no colour.',
          'Use a blue (roaring) flame so its own colour doesn’t mix with the test colour.',
          'Flame emission spectroscopy can identify ions even in mixtures (see Instrumental methods).',
        ]],
        ['Common mistakes', [
          'Mixing up lithium (crimson) and calcium (orange-red).',
          'Using a yellow safety flame.',
        ]],
      ],
      g9: 'Learn the five colours as pairs and practise writing them from memory; they are reliable 1-mark questions. Note calcium is “orange-red”, not just orange.',
    },
    'Metal hydroxides': {
      s: 'Adding sodium hydroxide solution to a solution of metal ions forms coloured precipitates (insoluble hydroxides) that identify the ions.',
      p: [
        '<b>Precipitate:</b> an insoluble solid formed when two solutions react.',
        '<b>Aluminium (Al³⁺):</b> white precipitate that dissolves in excess sodium hydroxide.',
        '<b>Calcium (Ca²⁺):</b> white precipitate (stays in excess).',
        '<b>Magnesium (Mg²⁺):</b> white precipitate (stays in excess).',
        '<b>Copper(II) (Cu²⁺):</b> blue precipitate.',
        '<b>Iron(II) (Fe²⁺):</b> green precipitate.',
        '<b>Iron(III) (Fe³⁺):</b> brown precipitate.',
        '<b>Telling Ca²⁺ and Mg²⁺ apart:</b> both give white precipitates, so use a flame test (calcium orange-red; magnesium no colour).',
      ],
      figs: [['', 'hydroxide-ppt', '']],
      more: [
        ['Equations', [
          'Ionic: Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s).',
          'Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s).',
          'Full: CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄.',
        ]],
        ['Common mistakes', [
          'Saying calcium hydroxide dissolves in excess: only aluminium’s does.',
          'Mixing up iron(II) (green) and iron(III) (brown).',
        ]],
      ],
      g9: 'Balance ionic equations by charge: Al³⁺ needs three OH⁻ to make neutral Al(OH)₃. The ion’s charge tells you how many hydroxides.',
    },
    'Testing for negative ions': {
      s: 'Carbonates fizz with acid (CO₂ turns limewater milky). Halides give coloured precipitates with silver nitrate and nitric acid. Sulfates give a white precipitate with barium chloride and hydrochloric acid.',
      p: [
        '<b>Carbonates (CO₃²⁻):</b> add dilute acid; carbon dioxide is given off, which turns limewater milky.',
        '<b>Halides:</b> add dilute nitric acid, then silver nitrate solution.',
        '<b>Chloride (Cl⁻):</b> white precipitate (silver chloride).',
        '<b>Bromide (Br⁻):</b> cream precipitate (silver bromide).',
        '<b>Iodide (I⁻):</b> yellow precipitate (silver iodide).',
        '<b>Sulfates (SO₄²⁻):</b> add dilute hydrochloric acid, then barium chloride solution; a white precipitate (barium sulfate) forms.',
        '<b>Why add acid first:</b> to remove carbonate ions, which would also form a precipitate and give a false positive.',
      ],
      figs: [['', 'anion-tests', '']],
      more: [
        ['Required practical: identifying ions', [
          'Use flame tests and sodium hydroxide for the positive ion, and the tests above for the negative ion, on unknown single ionic compounds.',
          'Example: a solid gives a green flame and, with NaOH, a blue precipitate (Cu²⁺); with nitric acid and silver nitrate a white precipitate (Cl⁻): copper(II) chloride.',
        ]],
        ['Equations', [
          'Ag⁺(aq) + Cl⁻(aq) → AgCl(s).',
          'Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).',
        ]],
        ['Common mistakes', [
          'Using hydrochloric acid in the halide test: it adds chloride ions; use nitric acid.',
          'Using sulfuric acid in the sulfate test: it adds sulfate ions; use hydrochloric acid.',
        ]],
      ],
      g9: 'The acid choice is a classic 2-mark question: name the acid and give the reason (“nitric, not hydrochloric, because HCl contains chloride ions that would give a false positive”).',
    },
    'Instrumental methods': {
      s: 'Instrumental methods use machines to detect and identify substances. They are accurate, sensitive and rapid. Flame emission spectroscopy identifies metal ions and measures their concentration.',
      p: [
        '<b>Instrumental methods:</b> machines that detect and identify elements and compounds.',
        '<b>Advantages:</b> accurate, sensitive (detect tiny amounts) and rapid.',
        '<b>Flame emission spectroscopy:</b> a sample is put into a flame and the light given out is passed through a spectroscope.',
        '<b>Line spectrum:</b> the output; each metal ion gives its own pattern of lines.',
        '<b>Identifying ions:</b> compare the spectrum with reference spectra of known ions, even in a mixture.',
        '<b>Measuring concentration:</b> the intensity (brightness) of the lines shows the concentration of the ion.',
      ],
      figs: [['', 'flame-emission', '']],
      more: [
        ['Flame tests vs flame emission spectroscopy', [
          'Flame tests rely on judging colours by eye, can’t measure concentration, and colours can be masked in mixtures.',
          'Spectroscopy gives objective results, works with mixtures and measures concentration, but the equipment is expensive and needs trained staff.',
        ]],
        ['Common mistakes', [
          'Saying instrumental methods are “easier”: say accurate, sensitive and rapid.',
        ]],
      ],
      g9: 'To read a spectrum question, check every line of the sample: each line must belong to one of the reference spectra. A leftover line means another ion is present.',
    },
  });

  /* ============ 4.9 Chemistry of the atmosphere ============ */
  add('catmo', {
    'Today’s atmosphere': {
      s: 'For about 200 million years the atmosphere has been roughly four-fifths nitrogen and one-fifth oxygen, with small amounts of other gases.',
      p: [
        '<b>Nitrogen:</b> about four-fifths (approximately 78–80%).',
        '<b>Oxygen:</b> about one-fifth (approximately 21%).',
        '<b>Argon:</b> about 0.9% (the main noble gas).',
        '<b>Carbon dioxide:</b> about 0.04%.',
        '<b>Other gases:</b> small amounts of water vapour and other noble gases.',
        '<b>Stable for:</b> about the last 200 million years.',
      ],
      figs: [['', 'atmosphere-pie', '']],
      more: [
        ['Working with percentages', [
          'In 100 dm³ of air there are about 78 dm³ of nitrogen and 21 dm³ of oxygen.',
          'As fractions: nitrogen ≈ 4/5, oxygen ≈ 1/5. The exam accepts “approximately 80% and 20%”.',
          'CO₂ is only 0.04%, but small changes in it have big effects on climate.',
        ]],
        ['Common mistakes', [
          'Saying oxygen is the most common gas: nitrogen is.',
          'Saying carbon dioxide is about 4%: it is 0.04%.',
        ]],
      ],
      g9: 'Ratio questions: nitrogen to oxygen is about 4 : 1. Use the approximate fractions confidently.',
    },
    'The early atmosphere': {
      s: 'One theory is that volcanoes released the gases of the early atmosphere: mainly carbon dioxide with little or no oxygen, like Mars and Venus today. Water vapour condensed to form the oceans.',
      p: [
        '<b>Evidence is limited:</b> the Earth is about 4.6 billion years old, so theories have changed over time.',
        '<b>Volcanic activity:</b> intense in the first billion years, releasing the gases that formed the early atmosphere.',
        '<b>Early atmosphere:</b> mainly carbon dioxide, with little or no oxygen, like the atmospheres of Mars and Venus today.',
        '<b>Other volcanic gases:</b> nitrogen (which gradually built up), water vapour, and possibly small amounts of methane and ammonia.',
        '<b>Oceans:</b> formed when water vapour condensed as the Earth cooled.',
        '<b>CO₂ into the oceans:</b> carbon dioxide dissolved in the water and carbonates were precipitated, forming sediments.',
      ],
      figs: [['', 'atmo-history', '']],
      more: [
        ['Why scientists aren’t certain', [
          'No one was there to measure it, and there is little direct evidence from billions of years ago.',
          'Evidence comes from rocks, from gases released by volcanoes today, and from comparing other planets.',
          'This is why the spec says “one theory suggests”: there are other theories.',
        ]],
        ['Common mistakes', [
          'Saying the early atmosphere was like today’s with more CO₂: it had little or no oxygen.',
        ]],
      ],
      g9: 'Comparing with Mars and Venus is evidence by analogy: their atmospheres are mostly CO₂ because they never had oceans or life to remove it.',
    },
    'How oxygen increased': {
      s: 'Algae and plants produced the oxygen in the atmosphere by photosynthesis. Algae first produced oxygen about 2.7 billion years ago; oxygen gradually rose until animals could evolve.',
      p: [
        '<b>Source of oxygen:</b> photosynthesis by algae and plants.',
        '<b>Photosynthesis equation:</b> 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (carbon dioxide + water → glucose + oxygen).',
        '<b>When it started:</b> algae first produced oxygen about 2.7 billion years ago.',
        '<b>What followed:</b> over the next billion years plants evolved and the percentage of oxygen gradually increased.',
        '<b>Result:</b> oxygen reached a level that enabled animals to evolve.',
      ],
      figs: [['', 'atmo-history', '']],
      more: [
        ['Exam-style question', [
          'Describe how the amount of oxygen in the atmosphere increased. [3 marks]',
          '✓ Algae (then plants) evolved and photosynthesised.',
          '✓ Photosynthesis uses carbon dioxide and releases oxygen.',
          '✓ Over billions of years oxygen built up to about 20%.',
        ]],
        ['Common mistakes', [
          'Saying oxygen came from volcanoes.',
          'Getting the photosynthesis equation the wrong way round (that is respiration).',
        ]],
      ],
      g9: 'Photosynthesis explains two changes at once: oxygen went up and carbon dioxide went down. Link both in answers about the changing atmosphere.',
    },
    'How carbon dioxide decreased': {
      s: 'Carbon dioxide fell because it dissolved in the oceans, was used in photosynthesis, and was locked up in sedimentary rocks such as limestone and in fossil fuels.',
      p: [
        '<b>Dissolving:</b> CO₂ dissolved in the oceans, and carbonates were precipitated as sediments.',
        '<b>Photosynthesis:</b> algae and plants took in CO₂.',
        '<b>Sedimentary rocks:</b> limestone formed from the shells and skeletons of marine organisms (calcium carbonate).',
        '<b>Coal:</b> formed from deposits of plants.',
        '<b>Crude oil and natural gas:</b> formed from deposits of plankton.',
        '<b>Locked up:</b> fossil fuels and sedimentary rocks store the carbon removed from the atmosphere.',
      ],
      more: [
        ['Linking to today', [
          'Burning fossil fuels releases carbon that was locked away for millions of years, returning it to the atmosphere as CO₂ in a very short time.',
        ]],
        ['Common mistakes', [
          'Saying limestone formed from plants: it formed from the shells and skeletons of sea creatures.',
          'Mixing up coal (plants) and oil and gas (plankton).',
        ]],
      ],
      g9: 'List processes by type: physical (dissolving), biological (photosynthesis) and geological (rocks and fossil fuels). That structure makes 4–6 mark answers easy to organise.',
    },
    'Greenhouse gases': {
      s: 'Greenhouse gases (carbon dioxide, methane and water vapour) keep the Earth warm enough for life by absorbing infrared radiation. Human activities increase the amounts of CO₂ and methane.',
      p: [
        '<b>Greenhouse gases:</b> carbon dioxide, methane and water vapour.',
        '<b>Why they matter:</b> they keep temperatures on Earth high enough to support life.',
        '<b>Greenhouse effect 1:</b> short-wavelength radiation from the Sun passes through the atmosphere and is absorbed by the Earth’s surface.',
        '<b>Greenhouse effect 2:</b> the warm surface emits longer-wavelength infrared radiation.',
        '<b>Greenhouse effect 3:</b> greenhouse gases absorb some of this infrared and re-emit it in all directions, including back towards Earth, warming the atmosphere.',
        '<b>Human sources of CO₂:</b> burning fossil fuels; deforestation (fewer trees to absorb CO₂, and burning trees releases it).',
        '<b>Human sources of methane:</b> cattle farming (digestion), rice fields and landfill (decaying rubbish).',
      ],
      figs: [['', 'greenhouse', ''], ['Where the extra gases come from', 'greenhouse-sources', '']],
      more: [
        ['Where the extra gases come from', []],
        ['The scientific evidence', [
          'Based on peer-reviewed evidence, many scientists believe human activities will cause the Earth’s surface temperature to rise, leading to global climate change.',
          'Peer review: other scientists check the work before it is published, which makes it more reliable.',
          'The climate is a complex system, so models are simplified; this leads to speculation and opinions in the media that may not be based on evidence.',
        ]],
        ['Common mistakes', [
          'Saying greenhouse gases “trap the Sun’s rays” or “reflect heat”: they absorb and re-emit infrared radiation from the Earth.',
          'Confusing the greenhouse effect with the ozone hole.',
        ]],
      ],
      g9: 'Use the wavelength words precisely: short-wavelength radiation comes in; longer-wavelength infrared goes out and is absorbed. That contrast is the core of the marks.',
    },
    'Climate change': {
      s: 'An increase in greenhouse gases is linked to rising global temperatures and climate change, with effects such as rising sea levels, extreme weather and changes to food production and wildlife.',
      p: [
        '<b>Global climate change:</b> long-term changes to weather patterns caused by the rise in average global temperature.',
        '<b>Rising sea levels:</b> ice melts and water expands, causing flooding and coastal erosion.',
        '<b>Extreme weather:</b> more frequent and more severe storms.',
        '<b>Rainfall:</b> changes in the amount, timing and distribution of rain.',
        '<b>Water and temperature stress:</b> for humans and wildlife.',
        '<b>Food:</b> changes in the food-producing capacity of some regions.',
        '<b>Wildlife:</b> changes to the distribution of species; some may become extinct.',
      ],
      more: [
        ['Discussing effects', [
          'You may be asked to discuss scale (local or global), risk (how likely) and environmental implications.',
          'Example: sea level rise is global, very likely, and threatens low-lying countries and coastal cities.',
        ]],
        ['Common mistakes', [
          'Saying climate change just means “hotter weather everywhere”: some places get wetter, colder or more extreme.',
        ]],
      ],
      g9: 'In evaluation questions, separate evidence (measured data, peer-reviewed models) from opinion (media speculation). Examiners reward recognising the difference.',
    },
    'Carbon footprint': {
      s: 'A carbon footprint is the total greenhouse gas emitted over the full life cycle of a product, service or event. It can be reduced in several ways, but each has problems.',
      p: [
        '<b>Carbon footprint:</b> the total amount of carbon dioxide and other greenhouse gases emitted over the full life cycle of a product, service or event.',
        '<b>Reduce with:</b> renewable energy, energy conservation, carbon capture and storage, carbon taxes and licences, carbon offsetting (including tree planting), and carbon-neutral activities.',
        '<b>Carbon neutral:</b> an activity that adds no net CO₂, e.g. burning biofuels whose plants absorbed the same CO₂ while growing.',
        '<b>Carbon capture and storage:</b> collecting CO₂ from power stations and storing it underground.',
        '<b>Problems with reducing it:</b> scientific disagreement, economic costs, incomplete international cooperation, lack of public information, and lifestyle changes people won’t make.',
      ],
      figs: [['', 'footprint', '']],
      more: [
        ['Common mistakes', [
          'Saying a carbon footprint counts only CO₂: it includes other greenhouse gases such as methane.',
          'Saying it only covers using a product: it covers the full life cycle.',
        ]],
      ],
      g9: 'For each method, give a benefit and a limitation, then a judgement; balanced answers reach the top band.',
    },
    'Atmospheric pollutants': {
      s: 'Burning fuels releases carbon dioxide, water, carbon monoxide, soot, sulfur dioxide and oxides of nitrogen. The pollutants cause health problems, acid rain and global dimming.',
      p: [
        '<b>Fuels:</b> most contain carbon and/or hydrogen, and may contain some sulfur.',
        '<b>Combustion products:</b> carbon dioxide, water vapour, carbon monoxide, sulfur dioxide, oxides of nitrogen and solid particulates (soot, unburned hydrocarbons).',
        '<b>Carbon monoxide:</b> from incomplete combustion; toxic, colourless and odourless; it stops blood carrying oxygen.',
        '<b>Soot (particulates):</b> from incomplete combustion; cause global dimming and lung damage.',
        '<b>Global dimming:</b> particulates reflect sunlight, so less reaches the Earth’s surface.',
        '<b>Sulfur dioxide:</b> from sulfur impurities in fuels; causes acid rain and breathing problems.',
        '<b>Oxides of nitrogen:</b> from nitrogen and oxygen in the air reacting at the high temperatures in engines; cause acid rain and breathing problems.',
        '<b>Acid rain:</b> damages buildings (limestone), kills trees and makes lakes acidic.',
      ],
      figs: [['', 'pollutants', '']],
      more: [
        ['Reducing pollutants', [
          'Remove sulfur from fuels before burning; scrub sulfur dioxide from power station chimneys.',
          'Catalytic converters in cars turn carbon monoxide and oxides of nitrogen into CO₂ and N₂.',
          'Ensure enough oxygen for complete combustion to reduce CO and soot.',
        ]],
        ['Common mistakes', [
          'Saying oxides of nitrogen come from nitrogen in the fuel: they form from nitrogen in the air.',
          'Saying carbon monoxide causes acid rain.',
        ]],
      ],
      g9: 'Trace each pollutant back to its cause: incomplete combustion (CO, soot), impurity in the fuel (SO₂), or high temperature in engines (NOₓ). Naming the cause is usually a separate mark.',
    },
  });

  /* ============ 4.10 Using resources ============ */
  add('cres', {
    'Using the Earth’s resources': {
      s: 'Humans use the Earth’s resources for warmth, shelter, food and transport. Chemistry helps make this sustainable: meeting today’s needs without harming future generations.',
      p: [
        '<b>Uses of resources:</b> to provide warmth, shelter, food and transport.',
        '<b>Natural resources:</b> supplemented by agriculture, they provide food, timber, clothing and fuels.',
        '<b>Synthetic products:</b> some natural products are replaced or supplemented by man-made ones, e.g. polyester instead of wool.',
        '<b>Finite resources:</b> will run out, e.g. crude oil, natural gas and metal ores.',
        '<b>Renewable resources:</b> can be replaced as fast as they are used, e.g. timber, crops.',
        '<b>Sustainable development:</b> development that meets the needs of current generations without compromising the ability of future generations to meet their own needs.',
        '<b>Chemistry’s role:</b> improving agricultural and industrial processes and making new products sustainably.',
      ],
      more: [
        ['Interpreting data', [
          'You may be asked to read graphs or tables on resource use, e.g. how many years of a resource are left at current rates.',
          'Years left = reserves ÷ amount used per year.',
        ]],
        ['Common mistakes', [
          'Saying renewable means “never runs out”: it can be replaced, but only if used no faster than it grows back.',
        ]],
      ],
      g9: 'Sustainability answers should mention both supply (finite or renewable) and impact (energy, waste, pollution).',
    },
    'Potable water': {
      s: 'Potable water is safe to drink but not pure. In the UK it is made from fresh water by filtering and sterilising. Where fresh water is scarce, sea water can be desalinated, but this needs a lot of energy.',
      p: [
        '<b>Potable water:</b> water that is safe to drink.',
        '<b>Not pure:</b> it contains dissolved substances, but at safe levels and with few microbes.',
        '<b>UK sources:</b> rain provides fresh water with low levels of dissolved substances, collected in the ground (aquifers), lakes, rivers and reservoirs.',
        '<b>Step 1:</b> choose a suitable source of fresh water.',
        '<b>Step 2:</b> pass it through filter beds to remove solids.',
        '<b>Step 3:</b> sterilise it to kill microbes, using chlorine, ozone or ultraviolet light.',
        '<b>Desalination:</b> making salty water or sea water drinkable, by distillation or reverse osmosis (using membranes).',
        '<b>Desalination drawback:</b> needs large amounts of energy, so is expensive.',
      ],
      figs: [['', 'potable-water', ''], ['Comparing sources', 'water-sources', '']],
      more: [
        ['Required practical: analysing and purifying water', [
          'Test the pH of water samples with universal indicator or a pH probe.',
          'Find the mass of dissolved solids: weigh an evaporating basin, add a measured volume of water, evaporate it, then reweigh.',
          'Purify a sample by distillation and check it boils at 100 °C (pure).',
          'Test for ions: e.g. nitric acid and silver nitrate for chloride; a flame test for sodium.',
        ]],
        ['Comparing sources', []],
        ['Common mistakes', [
          'Saying potable water is pure water.',
          'Saying filtering kills microbes: sterilising does.',
        ]],
      ],
      g9: 'Explain why the UK doesn’t desalinate much: plenty of rainfall gives cheap fresh water, so the high energy cost isn’t justified. Dry countries with coasts (e.g. in the Middle East) rely on it.',
    },
    'Waste water treatment': {
      s: 'Sewage and industrial waste water must be treated before release. Sewage is screened, then separated by sedimentation; the sludge is digested anaerobically and the effluent treated aerobically.',
      p: [
        '<b>Why treat waste water:</b> urban lifestyles and industry produce large amounts that would harm the environment.',
        '<b>Sewage and agricultural waste water:</b> need organic matter and harmful microbes removed.',
        '<b>Industrial waste water:</b> may need organic matter and harmful chemicals removed.',
        '<b>Step 1, screening and grit removal:</b> removes large objects and grit.',
        '<b>Step 2, sedimentation:</b> heavier solids settle to form sewage sludge; the liquid on top is effluent.',
        '<b>Sludge:</b> broken down by anaerobic digestion, producing biogas (methane) for fuel and digested waste used as fertiliser.',
        '<b>Effluent:</b> treated by aerobic biological treatment (air is pumped in so bacteria break down organic matter), then released into rivers.',
      ],
      figs: [['', 'sewage', '']],
      more: [
        ['Comparing ways of getting potable water', [
          'Fresh water: cheapest, least energy.',
          'Waste water: more treatment stages; cost and public acceptance are issues.',
          'Salt water: most energy (desalination); used where fresh water is scarce.',
        ]],
        ['Common mistakes', [
          'Mixing up aerobic (with oxygen, used on effluent) and anaerobic (without oxygen, used on sludge).',
        ]],
      ],
      g9: 'Producing biogas from sludge makes the process more sustainable: it provides an energy source and reduces waste. Mention it in evaluation answers.',
    },
    'Alternative methods of extracting metals': {
      s: '(HT) Copper ores are running out, so low-grade ores are used. Phytomining uses plants and bioleaching uses bacteria to collect metal compounds, avoiding large-scale mining.',
      p: [
        '<b>Low-grade ore:</b> an ore with only a small amount of metal compound.',
        '<b>Why new methods:</b> copper-rich ores are becoming scarce; traditional mining digs, moves and dumps huge amounts of rock.',
        '<b>Phytomining:</b> plants absorb metal compounds from the soil; they are harvested and burned, and the ash contains metal compounds.',
        '<b>Bioleaching:</b> bacteria produce leachate solutions that contain metal compounds.',
        '<b>Getting the copper:</b> from the compounds by displacement using scrap iron, or by electrolysis.',
        '<b>Advantages:</b> use low-grade ores and land that is already mined; less waste rock and less damage to the landscape.',
        '<b>Disadvantages:</b> slow; bioleaching leachate can be toxic.',
      ],
      figs: [['', 'phyto-bio', '']],
      more: [
        ['Getting copper from a solution', [
          'Displacement: Fe + CuSO₄ → FeSO₄ + Cu. Scrap iron is cheap and iron is more reactive than copper.',
          'Electrolysis: copper ions gain electrons at the cathode: Cu²⁺ + 2e⁻ → Cu.',
        ]],
        ['Common mistakes', [
          'Saying phytomining plants make copper: they absorb copper compounds already in the soil.',
          'Saying these methods are faster: they are slower but use otherwise wasted ore.',
        ]],
      ],
      g9: 'Evaluate on sustainability: these methods conserve limited resources and reduce environmental damage, at the cost of speed. Give a judgement, not just a list.',
    },
    'Life cycle assessment': {
      s: 'A life cycle assessment (LCA) assesses the environmental impact of a product at every stage, from raw materials to disposal. Some impacts are hard to measure, so LCAs involve judgements and can be biased.',
      p: [
        '<b>Life cycle assessment (LCA):</b> an assessment of the environmental impact of a product over its whole life.',
        '<b>Stage 1:</b> extracting and processing raw materials.',
        '<b>Stage 2:</b> manufacturing and packaging.',
        '<b>Stage 3:</b> use and operation during its lifetime.',
        '<b>Stage 4:</b> disposal at the end of its useful life.',
        '<b>Transport:</b> distribution and transport at each stage are included.',
        '<b>Easy to measure:</b> use of water, resources and energy, and production of some wastes.',
        '<b>Hard to measure:</b> the effects of pollutants; these need value judgements, so LCA is not purely objective.',
        '<b>Misuse:</b> selective or shortened LCAs can be used to reach a pre-decided conclusion, e.g. to support advertising claims.',
      ],
      figs: [['', 'lca', ''], ['Example: plastic and paper bags', 'lca-bags', '']],
      more: [
        ['Example: plastic and paper bags', []],
        ['Exam-style question', [
          'Suggest why a company’s LCA of its own product might not be reliable. [2 marks]',
          '✓ The company might leave out stages that make its product look worse (selective).',
          '✓ Some effects need value judgements, which may be biased in the company’s favour.',
        ]],
        ['Common mistakes', [
          'Forgetting transport, or the “use” stage (e.g. washing a reusable cup uses water and energy).',
        ]],
      ],
      g9: 'When comparing two products from data, compare each stage, then weigh up the totals and the unmeasurable factors before giving a conclusion.',
    },
    'Reducing the use of resources': {
      s: 'Reducing use, reusing and recycling materials saves limited resources and energy, and reduces waste and environmental damage.',
      p: [
        '<b>Reduce, reuse, recycle:</b> reduces the use of limited resources and energy, and reduces waste and environmental impacts.',
        '<b>Limited raw materials:</b> metals, glass, building materials, clay ceramics and most plastics are made from limited raw materials.',
        '<b>Energy:</b> much of the energy for these processes comes from limited resources (fossil fuels).',
        '<b>Mining and quarrying:</b> obtaining raw materials damages the environment (habitats, noise, dust, waste rock).',
        '<b>Reusing glass:</b> glass bottles can be washed and reused.',
        '<b>Recycling glass:</b> crushed, melted and made into different glass products.',
        '<b>Recycling metals:</b> melted and recast or reformed into different products.',
      ],
      more: [
        ['Is recycling always better?', [
          'Recycling uses energy for collection, sorting and processing, but usually much less than extracting new material (aluminium recycling saves about 95% of the energy).',
          'The amount of separation needed depends on the material and what it will become; e.g. scrap steel can be added to iron from a blast furnace.',
        ]],
        ['Common mistakes', [
          'Saying recycling uses no energy.',
        ]],
      ],
      g9: 'Rank the options: reducing is best (nothing used), then reusing (little energy), then recycling (some energy). Explaining the order shows depth.',
    },
    'Corrosion': {
      s: 'Corrosion is the destruction of materials by chemical reactions with their surroundings. Iron rusts only when both oxygen and water are present. Barriers and sacrificial protection prevent it.',
      p: [
        '<b>Corrosion:</b> the destruction of materials by chemical reactions with substances in the environment.',
        '<b>Rusting:</b> the corrosion of iron; needs both air (oxygen) and water.',
        '<b>Barrier methods:</b> greasing, painting, coating with plastic or electroplating keep out air and water.',
        '<b>Sacrificial protection:</b> attaching a more reactive metal (e.g. zinc or magnesium), which corrodes instead of the iron.',
        '<b>Galvanising:</b> coating iron with zinc; it acts as a barrier and gives sacrificial protection even if scratched.',
        '<b>Aluminium:</b> has a thin oxide layer that protects it from further corrosion.',
      ],
      figs: [['', 'rusting', ''], ['Preventing corrosion', 'corrosion-prevent', '']],
      more: [
        ['The rusting experiment', [
          'Tube 1: nail in water open to air → rusts.',
          'Tube 2: nail in boiled water (air removed) with a layer of oil on top (stops air dissolving back) → no rust.',
          'Tube 3: nail in air with a drying agent (anhydrous calcium chloride) to remove water → no rust.',
          'Conclusion: both oxygen and water are needed.',
        ]],
        ['Preventing corrosion', []],
        ['Common mistakes', [
          'Saying all metals rust: only iron (and steel) rusts; other metals corrode.',
          'Saying a painted bar is still protected when scratched: barriers only work while unbroken.',
        ]],
      ],
      g9: '(HT) Sacrificial protection is a redox idea: the more reactive metal loses electrons (is oxidised) more easily than iron, so iron isn’t oxidised.',
    },
    'Alloys as useful materials': {
      s: 'Most metals in everyday use are alloys, because alloys are harder and have better properties than pure metals. Learn the common alloys and their uses.',
      p: [
        '<b>Bronze:</b> copper and tin; hard and resists corrosion (statues, medals).',
        '<b>Brass:</b> copper and zinc; hard and gold-coloured (instruments, door fittings).',
        '<b>Gold alloys:</b> gold with silver, copper and zinc, so it is harder for jewellery.',
        '<b>Carats:</b> measure the proportion of gold; 24 carat is 100% gold; 18 carat is 75% gold.',
        '<b>Steels:</b> alloys of iron with specific amounts of carbon and other metals.',
        '<b>High carbon steel:</b> strong but brittle (cutting tools).',
        '<b>Low carbon steel:</b> softer and more easily shaped (car bodies).',
        '<b>Stainless steel:</b> contains chromium and nickel; hard and resistant to corrosion (cutlery, sinks).',
        '<b>Aluminium alloys:</b> low density (aircraft).',
      ],
      figs: [['', 'alloys-table', '']],
      more: [
        ['Carat calculations', [
          'Percentage of gold = carats ÷ 24 × 100.',
          '9 carat: 9 ÷ 24 × 100 = 37.5% gold ✓.',
          'Mass of gold in a 12 g, 18 carat ring: 12 × 18 ÷ 24 = 9 g ✓.',
        ]],
        ['Common mistakes', [
          'Mixing up bronze (tin) and brass (zinc).',
          'Saying high carbon steel is easily shaped: low carbon steel is.',
        ]],
      ],
      g9: 'Whenever you name an alloy’s use, give the property that makes it suitable and link it to the structure (different-sized atoms stop layers sliding).',
    },
    'Ceramics, polymers and composites': {
      s: 'Materials are chosen for their properties. Glass and clay ceramics are made by heating; polymers depend on their monomers and conditions; composites combine a matrix and a reinforcement.',
      p: [
        '<b>Soda-lime glass:</b> most everyday glass; made by heating sand, sodium carbonate and limestone.',
        '<b>Borosilicate glass:</b> made from sand and boron trioxide; melts at higher temperatures (ovenware, lab glass).',
        '<b>Clay ceramics:</b> pottery and bricks; made by shaping wet clay and heating it in a furnace; hard but brittle.',
        '<b>Polymer properties:</b> depend on the monomers used and the conditions under which they are made.',
        '<b>LD and HD poly(ethene):</b> both made from ethene, using different catalysts and conditions; LD is flexible (bags), HD is stiffer and stronger (bottles, pipes).',
        '<b>Thermosoftening polymers:</b> no cross-links; melt when heated and can be remoulded.',
        '<b>Thermosetting polymers:</b> cross-links between chains; do not melt when heated.',
        '<b>Composite:</b> a matrix (binder) surrounding and binding together fibres or fragments of another material (the reinforcement).',
        '<b>Examples of composites:</b> fibreglass, carbon fibre, concrete, wood (natural).',
      ],
      figs: [['', 'materials', ''], ['Thermosoftening and thermosetting', 'thermo-polymers', '']],
      more: [
        ['Thermosoftening and thermosetting', [
          'Thermosoftening chains are held only by intermolecular forces, which heating overcomes, so they melt.',
          'Thermosetting chains are joined by covalent cross-links, which don’t break on heating, so they keep their shape (plug sockets, saucepan handles).',
        ]],
        ['Choosing a material', [
          'Compare data on density, strength, cost, melting point and corrosion; choose the best match for the job and explain using the figures.',
        ]],
        ['Common mistakes', [
          'Saying composites are alloys or mixtures of polymers.',
          'Saying ceramics conduct electricity.',
        ]],
      ],
      g9: 'In composites each part has a job: the reinforcement gives strength; the matrix holds it together and spreads the load. Name both jobs in an explanation.',
    },
    'The Haber process': {
      s: 'The Haber process makes ammonia for fertilisers from nitrogen and hydrogen: N₂ + 3H₂ ⇌ 2NH₃. The conditions (450 °C, 200 atm, iron catalyst) are a compromise between yield, rate and cost.',
      p: [
        '<b>Purpose:</b> manufacturing ammonia, used to make nitrogen-based fertilisers.',
        '<b>Equation:</b> N₂ + 3H₂ ⇌ 2NH₃ (reversible; forward reaction is exothermic).',
        '<b>Nitrogen:</b> from the air.',
        '<b>Hydrogen:</b> from natural gas (methane) or other sources.',
        '<b>Conditions:</b> about 450 °C, about 200 atmospheres pressure, and an iron catalyst.',
        '<b>Removing ammonia:</b> the gases are cooled; ammonia liquefies and is removed.',
        '<b>Recycling:</b> the unreacted nitrogen and hydrogen are recycled back into the reactor.',
        '<b>(HT) Temperature compromise:</b> a lower temperature would give a higher yield (forward is exothermic) but the rate would be too slow.',
        '<b>(HT) Pressure compromise:</b> higher pressure gives a higher yield (4 molecules → 2) and faster rate, but is too expensive and dangerous.',
        '<b>(HT) Catalyst:</b> increases the rate but does not change the yield.',
      ],
      figs: [['', 'haber', ''], ['Why these conditions? (HT)', 'haber-conditions', '']],
      more: [
        ['Why these conditions? (HT)', []],
        ['Exam-style question', [
          'Explain why 450 °C is used, even though a lower temperature gives a higher yield. [3 marks]',
          '✓ The forward reaction is exothermic, so lower temperatures shift the equilibrium right (higher yield).',
          '✓ But at lower temperatures the rate is too slow.',
          '✓ 450 °C is a compromise giving a reasonable yield at a fast enough rate.',
        ]],
        ['Common mistakes', [
          'Saying the catalyst increases the yield.',
          'Saying the yield is high: it is only about 15% per pass, but recycling means almost all is eventually converted.',
        ]],
      ],
      g9: 'Recycling unreacted gases is why a low yield per pass is acceptable: overall conversion is high. Mentioning this lifts an answer about efficiency.',
    },
    'NPK fertilisers': {
      s: 'NPK fertilisers supply nitrogen, phosphorus and potassium to improve crop growth. They are formulations made from ammonia, mined potassium salts and phosphate rock treated with acid.',
      p: [
        '<b>NPK fertilisers:</b> formulations of compounds containing nitrogen, phosphorus and potassium in suitable proportions.',
        '<b>Why use them:</b> they replace elements used by crops, improving agricultural productivity.',
        '<b>Nitrogen:</b> from ammonia (Haber process), which is made into ammonium salts and nitric acid, e.g. ammonium nitrate.',
        '<b>Potassium:</b> potassium chloride and potassium sulfate are mined and used directly.',
        '<b>Phosphorus:</b> phosphate rock is mined but can’t be used directly (insoluble); it is treated with acid to make soluble salts.',
        '<b>Phosphate rock + nitric acid:</b> → phosphoric acid and calcium nitrate.',
        '<b>Phosphate rock + sulfuric acid:</b> → single superphosphate (calcium phosphate and calcium sulfate).',
        '<b>Phosphate rock + phosphoric acid:</b> → triple superphosphate (calcium phosphate).',
        '<b>Ammonia + nitric acid:</b> → ammonium nitrate: NH₃ + HNO₃ → NH₄NO₃.',
      ],
      figs: [['', 'npk', '']],
      more: [
        ['Lab vs industry', [
          '<b>Laboratory:</b> small scale, batch process, using titration and crystallisation (e.g. ammonia solution + sulfuric acid → ammonium sulfate).',
          '<b>Industry:</b> large scale, continuous process, several integrated stages, using concentrated reactants and heat from exothermic reactions.',
        ]],
        ['Worked example', [
          'Percentage of nitrogen in ammonium nitrate, NH₄NO₃ (Mr 80): 2 × 14 ÷ 80 × 100 = 35% ✓.',
        ]],
        ['Common mistakes', [
          'Saying phosphate rock is used directly: it must be made soluble first.',
        ]],
      ],
      g9: 'Fertilisers must be soluble so plants can absorb them through their roots. That is the reason behind treating phosphate rock with acid.',
    },
  });

  /* ============ Required practicals ============ */
  add('crp', {
    'Making salts': {
      s: 'Required practical 1: prepare a pure, dry sample of a soluble salt (copper sulfate) from an insoluble oxide or carbonate and a dilute acid.',
      p: [
        '<b>Aim:</b> make pure, dry copper sulfate crystals from copper oxide and dilute sulfuric acid.',
        '<b>Equation:</b> CuO + H₂SO₄ → CuSO₄ + H₂O.',
        '<b>Step 1:</b> gently warm about 40 cm³ of dilute sulfuric acid in a beaker (don’t boil).',
        '<b>Step 2:</b> add copper oxide a spatula at a time, stirring, until no more dissolves (excess).',
        '<b>Why excess:</b> to make sure all the acid has reacted.',
        '<b>Step 3:</b> filter to remove the unreacted copper oxide.',
        '<b>Step 4:</b> heat the blue filtrate in an evaporating basin (on a water bath) until about half the water has gone.',
        '<b>Step 5:</b> leave to cool and crystallise; pat the crystals dry with filter paper.',
        '<b>Safety:</b> eye protection; don’t boil to dryness; copper compounds are harmful.',
      ],
      figs: [['', 'soluble-salt', '']],
      more: [
        ['What you see', [
          'The black copper oxide disappears and the colourless acid turns blue.',
          'Black solid remains when the copper oxide is in excess.',
          'Blue crystals form as the solution cools.',
        ]],
        ['Exam-style question', [
          'Why is the solution not heated to dryness? [1 mark]',
          '✓ To get larger crystals / heating to dryness can decompose the salt (removes water of crystallisation).',
        ]],
        ['Variations', [
          'Using a carbonate (e.g. copper carbonate): add until fizzing stops.',
          'Using a metal (e.g. zinc): add until no more bubbles of hydrogen form.',
          'For a soluble base (an alkali) you can’t see when it is in excess, so a titration is used instead.',
        ]],
      ],
      g9: 'Explain every step with a reason. A 6-mark method scores most when each step says why it is done, not just what to do.',
    },
    'Neutralisation titration': {
      s: 'Required practical 2: find the volumes of acid and alkali that react exactly, using a burette, pipette and indicator; (HT) use the result to calculate a concentration.',
      p: [
        '<b>Aim:</b> find the exact volume of acid needed to neutralise a known volume of alkali.',
        '<b>Step 1:</b> use a pipette and pipette filler to put 25.0 cm³ of alkali in a conical flask.',
        '<b>Step 2:</b> add a few drops of indicator (phenolphthalein or methyl orange); stand the flask on a white tile.',
        '<b>Step 3:</b> fill the burette with acid; read the start volume at eye level, at the bottom of the meniscus.',
        '<b>Step 4:</b> add acid while swirling; near the end point add it drop by drop until the colour just changes.',
        '<b>Step 5:</b> record the final volume; titre = final − initial.',
        '<b>Step 6:</b> repeat until you have concordant results (within 0.10 cm³); calculate the mean.',
        '<b>Independent variable:</b> the type or concentration of acid or alkali.',
      ],
      figs: [['', 'titration', ''], ['Calculation (HT)', 'titration-calc', '']],
      more: [
        ['Tips for accurate results', [
          'Rinse the burette with the acid and the pipette with the alkali before use.',
          'Remove the funnel from the burette before reading it.',
          'Make sure there are no air bubbles in the burette tip.',
          'Do a rough titration first to find roughly where the end point is.',
        ]],
        ['Calculation (HT)', [
          'Moles of acid = concentration × (titre ÷ 1000); use the equation ratio; concentration of alkali = moles ÷ 0.0250.',
          'Worked examples are in Quantitative chemistry: Concentration in mol/dm³.',
        ]],
        ['Common mistakes', [
          'Using universal indicator (gradual colour change).',
          'Including anomalous or rough titres in the mean.',
        ]],
      ],
      g9: 'Results tables should show initial, final and titre for each run, recorded to 2 decimal places (ending in 0 or 5). That is what examiners expect.',
    },
    'Electrolysis': {
      s: 'Required practical 3: investigate what happens when aqueous solutions are electrolysed using inert electrodes, and identify the products.',
      p: [
        '<b>Aim:</b> find the products at each electrode when solutions such as copper chloride and sodium chloride are electrolysed.',
        '<b>Set-up:</b> two inert graphite (carbon) electrodes in the solution, connected to a low-voltage d.c. supply.',
        '<b>Collecting gases:</b> fill small test tubes with the solution and invert them over each electrode.',
        '<b>Copper chloride:</b> pink/brown copper coats the cathode; chlorine bubbles at the anode.',
        '<b>Sodium chloride:</b> hydrogen at the cathode; chlorine at the anode.',
        '<b>Test hydrogen:</b> lit splint → squeaky pop.',
        '<b>Test oxygen:</b> glowing splint → relights.',
        '<b>Test chlorine:</b> damp blue litmus → bleached white.',
        '<b>Safety:</b> chlorine is toxic, so use a well-ventilated room or fume cupboard and keep the current low.',
      ],
      figs: [['', 'electrolysis-cell', ''], ['Predicting products', 'electrolysis-rules', '']],
      more: [
        ['Predicting products', []],
        ['Common mistakes', [
          'Using metal electrodes, which may react: use inert graphite.',
          'Saying sodium forms at the cathode.',
        ]],
      ],
      g9: 'If asked how to show copper was deposited, weigh the cathode before and after (dried): an increase in mass shows copper formed.',
    },
    'Temperature changes': {
      s: 'Required practical 4: investigate the variables that affect the temperature change in reacting solutions, e.g. acid + alkali, acid + metal, or displacement.',
      p: [
        '<b>Aim:</b> e.g. find how the volume of sodium hydroxide added affects the temperature change when it reacts with hydrochloric acid.',
        '<b>Independent variable:</b> e.g. volume of alkali, mass of metal, or type of metal.',
        '<b>Dependent variable:</b> temperature change (highest temperature − starting temperature).',
        '<b>Control variables:</b> volume and concentration of acid; starting temperature; same cup and lid.',
        '<b>Step 1:</b> measure 30 cm³ of acid into a polystyrene cup inside a beaker; record its temperature.',
        '<b>Step 2:</b> add 5 cm³ of alkali, stir, put the lid on and record the highest temperature reached.',
        '<b>Step 3:</b> repeat, adding 5 cm³ more each time, up to about 40 cm³.',
        '<b>Insulation:</b> the polystyrene cup and lid reduce energy transfer to the surroundings.',
      ],
      figs: [['', 'calorimeter', '']],
      more: [
        ['Analysing results', [
          'Plot temperature (y) against volume of alkali (x).',
          'Draw two straight lines of best fit: one rising, one falling. Where they cross shows the volume needed for neutralisation and the maximum temperature.',
          'After neutralisation, adding more alkali only cools the mixture.',
        ]],
        ['Sources of error', [
          'Energy is lost to the surroundings, so the measured rise is less than the true rise: improve insulation and use a lid.',
          'A thermometer is less precise than a digital temperature probe.',
        ]],
      ],
      g9: 'Extrapolating both lines of best fit to where they cross gives a better estimate of the maximum temperature than the highest reading, because it corrects for energy losses.',
    },
    'Rates of reaction': {
      s: 'Required practical 5: investigate how concentration affects the rate of reaction, by measuring the volume of gas produced or a change in colour or cloudiness.',
      p: [
        '<b>Independent variable:</b> concentration of one reactant.',
        '<b>Dependent variable:</b> volume of gas produced over time, or time taken for a change.',
        '<b>Gas method:</b> magnesium ribbon with hydrochloric acid; collect hydrogen in a gas syringe and record the volume every 10 s.',
        '<b>Cloudiness method:</b> sodium thiosulfate with hydrochloric acid in a flask over a pencil cross; time until the cross disappears.',
        '<b>Control variables:</b> temperature, volume of solutions, length or mass of magnesium, same observer.',
        '<b>Result:</b> higher concentration → faster rate (more gas per second, or a shorter time).',
        '<b>Safety:</b> the thiosulfate reaction makes sulfur dioxide, so use a ventilated room and don’t breathe it in.',
      ],
      figs: [['', 'rate-methods', ''], ['Graphs', 'rate-graph', '']],
      more: [
        ['Graphs', [
          'Gas method: plot volume against time; compare the initial gradients.',
          'Cloudiness method: plot 1/time (proportional to rate) against concentration; it should give a straight line through the origin.',
        ]],
        ['Improvements', [
          'Use a light sensor and data logger instead of judging the cross by eye.',
          'Use a gas syringe rather than collecting over water (some gas dissolves).',
          'Repeat each concentration and calculate a mean.',
        ]],
      ],
      g9: 'Rate ∝ 1/time. If doubling the concentration halves the time, the rate has doubled. Saying “directly proportional” needs a straight line through the origin.',
    },
    'Chromatography practical': {
      s: 'Required practical 6: use paper chromatography to separate coloured substances (e.g. inks or food colourings) and calculate Rf values.',
      p: [
        '<b>Step 1:</b> draw a pencil line about 2 cm from the bottom of the chromatography paper.',
        '<b>Step 2:</b> put small, concentrated spots of each sample on the line, spaced apart.',
        '<b>Step 3:</b> stand the paper in a beaker with solvent below the start line; cover with a lid.',
        '<b>Step 4:</b> remove the paper before the solvent reaches the top; mark the solvent front in pencil.',
        '<b>Step 5:</b> dry the paper; measure from the start line to the solvent front and to the centre of each spot.',
        '<b>Rf:</b> distance moved by the spot ÷ distance moved by the solvent.',
        '<b>Why pencil:</b> it doesn’t dissolve in the solvent, so it won’t move or separate.',
        '<b>Why solvent below the line:</b> so the spots don’t dissolve into the solvent in the beaker.',
        '<b>Why a lid:</b> stops the solvent evaporating.',
      ],
      figs: [['', 'chromatogram', '']],
      more: [
        ['Interpreting the chromatogram', [
          'Spots at the same height (same Rf) in the same solvent are probably the same substance.',
          'A sample that gives several spots is a mixture; one spot suggests it may be pure (check in another solvent).',
          'A spot left on the start line is insoluble in this solvent.',
        ]],
        ['Worked example', [
          'Spot 4.2 cm, solvent 7.0 cm: Rf = 4.2 ÷ 7.0 = 0.60 ✓.',
        ]],
      ],
      g9: 'A single spot in one solvent doesn’t prove a substance is pure: two substances might have the same Rf in that solvent. Run it in a second solvent.',
    },
    'Identifying ions': {
      s: 'Required practical 7: use chemical tests to identify the positive and negative ions in unknown single ionic compounds.',
      p: [
        '<b>Flame test:</b> clean a nichrome wire loop in hydrochloric acid, dip it in the sample and hold it in a blue Bunsen flame.',
        '<b>Flame colours:</b> Li⁺ crimson, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Cu²⁺ green.',
        '<b>Sodium hydroxide test:</b> add a few drops of NaOH solution to a solution of the sample and observe the precipitate colour.',
        '<b>Hydroxide colours:</b> Al³⁺, Ca²⁺, Mg²⁺ white (Al³⁺ dissolves in excess); Cu²⁺ blue; Fe²⁺ green; Fe³⁺ brown.',
        '<b>Carbonate test:</b> add dilute acid; bubble the gas through limewater, which turns milky.',
        '<b>Halide test:</b> add dilute nitric acid then silver nitrate: Cl⁻ white, Br⁻ cream, I⁻ yellow.',
        '<b>Sulfate test:</b> add dilute hydrochloric acid then barium chloride: white precipitate.',
      ],
      figs: [['', 'flame-colours', ''], ['Results tables', 'hydroxide-ppt', ''], ['Results tables', 'anion-tests', '']],
      more: [
        ['Results tables', []],
        ['Safety', [
          'Wear eye protection; sodium hydroxide is corrosive to skin and eyes in higher concentrations, and silver nitrate stains skin.',
          'Barium chloride is toxic: avoid contact and wash hands.',
        ]],
      ],
      g9: 'Plan the order: do the carbonate test first (fizzing), because acid is added before the halide and sulfate tests anyway. Use a fresh sample for each test.',
    },
    'Water purification': {
      s: 'Required practical 8: analyse and purify water samples from different sources, including pH, dissolved solids and distillation.',
      p: [
        '<b>pH:</b> test samples with universal indicator paper or a calibrated pH probe.',
        '<b>Dissolved solids:</b> weigh an empty evaporating basin, add a measured volume of the water, evaporate to dryness, cool and reweigh; mass of residue = dissolved solids.',
        '<b>Distillation:</b> heat salty water in a flask; steam passes into a condenser, cools and condenses; collect the pure water (distillate).',
        '<b>Checking purity:</b> the distillate should have pH 7, leave no residue when evaporated, and boil at 100 °C.',
        '<b>Safety:</b> eye protection; use anti-bumping granules; don’t let the flask boil dry.',
      ],
      figs: [['', 'distillation', '']],
      more: [
        ['Worked example', [
          'Evaporating basin: 35.20 g empty; 35.68 g after evaporating 50 cm³ of water. Mass of solids = 0.48 g ✓.',
          'Concentration of dissolved solids = 0.48 ÷ 0.050 = 9.6 g/dm³ ✓.',
        ]],
        ['Common mistakes', [
          'Saying distilled water is “potable”: potable water contains some dissolved substances; distilled water is pure.',
          'Putting cold water into the top of the condenser.',
        ]],
      ],
      g9: 'Testing for specific ions in the water (e.g. silver nitrate for chloride, flame test for sodium) links this practical to Identifying ions, and earns credit in extended answers.',
    },
  });

  /* ============ Exam skills ============ */
  add('csk', {
    'Command words': {
      s: 'The command word tells you exactly what the examiner wants. Answering a different question (e.g. describing when asked to explain) loses marks.',
      p: [
        '<b>State / Give / Name:</b> a short answer, no explanation needed.',
        '<b>Describe:</b> say what happens or what you see, without reasons.',
        '<b>Explain:</b> give reasons, linking cause and effect (use “because” and “so”), using particles, bonds or electrons.',
        '<b>Compare:</b> give similarities and/or differences of both things, using comparative words (higher, faster).',
        '<b>Evaluate:</b> give points for and against, then a justified conclusion.',
        '<b>Calculate:</b> work out a number; show working and give units.',
        '<b>Predict:</b> say what will happen, using a pattern (e.g. a group trend).',
        '<b>Suggest:</b> apply your knowledge to an unfamiliar situation; more than one answer may be accepted.',
        '<b>Determine:</b> use the data given to get an answer.',
      ],
      more: [
        ['Observations', [
          'Observation questions need what you would see: fizzing, colour change (from … to …), solid disappearing, precipitate forming, temperature rise.',
          'Naming the product (“hydrogen is made”) is not an observation; “bubbles” is.',
        ]],
        ['Common mistakes', [
          '“Explain” needs a reason using particles, bonds or ions; “describe” only needs what you see or what happens.',
          'Giving only one side in a “compare” question.',
        ]],
      ],
      g9: 'Underline the command word and count the marks: roughly one mark per correct, distinct point. A 3-mark explain needs three linked steps.',
    },
    'Six-mark answers': {
      s: 'Six-mark questions are marked in levels for a clear, logical answer with linked points. Plan before writing, use key terms and, for methods, give steps in order.',
      p: [
        '<b>Level marking:</b> examiners judge the overall quality (levels 1–3), then the mark within the level.',
        '<b>Method questions:</b> equipment, steps in order with amounts, what to measure, control variables, safety, and how to get reliable results.',
        '<b>Explanation questions:</b> link structure and bonding to properties in a logical chain.',
        '<b>Comparison questions:</b> cover both substances and use comparative words.',
        '<b>Evaluation questions:</b> advantages, disadvantages, then a justified conclusion.',
        '<b>Use the data:</b> quote figures from tables and graphs, with units.',
      ],
      more: [
        ['Structure and bonding template', [
          'Name the structure (giant ionic, simple molecular, giant covalent, metallic).',
          'Name the particles and bonds (ions/electrostatic; atoms/covalent; molecules/intermolecular forces; ions and delocalised electrons).',
          'Say how strong they are and how much energy is needed to overcome them.',
          'Link to the property asked (melting point, conductivity, hardness).',
        ]],
        ['Example plan', [
          'Q: Explain why sodium chloride has a high melting point but conducts only when molten. [6 marks]',
          'Giant ionic lattice ✓; strong electrostatic forces between oppositely charged ions ✓; in all directions ✓; lots of energy needed to overcome them ✓.',
          'Solid: ions fixed in place, can’t move ✓. Molten: ions free to move and carry charge ✓.',
        ]],
      ],
      g9: 'Write in short, linked sentences, one idea each. A level 3 answer is logical and complete, not long.',
    },
    'Maths skills': {
      s: 'About 20% of chemistry marks need maths. Learn the key formulae, show your working, give units and use sensible significant figures.',
      p: [
        '<b>Relative formula mass:</b> add up the Ar values of every atom.',
        '<b>Moles (HT):</b> moles = mass ÷ Mr.',
        '<b>Concentration:</b> g/dm³ = mass ÷ volume (dm³); (HT) mol/dm³ = moles ÷ volume (dm³).',
        '<b>Gas volume (HT):</b> volume (dm³) = moles × 24.',
        '<b>Percentage yield:</b> actual mass ÷ theoretical mass × 100.',
        '<b>Atom economy:</b> Mr of useful product ÷ total Mr of reactants × 100.',
        '<b>Mean rate:</b> amount ÷ time; (HT) rate at an instant = gradient of a tangent.',
        '<b>Rf value:</b> distance moved by spot ÷ distance moved by solvent.',
        '<b>Energy change (HT):</b> bonds broken − bonds made.',
        '<b>Significant figures:</b> give answers to the same number of significant figures as the data (usually 2 or 3).',
      ],
      figs: [['', 'moles-triangle', ''], ['Unit conversions', 'conc-triangle', '']],
      more: [
        ['Unit conversions', [
          'cm³ → dm³: divide by 1000.',
          'g → kg: divide by 1000; tonnes → g: multiply by 1 000 000.',
          'nm → m: multiply by 1 × 10⁻⁹.',
        ]],
        ['Standard form', [
          '6.02 × 10²³: the number before × is between 1 and 10.',
          'Multiplying: multiply the numbers, add the powers. Dividing: divide the numbers, subtract the powers.',
        ]],
        ['Common mistakes', [
          'Rounding in the middle of a calculation: keep full values until the end.',
          'Leaving out units, or giving cm³ when dm³ is asked.',
        ]],
      ],
      g9: 'Write the formula first, then substitute, then calculate. Even with a wrong final answer, the formula and substitution usually earn method marks.',
    },
    'Equations and formulae': {
      s: 'Formulae and balanced equations appear throughout the exam. Learn the common ions so you can work out formulae, and balance equations by changing only the big numbers.',
      p: [
        '<b>Common compound ions:</b> hydroxide OH⁻, nitrate NO₃⁻, sulfate SO₄²⁻, carbonate CO₃²⁻, ammonium NH₄⁺.',
        '<b>Diatomic elements:</b> H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂.',
        '<b>Writing a formula:</b> the charges on the ions must add up to zero, e.g. Al³⁺ and SO₄²⁻ → Al₂(SO₄)₃.',
        '<b>Balancing:</b> change only the big numbers in front of formulae, never the small numbers.',
        '<b>State symbols:</b> (s) solid, (l) liquid, (g) gas, (aq) aqueous.',
        '<b>(HT) Ionic equations:</b> show only the ions that change; leave out spectator ions.',
        '<b>(HT) Half equations:</b> balance atoms and charge using electrons (e⁻).',
        '<b>Common formulae:</b> water H₂O, carbon dioxide CO₂, ammonia NH₃, methane CH₄, hydrochloric acid HCl, sulfuric acid H₂SO₄, nitric acid HNO₃, sodium hydroxide NaOH.',
      ],
      figs: [['', 'common-ions', '']],
      more: [
        ['Worked example', [
          'Write the formula of calcium nitrate: Ca²⁺ and NO₃⁻ → Ca(NO₃)₂ ✓ (brackets around the compound ion).',
          'Balance: Fe₂O₃ + CO → Fe + CO₂. Fe: 2Fe. O: 3 on the left in Fe₂O₃, so 3CO and 3CO₂: Fe₂O₃ + 3CO → 2Fe + 3CO₂ ✓.',
          '(HT) Ionic equation for silver nitrate + sodium chloride: Ag⁺(aq) + Cl⁻(aq) → AgCl(s) ✓.',
        ]],
        ['Common mistakes', [
          'Forgetting brackets: CaNO₃₂ is wrong; Ca(NO₃)₂ is right.',
          'Writing hydrogen as H or chlorine as Cl in equations.',
        ]],
      ],
      g9: 'Final check on any equation: count every element on both sides, and for ionic or half equations, count the total charge too.',
    },
  });
})();
