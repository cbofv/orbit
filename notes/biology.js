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
})();
