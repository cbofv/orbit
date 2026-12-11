/* Orbit: exam-style questions (with ✓ mark-scheme lines) and common mistakes for the Chemistry subtopics that
   lacked them (AQA GCSE Chemistry 8462, Higher). Loaded after notes/chemistry.js; applyExtraNotes() appends these
   sections to the existing notes, so nothing is replaced. Each entry: [exam question lines, common mistakes]
   (0 = that section already exists). Common mistakes are drawn from AQA examiner reports. */
(function () {
  const add = (topic, o) => {
    const notes = {};
    Object.entries(o).forEach(([name, [q, m]]) => {
      const more = [];
      if (q) more.push(['Exam-style question', q]);
      if (m) more.push(['Common mistakes', m]);
      notes[name] = { more };
    });
    (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes });
  };

  add('catom', {
    'Metals and non-metals': [[
      'Explain, in terms of electrons, why magnesium is a metal and oxygen is a non-metal. [2 marks]',
      '✓ Magnesium (2,8,2) loses its 2 outer electrons to form a positive ion, as metals do.',
      '✓ Oxygen (2,6) gains 2 electrons to form a negative ion, as non-metals do.',
    ], 0],
    'Transition metals': [[
      'Give three ways transition metals differ from Group 1 metals. [3 marks]',
      '✓ Higher melting points / higher densities.',
      '✓ Stronger and harder / much less reactive (e.g. with water).',
      '✓ Form ions with different charges / form coloured compounds / useful as catalysts.',
    ], 0],
  });

  add('cbond', {
    'Ionic compounds': [[
      'Explain why sodium chloride has a high melting point. [3 marks]',
      '✓ It has a giant ionic lattice.',
      '✓ There are strong electrostatic forces of attraction between oppositely charged ions, in all directions.',
      '✓ A lot of energy is needed to overcome these forces.',
    ], 0],
    'Metallic bonding': [[
      'Explain why metals conduct electricity and can be bent into shape. [4 marks]',
      '✓ Metals contain delocalised electrons.',
      '✓ These electrons can move through the structure and carry charge.',
      '✓ Atoms are arranged in layers.',
      '✓ The layers can slide over each other.',
    ], 0],
    'Polymers': [[
      'Explain why poly(ethene) is a solid at room temperature. [2 marks]',
      '✓ Polymer molecules are very large.',
      '✓ So the intermolecular forces between them are relatively strong and need more energy to overcome.',
    ], 0],
    'Giant covalent structures': [[
      'Explain why diamond is very hard but graphite is soft and slippery. [4 marks]',
      '✓ In diamond each carbon is bonded to four others by strong covalent bonds.',
      '✓ This forms a rigid giant structure.',
      '✓ In graphite each carbon is bonded to three others, forming layers.',
      '✓ There are only weak forces between layers, so they slide over each other.',
    ], 0],
    'Graphene and fullerenes': [[
      'Give two properties of graphene and explain one use. [3 marks]',
      '✓ Very strong (covalent bonds) / conducts electricity (delocalised electrons) / one atom thick.',
      '✓ Second correct property.',
      '✓ Use: in electronics or composites, because it is strong, light and conducts.',
    ], 0],
    'Nanoparticles': [[
      'Explain why nanoparticles can be effective catalysts and give one risk of using them. [3 marks]',
      '✓ Nanoparticles have a very high surface area to volume ratio.',
      '✓ So a smaller quantity is needed to be effective.',
      '✓ Risk: they may be absorbed into the body / cells, with unknown long-term effects.',
    ], 0],
  });

  add('cquant', {
    'Balancing using moles': [0, [
      'Forgetting to divide by the smallest number to get the simplest whole-number ratio.',
      'Using masses instead of moles to balance: divide each mass by its Mr first.',
    ]],
  });

  add('cchange', {
    'Metal oxides': [[
      'In the reaction 2CuO + C → 2Cu + CO₂, identify the substance oxidised and the substance reduced. [2 marks]',
      '✓ Carbon is oxidised (gains oxygen).',
      '✓ Copper oxide is reduced (loses oxygen).',
    ], 0],
    'The pH scale': [[
      'The pH of a solution changes from 3 to 1. By what factor has the H⁺ ion concentration changed? (HT) [2 marks]',
      '✓ Each decrease of 1 pH unit increases H⁺ concentration by a factor of 10.',
      '✓ 2 units, so it has increased 100 times.',
    ], 0],
    'Titrations': [[
      '25.0 cm³ of sodium hydroxide is neutralised by 20.0 cm³ of 0.100 mol/dm³ hydrochloric acid. Calculate the concentration of the sodium hydroxide. (HT) [3 marks]',
      '✓ Moles HCl = 0.100 × 20.0 / 1000 = 0.00200 mol.',
      '✓ Ratio 1 : 1, so moles NaOH = 0.00200 mol.',
      '✓ Concentration = 0.00200 ÷ 0.0250 = 0.0800 mol/dm³.',
    ], 0],
    'The process of electrolysis': [[
      'Explain why solid lead bromide cannot be electrolysed but molten lead bromide can. [2 marks]',
      '✓ In the solid the ions are fixed in place and cannot move.',
      '✓ When molten the ions are free to move to the electrodes and carry the current.',
    ], 0],
    'Electrolysis of molten compounds': [0, [
      'Sending positive ions to the anode: positive ions (cations) go to the negative electrode (cathode).',
      'Writing chlorine as Cl at the anode: it forms Cl₂ molecules.',
    ]],
    'Electrolysis of solutions': [[
      'Predict the products at each electrode when sodium chloride solution is electrolysed. Explain your answer for the cathode. [3 marks]',
      '✓ Cathode: hydrogen.',
      '✓ Because sodium is more reactive than hydrogen, so H⁺ ions are discharged.',
      '✓ Anode: chlorine (a halide is present).',
    ], 0],
  });

  add('cenergy', {
    'Exothermic and endothermic reactions': [[
      'A student mixes two solutions and the temperature falls from 21 °C to 15 °C. Identify the type of reaction and explain. [2 marks]',
      '✓ Endothermic.',
      '✓ Energy is taken in from the surroundings, so the temperature of the surroundings decreases.',
    ], 0],
    'Reaction profiles': [[
      'Sketch and label a reaction profile for an exothermic reaction. [3 marks]',
      '✓ Products shown lower in energy than reactants.',
      '✓ Activation energy labelled from reactants to the peak.',
      '✓ Overall energy change labelled as the difference between reactants and products (arrow downwards).',
    ], 0],
    'Fuel cells': [[
      'Give two advantages and one disadvantage of hydrogen fuel cells compared with rechargeable batteries. [3 marks]',
      '✓ Only product is water / no pollutants at the point of use.',
      '✓ Do not need recharging / last longer / fewer toxic materials to dispose of.',
      '✓ Disadvantage: hydrogen is a flammable gas that is hard to store; it is often made from fossil fuels.',
    ], 0],
  });

  add('crate', {
    'Factors affecting rate': [[
      'Explain, using collision theory, why increasing the temperature increases the rate of a reaction. [3 marks]',
      '✓ Particles move faster / have more energy.',
      '✓ So they collide more frequently.',
      '✓ And more collisions have energy greater than or equal to the activation energy (more successful collisions).',
    ], 0],
    'Catalysts': [[
      'Explain how a catalyst increases the rate of a reaction. [2 marks]',
      '✓ It provides a different pathway with a lower activation energy.',
      '✓ So more collisions are successful; the catalyst is not used up.',
    ], 0],
    'Reversible reactions': [[
      'Blue hydrated copper sulfate is heated and turns white. Explain how this shows a reversible reaction. [3 marks]',
      '✓ Heating removes water, forming white anhydrous copper sulfate (endothermic).',
      '✓ Adding water turns it blue again.',
      '✓ The reverse reaction is exothermic, transferring the same amount of energy.',
    ], 0],
    'Equilibrium': [[
      'N₂ + 3H₂ ⇌ 2NH₃ (forward reaction exothermic). Explain the effect of increasing the pressure on the yield of ammonia. (HT) [2 marks]',
      '✓ The equilibrium shifts to the side with fewer gas molecules.',
      '✓ 2 molecules on the right versus 4 on the left, so more ammonia forms (yield increases).',
    ], 0],
  });

  add('corg', {
    'Crude oil and alkanes': [[
      'Give the general formula of the alkanes and the formula of the alkane with 5 carbon atoms. [2 marks]',
      '✓ CₙH₂ₙ₊₂.',
      '✓ C₅H₁₂ (pentane).',
    ], 0],
    'Properties of hydrocarbons': [[
      'Describe how boiling point, viscosity and flammability change as hydrocarbon chain length increases. [3 marks]',
      '✓ Boiling point increases.',
      '✓ Viscosity increases.',
      '✓ Flammability decreases.',
    ], 0],
    'Cracking': [[
      'Explain why cracking is needed. [2 marks]',
      '✓ There is more demand for shorter-chain hydrocarbons (e.g. petrol) than the supply from fractional distillation.',
      '✓ Cracking breaks long-chain alkanes into more useful shorter alkanes and alkenes (for polymers).',
    ], 0],
    'Alkenes': [[
      'Describe a test to distinguish between an alkane and an alkene. [2 marks]',
      '✓ Add bromine water.',
      '✓ Alkene: orange to colourless; alkane: stays orange.',
    ], 0],
    'Reactions of alkenes': [[
      'Name the product when ethene reacts with steam and give the conditions. [3 marks]',
      '✓ Ethanol.',
      '✓ High temperature (about 300 °C) and high pressure.',
      '✓ Phosphoric acid catalyst.',
    ], 0],
    'Alcohols': [[
      'Give the products when ethanol is (a) burned completely in air and (b) oxidised. [2 marks]',
      '✓ (a) Carbon dioxide and water.',
      '✓ (b) Ethanoic acid (a carboxylic acid).',
    ], 0],
    'Carboxylic acids': [[
      'Explain why ethanoic acid is a weak acid. (HT) [2 marks]',
      '✓ It only partially ionises in water.',
      '✓ So it has a lower H⁺ concentration (higher pH) than a strong acid of the same concentration.',
    ], 0],
    'Addition polymerisation': [[
      'Describe how poly(propene) forms from propene. [2 marks]',
      '✓ Many propene monomers join together.',
      '✓ The C=C double bond opens up and the polymer is the only product (addition).',
    ], 0],
    'Condensation polymerisation': [[
      'Compare addition and condensation polymerisation. (HT) [3 marks]',
      '✓ Addition uses monomers with a C=C bond; condensation uses monomers with two functional groups.',
      '✓ Addition produces only the polymer.',
      '✓ Condensation produces the polymer and a small molecule (e.g. water).',
    ], 0],
    'Amino acids and proteins': [[
      'Name the two functional groups in an amino acid and the type of polymer amino acids form. (HT) [3 marks]',
      '✓ Amine group (–NH₂).',
      '✓ Carboxylic acid group (–COOH).',
      '✓ Polypeptides / proteins, by condensation polymerisation.',
    ], 0],
    'DNA and natural polymers': [[
      'Name the monomers of DNA, starch and proteins. [3 marks]',
      '✓ DNA: nucleotides (four different ones).',
      '✓ Starch (and cellulose): sugars (glucose).',
      '✓ Proteins: amino acids.',
    ], 0],
  });

  add('canal', {
    'Tests for gases': [[
      'Describe the tests for hydrogen, oxygen, carbon dioxide and chlorine. [4 marks]',
      '✓ Hydrogen: burning splint gives a squeaky pop.',
      '✓ Oxygen: relights a glowing splint.',
      '✓ Carbon dioxide: turns limewater milky (cloudy).',
      '✓ Chlorine: bleaches damp litmus paper (white).',
    ], 0],
    'Flame tests': [[
      'Give the flame colours for lithium, sodium, potassium, calcium and copper ions. [3 marks]',
      '✓ Lithium crimson; sodium yellow.',
      '✓ Potassium lilac; calcium orange-red.',
      '✓ Copper green. (All five for 3 marks; three or four for 2.)',
    ], 0],
    'Metal hydroxides': [[
      'Sodium hydroxide solution is added to solutions of iron(II) and iron(III) ions. Describe what is seen. [2 marks]',
      '✓ Iron(II): green precipitate.',
      '✓ Iron(III): brown precipitate.',
    ], 0],
    'Testing for negative ions': [[
      'Describe how to show that a solution contains sulfate ions. [2 marks]',
      '✓ Add dilute hydrochloric acid, then barium chloride solution.',
      '✓ A white precipitate forms.',
    ], 0],
    'Instrumental methods': [[
      'Give two advantages of instrumental methods such as flame emission spectroscopy. [2 marks]',
      '✓ More accurate and more sensitive (detect tiny amounts).',
      '✓ Faster / can identify ions in a mixture and measure concentration.',
    ], 0],
  });

  add('catmo', {
    'Today’s atmosphere': [[
      'Give the approximate proportions of the main gases in today’s atmosphere. [2 marks]',
      '✓ About 80% (four-fifths) nitrogen; about 20% (one-fifth) oxygen.',
      '✓ Small proportions of carbon dioxide, water vapour and noble gases (argon).',
    ], 0],
    'The early atmosphere': [[
      'Describe how intense volcanic activity is thought to have formed the early atmosphere and oceans. [3 marks]',
      '✓ Volcanoes released mainly carbon dioxide (with water vapour, nitrogen, small amounts of methane and ammonia).',
      '✓ There was little or no oxygen.',
      '✓ As the Earth cooled, water vapour condensed to form the oceans.',
    ], 0],
    'How carbon dioxide decreased': [[
      'Describe three ways the amount of carbon dioxide in the early atmosphere decreased. [3 marks]',
      '✓ Algae and plants used it in photosynthesis.',
      '✓ It dissolved in the oceans, forming carbonate precipitates (sediments).',
      '✓ It was locked up in sedimentary rocks (limestone) and fossil fuels.',
    ], 0],
    'Greenhouse gases': [[
      'Explain how greenhouse gases keep the Earth warm. [3 marks]',
      '✓ Short-wavelength radiation from the Sun passes through the atmosphere.',
      '✓ The Earth emits longer-wavelength (infrared) radiation.',
      '✓ Greenhouse gases absorb this radiation and re-emit it, warming the atmosphere.',
    ], 0],
    'Climate change': [[
      'Give two possible effects of global climate change. [2 marks]',
      '✓ Rising sea levels (flooding / coastal erosion); more frequent and severe storms.',
      '✓ Changes in rainfall and food production; changes to the distribution of wildlife species.',
    ], 0],
    'Carbon footprint': [[
      'Suggest two ways of reducing a carbon footprint and one reason it is difficult. [3 marks]',
      '✓ Using renewable energy / nuclear / energy conservation.',
      '✓ Carbon capture and storage / carbon taxes / using plants as biofuels.',
      '✓ Difficulty: people may not want to change lifestyle / economic cost / incomplete international agreement.',
    ], 0],
    'Atmospheric pollutants': [[
      'Explain how sulfur dioxide is produced when fuels burn and one effect it has. [3 marks]',
      '✓ Some fuels contain sulfur as an impurity.',
      '✓ The sulfur reacts with oxygen (oxidised) when the fuel burns.',
      '✓ Sulfur dioxide causes acid rain / respiratory problems.',
    ], 0],
  });

  add('cres', {
    'Using the Earth’s resources': [[
      'What is meant by sustainable development? [2 marks]',
      '✓ Development that meets the needs of current generations.',
      '✓ Without compromising the ability of future generations to meet their own needs.',
    ], 0],
    'Potable water': [[
      'Describe how sea water can be made potable. [3 marks]',
      '✓ By distillation (boiling and condensing).',
      '✓ Or by reverse osmosis using membranes.',
      '✓ Both need large amounts of energy, so are expensive.',
    ], 0],
    'Waste water treatment': [[
      'Describe the stages of sewage treatment. [4 marks]',
      '✓ Screening and grit removal.',
      '✓ Sedimentation gives sludge and effluent.',
      '✓ Sludge is digested anaerobically.',
      '✓ Effluent is treated aerobically (with bacteria).',
    ], 0],
    'Alternative methods of extracting metals': [[
      'Describe how phytomining is used to extract copper. (HT) [3 marks]',
      '✓ Plants are grown on low-grade ore and absorb copper compounds.',
      '✓ The plants are harvested and burned; the ash contains copper compounds.',
      '✓ Copper is extracted from the ash (dissolved in acid), then by displacement with scrap iron or electrolysis.',
    ], 0],
    'Reducing the use of resources': [[
      'Give two benefits of recycling glass bottles rather than making new ones. [2 marks]',
      '✓ Less energy needed (crushing and melting at a lower temperature).',
      '✓ Fewer raw materials (sand) quarried / less waste in landfill.',
    ], 0],
    'Corrosion': [[
      'Explain why zinc protects iron from rusting even if the zinc coating is scratched. [2 marks]',
      '✓ Zinc is more reactive than iron.',
      '✓ So zinc reacts (oxidises) instead of the iron (sacrificial protection).',
    ], 0],
    'Alloys as useful materials': [[
      'Explain why alloys are harder than pure metals. [3 marks]',
      '✓ Alloys contain atoms of different sizes.',
      '✓ These distort the layers of atoms.',
      '✓ So the layers cannot slide over each other as easily.',
    ], 0],
    'Ceramics, polymers and composites': [[
      'Explain the difference between thermosoftening and thermosetting polymers. [3 marks]',
      '✓ Thermosoftening polymers melt when heated.',
      '✓ They have only weak intermolecular forces between chains.',
      '✓ Thermosetting polymers have cross-links between chains, so do not melt.',
    ], 0],
  });

  add('crp', {
    'Making salts': [0, [
      'Forgetting to add the insoluble base in excess and filter off what is left over.',
      'Heating the solution to dryness: heat to evaporate some water, then leave to crystallise.',
    ]],
    'Neutralisation titration': [[
      'Explain why concordant titres are used to calculate the mean. [2 marks]',
      '✓ Concordant results are within 0.10 cm³ of each other.',
      '✓ Using them excludes anomalous results, so the mean is more accurate.',
    ], 0],
    'Electrolysis': [[
      'Copper sulfate solution is electrolysed with inert electrodes. Describe what is seen at each electrode. [2 marks]',
      '✓ Cathode: a brown/pink coating of copper.',
      '✓ Anode: bubbles of gas (oxygen).',
    ], 0],
    'Temperature changes': [[
      'Suggest two ways to improve the accuracy of a temperature-change experiment. [2 marks]',
      '✓ Use a polystyrene cup with a lid (insulation reduces energy lost to surroundings).',
      '✓ Stir the mixture / use a more precise thermometer and record the highest temperature reached.',
    ], [
      'Using a glass beaker without insulation, so energy is lost to the surroundings.',
      'Recording the final temperature instead of the maximum (or minimum) temperature reached.',
    ]],
    'Rates of reaction': [[
      'In the disappearing cross experiment, explain why the time decreases when the concentration of sodium thiosulfate increases. [3 marks]',
      '✓ More particles in the same volume.',
      '✓ So more frequent collisions.',
      '✓ So the sulfur precipitate forms faster and the cross disappears sooner.',
    ], [
      'Saying particles move faster at higher concentration: they collide more often because there are more of them.',
      'Forgetting that 1/time is proportional to the rate.',
    ]],
    'Chromatography practical': [0, [
      'Drawing the start line in ink: use pencil, because ink would dissolve and run.',
      'Putting the solvent above the start line, so the spots dissolve into the solvent.',
    ]],
    'Identifying ions': [[
      'A white powder gives a yellow flame and a cream precipitate with acidified silver nitrate. Identify it. [2 marks]',
      '✓ Sodium (yellow flame).',
      '✓ Bromide (cream precipitate), so sodium bromide.',
    ], [
      'Using sulfuric acid to acidify before adding silver nitrate: use nitric acid; for sulfates use hydrochloric acid with barium chloride.',
      'Mixing up the halide colours: chloride white, bromide cream, iodide yellow.',
    ]],
  });

  add('csk', {
    'Command words': [[
      'What is the difference between “calculate” and “estimate”? [2 marks]',
      '✓ Calculate: work out an exact value using the numbers given, showing working.',
      '✓ Estimate: give an approximate value, often using rounded numbers or a graph.',
    ], 0],
    'Six-mark answers': [0, [
      'Describing a practical without a logical order or without naming equipment and measurements.',
      'Missing safety and control variables in a method.',
    ]],
    'Maths skills': [[
      'Calculate the relative formula mass of calcium hydroxide, Ca(OH)₂. (Ar: Ca 40, O 16, H 1) [2 marks]',
      '✓ 40 + 2 × (16 + 1).',
      '✓ = 74.',
    ], 0],
  });
})();
