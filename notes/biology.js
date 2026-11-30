/* The Orchard: deeper Biology notes (AQA GCSE Biology 8461, Higher tier).
   Added to the notes in app.js by applyExtraNotes(): points and sections are appended, nothing is replaced.
   Spec references are in notes-progress/SPEC_CHECKLIST.md. "(HT)" marks Higher-tier-only content. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Cell biology ============ */
  add('bcell', {
    'Eukaryotic and prokaryotic cells': {
      p: ['<b>Cell wall in bacteria:</b> bacteria have a cell wall too, but it is not made of cellulose.', '<b>Flagella:</b> some bacteria have a tail-like flagellum to help them move.'],
      more: [
        ['In more depth', ['Eukaryotic cells are found in animals, plants, fungi and protists. Prokaryotes are single-celled bacteria.', 'Both types have a cell membrane, cytoplasm and ribosomes, because every cell must control what enters, carry out reactions and make proteins.', 'Prokaryotes have no membrane-bound organelles: no nucleus, no mitochondria and no chloroplasts.', 'Bacterial DNA is a single circular chromosome found in the cytoplasm, plus plasmids that can be passed between bacteria.']],
        ['Worked example', ['A bacterium is 2 µm long and a plant cell is 80 µm long. How many times longer is the plant cell?', '80 ÷ 2 = 40, so the plant cell is 40 times longer: about one order of magnitude (×10) plus a bit.', 'Convert 2 µm to mm: 2 ÷ 1000 = 0.002 mm = 2 × 10⁻³ mm.']],
        ['Common mistakes', ['Saying bacteria have no DNA: they do, it just isn’t in a nucleus.', 'Saying bacteria have no cell wall: they do, but it isn’t made of cellulose.', 'Mixing up µm and nm: 1 µm = 1000 nm.']],
      ],
    },
    'Animal and plant cells': {
      more: [
        ['In more depth', ['Mitochondria release energy through aerobic respiration; cells with high energy needs (muscle, sperm, root hair cells doing active transport) have many.', 'Ribosomes are tiny and found in the cytoplasm (and on the rough endoplasmic reticulum); they join amino acids to make proteins, including enzymes.', 'The cellulose cell wall is fully permeable; the cell membrane underneath is partially permeable and controls entry and exit.', 'The permanent vacuole stores cell sap (water, sugars and salts); water entering it by osmosis pushes the cytoplasm against the wall, making the cell turgid and supporting the plant.', 'Not all plant cells have chloroplasts: root cells underground don’t, as there is no light.', 'Algal cells have chloroplasts and a cell wall, like plants.']],
        ['Common mistakes', ['Saying the cell wall “controls what goes in and out”: that is the cell membrane.', 'Saying mitochondria “make energy”: energy can’t be made; mitochondria release it by respiration.', 'Saying “plant cells have no mitochondria”: they do; plants respire all the time.']],
      ],
    },
    'Cell specialisation': {
      more: [
        ['In more depth', ['A specialised cell’s shape and sub-cellular structures match its function.', 'Sperm cells: streamlined head, tail for swimming, mitochondria in the mid-piece to release energy, acrosome containing enzymes to break through the egg’s outer layer, and a haploid nucleus (23 chromosomes).', 'Nerve cells: long axon to carry electrical impulses over long distances; dendrites to connect with many other neurons; a fatty myelin sheath on many neurons insulates the axon and speeds up impulses.', 'Muscle cells: contain protein filaments that slide over each other to contract; many mitochondria; can store glycogen.', 'Root hair cells: large surface area for absorbing water by osmosis and mineral ions by active transport; many mitochondria; no chloroplasts.', 'Xylem: dead cells joined end to end with no end walls form hollow tubes; lignin strengthens the walls and lets them withstand the pressure of water.', 'Phloem: living sieve tube cells with sieve plates (perforated end walls) let dissolved sugars flow; companion cells supply them with energy.']],
        ['Common mistakes', ['Describing a feature without explaining how it helps the cell do its job.', 'Saying xylem carries sugar: xylem carries water and minerals; phloem carries dissolved sugars.']],
      ],
    },
    'Cell differentiation': {
      more: [
        ['In more depth', ['As a cell differentiates it gains new sub-cellular structures (for example many mitochondria) and changes shape to suit its function.', 'Mature animal cells mostly lose the ability to differentiate, so in adults cell division is mainly for repair and replacement (for example skin and blood cells).', 'Plant cells in meristems keep the ability to differentiate for the whole life of the plant, so plants keep growing new tissues and can be cloned from cuttings.']],
      ],
    },
    'Microscopy and magnification': {
      p: ['<b>Resolving power:</b> light microscopes can distinguish points about 0.2 µm apart; electron microscopes about 0.1 nm, around 2000 times better.'],
      more: [
        ['In more depth', ['Light microscopes are cheap, portable and can view living specimens in colour, but have limited magnification (×1500–2000) and resolution.', 'Electron microscopes (transmission and scanning) magnify up to about ×2 000 000 and show sub-cellular structures such as ribosomes, the detail of mitochondria and plasmids, but are expensive, large and specimens must be dead and in a vacuum.', 'Better resolution, not just magnification, is what lets us see more detail: magnifying a blurry image only makes a bigger blur.', 'Electron microscopy improved scientists’ understanding of sub-cellular structures and how cells work.']],
        ['Worked example', ['An image of a cell is 40 mm long. The magnification is ×400. Find the real size in µm.', 'Real size = image size ÷ magnification = 40 ÷ 400 = 0.1 mm.', 'Convert: 0.1 mm × 1000 = 100 µm.', 'Second example: a mitochondrion is 2 µm long; its image is 20 mm. Convert 20 mm = 20 000 µm. Magnification = 20 000 ÷ 2 = ×10 000.']],
        ['Units', ['1 m = 1000 mm; 1 mm = 1000 µm; 1 µm = 1000 nm.', 'Standard form: 1 µm = 1 × 10⁻⁶ m; 1 nm = 1 × 10⁻⁹ m.']],
        ['Common mistakes', ['Not converting to the same units before dividing.', 'Giving magnification with units: it has no units, just “×”.', 'Confusing magnification (how much bigger the image is) with resolution (how much detail can be seen).']],
      ],
    },
    'Culturing microorganisms': {
      more: [
        ['In more depth', ['Petri dishes and culture media are sterilised before use (usually in an autoclave) to kill any microorganisms already present.', 'Inoculating loops are passed through a Bunsen flame until red hot, then cooled before use.', 'The lid is secured with tape at a few points and the dish is stored upside down, so condensation doesn’t drip onto the agar.', 'Uncontaminated cultures are needed to investigate the effect of antibiotics and disinfectants accurately.', 'In industry, higher temperatures are used to grow cultures faster.']],
        ['Worked example', ['A bacterium divides every 20 minutes. Starting with one cell, how many after 2 hours?', '2 hours = 120 minutes; 120 ÷ 20 = 6 divisions.', 'Number = 1 × 2⁶ = 64 bacteria.', 'Clear zone: a zone with a diameter of 12 mm has r = 6 mm, so area = π × 6² = 113 mm² (3 s.f.).']],
        ['Common mistakes', ['Saying the dish is sealed completely: it is not, so oxygen gets in and harmful anaerobic bacteria don’t grow.', 'Using the diameter instead of the radius in πr².']],
      ],
    },
    'Chromosomes': {
      more: [
        ['In more depth', ['The nucleus of a human body cell contains 46 chromosomes in 23 pairs; one of each pair comes from each parent.', 'Each chromosome carries a large number of genes; different versions of the same gene are called alleles.', 'The 23rd pair are the sex chromosomes: XX in females, XY in males.', 'Cells with two sets of chromosomes are diploid; gametes with one set are haploid.']],
      ],
    },
    'Mitosis and the cell cycle': {
      p: ['<b>Cell cycle:</b> the series of stages in which a cell grows, copies its DNA and divides into two.'],
      more: [
        ['In more depth', ['Before dividing, the cell copies each chromosome so each consists of two identical halves; it also makes more ribosomes and mitochondria.', 'In mitosis, the copies are separated and pulled to opposite ends of the cell; a new nucleus forms at each end.', 'Cytokinesis then splits the cytoplasm and membrane, giving two genetically identical diploid cells.', 'Mitosis is important for growth and development of multicellular organisms, for repairing damaged tissue, and for asexual reproduction.', 'Cancer results from changes in cells that lead to uncontrolled mitosis.']],
        ['Worked example', ['In an onion root tip, 20 of 400 cells are in mitosis. The cell cycle lasts 24 hours.', 'Proportion in mitosis = 20 ÷ 400 = 0.05.', 'Time spent in mitosis ≈ 0.05 × 24 h = 1.2 hours (72 minutes).']],
        ['Common mistakes', ['Saying mitosis makes gametes: that is meiosis.', 'Forgetting that DNA is copied before mitosis begins.']],
      ],
    },
    'Stem cells': {
      more: [
        ['In more depth', ['Embryonic stem cells come from early embryos (often spare embryos from IVF) and can differentiate into any cell type.', 'Adult stem cells (for example in bone marrow) can form only a limited range of cells, such as blood cells; bone marrow transplants already treat leukaemia.', 'In therapeutic cloning, a patient’s body cell nucleus is put into an egg cell with its nucleus removed; the embryo’s stem cells have the patient’s genes, so they aren’t rejected by the immune system.', 'Stem cells from meristems can clone rare plant species to protect them from extinction, and produce large numbers of identical crop plants with useful features such as disease resistance.']],
        ['Benefits and concerns', ['Benefits: may treat diabetes (making insulin-producing cells), paralysis (new nerve cells) and other conditions; replacement tissues wouldn’t be rejected if made by therapeutic cloning.', 'Concerns: stem cells grown in the lab could be contaminated with viruses that pass to the patient; they could divide uncontrollably and form tumours; some people object to using embryos, which could develop into a human.', 'Ethical and religious objections mean some countries restrict embryonic stem cell research.']],
      ],
    },
    'Diffusion': {
      more: [
        ['In more depth', ['Particles in gases and solutions move randomly; overall (net) movement is down the concentration gradient until the concentration is even.', 'In the lungs, oxygen diffuses from the alveoli into the blood, and carbon dioxide diffuses from the blood into the alveoli.', 'In the body, urea diffuses from liver cells into the blood plasma to be taken to the kidneys.', 'Rate of diffusion increases with a steeper concentration gradient, a higher temperature (particles have more kinetic energy) and a larger surface area.']],
        ['Common mistakes', ['Saying particles “move from high to low”: say there is a net movement from a higher to a lower concentration.', 'Saying diffusion needs energy: it is passive.']],
      ],
    },
    'Osmosis': {
      more: [
        ['In more depth', ['Water moves by osmosis from a dilute solution (high water potential) to a more concentrated solution across a partially permeable membrane.', 'In a solution more dilute than the cell contents, a plant cell takes in water and becomes turgid; the wall stops it bursting.', 'In a more concentrated solution, a plant cell loses water: it becomes flaccid and the membrane may pull away from the wall (plasmolysis).', 'Animal cells in a dilute solution swell and may burst (lysis); in a concentrated solution they shrink. This is why the concentration of blood plasma is kept constant.']],
        ['Worked example', ['A potato cylinder goes from 2.50 g to 2.20 g. Percentage change = (2.20 − 2.50) ÷ 2.50 × 100 = −12%.', 'Plot % change against sugar concentration; where the line crosses 0% shows the concentration equal to the potato cells’ contents.']],
        ['Common mistakes', ['Saying “sugar moves into the cell”: in osmosis only water moves.', 'Forgetting to say “partially permeable membrane”: osmosis needs one.']],
      ],
    },
    'Active transport': {
      more: [
        ['In more depth', ['Active transport uses carrier proteins in the cell membrane and energy released by respiration to move substances against a concentration gradient.', 'Root hair cells use it to take up mineral ions (such as nitrates and magnesium) needed for healthy growth, because their concentration in soil is lower than inside the cell.', 'In the small intestine, active transport absorbs glucose into the blood so none is wasted, even when the blood has a higher glucose concentration.']],
        ['Comparing the three', ['Diffusion: particles, down the gradient, passive.', 'Osmosis: water only, across a partially permeable membrane, down the gradient, passive.', 'Active transport: against the gradient, needs energy from respiration.']],
      ],
    },
    'Surface area to volume ratio': {
      more: [
        ['In more depth', ['As an organism gets bigger, its volume increases faster than its surface area, so its SA:V ratio falls and diffusion across its surface can’t supply all its cells.', 'Multicellular organisms therefore have exchange surfaces and transport systems.', 'Effective exchange surfaces have a large surface area, a thin membrane for a short diffusion path, an efficient blood supply (animals) to keep the concentration gradient steep, and ventilation (gas exchange in animals).', 'Lungs: millions of alveoli, walls one cell thick, surrounded by capillaries, ventilated by breathing.', 'Small intestine: villi and microvilli give a huge surface area, thin walls and a rich capillary network.', 'Fish gills: many filaments with lamellae, thin walls and a counter-current flow of water and blood.', 'Leaves: flat and thin with many stomata and air spaces in the spongy mesophyll.']],
        ['Worked example', ['Cube of side 2 cm: surface area = 6 × 2² = 24 cm²; volume = 2³ = 8 cm³; SA:V = 24 : 8 = 3 : 1.', 'Cube of side 4 cm: SA = 96 cm²; V = 64 cm³; SA:V = 1.5 : 1. Doubling the side halves the ratio.']],
      ],
    },
  });
  /* ============ 4.2 Organisation ============ */
  add('borg', {
    'Cells, tissues, organs and systems': {
      more: [['In more depth', ['Cells are the basic building blocks; specialised cells form tissues; tissues form organs; organs form organ systems; organ systems form the organism.', 'Stomach tissues: muscular tissue churns food; glandular tissue makes digestive juices (enzymes and acid); epithelial tissue covers the inside and outside.', 'Leaf tissues: epidermis, palisade and spongy mesophyll, xylem and phloem, and meristem at growing tips.']]],
    },
    'The digestive system': {
      more: [
        ['In more depth', ['The digestive system is an organ system in which several organs work together to digest and absorb food.', 'Mouth: teeth break food into smaller pieces (mechanical digestion), increasing surface area; salivary amylase starts digesting starch.', 'Stomach: muscular walls churn food; hydrochloric acid (pH about 2) kills pathogens and gives pepsin (a protease) its optimum pH.', 'Small intestine: enzymes from the pancreas and the intestine wall finish digestion; villi with microvilli, thin walls and many capillaries absorb the products by diffusion and active transport.', 'Large intestine: water is absorbed; undigested food leaves as faeces.', 'Products of digestion are used to build new carbohydrates, lipids and proteins; some glucose is used in respiration.']],
        ['Common mistakes', ['Saying the liver or gall bladder makes enzymes: the liver makes bile, which is not an enzyme.', 'Saying digestion happens in the large intestine: it mainly absorbs water.']],
      ],
    },
    'Enzymes and the lock and key model': {
      more: [
        ['In more depth', ['Enzymes are large proteins folded into a specific shape; the active site has a shape complementary to one substrate.', 'The substrate binds to the active site to form an enzyme–substrate complex; the reaction happens and the products are released. The enzyme is unchanged and can be used again.', 'Enzymes can break large molecules into small ones (digestion) or join small molecules into large ones (for example building proteins).', 'Metabolism is the sum of all the reactions in a cell or the body, and nearly all are controlled by enzymes.']],
        ['Common mistakes', ['Saying the enzyme and substrate have “the same shape”: they are complementary.', 'Saying enzymes are “killed”: enzymes aren’t alive; they are denatured.']],
      ],
    },
    'Factors affecting enzymes': {
      more: [
        ['In more depth', ['As temperature rises, enzyme and substrate molecules have more kinetic energy, so they collide more often and the rate increases.', 'Above the optimum, bonds holding the enzyme’s shape break; the active site changes shape so the substrate no longer fits: the enzyme is denatured, and the rate falls quickly.', 'Each enzyme has an optimum pH: pepsin in the stomach about pH 2; amylase and pancreatic enzymes about pH 7–8. Extreme pH also denatures enzymes.', 'Required practical: amylase with starch at different pH (buffer solutions), sampling into iodine every 30 seconds; the time for iodine to stop turning blue-black shows when the starch has been broken down.']],
        ['Worked example', ['Starch is fully digested after 120 s at pH 6. Rate = 1000 ÷ time = 1000 ÷ 120 = 8.3 s⁻¹ (arbitrary units).', 'At pH 8 it takes 300 s, so the rate is 1000 ÷ 300 = 3.3 s⁻¹: the enzyme works faster at pH 6.']],
        ['Common mistakes', ['Saying low temperature denatures enzymes: it only slows them down.', 'Drawing the curve as symmetrical: the rate drops much more steeply above the optimum.']],
      ],
    },
    'Digestive enzymes and bile': {
      more: [
        ['In more depth', ['Carbohydrases break carbohydrates into simple sugars; amylase is a carbohydrase that breaks starch into maltose and other sugars.', 'Proteases break proteins into amino acids; lipases break lipids into fatty acids and glycerol.', 'Bile is made in the liver, stored in the gall bladder and released into the small intestine. It is alkaline, neutralising hydrochloric acid from the stomach, and emulsifies fats into small droplets.', 'Emulsifying gives a larger surface area, so lipase breaks down fats faster; bile itself doesn’t chemically digest fat.']],
        ['Common mistakes', ['Calling bile an enzyme.', 'Saying lipids are broken down into “fatty acids” only: the products are fatty acids and glycerol.']],
      ],
    },
    'Food tests': {
      more: [
        ['Method', ['Prepare the food: grind with distilled water and filter if needed.', 'Benedict’s test: add Benedict’s reagent and heat in a water bath at about 75 °C for 5 minutes; green, yellow, orange then brick red shows increasing amounts of reducing sugar.', 'Iodine test: add a few drops of iodine solution; blue-black shows starch.', 'Biuret test: add biuret reagent (or sodium hydroxide then copper sulfate); purple (lilac) shows protein.', 'Lipids: shake with ethanol, then pour into water: a cloudy white emulsion shows lipid. Or add Sudan III: a red-stained oily layer shows lipid.']],
        ['Safety and common mistakes', ['Use a water bath rather than a Bunsen to heat Benedict’s; wear eye protection; ethanol is flammable, so keep it away from flames.', 'Forgetting to heat the Benedict’s test: no colour change happens without heating.']],
      ],
    },
    'The heart': {
      more: [
        ['In more depth', ['Blood route: vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body.', 'The atria contract to push blood into the ventricles; the ventricles then contract to push blood out into the arteries.', 'Valves between the atria and ventricles, and at the base of the arteries, close to prevent backflow.', 'In a double circulation, blood returns to the heart after the lungs, so it can be pumped to the body at high pressure.', 'The natural pacemaker (a group of cells in the right atrium wall) sends electrical impulses that set the resting heart rate; an artificial pacemaker corrects irregularities.']],
        ['Common mistakes', ['Mixing up the pulmonary artery and vein: arteries carry blood away from the heart, even when it is deoxygenated.', 'Saying the left side is thicker “because it carries more blood”: both sides pump the same volume; the left pumps at higher pressure.']],
      ],
    },
    'Blood vessels': {
      more: [
        ['In more depth', ['Arteries: thick layers of muscle and elastic fibres withstand and maintain high pressure; small lumen.', 'Veins: blood at low pressure; large lumen reduces resistance; valves stop backflow; surrounding muscles squeeze veins to help blood return.', 'Capillaries: narrow, thin-walled vessels one cell thick that carry blood through tissues; substances diffuse in and out quickly.']],
        ['Worked example', ['2500 ml of blood flows through an artery in 4 minutes. Rate = 2500 ÷ 4 = 625 ml/min.']],
      ],
    },
    'Blood': {
      more: [
        ['In more depth', ['Blood is a tissue: plasma with red blood cells, white blood cells and platelets suspended in it.', 'Red blood cells: haemoglobin binds oxygen in the lungs to form oxyhaemoglobin and releases it in tissues; no nucleus leaves more room; biconcave disc gives a large surface area.', 'White blood cells: phagocytes engulf pathogens; lymphocytes make antibodies and antitoxins; they have a nucleus.', 'Platelets: fragments of cells with no nucleus; they help form clots, which stop bleeding and keep pathogens out.']],
        ['Common mistakes', ['Saying plasma is a type of cell: it is the liquid part.', 'Identifying cells in micrographs: red cells have no nucleus; white cells have a large nucleus.']],
      ],
    },
    'Coronary heart disease': {
      more: [
        ['In more depth', ['Fatty material (including cholesterol) builds up in the walls of the coronary arteries, narrowing the lumen.', 'Less blood flows to the heart muscle, so less oxygen reaches it for respiration; this can cause chest pain or a heart attack.', 'Stents: inserted into the narrowed artery to keep it open; low risk and quick recovery, but the artery can narrow again and there is a risk of blood clots.', 'Statins: reduce blood cholesterol; can be taken long term but must be remembered and can have side effects such as liver problems.']],
      ],
    },
    'Treating heart disease': {
      more: [
        ['Weighing up treatments', ['Mechanical valves last a long time but need lifelong anticlotting drugs; biological valves (from pigs or cows) don’t need these but wear out sooner.', 'Heart transplants: limited by donor supply; risk of rejection, so immunosuppressant drugs are needed for life.', 'Artificial hearts: no rejection, but blood can clot on them and they need a power supply; usually temporary.', 'Lifestyle changes (diet, exercise, not smoking) are cheap and low risk but slower and rely on the patient.']],
      ],
    },
    'Health and risk factors': {
      more: [
        ['In more depth', ['Factors affecting health include diet, stress, life situations and whether you have diseases.', 'Defects in the immune system make people more likely to catch infectious diseases; viruses in cells can trigger cancers (such as HPV and cervical cancer); immune reactions to pathogens can trigger allergies; severe physical illness can lead to depression.', 'Lifestyle risk factors: diet, smoking and lack of exercise (cardiovascular disease); obesity (Type 2 diabetes); alcohol (liver and brain damage); smoking (lung disease and lung cancer); smoking and alcohol in pregnancy (harm to the unborn baby); carcinogens such as ionising radiation (cancer).', 'Non-communicable diseases have a big cost to the NHS and economy, and to individuals and families.']],
        ['Interpreting data', ['Look for correlations in graphs and tables, then explain whether a causal mechanism has been proven.', 'Use large sample sizes, repeat studies, and control other variables before drawing conclusions.']],
      ],
    },
    'Cancer': {
      more: [
        ['In more depth', ['Cancer begins when changes (mutations) in a cell’s DNA make it divide uncontrollably by mitosis.', 'Malignant tumour cells can break off, travel in the blood and form secondary tumours elsewhere (metastasis).', 'Genetic risk factors: some inherited alleles, such as BRCA genes, increase the risk of breast and ovarian cancer.', 'Treatments include surgery, radiotherapy and chemotherapy; screening helps catch cancers early.']],
      ],
    },
    'Plant tissues and organs': {
      more: [
        ['In more depth', ['Roots, stems and leaves are plant organs; together they form a transport system for water, minerals and sugars.', 'Upper epidermis: thin and transparent so light passes through; waxy cuticle reduces water loss.', 'Palisade mesophyll: tall cells packed with chloroplasts near the top surface, absorbing most light.', 'Spongy mesophyll: loosely packed with air spaces, giving a large surface area for gas exchange.', 'Lower epidermis: contains most stomata, surrounded by guard cells, which reduces water loss (it is cooler and shaded).', 'Xylem and phloem form vascular bundles (veins) that also support the leaf.']],
      ],
    },
    'Transpiration and translocation': {
      more: [
        ['In more depth', ['Water evaporates from the surface of mesophyll cells into air spaces and diffuses out through stomata (transpiration).', 'This pulls water up the xylem in a continuous column (the transpiration stream), drawing water into the roots by osmosis.', 'The transpiration stream also carries mineral ions, keeps cells turgid and cools the leaf.', 'Guard cells: when the plant has plenty of water they swell and open the stomata; when short of water they become flaccid and close them, reducing water loss.', 'Translocation moves dissolved sugars from leaves (where they are made) to growing tissues and storage organs; it needs energy.']],
        ['Common mistakes', ['Saying xylem carries sugar or that transpiration happens in the phloem.', 'Saying water is “sucked up”: it is pulled up by evaporation from the leaves.']],
      ],
    },
    'Factors affecting transpiration': {
      more: [
        ['In more depth', ['Temperature: particles have more kinetic energy, so water evaporates and diffuses out faster.', 'Humidity: in humid air the concentration gradient of water vapour between leaf and air is small, so transpiration is slower.', 'Air movement: wind removes water vapour from around the leaf, keeping the gradient steep.', 'Light: stomata open in light for photosynthesis, so more water is lost.', 'Stomatal density can be estimated by counting stomata in a known area of a leaf peel under a microscope.']],
        ['Worked example', ['A bubble moves 15 mm in 5 minutes in a capillary tube of radius 0.5 mm.', 'Volume = πr² × distance = π × 0.5² × 15 = 11.8 mm³.', 'Rate = 11.8 ÷ 5 = 2.4 mm³ per minute.']],
        ['Common mistakes', ['Saying a potometer measures transpiration directly: it measures water uptake, some of which is used in photosynthesis.']],
      ],
    },
  });
  /* ============ 4.3 Infection and response ============ */
  add('binf', {
    'Communicable diseases': {
      more: [
        ['In more depth', ['Pathogens are microorganisms that cause infectious disease: viruses, bacteria, protists and fungi. They infect plants and animals.', 'Pathogens spread by direct contact, by water, or by air (droplets from coughs and sneezes); some use vectors such as mosquitoes.', 'Bacteria reproduce rapidly inside the body and may produce poisons (toxins) that damage tissues and make us feel ill.', 'Viruses live and reproduce inside cells, causing cell damage when they burst out.', 'Spread can be reduced by hygiene (hand washing, disinfecting surfaces), isolating infected people or animals, destroying or controlling vectors, and vaccination.']],
        ['Common mistakes', ['Saying antibiotics kill viruses: they only affect bacteria.', 'Calling all microorganisms pathogens: only those that cause disease are.']],
      ],
    },
    'Viral diseases': {
      more: [
        ['In more depth', ['Measles: spread by inhalation of droplets from sneezes and coughs; fever and a red skin rash; can be fatal if complications arise; most young children are vaccinated.', 'HIV: initially a flu-like illness; spread by sexual contact or exchange of body fluids such as blood (sharing needles); antiretroviral drugs control it. The virus attacks the immune system’s cells; late-stage HIV infection, or AIDS, occurs when the immune system is so badly damaged it can no longer deal with other infections or cancers.', 'Tobacco mosaic virus (TMV): a plant pathogen giving a mosaic pattern of discoloration on leaves (tomatoes, tobacco); less photosynthesis, so less growth.']],
      ],
    },
    'Bacterial diseases': {
      more: [
        ['In more depth', ['Salmonella food poisoning: spread by bacteria ingested in food, or food prepared in unhygienic conditions; fever, abdominal cramps, vomiting and diarrhoea, caused by bacteria and the toxins they secrete. UK poultry is vaccinated against Salmonella to control spread.', 'Gonorrhoea: a sexually transmitted disease; thick yellow or green discharge from the vagina or penis and pain on urinating. It was treated with penicillin until many resistant strains appeared. Spread is reduced by antibiotic treatment and by using a barrier method of contraception such as a condom.']],
      ],
    },
    'Fungal and protist diseases': {
      more: [
        ['In more depth', ['Rose black spot (fungus): purple or black spots on leaves, which often turn yellow and drop early; less photosynthesis, so poor growth. Spread by water or wind; treated with fungicides and by removing and destroying affected leaves.', 'Malaria (protist): the pathogens have a life cycle that includes mosquitoes, which act as vectors. Causes recurrent episodes of fever and can be fatal. Spread is reduced by preventing mosquitoes breeding and by using mosquito nets to avoid being bitten.']],
      ],
    },
    'Non-specific defences': {
      more: [
        ['In more depth', ['Skin: a physical barrier; also produces antimicrobial secretions and has helpful microorganisms that compete with pathogens.', 'Nose: hairs and mucus trap particles that may contain pathogens.', 'Trachea and bronchi: cells secrete mucus to trap pathogens; ciliated cells waft the mucus up to the back of the throat, where it is swallowed.', 'Stomach: hydrochloric acid kills pathogens in food and drink.']],
      ],
    },
    'The immune system': {
      more: [
        ['In more depth', ['If a pathogen gets into the body, the immune system tries to destroy it. White blood cells help in three ways.', '<b>Phagocytosis:</b> phagocytes engulf and digest pathogens.', '<b>Antibodies:</b> lymphocytes produce antibodies specific to the antigens on a pathogen’s surface; antibodies stick pathogens together or label them for destruction.', '<b>Antitoxins:</b> lymphocytes produce antitoxins that neutralise toxins made by bacteria.', 'After an infection, memory cells remain, so if the same pathogen returns, antibodies are made faster and in greater numbers (immunity).']],
        ['Common mistakes', ['Saying white blood cells “eat” bacteria without naming phagocytosis.', 'Saying antibodies kill pathogens directly: they bind to specific antigens.']],
      ],
    },
    'Vaccination': {
      more: [
        ['In more depth', ['A vaccine contains small quantities of dead or inactive forms of a pathogen (or its antigens).', 'This stimulates white blood cells (lymphocytes) to produce antibodies against it; memory cells remain.', 'If the same live pathogen later enters the body, the right antibodies are produced rapidly, so the person doesn’t become ill.', 'Herd immunity: if a large proportion of the population is immune, the spread of the pathogen is very much reduced, protecting those who can’t be vaccinated.']],
        ['Secondary response', ['Graphs of antibody level show the second response is faster, larger and lasts longer than the first.']],
      ],
    },
    'Antibiotics and painkillers': {
      more: [
        ['In more depth', ['Antibiotics, such as penicillin, kill infective bacteria inside the body; specific bacteria need specific antibiotics.', 'Antibiotics have greatly reduced deaths from infectious bacterial diseases, but resistant strains are a growing problem.', 'Antibiotics can’t kill viruses because viruses live inside cells, and it is hard to develop drugs that kill viruses without also damaging the body’s tissues.', 'Painkillers and other medicines treat symptoms but do not kill pathogens.']],
        ['Common mistakes', ['Saying antibiotics are given for colds or flu.', 'Saying bacteria become resistant “to get used to” antibiotics: resistance arises by mutation and natural selection.']],
      ],
    },
    'Discovering and developing drugs': {
      more: [
        ['In more depth', ['Traditionally drugs were extracted from plants and microorganisms: digitalis from foxgloves (heart drug), aspirin from willow, and penicillin discovered by Alexander Fleming from the Penicillium mould.', 'Most new drugs are now synthesised by chemists in the pharmaceutical industry, though the starting point may still be a chemical from a plant.', 'New drugs are tested for toxicity, efficacy and dose.', 'Preclinical testing: in the laboratory using cells, tissues and live animals.', 'Clinical trials use healthy volunteers and patients: very low doses first to test safety; if safe, further trials find the optimum dose.', 'In double-blind trials some patients get a placebo; neither the doctors nor the patients know who has received the drug, which removes bias.', 'Results are published only after peer review, to prevent false claims.']],
      ],
    },
    'Making monoclonal antibodies': {
      more: [
        ['In more depth (separate biology)', ['Monoclonal antibodies are produced from a single clone of cells and are specific to one binding site on one protein antigen, so they can target a specific chemical or cell.', 'A mouse is injected with the antigen, so its lymphocytes make the antibody.', 'Lymphocytes are combined with a particular kind of tumour cell to make a hybridoma cell, which both makes the antibody and divides rapidly.', 'A single hybridoma cell is cloned to produce many identical cells that all make the same antibody, which is collected and purified.']],
      ],
    },
    'Uses of monoclonal antibodies': {
      more: [
        ['In more depth (separate biology)', ['Pregnancy tests: antibodies bind to the hormone hCG in urine, producing a coloured line.', 'Laboratory use: measuring levels of hormones and chemicals in blood, or detecting pathogens.', 'Research: locating or identifying specific molecules in a cell or tissue by binding to them with a fluorescent dye.', 'Treating diseases such as cancer: the antibody can be bound to a radioactive substance, a toxic drug or a chemical that stops cells dividing, delivering it to cancer cells without harming other cells.', 'Monoclonal antibodies create more side effects than expected, so they are not yet as widely used as everyone hoped.']],
      ],
    },
    'Detecting and identifying plant disease': {
      more: [
        ['In more depth (separate biology)', ['Signs of disease: stunted growth, spots on leaves, areas of decay (rot), growths, malformed stems or leaves, discoloration, and pests.', 'Identification: a gardening manual or website, taking infected plants to a laboratory, or testing kits containing monoclonal antibodies.', 'Plants can be damaged by viral (TMV), fungal (black spot) and insect pests (aphids).', 'Ion deficiencies: lack of nitrate ions causes stunted growth (nitrates are needed for protein synthesis); lack of magnesium ions causes chlorosis (yellow leaves), as magnesium is needed to make chlorophyll.']],
      ],
    },
    'Plant defences': {
      more: [
        ['In more depth (separate biology)', ['Physical defences: cellulose cell walls; a tough waxy cuticle on leaves; layers of dead cells on stems (bark) that fall off.', 'Chemical defences: antibacterial chemicals (for example mint and witch hazel); poisons to deter herbivores (for example tobacco and foxgloves).', 'Mechanical adaptations: thorns and hairs deter animals; leaves that droop or curl when touched; mimicry to trick animals (for example looking like they already have butterfly eggs).']],
      ],
    },
  });

  /* ============ 4.4 Bioenergetics ============ */
  add('bbio', {
    'Photosynthesis': {
      p: ['<b>Word equation:</b> carbon dioxide + water → glucose + oxygen (light energy absorbed by chlorophyll).', '<b>Symbol equation:</b> 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.'],
      more: [
        ['In more depth', ['Photosynthesis is an endothermic reaction: energy is transferred from the environment (light) to the chloroplasts.', 'Chlorophyll in chloroplasts absorbs light, mainly red and blue light.', 'Carbon dioxide diffuses in through stomata; water comes from the roots via the xylem; oxygen diffuses out or is used in respiration.', 'Glucose made in photosynthesis is the starting point for most food chains.']],
        ['Common mistakes', ['Saying plants photosynthesise “instead of” respiring: they respire all the time, day and night.', 'Saying photosynthesis is exothermic.']],
      ],
    },
    'Rate of photosynthesis': {
      more: [
        ['In more depth', ['The rate is affected by temperature, light intensity, carbon dioxide concentration and the amount of chlorophyll.', 'A limiting factor is the factor in shortest supply, which stops the rate increasing. On a graph, while the line rises, the factor on the x-axis is limiting; where it levels off, another factor is limiting.', 'Temperature affects the enzymes; above the optimum they denature and the rate falls.', '(HT) Interpreting graphs with two or three factors: different curves show which factor is limiting at each point.', '(HT) Greenhouse growers control light, temperature and carbon dioxide (paraffin heaters add both heat and CO₂) to maximise the rate of photosynthesis while still making a profit.']],
        ['Required practical', ['Investigate the effect of light intensity on the rate of photosynthesis using pondweed: count oxygen bubbles (or measure gas volume) in a set time at different distances from a lamp.', 'Control variables: temperature (use a water bath or heat screen), CO₂ concentration (add sodium hydrogencarbonate), the same piece of pondweed.']],
        ['Common mistakes', ['Saying a factor is limiting when the graph has already levelled off for it.', 'Forgetting that the lamp also heats the water: use an LED or a heat shield.']],
      ],
    },
    'Inverse square law and light': {
      more: [
        ['In more depth (HT)', ['Light intensity is inversely proportional to the square of the distance from the light source: light intensity ∝ 1 ÷ distance².', 'Doubling the distance makes the light intensity a quarter (1 ÷ 2² = ¼); tripling it makes it a ninth.']],
        ['Worked example (HT)', ['A lamp at 10 cm gives intensity 1 (relative). At 20 cm: 1 ÷ (20 ÷ 10)² = 1 ÷ 4 = 0.25.', 'Using 1/d²: at 10 cm, 1/100 = 0.01; at 20 cm, 1/400 = 0.0025: a quarter.']],
      ],
    },
    'Uses of glucose in plants': {
      more: [
        ['In more depth', ['Respiration: releases energy for the plant’s processes.', 'Converted into insoluble starch for storage (it doesn’t affect osmosis).', 'Used to produce fat or oil for storage, especially in seeds.', 'Used to produce cellulose, which strengthens the cell wall.', 'Used to produce amino acids for protein synthesis; to do this, plants also use nitrate ions absorbed from the soil.']],
      ],
    },
    'Aerobic respiration': {
      p: ['<b>Word equation:</b> glucose + oxygen → carbon dioxide + water.', '<b>Symbol equation:</b> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O.'],
      more: [
        ['In more depth', ['Cellular respiration is an exothermic reaction that happens continuously in living cells, supplying the energy they need.', 'Aerobic respiration uses oxygen and happens mostly in mitochondria; it releases much more energy per glucose than anaerobic respiration.', 'Organisms need energy for chemical reactions to build larger molecules, for movement, and to keep warm.']],
        ['Common mistakes', ['Confusing respiration with breathing (ventilation).', 'Saying respiration “produces” energy: it transfers (releases) energy.']],
      ],
    },
    'Anaerobic respiration': {
      p: ['<b>In muscles:</b> glucose → lactic acid.', '<b>In plants and yeast:</b> glucose → ethanol + carbon dioxide (fermentation).'],
      more: [
        ['In more depth', ['Anaerobic respiration happens when there isn’t enough oxygen; it releases much less energy because glucose is only partly broken down (oxidised).', 'Fermentation in yeast is used to make bread (carbon dioxide makes it rise) and alcoholic drinks (ethanol).']],
      ],
    },
    'Response to exercise': {
      more: [
        ['In more depth', ['During exercise, heart rate, breathing rate and breath volume increase to supply the muscles with more oxygenated blood and remove carbon dioxide.', 'During long periods of vigorous activity, muscles become fatigued and stop contracting efficiently.', 'If there isn’t enough oxygen, muscles respire anaerobically, producing lactic acid; this builds up and creates an oxygen debt.', '(HT) Oxygen debt is the amount of extra oxygen the body needs after exercise to react with the accumulated lactic acid and remove it from cells.', '(HT) Blood flowing through the muscles transports lactic acid to the liver, where it is converted back into glucose.']],
      ],
    },
    'Metabolism': {
      more: [
        ['In more depth', ['Metabolism is the sum of all the reactions in a cell or the body. Energy from respiration is used for:', 'conversion of glucose to starch, glycogen and cellulose;', 'formation of lipid molecules from a molecule of glycerol and three molecules of fatty acids;', 'use of glucose and nitrate ions to form amino acids, which are used to synthesise proteins;', 'respiration itself;', 'breakdown of excess proteins to form urea for excretion.']],
      ],
    },
  });
  /* ============ 4.5 Homeostasis and response ============ */
  add('bhom', {
    'What homeostasis is': {
      more: [
        ['In more depth', ['Homeostasis is the regulation of the internal conditions of a cell or organism to maintain optimum conditions for function, in response to internal and external changes.', 'It keeps enzymes working at their best: in the human body it controls blood glucose concentration, body temperature and water levels.', 'Control can be nervous (fast, short-lived, electrical) or hormonal (slower, longer-lasting, chemical).']],
      ],
    },
    'Control systems': {
      more: [
        ['In more depth', ['Automatic control systems have receptors (cells that detect stimuli, changes in the environment), coordination centres (such as the brain, spinal cord and pancreas) that receive and process information, and effectors (muscles or glands) that bring about responses to restore optimum levels.', 'Many systems use negative feedback: if a level rises, the response lowers it; if it falls, the response raises it.']],
      ],
    },
    'Structure of the nervous system': {
      more: [
        ['In more depth', ['The nervous system lets humans react to their surroundings and coordinate behaviour.', 'Pathway: stimulus → receptor → coordinator (CNS) → effector → response.', 'The central nervous system (CNS) is the brain and spinal cord; sensory neurons carry impulses from receptors to the CNS; motor neurons carry impulses from the CNS to effectors.', 'Effectors: muscles contract, glands secrete hormones.', 'Synapses are gaps between neurons: the electrical impulse triggers the release of a chemical that diffuses across the gap and starts an impulse in the next neuron.']],
      ],
    },
    'Reflex arcs': {
      more: [
        ['In more depth', ['Reflex actions are automatic and rapid; they don’t involve the conscious part of the brain, protecting the body from harm.', 'Reflex arc: receptor → sensory neuron → relay neuron (in the spinal cord) → motor neuron → effector.', 'Example: touching a hot object; the hand is pulled away before you feel pain.', 'Required practical: measure reaction time, for example with the ruler drop test, and investigate a factor such as caffeine or practice.']],
        ['Common mistakes', ['Saying the brain decides in a reflex: the response bypasses conscious thought.', 'Leaving out the relay neuron or the synapses.']],
      ],
    },
    'The brain': {
      more: [
        ['In more depth (separate biology)', ['The brain controls complex behaviour; it is made of billions of interconnected neurons and has different regions with different functions.', '<b>Cerebral cortex:</b> consciousness, intelligence, memory and language.', '<b>Cerebellum:</b> coordinates muscular activity and balance.', '<b>Medulla:</b> controls unconscious activities such as heart rate and breathing.', 'Neuroscientists map regions by studying patients with brain damage, electrically stimulating parts of the brain and using MRI scans.', 'The brain is complex and delicate, so investigating and treating disorders is difficult: treatment may damage it further, and some areas are hard to reach.']],
      ],
    },
    'The eye': {
      more: [
        ['In more depth (separate biology)', ['The eye is a sense organ with receptors sensitive to light intensity and colour.', 'Retina: contains the receptor cells (rods for dim light, cones for colour). Optic nerve: carries impulses to the brain. Sclera: tough white outer layer. Cornea: transparent front that refracts light. Iris: muscles control pupil size and so how much light enters. Ciliary muscles and suspensory ligaments: change the shape of the lens.', 'In bright light, circular muscles of the iris contract and the pupil gets smaller; in dim light, radial muscles contract and the pupil widens.']],
      ],
    },
    'Focusing and eye defects': {
      more: [
        ['In more depth (separate biology)', ['Accommodation is changing the shape of the lens to focus on near or distant objects.', 'Near object: ciliary muscles contract, suspensory ligaments loosen, the lens becomes thicker and refracts light more.', 'Distant object: ciliary muscles relax, suspensory ligaments are pulled tight, the lens is pulled thin and refracts light less.', 'Myopia (short sight): distant objects blurred; corrected with concave (diverging) lenses. Hyperopia (long sight): near objects blurred; corrected with convex (converging) lenses.', 'New technologies include hard and soft contact lenses, laser surgery to change the shape of the cornea, and replacement lenses.']],
      ],
    },
    'Controlling body temperature': {
      more: [
        ['In more depth (separate biology)', ['Body temperature is monitored and controlled by the thermoregulatory centre in the brain, which has receptors sensitive to blood temperature; receptors in the skin also send impulses.', 'Too hot: blood vessels supplying skin capillaries dilate (vasodilation), so more blood flows near the surface and more heat is lost; sweat is produced and evaporates, transferring energy from the skin.', 'Too cold: vasoconstriction reduces blood flow near the surface; sweating stops; skeletal muscles contract rapidly (shivering), releasing energy from respiration.']],
        ['Common mistakes', ['Saying blood vessels “move closer to the skin”: they widen or narrow.']],
      ],
    },
    'The endocrine system': {
      more: [
        ['In more depth', ['The endocrine system is made of glands that secrete hormones directly into the bloodstream, which carries them to target organs.', 'Compared with the nervous system, effects are slower but act for longer.', 'The pituitary gland in the brain is a master gland: it secretes several hormones that act on other glands to make them release hormones.', 'Other glands: pancreas (insulin, glucagon), thyroid (thyroxine), adrenal (adrenaline), ovary (oestrogen, progesterone), testes (testosterone).']],
      ],
    },
    'Controlling blood glucose': {
      more: [
        ['In more depth', ['Blood glucose concentration is monitored and controlled by the pancreas.', 'If it is too high, the pancreas produces insulin, which causes glucose to move from the blood into cells; in liver and muscle cells excess glucose is converted to glycogen for storage.', '(HT) If it is too low, the pancreas produces glucagon, which causes glycogen to be converted into glucose and released into the blood.', '(HT) Insulin and glucagon interact in negative feedback to keep the level steady.']],
        ['Common mistakes', ['Spelling and confusing glycogen (storage carbohydrate), glucagon (hormone) and glucose (sugar).']],
      ],
    },
    'Diabetes': {
      more: [
        ['In more depth', ['Type 1 diabetes: the pancreas fails to produce enough insulin; blood glucose can rise to dangerous levels. Treated with insulin injections.', 'Type 2 diabetes: body cells no longer respond to insulin. Treated with a carbohydrate-controlled diet and exercise (and sometimes drugs). Obesity is a risk factor.', 'Data on diabetes often show a correlation between BMI or waist size and Type 2 diabetes.']],
      ],
    },
    'Maintaining water balance': {
      more: [
        ['In more depth (separate biology)', ['Water leaves the body via the lungs during exhalation; water, ions and urea are lost from the skin in sweat. There is no control over these losses.', 'Excess water, ions and urea are removed via the kidneys in urine.', 'If body cells lose or gain too much water by osmosis they don’t function efficiently.', 'Excess amino acids are deaminated in the liver to form ammonia, which is converted to urea for excretion.', '(HT) ADH (anti-diuretic hormone) from the pituitary gland makes the kidney tubules more permeable, so more water is reabsorbed back into the blood; this is controlled by negative feedback.']],
      ],
    },
    'The kidney': {
      more: [
        ['In more depth (separate biology)', ['The kidneys produce urine by filtration of the blood and selective reabsorption of useful substances such as glucose, some ions and water.', 'Filtration: small molecules (water, glucose, ions, urea) are forced out of the blood into the kidney tubule; large molecules (proteins) and cells stay in the blood.', 'Selective reabsorption: all the glucose, and as much water and ions as the body needs, are reabsorbed into the blood.', 'Urea, excess water and excess ions pass to the bladder as urine.']],
      ],
    },
    'Kidney failure': {
      more: [
        ['In more depth (separate biology)', ['People with kidney failure may be treated by organ transplant or by dialysis.', 'Dialysis: blood flows next to dialysis fluid across a partially permeable membrane; the fluid has the same concentration of useful substances as normal blood, so glucose and useful ions aren’t lost, but urea and excess ions diffuse out.', 'Dialysis is needed several times a week, is expensive and restricts lifestyle; a transplant is a long-term cure but there is a shortage of donors and a risk of rejection, so patients take immunosuppressants.']],
      ],
    },
    'Adrenaline and thyroxine': {
      more: [
        ['In more depth (HT)', ['Adrenaline is produced by the adrenal glands in times of fear or stress. It increases heart rate and boosts the delivery of oxygen and glucose to the brain and muscles, preparing the body for fight or flight.', 'Thyroxine from the thyroid gland stimulates the basal metabolic rate; it is important for growth and development.', 'Thyroxine levels are controlled by negative feedback: if they are low, the pituitary releases TSH, which stimulates the thyroid to release more.']],
      ],
    },
    'Hormones in human reproduction': {
      more: [
        ['In more depth', ['During puberty, reproductive hormones cause secondary sex characteristics to develop.', 'Oestrogen is the main female reproductive hormone, produced in the ovary; at puberty eggs begin to mature and one is released about every 28 days (ovulation).', 'Testosterone is the main male reproductive hormone, produced by the testes; it stimulates sperm production.']],
      ],
    },
    'The menstrual cycle': {
      more: [
        ['In more depth', ['Several hormones are involved: FSH causes maturation of an egg in the ovary; LH stimulates the release of the egg; oestrogen and progesterone maintain the uterus lining.', '(HT) FSH (from the pituitary) stimulates the ovary to produce oestrogen; oestrogen inhibits FSH and stimulates LH release; LH triggers ovulation; progesterone (from the empty follicle) keeps the lining thick and inhibits FSH and LH.', '(HT) Read hormone-level graphs: the LH surge happens just before ovulation around day 14.']],
      ],
    },
    'Contraception': {
      more: [
        ['In more depth', ['Hormonal methods: oral contraceptives contain hormones to inhibit FSH so no eggs mature; an injection, implant or skin patch slowly releases progesterone to inhibit the maturation and release of eggs for months or years.', 'Barrier methods: condoms and diaphragms prevent the sperm reaching an egg; spermicidal agents kill or disable sperm.', 'Intrauterine devices prevent the implantation of an embryo or release a hormone.', 'Abstaining from intercourse when an egg may be in the oviduct; surgical methods of male and female sterilisation.', 'Evaluate methods by effectiveness, side effects, protection from STIs (only condoms) and ease of use.']],
      ],
    },
    'Treating infertility': {
      more: [
        ['In more depth (HT)', ['FSH and LH can be given in a fertility drug to help a woman whose own levels are too low to become pregnant naturally.', 'IVF: the mother is given FSH and LH to stimulate the maturation of several eggs; eggs are collected and fertilised by the father’s sperm in the lab; the fertilised eggs develop into embryos; at the stage of tiny balls of cells, one or two are inserted into the uterus.', 'IVF is emotionally and physically stressful, success rates are not high, and it can lead to multiple births, which are a risk to mother and babies. There are ethical issues about unused embryos.']],
      ],
    },
    'Negative feedback': {
      more: [
        ['In more depth', ['Negative feedback means a change in a level triggers a response that reverses the change, keeping conditions near a set point.', 'Examples: blood glucose (insulin and glucagon), thyroxine (TSH), water balance (ADH), body temperature.']],
      ],
    },
    'Phototropism and gravitropism': {
      more: [
        ['In more depth', ['Plants produce hormones to coordinate and control growth and responses to light (phototropism) and gravity (gravitropism or geotropism).', 'Unequal distribution of auxin causes unequal growth rates in plant roots and shoots.', 'In shoots, light causes auxin to move to the shaded side; cells there elongate more, so the shoot bends towards the light.', 'In shoots, gravity makes auxin collect on the lower side, which grows more, so the shoot bends up. In roots, high auxin inhibits growth, so the lower side grows less and the root bends down.', 'Gibberellins are important in initiating seed germination; ethene controls cell division and ripening of fruits.', 'Required practical: investigate the effect of light or gravity on the growth of newly germinated seedlings.']],
      ],
    },
    'Uses of plant hormones': {
      more: [
        ['In more depth', ['Auxins: weed killers (selective: they kill broad-leaved weeds), rooting powders for cuttings, promoting growth in tissue culture.', 'Ethene: controls ripening of fruit during storage and transport (picked unripe, ripened with ethene when needed).', 'Gibberellins: end seed dormancy, promote flowering, and increase fruit size (for example seedless grapes).']],
      ],
    },
  });
  /* ============ 4.6 Inheritance, variation and evolution ============ */
  add('binh', {
    'Sexual and asexual reproduction': {
      more: [
        ['In more depth', ['Sexual reproduction involves the joining (fusion) of male and female gametes: sperm and egg in animals; pollen and egg cells in flowering plants.', 'It mixes genetic information, producing variety in the offspring; gametes are formed by meiosis.', 'Asexual reproduction involves only one parent and no fusion of gametes; there is no mixing of genetic information, so offspring are genetically identical clones. Only mitosis is involved.']],
      ],
    },
    'Meiosis': {
      more: [
        ['In more depth', ['Meiosis halves the number of chromosomes in gametes, so fertilisation restores the full number.', 'Copies of the genetic information are made; the cell divides twice to form four gametes, each with a single set of chromosomes; all gametes are genetically different from each other.', 'At fertilisation, gametes join to restore the normal number of chromosomes; the new cell divides by mitosis, and as the embryo develops cells differentiate.']],
        ['Common mistakes', ['Saying meiosis makes two cells: it makes four.', 'Saying the gametes are identical: they are all genetically different.']],
      ],
    },
    'Advantages of each type': {
      more: [
        ['In more depth (separate biology)', ['Sexual: produces variation, which gives a survival advantage if the environment changes, and lets humans speed up natural selection through selective breeding.', 'Asexual: only one parent needed; more time- and energy-efficient as there’s no need to find a mate; faster than sexual reproduction; many identical offspring when conditions are favourable.', 'Some organisms do both: malaria parasites reproduce asexually in the human host and sexually in the mosquito; many fungi reproduce asexually by spores and sexually to give variation; many plants produce seeds sexually and also reproduce asexually by runners (strawberries) or bulbs (daffodils).']],
      ],
    },
    'DNA and the genome': {
      more: [
        ['In more depth', ['DNA is a polymer made from two strands forming a double helix; it is contained in structures called chromosomes.', 'A gene is a small section of DNA on a chromosome; each gene codes for a particular sequence of amino acids, to make a specific protein.', 'The genome of an organism is the entire genetic material of that organism; the whole human genome has now been studied.', 'Understanding the human genome helps search for genes linked to different diseases, understand and treat inherited disorders, and trace human migration patterns from the past.']],
      ],
    },
    'DNA structure': {
      more: [
        ['In more depth (separate biology)', ['DNA is made of repeating units called nucleotides; each consists of a common sugar and phosphate group with one of four bases attached: A, C, G or T.', 'The long strands of DNA consist of alternating sugar and phosphate sections, with bases attached to each sugar.', 'Complementary base pairs: C always pairs with G, and A with T, on opposite strands.', 'A sequence of three bases is the code for a particular amino acid; the order of bases controls the order of amino acids in a protein.']],
      ],
    },
    'Protein synthesis': {
      more: [
        ['In more depth (separate biology)', ['Proteins are synthesised on ribosomes, according to a template.', 'A copy of the gene (mRNA) is made in the nucleus and travels to a ribosome in the cytoplasm.', 'Carrier molecules bring specific amino acids to add to the growing protein chain in the correct order, matching the template.', 'When the chain is complete it folds into a unique shape, which lets it do its job: as an enzyme, a hormone or structural protein such as collagen.']],
      ],
    },
    'Mutations': {
      more: [
        ['In more depth (separate biology)', ['Mutations occur continuously; most do not alter the protein, or only slightly, so its appearance or function isn’t changed.', 'A few mutations code for an altered protein with a different shape: an enzyme may no longer fit its substrate, or a structural protein may lose its strength.', 'Not all parts of DNA code for proteins; non-coding parts can switch genes on and off, so variations in them may affect how genes are expressed.']],
      ],
    },
    'Genetic inheritance': {
      more: [
        ['Key terms', ['<b>Gamete:</b> a sex cell (sperm or egg) with half the chromosomes.', '<b>Chromosome:</b> a long DNA molecule carrying many genes.', '<b>Allele:</b> a different form of the same gene.', '<b>Dominant:</b> an allele that is always expressed, even if only one copy is present.', '<b>Recessive:</b> an allele that is only expressed if two copies are present.', '<b>Homozygous:</b> both alleles the same (AA or aa).', '<b>Heterozygous:</b> two different alleles (Aa).', '<b>Genotype:</b> the combination of alleles.', '<b>Phenotype:</b> the characteristic shown, resulting from the genotype and its interaction with the environment.']],
        ['In more depth', ['Some characteristics are controlled by a single gene, such as fur colour in mice and red-green colour blindness in humans.', 'Most characteristics are the result of multiple genes interacting, rather than a single gene.']],
      ],
    },
    'Punnett squares': {
      more: [
        ['Worked example', ['Two heterozygous parents (Bb × Bb) for brown eyes (B dominant to blue b).', 'Gametes: B or b from each parent. Offspring: BB, Bb, Bb, bb.', 'Ratio 3 brown : 1 blue; probability of blue eyes = 1/4 = 25% = 0.25.', 'Each pregnancy is independent: the ratio is a probability, not a guarantee of how many children of each type.']],
        ['Common mistakes', ['Forgetting to show the gametes separately (they earn a mark).', 'Giving the ratio when the question asks for a percentage or probability.']],
      ],
    },
    'Inherited disorders': {
      more: [
        ['In more depth', ['Polydactyly (extra fingers or toes) is caused by a dominant allele; one affected parent can pass it on.', 'Cystic fibrosis (a disorder of cell membranes) is caused by a recessive allele; both parents must carry it.', 'Embryo screening (for example in IVF) and gene therapy may help with inherited disorders.', 'Screening raises economic, social and ethical issues: cost, the risk of miscarriage from tests, and concerns about discarding embryos or “designer babies”.']],
      ],
    },
    'Sex determination': {
      more: [
        ['In more depth', ['Ordinary human body cells contain 23 pairs of chromosomes; 22 pairs control characteristics only, and one pair carries the genes that determine sex.', 'Females: XX. Males: XY.', 'A Punnett square of XX × XY gives a 1 : 1 ratio, so the probability of a boy or girl is 50% each time.']],
      ],
    },
    'Variation': {
      more: [
        ['In more depth', ['Differences in the characteristics of individuals in a population are called variation; it may be due to genes (inherited), the environment, or a combination.', 'There is usually extensive genetic variation within a population of a species.', 'All variants arise from mutations; most have no effect on the phenotype, some influence it, and very few determine it.', 'Mutations happen continuously; very rarely a mutation leads to a new phenotype, and if it is suited to an environmental change it can lead to relatively rapid change in the species.']],
      ],
    },
    'Evolution by natural selection': {
      more: [
        ['In more depth', ['Evolution is a change in the inherited characteristics of a population over time through natural selection, which may result in the formation of a new species.', 'Steps: variation exists from mutations → there is competition for resources, predators or disease → individuals with characteristics best suited to the environment are more likely to survive and breed → they pass on their alleles → over many generations these alleles become more common.', 'The theory of evolution by natural selection states that all species of living things have evolved from simple life forms that first developed more than three billion years ago.']],
        ['Common mistakes', ['Saying organisms “adapt” or “choose” to change during their lifetime: the variation was already there from mutation.', 'Leaving out “pass on their alleles to offspring”.']],
      ],
    },
    'Selective breeding': {
      more: [
        ['In more depth', ['Selective (artificial) breeding is the process by which humans breed plants and animals for particular genetic characteristics.', 'Choose parents with the desired characteristic, breed them, choose the best offspring and breed them, and repeat over many generations until all offspring show it.', 'Characteristics chosen include disease resistance in crops, more meat or milk, gentle nature in domestic dogs, and large or unusual flowers.', 'Risk: inbreeding reduces the gene pool, making some breeds prone to disease or inherited defects, and less able to cope with new diseases.']],
      ],
    },
    'Genetic engineering': {
      more: [
        ['In more depth', ['Genetic engineering modifies the genome of an organism by introducing a gene from another organism to give a desired characteristic.', 'Plant crops have been engineered to be resistant to diseases or to produce bigger, better fruits; bacteria have been engineered to produce human insulin to treat diabetes.', '(HT) Enzymes are used to cut out the required gene; it is inserted into a vector, usually a bacterial plasmid or a virus; the vector inserts the gene into the required cells; genes are transferred to animal, plant or microorganism cells at an early stage so they develop with the characteristic.', 'Concerns: possible effects of GM crops on populations of wild flowers and insects, and uncertainty about long-term effects on human health. Benefits: higher yields, less pesticide use, possible treatment of inherited disorders by gene therapy.']],
      ],
    },
    'Cloning': {
      more: [
        ['In more depth (separate biology)', ['Tissue culture: using small groups of cells from part of a plant to grow identical new plants; important for preserving rare plant species and commercially in nurseries.', 'Cuttings: an older but simple method used by gardeners to produce many identical new plants from a parent plant.', 'Embryo transplants: splitting apart cells from a developing animal embryo before they become specialised, then transplanting the identical embryos into host mothers.', 'Adult cell cloning: the nucleus is removed from an unfertilised egg cell; the nucleus from an adult body cell, such as a skin cell, is inserted; an electric shock stimulates the egg cell to divide to form an embryo, which is inserted into the womb of an adult female (Dolly the sheep, 1996).', 'Issues: reduced genetic variation; cloned animals may age faster; ethical concerns about cloning humans.']],
      ],
    },
    'Darwin and Wallace': {
      more: [
        ['In more depth (separate biology)', ['Charles Darwin, as a result of observations on a round-the-world expedition (including the Galápagos), backed by years of experimentation and discussion, and linked to developing knowledge of geology and fossils, proposed the theory of evolution by natural selection (On the Origin of Species, 1859).', 'The theory was only gradually accepted because it challenged the idea that God made all animals and plants; there was insufficient evidence at the time; and the mechanism of inheritance and variation was not known until 50 years later.', 'Jean-Baptiste Lamarck proposed that changes acquired in an organism’s lifetime are inherited; we now know this is not usually the case.', 'Alfred Russel Wallace independently proposed the theory of evolution by natural selection, published joint writings with Darwin in 1858, and worked worldwide gathering evidence, especially on warning colouration in animals and speciation.']],
      ],
    },
    'Speciation': {
      more: [
        ['In more depth (separate biology)', ['A new species forms when populations become so different that they can no longer interbreed to produce fertile offspring.', 'Usually populations are separated (isolated), for example by a mountain range or sea; different conditions act on each, and natural selection favours different alleles; over time they become different species.']],
      ],
    },
    'Understanding of genetics': {
      more: [
        ['In more depth (separate biology)', ['In the mid-19th century Gregor Mendel carried out breeding experiments on pea plants; he proposed that inheritance of each characteristic is determined by “units” passed on unchanged.', 'In the late 19th century, behaviour of chromosomes during cell division was observed; in the early 20th century it was observed that chromosomes and Mendel’s units behaved in similar ways, leading to the idea that the units, now called genes, were located on chromosomes.', 'In the mid-20th century the structure of DNA was determined and the mechanism of gene function worked out.', 'Mendel’s work wasn’t recognised in his lifetime partly because he worked alone, published in an obscure journal, and nobody knew about genes or chromosomes.']],
      ],
    },
    'Fossils': {
      more: [
        ['In more depth', ['Fossils are the remains of organisms from millions of years ago, found in rocks.', 'They form from parts that don’t decay because conditions needed for decay are absent; when parts are replaced by minerals as they decay; or as preserved traces such as footprints, burrows and rootlet traces.', 'Many early forms of life were soft-bodied, leaving few traces, and many fossils have been destroyed by geological activity, so the fossil record is incomplete; we can’t be certain how life began.', 'Fossils show how much or how little organisms have changed as life developed.']],
      ],
    },
    'Extinction': {
      more: [
        ['In more depth', ['Extinctions are caused by new predators, new diseases, more successful competitors, changes to the environment over geological time, and single catastrophic events (such as an asteroid collision or massive volcanic eruptions).']],
      ],
    },
    'Antibiotic-resistant bacteria': {
      more: [
        ['In more depth', ['Bacteria evolve rapidly because they reproduce at a fast rate.', 'Mutations produce new strains; some may be resistant to antibiotics, so they are not killed. Resistant bacteria survive and reproduce, so the population of the resistant strain rises; it spreads because people are not immune and there is no effective treatment.', 'MRSA is resistant to many antibiotics.', 'To reduce resistance: doctors shouldn’t prescribe antibiotics inappropriately (for viral or non-serious infections); patients should complete the course so all bacteria are killed; agricultural use should be restricted.', 'The development of new antibiotics is costly and slow, so it is unlikely to keep up with new resistant strains.']],
      ],
    },
    'Classification': {
      more: [
        ['In more depth', ['Linnaeus classified living things into kingdom, phylum, class, order, family, genus and species, based on structure and characteristics; organisms are named by the binomial system of genus and species (Homo sapiens).', 'As evidence of internal structures improved with microscopes and biochemical processes became better understood, new models of classification were proposed.', 'Carl Woese proposed the three-domain system: Archaea (primitive bacteria, often in extreme environments), Bacteria (true bacteria) and Eukaryota (protists, fungi, plants and animals).', 'Evolutionary trees show how scientists believe organisms are related, using current classification data for living organisms and fossil data for extinct organisms.']],
      ],
    },
  });
  /* ============ 4.7 Ecology ============ */
  add('beco', {
    'Communities': {
      more: [
        ['Key terms', ['<b>Habitat:</b> the place where an organism lives.', '<b>Population:</b> all the organisms of one species living in a habitat.', '<b>Community:</b> the populations of different species living in a habitat.', '<b>Ecosystem:</b> the interaction of a community of living organisms (biotic) with the non-living (abiotic) parts of their environment.', '<b>Interdependence:</b> species depend on each other for food, shelter, pollination, seed dispersal and so on; removing one species can affect the whole community.', '<b>Stable community:</b> one where all the species and environmental factors are in balance, so population sizes stay fairly constant.']],
        ['In more depth', ['To survive and reproduce, organisms need resources: plants compete for light, space, water and mineral ions; animals compete for food, mates and territory.']],
      ],
    },
    'Abiotic factors': {
      more: [
        ['In more depth', ['Abiotic (non-living) factors that affect communities: light intensity, temperature, moisture levels, soil pH and mineral content, wind intensity and direction, carbon dioxide levels for plants, and oxygen levels for aquatic animals.', 'A change in an abiotic factor can change the distribution and size of populations, for example fewer plants where light is low.']],
      ],
    },
    'Biotic factors': {
      more: [
        ['In more depth', ['Biotic (living) factors: availability of food, new predators arriving, new pathogens, and one species outcompeting another so the numbers are no longer sufficient to breed.', 'Predator–prey cycles: as prey numbers rise, predators have more food and increase; more predators eat more prey, so prey fall; then predators fall. The predator peak lags behind the prey peak.']],
      ],
    },
    'Adaptations': {
      more: [
        ['In more depth', ['Organisms have features (adaptations) that let them survive in the conditions where they normally live.', 'Structural: body shape and features (for example a camel’s large feet, thick fur in cold climates, small surface area to volume ratio).', 'Behavioural: the way an organism behaves (for example migration, hibernation, being active at night in deserts).', 'Functional: processes such as reproduction and metabolism (for example producing concentrated urine to save water).', 'Extremophiles live in extreme environments: high temperature, pressure or salt concentration (for example bacteria in deep-sea vents).']],
      ],
    },
    'Food chains': {
      more: [
        ['In more depth', ['Feeding relationships are represented by food chains; all chains begin with a producer that synthesises molecules, usually a green plant or alga making glucose by photosynthesis.', 'Producers are eaten by primary consumers, which may be eaten by secondary consumers, then tertiary consumers. Consumers that kill and eat other animals are predators; those eaten are prey.', 'Arrows show the direction of energy (biomass) transfer: “is eaten by”.']],
      ],
    },
    'Sampling organisms': {
      more: [
        ['In more depth', ['Quadrats estimate the population size of a species: place quadrats randomly (using random coordinates), count the organisms in each, find the mean per quadrat, and scale up to the area.', 'Transects show how distribution changes along a line, for example from the edge of a field into woodland: place quadrats at regular intervals along a tape and record organisms and abiotic factors.', 'Required practical: measure the population size of a common species in a habitat, and use a transect to investigate the effect of a factor on distribution.']],
        ['Worked example', ['10 quadrats of 0.25 m² contain 3, 5, 2, 4, 6, 3, 2, 5, 4, 6 daisies. Mean = 40 ÷ 10 = 4 per 0.25 m² = 16 per m².', 'A field of 1200 m² has about 16 × 1200 = 19 200 daisies.']],
        ['Common mistakes', ['Placing quadrats where there are lots of plants: they must be random to avoid bias.']],
      ],
    },
    'The carbon cycle': {
      more: [
        ['In more depth', ['Many different materials cycle through the abiotic and biotic components of an ecosystem.', 'Carbon dioxide is removed from the air by photosynthesis in green plants and algae; carbon becomes part of carbohydrates, fats and proteins.', 'Feeding passes carbon through food chains.', 'Respiration by plants, animals and decomposers returns carbon dioxide to the air.', 'Decomposers (bacteria and fungi) break down dead organisms and waste, releasing carbon dioxide and returning mineral ions to the soil.', 'Combustion of fossil fuels and wood releases carbon dioxide; fossil fuels formed from organisms that didn’t decay.']],
      ],
    },
    'The water cycle': {
      more: [
        ['In more depth', ['Water evaporates from the sea and land and transpires from plants; it condenses into clouds and falls as precipitation, providing fresh water for plants and animals on land before draining into the sea.', 'Animals take in water by drinking and eating, and return it by breathing out, sweating and excreting.']],
      ],
    },
    'Decomposition': {
      more: [
        ['In more depth (separate biology)', ['Temperature, water and availability of oxygen affect the rate of decay of biological material.', 'Gardeners and farmers try to provide optimum conditions for rapid decay of waste biological material; compost is used as a natural fertiliser.', 'Anaerobic decay produces methane gas; biogas generators can be used to produce methane as a fuel.', 'Required practical: investigate the effect of temperature on the rate of decay of fresh milk by measuring pH change (lipase breaks fats into fatty acids, lowering pH).']],
        ['Worked example', ['The pH of milk falls from 8.0 to 6.0 in 4 hours. Rate = change in pH ÷ time = 2.0 ÷ 4 = 0.5 pH units per hour.']],
      ],
    },
    'Biodiversity': {
      more: [
        ['In more depth', ['Biodiversity is the variety of all the different species of organisms on Earth, or within an ecosystem.', 'A great biodiversity ensures the stability of ecosystems by reducing the dependence of one species on another for food, shelter and maintaining the physical environment.', 'The future of the human species on Earth relies on us maintaining a good level of biodiversity; many human activities are reducing it and only recently have measures been taken to try to stop this.']],
      ],
    },
    'Waste management and pollution': {
      more: [
        ['In more depth', ['Rapid growth in the human population and an increase in the standard of living mean more resources are used and more waste is produced.', 'Unless waste and chemical materials are properly handled, more pollution will be caused.', 'Water: sewage, fertiliser or toxic chemicals. Air: smoke and acidic gases (acid rain). Land: landfill and toxic chemicals.', 'Pollution kills plants and animals, reducing biodiversity.']],
      ],
    },
    'Land use and deforestation': {
      more: [
        ['In more depth', ['Humans reduce the land available for other animals and plants by building, quarrying, farming and dumping waste.', 'Peat bogs are destroyed to produce garden compost; this reduces the area of this habitat and the variety of species, and decay or burning of the peat releases carbon dioxide.', 'Large-scale deforestation in tropical areas provides land for cattle and rice fields, and for growing crops for biofuels; it reduces biodiversity and the removal of carbon dioxide by photosynthesis.']],
      ],
    },
    'Global warming': {
      more: [
        ['In more depth', ['Levels of carbon dioxide and methane in the atmosphere are increasing, contributing to global warming.', 'Biological consequences: loss of habitat when low-lying areas flood; changes in the distribution of species as temperature or rainfall change; changes to migration patterns.', 'Scientists use peer-reviewed evidence; uncertainties exist, but the overall conclusion is strongly supported.']],
      ],
    },
    'Maintaining biodiversity': {
      more: [
        ['In more depth', ['Breeding programmes for endangered species.', 'Protection and regeneration of rare habitats.', 'Reintroduction of field margins and hedgerows in agricultural areas where farmers grow only one type of crop.', 'Reducing deforestation and carbon dioxide emissions by some governments.', 'Recycling resources rather than dumping waste in landfill.', 'These measures can conflict with the interests of farmers, landowners or economies, so evaluating them means weighing up benefits and costs.']],
      ],
    },
    'Trophic levels': {
      more: [
        ['In more depth (separate biology)', ['Trophic levels are numbered by the number of steps from the start of the food chain.', 'Level 1: producers (plants and algae make their own food by photosynthesis). Level 2: herbivores (primary consumers). Level 3: carnivores that eat herbivores (secondary consumers). Level 4: carnivores that eat other carnivores (tertiary consumers). Apex predators have no predators.', 'Decomposers break down dead plant and animal matter by secreting enzymes into the environment; small soluble food molecules then diffuse into the microorganism.']],
      ],
    },
    'Pyramids of biomass': {
      more: [
        ['In more depth (separate biology)', ['Pyramids of biomass show the relative amount of biomass in each trophic level; they are almost always pyramid shaped.', 'Draw bars to scale with producers at the bottom.']],
      ],
    },
    'Transfer of biomass': {
      more: [
        ['In more depth (separate biology)', ['Producers transfer about 1% of the incident light energy for photosynthesis.', 'Only about 10% of the biomass from each trophic level is transferred to the level above it.', 'Losses: not all ingested material is absorbed, some is egested as faeces; some absorbed material is lost as waste (carbon dioxide and water from respiration, water and urea in urine); large amounts of glucose are used in respiration.']],
        ['Worked example (separate biology)', ['Efficiency = biomass transferred to the next level ÷ biomass available at the previous level × 100.', 'Grass 10 000 kg → rabbits 950 kg: 950 ÷ 10 000 × 100 = 9.5%.']],
      ],
    },
    'Food security': {
      more: [
        ['In more depth (separate biology)', ['Food security is having enough food to feed a population.', 'Threats: increasing birth rate; changing diets in developed countries mean scarce food resources are transported around the world; new pests and pathogens; environmental changes such as famine from droughts; the cost of agricultural inputs; conflicts in parts of the world affecting the availability of water or food.']],
      ],
    },
    'Farming techniques': {
      more: [
        ['In more depth (separate biology)', ['The efficiency of food production can be improved by restricting energy transfer from food animals to the environment: limiting their movement and controlling the temperature of their surroundings.', 'Some animals are fed high-protein foods to increase growth.', 'Some people have ethical objections to these intensive methods (animal welfare, disease spread, antibiotic overuse).']],
      ],
    },
    'Sustainable fisheries': {
      more: [
        ['In more depth (separate biology)', ['Fish stocks in the oceans are declining; it is important to maintain them at a level where breeding continues, or certain species may disappear altogether in some areas.', 'Control of net size (so young fish escape and can breed) and the introduction of fishing quotas play important roles in conservation of fish stocks.']],
      ],
    },
    'Biotechnology and food': {
      more: [
        ['In more depth (separate biology)', ['Modern biotechnology techniques enable large quantities of microorganisms to be cultured for food.', 'The fungus Fusarium is used to produce mycoprotein, a protein-rich food suitable for vegetarians. It is grown on glucose syrup in aerobic conditions in large vessels (fermenters), and the biomass is harvested and purified.', 'Genetically modified bacteria produce human insulin; once purified it is used to treat people with diabetes.', 'GM crops could provide more food or food with an improved nutritional value, such as golden rice (with extra vitamin A).']],
      ],
    },
  });

  /* ============ Required practicals and exam skills ============ */
  add('brp', {
    'Microscopy': { more: [['Method and tips', ['Place the slide on the stage; start with the lowest-power objective; focus with the coarse knob, then switch to higher power and use the fine focus.', 'Stain (for example iodine for onion cells, methylene blue for cheek cells) makes structures visible.', 'Draw with a sharp pencil, clear unbroken lines, no shading, label lines with a ruler, and include the magnification.', 'Calculate real size using a scale bar or eyepiece graticule.']]] },
    'Microbiology: antibiotics': { more: [['Method and tips', ['Spread bacteria evenly on agar using aseptic technique; place discs soaked in different antibiotics (or antiseptics) and a control disc; incubate at 25 °C; measure the clear zone diameter and calculate area with πr².', 'Control variables: same volume of bacteria, same size discs, same incubation time and temperature.']]] },
    'Osmosis': { more: [['Method and tips', ['Cut potato cylinders of equal length with a cork borer; blot dry and weigh; place in sugar or salt solutions of different concentrations for the same time (e.g. 24 hours); blot and reweigh; calculate % change in mass.', 'Plot % change against concentration; the x-intercept estimates the concentration of the potato cells.', 'Errors: not blotting consistently; uneven drying; inaccurate cutting.']]] },
    'Food tests practical': { more: [['Method and tips', ['Grind food with water and filter. Benedict’s (heated in a water bath, brick red = reducing sugar); iodine (blue-black = starch); biuret (purple = protein); ethanol emulsion or Sudan III (lipids).', 'Safety: eye protection; ethanol is flammable; Benedict’s is an irritant.']]] },
    'Enzymes: effect of pH': { more: [['Method and tips', ['Put drops of iodine on a spotting tile; mix amylase, buffer solution and starch in a water bath at a constant temperature; every 30 seconds put a drop of the mixture onto iodine; record the time when iodine stays orange-brown.', 'Repeat at different pH values; calculate rate = 1000 ÷ time.', 'Controls: same concentrations and volumes, same temperature.']]] },
    'Photosynthesis: light intensity': { more: [['Method and tips', ['Pondweed in a test tube of sodium hydrogencarbonate solution; lamp at set distances; count bubbles or collect gas in a measuring cylinder or gas syringe in a set time.', 'Control temperature with a heat shield or water bath, and use the same pondweed. Remember light intensity ∝ 1/d² (HT).']]] },
    'Reaction time': { more: [['Method and tips', ['Ruler drop test: one person drops a ruler, the other catches it; the distance fallen gives the reaction time from a conversion table. Repeat with the same hand; investigate caffeine, practice or distraction.', 'Controls: same hand, same starting position, same person dropping; repeat and calculate a mean.']]] },
    'Plant responses': { more: [['Method and tips', ['Germinate cress or bean seedlings; place under light from one side (or in the dark, or with a clinostat for gravity); measure the angle or length of growth over several days.', 'Controls: same number of seeds, same water, same temperature.']]] },
    'Field investigations': { more: [['Method and tips', ['Random quadrats to estimate population size; a transect to see how distribution changes with an abiotic factor (light meter, soil pH, moisture).', 'Use enough quadrats for a reliable mean.']]] },
    'Decay': { more: [['Method and tips', ['Milk, lipase and sodium carbonate solution with phenolphthalein indicator (pink in alkali) in water baths at different temperatures; time how long it takes for the pink to disappear as fatty acids lower the pH.', 'Or use a pH probe; calculate the rate as 1000 ÷ time.']]] },
  });
  add('bsk', {
    'Command words': { more: [['Common mistakes', ['“Describe” needs what happens (including data trends with numbers); “explain” needs why (use “because”).', '“Evaluate” needs points for and against, then a judgement; “compare” needs both similarities and differences in the same sentence.']]] },
    'Six-mark answers': { more: [['How to score well', ['Plan the logical sequence; use precise key terms; link each point to the next.', 'For “evaluate” questions give both sides and a conclusion; for practical method questions include equipment, steps, controls and how to make results valid and repeatable.']]] },
    'Maths skills': { more: [['Key skills', ['Percentages and percentage change; ratios such as SA:V; means; standard form; magnification; πr²; rate = change ÷ time; tangents to curves to find a rate at an instant; significant figures.']]] },
    'Working scientifically': { more: [['Key terms', ['<b>Independent variable:</b> the one you change. <b>Dependent variable:</b> the one you measure. <b>Control variables:</b> kept the same.', '<b>Repeatable:</b> the same person gets similar results using the same method. <b>Reproducible:</b> others get similar results using a different method or equipment.', '<b>Valid:</b> the investigation answers the question, with only the IV affecting the DV.', '<b>Accuracy:</b> close to the true value. <b>Precision:</b> results close together.', '<b>Anomaly:</b> a result that doesn’t fit the pattern; exclude it from the mean and suggest why it happened.']]] },
  });
})();
