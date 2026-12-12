/* Orbit: hand-written flashcards for Biology (AQA 8461).
   Every subtopic has its own multiple-choice questions. The three wrong answers are written for
   each question: believable mistakes of the same kind and length as the right answer. The last
   item is the reason, shown after answering. See README.md, "How the flashcards are written". */
(function () {
  /* Q(topic, { subtopic: [[question, right answer, wrong, wrong, wrong, why], …] }) */
  const Q = (topic, subs) => (window.ORBIT_NOTES = window.ORBIT_NOTES || []).push({ topic, notes: Object.fromEntries(Object.entries(subs).map(([k, v]) => [k, { quiz: v }])) });
  Q('bcell', {
    'Eukaryotic and prokaryotic cells': [
      ['What is the key difference between a eukaryotic and a prokaryotic cell?', 'Eukaryotic cells have a nucleus; prokaryotic cells do not', 'Eukaryotic cells have a cell wall; prokaryotic cells do not', 'Eukaryotic cells have DNA; prokaryotic cells do not', 'Eukaryotic cells have ribosomes; prokaryotic cells do not', 'Both have DNA, ribosomes and (in bacteria and plants) a cell wall. Only eukaryotes enclose their DNA in a nucleus.'],
      ['Where is the main genetic material found in a bacterial cell?', 'A single loop of DNA free in the cytoplasm', 'Chromosomes enclosed in a nucleus', 'Rings of DNA inside the mitochondria', 'Strands of DNA attached to the cell wall', 'Bacteria have no nucleus, so their DNA is a single loop in the cytoplasm, plus plasmids.'],
      ['What are plasmids?', 'Small rings of DNA found in bacteria', 'Structures that bacteria use to swim', 'Organelles where bacteria respire', 'The outer layer of a bacterial cell wall', 'Plasmids often carry extra genes such as antibiotic resistance.'],
      ['Which of these cells is prokaryotic?', 'A bacterium', 'A yeast cell', 'A red blood cell', 'A palisade cell', 'Yeast is a fungus, so it is eukaryotic. Only bacteria (and archaea) are prokaryotic.'],
      ['What is the typical size of a bacterial cell?', '1–10 µm', '10–100 µm', '0.1–1 mm', '1–10 nm', 'Animal and plant cells are about 10–100 µm, roughly one order of magnitude bigger.'],
      ['A plant cell is 100 µm long and a bacterium is 1 µm long. How many orders of magnitude bigger is the plant cell?', '2', '100', '1', '10', 'Each order of magnitude is ×10. 100 = 10², so 2 orders of magnitude.'],
      ['What is the bacterial cell wall made of?', 'A substance that is not cellulose', 'Cellulose, the same as in plants', 'Chitin, the same as in fungi', 'Lignin, the same as in xylem', 'Bacteria have a cell wall, but it is not made of cellulose.'],
      ['What is a flagellum used for?', 'Movement', 'Storing extra DNA', 'Releasing energy', 'Making proteins', 'Some bacteria have a whip-like flagellum that rotates to move them.']
    ],
    'Animal and plant cells': [
      ['Where does aerobic respiration happen?', 'Mitochondria', 'Ribosomes', 'Chloroplasts', 'Nucleus', 'Mitochondria release energy by aerobic respiration.'],
      ['Where are proteins made in a cell?', 'Ribosomes', 'Mitochondria', 'Nucleus', 'Vacuole', 'Ribosomes join amino acids into proteins. The nucleus holds the instructions, not the factory.'],
      ['What is the function of the cell membrane?', 'Controls what enters and leaves the cell', 'Strengthens and supports the cell', 'Contains the genetic material', 'Is where most reactions happen', 'Strengthening is the cell wall’s job; the membrane is partially permeable.'],
      ['What is the cell wall in a plant cell made of?', 'Cellulose', 'Chitin', 'Starch', 'Glycogen', 'Starch and glycogen are storage carbohydrates; chitin is in fungal walls.'],
      ['Where do most of the chemical reactions in a cell take place?', 'Cytoplasm', 'Nucleus', 'Cell membrane', 'Vacuole', 'Enzymes in the cytoplasm control most reactions.'],
      ['What does the permanent vacuole contain?', 'Cell sap', 'Chlorophyll', 'Cytoplasm', 'Genetic material', 'Cell sap (water, sugars and salts) keeps the cell turgid.'],
      ['Which three structures are found in plant cells but not animal cells?', 'Cell wall, permanent vacuole, chloroplasts', 'Cell wall, nucleus, chloroplasts', 'Cell membrane, vacuole, chloroplasts', 'Cell wall, mitochondria, ribosomes', 'Animal cells have a nucleus, membrane, mitochondria and ribosomes too.'],
      ['Why do root hair cells have no chloroplasts?', 'They are underground and receive no light', 'They need a large surface area instead', 'They are dead cells with no organelles', 'Chloroplasts would block water uptake', 'With no light there is no photosynthesis, so chloroplasts would be useless.'],
      ['What does chlorophyll do?', 'Absorbs light for photosynthesis', 'Releases energy from glucose', 'Controls what enters the cell', 'Stores sugars as starch', 'Chlorophyll in the chloroplasts absorbs light energy.']
    ],
    'Cell specialisation': [
      ['Why does a sperm cell have many mitochondria?', 'To release energy for swimming', 'To digest through the egg membrane', 'To carry half the genetic information', 'To store food for the embryo', 'Swimming needs energy from respiration in mitochondria. The acrosome does the digesting.'],
      ['What is the acrosome of a sperm cell for?', 'It holds enzymes to digest into the egg', 'It releases energy for swimming', 'It carries the genetic material', 'It helps the sperm swim faster', 'Enzymes in the acrosome break down the egg’s outer layer.'],
      ['How is a root hair cell adapted to absorb water?', 'A long projection gives a large surface area', 'Many chloroplasts make sugar for energy', 'A thick wall stops water leaking out', 'Hollow tubes carry water up the plant', 'More surface area means more water and mineral ions can be absorbed.'],
      ['Why does a root hair cell have many mitochondria?', 'To release energy for active transport of mineral ions', 'To release energy for the osmosis of water into the cell', 'To make glucose by photosynthesis in the root', 'To make lignin to strengthen the cell wall', 'Osmosis is passive; active transport of mineral ions needs energy.'],
      ['What does the myelin sheath on a nerve cell do?', 'Insulates the axon and speeds up impulses', 'Connects the neurone to many other cells', 'Releases energy for the impulse', 'Detects the stimulus', 'Dendrites make connections; myelin insulates.'],
      ['Which statement about xylem cells is correct?', 'They are dead, hollow tubes strengthened by lignin', 'They are living cells joined by sieve plates', 'They carry dissolved sugars up and down the plant', 'They have companion cells to supply energy', 'Sieve plates, companion cells and sugar transport all describe phloem.'],
      ['What do phloem cells carry?', 'Dissolved sugars', 'Water and mineral ions', 'Oxygen and carbon dioxide', 'Water only', 'Phloem moves sugars (translocation); xylem carries water and minerals.'],
      ['Why does a muscle cell contain many mitochondria?', 'Contraction needs a lot of energy', 'To store glycogen for later', 'To make the protein filaments', 'To carry oxygen to the cell', 'Protein filaments slide to contract, using energy from respiration.']
    ],
    'Cell differentiation': [
      ['What is differentiation?', 'When a cell becomes specialised for a particular job', 'When a cell divides into two identical cells', 'When a cell copies its DNA before dividing', 'When a cell takes in water by osmosis', 'As it differentiates, a cell gains the sub-cellular structures it needs for its function.'],
      ['When do most animal cells differentiate?', 'At an early stage of development', 'Throughout the animal’s life', 'Only after birth', 'Only when the body is damaged', 'Most animal cells lose the ability to differentiate early on.'],
      ['In mature animals, what is cell division mainly used for?', 'Repair and replacement', 'Growth in height', 'Making new types of cell', 'Producing gametes only', 'E.g. replacing skin cells and blood cells.'],
      ['Where are meristems found in a plant?', 'The tips of roots and shoots', 'Inside the leaves', 'In the xylem and phloem', 'In the flowers only', 'Meristem cells at the tips divide and can form any type of plant cell.'],
      ['Why can a plant grow again from a cutting?', 'Many plant cells keep the ability to differentiate', 'Plant cells never become specialised', 'Plants can make new cells by meiosis', 'The cutting already contains every organ', 'Plants keep this ability throughout life, unlike most animal cells.']
    ],
    'Microscopy and magnification': [
      ['What is the magnification equation?', 'Magnification = image size ÷ real size', 'Magnification = real size ÷ image size', 'Magnification = image size × real size', 'Magnification = real size − image size', 'Rearranged: real size = image size ÷ magnification.'],
      ['What is meant by resolution?', 'The ability to tell apart two points close together', 'How many times bigger the image is than the object', 'The size of the smallest object in the image', 'How bright and clear the image appears', 'Higher resolution shows more detail. Magnification is about size.'],
      ['Why can an electron microscope see ribosomes when a light microscope cannot?', 'It has a much higher resolution', 'It uses coloured stains', 'It can view living cells', 'It has a brighter light source', 'Ribosomes are too small to resolve with light (about 200 nm limit).'],
      ['An image of a cell is 5 mm long. The real cell is 50 µm. What is the magnification?', '×100', '×10', '×1000', '×250', '5 mm = 5000 µm. 5000 ÷ 50 = 100.'],
      ['How many micrometres are there in 1 millimetre?', '1000', '100', '10', '1 000 000', '1 mm = 1000 µm; 1 µm = 1000 nm.'],
      ['Which can be seen with a light microscope?', 'Nucleus', 'Ribosomes', 'Plasmids', 'Detail inside mitochondria', 'Light microscopes show cells, nuclei and chloroplasts; the rest need an electron microscope.'],
      ['What is the maximum magnification of a light microscope, roughly?', '×2000', '×200', '×20 000', '×2 000 000', 'Electron microscopes go up to about ×2 000 000.'],
      ['Before dividing image size by real size, what must you do?', 'Convert both to the same unit', 'Square both numbers', 'Convert both to metres only', 'Round both to 1 significant figure', 'Magnification has no units, so the units must match and cancel.']
    ],
    'Culturing microorganisms': [
      ['How do bacteria reproduce?', 'Binary fission', 'Meiosis', 'Fertilisation', 'Spore formation', 'Binary fission is simple cell division, as often as every 20 minutes.'],
      ['Why is the inoculating loop passed through a Bunsen flame?', 'To kill microorganisms on it', 'To warm the agar before use', 'To speed up bacterial growth', 'To melt any agar left on it', 'Sterilising the loop is part of aseptic technique.'],
      ['Why is the Petri dish lid taped at a few points, not sealed all round?', 'So oxygen gets in and anaerobic pathogens don’t grow', 'So the bacteria can escape safely', 'So the lid can be lifted to check growth', 'So carbon dioxide can build up inside', 'A sealed dish could let harmful anaerobic bacteria grow.'],
      ['Why are cultures incubated at no more than 25 °C in schools?', 'To reduce the risk of growing human pathogens', 'Because bacteria die above 25 °C', 'To make the bacteria grow as fast as possible', 'Because agar melts above 25 °C', 'Human pathogens grow best near body temperature, 37 °C.'],
      ['Why are Petri dishes stored upside down?', 'So condensation doesn’t drip onto the agar', 'So the bacteria grow towards the light', 'So oxygen can reach the bacteria', 'So the agar doesn’t dry out', 'Drips would disturb the colonies.'],
      ['A bacterium divides every 20 minutes. How many bacteria will there be after 2 hours, starting from one?', '64', '12', '6', '128', '2 hours = 6 divisions. 2⁶ = 64.'],
      ['What is aseptic technique?', 'Methods that stop unwanted microbes contaminating a culture', 'Methods that kill every bacterium in a culture once grown', 'Growing bacteria in a sealed dish with no oxygen', 'Adding antibiotics to the agar to control growth', 'E.g. sterilising equipment and keeping the lid on.'],
      ['How are Petri dishes and agar sterilised before use?', 'Heating in an autoclave', 'Rinsing with cold water', 'Adding antibiotics', 'Leaving them in sunlight', 'An autoclave uses high-pressure steam to kill microbes.']
    ],
    'Chromosomes': [
      ['What is a gene?', 'A section of DNA that codes for a protein', 'A long coiled molecule of DNA', 'A pair of chromosomes', 'A different version of a characteristic', 'A chromosome is the whole coiled molecule; a gene is one section of it.'],
      ['How many chromosomes are in a human body cell?', '46', '23', '92', '44', '46 chromosomes in 23 pairs.'],
      ['How many chromosomes are in a human egg cell?', '23', '46', '22', '12', 'Gametes have one chromosome from each pair.'],
      ['What are alleles?', 'Different versions of the same gene', 'The two chromosomes in a pair', 'Sections of DNA that don’t code for anything', 'Genes found on the sex chromosomes', 'E.g. the allele for brown eyes and the allele for blue eyes.'],
      ['Which sex chromosomes does a male have?', 'XY', 'XX', 'YY', 'X only', 'Females are XX; the Y comes from the father.'],
      ['Why do body cells have chromosomes in pairs?', 'One of each pair comes from each parent', 'The second copy is a spare in case of damage', 'Cells copy every chromosome before birth', 'One is for growth and one is for repair', 'Each parent’s gamete gives one chromosome of each pair.']
    ],
    'Mitosis and the cell cycle': [
      ['What happens in the first stage of the cell cycle?', 'The cell grows and copies its DNA', 'The nucleus divides', 'The cytoplasm divides', 'The chromosomes are pulled apart', 'It also makes more ribosomes and mitochondria.'],
      ['What happens during cytokinesis?', 'The cytoplasm and cell membrane divide', 'The DNA is copied', 'The chromosomes line up in the middle', 'The nucleus divides', 'Cytokinesis is the final stage, giving two cells.'],
      ['What does mitosis produce?', 'Two genetically identical cells', 'Four genetically different cells', 'Two cells with half the chromosomes', 'Four identical gametes', 'Four different cells with half the chromosomes is meiosis.'],
      ['Which is NOT a use of mitosis?', 'Producing gametes', 'Growth', 'Repairing damaged tissue', 'Asexual reproduction', 'Gametes are made by meiosis.'],
      ['Why must DNA be copied before a cell divides?', 'So each new cell gets a full set of chromosomes', 'So the cell has enough DNA to grow larger', 'So the cell can make more proteins first', 'So any mutations in the DNA can be removed', 'Each chromosome becomes two copies, one for each daughter cell.'],
      ['During mitosis, where do the chromosomes go?', 'One set is pulled to each end of the cell', 'They stay together in the middle', 'They are broken down and remade', 'Half of them leave the cell', 'Then the nucleus divides.']
    ],
    'Stem cells': [
      ['What is a stem cell?', 'An undifferentiated cell that can become other cell types', 'A specialised cell that can no longer divide', 'A cell found only in plant stems', 'A cell that divides by meiosis to make gametes', 'Stem cells can divide to make more stem cells and can differentiate.'],
      ['Where are adult stem cells found?', 'Bone marrow', 'The meristems', 'Early embryos', 'Red blood cells', 'They can form only some cell types, such as blood cells.'],
      ['How do embryonic stem cells differ from adult stem cells?', 'They can become almost any type of cell', 'They can only become blood cells', 'They are found in the tips of roots', 'They never get rejected by the patient', 'Adult stem cells are more limited.'],
      ['What is therapeutic cloning?', 'Making an embryo with the patient’s genes for stem cells', 'Taking stem cells from a donor’s bone marrow', 'Growing plant clones from meristems', 'Copying a gene into a bacterium', 'Stem cells with the patient’s own genes are not rejected.'],
      ['Why are stem cells from therapeutic cloning not rejected?', 'They have the same genes as the patient', 'They are grown at body temperature', 'They have no genetic material', 'The patient is given antibiotics', 'The immune system recognises them as “self”.'],
      ['Which is an ethical objection to using embryonic stem cells?', 'The embryo could have become a person', 'They can become too many cell types', 'They come from bone marrow', 'They are too slow to divide', 'Some believe embryos have a right to life.'],
      ['Which condition might stem cells one day treat?', 'Paralysis', 'Measles', 'Malaria', 'Tuberculosis', 'New nerve cells could treat paralysis; new insulin-making cells could treat diabetes.'],
      ['Why are meristems used to clone plants?', 'They give many identical plants quickly and cheaply', 'They make plants with new combinations of genes', 'They stop plants from getting any disease', 'They make plants grow without light', 'Useful for rare species or crops with disease resistance.']
    ],
    'Diffusion': [
      ['What is diffusion?', 'Net movement of particles from high to low concentration', 'Net movement of particles from low to high concentration', 'Movement of water through a partially permeable membrane', 'Movement of particles using energy from respiration', 'Diffusion is passive and goes down a concentration gradient.'],
      ['Which gas diffuses from the alveoli into the blood?', 'Oxygen', 'Carbon dioxide', 'Nitrogen', 'Water vapour', 'Carbon dioxide diffuses the other way, into the alveoli.'],
      ['Which change would make diffusion slower?', 'A smaller surface area', 'A higher temperature', 'A steeper concentration gradient', 'A thinner membrane', 'More surface area, heat, gradient and thinner membranes all speed it up.'],
      ['Why does a higher temperature speed up diffusion?', 'Particles have more kinetic energy', 'The membrane becomes thinner', 'The concentration gradient increases', 'Enzymes work faster', 'Faster particles spread out faster.'],
      ['Does diffusion need energy from respiration?', 'No, it is passive', 'Yes, it is active', 'Only in plant cells', 'Only for large molecules', 'Active transport is the process that needs energy.'],
      ['Which waste product diffuses from cells into the blood plasma?', 'Urea', 'Glucose', 'Oxygen', 'Amino acids', 'Urea is taken to the kidneys and removed in urine.']
    ],
    'Osmosis': [
      ['What is osmosis?', 'Diffusion of water from a dilute to a concentrated solution through a partially permeable membrane', 'Diffusion of water from a concentrated to a dilute solution through a partially permeable membrane', 'Movement of solute from a dilute to a concentrated solution using energy', 'Movement of any particle down a concentration gradient', 'Water moves towards where there is more solute (less water).'],
      ['What happens to an animal cell placed in pure water?', 'It swells and may burst', 'It shrivels', 'It becomes turgid and stays the same size', 'Nothing happens', 'It has no cell wall to stop it bursting.'],
      ['What happens to a plant cell in a concentrated sugar solution?', 'It loses water and becomes flaccid', 'It gains water and becomes turgid', 'It gains water and bursts', 'It stays exactly the same', 'Water leaves by osmosis; the membrane may pull from the wall (plasmolysis).'],
      ['Why doesn’t a plant cell burst in pure water?', 'The cell wall stops it', 'The vacuole pushes water out', 'The membrane is fully permeable', 'Chloroplasts absorb the extra water', 'The cell becomes turgid instead.'],
      ['What is plasmolysis?', 'The membrane pulling away from the cell wall', 'A cell bursting after taking in water', 'A cell becoming firm and swollen', 'Water moving into the vacuole', 'It happens when a plant cell loses a lot of water.'],
      ['A potato piece goes from 2.0 g to 2.5 g. What is the percentage change in mass?', '+25%', '+20%', '+0.5%', '+50%', '(2.5 − 2.0) ÷ 2.0 × 100 = 25%.'],
      ['A potato piece neither gains nor loses mass in a sugar solution. What does this tell you?', 'The solution has the same concentration as the cells', 'The solution is more concentrated than the cells', 'The cells are dead', 'Osmosis has sped up', 'No net movement of water, so the concentrations match.'],
      ['What does “partially permeable” mean?', 'Lets small molecules like water through but not larger ones', 'Lets every type of molecule through, whatever its size', 'Lets only large molecules through, not water', 'Only lets molecules through using energy from respiration', 'Water passes; larger solute molecules like sugar don’t.']
    ],
    'Active transport': [
      ['What is active transport?', 'Movement from dilute to concentrated, against the gradient, using energy', 'Movement from concentrated to dilute, down the gradient, using energy', 'Movement of water from dilute to concentrated', 'Movement from concentrated to dilute without energy', 'Against the gradient, so it needs energy from respiration.'],
      ['Where does the energy for active transport come from?', 'Respiration', 'Photosynthesis', 'Diffusion', 'Sunlight directly', 'This is why cells that do active transport have many mitochondria.'],
      ['Why do root hair cells use active transport?', 'Mineral ions in the soil are more dilute than in the cell', 'Water in the soil is more concentrated than in the cell', 'Mineral ions are too large to diffuse', 'Root hair cells have no cell membrane', 'They have to move ions against the concentration gradient.'],
      ['What carries substances across the membrane in active transport?', 'Carrier proteins', 'Enzymes in the cytoplasm', 'Ribosomes', 'Plasmids', 'Carrier proteins in the membrane use energy to move substances.'],
      ['Where is sugar absorbed into the blood by active transport?', 'Small intestine', 'Stomach', 'Large intestine', 'Liver', 'It can be absorbed even when blood sugar is higher than in the gut.'],
      ['Which is a difference between active transport and diffusion?', 'Active transport needs energy; diffusion doesn’t', 'Diffusion needs energy; active transport doesn’t', 'Only diffusion uses a membrane', 'Only active transport happens in animals', 'Both cross membranes; only active transport needs energy.']
    ],
    'Surface area to volume ratio': [
      ['What happens to the surface area to volume ratio as an organism gets bigger?', 'It gets smaller', 'It gets bigger', 'It stays the same', 'It doubles', 'Volume grows faster than surface area.'],
      ['A cube has sides of 2 cm. What is its surface area to volume ratio?', '3 : 1', '6 : 1', '1 : 3', '2 : 1', 'SA = 6 × 4 = 24 cm²; V = 8 cm³; 24 : 8 = 3 : 1.'],
      ['Why do large multicellular organisms need exchange surfaces?', 'Their small SA:V ratio means diffusion alone is too slow', 'Their large SA:V ratio means they lose too much water', 'Their cells have no membranes', 'They do not respire', 'Single cells manage with diffusion across their membrane.'],
      ['Which feature makes an exchange surface efficient?', 'A thin membrane, for a short diffusion path', 'A thick membrane, to protect the cells', 'A small surface area, to reduce water loss', 'A slow blood supply, so substances can soak in', 'Also: large surface area, good blood supply, ventilation.'],
      ['How does a good blood supply help an exchange surface?', 'It keeps the concentration gradient steep', 'It makes the membrane thinner', 'It increases the surface area', 'It provides energy for diffusion', 'Blood carries substances away, keeping the gradient high.'],
      ['Why can a single-celled organism rely on diffusion alone?', 'It has a large SA:V ratio', 'It has a small SA:V ratio', 'It doesn’t need oxygen', 'It has its own transport system', 'Its membrane is big compared with its volume, and distances are short.']
    ]
  });
  Q('borg', {
    'Cells, tissues, organs and systems': [
      ['What is a tissue?', 'A group of cells with a similar structure and function', 'A group of organs working together', 'A single cell with a specialised job', 'A group of different tissues doing one job', 'Cells → tissues → organs → organ systems → organism.'],
      ['What is an organ?', 'A group of tissues working together to do a specific job', 'A group of similar cells with the same function', 'A group of organ systems forming an organism', 'A single tissue that releases enzymes', 'E.g. the stomach contains muscular, glandular and epithelial tissue.'],
      ['Which is the correct order of organisation, smallest first?', 'Cell, tissue, organ, organ system', 'Tissue, cell, organ, organ system', 'Cell, organ, tissue, organ system', 'Organ, tissue, cell, organ system', 'Each level is made of the one before it.'],
      ['What does glandular tissue do?', 'Makes and releases enzymes and hormones', 'Contracts to churn food', 'Covers the inside and outside of organs', 'Carries water up a plant', 'The stomach’s glandular tissue makes protease and acid.'],
      ['What does muscular tissue do in the stomach?', 'Contracts to churn the food', 'Releases digestive juices', 'Absorbs the products of digestion', 'Lines the stomach to protect it', 'Churning mixes food with enzymes and acid.'],
      ['Which tissue covers the inside and outside of the stomach?', 'Epithelial tissue', 'Glandular tissue', 'Muscular tissue', 'Meristem tissue', 'Epithelial tissue is a covering layer.']
    ],
    'The digestive system': [
      ['What is digestion?', 'Breaking large insoluble molecules into small soluble ones', 'Absorbing small molecules into the blood', 'Joining small molecules into larger ones', 'Removing undigested food from the body', 'Small, soluble molecules can be absorbed into the blood.'],
      ['Which organ makes bile?', 'Liver', 'Gall bladder', 'Pancreas', 'Stomach', 'The gall bladder only stores it.'],
      ['Where are the products of digestion absorbed into the blood?', 'Small intestine', 'Large intestine', 'Stomach', 'Oesophagus', 'Villi in the small intestine give a huge surface area for absorption.'],
      ['What is the main job of the large intestine?', 'Absorbing water', 'Absorbing glucose', 'Making lipase', 'Storing bile', 'Undigested food then leaves as faeces.'],
      ['Why does the stomach make hydrochloric acid?', 'To kill bacteria and give the best pH for protease', 'To neutralise bile from the liver', 'To break starch into sugars', 'To emulsify fats into droplets', 'Stomach protease (pepsin) works best at about pH 2.'],
      ['Which organ releases amylase, protease and lipase into the small intestine?', 'Pancreas', 'Liver', 'Gall bladder', 'Salivary glands', 'Salivary glands make amylase only.'],
      ['How do teeth help digestion?', 'They give food a bigger surface area for enzymes', 'They release enzymes that digest starch', 'They neutralise acid in food', 'They absorb nutrients from food', 'Smaller pieces mean more surface for enzymes to act on.'],
      ['What carries food from the mouth to the stomach?', 'Oesophagus', 'Trachea', 'Bronchus', 'Duodenum', 'The trachea carries air to the lungs.']
    ],
    'Enzymes and the lock and key model': [
      ['What is an enzyme?', 'A protein that acts as a biological catalyst', 'A carbohydrate that speeds up reactions', 'A hormone that controls digestion', 'A fat that stores energy in cells', 'Enzymes speed up reactions without being used up.'],
      ['What is the active site?', 'The part of an enzyme that the substrate fits into', 'The molecule an enzyme breaks down', 'The product formed by an enzyme', 'The place in the body where enzymes are made', 'Its shape is specific to one substrate.'],
      ['Why is each enzyme specific to one reaction?', 'Only one substrate has a shape that fits its active site', 'Each enzyme is made in a different organ', 'Each enzyme only works at one temperature', 'Enzymes are used up after one reaction', 'The substrate and active site have complementary shapes.'],
      ['What is the substrate?', 'The molecule that an enzyme acts on', 'The part of the enzyme that binds', 'The product released by the enzyme', 'A chemical that stops an enzyme working', 'E.g. starch is the substrate of amylase.'],
      ['What is metabolism?', 'The sum of all the reactions in a cell or body', 'The breakdown of food in the gut', 'The release of energy from glucose', 'The rate at which enzymes are made', 'Nearly all metabolic reactions are controlled by enzymes.'],
      ['What forms when a substrate binds to the active site?', 'An enzyme–substrate complex', 'A denatured enzyme', 'A new active site', 'A catalyst–product chain', 'The reaction then happens and the products are released.'],
      ['What happens to an enzyme after it has catalysed a reaction?', 'It is unchanged and can be used again', 'It is used up and must be replaced', 'It becomes part of the product', 'It denatures and stops working', 'Catalysts are not used up.']
    ],
    'Factors affecting enzymes': [
      ['What does “denatured” mean for an enzyme?', 'Its active site has changed shape so the substrate can’t fit', 'It has been used up by the reaction', 'It is working at its fastest rate', 'It has slowed down because it is cold', 'Denaturing is permanent; cold enzymes just work slowly.'],
      ['Why does the rate of an enzyme reaction fall above the optimum temperature?', 'Bonds holding its shape break and it denatures', 'The molecules move too slowly to collide', 'The substrate is used up faster', 'The enzyme is digested by other enzymes', 'The active site changes shape.'],
      ['Why does the rate rise as temperature increases up to the optimum?', 'Molecules have more kinetic energy and collide more often', 'The active site becomes larger', 'More enzyme molecules are made', 'The substrate changes shape to fit better', 'More successful collisions per second.'],
      ['What is the optimum pH of pepsin (stomach protease)?', 'About 2', 'About 7', 'About 9', 'About 12', 'The stomach is acidic because of hydrochloric acid.'],
      ['What is the optimum temperature for most human enzymes?', 'About 37 °C', 'About 25 °C', 'About 60 °C', 'About 100 °C', '37 °C is body temperature.'],
      ['How does the wrong pH stop an enzyme working?', 'It changes the shape of the active site', 'It slows the molecules down', 'It breaks the substrate into pieces', 'It uses up the enzyme', 'Like high temperature, extreme pH denatures the enzyme.'],
      ['A reaction takes 50 s to finish. Using rate = 1000 ÷ time, what is the rate?', '20 s⁻¹', '50 s⁻¹', '0.05 s⁻¹', '200 s⁻¹', '1000 ÷ 50 = 20.']
    ],
    'Digestive enzymes and bile': [
      ['What does amylase break down?', 'Starch into sugars', 'Proteins into amino acids', 'Lipids into fatty acids and glycerol', 'Sugars into starch', 'Amylase is a carbohydrase.'],
      ['What are proteins broken down into?', 'Amino acids', 'Fatty acids', 'Simple sugars', 'Glycerol', 'By proteases (e.g. pepsin).'],
      ['What are lipids broken down into?', 'Fatty acids and glycerol', 'Amino acids and glycerol', 'Glucose and fatty acids', 'Maltose and glycerol', 'By lipase, made in the pancreas.'],
      ['Where is bile stored?', 'Gall bladder', 'Liver', 'Pancreas', 'Small intestine', 'It is made in the liver and stored in the gall bladder.'],
      ['How does bile help lipase work faster?', 'It emulsifies fat into droplets with a bigger surface area', 'It breaks fat into fatty acids and glycerol', 'It lowers the pH to suit lipase', 'It changes the shape of the active site', 'Bile is not an enzyme; it emulsifies and neutralises.'],
      ['Why is bile alkaline?', 'To neutralise stomach acid for enzymes in the small intestine', 'To neutralise stomach acid so pepsin keeps working', 'To kill bacteria that survive the stomach acid', 'To digest proteins into amino acids in the gut', 'Enzymes in the small intestine work best at a slightly alkaline pH.'],
      ['Where are proteases made?', 'Stomach and pancreas', 'Liver and gall bladder', 'Salivary glands and liver', 'Large intestine and pancreas', 'Pepsin in the stomach; others in the pancreas.'],
      ['Which group of enzymes breaks carbohydrates into simple sugars?', 'Carbohydrases', 'Proteases', 'Lipases', 'Ligases', 'Amylase is one example.']
    ],
    'Food tests': [
      ['What colour does iodine turn if starch is present?', 'Blue-black', 'Purple', 'Brick red', 'Cloudy white', 'It starts orange-brown.'],
      ['Which reagent tests for protein?', 'Biuret reagent', 'Benedict’s reagent', 'Iodine solution', 'Sudan III', 'Biuret turns from blue to purple with protein.'],
      ['What is the positive result for the Benedict’s test?', 'Blue to green, yellow or brick red', 'Orange-brown to blue-black', 'Blue to purple', 'Clear to cloudy white', 'The more reducing sugar, the further towards brick red.'],
      ['What must you do to the Benedict’s test that you don’t do for the others?', 'Heat it in a water bath', 'Add ethanol', 'Shake it with water', 'Leave it in the dark', 'Benedict’s needs heating (about 75 °C).'],
      ['What does Sudan III show?', 'Lipids, as a red oily layer', 'Starch, as a blue-black colour', 'Protein, as a purple colour', 'Sugar, as a brick-red colour', 'The ethanol emulsion test (cloudy white) also shows lipids.'],
      ['What does biuret reagent look like when there is no protein?', 'Blue', 'Purple', 'Orange-brown', 'Brick red', 'It turns purple (lilac) only if protein is present.'],
      ['How is a food sample prepared for the tests?', 'Grind it, mix with distilled water and filter', 'Heat it until it boils dry', 'Add acid and leave it overnight', 'Burn it and test the ash', 'This makes a solution to test.']
    ],
    'The heart': [
      ['Which chamber pumps blood to the body?', 'Left ventricle', 'Right ventricle', 'Left atrium', 'Right atrium', 'It has the thickest muscle wall to pump blood all round the body.'],
      ['Which blood vessel carries blood from the heart to the lungs?', 'Pulmonary artery', 'Pulmonary vein', 'Aorta', 'Vena cava', 'Arteries carry blood away from the heart.'],
      ['Which blood vessel brings deoxygenated blood from the body to the heart?', 'Vena cava', 'Aorta', 'Pulmonary vein', 'Pulmonary artery', 'It enters the right atrium.'],
      ['What is meant by a double circulatory system?', 'Blood passes through the heart twice per full circuit', 'The heart has two pumps that beat at different times', 'Blood travels in two separate sets of vessels', 'Every organ has two blood supplies', 'Right side → lungs; left side → body.'],
      ['Why does the left ventricle have a thicker wall than the right?', 'It pumps blood all round the body, not just to the lungs', 'It holds more blood than the right ventricle', 'It receives blood from the lungs', 'It contains the pacemaker cells', 'Higher pressure is needed to reach the whole body.'],
      ['What is the job of the valves in the heart?', 'Stop blood flowing backwards', 'Control the heart rate', 'Supply the heart muscle with oxygen', 'Separate oxygenated and deoxygenated blood', 'The wall (septum) separates the two sides.'],
      ['What do the coronary arteries do?', 'Supply the heart muscle with oxygenated blood', 'Carry blood from the heart to the lungs', 'Return blood to the heart from the body', 'Carry blood from the lungs to the heart', 'They branch off the aorta.'],
      ['Where are the natural pacemaker cells?', 'In the wall of the right atrium', 'In the wall of the left ventricle', 'In the aorta', 'In the septum between the ventricles', 'They control the resting heart rate.']
    ],
    'Blood vessels': [
      ['Why do arteries have thick, muscular, elastic walls?', 'To withstand and maintain high pressure', 'To stop blood flowing backwards', 'To let substances diffuse out quickly', 'To hold a large volume of blood', 'Blood leaves the heart at high pressure.'],
      ['Why do veins have valves?', 'To stop blood flowing backwards at low pressure', 'To keep the blood at high pressure', 'To let oxygen diffuse into the tissues', 'To control the heart rate', 'Blood in veins is at low pressure.'],
      ['Why are capillary walls only one cell thick?', 'So substances diffuse quickly between blood and cells', 'So blood can flow at high pressure', 'So the capillaries can stretch', 'So white blood cells can be stored', 'A short diffusion distance.'],
      ['What is the lumen?', 'The space inside a vessel that blood flows through', 'The muscle layer in an artery wall', 'A valve inside a vein', 'The outer layer of a capillary', 'Veins have a wide lumen; arteries a narrow one.'],
      ['Which vessel carries blood back to the heart?', 'Vein', 'Artery', 'Capillary', 'Aorta', 'Veins → heart; arteries → away.'],
      ['2000 cm³ of blood flows through a vessel in 40 s. What is the rate of blood flow?', '50 cm³/s', '80 000 cm³/s', '0.02 cm³/s', '500 cm³/s', 'Rate = volume ÷ time = 2000 ÷ 40.']
    ],
    'Blood': [
      ['What do red blood cells carry?', 'Oxygen', 'Carbon dioxide only', 'Antibodies', 'Hormones', 'Most carbon dioxide is carried in the plasma.'],
      ['Why do red blood cells have no nucleus?', 'More room for haemoglobin', 'So they can change shape', 'So they can divide quickly', 'So they can make antibodies', 'More haemoglobin means more oxygen carried.'],
      ['What do platelets do?', 'Help the blood clot', 'Carry oxygen', 'Engulf pathogens', 'Carry hormones', 'They are fragments of cells with no nucleus.'],
      ['What is haemoglobin?', 'A red protein that joins with oxygen', 'A liquid that carries the blood cells', 'An antibody made by white blood cells', 'An enzyme that digests clots', 'It forms oxyhaemoglobin in the lungs.'],
      ['Which part of the blood carries dissolved glucose, urea and hormones?', 'Plasma', 'Red blood cells', 'White blood cells', 'Platelets', 'Plasma is the pale yellow liquid.'],
      ['How does the biconcave shape help a red blood cell?', 'It gives a large surface area for oxygen to diffuse', 'It helps the cell clot the blood', 'It lets the cell engulf pathogens', 'It gives the cell room for a nucleus', 'Large surface area to volume ratio.'],
      ['What is the main role of white blood cells?', 'Defending the body against pathogens', 'Carrying oxygen to cells', 'Clotting the blood at a wound', 'Carrying digested food', 'They are part of the immune system and have a nucleus.']
    ],
    'Coronary heart disease': [
      ['What causes coronary heart disease?', 'Fatty material building up in the coronary arteries', 'A faulty valve leaking blood', 'A pathogen infecting the heart', 'The heart muscle becoming too thick', 'The arteries narrow, so less blood reaches the heart muscle.'],
      ['Why can coronary heart disease cause a heart attack?', 'Heart muscle gets too little oxygen to respire', 'The heart valves stop opening', 'The heart pumps too much blood', 'Blood flows backwards into the atria', 'Without oxygen the muscle cells can’t respire.'],
      ['What is a stent?', 'A mesh tube that keeps an artery open', 'A drug that lowers cholesterol', 'A device that corrects heart rate', 'A replacement heart valve', 'Inserted into a narrowed coronary artery.'],
      ['How do statins help?', 'They lower blood cholesterol, slowing fatty deposits', 'They widen the arteries permanently', 'They make the heart beat faster', 'They dissolve blood clots', 'They must be taken long term.'],
      ['Is coronary heart disease communicable?', 'No, it can’t be passed between people', 'Yes, it spreads through the air', 'Yes, it is spread by contact', 'Only within families', 'It is a non-communicable disease.'],
      ['Which is an advantage of a stent over statins?', 'It works straight away and lasts a long time', 'It needs no surgery at all', 'It lowers cholesterol across the body', 'It cannot cause any complications', 'Statins take time and must be taken for life; stents need a procedure.']
    ],
    'Treating heart disease': [
      ['What problem can a faulty heart valve cause?', 'Blood leaks backwards, so the heart pumps less well', 'The arteries become narrowed with fat', 'The heart rate becomes irregular', 'The blood can no longer clot', 'Valves may not open fully or may leak.'],
      ['Where do biological replacement valves come from?', 'Animals such as pigs or cows', 'The patient’s own bone marrow', 'Donated human kidneys', 'Plants grown in labs', 'Mechanical valves are the alternative.'],
      ['What is an artificial heart used for?', 'Keeping a patient alive while waiting for a transplant', 'Correcting an irregular heart rate', 'Lowering blood cholesterol', 'Holding a narrowed artery open', 'It can also let the heart rest and recover.'],
      ['What does an artificial pacemaker do?', 'Corrects an irregular heart rate', 'Replaces a leaking valve', 'Removes fat from the arteries', 'Pumps blood instead of the heart', 'It is a small electrical device.'],
      ['Which is a disadvantage of a heart transplant?', 'Risk of rejection, so drugs are needed for life', 'The new heart has no valves', 'It can only be done in children', 'It raises blood cholesterol', 'Immunosuppressant drugs reduce rejection; donors are also scarce.'],
      ['Which is a drawback of statins?', 'They must be taken long term and can have side effects', 'They need major surgery to fit', 'They only work for a few days', 'They make blood clot more easily', 'Side effects can include muscle pain.']
    ],
    'The lungs and gas exchange': [
      ['Where does gas exchange happen in the lungs?', 'Alveoli', 'Bronchi', 'Trachea', 'Bronchioles', 'Alveoli are tiny air sacs surrounded by capillaries.'],
      ['What holds the trachea open?', 'Rings of cartilage', 'Muscle fibres', 'Bone', 'Elastic fibres', 'So air can always flow.'],
      ['In what order does air pass into the lungs?', 'Trachea, bronchi, bronchioles, alveoli', 'Bronchi, trachea, bronchioles, alveoli', 'Trachea, bronchioles, bronchi, alveoli', 'Alveoli, bronchioles, bronchi, trachea', 'Large tubes branch into smaller ones.'],
      ['Why are the alveoli good at gas exchange?', 'Large surface area, thin walls and a good blood supply', 'Thick walls, few capillaries and moist lining', 'Small surface area and slow blood flow', 'Rings of cartilage and a wide lumen', 'These keep diffusion fast.'],
      ['How does ventilation help gas exchange?', 'It keeps the concentration gradients steep', 'It makes the alveolus walls thinner', 'It increases the number of alveoli', 'It pumps oxygen into the blood', 'Fresh air in, stale air out.'],
      ['Which way does carbon dioxide diffuse in the lungs?', 'From the blood into the alveoli', 'From the alveoli into the blood', 'From the trachea into the alveoli', 'It doesn’t move at all', 'It’s more concentrated in the blood than in the alveoli.']
    ],
    'Health and risk factors': [
      ['What is a communicable disease?', 'A disease caused by a pathogen that can spread', 'A disease caused by your lifestyle', 'A disease you inherit from a parent', 'A disease that affects only one organ', 'E.g. measles.'],
      ['Which is a non-communicable disease?', 'Type 2 diabetes', 'Measles', 'Salmonella', 'Tuberculosis', 'Non-communicable diseases can’t be passed on.'],
      ['What is a risk factor?', 'Something linked to an increased rate of a disease', 'Something that is proven always to cause a disease', 'A pathogen that causes a disease', 'A treatment that reduces a disease', 'E.g. smoking, obesity, alcohol.'],
      ['A study finds a link between eating more salt and heart disease. What has it shown?', 'A correlation, not that salt causes it', 'That salt definitely causes heart disease', 'That salt protects the heart', 'That there is no link at all', 'Correlation alone doesn’t prove cause.'],
      ['What is a carcinogen?', 'Something that causes cancer', 'A drug used to treat cancer', 'A tumour that does not spread', 'A cell that divides normally', 'E.g. ionising radiation, chemicals in tobacco smoke.'],
      ['What is the definition of health?', 'A state of physical and mental well-being', 'Not having any communicable disease', 'Having a healthy weight', 'Being able to exercise every day', 'It includes mental health.']
    ],
    'Cancer': [
      ['What is cancer?', 'Uncontrolled cell growth and division caused by mutations', 'An infection caused by a pathogen', 'A blockage of the coronary arteries', 'Cells dividing by meiosis', 'Cells divide by mitosis out of control.'],
      ['What is a benign tumour?', 'Abnormal cells contained in one area that don’t spread', 'A cancer that spreads through the blood', 'A tumour that has formed in a new place', 'A group of normal cells', 'Benign tumours stay in one place, often in a membrane.'],
      ['What is a malignant tumour?', 'Cancer cells that invade tissue and spread in the blood', 'Abnormal cells held inside a membrane', 'A harmless lump of fatty material', 'A clot that blocks an artery', 'They form secondary tumours elsewhere.'],
      ['Which is a genetic risk factor for cancer?', 'Inheriting BRCA alleles', 'Using sunbeds', 'Smoking', 'Drinking alcohol', 'BRCA alleles increase breast cancer risk.'],
      ['Which is a lifestyle risk factor for skin cancer?', 'UV exposure from sunbeds', 'Inheriting faulty alleles', 'Eating too much salt', 'Low levels of exercise', 'UV can cause mutations in skin cells.'],
      ['What is a secondary tumour?', 'A tumour formed where cancer cells have spread to', 'A tumour that has stopped growing', 'A benign tumour inside a membrane', 'The first tumour that forms', 'Malignant cells travel in the blood.']
    ],
    'Plant tissues and organs': [
      ['Where does most photosynthesis happen in a leaf?', 'Palisade mesophyll', 'Spongy mesophyll', 'Upper epidermis', 'Xylem', 'Its cells are packed with chloroplasts near the top of the leaf.'],
      ['What does the waxy cuticle do?', 'Reduces water loss from the leaf', 'Lets carbon dioxide into the leaf', 'Absorbs light for photosynthesis', 'Carries sugars around the plant', 'It is waterproof.'],
      ['Why does spongy mesophyll have air spaces?', 'So gases can diffuse easily', 'To store water', 'To absorb more light', 'To support the leaf', 'CO₂ reaches the palisade cells quickly.'],
      ['What are stomata?', 'Pores that let gases in and out of the leaf', 'Cells that carry water up the stem', 'Tissues that make new cells', 'Waxy layers that stop water loss', 'Mostly on the lower surface.'],
      ['What controls the opening of stomata?', 'Guard cells', 'Palisade cells', 'Root hair cells', 'Companion cells', 'Guard cells swell to open and go flaccid to close.'],
      ['Why is the upper epidermis transparent?', 'So light passes through to the palisade cells', 'So water can evaporate easily', 'So gases can diffuse in', 'So it can make glucose', 'Light must reach the chloroplasts.'],
      ['Why are most stomata on the lower surface of the leaf?', 'It is cooler and shaded, so less water is lost', 'It gets more light there', 'The xylem is only on the lower side', 'Carbon dioxide sinks to the bottom', 'Less evaporation from the shaded side.']
    ],
    'Transpiration and translocation': [
      ['What is transpiration?', 'Loss of water vapour from the leaves', 'Movement of sugars in the phloem', 'Uptake of mineral ions by the roots', 'Making glucose in the leaves', 'Mainly through the stomata.'],
      ['What is translocation?', 'Movement of dissolved sugars in the phloem', 'Movement of water up the xylem', 'Loss of water from the stomata', 'Absorption of water by root hairs', 'From the leaves to the rest of the plant, for use or storage.'],
      ['Which tissue carries water from the roots to the leaves?', 'Xylem', 'Phloem', 'Palisade mesophyll', 'Epidermis', 'Water and mineral ions go up the xylem.'],
      ['Which statement about phloem is correct?', 'It carries sugars both up and down the plant', 'It carries water only up the plant', 'It is made of dead cells with lignin', 'It has no end walls at all', 'Phloem cells are living, with sieve plates.'],
      ['What pulls water up the xylem?', 'Water evaporating from the leaves', 'Energy from respiration in the xylem', 'Gravity pulling water down to the roots', 'The heart-like pumping of phloem', 'This is the transpiration stream.'],
      ['What happens to the stomata when a plant is short of water?', 'Guard cells go flaccid and close them', 'Guard cells swell and open them', 'They open wider to take in water', 'They are covered by the cuticle', 'Closing reduces water loss.']
    ],
    'Factors affecting transpiration': [
      ['How does higher humidity affect transpiration?', 'It slows it, as the water vapour gradient is less steep', 'It speeds it up, as the air holds more water', 'It has no effect on transpiration', 'It speeds it up by opening more stomata', 'Moist air means less difference in concentration.'],
      ['Why does wind increase transpiration?', 'It carries water vapour away, keeping the gradient steep', 'It cools the leaf so more stomata open', 'It pushes water into the stomata', 'It makes the leaf photosynthesise faster', 'Still air lets water vapour build up near the leaf.'],
      ['Why does brighter light increase transpiration?', 'More stomata open for photosynthesis', 'The leaf becomes more transparent', 'Water evaporates from the xylem', 'The cuticle becomes thinner', 'Open stomata let more water vapour escape.'],
      ['What does a potometer measure?', 'The rate of water uptake by a shoot', 'The rate of photosynthesis', 'The volume of sugar in the phloem', 'The number of stomata on a leaf', 'Uptake is used to estimate transpiration.'],
      ['An air bubble moves 30 mm in 5 minutes. What is the rate of water uptake?', '6 mm/min', '150 mm/min', '35 mm/min', '0.17 mm/min', 'Rate = distance ÷ time = 30 ÷ 5.'],
      ['Why does a higher temperature increase transpiration?', 'Water molecules have more energy, so evaporate and diffuse faster', 'The stomata get bigger in the heat', 'The plant takes in more carbon dioxide', 'The air holds less water vapour', 'Faster evaporation and diffusion.']
    ]
  });
  Q('binf', {
    'Communicable diseases': [
      ['What is a pathogen?', 'A microorganism that causes infectious disease', 'An organism that carries a disease between hosts', 'A chemical that kills bacteria in the body', 'A white blood cell that fights infection', 'Viruses, bacteria, protists and fungi.'],
      ['What is a vector?', 'An organism that carries a pathogen between hosts', 'A microorganism that causes disease', 'A protein on the surface of a pathogen', 'A dead pathogen used in a vaccine', 'E.g. the mosquito for malaria.'],
      ['How do bacteria make us feel ill?', 'They reproduce quickly and release toxins', 'They live inside cells and burst out', 'They attack the immune system only', 'They block the blood vessels', 'The toxins damage tissues.'],
      ['How do viruses damage the body?', 'They reproduce inside cells, which burst', 'They release toxins outside the cells', 'They feed on the blood plasma', 'They block the airways with mucus', 'The cell damage makes you ill.'],
      ['Which is NOT one of the four types of pathogen?', 'Algae', 'Viruses', 'Protists', 'Fungi', 'The four are viruses, bacteria, protists and fungi.'],
      ['Which method does NOT reduce the spread of disease?', 'Taking antibiotics for a viral cold', 'Isolating infected people', 'Destroying vectors', 'Vaccination', 'Antibiotics don’t work on viruses, so they can’t stop a cold spreading.']
    ],
    'Viral diseases': [
      ['How is measles spread?', 'Inhaling droplets from coughs and sneezes', 'Sexual contact', 'Eating undercooked food', 'Mosquito bites', 'Measles is airborne.'],
      ['What are the symptoms of measles?', 'Fever and a red skin rash', 'Discharge and pain when urinating', 'Recurrent fever every few days', 'Vomiting and diarrhoea', 'It can be fatal if complications arise.'],
      ['How is HIV spread?', 'Sexual contact or exchange of body fluids', 'Droplets from coughs and sneezes in the air', 'Drinking water contaminated with sewage', 'Eating undercooked or badly stored chicken', 'E.g. sharing needles.'],
      ['What do antiretroviral drugs do?', 'Stop HIV from reproducing', 'Kill HIV inside cells', 'Vaccinate against HIV', 'Cure AIDS completely', 'They control the virus but don’t cure it.'],
      ['What is AIDS?', 'Late-stage HIV, when the immune system is badly damaged', 'An early flu-like stage of HIV', 'A bacterial infection of the blood', 'A vaccine against HIV', 'Other infections or cancers can then take hold.'],
      ['Why does tobacco mosaic virus reduce a plant’s growth?', 'Discoloured leaves have less chlorophyll, so less photosynthesis', 'It blocks the xylem so no water reaches the leaves', 'It kills the roots so no minerals are absorbed', 'It eats the sugars in the phloem', 'TMV causes a mosaic pattern on leaves.'],
      ['What does HIV attack?', 'The body’s immune cells', 'The red blood cells', 'The lining of the lungs', 'The nerve cells', 'This weakens the immune system.']
    ],
    'Bacterial diseases': [
      ['How is Salmonella usually spread?', 'In undercooked or unhygienically prepared food', 'In droplets from coughs and sneezes', 'Through sexual contact or shared needles', 'By mosquitoes biting an infected person', 'It is food poisoning.'],
      ['How is Salmonella controlled in UK poultry?', 'Chickens are vaccinated', 'Chickens are given antiretrovirals', 'Chickens are kept in isolation', 'Chickens are sprayed with fungicide', 'Plus cooking food thoroughly and good hygiene.'],
      ['What causes the symptoms of Salmonella food poisoning?', 'The bacteria and the toxins they make', 'A virus bursting out of gut cells', 'A protist in the blood', 'A fungus growing in the intestine', 'Fever, cramps, vomiting and diarrhoea.'],
      ['What are the symptoms of gonorrhoea?', 'Thick yellow or green discharge and pain urinating', 'A red skin rash and a high fever', 'Fever, stomach cramps, vomiting and diarrhoea', 'Recurrent episodes of fever every few days', 'It is a sexually transmitted disease.'],
      ['Why is penicillin no longer used for gonorrhoea?', 'Many strains are now resistant to it', 'Penicillin only works on viruses', 'Gonorrhoea is caused by a fungus', 'Penicillin is too expensive', 'Other antibiotics are used instead.'],
      ['How can the spread of gonorrhoea be prevented?', 'Barrier contraception such as condoms', 'Vaccinating all children', 'Cooking food thoroughly', 'Using mosquito nets', 'Also treating infected people with antibiotics.']
    ],
    'Fungal and protist diseases': [
      ['What type of pathogen causes rose black spot?', 'Fungus', 'Virus', 'Bacterium', 'Protist', 'Its spores spread in water or wind.'],
      ['How is rose black spot spread?', 'Spores carried by water or wind', 'Insects feeding on the sap', 'Contact between roots', 'Contaminated soil only', 'Wet weather helps it spread.'],
      ['How is rose black spot treated?', 'Fungicides and removing affected leaves', 'Antibiotics sprayed on the leaves', 'Vaccinating the plants', 'Adding magnesium to the soil', 'Destroy the infected leaves so spores don’t spread.'],
      ['What type of pathogen causes malaria?', 'Protist', 'Virus', 'Bacterium', 'Fungus', 'The mosquito is the vector.'],
      ['Which is a way to control malaria?', 'Draining standing water where mosquitoes breed', 'Vaccinating poultry against the pathogen', 'Spraying fungicide on affected crops', 'Giving antibiotics to everyone in the area', 'Also insecticides and mosquito nets.'],
      ['What is the main symptom of malaria?', 'Recurrent episodes of fever', 'A purple rash on the skin', 'A thick discharge', 'Yellowing leaves', 'It can be fatal.']
    ],
    'Non-specific defences': [
      ['How does the skin defend against pathogens?', 'It is a barrier and makes antimicrobial secretions', 'It makes antibodies against every pathogen', 'It engulfs pathogens with enzymes', 'It produces acid that kills bacteria', 'Harmless microorganisms on it also compete with pathogens.'],
      ['What do the cilia in the trachea do?', 'Waft mucus containing pathogens up to the throat', 'Make the mucus that traps pathogens', 'Kill pathogens with enzymes', 'Filter large particles at the nostrils', 'The mucus is then swallowed.'],
      ['How does the stomach defend the body?', 'Hydrochloric acid kills pathogens', 'Mucus traps pathogens', 'Cilia sweep pathogens out', 'Antibodies destroy pathogens', 'Most pathogens in food and drink are killed.'],
      ['Why do scabs help prevent infection?', 'They seal cuts so pathogens can’t enter', 'They contain antibodies that kill bacteria', 'They release acid onto the wound', 'They attract white blood cells to the skin', 'Platelets help form the clot.'],
      ['What do the hairs and mucus in the nose do?', 'Trap particles that may contain pathogens', 'Kill viruses with acid', 'Make antibodies', 'Digest bacteria with enzymes', 'A physical barrier.']
    ],
    'The immune system': [
      ['What is phagocytosis?', 'A white blood cell engulfing and digesting a pathogen', 'A white blood cell making antibodies', 'A pathogen reproducing inside a cell', 'A white blood cell neutralising toxins', 'Phagocytes engulf; lymphocytes make antibodies.'],
      ['What is an antigen?', 'A protein on a pathogen’s surface that the body recognises', 'A protein made by lymphocytes to destroy pathogens', 'A chemical that neutralises toxins', 'A type of white blood cell', 'Antibodies bind to specific antigens.'],
      ['What are antibodies made by?', 'Lymphocytes', 'Phagocytes', 'Red blood cells', 'Platelets', 'Lymphocytes also make antitoxins.'],
      ['What do antitoxins do?', 'Neutralise the toxins made by bacteria', 'Engulf and digest bacteria', 'Bind to antigens and clump pathogens', 'Stop viruses entering cells', 'They counteract the poisons.'],
      ['Why are antibodies specific?', 'Each fits only one type of antigen', 'They are only made in one organ', 'They only work at body temperature', 'Each lasts for only one infection', 'Their shape matches one antigen.'],
      ['Why don’t you get ill the second time a pathogen enters?', 'Memory cells make the right antibodies quickly', 'The pathogen is weaker the second time', 'Antibiotics stay in the blood', 'Phagocytes remember the pathogen’s toxins', 'This is immunity.']
    ],
    'Vaccination': [
      ['What does a vaccine contain?', 'Dead or inactive forms of a pathogen', 'Antibodies against a pathogen', 'Antibiotics that kill bacteria', 'Live, harmful pathogens', 'They carry the pathogen’s antigens.'],
      ['How does a vaccine make you immune?', 'Lymphocytes make antibodies and memory cells', 'It kills all the pathogens in your body', 'It gives you antibodies from another person', 'It stops pathogens entering the body', 'Then the secondary response is fast.'],
      ['How is the secondary response different from the first?', 'Faster and produces more antibodies', 'Slower but lasts longer', 'Uses phagocytes instead of lymphocytes', 'Produces antitoxins instead of antibodies', 'The pathogen is destroyed before you feel ill.'],
      ['What is herd immunity?', 'When most people are immune, so a pathogen spreads less', 'When animals are vaccinated to protect humans', 'When a disease only affects animals', 'When everyone has caught the disease', 'This protects people who can’t be vaccinated.'],
      ['Why might some people choose not to be vaccinated?', 'Worries about side effects', 'Vaccines contain antibiotics', 'Vaccines only work on bacteria', 'Vaccines cause the full disease', 'Side effects are usually mild and rare.'],
      ['Which describes a vaccine for measles?', 'Inactive measles virus given to children', 'Antibiotics given after infection', 'Antiretroviral drugs taken daily', 'Measles antibodies from a mouse', 'Most young children in the UK are vaccinated.']
    ],
    'Antibiotics and painkillers': [
      ['What do antibiotics do?', 'Kill bacteria inside the body', 'Kill viruses inside the body', 'Relieve pain but not cure disease', 'Stimulate the body to make antibodies', 'E.g. penicillin.'],
      ['Why can’t antibiotics treat colds or flu?', 'They are caused by viruses', 'They are caused by fungi', 'They are not infectious', 'The pathogens are too large', 'Antibiotics don’t kill viruses.'],
      ['Why are viral diseases hard to treat with drugs?', 'Viruses live inside cells, so drugs could damage the cells', 'Viruses are much bigger than bacteria', 'Viruses reproduce outside the body', 'Viruses have a thick cell wall', 'A drug must kill the virus without harming the body’s cells.'],
      ['What do painkillers such as paracetamol do?', 'Treat symptoms but don’t kill pathogens', 'Kill bacteria and viruses', 'Make the body produce antibodies', 'Neutralise bacterial toxins', 'They don’t cure the disease.'],
      ['What is MRSA?', 'A strain of bacteria resistant to antibiotics', 'A virus that attacks the immune system', 'An antibiotic used in hospitals', 'A fungus resistant to fungicides', 'Antibiotic resistance is increasing.'],
      ['Why must different bacteria be treated with different antibiotics?', 'Antibiotics are specific to certain bacteria', 'Some bacteria are viruses', 'Each antibiotic works only once', 'Bacteria all need the same dose', 'Doctors choose the right antibiotic for the infection.']
    ],
    'Discovering and developing drugs': [
      ['Which drug came from foxgloves?', 'Digitalis', 'Aspirin', 'Penicillin', 'Paracetamol', 'A heart drug.'],
      ['Which drug came from willow?', 'Aspirin', 'Digitalis', 'Penicillin', 'Statins', 'A painkiller.'],
      ['Who discovered penicillin?', 'Alexander Fleming', 'Louis Pasteur', 'Edward Jenner', 'Charles Darwin', 'From the Penicillium mould.'],
      ['What is meant by a drug’s efficacy?', 'Whether it works', 'Whether it is harmful', 'How much should be given', 'How long it lasts', 'Toxicity is whether it is harmful; dose is how much.'],
      ['What is preclinical testing done on?', 'Cells, tissues and live animals', 'Healthy human volunteers', 'Patients with the disease', 'Computer models only', 'Clinical trials on people come after.'],
      ['Why are very low doses used at the start of a clinical trial?', 'To check the drug is safe', 'To find out if it works', 'To keep the trial cheap', 'To stop a placebo effect', 'The dose is raised later to find the optimum.'],
      ['What is a double-blind trial?', 'Neither patients nor doctors know who gets the drug', 'The patients don’t know, but the doctors do', 'Two different drugs are tested at once', 'The drug is tested twice on each patient', 'This removes bias from both sides.'],
      ['What is a placebo?', 'A dummy treatment with no drug in it', 'A drug given at a very low dose', 'A drug tested on animals', 'A drug from a plant', 'Given to a control group for comparison.'],
      ['Why are results peer reviewed?', 'Other scientists check them to prevent false claims', 'To make the drug cheaper', 'To test the drug on more patients', 'So the drug can be patented', 'This happens before publication.']
    ],
    'Making monoclonal antibodies': [
      ['What are monoclonal antibodies?', 'Identical antibodies from a single clone of cells', 'Antibodies that bind to many antigens', 'Antibodies made by phagocytes', 'Antibodies taken from a recovered patient', 'They all bind to the same antigen.'],
      ['What is the first step in making monoclonal antibodies?', 'Injecting a mouse with the antigen', 'Cloning a hybridoma cell', 'Fusing a lymphocyte with a tumour cell', 'Purifying the antibodies', 'The mouse’s lymphocytes then make the antibody.'],
      ['What is a hybridoma cell?', 'A lymphocyte fused with a tumour cell', 'A tumour cell infected with a virus', 'A phagocyte fused with a red blood cell', 'A lymphocyte that has divided by mitosis', 'It divides like a tumour cell and makes antibody like a lymphocyte.'],
      ['Why are lymphocytes fused with tumour cells?', 'Lymphocytes make antibody but can’t divide; tumour cells divide fast', 'Tumour cells make more antibodies than lymphocytes', 'Lymphocytes need the tumour cell’s nucleus to survive', 'It stops the mouse becoming ill', 'The hybridoma gets both abilities.'],
      ['Why are monoclonal antibodies so useful?', 'They bind to one specific antigen', 'They kill all pathogens in the body', 'They work on viruses and bacteria alike', 'They never cause side effects', 'So they can target one chemical or cell.'],
      ['After a hybridoma cell is cloned, what happens next?', 'The antibodies are collected and purified', 'The mouse is injected with the antigen', 'The cells are fused with lymphocytes', 'The antibodies are injected into a mouse', 'Many identical cells make lots of the same antibody.']
    ],
    'Uses of monoclonal antibodies': [
      ['What do monoclonal antibodies detect in a pregnancy test?', 'The hormone hCG in urine', 'Oestrogen in blood', 'Progesterone in urine', 'FSH in saliva', 'hCG is made by the embryo.'],
      ['How do monoclonal antibodies help treat cancer?', 'They carry a drug or radioactive substance to cancer cells', 'They make cancer cells divide faster', 'They replace damaged cells with stem cells', 'They stop the patient making antibodies', 'They bind to antigens on cancer cells.'],
      ['Why do monoclonal antibodies harm healthy cells less in cancer treatment?', 'They bind only to cancer cells', 'They are given in very small doses', 'They break down quickly in the blood', 'Healthy cells have no antigens', 'The drug reaches the target cells only.'],
      ['What is a disadvantage of monoclonal antibodies?', 'They create more side effects than expected', 'They can’t be used in pregnancy tests', 'They bind to every type of antigen', 'They can only be made in humans', 'So they’re less widely used than hoped.'],
      ['How are monoclonal antibodies used in research?', 'With a fluorescent dye to locate specific molecules', 'To speed up chemical reactions', 'To kill bacteria in cultures', 'To make new hormones', 'They bind to the molecule, and the dye shows where it is.'],
      ['Which is a laboratory use of monoclonal antibodies?', 'Measuring hormone levels in the blood', 'Growing bacteria on agar', 'Cloning plants from cuttings', 'Making vaccines from dead viruses', 'Also detecting pathogens.']
    ],
    'Detecting and identifying plant disease': [
      ['What causes chlorosis (yellow leaves)?', 'Magnesium deficiency', 'Nitrate deficiency', 'Too much light', 'Too much water', 'Magnesium is needed to make chlorophyll.'],
      ['Why does nitrate deficiency cause stunted growth?', 'Nitrate is needed to make proteins', 'Nitrate is needed to make chlorophyll', 'Nitrate is needed for photosynthesis', 'Nitrate is needed to make cellulose', 'Proteins are needed for growth.'],
      ['How do aphids harm plants?', 'They feed on phloem sap and spread viruses', 'They eat the roots so water can’t be absorbed', 'They block the stomata', 'They release fungal spores', 'They weaken the plant.'],
      ['Which is a way to identify a plant disease?', 'Using testing kits with monoclonal antibodies', 'Taking the plant’s temperature', 'Counting its stomata', 'Measuring its transpiration rate', 'Also gardening manuals and laboratories.'],
      ['Which is a sign of plant disease?', 'Spots on leaves', 'Leaves facing the light', 'Flowers opening in the day', 'Roots growing downwards', 'Others: stunted growth, rot, growths, malformed stems.']
    ],
    'Plant defences': [
      ['Which is a physical plant defence?', 'Waxy cuticle', 'Antibacterial chemicals', 'Poisons', 'Mimicry', 'Physical: cell walls, cuticle, bark.'],
      ['How does bark defend a tree?', 'Dead cells fall off, taking pathogens with them', 'It releases poison to kill insects', 'It makes antibodies', 'It curls up when touched', 'A physical defence.'],
      ['Which plants make antibacterial chemicals?', 'Mint and witch hazel', 'Foxgloves and tobacco', 'Roses and tomatoes', 'Cacti and holly', 'A chemical defence.'],
      ['Which is a mechanical adaptation?', 'Thorns', 'Poisons', 'Antibacterial chemicals', 'Waxy cuticle', 'Mechanical: thorns, hairs, drooping leaves, mimicry.'],
      ['How does mimicry protect a plant?', 'It tricks animals, e.g. looking like it already has eggs', 'It makes a bitter chemical so animals spit it out', 'It grows a thick waxy cuticle over its leaves', 'It sheds layers of bark that carry pathogens off', 'Butterflies avoid laying eggs where eggs already seem to be.'],
      ['Why do some plants make poisons?', 'To deter herbivores', 'To kill bacteria on their leaves', 'To attract pollinators', 'To speed up photosynthesis', 'E.g. tobacco, foxgloves, deadly nightshade.']
    ]
  });
  Q('bbio', {
    'Photosynthesis': [
      ['What is the word equation for photosynthesis?', 'Carbon dioxide + water → glucose + oxygen', 'Glucose + oxygen → carbon dioxide + water', 'Carbon dioxide + oxygen → glucose + water', 'Glucose + water → carbon dioxide + oxygen', 'Respiration is the reverse.'],
      ['What is the balanced symbol equation for photosynthesis?', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', '6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O', '3CO₂ + 3H₂O → C₆H₁₂O₆ + 3O₂', 'Six of each reactant and six oxygen molecules.'],
      ['Why is photosynthesis endothermic?', 'It takes in energy as light', 'It releases energy as heat', 'It happens only in warm conditions', 'It uses energy from respiration', 'Energy is transferred from the environment.'],
      ['Where does photosynthesis happen?', 'Chloroplasts', 'Mitochondria', 'Ribosomes', 'Cytoplasm', 'Chlorophyll in chloroplasts absorbs the light.'],
      ['How does carbon dioxide get into a leaf?', 'It diffuses in through the stomata', 'It travels up the xylem from the roots', 'It is made by the palisade cells', 'It is pumped in by active transport', 'Water comes up the xylem; CO₂ comes in through the stomata.'],
      ['What happens to the oxygen made in photosynthesis?', 'It diffuses out or is used in respiration', 'It is turned into glucose', 'It is stored as starch', 'It is carried in the phloem', 'Leaves out through the stomata.']
    ],
    'Rate of photosynthesis': [
      ['What is a limiting factor?', 'The factor in shortest supply that stops the rate rising', 'The factor that always has the biggest effect', 'The factor that kills the plant if too high', 'The factor kept the same in an experiment', 'Increasing other factors won’t help until it is raised.'],
      ['A graph of rate against light intensity levels off. Why?', 'Another factor, such as CO₂ or temperature, is now limiting', 'The plant has run out of chlorophyll', 'The enzymes have denatured', 'Light has stopped reaching the leaf', 'Light is no longer the limiting factor.'],
      ['Why does the rate of photosynthesis fall at high temperatures?', 'The enzymes denature', 'The stomata close in the light', 'Chlorophyll absorbs less light', 'Carbon dioxide escapes faster', 'Above the optimum the enzymes change shape.'],
      ['Why does a lack of magnesium reduce photosynthesis?', 'Less chlorophyll is made, so less light is absorbed', 'Less glucose can be turned into starch', 'Fewer stomata are able to open', 'The plant can’t take in water', 'Magnesium is needed for chlorophyll.'],
      ['Why do growers burn paraffin heaters in greenhouses?', 'They raise both temperature and carbon dioxide', 'They provide extra light at night', 'They kill pests that eat the crop', 'They add water vapour to the air', 'Two limiting factors at once.'],
      ['Which would NOT increase the rate of photosynthesis in a cold, dim greenhouse?', 'Adding more oxygen', 'Adding heaters', 'Adding lamps', 'Adding carbon dioxide', 'Oxygen is a product, not a factor that limits photosynthesis.']
    ],
    'Inverse square law and light': [
      ['What is the inverse square law for light intensity?', 'Intensity ∝ 1 ÷ distance²', 'Intensity ∝ distance²', 'Intensity ∝ 1 ÷ distance', 'Intensity ∝ distance', 'Intensity falls with the square of the distance.'],
      ['A lamp is moved twice as far from pondweed. What happens to the light intensity?', 'It falls to a quarter', 'It halves', 'It doubles', 'It falls to an eighth', '1 ÷ 2² = ¼.'],
      ['A lamp is moved three times as far away. What fraction of the light intensity is left?', 'One ninth', 'One third', 'One sixth', 'One twenty-seventh', '1 ÷ 3² = 1/9.'],
      ['A lamp is moved from 20 cm to 10 cm. What happens to the light intensity?', 'It increases four times', 'It doubles', 'It halves', 'It increases eight times', 'Half the distance → 2² = 4 times as bright.'],
      ['Why does moving a lamp away from pondweed slow photosynthesis so quickly?', 'Light intensity falls with the square of the distance', 'The lamp heats the water less', 'The pondweed runs out of carbon dioxide', 'The bubbles become harder to count', 'A small move makes a big drop in intensity.']
    ],
    'Uses of glucose in plants': [
      ['Why do plants store glucose as starch?', 'Starch is insoluble, so it doesn’t affect osmosis', 'Starch releases energy faster than glucose', 'Starch is needed to make cell walls', 'Starch can be carried in the xylem', 'Lots of soluble glucose would draw water into cells.'],
      ['What do plants make from glucose to strengthen cell walls?', 'Cellulose', 'Starch', 'Lipids', 'Glycogen', 'Cellulose is a structural carbohydrate.'],
      ['What do plants need with glucose to make amino acids?', 'Nitrate ions from the soil', 'Magnesium ions from the soil', 'Oxygen from the air', 'Carbon dioxide from the air', 'Amino acids then build proteins.'],
      ['Where do plants often store fats and oils?', 'Seeds', 'Roots only', 'Xylem', 'Guard cells', 'An energy store for germination.'],
      ['Which use of glucose releases energy for the plant?', 'Respiration', 'Making cellulose', 'Making starch', 'Making amino acids', 'Respiration releases energy for all life processes.']
    ],
    'Aerobic respiration': [
      ['What is the word equation for aerobic respiration?', 'Glucose + oxygen → carbon dioxide + water', 'Carbon dioxide + water → glucose + oxygen', 'Glucose → lactic acid', 'Glucose → ethanol + carbon dioxide', 'It releases energy.'],
      ['Where does most aerobic respiration happen?', 'Mitochondria', 'Chloroplasts', 'Ribosomes', 'Nucleus', 'Mitochondria are the site of aerobic respiration.'],
      ['Is respiration exothermic or endothermic?', 'Exothermic: it releases energy', 'Endothermic: it takes in energy', 'Exothermic in animals, endothermic in plants', 'Neither: no energy is transferred', 'Photosynthesis is the endothermic one.'],
      ['Which is NOT a use of energy from respiration?', 'Photosynthesis', 'Muscle contraction', 'Building larger molecules', 'Keeping warm', 'Photosynthesis uses light energy.'],
      ['Why does aerobic respiration release more energy than anaerobic?', 'Glucose is completely oxidised', 'It happens in the cytoplasm', 'It produces lactic acid', 'It uses more glucose per second', 'Anaerobic respiration oxidises glucose only partly.'],
      ['When does respiration happen?', 'Continuously, in all living cells', 'Only during the day', 'Only in animal cells', 'Only when exercising', 'Plants respire day and night too.']
    ],
    'Anaerobic respiration': [
      ['What is made by anaerobic respiration in muscles?', 'Lactic acid', 'Ethanol and carbon dioxide', 'Carbon dioxide and water', 'Glucose and oxygen', 'Yeast and plants make ethanol and CO₂.'],
      ['What is made by anaerobic respiration in yeast?', 'Ethanol and carbon dioxide', 'Lactic acid', 'Carbon dioxide and water', 'Lactic acid and carbon dioxide', 'This is fermentation.'],
      ['What is fermentation?', 'Anaerobic respiration in yeast', 'Aerobic respiration in bacteria', 'Breakdown of lactic acid in the liver', 'Photosynthesis without light', 'It is used in bread and alcohol.'],
      ['Why does bread dough rise?', 'Yeast makes carbon dioxide', 'Yeast makes ethanol', 'Yeast makes lactic acid', 'Yeast makes oxygen', 'The gas is trapped in the dough.'],
      ['When do muscles respire anaerobically?', 'When not enough oxygen reaches them', 'When they are resting', 'When there is too much glucose', 'When the body is too cold', 'E.g. during vigorous exercise.'],
      ['Why does anaerobic respiration release less energy?', 'Glucose is not completely oxidised', 'It uses less glucose', 'It happens in the mitochondria', 'It needs light', 'Lactic acid still contains chemical energy.']
    ],
    'Response to exercise': [
      ['Why does heart rate increase during exercise?', 'To get oxygenated blood to the muscles faster', 'To cool the body down', 'To remove lactic acid from the lungs', 'To make more red blood cells', 'Muscles need more oxygen and glucose.'],
      ['Why do breathing rate and breath volume increase in exercise?', 'To take in more oxygen and remove more CO₂', 'To cool the lungs', 'To make the alveoli larger', 'To remove lactic acid in the breath', 'More gas exchange.'],
      ['What causes muscle fatigue?', 'Muscles tire and stop contracting efficiently', 'Muscles run out of mitochondria', 'Blood stops flowing to the muscles', 'The heart stops pumping', 'Lactic acid builds up from anaerobic respiration.'],
      ['(HT) What is oxygen debt?', 'Extra oxygen needed after exercise to react with lactic acid', 'Oxygen used up in aerobic respiration', 'The oxygen breathed in during exercise', 'The lack of oxygen in the blood at rest', 'This is why you keep breathing hard afterwards.'],
      ['(HT) Where is lactic acid converted back into glucose?', 'Liver', 'Muscles', 'Kidneys', 'Lungs', 'The blood carries it there.'],
      ['(HT) Why do you keep breathing deeply after exercise has stopped?', 'To repay the oxygen debt', 'To warm the muscles up', 'To make more lactic acid', 'To push blood back to the heart', 'Oxygen reacts with the lactic acid.']
    ],
    'Metabolism': [
      ['What is metabolism?', 'The sum of all reactions in a cell or body', 'The rate at which you digest food', 'The release of energy by respiration only', 'The breakdown of proteins into urea', 'Respiration is just one metabolic reaction.'],
      ['How is a lipid molecule formed?', 'One glycerol joined to three fatty acids', 'Three glycerols joined to one fatty acid', 'Many glucose molecules joined together', 'Amino acids joined in a chain', 'Lipase reverses this.'],
      ['What is formed when excess amino acids are broken down?', 'Urea', 'Glycogen', 'Lactic acid', 'Cellulose', 'Urea is excreted by the kidneys.'],
      ['Which molecules are made by joining glucose molecules?', 'Starch, glycogen and cellulose', 'Proteins, lipids and urea', 'Amino acids and fatty acids', 'DNA and RNA', 'All are carbohydrates.'],
      ['What controls nearly all metabolic reactions?', 'Enzymes', 'Hormones', 'Nerves', 'Antibodies', 'Enzymes are biological catalysts.']
    ]
  });
  Q('bhom', {
    'What homeostasis is': [
      ['What is homeostasis?', 'Keeping internal conditions at optimum levels', 'Responding to stimuli with reflexes', 'Releasing hormones into the blood', 'Removing waste from the body', 'It maintains optimum conditions despite changes.'],
      ['Why is homeostasis important?', 'Enzymes and cells only work well in narrow ranges', 'It makes the body grow faster', 'It stops pathogens entering', 'It increases the metabolic rate', 'E.g. temperature, pH and water levels.'],
      ['Which is NOT one of the conditions controlled by homeostasis in humans?', 'Heart rate during exercise', 'Blood glucose concentration', 'Body temperature', 'Water levels', 'The three named in the spec are glucose, temperature and water.'],
      ['How do the nervous and endocrine systems differ?', 'Nerves are fast and short-lived; hormones are slower and last longer', 'Hormones are fast; nerves are slow', 'Both use electrical impulses', 'Nerves use the blood; hormones use neurones', 'Nervous = electrical; endocrine = chemical.']
    ],
    'Control systems': [
      ['What do receptors do?', 'Detect stimuli', 'Bring about responses', 'Process information', 'Secrete hormones', 'E.g. light receptors in the eye.'],
      ['Which is an effector?', 'A muscle', 'The brain', 'A receptor in the skin', 'The spinal cord', 'Effectors are muscles or glands.'],
      ['How do glands respond as effectors?', 'They secrete hormones', 'They contract', 'They detect changes', 'They send impulses', 'Muscles contract; glands secrete.'],
      ['What is a stimulus?', 'A change in the environment', 'A response by a muscle', 'A chemical messenger', 'A nerve impulse', 'It can be inside or outside the body.'],
      ['Which is a coordination centre?', 'Pancreas', 'Retina', 'Skeletal muscle', 'Sweat gland', 'The brain, spinal cord and pancreas receive and process information.']
    ],
    'Structure of the nervous system': [
      ['What is the CNS made of?', 'The brain and spinal cord', 'The brain and nerves', 'The spinal cord and receptors', 'The sensory and motor neurones', 'It coordinates the response.'],
      ['What does a sensory neurone do?', 'Carries impulses from receptors to the CNS', 'Carries impulses from the CNS to effectors', 'Connects neurones inside the CNS', 'Releases hormones into the blood', 'Motor neurones carry impulses to effectors.'],
      ['What is a synapse?', 'A gap between two neurones', 'The end of a motor neurone', 'A type of receptor', 'The insulating layer on a neurone', 'Chemicals diffuse across it.'],
      ['How does an impulse cross a synapse?', 'A chemical diffuses across the gap', 'The impulse jumps across electrically', 'Blood carries it across', 'The neurones touch and pass it on', 'The chemical triggers an impulse in the next neurone.'],
      ['What is the correct order?', 'Stimulus, receptor, coordinator, effector, response', 'Receptor, stimulus, effector, coordinator, response', 'Stimulus, coordinator, receptor, response, effector', 'Stimulus, effector, coordinator, receptor, response', 'The general pathway of a nervous response.'],
      ['Which neurone carries impulses from the CNS to a muscle?', 'Motor neurone', 'Sensory neurone', 'Relay neurone', 'Optic neurone', 'Relay neurones link sensory to motor neurones.']
    ],
    'Reflex arcs': [
      ['What is a reflex action?', 'An automatic, rapid response not involving the conscious brain', 'A response you decide on after thinking', 'A slow response controlled by hormones', 'A learned response to a stimulus', 'E.g. pulling your hand from a hot object.'],
      ['Why are reflexes so fast?', 'The impulse doesn’t go to the conscious brain', 'Reflex neurones have no synapses', 'Reflexes use hormones instead of nerves', 'The impulse travels in the blood', 'No time is spent deciding.'],
      ['What is the order of a reflex arc?', 'Receptor, sensory, relay, motor, effector', 'Receptor, motor, relay, sensory, effector', 'Effector, motor, relay, sensory, receptor', 'Receptor, relay, sensory, motor, effector', 'Relay neurones are in the spinal cord.'],
      ['Where is the relay neurone in a reflex arc?', 'Spinal cord', 'Cerebral cortex', 'Muscle', 'Skin', 'Or an unconscious part of the brain.'],
      ['Which is an example of a reflex?', 'The pupil narrowing in bright light', 'Catching a ball', 'Writing your name', 'Choosing what to eat', 'Reflexes protect the body.']
    ],
    'The brain': [
      ['Which part of the brain controls memory, language and consciousness?', 'Cerebral cortex', 'Cerebellum', 'Medulla', 'Hypothalamus', 'The cerebral cortex handles higher functions.'],
      ['What does the cerebellum do?', 'Coordinates muscle activity and balance', 'Controls heartbeat and breathing', 'Controls memory and language', 'Releases hormones', 'Damage affects balance and movement.'],
      ['What does the medulla control?', 'Unconscious activities like heartbeat and breathing', 'Conscious thought, memory and language', 'Coordination of muscles and balance', 'The release of hormones from the thyroid', 'Automatic functions.'],
      ['Which is a way neuroscientists study the brain?', 'MRI scanning', 'Counting neurones by hand', 'Measuring blood glucose', 'Using a potometer', 'Also studying brain damage and electrical stimulation.'],
      ['Why is treating brain damage difficult?', 'The brain is complex, delicate and hard to reach', 'The brain has no blood supply', 'Brain cells divide too quickly', 'Drugs can’t reach any part of the body', 'Some areas are hard to access and easily damaged.']
    ],
    'The eye': [
      ['What does the cornea do?', 'Refracts light into the eye', 'Controls how much light enters', 'Contains light receptors', 'Protects the eye as a white outer layer', 'The cornea is the transparent front.'],
      ['Which part contains the light receptor cells?', 'Retina', 'Lens', 'Iris', 'Cornea', 'Rods and cones.'],
      ['What does the iris do?', 'Controls the size of the pupil', 'Focuses light on the retina', 'Carries impulses to the brain', 'Changes the shape of the lens', 'Its muscles widen or narrow the pupil.'],
      ['What happens to the iris in bright light?', 'Circular muscles contract and the pupil narrows', 'Radial muscles contract and the pupil widens', 'Circular muscles relax and the pupil narrows', 'Both sets relax and the pupil closes', 'Less light enters to protect the retina.'],
      ['Which cells in the retina detect colour?', 'Cones', 'Rods', 'Ciliary cells', 'Sclera cells', 'Rods work in dim light.'],
      ['What carries impulses from the retina to the brain?', 'Optic nerve', 'Suspensory ligaments', 'Ciliary muscles', 'Spinal cord', 'The optic nerve is a bundle of sensory neurones.'],
      ['What is the sclera?', 'The tough white outer layer of the eye', 'The coloured part of the eye', 'The hole that lets light in', 'The layer of light receptors', 'It protects the eye.']
    ],
    'Focusing and eye defects': [
      ['What is accommodation?', 'Changing the lens shape to focus near or far', 'Changing the pupil size in bright light', 'Light bending as it enters the cornea', 'The brain joining two images', 'Ciliary muscles and suspensory ligaments do this.'],
      ['How does the eye focus on a near object?', 'Ciliary muscles contract, ligaments loosen, lens fattens', 'Ciliary muscles relax, ligaments tighten, lens thins', 'Ciliary muscles contract, ligaments tighten, lens thins', 'The iris narrows the pupil', 'A thicker lens refracts light more.'],
      ['How does the eye focus on a distant object?', 'Ciliary muscles relax, ligaments tighten, lens thins', 'Ciliary muscles contract, ligaments loosen, lens fattens', 'Ciliary muscles relax, ligaments loosen, lens fattens', 'The pupil widens', 'A thinner lens refracts light less.'],
      ['What is myopia?', 'Short sight: distant objects are blurred', 'Long sight: near objects are blurred', 'Colour blindness', 'Not seeing in dim light', 'Light focuses in front of the retina.'],
      ['Which lens corrects myopia?', 'Concave lens', 'Convex lens', 'Cylindrical lens', 'No lens: only surgery works', 'A concave lens spreads light out first.'],
      ['Where does light focus in someone with hyperopia?', 'Behind the retina', 'In front of the retina', 'On the cornea', 'On the lens', 'Long sight; corrected with a convex lens.']
    ],
    'Controlling body temperature': [
      ['Where is the thermoregulatory centre?', 'In the brain', 'In the skin', 'In the pancreas', 'In the liver', 'It monitors blood temperature.'],
      ['What is vasodilation?', 'Blood vessels supplying skin capillaries widen', 'Blood vessels supplying skin capillaries narrow', 'Sweat glands release sweat', 'Muscles contract rapidly', 'More blood flows near the surface, losing heat.'],
      ['How does sweating cool you down?', 'Sweat evaporates, transferring energy from the skin', 'Sweat absorbs heat from the air', 'Sweat stops blood reaching the skin', 'Sweat makes the skin reflect sunlight', 'Evaporation takes energy away.'],
      ['How does shivering warm you up?', 'Muscle contractions need respiration, releasing heat', 'It moves blood away from the skin', 'It reduces sweating', 'It makes the hairs stand up', 'Respiration is exothermic.'],
      ['What happens to blood vessels in the skin when you are cold?', 'They constrict, so less heat is lost', 'They dilate, so more heat is lost', 'They burst', 'They stay the same', 'Vasoconstriction keeps warm blood away from the surface.'],
      ['Which receptors send information about skin temperature to the brain?', 'Temperature receptors in the skin', 'Rods and cones', 'Pressure receptors in the stomach', 'Chemical receptors in the tongue', 'The brain also has its own receptors for blood temperature.']
    ],
    'The endocrine system': [
      ['What is a hormone?', 'A chemical messenger carried in the blood', 'An electrical impulse along a neurone', 'An enzyme that digests food', 'A protein that fights pathogens', 'It acts on a target organ.'],
      ['Why is the pituitary called the master gland?', 'Its hormones make other glands release hormones', 'It is the largest gland in the human body', 'It controls every reflex arc in the body', 'It makes insulin, adrenaline and thyroxine', 'E.g. TSH acts on the thyroid.'],
      ['Which gland makes thyroxine?', 'Thyroid', 'Pituitary', 'Adrenal gland', 'Pancreas', 'Thyroxine controls metabolic rate.'],
      ['Which gland makes adrenaline?', 'Adrenal glands', 'Thyroid', 'Pituitary', 'Testes', 'For fight or flight.'],
      ['Which hormones does the pancreas make?', 'Insulin and glucagon', 'Oestrogen and progesterone', 'FSH and LH', 'ADH and TSH', 'They control blood glucose.'],
      ['How do hormonal responses compare with nervous ones?', 'Slower, but they last longer', 'Faster, and they last longer', 'Faster, but shorter-lived', 'Exactly the same', 'Hormones travel in the blood.']
    ],
    'Controlling blood glucose': [
      ['What does the pancreas release when blood glucose is too high?', 'Insulin', 'Glucagon', 'Adrenaline', 'Glycogen', 'Insulin lowers blood glucose.'],
      ['What does insulin do?', 'Makes glucose move from the blood into cells', 'Makes the liver release glucose', 'Breaks down glycogen', 'Stops glucose being absorbed in the gut', 'Excess is stored as glycogen.'],
      ['What is glycogen?', 'A store of glucose in liver and muscle cells', 'A hormone from the pancreas', 'An enzyme that digests starch', 'A type of sugar in the blood', 'Glycogen is not glucagon.'],
      ['(HT) What does glucagon do?', 'Makes glycogen turn back into glucose', 'Turns glucose into glycogen', 'Moves glucose into cells', 'Breaks fat into fatty acids', 'It raises blood glucose.'],
      ['(HT) When is glucagon released?', 'When blood glucose is too low', 'When blood glucose is too high', 'After a large meal', 'When the body is too hot', 'E.g. after exercise or fasting.'],
      ['(HT) Why is blood glucose control an example of negative feedback?', 'Insulin and glucagon act against each other to keep it steady', 'One hormone keeps raising the level until it peaks', 'The nervous system switches insulin on and off', 'Glucose levels rise steadily after every meal', 'Any change triggers a response that reverses it.']
    ],
    'Diabetes': [
      ['What causes Type 1 diabetes?', 'The pancreas makes too little insulin', 'Body cells stop responding to insulin', 'Eating too much sugar', 'The liver stores too much glycogen', 'It is usually present from a young age.'],
      ['What causes Type 2 diabetes?', 'Body cells no longer respond to insulin', 'The pancreas makes no insulin at all', 'The kidneys remove too much glucose', 'The body makes too much glucagon', 'Obesity is a major risk factor.'],
      ['How is Type 1 diabetes treated?', 'Insulin injections', 'A carbohydrate-controlled diet only', 'Glucagon tablets', 'Kidney dialysis', 'Doses are matched to food and exercise.'],
      ['How is Type 2 diabetes usually treated first?', 'A carbohydrate-controlled diet and exercise', 'Insulin injections from diagnosis', 'A pancreas transplant', 'Antibiotics', 'Sometimes drugs are added.'],
      ['What is the main risk factor for Type 2 diabetes?', 'Obesity', 'Smoking', 'A viral infection', 'Being very tall', 'Linked to diet and lack of exercise.'],
      ['Why might glucose appear in the urine of someone with diabetes?', 'Blood glucose is so high not all of it is reabsorbed', 'The kidneys make glucose', 'Insulin is excreted in urine', 'Glycogen breaks down in the bladder', 'Normally all glucose is reabsorbed.']
    ],
    'Maintaining water balance': [
      ['Which water loss is controlled by the kidneys?', 'Water lost in urine', 'Water lost in breath', 'Water lost in sweat', 'Water lost through the skin', 'Breath and sweat losses can’t be controlled.'],
      ['What is deamination?', 'Breaking down excess amino acids in the liver to form ammonia', 'Joining amino acids into proteins at the ribosomes', 'Removing excess water from the blood in the kidney', 'Turning excess glucose into glycogen in the liver', 'Ammonia is then turned into urea.'],
      ['Why is ammonia converted to urea?', 'Ammonia is toxic', 'Urea contains more energy', 'Ammonia can’t dissolve in water', 'Urea is needed to make proteins', 'Urea is safer to excrete.'],
      ['(HT) Which gland releases ADH?', 'Pituitary', 'Pancreas', 'Adrenal', 'Thyroid', 'ADH is anti-diuretic hormone.'],
      ['(HT) What does ADH do?', 'Makes kidney tubules more permeable, so more water is reabsorbed', 'Makes kidney tubules less permeable, so more water is lost', 'Removes urea from the blood', 'Converts ammonia to urea', 'Less, more concentrated urine.'],
      ['(HT) When is more ADH released?', 'When the blood is too concentrated', 'When the blood is too dilute', 'After drinking lots of water', 'When blood glucose is high', 'E.g. when dehydrated.'],
      ['Why is it a problem if body cells gain too much water?', 'They swell by osmosis and don’t work properly', 'They lose all their glucose', 'They stop respiring completely', 'Their DNA becomes damaged', 'Water moves in and out by osmosis.']
    ],
    'The kidney': [
      ['What happens during filtration in the kidney?', 'Small molecules are squeezed out of the blood into the tubule', 'All the glucose is reabsorbed', 'Large proteins are removed from the blood', 'Urine is stored before release', 'Water, glucose, ions and urea are filtered.'],
      ['Which stay in the blood and are not filtered?', 'Proteins and blood cells', 'Glucose and urea', 'Water and ions', 'Urea and water', 'They are too large.'],
      ['What is selective reabsorption?', 'Taking back useful substances such as glucose into the blood', 'Squeezing small molecules out of the blood into the tubule', 'Removing all the urea from the blood into the bladder', 'Choosing which proteins pass from the blood into urine', 'All glucose and the water and ions needed.'],
      ['Which substance is normally all reabsorbed?', 'Glucose', 'Urea', 'Water', 'Sodium ions', 'Glucose in urine suggests diabetes.'],
      ['What does urine contain?', 'Urea, excess water and excess ions', 'Glucose, protein and urea', 'Blood cells and water', 'Glycogen and urea', 'It goes to the bladder.']
    ],
    'Kidney failure': [
      ['Why does dialysis fluid contain the same glucose concentration as normal blood?', 'So glucose doesn’t diffuse out of the blood', 'So glucose diffuses into the blood', 'So urea is attracted out', 'So the membrane doesn’t break', 'Only urea and excess ions diffuse out.'],
      ['Why does dialysis fluid contain no urea?', 'So urea diffuses out of the blood', 'So urea diffuses into the blood', 'Because urea would block the membrane', 'Because urea is reabsorbed', 'A steep concentration gradient.'],
      ['What separates blood and dialysis fluid?', 'A partially permeable membrane', 'A fully permeable membrane', 'A layer of kidney cells', 'An impermeable plastic sheet', 'Small molecules can cross it.'],
      ['What is the main risk of a kidney transplant?', 'Rejection by the immune system', 'The new kidney makes too much urine', 'The patient needs dialysis every day', 'The kidney can’t filter blood', 'Immunosuppressants reduce this risk.'],
      ['Why are immunosuppressant drugs a problem?', 'They make the patient more likely to catch infections', 'They damage the new kidney', 'They raise blood glucose', 'They must be injected into the kidney', 'They weaken the immune system.'],
      ['Which is an advantage of a transplant over dialysis?', 'No hours on a machine several times a week', 'No surgery is needed', 'There is no risk of rejection', 'Donor kidneys are easy to get', 'Dialysis is time-consuming and restrictive.']
    ],
    'Adrenaline and thyroxine': [
      ['When is adrenaline released?', 'In times of fear or stress', 'After eating a meal', 'When blood is too dilute', 'During sleep', 'It prepares the body for fight or flight.'],
      ['What does adrenaline do?', 'Increases heart rate, boosting oxygen and glucose to muscles and brain', 'Lowers blood glucose by moving it into cells', 'Increases the metabolic rate for growth', 'Makes the kidney reabsorb more water', 'Fight or flight.'],
      ['What does thyroxine do?', 'Stimulates the basal metabolic rate', 'Controls blood glucose', 'Controls water balance', 'Triggers ovulation', 'It is also important for growth and development.'],
      ['Which hormone makes the thyroid release thyroxine?', 'TSH', 'FSH', 'ADH', 'LH', 'Thyroid-stimulating hormone from the pituitary.'],
      ['What happens when thyroxine levels are high?', 'TSH release is inhibited', 'More TSH is released', 'Adrenaline is released', 'Insulin is released', 'Negative feedback brings the level down.']
    ],
    'Hormones in human reproduction': [
      ['Where is oestrogen made?', 'Ovaries', 'Testes', 'Pituitary', 'Uterus', 'It is the main female reproductive hormone.'],
      ['Where is testosterone made?', 'Testes', 'Ovaries', 'Pituitary', 'Adrenal glands', 'It stimulates sperm production.'],
      ['How often is an egg released after puberty?', 'About every 28 days', 'About every 7 days', 'About every 14 days', 'About every 3 months', 'This is ovulation.'],
      ['What do reproductive hormones cause at puberty?', 'Secondary sex characteristics', 'Faster reflexes', 'Higher blood glucose', 'Lower metabolic rate', 'E.g. breasts, facial hair, a deeper voice.']
    ],
    'The menstrual cycle': [
      ['What does FSH do?', 'Causes an egg to mature in the ovary', 'Stimulates the release of an egg', 'Maintains the uterus lining', 'Makes the uterus lining break down', 'FSH is from the pituitary.'],
      ['What does LH do?', 'Stimulates ovulation', 'Causes an egg to mature', 'Thickens the uterus lining', 'Maintains the uterus lining', 'LH is from the pituitary.'],
      ['What does oestrogen do in the menstrual cycle?', 'Causes the uterus lining to thicken', 'Maintains the uterus lining after ovulation', 'Causes an egg to mature', 'Triggers menstruation', 'Progesterone maintains it.'],
      ['What does progesterone do?', 'Maintains the uterus lining', 'Makes an egg mature', 'Stimulates ovulation', 'Causes the lining to break down', 'When it falls, the lining breaks down.'],
      ['On roughly which day is an egg released?', 'Day 14', 'Day 1', 'Day 4', 'Day 28', 'Ovulation is mid-cycle.'],
      ['(HT) What does oestrogen do to FSH?', 'Inhibits it', 'Stimulates it', 'Has no effect', 'Turns it into LH', 'Oestrogen also stimulates LH release.'],
      ['Where is progesterone made after ovulation?', 'The empty follicle in the ovary', 'The pituitary gland', 'The uterus lining', 'The egg itself', 'It is made by the follicle left behind.']
    ],
    'Contraception': [
      ['How does the combined pill prevent pregnancy?', 'Its hormones inhibit FSH so no eggs mature', 'It kills sperm', 'It stops sperm reaching the egg', 'It removes the uterus lining', 'Oestrogen and progesterone in the pill.'],
      ['Which is a barrier method of contraception?', 'Condom', 'Implant', 'IUD', 'Pill', 'Barriers stop sperm reaching the egg.'],
      ['Which contraceptive also protects against STDs?', 'Condom', 'Pill', 'Implant', 'IUD', 'A barrier stops body fluids being exchanged.'],
      ['What do spermicidal agents do?', 'Kill or disable sperm', 'Stop an egg maturing', 'Stop implantation', 'Thicken the uterus lining', 'Often used with a barrier method.'],
      ['How do injections and implants work?', 'They slowly release progesterone', 'They release FSH to mature eggs', 'They kill sperm in the vagina', 'They block the oviducts', 'Progesterone stops eggs maturing and being released.'],
      ['Which is a surgical method of contraception?', 'Sterilisation', 'IUD', 'Diaphragm', 'Skin patch', 'Male or female sterilisation.']
    ],
    'Treating infertility': [
      ['Which hormones are given as a fertility drug?', 'FSH and LH', 'Oestrogen and progesterone', 'Insulin and glucagon', 'ADH and TSH', 'They help eggs mature and be released.'],
      ['What is IVF?', 'Fertilising eggs with sperm in a laboratory', 'Injecting sperm into the uterus', 'Taking FSH tablets only', 'Transplanting an ovary', 'In vitro fertilisation.'],
      ['In IVF, what happens after the fertilised eggs develop into embryos?', 'One or two embryos are put into the uterus', 'The embryos are frozen forever', 'The mother is given more FSH', 'The eggs are collected', 'At the stage of tiny balls of cells.'],
      ['Which is a drawback of IVF?', 'It can lead to multiple births, a risk to mother and babies', 'It cannot work unless the father takes hormones', 'It always results in twins or triplets', 'The embryos are always rejected by the uterus', 'Also stressful and with low success rates.'],
      ['What is an ethical issue with IVF?', 'What happens to unused embryos', 'It uses the father’s sperm', 'It is done in a laboratory', 'It needs hormones', 'Some object to embryo screening too.']
    ],
    'Negative feedback': [
      ['What is negative feedback?', 'A change triggers a response that reverses it', 'A change triggers a response that increases it', 'A response that happens only once', 'A reflex that uses hormones', 'It keeps levels steady.'],
      ['Which is an example of negative feedback?', 'High blood glucose leads to insulin, which lowers it', 'Adrenaline raising heart rate in danger', 'A reflex pulling your hand from a flame', 'Shoots growing towards light', 'The response cancels out the change.'],
      ['(HT) What controls the level of thyroxine?', 'TSH from the pituitary', 'Insulin from the pancreas', 'ADH from the pituitary', 'Adrenaline from the adrenal glands', 'High thyroxine inhibits TSH.'],
      ['(HT) Blood becomes too dilute. What happens?', 'Less ADH is released, so more water is lost', 'More ADH is released, so less water is lost', 'More insulin is released', 'Sweating increases', 'More, dilute urine.']
    ],
    'Phototropism and gravitropism': [
      ['What is phototropism?', 'Growth in response to light', 'Growth in response to gravity', 'Growth in response to water', 'Growth in response to touch', 'Gravitropism is the response to gravity.'],
      ['Where is auxin made?', 'The tips of shoots and roots', 'The leaves only', 'The xylem', 'The flowers', 'Unequal distribution causes unequal growth.'],
      ['Why does a shoot bend towards light?', 'Auxin moves to the shaded side, which grows faster', 'Auxin moves to the lit side, which grows faster', 'Light kills the cells on the shaded side', 'Auxin is destroyed on the shaded side', 'Cells on the shaded side elongate more.'],
      ['Why does a root grow downwards?', 'Auxin on the lower side inhibits growth there', 'Auxin on the lower side stimulates growth there', 'Roots grow away from light', 'Gravity pulls the cells down', 'In roots, auxin inhibits growth.'],
      ['What do gibberellins do?', 'Start seed germination', 'Ripen fruit', 'Make roots grow down', 'Kill weeds', 'Ethene ripens fruit.'],
      ['What does ethene control?', 'Cell division and fruit ripening', 'Seed germination', 'Phototropism', 'Water uptake', 'It is a gas.']
    ],
    'Uses of plant hormones': [
      ['Why are auxins used as selective weed killers?', 'Broad-leaved weeds grow too fast and die, but grasses don’t', 'They kill every plant they are sprayed on, crops included', 'They stop the seeds of all weeds from germinating', 'They make grasses grow tall enough to shade out weeds', 'Cereal crops are narrow-leaved.'],
      ['What are rooting powders used for?', 'Making cuttings grow roots quickly', 'Ripening fruit in storage', 'Ending seed dormancy', 'Killing weeds in lawns', 'They contain auxin.'],
      ['Why is fruit picked unripe and treated with ethene later?', 'Unripe fruit is less easily damaged in transport', 'Ethene makes fruit bigger', 'Unripe fruit tastes better', 'Ethene kills bacteria on fruit', 'It ripens on arrival.'],
      ['Which hormone is used to grow larger seedless fruit?', 'Gibberellins', 'Auxin', 'Ethene', 'Insulin', 'Gibberellins also promote flowering.'],
      ['How do gibberellins help brewers and growers?', 'They end seed dormancy so seeds germinate', 'They stop fruit ripening', 'They make roots grow faster', 'They kill pests', 'Germination can be controlled.']
    ]
  });
  Q('binh', {
    'Sexual and asexual reproduction': [
      ['What is sexual reproduction?', 'The fusion of male and female gametes', 'Reproduction from a single parent by mitosis', 'The production of clones from cuttings', 'The division of a cell into two identical cells', 'It mixes genetic information, giving variation.'],
      ['What are the gametes in flowering plants?', 'Pollen and egg cells', 'Sperm and egg cells', 'Spores and seeds', 'Runners and bulbs', 'Animals have sperm and eggs.'],
      ['Which type of cell division is used in asexual reproduction?', 'Mitosis only', 'Meiosis only', 'Both mitosis and meiosis', 'Binary fission and meiosis', 'Offspring are clones of the parent.'],
      ['Why are offspring from asexual reproduction identical?', 'There is no mixing of genetic information', 'They are made by meiosis', 'They come from two parents', 'Their genes mutate less', 'They are clones.'],
      ['How are gametes made?', 'By meiosis', 'By mitosis', 'By binary fission', 'By fertilisation', 'Meiosis halves the chromosome number.']
    ],
    'Meiosis': [
      ['How many times does a cell divide in meiosis?', 'Twice', 'Once', 'Three times', 'Four times', 'One cell → four gametes.'],
      ['How many cells does meiosis produce from one cell?', 'Four', 'Two', 'One', 'Eight', 'Each is genetically different.'],
      ['How many chromosomes are in a human gamete?', '23', '46', '92', '22', 'Half the normal number.'],
      ['How are the gametes made by meiosis different from each other?', 'They are all genetically different', 'They are all genetically identical', 'They have different numbers of chromosomes', 'Half have no chromosomes', 'This produces variation.'],
      ['What restores the full number of chromosomes?', 'Fertilisation', 'Meiosis', 'Mutation', 'Cytokinesis', '23 + 23 = 46.'],
      ['Where does meiosis happen in humans?', 'Testes and ovaries', 'Bone marrow', 'All body cells', 'Brain and spinal cord', 'In the reproductive organs.'],
      ['After fertilisation, how does the new cell divide?', 'By mitosis', 'By meiosis', 'By binary fission', 'It doesn’t divide', 'As the embryo develops, cells differentiate.']
    ],
    'Advantages of each type': [
      ['What is the main advantage of sexual reproduction?', 'Variation gives a survival advantage if the environment changes', 'Only one parent is needed, so no time is spent finding a mate', 'It is faster and uses less energy than asexual reproduction', 'Many identical offspring can be made when conditions are good', 'Some individuals may survive a change.'],
      ['Which is an advantage of asexual reproduction?', 'No need to find a mate', 'It produces variation', 'It allows selective breeding', 'Offspring are better adapted to change', 'It is also faster and uses less energy.'],
      ['How do malaria parasites reproduce?', 'Asexually in humans and sexually in mosquitoes', 'Sexually in humans and asexually in mosquitoes', 'Only asexually', 'Only sexually', 'They use both.'],
      ['How do strawberry plants reproduce asexually?', 'Runners', 'Bulbs', 'Spores', 'Pollen', 'Daffodils use bulbs.'],
      ['How do many fungi reproduce asexually?', 'By spores', 'By runners', 'By pollen', 'By bulbs', 'They also reproduce sexually for variation.']
    ],
    'DNA and the genome': [
      ['What is the genome?', 'The entire genetic material of an organism', 'A single gene that codes for a protein', 'One chromosome in the nucleus', 'The four bases in DNA', 'The human genome has been fully studied.'],
      ['What is the structure of DNA?', 'A polymer of two strands in a double helix', 'A single straight strand', 'Three strands twisted together', 'A ring of bases', 'Two strands joined by base pairs.'],
      ['Why is studying the human genome useful?', 'To find genes linked to diseases', 'To make people grow taller', 'To stop all mutations', 'To clone humans', 'Also to trace human migration.'],
      ['What does a gene code for?', 'A particular sequence of amino acids, to make a protein', 'A particular sequence of bases, to make DNA', 'A whole chromosome', 'A carbohydrate', 'Proteins are chains of amino acids.']
    ],
    'DNA structure': [
      ['What does a nucleotide consist of?', 'A sugar, a phosphate group and a base', 'A sugar, an amino acid and a base', 'A phosphate group and two bases', 'An amino acid and a phosphate group', 'DNA is a polymer of nucleotides.'],
      ['Which base pairs with A?', 'T', 'C', 'G', 'A', 'A–T and C–G.'],
      ['Which base pairs with C?', 'G', 'T', 'A', 'U', 'A–T and C–G.'],
      ['How many bases code for one amino acid?', 'Three', 'Two', 'Four', 'One', 'The triplet code.'],
      ['One strand of DNA reads ATCG. What does the opposite strand read?', 'TAGC', 'ATCG', 'GCTA', 'CGAT', 'A pairs with T, C with G.'],
      ['What can non-coding DNA do?', 'Switch genes on and off', 'Code for amino acids', 'Make ribosomes', 'Carry oxygen', 'It controls gene expression.'],
      ['What makes up the backbone of DNA?', 'Alternating sugar and phosphate', 'Alternating bases and sugar', 'A chain of amino acids', 'Pairs of bases', 'The bases stick out from the sugars.']
    ],
    'Protein synthesis': [
      ['Where is the copy (template) of a gene made?', 'Nucleus', 'Ribosome', 'Mitochondria', 'Cell membrane', 'It is small enough to leave the nucleus.'],
      ['Where are amino acids joined into proteins?', 'Ribosomes', 'Nucleus', 'Mitochondria', 'Vacuole', 'The ribosome reads the template.'],
      ['How does the ribosome read the template?', 'Three bases at a time', 'One base at a time', 'One whole gene at a time', 'Two bases at a time', 'Each triplet codes for one amino acid.'],
      ['What brings amino acids to the ribosome?', 'Carrier molecules', 'Enzymes', 'Hormones', 'Red blood cells', 'They bring specific amino acids in order.'],
      ['Why does a protein fold into a unique shape?', 'So it can do its job', 'So it can leave the nucleus', 'So it can be copied', 'So it can be digested', 'E.g. an enzyme’s active site.'],
      ['Which is a structural protein?', 'Collagen', 'Amylase', 'Insulin', 'Haemoglobin', 'Enzymes and hormones are also proteins.']
    ],
    'Mutations': [
      ['What is a mutation?', 'A change in the DNA base sequence', 'A change in the number of cells', 'An infection by a virus', 'A change in the environment', 'Mutations happen continuously.'],
      ['What is the effect of most mutations?', 'None, or very little, on the protein', 'A completely new protein', 'Cancer', 'Death of the cell', 'Most don’t change the phenotype.'],
      ['How can a mutation stop an enzyme working?', 'The active site changes shape so the substrate no longer fits', 'The enzyme is made faster than the cell can use it', 'The enzyme is turned into a hormone in the blood', 'The enzyme can no longer leave the nucleus to work', 'The protein’s shape changes.'],
      ['How can a mutation affect a structural protein?', 'It may lose its strength', 'It may become an enzyme', 'It may dissolve in water', 'It may divide faster', 'E.g. collagen.'],
      ['(HT) What can a mutation in non-coding DNA affect?', 'Whether genes are switched on or off', 'The number of chromosomes', 'The shape of the double helix', 'The sugar in each nucleotide', 'Gene expression.']
    ],
    'Genetic inheritance': [
      ['What is a dominant allele?', 'An allele that is expressed even with only one copy', 'An allele expressed only with two copies', 'The allele inherited from the father', 'An allele that causes a disorder', 'Shown by a capital letter.'],
      ['What is a recessive allele?', 'An allele expressed only when two copies are present', 'An allele expressed with one copy', 'An allele that never affects the phenotype', 'An allele on the Y chromosome', 'Shown by a lower case letter.'],
      ['What does homozygous mean?', 'Both alleles are the same', 'Both alleles are different', 'There is only one allele', 'The alleles are on different chromosomes', 'E.g. BB or bb.'],
      ['What does heterozygous mean?', 'Two different alleles', 'Two identical alleles', 'Two dominant alleles', 'No alleles for that gene', 'E.g. Bb.'],
      ['What is a genotype?', 'The combination of alleles', 'The characteristic shown', 'The number of chromosomes', 'The type of gamete', 'E.g. Bb.'],
      ['What is a phenotype?', 'The characteristic shown', 'The combination of alleles', 'The gene for a characteristic', 'The DNA base sequence', 'E.g. brown eyes.'],
      ['Most characteristics are controlled by what?', 'Several genes interacting', 'A single gene', 'The environment only', 'The sex chromosomes', 'Few are single-gene, e.g. fur colour in mice.']
    ],
    'Punnett squares': [
      ['Bb × Bb: what is the ratio of dominant to recessive phenotype?', '3 : 1', '1 : 1', '1 : 2 : 1', 'All dominant', 'BB, Bb, Bb, bb.'],
      ['Bb × bb: what proportion of offspring show the recessive phenotype?', '50%', '25%', '75%', '0%', 'Bb, Bb, bb, bb.'],
      ['BB × bb: what proportion show the dominant phenotype?', '100%', '75%', '50%', '25%', 'All offspring are Bb.'],
      ['Bb × Bb: what proportion of offspring are heterozygous?', '50%', '25%', '75%', '100%', 'Two of the four boxes are Bb.'],
      ['Two brown-eyed parents have a blue-eyed child. Brown (B) is dominant. What are the parents’ genotypes?', 'Bb and Bb', 'BB and Bb', 'BB and BB', 'bb and bb', 'Each must carry b.'],
      ['What does a Punnett square show?', 'The possible combinations of alleles in offspring', 'The order of bases in DNA', 'How chromosomes divide', 'The actual number of offspring', 'It gives probabilities, not certainties.']
    ],
    'Inherited disorders': [
      ['What is polydactyly?', 'Having extra fingers or toes', 'A disorder of cell membranes', 'Being unable to see red and green', 'Thick sticky mucus in the lungs', 'Caused by a dominant allele.'],
      ['Why can polydactyly be passed on by just one parent?', 'It is caused by a dominant allele', 'It is caused by a recessive allele', 'It is on the Y chromosome', 'It is caused by the environment', 'One copy is enough.'],
      ['What type of allele causes cystic fibrosis?', 'Recessive', 'Dominant', 'Codominant', 'Sex-linked dominant', 'A child must inherit it from both parents.'],
      ['What is a carrier?', 'Someone with one recessive allele who doesn’t have the disorder', 'Someone with two recessive alleles who has the disorder', 'Someone with a dominant allele who passes it to every child', 'Someone who spreads a pathogen without showing symptoms', 'E.g. Ff for cystic fibrosis.'],
      ['Two carriers of cystic fibrosis have a child. What is the chance the child has it?', '25%', '50%', '75%', '0%', 'Ff × Ff gives 1 ff in 4.'],
      ['What is embryo screening?', 'Testing embryos for faulty alleles', 'Replacing faulty alleles with working ones', 'Cloning embryos', 'Checking the sex of an embryo for choice', 'E.g. during IVF.'],
      ['What does cystic fibrosis affect?', 'Cell membranes, causing thick mucus', 'The number of fingers and toes', 'Red blood cell shape', 'The nervous system only', 'It affects the lungs and digestive system.']
    ],
    'Sex determination': [
      ['What are the sex chromosomes of a female?', 'XX', 'XY', 'YY', 'X only', 'Males are XY.'],
      ['Which gamete decides the sex of a child?', 'The sperm', 'The egg', 'Both equally', 'Neither', 'Eggs all carry X; sperm carry X or Y.'],
      ['What is the chance of a child being a boy?', '50%', '25%', '75%', '100%', 'Half of sperm carry Y.'],
      ['How many pairs of chromosomes control characteristics but not sex?', '22', '23', '46', '1', 'The 23rd pair is the sex chromosomes.']
    ],
    'Variation': [
      ['What is variation?', 'Differences in characteristics between individuals', 'A change in DNA', 'The formation of a new species', 'Change over many generations', 'It can be genetic, environmental or both.'],
      ['Which characteristic is caused only by the environment?', 'A scar', 'Eye colour', 'Blood group', 'Natural hair colour', 'Scars and language spoken are environmental.'],
      ['Which characteristic is affected by genes and environment?', 'Height', 'Blood group', 'Eye colour', 'Having a scar', 'Most characteristics are affected by both.'],
      ['Where do all genetic variants come from?', 'Mutations', 'The environment', 'Asexual reproduction', 'Selective breeding', 'Most have no effect on the phenotype.'],
      ['What happens if a rare mutation gives a new phenotype that suits a change in the environment?', 'It can lead to a rapid change in the species', 'It always disappears', 'The organism stops reproducing', 'It causes extinction', 'Natural selection favours it.']
    ],
    'Evolution by natural selection': [
      ['What is evolution?', 'A change in a population’s inherited characteristics over time', 'A change in an individual during its life', 'The formation of fossils', 'An organism becoming bigger', 'Through natural selection.'],
      ['What starts the process of natural selection?', 'Variation caused by mutations', 'Organisms deciding to change', 'Parents passing on acquired features', 'Humans choosing which to breed', 'Then competition and survival.'],
      ['What do organisms compete for?', 'Food, mates and space', 'Oxygen only', 'Sunlight only', 'Water only', 'Also pressure from predators and disease.'],
      ['Why do advantageous alleles become more common?', 'Individuals with them survive and breed more', 'They are made more often by mutation', 'Organisms choose them', 'They are dominant', 'Over many generations.'],
      ['When are two populations different species?', 'When they can no longer interbreed to make fertile offspring', 'When they look different and live in different places', 'When they eat different food and have different predators', 'When their offspring look different from both parents', 'Fertile offspring is key.'],
      ['How long ago did life first develop?', 'More than 3 billion years ago', 'About 10 000 years ago', 'About 1 million years ago', 'About 500 years ago', 'All species evolved from simple life forms.']
    ],
    'Selective breeding': [
      ['What is selective breeding?', 'Humans breeding organisms for particular characteristics', 'Organisms choosing their own mates', 'Changing an organism’s genes in a lab', 'Making clones from cuttings', 'Also called artificial selection.'],
      ['What is the first step in selective breeding?', 'Choose parents with the desired characteristic', 'Breed the offspring together', 'Insert a gene into a plasmid', 'Remove the nucleus from an egg', 'Then repeat over many generations.'],
      ['Which is a reason for selective breeding?', 'Disease resistance in crops', 'More genetic variation', 'Fewer offspring', 'Faster mutations', 'Also more meat or milk, gentle dogs, big flowers.'],
      ['What is inbreeding?', 'Breeding closely related individuals', 'Breeding different species', 'Breeding wild with domestic animals', 'Breeding without a mate', 'It reduces variation.'],
      ['Why can inbreeding be a problem?', 'Less variation, so more disease and inherited defects', 'It makes too many offspring', 'It increases genetic variation', 'It makes animals too large', 'Harmful recessive alleles are more likely to pair.']
    ],
    'Genetic engineering': [
      ['What is genetic engineering?', 'Adding a gene from another organism to a genome', 'Breeding organisms with useful features', 'Making identical copies of an organism', 'Removing harmful mutations naturally', 'It gives a desired characteristic.'],
      ['What have bacteria been engineered to make?', 'Human insulin', 'Penicillin', 'Antibodies', 'Glucagon only', 'To treat diabetes.'],
      ['(HT) What is used to cut out a gene?', 'Enzymes', 'Hormones', 'Antibodies', 'Electric shocks', 'Restriction enzymes.'],
      ['(HT) What is a vector in genetic engineering?', 'A plasmid or virus that carries the gene into cells', 'A mosquito that spreads disease', 'An enzyme that cuts DNA', 'A cell with no nucleus', 'It inserts the gene.'],
      ['(HT) Why are genes put into cells at an early stage of development?', 'So the organism develops with the characteristic', 'So the gene is copied into the egg cells only', 'So the organism becomes a clone of its parent', 'So the gene is broken down before birth', 'All its cells then carry the gene.'],
      ['Which is a concern about GM crops?', 'Effects on wild flowers and insects', 'They give lower yields', 'They can’t be eaten', 'They have no genes', 'Some worry about long-term health effects too.']
    ],
    'Cloning': [
      ['What is tissue culture?', 'Growing new plants from small groups of cells', 'Taking cuttings from a plant', 'Splitting an animal embryo', 'Fusing two cells', 'Used for rare plants and nurseries.'],
      ['How do embryo transplants make clones?', 'An embryo is split and the cells are put into host mothers', 'A body cell nucleus is put into an egg', 'A gene is inserted into a plasmid', 'Pollen is used to fertilise eggs', 'Cells are split before they specialise.'],
      ['In adult cell cloning, what is removed from the egg cell?', 'Its nucleus', 'Its cytoplasm', 'Its cell membrane', 'Its mitochondria', 'A body cell nucleus is put in instead.'],
      ['In adult cell cloning, what makes the egg divide?', 'An electric shock', 'Adding sperm', 'Adding hormones only', 'Heating it', 'It then forms an embryo.'],
      ['A clone made by adult cell cloning is identical to which animal?', 'The one that gave the body cell', 'The egg donor', 'The surrogate mother', 'Both parents equally', 'Its nucleus came from that animal.'],
      ['Which is the oldest, simplest method of cloning plants?', 'Taking cuttings', 'Tissue culture', 'Embryo transplants', 'Adult cell cloning', 'Gardeners use it.']
    ],
    'Darwin and Wallace': [
      ['When was On the Origin of Species published?', '1859', '1759', '1909', '1959', 'Darwin proposed natural selection.'],
      ['Why was Darwin’s theory slow to be accepted?', 'It challenged the idea that God made all living things', 'He had no evidence at all', 'He said organisms change on purpose', 'Wallace disagreed with him', 'Also limited evidence and inheritance not understood.'],
      ['Who independently proposed natural selection?', 'Alfred Russel Wallace', 'Jean-Baptiste Lamarck', 'Gregor Mendel', 'Carl Woese', 'He published joint writings with Darwin.'],
      ['What was Lamarck’s idea?', 'Changes acquired during life are inherited', 'Survival of the fittest by natural selection', 'Genes are inherited as units', 'Species formed by isolation', 'This idea was rejected.'],
      ['What did Wallace study in particular?', 'Warning colouration in animals', 'Pea plants', 'Finches on the Galápagos', 'DNA structure', 'And speciation.']
    ],
    'Speciation': [
      ['What is speciation?', 'The formation of a new species', 'The death of a species', 'Variation within a species', 'Breeding two species together', 'Usually after isolation.'],
      ['What usually starts speciation?', 'Populations become isolated', 'A single mutation', 'Humans choosing traits', 'Two species interbreeding', 'E.g. separated by a mountain range or sea.'],
      ['Why do isolated populations become different?', 'Different alleles are favoured in each environment', 'They stop mutating once they are separated', 'They each choose which features to develop', 'They interbreed with other species nearby', 'Natural selection in different conditions.'],
      ['When has a new species formed?', 'When the populations can no longer interbreed to make fertile offspring', 'When the two populations start to look different', 'When the populations are separated by a barrier', 'When the two populations stop competing for food', 'They are now different species.']
    ],
    'Understanding of genetics': [
      ['What did Mendel experiment on?', 'Pea plants', 'Fruit flies', 'Bacteria', 'Mice', 'In the mid-1800s.'],
      ['What did Mendel conclude?', 'Characteristics are inherited as separate “units”', 'Acquired features are inherited', 'Genes are made of DNA', 'Species can’t change', 'These units are what we now call genes.'],
      ['Why was Mendel’s work ignored at first?', 'He worked alone and nobody knew about genes or chromosomes', 'His results contradicted Darwin and were proven wrong', 'He only studied animals, which scientists thought was unreliable', 'He refused to publish his results until after his death', 'It was appreciated after his death.'],
      ['When was the structure of DNA worked out?', 'Mid-1900s', 'Mid-1800s', 'Late 1800s', 'Early 2000s', 'Chromosomes were seen in the late 1800s.'],
      ['What was discovered in the early 1900s?', 'Chromosomes behave like Mendel’s units, so genes are on chromosomes', 'The double-helix structure of DNA and how genes work', 'That species change through natural selection over time', 'That characteristics acquired in life are passed on', 'Genes were placed on chromosomes.']
    ],
    'Fossils': [
      ['What are fossils?', 'Remains of organisms from millions of years ago, found in rocks', 'Organisms that have not changed for millions of years', 'Bones of animals that died within the last century', 'Rocks that have been carved into the shapes of animals', 'They show how organisms have changed.'],
      ['Why do some parts of organisms not decay?', 'The conditions needed for decay are absent', 'They are made of minerals', 'They are too large', 'They are frozen in ice only', 'E.g. no oxygen or too little moisture.'],
      ['How else can fossils form?', 'Parts are replaced by minerals as they decay', 'Bones slowly turn into crystals of DNA', 'Living plants grow around the body', 'Water dissolves the body into the rock', 'This makes a rock copy.'],
      ['Which is a preserved trace?', 'A footprint', 'A bone', 'A shell', 'A tooth', 'Also burrows and rootlet traces.'],
      ['Why is the fossil record incomplete?', 'Many early organisms were soft-bodied and left few traces', 'Fossils only ever form at the bottom of the sea', 'Every fossil that exists has already been found', 'Fossils only show plants, not animals or fungi', 'Many were destroyed by geological activity.']
    ],
    'Extinction': [
      ['What is extinction?', 'No individuals of a species remain alive', 'A species moving to a new habitat', 'A species becoming endangered', 'A population being isolated', 'It is permanent.'],
      ['Which is a cause of extinction?', 'A new disease the species has no resistance to', 'The population increasing in size', 'Selective breeding by farmers', 'High genetic variation in the species', 'Also new predators, competitors, environmental change.'],
      ['Which is a single catastrophic event that can cause extinction?', 'An asteroid collision', 'Gradual climate change', 'A new competitor', 'Seasonal migration', 'Or a massive volcanic eruption.'],
      ['Why can a new predator cause extinction?', 'The species can’t escape or defend itself', 'It competes for the same food', 'It spreads disease', 'It changes the climate', 'It has no adaptations against it.']
    ],
    'Antibiotic-resistant bacteria': [
      ['Why do bacteria evolve quickly?', 'They reproduce at a fast rate', 'They have no DNA', 'They choose to change', 'They live in hosts', 'Many generations pass quickly.'],
      ['How does a resistant strain first appear?', 'A random mutation', 'The antibiotic changes the bacteria', 'Bacteria learn to resist', 'Viruses pass it on', 'Then natural selection.'],
      ['Why do resistant bacteria increase when antibiotics are used?', 'Non-resistant bacteria are killed, so resistant ones survive and multiply', 'Antibiotics cause mutations', 'Antibiotics feed resistant bacteria', 'Resistant bacteria are made by the immune system', 'Selection pressure.'],
      ['Why should patients finish a course of antibiotics?', 'So all the bacteria are killed and none survive to mutate', 'So they don’t catch a virus', 'So the antibiotic doesn’t go out of date', 'So the body makes antibodies', 'This reduces resistance.'],
      ['Why shouldn’t doctors prescribe antibiotics for viral infections?', 'They don’t work on viruses and encourage resistance', 'Antibiotics make viruses reproduce even faster', 'Antibiotics kill the patient’s white blood cells', 'Antibiotics turn viral infections into bacterial ones', 'Unnecessary use selects for resistance.'],
      ['Why won’t new antibiotics solve the problem?', 'Development is costly and slow', 'Bacteria can’t become resistant to new ones', 'They only work on viruses', 'They are banned', 'Unlikely to keep up with resistance.']
    ],
    'Classification': [
      ['What is the order of the Linnaean system?', 'Kingdom, phylum, class, order, family, genus, species', 'Kingdom, class, phylum, order, family, species, genus', 'Phylum, kingdom, class, order, genus, family, species', 'Kingdom, phylum, order, class, family, genus, species', 'King Philip Came Over For Good Soup.'],
      ['What is a binomial name made of?', 'Genus and species', 'Kingdom and species', 'Family and genus', 'Order and species', 'E.g. Homo sapiens.'],
      ['Who proposed the three-domain system?', 'Carl Woese', 'Carl Linnaeus', 'Charles Darwin', 'Gregor Mendel', 'Based on chemical analysis.'],
      ['Which are the three domains?', 'Archaea, Bacteria, Eukaryota', 'Plants, Animals, Fungi', 'Bacteria, Viruses, Eukaryota', 'Archaea, Protists, Animals', 'Eukaryota includes protists, fungi, plants and animals.'],
      ['What are archaea?', 'Primitive bacteria often found in extreme environments', 'Single-celled fungi that live in soil and water', 'The earliest land plants, found only as fossils', 'Viruses that have a cell wall made of cellulose', 'E.g. hot springs.'],
      ['What do evolutionary trees show?', 'How scientists think organisms are related', 'The food chains in a habitat', 'Fossils in rock layers only', 'The order of mutations', 'They use classification data.'],
      ['Why were new classification systems developed?', 'Better microscopes and biochemistry', 'Linnaeus’s system was banned', 'New species stopped appearing', 'Fossils were all discovered', 'Scientists learned more about internal structures.']
    ]
  });
  Q('beco', {
    'Communities': [
      ['What is a population?', 'All the organisms of one species in a habitat', 'All the different species living in a habitat', 'The place where an organism lives', 'A community and its non-living surroundings', 'A community is all the populations together.'],
      ['What is a community?', 'All the populations of different species in a habitat', 'All the organisms of one species in a habitat', 'The non-living parts of an environment', 'A group of organisms that interbreed', 'Several populations together.'],
      ['What is an ecosystem?', 'A community interacting with the non-living environment', 'All the organisms of one species', 'The place where an organism lives', 'A food chain with four trophic levels', 'Biotic + abiotic parts.'],
      ['What do plants compete for?', 'Light, space, water and mineral ions', 'Food, mates and territory', 'Oxygen, glucose and light', 'Pollinators and predators', 'Animals compete for food, mates and territory.'],
      ['What is interdependence?', 'Species depending on each other for food, shelter and more', 'Species competing for the same resources', 'A species living without any others', 'Plants making their own food', 'E.g. pollination, seed dispersal.'],
      ['What is a stable community?', 'Species and environmental factors are in balance, so populations stay fairly constant', 'A community where every population grows larger each year', 'A community with no predators, so prey numbers stay high', 'A community made of a single species living alone', 'E.g. tropical rainforests, oak woodlands.']
    ],
    'Abiotic factors': [
      ['What does abiotic mean?', 'Non-living', 'Living', 'Not found in water', 'Made by humans', 'E.g. light, temperature, pH.'],
      ['Which is an abiotic factor?', 'Soil pH', 'A new predator', 'Competition', 'A pathogen', 'Biotic factors are living.'],
      ['Why does wind affect plants?', 'It affects transpiration and where seeds spread', 'It provides carbon dioxide only', 'It changes the soil pH', 'It kills pathogens', 'Wind intensity and direction.'],
      ['Why does oxygen level matter in water?', 'Some aquatic animals can only survive at high oxygen levels', 'Plants need oxygen for photosynthesis', 'Oxygen makes water acidic', 'Fish need it to make glucose', 'Some invertebrates tolerate low oxygen.'],
      ['How does temperature affect plants?', 'It affects enzymes and the rate of photosynthesis', 'It changes the number of chromosomes', 'It controls soil pH', 'It has no effect', 'Enzymes have an optimum temperature.']
    ],
    'Biotic factors': [
      ['What does biotic mean?', 'Living', 'Non-living', 'Found in soil', 'Related to water', 'E.g. food, predators, pathogens, competition.'],
      ['Which is a biotic factor?', 'A new pathogen', 'Temperature', 'Light intensity', 'Soil mineral content', 'Pathogens are living.'],
      ['Why can a new predator reduce prey numbers sharply?', 'The prey have no defences against it', 'It brings a new disease', 'It changes the climate', 'It eats the plants', 'The prey haven’t adapted.'],
      ['In a predator–prey cycle, why does the predator peak after the prey?', 'Predators need time to breed after food becomes plentiful', 'Predators eat all the prey, so their numbers must fall first', 'Prey breed more slowly than predators, so they peak later', 'Predators migrate into the area only once prey have gone', 'Predator numbers follow prey numbers.'],
      ['What can happen if one species outcompetes another?', 'The other’s numbers become too low to breed', 'Both species die out', 'The two species interbreed', 'The weaker species grows larger', 'Competition is a biotic factor.']
    ],
    'Adaptations': [
      ['What is an adaptation?', 'A feature that helps an organism survive in its normal conditions', 'A change an organism makes during its life', 'A random mutation with no effect', 'A way of classifying organisms', 'Structural, behavioural or functional.'],
      ['Which is a behavioural adaptation?', 'Migration', 'Thick fur', 'Concentrated urine', 'A small ear', 'Behaviour = what it does.'],
      ['Which is a functional adaptation?', 'Making concentrated urine to save water', 'Thick fur for insulation', 'Hibernating in winter', 'Large ears for losing heat', 'Functional = processes in the body.'],
      ['Why do arctic animals have a small surface area to volume ratio?', 'To reduce heat loss', 'To lose heat quickly', 'To absorb more sunlight', 'To swim faster', 'Less surface for heat to escape.'],
      ['What is an extremophile?', 'An organism that lives in extreme conditions', 'An organism with extreme behaviour', 'A predator at the top of a food chain', 'An organism that can’t adapt', 'E.g. bacteria in deep-sea vents.'],
      ['Which is a structural adaptation of a cactus?', 'Spines instead of leaves', 'Opening stomata at night', 'Growing quickly after rain', 'Storing water in cells only', 'Spines reduce water loss and deter animals.']
    ],
    'Food chains': [
      ['What is a producer?', 'A photosynthetic organism that makes glucose', 'An animal that eats plants', 'An animal that eats other animals', 'An organism that breaks down dead matter', 'The source of all biomass in a food chain.'],
      ['What do the arrows in a food chain show?', 'The direction biomass is transferred', 'Which organism eats which', 'The size of each population', 'The direction energy is lost', 'From the eaten to the eater.'],
      ['In grass → rabbit → fox, what is the fox?', 'Secondary consumer', 'Primary consumer', 'Producer', 'Tertiary consumer', 'It eats the primary consumer.'],
      ['What does a primary consumer eat?', 'Producers', 'Primary consumers', 'Secondary consumers', 'Dead material', 'Herbivores.'],
      ['What is prey?', 'Animals that are eaten by predators', 'Animals that eat other animals', 'Plants eaten by herbivores', 'Organisms that decompose waste', 'Predators kill and eat prey.']
    ],
    'Sampling organisms': [
      ['What is a quadrat used for?', 'Sampling plants or slow-moving animals in an area', 'Measuring the light intensity across a field', 'Catching flying insects to count them', 'Measuring the pH of the soil at set points', 'Usually 0.25 m² or 1 m².'],
      ['Why should quadrats be placed randomly?', 'To avoid bias', 'To save time', 'To find the most organisms', 'To make results look better', 'Random coordinates give a fair sample.'],
      ['A field is 100 m². A mean of 4 daisies are found per 1 m² quadrat. What is the estimated population?', '400', '25', '104', '4000', '4 × (100 ÷ 1) = 400.'],
      ['What is a transect used for?', 'Seeing how distribution changes along a line', 'Estimating total population size', 'Catching organisms in water', 'Measuring the mass of plants', 'E.g. from a hedge into a field.'],
      ['How can you make a population estimate more reliable?', 'Use more quadrats', 'Use a smaller field', 'Place quadrats where there are most plants', 'Use one big quadrat', 'A bigger sample.'],
      ['Along a transect, what else should you measure?', 'An abiotic factor such as light', 'The mass of every plant', 'The age of each plant', 'The colour of the soil', 'To explain the change in distribution.']
    ],
    'The carbon cycle': [
      ['Which process removes carbon dioxide from the air?', 'Photosynthesis', 'Respiration', 'Combustion', 'Decomposition', 'Plants and algae use CO₂.'],
      ['Which process returns CO₂ when fossil fuels are burned?', 'Combustion', 'Photosynthesis', 'Feeding', 'Transpiration', 'Burning releases CO₂.'],
      ['How do decomposers return carbon to the air?', 'They respire as they break down dead material', 'They photosynthesise as they feed', 'They burn the dead material they feed on', 'They release methane by eating producers', 'Respiration releases CO₂.'],
      ['How do carbon compounds pass along food chains?', 'By feeding', 'By respiration', 'By combustion', 'By evaporation', 'Animals eat plants and other animals.'],
      ['How do fossil fuels lock carbon away?', 'They formed from organisms that didn’t decay', 'They absorb CO₂ from the air', 'They are made by photosynthesis today', 'They contain no carbon', 'Stored for millions of years.'],
      ['Which returns mineral ions to the soil?', 'Decomposers breaking down dead organisms', 'Plants respiring at night', 'Animals breathing out CO₂', 'Fossil fuels being burned', 'Decay recycles minerals too.']
    ],
    'The water cycle': [
      ['What is condensation in the water cycle?', 'Water vapour cooling to form clouds', 'Water falling as rain', 'Water turning to vapour', 'Water flowing into rivers', 'Cooling turns gas to liquid.'],
      ['What provides the energy for evaporation?', 'The Sun', 'The Earth’s core', 'Plants', 'Wind', 'It heats seas and lakes.'],
      ['What is precipitation?', 'Water falling as rain, snow or hail', 'Water evaporating from the sea', 'Water vapour lost from leaves', 'Water draining into rivers', 'It provides fresh water.'],
      ['How do plants add water vapour to the air?', 'Transpiration', 'Condensation', 'Precipitation', 'Run-off', 'From the leaves.'],
      ['How do animals return water to the environment?', 'Breathing out, sweating and urine', 'Photosynthesis and transpiration', 'Condensation from their fur', 'Absorbing it through their skin', 'They take it in by drinking and eating.']
    ],
    'Decomposition': [
      ['How do decomposers break down dead material?', 'They secrete enzymes onto it and absorb the products', 'They swallow it and digest it in a stomach', 'They photosynthesise using the material’s nutrients', 'They burn it using heat released in respiration', 'Bacteria and fungi.'],
      ['Why does warmth speed up decay?', 'Decomposers’ enzymes work faster', 'More oxygen dissolves', 'Water evaporates', 'Methane is released', 'Too hot denatures enzymes.'],
      ['Why do gardeners turn compost heaps?', 'To let oxygen in', 'To cool it down', 'To dry it out', 'To stop decay', 'Most decomposers respire aerobically.'],
      ['What gas is made by anaerobic decay?', 'Methane', 'Oxygen', 'Nitrogen', 'Hydrogen', 'Used as biogas.'],
      ['What is a biogas generator?', 'A tank that uses anaerobic decay to make methane fuel', 'A machine that burns wood', 'A compost heap with extra oxygen', 'A wind turbine', 'For heating, cooking and lighting.'],
      ['Why is water needed for decay?', 'Decomposers need it to grow and for enzymes to work', 'It keeps the compost heap cold and slows decay', 'It removes oxygen so methane can be made', 'It washes the nutrients out of the dead material', 'Dry material decays slowly.']
    ],
    'Impact of environmental change': [
      ['What is distribution?', 'Where organisms are found in an area', 'How many organisms there are', 'How organisms feed', 'The variety of species', 'It can change with the environment.'],
      ['Which is a seasonal change that affects distribution?', 'Birds migrating as food supply changes', 'Soil type varying from place to place', 'Altitude changing as you climb a hill', 'Acid rain falling near power stations', 'Seasonal changes happen each year.'],
      ['Which human activity is moving species towards the poles?', 'Global warming', 'Hedgerow planting', 'Breeding programmes', 'Recycling', 'Species follow suitable temperatures.'],
      ['What does the presence of many lichens show?', 'Clean air', 'Polluted air', 'Polluted water', 'High CO₂', 'Lichens are indicator species.'],
      ['What do mayfly larvae in a stream indicate?', 'Clean water', 'Polluted water', 'Warm water', 'Fast-flowing sewage', 'They need high oxygen.']
    ],
    'Biodiversity': [
      ['What is biodiversity?', 'The variety of all species on Earth or in an ecosystem', 'The number of organisms of one species', 'The mass of living material', 'The number of food chains', 'High biodiversity makes ecosystems stable.'],
      ['Why does high biodiversity make an ecosystem stable?', 'Species are less dependent on any one other species', 'There are no predators to reduce populations', 'There is no competition between any species', 'Every species needs the same food and shelter', 'If one species declines, others fill the gap.'],
      ['Why does biodiversity matter to humans?', 'We rely on it for food, medicines and a stable climate', 'It reduces the human population', 'It increases pollution', 'It stops global warming completely', 'Our future depends on it.']
    ],
    'Waste management and pollution': [
      ['Why are humans producing more waste?', 'A growing population and rising living standards', 'People are using fewer resources than before', 'More materials are being recycled than ever', 'Farming methods have become more efficient', 'More people using more resources.'],
      ['Which gas causes acid rain?', 'Sulfur dioxide', 'Carbon dioxide', 'Methane', 'Oxygen', 'It dissolves in rain.'],
      ['How can farming pollute water?', 'Fertiliser runs off into rivers', 'Crops absorb water', 'Animals drink from streams', 'Hedgerows block rivers', 'Also pesticides.'],
      ['How does pollution affect biodiversity?', 'It kills plants and animals, reducing it', 'It increases the number of species', 'It has no effect', 'It makes species evolve faster', 'Pollution reduces biodiversity.'],
      ['Which is a source of land pollution?', 'Landfill', 'Smoke', 'Sewage in rivers', 'Acid rain on lakes', 'Also toxic chemicals.']
    ],
    'Land use and deforestation': [
      ['Why are peat bogs destroyed?', 'To make garden compost', 'To build houses', 'To grow rice', 'To make biofuels', 'Peat-free compost helps.'],
      ['Why does destroying peat bogs add to global warming?', 'Decay or burning of peat releases CO₂', 'Peat absorbs too much heat', 'Peat produces oxygen', 'Peat bogs cause acid rain', 'Carbon stored in peat is released.'],
      ['Why are tropical forests cleared?', 'For cattle, rice fields and biofuel crops', 'To make compost', 'To build fisheries', 'To protect biodiversity', 'Large-scale deforestation.'],
      ['How does deforestation increase atmospheric CO₂?', 'Less photosynthesis, and burning or decay of trees releases CO₂', 'Living trees release more CO₂ than they take in', 'Bare soil absorbs extra CO₂ from the air', 'Animals that lose their habitat breathe out more CO₂', 'Two effects at once.'],
      ['Which human activity reduces the land available for other animals and plants?', 'Quarrying', 'Recycling', 'Planting hedgerows', 'Breeding programmes', 'Also building, farming and dumping waste.']
    ],
    'Global warming': [
      ['What is the main cause of global warming?', 'More carbon dioxide and methane in the atmosphere', 'A hole in the ozone layer', 'More oxygen in the atmosphere', 'Fewer volcanoes', 'Greenhouse gases.'],
      ['How can global warming cause loss of habitat?', 'Rising sea levels flood low-lying land', 'Forests grow too fast', 'Rain becomes more acidic', 'Soil becomes too fertile', 'Ice melts and sea levels rise.'],
      ['How does global warming affect biodiversity?', 'Species that can’t move or adapt may die out', 'It increases the number of species everywhere', 'It has no effect', 'It makes all species migrate', 'Reduced biodiversity.'],
      ['How might global warming affect bird migration?', 'Birds arrive or leave at different times', 'Birds stop flying altogether', 'Birds stop breeding every spring', 'Birds lose their feathers earlier', 'Changes to migration patterns.']
    ],
    'Maintaining biodiversity': [
      ['How do zoos help maintain biodiversity?', 'Breeding programmes for endangered species', 'Releasing all animals into the wild', 'Clearing forests for space', 'Keeping one species only', 'Some animals are later reintroduced.'],
      ['Why do farmers replant hedgerows and field margins?', 'To give habitats for more species', 'To increase crop yield directly', 'To stop all pests', 'To keep animals in', 'Monocultures reduce biodiversity.'],
      ['Which habitat is being protected and regenerated?', 'Coral reefs', 'Landfill sites', 'Car parks', 'Quarries in use', 'Also mangroves, heathland and peat bogs.'],
      ['How does recycling help biodiversity?', 'Less waste goes to landfill', 'It increases deforestation', 'It adds CO₂ to the air', 'It uses more land', 'Less land pollution.']
    ],
    'Trophic levels': [
      ['What is a trophic level?', 'The position of an organism in a food chain', 'The mass of an organism', 'The number of organisms in a habitat', 'An organism’s place in classification', 'Level 1 is producers.'],
      ['What is at trophic level 2?', 'Primary consumers', 'Producers', 'Secondary consumers', 'Decomposers', 'Herbivores eat producers.'],
      ['What is an apex predator?', 'A carnivore with no predators', 'A herbivore that eats many plants', 'An animal that eats dead matter', 'The first consumer', 'At the top of the food chain.'],
      ['What do tertiary consumers eat?', 'Secondary consumers', 'Producers', 'Primary consumers', 'Decomposers', 'Level 4.'],
      ['How do decomposers feed?', 'They secrete enzymes and absorb the small molecules', 'They photosynthesise using sunlight', 'They hunt and kill live prey animals', 'They eat living producers whole', 'They break down dead matter.']
    ],
    'Pyramids of biomass': [
      ['What is biomass?', 'The mass of living material', 'The number of organisms', 'The energy in sunlight', 'The mass of dead material', 'Pyramids show biomass at each level.'],
      ['Which level is always at the bottom of a pyramid of biomass?', 'Producers', 'Primary consumers', 'Decomposers', 'Apex predators', 'They support all the other levels.'],
      ['Why is each level of a pyramid of biomass smaller than the one below?', 'Biomass is lost at each stage', 'Animals higher up are smaller', 'Predators eat all the prey', 'Producers grow faster', 'Only about 10% passes on.'],
      ['Why can a pyramid of numbers be a different shape from a pyramid of biomass?', 'One large producer can feed many consumers', 'Numbers are always the same', 'Biomass doesn’t include plants', 'Predators have more biomass', 'E.g. one oak tree feeds many caterpillars.']
    ],
    'Transfer of biomass': [
      ['About what percentage of biomass passes from one trophic level to the next?', '10%', '1%', '50%', '90%', 'Producers capture only about 1% of light energy.'],
      ['Which is NOT a way biomass is lost between levels?', 'Photosynthesis', 'Egestion as faeces', 'Respiration', 'Excretion in urine', 'Photosynthesis makes biomass.'],
      ['Where does most of the lost biomass go?', 'Used in respiration', 'Egested as faeces', 'Excreted as urea', 'Stored as fat', 'Large amounts of glucose are respired.'],
      ['500 kg of plants support 50 kg of rabbits. What is the efficiency?', '10%', '50%', '1%', '90%', '50 ÷ 500 × 100.'],
      ['Why are food chains rarely longer than five levels?', 'Too little biomass reaches the top to support more', 'Animals stop eating', 'Predators are too large', 'Plants can’t grow tall enough', 'Biomass is lost at every step.'],
      ['About what percentage of light energy do producers transfer to biomass?', '1%', '10%', '50%', '100%', 'Most light isn’t absorbed or is lost.']
    ],
    'Food security': [
      ['What is food security?', 'Having enough food to feed a population', 'Keeping food in a safe place', 'Growing only organic food', 'Stopping food imports', 'Many factors threaten it.'],
      ['Which is a threat to food security?', 'New pests and pathogens', 'Using pest-resistant crops', 'Lower population growth', 'More sustainable fishing', 'Also climate change, costs and conflict.'],
      ['How do changing diets in developed countries affect food security?', 'Scarce food is transported away from where it is grown', 'People eat less food, so more is left for others', 'More food is grown locally, so less is transported', 'Crops grow faster because demand is higher', 'Demand for imported food.'],
      ['How can environmental change threaten food security?', 'Famine when rains fail', 'Crops get more sunlight', 'Soil becomes richer', 'More pollinators appear', 'Drought damages crops.']
    ],
    'Farming techniques': [
      ['Why are some animals kept in small pens?', 'Less energy is used in movement, so they grow faster', 'They stay cleaner, so they don’t need antibiotics', 'They eat less food, so farming costs are lower', 'They live longer, so they produce more young', 'More food becomes biomass.'],
      ['Why are battery farms kept warm?', 'Less energy is used to keep warm', 'Animals eat more', 'Disease is killed', 'Animals sleep more', 'Less respiration lost as heat.'],
      ['Which is an ethical objection to intensive farming?', 'Animal welfare', 'Higher meat costs', 'Slower growth', 'Too much space used', 'Also rapid spread of disease.'],
      ['Why does disease spread quickly in intensive farms?', 'Animals are crowded together', 'Animals are kept warm', 'Animals are fed protein', 'Animals move a lot', 'This leads to antibiotic overuse.']
    ],
    'Sustainable fisheries': [
      ['Why are fishing quotas used?', 'To limit catches so fish stocks can recover', 'To increase the number of fish caught', 'To catch only young fish', 'To stop all fishing', 'Breeding can continue.'],
      ['Why do fishing nets have a larger mesh size?', 'So young fish escape and can reach breeding age', 'So more fish are caught', 'So nets are lighter', 'So only small fish are caught', 'More fish breed.'],
      ['What is the aim of sustainable fisheries?', 'Keeping fish stocks at a level where breeding continues', 'Catching as many fish as possible', 'Banning fish from being eaten', 'Breeding fish in zoos', 'Otherwise some species may disappear.']
    ],
    'Biotechnology and food': [
      ['What is mycoprotein made from?', 'The fungus Fusarium', 'Genetically modified bacteria', 'Yeast and sugar', 'Soya beans', 'A protein-rich food for vegetarians.'],
      ['What conditions is Fusarium grown in?', 'Glucose syrup, aerobic, in fermenters', 'Sunlight, in fields', 'Anaerobic tanks with methane', 'Salt water ponds', 'Then harvested and purified.'],
      ['What is golden rice?', 'GM rice with extra vitamin A', 'Rice grown with gold fertiliser', 'Rice bred to grow faster', 'Rice resistant to all pests', 'It could improve nutrition.'],
      ['How is human insulin produced?', 'By genetically modified bacteria', 'From pig pancreases only', 'By the fungus Fusarium', 'By yeast fermentation of glucose', 'Then purified to treat diabetes.']
    ]
  });
  Q('brp', {
    'Microscopy': [
      ['Which stain is used for onion cells?', 'Iodine solution', 'Methylene blue', 'Biuret reagent', 'Benedict’s solution', 'Methylene blue is used for cheek cells.'],
      ['Which objective lens should you start with?', 'The lowest power', 'The highest power', 'The middle power', 'It doesn’t matter', 'It is easiest to find and focus the cells.'],
      ['Why is the coverslip lowered at an angle?', 'To avoid trapping air bubbles', 'To spread the stain', 'To kill the cells', 'To make the layer thicker', 'Bubbles hide the cells.'],
      ['An eyepiece is ×10 and the objective is ×40. What is the total magnification?', '×400', '×50', '×4', '×4000', 'Eyepiece × objective.'],
      ['Which is correct for a biological drawing?', 'Clear unbroken lines with no shading', 'Coloured shading to show organelles', 'Labels written on the drawing', 'Sketchy lines to show texture', 'Use a sharp pencil and ruled label lines.'],
      ['After focusing on low power with the coarse focus, how do you sharpen the image on high power?', 'Use the fine focus', 'Use the coarse focus again', 'Move the slide closer to your eye', 'Turn up the light only', 'Coarse focus on high power can crack the slide.']
    ],
    'Microbiology: antibiotics': [
      ['What is the dependent variable in the antibiotic practical?', 'The area of the clear zone', 'The type of antibiotic', 'The size of the paper disc', 'The incubation temperature', 'The clear zone is where bacteria have been killed.'],
      ['Why is a disc soaked in sterile water included?', 'As a control, to show any effect is due to the antibiotic', 'To give the bacteria water so they grow evenly', 'To keep the agar moist during incubation', 'To kill any bacteria that land on the lid', 'Nothing should grow-free around it.'],
      ['The clear zone has a diameter of 10 mm. What is its area?', '78.5 mm²', '31.4 mm²', '314 mm²', '100 mm²', 'r = 5 mm; π × 5² = 78.5.'],
      ['What does a larger clear zone show?', 'The antibiotic is more effective', 'The antibiotic is less effective', 'The bacteria are resistant', 'The disc was too small', 'More bacteria were killed or stopped.'],
      ['Which must be kept the same?', 'Volume of solution on each disc', 'The type of antibiotic', 'The size of the clear zone', 'The concentration of antibiotic tested', 'Also disc size, bacteria, time and temperature.'],
      ['At what temperature should the plates be incubated in school?', '25 °C', '37 °C', '50 °C', '10 °C', 'Lower temperatures reduce the risk of growing human pathogens.']
    ],
    'Osmosis': [
      ['Why are potato cylinders blotted dry before weighing?', 'To remove surface water, which would add to the mass', 'To stop osmosis happening during weighing', 'To kill the cells so they can’t take in water', 'To make every cylinder exactly the same length', 'Only water taken in should count.'],
      ['Why is percentage change in mass used rather than change in mass?', 'The cylinders may start with different masses', 'It gives bigger numbers', 'It removes the need to weigh twice', 'It shows the concentration directly', 'It makes results comparable.'],
      ['What is the independent variable?', 'Concentration of the solution', 'Percentage change in mass', 'Size of the cylinder', 'Time in solution', 'You change the concentration.'],
      ['Where the line crosses the x-axis, what does it show?', 'The concentration equal to that inside the potato cells', 'The concentration where cells burst', 'The point osmosis is fastest', 'The point where cells gain most mass', 'No net water movement.'],
      ['What tool cuts equal-sized potato cylinders?', 'A cork borer', 'A scalpel only', 'A pestle and mortar', 'A quadrat', 'Then trim to the same length.'],
      ['A potato cylinder loses mass. What does this tell you about the solution?', 'It is more concentrated than the cells', 'It is less concentrated than the cells', 'It is the same concentration as the cells', 'It is pure water', 'Water left by osmosis.']
    ],
    'Food tests practical': [
      ['Which test needs a water bath at about 75 °C?', 'Benedict’s test for reducing sugars', 'Iodine test for starch', 'Biuret test for protein', 'Sudan III test for lipids', 'Never heat with a direct flame.'],
      ['Why is a water bath used instead of a Bunsen burner?', 'Safer, and gives a steady temperature', 'It heats the test tube faster', 'It is needed to dissolve iodine', 'It stops the colour changing', 'Ethanol is flammable too.'],
      ['Which reagent is corrosive and needs care?', 'Biuret reagent', 'Iodine solution', 'Distilled water', 'Starch solution', 'Wear eye protection.'],
      ['What does the ethanol emulsion test show if lipids are present?', 'A cloudy white layer', 'A red oily layer', 'A blue-black colour', 'A purple colour', 'Sudan III gives a red layer.'],
      ['Which of these is a reducing sugar?', 'Glucose', 'Starch', 'Sucrose', 'Cellulose', 'Benedict’s detects reducing sugars like glucose.']
    ],
    'Enzymes: effect of pH': [
      ['What shows that all the starch has been broken down?', 'The iodine stays orange-brown', 'The iodine turns blue-black', 'The mixture turns purple', 'Bubbles stop forming', 'No starch left to turn it blue-black.'],
      ['Why is a buffer added?', 'To keep the pH at a set value', 'To speed up the reaction', 'To stop the enzyme working', 'To change the starch colour', 'Each buffer gives a different pH.'],
      ['Why is a water bath used?', 'To keep the temperature constant', 'To kill the enzyme', 'To dissolve the iodine', 'To change the pH', 'Temperature is a control variable.'],
      ['The starch is all broken down after 40 s. What is the rate (1000 ÷ time)?', '25 s⁻¹', '40 s⁻¹', '0.025 s⁻¹', '4 s⁻¹', '1000 ÷ 40 = 25.'],
      ['Which is the dependent variable?', 'Time taken for the starch to be broken down', 'pH of the buffer', 'Volume of amylase', 'Temperature of the water bath', 'You measure the time.'],
      ['How could the timing be made more precise?', 'Test drops more often, e.g. every 10 s', 'Use more iodine in each well', 'Use a higher temperature', 'Test drops every minute', 'Smaller intervals pin down the end point.']
    ],
    'Photosynthesis: light intensity': [
      ['Why is the pondweed placed in sodium hydrogencarbonate solution?', 'To supply carbon dioxide', 'To supply oxygen', 'To keep it warm', 'To kill bacteria', 'CO₂ must not be limiting.'],
      ['What is the dependent variable?', 'Bubbles (or volume of oxygen) per minute', 'Distance from the lamp', 'Temperature of the water', 'Size of the pondweed', 'Oxygen is a product of photosynthesis.'],
      ['Why is an LED bulb or heat shield used?', 'So the lamp doesn’t warm the pondweed', 'To make the light brighter', 'To make bubbles easier to count', 'To add carbon dioxide', 'Temperature is a control variable.'],
      ['Why is counting bubbles less accurate than collecting the gas?', 'Bubbles can be different sizes', 'Bubbles contain carbon dioxide', 'Bubbles are too fast to see', 'Bubbles dissolve', 'A gas syringe measures volume.'],
      ['Why is the pondweed left for a few minutes at each new distance?', 'To adjust to the new light intensity', 'To use up its carbon dioxide', 'To warm up', 'To stop making bubbles', 'So the rate is steady before counting.']
    ],
    'Reaction time': [
      ['In the ruler drop test, what is measured?', 'The distance the ruler falls before being caught', 'The time on a stopwatch', 'The height the ruler is dropped from', 'The speed of the ruler', 'Convert distance to time using a table.'],
      ['Why should the same hand be used each time?', 'It is a control variable', 'It makes the ruler fall faster', 'It is the independent variable', 'It removes the need to repeat', 'The dominant hand may react faster.'],
      ['Which could be the independent variable?', 'Drinking caffeine', 'Distance the ruler falls', 'The ruler used', 'The starting height', 'E.g. caffeine, practice or distraction.'],
      ['Why repeat the test and calculate a mean?', 'To make the results more reliable', 'To make the reaction time shorter', 'To change the independent variable', 'To remove the need for a control', 'Reduces the effect of random error.'],
      ['Why shouldn’t the person dropping the ruler give a warning?', 'The catcher would anticipate, not react', 'It would make the ruler fall faster', 'It would distract the catcher', 'It changes the starting height', 'You are measuring the reaction to a stimulus.']
    ],
    'Plant responses': [
      ['What is a clinostat used for?', 'Slowly rotating seedlings to cancel the effect of gravity', 'Measuring the angle at which seedlings bend', 'Shining light on seedlings from one side only', 'Keeping seedlings warm at a constant temperature', 'A control in gravitropism experiments.'],
      ['How is a one-sided light source set up?', 'A box with light entering from one side only', 'A lamp directly above the seedlings', 'Darkness on all sides', 'Light from below', 'Compare with all-round light or darkness.'],
      ['What should be measured over several days?', 'Length and direction of growth', 'Number of seeds that rot', 'Colour of the leaves', 'Mass of the Petri dish', 'The dependent variable.'],
      ['Which is a control variable?', 'Amount of water given', 'Direction of light', 'Direction of growth', 'Length of growth', 'Also temperature, seed type and number.']
    ],
    'Field investigations': [
      ['How are random coordinates chosen for quadrats?', 'Two tape measures at right angles and random numbers', 'Throwing the quadrat over your shoulder', 'Placing them where plants grow most', 'Placing them in a straight line', 'Random numbers avoid bias.'],
      ['What is percentage cover used for?', 'Plants that are hard to count, such as grass', 'Counting large animals', 'Estimating light intensity', 'Measuring soil pH', 'Estimate the % of the quadrat covered.'],
      ['How are quadrats placed along a transect?', 'At regular intervals', 'At random points', 'Only at the ends', 'Only where plants are found', 'To show change across habitats.'],
      ['Mean of 6 plants per 0.25 m² quadrat; the area is 50 m². What is the estimate?', '1200', '300', '75', '12', '6 × (50 ÷ 0.25) = 6 × 200.']
    ],
    'Decay': [
      ['Why does the milk mixture lose its pink colour?', 'Lipase makes fatty acids, which lower the pH', 'Lipase makes the mixture alkaline', 'The phenolphthalein evaporates', 'The milk is heated', 'Phenolphthalein is pink in alkali.'],
      ['Why is sodium carbonate added?', 'To make the solution alkaline at the start', 'To speed up lipase', 'To break down fat', 'To keep the temperature steady', 'So the pink colour shows.'],
      ['What is the independent variable?', 'Temperature', 'Time for the pink colour to go', 'Volume of milk', 'Concentration of lipase', 'Repeat at different temperatures.'],
      ['What does lipase break fat into?', 'Fatty acids and glycerol', 'Amino acids', 'Glucose', 'Starch', 'The fatty acids are acidic.'],
      ['What could replace the colour change to give more precise results?', 'A pH probe', 'A thermometer', 'A quadrat', 'A potometer', 'It tracks pH continuously.']
    ]
  });
  Q('bsk', {
    'Command words': [
      ['What does “Explain” ask you to do?', 'Give reasons, using “because” or “so”', 'Say what happens without reasons', 'Give a short one-word answer', 'Give points for and against', '“Describe” is without reasons.'],
      ['What does “Describe” ask you to do with a graph?', 'Say what the data shows, with numbers', 'Give reasons for the pattern', 'Judge whether the data is reliable', 'Suggest a new experiment', 'Quote figures from the graph.'],
      ['What does “Evaluate” ask you to do?', 'Give points for and against, then a justified conclusion', 'Describe the method used, step by step', 'Give one reason, using “because”', 'Name the independent variable only', 'You must come to a judgement.'],
      ['What does “Suggest” mean?', 'Apply what you know to a new situation', 'Recall a fact from the spec', 'Write a method', 'Show working', 'More than one answer may be accepted.'],
      ['What does “Compare” need?', 'Similarities and differences, using words like “whereas”', 'A description of one thing in detail', 'A calculation with units', 'A conclusion with no comparisons', 'Make direct comparisons.']
    ],
    'Six-mark answers': [
      ['How are six-mark questions marked?', 'By levels, on the quality and order of the answer', 'One mark for each fact', 'Only the conclusion is marked', 'Only key words are marked', 'Levels of response.'],
      ['What should you do before writing a six-mark answer?', 'Jot down 5–6 key points', 'Write the conclusion first', 'Copy out the question', 'Draw a graph', 'Plan, then write in order.'],
      ['What should a practical method answer include?', 'Equipment, steps in order, variables and how to measure', 'Only the results you expect to get', 'A hypothesis and a list of risks', 'Only the safety precautions needed', 'Someone else should be able to follow it.'],
      ['Which helps link points in a six-mark answer?', '“This means…” and “so…”', 'Bullet points without verbs', 'Starting each sentence with “and”', 'Repeating the question', 'Logical links earn higher levels.']
    ],
    'Maths skills': [
      ['What is the formula for percentage change?', '(new − old) ÷ old × 100', '(old − new) ÷ new × 100', 'new ÷ old × 100', '(new + old) ÷ 2', 'Use the starting value as the denominator.'],
      ['What is 2 µm in standard form, in metres?', '2 × 10⁻⁶ m', '2 × 10⁻³ m', '2 × 10⁻⁹ m', '2 × 10⁶ m', '1 µm = 10⁻⁶ m.'],
      ['How do you find the rate at one instant on a curved graph?', 'Draw a tangent and find its gradient', 'Read the y-value at that point', 'Divide the final value by the total time', 'Find the area under the curve', 'Gradient = change in y ÷ change in x.'],
      ['What should you do with an anomaly when working out a mean?', 'Leave it out', 'Double it', 'Include it twice', 'Replace it with zero', 'It doesn’t fit the pattern.'],
      ['How many significant figures should an answer usually have?', 'The same as the data given', 'Always three', 'As many as the calculator shows', 'Always one', 'Don’t round mid-calculation.']
    ],
    'Working scientifically': [
      ['What is the dependent variable?', 'The one you measure', 'The one you change', 'The one you keep the same', 'The one you predict', 'The independent variable is the one you change.'],
      ['What does “precise” mean for results?', 'They are close together, with little spread', 'They are close to the true value', 'Others can get the same results', 'They answer the question', 'Accurate = close to the true value.'],
      ['What does “reproducible” mean?', 'Others get similar results with a different method or equipment', 'The same person gets similar results again', 'The results are close to the true value', 'The results have no anomalies', 'Repeatable = the same person, same method.'],
      ['What is a systematic error?', 'Results all wrong by the same amount', 'Unpredictable variation between results', 'A single result that doesn’t fit', 'An error in the hypothesis', 'E.g. a balance that isn’t zeroed.'],
      ['How do you reduce random error?', 'Repeat and take a mean', 'Zero the balance', 'Use a different method', 'Change the independent variable', 'Systematic errors aren’t fixed by repeating.'],
      ['What is resolution of an instrument?', 'The smallest change it can detect', 'How close its reading is to the true value', 'How many times it can be used', 'The largest value it can read', 'A ruler marked in mm has 1 mm resolution.'],
      ['What makes an investigation valid?', 'It answers the question, with only the independent variable affecting the result', 'It has lots of repeats, so the mean is reliable', 'Its results are all close together with little spread', 'It uses the most expensive equipment available', 'Control variables matter.'],
      ['What is a hypothesis?', 'A testable idea that explains an observation', 'A summary of results', 'A list of variables', 'A conclusion from a graph', 'Then you test it.']
    ]
  });
  Q('beco', {
    'Biodiversity': [
      ['Which human activity reduces biodiversity?', 'Deforestation', 'Breeding programmes', 'Setting up nature reserves', 'Replanting hedgerows', 'Habitat loss.']
    ],
    'Sustainable fisheries': [
      ['Why could some fish species disappear from an area?', 'Overfishing faster than they can breed', 'Quotas set too low by the government', 'Nets with too large a mesh size', 'Fish farms releasing young fish', 'Stocks decline.']
    ]
  });
})();
