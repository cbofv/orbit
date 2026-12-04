/* The Orchard: complete Biology notes (AQA GCSE Biology 8461, separate science, Higher tier).
   This file is the only source of the Biology notes: app.js keeps empty NOTES objects for Biology and
   applyExtraNotes() fills them from here. Each subtopic has:
     s     a one-line summary
     p     the key facts, as labelled points (these become flashcards)
     more  [heading, points] sections that explain everything in full
     figs  [where, key, caption] diagrams from notes/figs-biology.js ('top', '' = after the key facts, or a section heading)
     g9    a Grade 9 insight (notes/g9-biology.js fills any that are missing)
   "(HT)" marks Higher-tier-only content. Spec references: notes-progress/SPEC_CHECKLIST.md. */
(function () {
  const add = (topic, notes, groups) => (window.ORCHARD_NOTES = window.ORCHARD_NOTES || []).push({ topic, notes, groups });

  /* ============ 4.1 Cell biology ============ */
  add('bcell', {
    'Eukaryotic and prokaryotic cells': {
      s: 'All living things are made of cells. Eukaryotic cells (animals, plants, fungi, protists) keep their DNA in a nucleus; prokaryotic cells (bacteria) are much smaller and have no nucleus.',
      p: [
        '<b>Eukaryotic cell:</b> a cell with its genetic material enclosed in a nucleus, e.g. animal, plant, fungal and protist cells.',
        '<b>Prokaryotic cell:</b> a bacterial cell; much smaller, with no nucleus and no membrane-bound organelles.',
        '<b>Bacterial DNA:</b> a single loop of DNA free in the cytoplasm.',
        '<b>Plasmids:</b> small extra rings of DNA in bacteria, often carrying genes such as antibiotic resistance.',
        '<b>Bacterial cell wall:</b> present, but not made of cellulose.',
        '<b>Flagellum:</b> a tail-like structure some bacteria use to move.',
        '<b>Size of eukaryotic cells:</b> about 10–100 µm.',
        '<b>Size of bacteria:</b> about 1–10 µm.',
        '<b>Order of magnitude:</b> a factor of 10; a plant cell is roughly one order of magnitude bigger than a bacterium.',
      ],
      figs: [['', 'bacterium', 'A bacterial (prokaryotic) cell'], ['Comparing them', 'euk-pro', '']],
      more: [
        ['What every cell has', [
          'Both types have a <b>cell membrane</b> (controls what enters and leaves), <b>cytoplasm</b> (where reactions happen) and <b>ribosomes</b> (make proteins), because every cell must do these jobs.',
          'Only eukaryotic cells have a nucleus, mitochondria and (in plants and algae) chloroplasts. These are membrane-bound organelles.',
          'Bacteria still respire and make proteins; they just do it without mitochondria (respiration happens in the cytoplasm and membrane).',
        ]],
        ['Comparing them', []],
        ['Units and orders of magnitude', [
          '1 mm = 1000 µm (micrometres); 1 µm = 1000 nm (nanometres).',
          'In standard form: 1 µm = 1 × 10⁻⁶ m and 1 nm = 1 × 10⁻⁹ m.',
          'To compare sizes, put both in the same unit and divide. Each ×10 is one order of magnitude: ×100 is two orders, ×1000 is three.',
        ]],
        ['Worked example', [
          'A bacterium is 2 µm long and a plant cell is 80 µm long. How many times longer is the plant cell?',
          '80 ÷ 2 = 40 times longer: between one and two orders of magnitude (10 and 100).',
          'Write 2 µm in mm: 2 ÷ 1000 = 0.002 mm = 2 × 10⁻³ mm.',
        ]],
        ['Common mistakes', [
          'Saying bacteria have no DNA: they do, it just isn’t in a nucleus.',
          'Saying bacteria have no cell wall: they do, but it isn’t made of cellulose.',
          'Mixing up µm and nm: 1 µm = 1000 nm.',
        ]],
      ],
      g9: 'Compare in a table: both have a cell membrane, cytoplasm and ribosomes; only eukaryotes have a nucleus and mitochondria; only bacteria have plasmids and a single loop of DNA. Comparison questions want both similarities and differences.',
    },
    'Animal and plant cells': {
      s: 'Animal and plant cells share five structures. Plant cells also have a cellulose cell wall, a permanent vacuole and (in many cells) chloroplasts.',
      p: [
        '<b>Nucleus:</b> contains the genetic material (DNA in chromosomes) that controls the cell’s activities.',
        '<b>Cytoplasm:</b> a jelly-like liquid where most chemical reactions happen, controlled by enzymes.',
        '<b>Cell membrane:</b> partially permeable; controls what enters and leaves the cell.',
        '<b>Mitochondria:</b> where aerobic respiration happens, releasing energy for the cell.',
        '<b>Ribosomes:</b> where protein synthesis happens (amino acids are joined into proteins).',
        '<b>Chloroplasts:</b> contain chlorophyll, which absorbs light for photosynthesis (plants and algae only).',
        '<b>Cell wall:</b> made of cellulose; strengthens and supports the plant cell.',
        '<b>Permanent vacuole:</b> filled with cell sap (water, sugars and salts); keeps the cell firm (turgid).',
      ],
      figs: [['top', 'animal-cell', 'An animal cell: five structures found in both animal and plant cells'], ['top', 'plant-cell', 'A plant cell: the same five, plus a cell wall, a permanent vacuole and chloroplasts']],
      more: [
        ['How each part helps the cell', [
          'Mitochondria release energy by aerobic respiration, so cells that need a lot of energy (muscle cells, sperm, root hair cells doing active transport) have many of them.',
          'Ribosomes are tiny: too small to see with a light microscope. They make proteins, including enzymes.',
          'The cellulose cell wall is fully permeable; the membrane just inside it is partially permeable and is what controls entry and exit.',
          'When water enters the vacuole by osmosis it pushes the cytoplasm against the wall. The cell becomes turgid, which supports the plant.',
          'Not every plant cell has chloroplasts: root cells are underground with no light, so they have none.',
          'Algae (e.g. seaweed) are not plants, but their cells also have chloroplasts and a cell wall.',
        ]],
        ['Common mistakes', [
          'Saying the cell wall “controls what goes in and out”: that is the cell membrane.',
          'Saying mitochondria “make energy”: energy can’t be made; mitochondria release it by respiration.',
          'Saying plant cells have no mitochondria: they do, because plants respire all the time.',
        ]],
      ],
      g9: 'Link structure to function: muscle cells have many mitochondria because they need lots of energy; root hair cells have no chloroplasts because they get no light.',
    },
    'Cell specialisation': {
      s: 'Specialised cells have a shape and sub-cellular structures that suit one particular job.',
      p: [
        '<b>Sperm cell:</b> tail to swim; many mitochondria to release energy; acrosome with enzymes to digest into the egg; haploid nucleus.',
        '<b>Nerve cell (neurone):</b> long axon to carry impulses a long way; dendrites to connect to many other cells; myelin sheath to insulate and speed impulses.',
        '<b>Muscle cell:</b> protein filaments that slide to contract; many mitochondria; stores glycogen.',
        '<b>Root hair cell:</b> long hair-like projection gives a large surface area to absorb water and mineral ions; many mitochondria; no chloroplasts.',
        '<b>Xylem cells:</b> dead cells joined end to end with no end walls, forming hollow tubes strengthened by lignin; carry water and mineral ions.',
        '<b>Phloem cells:</b> living sieve tube cells with sieve plates (end walls with holes), supported by companion cells; carry dissolved sugars.',
      ],
      figs: [['Animal cells', 'sperm', 'Sperm cell'], ['Animal cells', 'neurone', 'Nerve cell: impulses travel from the dendrites, along the axon, to the nerve endings'], ['Plant cells', 'root-hair', 'Root hair cell'], ['Plant cells', 'xylem-phloem', 'Xylem and phloem']],
      more: [
        ['Animal cells', [
          'Sperm: the streamlined head and tail help it swim to the egg; mitochondria in the mid-piece release energy for the tail; the acrosome holds enzymes that digest a way through the egg’s outer layer; the nucleus has 23 chromosomes (half the normal number).',
          'Nerve cells carry electrical impulses around the body. The axon can be over a metre long; the fatty myelin sheath insulates it and makes impulses travel faster.',
          'Muscle cells contract to move the body; they need lots of energy, so have many mitochondria, and they store glycogen to supply glucose for respiration.',
        ]],
        ['Plant cells', [
          'Root hair cells take up water by osmosis and mineral ions by active transport (which needs energy, hence many mitochondria).',
          'Xylem walls are thickened with lignin so the tubes withstand the pressure of water; the cells are dead, so water flows freely.',
          'Phloem sieve tube cells have very little cytoplasm and no nucleus, so sugars flow through; companion cells next to them have mitochondria and supply the energy needed.',
        ]],
        ['Common mistakes', [
          'Describing a feature without explaining how it helps the cell do its job.',
          'Saying xylem carries sugar: xylem carries water and minerals; phloem carries dissolved sugars.',
        ]],
      ],
      g9: 'Always say how the feature helps: “a large surface area increases the rate of absorption”, not just “it has a large surface area”.',
    },
    'Cell differentiation': {
      s: 'Differentiation is how an unspecialised cell becomes specialised. Most animal cells lose this ability early; many plant cells keep it for life.',
      p: [
        '<b>Differentiation:</b> the process by which a cell becomes specialised, gaining the sub-cellular structures it needs for its job.',
        '<b>Animal cells:</b> most differentiate at an early stage of development.',
        '<b>Cell division in adult animals:</b> mainly for repair and replacement, e.g. skin and blood cells.',
        '<b>Plant cells:</b> many keep the ability to differentiate throughout life.',
        '<b>Meristems:</b> regions at the tips of plant roots and shoots where cells divide and can differentiate into any type of plant cell.',
      ],
      more: [
        ['Explained', [
          'As a cell differentiates it changes shape and gains new sub-cellular structures, for example a muscle cell gains many mitochondria and protein filaments.',
          'Because plant meristem cells can keep differentiating, plants grow all their lives and a cutting can regrow a whole new plant.',
          'Adult animals have only a few stem cells left (e.g. in bone marrow), which is why we can’t regrow a lost limb.',
        ]],
      ],
      g9: 'This is why plant cuttings can regrow whole plants but humans cannot regrow a lost limb.',
    },
    'Microscopy and magnification': {
      s: 'Microscopes let us see cells. Electron microscopes have much higher magnification and resolution, so they show sub-cellular structures in detail.',
      p: [
        '<b>Magnification:</b> how many times bigger the image is than the real object.',
        '<b>Resolution:</b> the ability to distinguish between two points that are close together; higher resolution shows more detail.',
        '<b>Magnification equation:</b> magnification = size of image ÷ size of real object.',
        '<b>Light microscope:</b> uses light; up to about ×2000; resolution about 200 nm; shows cells, nuclei and chloroplasts.',
        '<b>Electron microscope:</b> uses electrons; up to about ×2 000 000; resolution about 0.1 nm; shows mitochondria in detail, ribosomes and plasmids.',
        '<b>Units:</b> convert both sizes to the same unit before dividing; magnification has no units.',
      ],
      figs: [['Using the equation', 'magnification', 'Cover the one you want: M = I ÷ A, A = I ÷ M, I = A × M'], ['Using the equation', 'units', ''], ['Light vs electron microscopes', 'microscope-compare', '']],
      more: [
        ['Light vs electron microscopes', [
          'Electron microscopes have much higher magnification and resolving power, so they let scientists see and understand sub-cellular structures (like the inside of mitochondria and chloroplasts) far better than before.',
          'Light microscopes are still used because they are cheap, portable and can look at living cells in colour.',
          'Better resolution, not just magnification, is what shows more detail: enlarging a blurry image only makes a bigger blur.',
        ]],
        ['Using the equation', [
          'Rearrange with the triangle: real size = image size ÷ magnification; image size = real size × magnification.',
          'Use standard form for very small sizes, e.g. 0.000 005 m = 5 × 10⁻⁶ m.',
        ]],
        ['Worked example', [
          'An image of a cell is 40 mm long. The magnification is ×400. Find the real size in µm.',
          'Real size = 40 ÷ 400 = 0.1 mm. Convert: 0.1 × 1000 = 100 µm.',
          'A mitochondrion is 2 µm long and its image is 20 mm long. 20 mm = 20 000 µm, so magnification = 20 000 ÷ 2 = ×10 000.',
        ]],
        ['Common mistakes', [
          'Not converting to the same units before dividing.',
          'Giving magnification with units: it is just “×400”.',
          'Confusing magnification (how much bigger) with resolution (how much detail).',
        ]],
      ],
      g9: 'Electron microscopes increased understanding of sub-cellular structures. Rearranging the magnification equation (real size = image ÷ magnification) is a common 2-mark question.',
    },
    'Culturing microorganisms': {
      s: 'Bacteria divide by binary fission and can be grown safely in the lab on agar or in broth, using aseptic technique to avoid contamination.',
      p: [
        '<b>Binary fission:</b> the simple cell division bacteria use to multiply; as often as once every 20 minutes in good conditions.',
        '<b>Nutrient broth or agar gel:</b> contains the nutrients (carbohydrates, minerals, proteins, vitamins) bacteria need to grow.',
        '<b>Aseptic technique:</b> methods that stop unwanted microorganisms contaminating the culture.',
        '<b>Sterilising:</b> Petri dishes and agar are sterilised before use (e.g. in an autoclave) to kill microorganisms already present.',
        '<b>Inoculating loop:</b> sterilised by passing it through a Bunsen flame until red hot, then cooled.',
        '<b>Petri dish lid:</b> secured with tape at a few points, not sealed all round, so oxygen gets in and harmful anaerobic bacteria don’t grow.',
        '<b>Stored upside down:</b> so condensation doesn’t drip onto the agar.',
        '<b>School incubation temperature:</b> no higher than 25 °C, to reduce the chance of growing human pathogens.',
        '<b>Number of bacteria:</b> bacteria at the end = bacteria at the start × 2ⁿ, where n is the number of divisions.',
      ],
      figs: [['Measuring the effect of antibiotics', 'agar-plate', 'Clear zones show where the bacteria have been killed']],
      more: [
        ['Why aseptic technique matters', [
          'Uncontaminated cultures are needed to investigate the effect of disinfectants and antibiotics accurately: a stray microorganism could change the results.',
          'It also keeps people safe, because a contaminating microorganism might be a pathogen.',
          'In industry, cultures are grown at higher temperatures so they grow faster.',
        ]],
        ['Measuring the effect of antibiotics', [
          'Spread bacteria evenly over the agar, add paper discs soaked in different antibiotics (or antiseptics) and a control disc soaked in sterile water, then incubate.',
          'A clear zone (inhibition zone) appears where the bacteria have been killed or stopped growing. The bigger the zone, the more effective the substance.',
          'Measure the diameter, halve it to get the radius, then area = πr².',
        ]],
        ['Worked example', [
          'A bacterium divides every 20 minutes. How many bacteria after 2 hours, starting from one?',
          '2 hours = 120 minutes; 120 ÷ 20 = 6 divisions; 1 × 2⁶ = 64 bacteria.',
          'A clear zone has a diameter of 12 mm, so r = 6 mm and area = π × 6² = 113 mm² (3 s.f.).',
        ]],
        ['Common mistakes', [
          'Saying the dish is sealed completely: it is taped at a few points only, so oxygen gets in.',
          'Using the diameter instead of the radius in πr².',
        ]],
      ],
      g9: 'Area of a clear zone = πr². Bigger zones mean a more effective antibiotic or antiseptic.',
    },
    'Chromosomes': {
      s: 'The nucleus contains chromosomes: long molecules of DNA carrying many genes. Human body cells have 23 pairs.',
      p: [
        '<b>Chromosome:</b> a long, coiled molecule of DNA that carries a large number of genes.',
        '<b>Gene:</b> a small section of DNA on a chromosome that codes for a particular sequence of amino acids, to make a specific protein.',
        '<b>Chromosome pairs:</b> body cells have chromosomes in pairs; one of each pair comes from each parent.',
        '<b>Human body cells:</b> 46 chromosomes in 23 pairs.',
        '<b>Gametes:</b> sex cells (sperm and egg) have one chromosome from each pair: 23 in humans.',
        '<b>Sex chromosomes:</b> the 23rd pair: XX in females, XY in males.',
        '<b>Alleles:</b> different versions of the same gene.',
      ],
      more: [
        ['Explained', [
          'Each chromosome is a single long DNA molecule, folded up tightly so it fits in the nucleus.',
          'Because chromosomes come in pairs, you have two copies of most genes: one from your mother and one from your father. These copies may be the same allele or different alleles.',
          'Before a cell divides, each chromosome is copied, so it looks like an X: two identical halves joined together.',
        ]],
      ],
      g9: 'Body cells hold chromosomes in pairs (one from each parent), which is why meiosis must halve the number and fertilisation restores it. Linking chromosome number to mitosis, meiosis and variation in one answer is what separates a 9 from a 7.',
    },
    'Mitosis and the cell cycle': {
      s: 'Cells divide in a series of stages called the cell cycle. Mitosis produces two genetically identical cells, for growth, repair and asexual reproduction.',
      p: [
        '<b>Cell cycle:</b> the series of stages in which a cell grows, copies its DNA and divides into two.',
        '<b>Stage 1 (growth):</b> the cell grows, makes more sub-cellular structures such as ribosomes and mitochondria, and copies its DNA so each chromosome becomes two copies.',
        '<b>Stage 2 (mitosis):</b> one set of chromosomes is pulled to each end of the cell and the nucleus divides.',
        '<b>Stage 3 (cytokinesis):</b> the cytoplasm and cell membrane divide, forming two identical daughter cells.',
        '<b>Result:</b> two cells, genetically identical to the parent, each with the full number of chromosomes (diploid).',
        '<b>Uses of mitosis:</b> growth and development, repair of damaged tissue, and asexual reproduction.',
      ],
      figs: [['', 'mitosis', 'The cell cycle: grow and copy, mitosis, then cytokinesis']],
      more: [
        ['Explained', [
          'The DNA is copied exactly before division, so each new cell gets an identical set of chromosomes.',
          'Most of the cycle is spent in stage 1: mitosis itself is quick.',
          'Cancer is the result of changes in cells that lead to uncontrolled growth and division by mitosis.',
        ]],
        ['Worked example', [
          'In an onion root tip, 20 out of 400 cells are in mitosis. The whole cell cycle takes 24 hours. How long does mitosis take?',
          'Fraction in mitosis = 20 ÷ 400 = 0.05; time = 0.05 × 24 h = 1.2 hours (72 minutes).',
        ]],
        ['Common mistakes', [
          'Saying mitosis makes gametes: that is meiosis.',
          'Forgetting that the DNA is copied before mitosis begins.',
          'Saying the daughter cells have half the chromosomes: they have the full set.',
        ]],
      ],
      g9: 'The daughter cells are genetically identical to the parent because the DNA was copied exactly before division.',
    },
    'Stem cells': {
      s: 'Stem cells are undifferentiated cells that can divide to make more cells and differentiate into other types. They could treat many diseases, but raise ethical issues.',
      p: [
        '<b>Stem cell:</b> an undifferentiated cell that can divide to produce more similar cells and can differentiate into other types of cell.',
        '<b>Embryonic stem cells:</b> from early embryos; can differentiate into almost any type of cell.',
        '<b>Adult stem cells:</b> e.g. in bone marrow; can form only some cell types, such as blood cells.',
        '<b>Meristem tissue:</b> plant stem cells that can differentiate into any type of plant cell, throughout the plant’s life.',
        '<b>Therapeutic cloning:</b> an embryo is made with the same genes as the patient, so its stem cells are not rejected by the patient’s body.',
        '<b>Possible treatments:</b> conditions such as diabetes (new insulin-making cells) and paralysis (new nerve cells).',
        '<b>Plant cloning:</b> meristems produce many identical plants quickly and cheaply, e.g. rare species or crops with disease resistance.',
      ],
      figs: [['Comparing stem cells', 'stem-compare', '']],
      more: [
        ['Therapeutic cloning, step by step', [
          'The nucleus is taken from one of the patient’s body cells and put into an egg cell whose nucleus has been removed.',
          'The egg is stimulated to divide into an early embryo, which contains stem cells with the patient’s genes.',
          'These stem cells can be grown into the cells the patient needs; the patient’s immune system won’t reject them.',
        ]],
        ['Comparing stem cells', []],
        ['Benefits and concerns', [
          'Benefits: could cure conditions that currently have no cure; bone marrow transplants already treat leukaemia; replacement tissue from therapeutic cloning wouldn’t be rejected.',
          'Concerns: stem cells grown in the lab could be infected with viruses that pass to the patient; they could divide uncontrollably and form tumours.',
          'Ethical and religious objections: some people believe an embryo has a right to life, so using or destroying embryos is wrong. Some countries restrict this research.',
        ]],
      ],
      g9: 'Weigh it up: benefits (could cure conditions) against risks (virus transfer from cells, ethical or religious objections to using embryos).',
    },
    'Diffusion': {
      s: 'Diffusion is the net movement of particles from where they are more concentrated to where they are less concentrated. It is passive: it needs no energy.',
      p: [
        '<b>Diffusion:</b> the spreading out of particles of a gas or a solution, resulting in a net movement from an area of higher concentration to an area of lower concentration.',
        '<b>Passive:</b> diffusion needs no energy from respiration.',
        '<b>Gas exchange example:</b> oxygen diffuses from the alveoli into the blood; carbon dioxide diffuses from the blood into the alveoli.',
        '<b>Waste example:</b> urea diffuses from cells into the blood plasma, to be removed by the kidneys.',
        '<b>Concentration gradient:</b> a bigger difference in concentration means faster diffusion.',
        '<b>Temperature:</b> a higher temperature means faster diffusion, as particles have more kinetic energy.',
        '<b>Surface area:</b> a larger membrane surface area means faster diffusion.',
      ],
      figs: [['', 'diffusion', 'More particles move from left to right than back, until the concentration is even']],
      more: [
        ['Explained', [
          'Particles in gases and liquids move about randomly. Particles move both ways, but more move from the crowded side to the less crowded side, so there is a net (overall) movement down the concentration gradient.',
          'Diffusion stops being noticeable once the concentration is the same everywhere: particles still move, but equally in both directions.',
          'Diffusion only works fast over short distances, which is why exchange surfaces are thin.',
        ]],
        ['Common mistakes', [
          'Saying particles “move from high to low”: say there is a net movement from a higher to a lower concentration.',
          'Saying diffusion needs energy: it is passive.',
        ]],
      ],
      g9: 'Explain rate questions with all three factors and the reason each works: a steeper concentration gradient, higher temperature (more kinetic energy) and a larger surface area to volume ratio. Top answers say “net movement” and link exchange surfaces (alveoli, villi, gills, root hairs) to these factors.',
    },
    'Osmosis': {
      s: 'Osmosis is the diffusion of water from a dilute solution to a more concentrated solution through a partially permeable membrane.',
      p: [
        '<b>Osmosis:</b> the diffusion of water from a dilute solution to a concentrated solution through a partially permeable membrane.',
        '<b>Partially permeable membrane:</b> lets small molecules such as water through, but not larger solute molecules such as sugar.',
        '<b>Plant cell in a dilute solution:</b> takes in water and becomes turgid (firm); the wall stops it bursting.',
        '<b>Plant cell in a concentrated solution:</b> loses water and becomes flaccid (soft); the membrane can pull away from the wall (plasmolysis).',
        '<b>Animal cell in pure water:</b> takes in water, swells and may burst, as it has no cell wall.',
        '<b>Animal cell in a concentrated solution:</b> loses water and shrivels.',
        '<b>Percentage change in mass:</b> (final mass − starting mass) ÷ starting mass × 100.',
      ],
      figs: [['', 'osmosis', 'Water moves to the side with more solute; the solute molecules are too big to cross'], ['Required practical', 'osmosis-graph', 'Where the line crosses 0%, the solution has the same concentration as the cell contents']],
      more: [
        ['Explained', [
          'A dilute solution has a lot of water and little solute; a concentrated solution has less water and more solute. Water moves to where there is less of it.',
          'Only water moves in osmosis. The solute stays where it is because it can’t pass through the membrane.',
          'This is why the concentration of blood plasma is kept constant: if it changed, body cells would gain or lose water and stop working properly.',
        ]],
        ['Required practical', [
          'Cut equal potato cylinders with a cork borer, blot and weigh them, then leave each in a different concentration of sugar or salt solution for the same time.',
          'Blot and reweigh, then work out the percentage change in mass (so pieces with different starting masses can be compared).',
          'Plot % change against concentration. Above the line’s crossing point the potato loses mass; below it, it gains mass.',
        ]],
        ['Worked example', [
          'A potato cylinder goes from 2.50 g to 2.20 g. Percentage change = (2.20 − 2.50) ÷ 2.50 × 100 = −12%.',
          'The negative sign shows it lost water, so the solution was more concentrated than the potato cells.',
        ]],
        ['Common mistakes', [
          'Saying “sugar moves into the cell”: in osmosis only water moves.',
          'Forgetting to say “partially permeable membrane”.',
          'Using “high water concentration”: say “dilute solution” instead to avoid confusion.',
        ]],
      ],
      g9: 'Say “dilute” and “concentrated” solutions rather than “high water concentration” to avoid ambiguity. Percentage change in mass lets you compare pieces of different starting masses.',
    },
    'Active transport': {
      s: 'Active transport moves substances from a more dilute solution to a more concentrated one (against the concentration gradient), using energy from respiration.',
      p: [
        '<b>Active transport:</b> the movement of substances from a more dilute solution to a more concentrated solution, against a concentration gradient.',
        '<b>Energy:</b> needs energy released by respiration.',
        '<b>Carrier proteins:</b> proteins in the cell membrane that carry the substance across.',
        '<b>Root hair cells:</b> absorb mineral ions (e.g. nitrate, magnesium) from very dilute soil water by active transport.',
        '<b>Small intestine:</b> absorbs sugar into the blood by active transport, even when the blood’s sugar concentration is higher.',
      ],
      figs: [['', 'active-transport', 'Active transport carries particles against the gradient, using energy from respiration'], ['Comparing the three', 'transport-compare', '']],
      more: [
        ['Why plants and animals need it', [
          'Plants need mineral ions for healthy growth: nitrate to make proteins, magnesium to make chlorophyll. The ions are more concentrated inside the root cells than in the soil, so diffusion would move them the wrong way.',
          'In the gut, active transport means sugar can still be absorbed when there is more in the blood than in the gut, so none is wasted. The sugar is then used for respiration.',
          'Cells that carry out a lot of active transport have many mitochondria, to release the energy.',
        ]],
        ['Comparing the three', []],
      ],
      g9: 'Cells doing active transport have many mitochondria, to supply the energy.',
    },
    'Surface area to volume ratio': {
      s: 'Small organisms can rely on diffusion across their surface. Larger organisms have a smaller surface area to volume ratio, so they need specialised exchange surfaces and transport systems.',
      p: [
        '<b>SA:V ratio:</b> surface area divided by volume; it gets smaller as an organism gets bigger.',
        '<b>Single-celled organisms:</b> have a large SA:V ratio, so diffusion across the cell membrane meets their needs.',
        '<b>Multicellular organisms:</b> have a small SA:V ratio, so they need exchange surfaces and a transport system.',
        '<b>Large surface area:</b> feature of an efficient exchange surface; more room for substances to cross.',
        '<b>Thin membrane:</b> feature of an efficient exchange surface; a short diffusion path.',
        '<b>Efficient blood supply (animals):</b> carries substances away, keeping the concentration gradient steep.',
        '<b>Ventilation (gas exchange in animals):</b> brings in fresh air or water, keeping the gradient steep.',
      ],
      figs: [['Calculating SA:V', 'sav-cubes', 'As the cube gets bigger, its SA:V ratio falls']],
      more: [
        ['Exchange surfaces', [
          'Lungs: millions of alveoli give a huge surface area; their walls are one cell thick; each is surrounded by capillaries; breathing ventilates them.',
          'Small intestine: villi (finger-like folds) covered in microvilli give a huge surface area; thin walls; a rich network of capillaries carries absorbed food away.',
          'Fish gills: many gill filaments covered in lamellae give a large surface area; thin walls; lots of capillaries; water flows over them continuously.',
          'Plant roots: root hair cells give a large surface area for absorbing water and mineral ions.',
          'Leaves: flat and thin with many stomata and air spaces in the spongy mesophyll, so carbon dioxide diffuses in and oxygen and water vapour diffuse out.',
        ]],
        ['Calculating SA:V', [
          'Surface area of a cube = 6 × side². Volume = side³. Ratio = SA ÷ V, written as “x : 1”.',
          'A 2 cm cube: SA = 24 cm², V = 8 cm³, SA:V = 3 : 1. A 4 cm cube: SA = 96 cm², V = 64 cm³, SA:V = 1.5 : 1. Doubling the side halves the ratio.',
        ]],
      ],
      g9: 'Calculate SA:V for cubes: a 1 cm cube is 6:1, a 3 cm cube is 54:27 = 2:1. As size goes up, the ratio goes down.',
    },
  });

  /* ============ 4.2 Organisation ============ */
  add('borg', {
    'Cells, tissues, organs and systems': {
      s: 'Large multicellular organisms are organised in levels: cells form tissues, tissues form organs, organs form organ systems, and organ systems form the organism.',
      p: [
        '<b>Cell:</b> the basic building block of all living organisms.',
        '<b>Tissue:</b> a group of cells with a similar structure and function.',
        '<b>Organ:</b> an aggregation of tissues performing a specific function.',
        '<b>Organ system:</b> organs working together to form organisms.',
        '<b>Muscular tissue:</b> contracts to move things, e.g. churning food in the stomach.',
        '<b>Glandular tissue:</b> makes and releases substances such as enzymes and hormones.',
        '<b>Epithelial tissue:</b> covers the outside and inside of organs.',
      ],
      figs: [['', 'levels', '']],
      more: [
        ['Examples', [
          'The stomach is an organ made of muscular tissue (churns food), glandular tissue (makes digestive juices containing enzymes and acid) and epithelial tissue (lines and covers it).',
          'The stomach is part of the digestive system; other systems include the circulatory, respiratory and nervous systems.',
          'In plants, the leaf is an organ made of epidermal, palisade and spongy mesophyll, xylem, phloem and meristem tissues; roots, stems and leaves form the plant’s transport system.',
        ]],
      ],
      g9: 'Example: muscle tissue, glandular tissue and epithelial tissue form the stomach (organ), part of the digestive system.',
    },
    'The digestive system': {
      s: 'The digestive system is an organ system that breaks large insoluble food molecules into small soluble ones that can be absorbed into the blood.',
      p: [
        '<b>Digestion:</b> breaking large, insoluble food molecules into small, soluble molecules that can be absorbed.',
        '<b>Mouth:</b> teeth break food into smaller pieces (bigger surface area); salivary glands make amylase.',
        '<b>Oesophagus:</b> the tube that carries food from the mouth to the stomach.',
        '<b>Stomach:</b> muscular walls churn food; makes protease (pepsin) and hydrochloric acid.',
        '<b>Hydrochloric acid:</b> kills bacteria in food and gives the best (acidic) pH for stomach protease.',
        '<b>Liver:</b> makes bile.',
        '<b>Gall bladder:</b> stores bile and releases it into the small intestine.',
        '<b>Pancreas:</b> makes amylase, protease and lipase and releases them into the small intestine.',
        '<b>Small intestine:</b> digestion is completed; the soluble products are absorbed into the blood through villi.',
        '<b>Large intestine:</b> absorbs water; undigested food leaves as faeces.',
      ],
      figs: [['', 'digestive', 'The human digestive system']],
      more: [
        ['The journey of food', [
          'Mouth → oesophagus → stomach → small intestine → large intestine → rectum → anus.',
          'Food is moved along by muscle contractions in the walls of the gut.',
          'The small intestine is long and lined with villi (with microvilli), giving a huge surface area. Its walls are thin and it has a rich capillary network, so digested food is absorbed quickly by diffusion and active transport.',
          'The products of digestion are used to build new carbohydrates, lipids and proteins. Some glucose is used in respiration.',
        ]],
        ['Common mistakes', [
          'Saying the liver or gall bladder makes enzymes: the liver makes bile, which is not an enzyme.',
          'Saying digestion happens in the large intestine: it mainly absorbs water.',
        ]],
      ],
      g9: 'Digestion is about turning large insoluble molecules into small soluble ones that can be absorbed. Say that explicitly, then link the small intestine’s villi to surface area, a good blood supply (steep gradient) and thin walls (short diffusion distance).',
    },
    'Enzymes and the lock and key model': {
      s: 'Enzymes are biological catalysts: proteins that speed up reactions without being used up. Each enzyme’s active site fits only one substrate.',
      p: [
        '<b>Enzyme:</b> a protein that acts as a biological catalyst, speeding up a reaction without being used up.',
        '<b>Catalyst:</b> a substance that increases the rate of a reaction without being changed by it.',
        '<b>Substrate:</b> the molecule an enzyme acts on.',
        '<b>Active site:</b> the part of the enzyme with a specific shape that the substrate fits into.',
        '<b>Lock and key model:</b> the substrate fits the active site exactly, like a key fits a lock.',
        '<b>Specific:</b> each enzyme only catalyses one reaction, because only one substrate has the complementary shape.',
        '<b>Enzyme–substrate complex:</b> formed when the substrate binds to the active site.',
        '<b>Metabolism:</b> the sum of all the reactions in a cell or the body; nearly all are controlled by enzymes.',
      ],
      figs: [['How enzymes work', 'lock-key', 'The lock and key model']],
      more: [
        ['How enzymes work', [
          'An enzyme is a large protein folded into a precise 3D shape. The active site has a shape that is complementary to its substrate.',
          'The substrate collides with and binds to the active site, forming an enzyme–substrate complex. The reaction happens and the products are released.',
          'The enzyme is unchanged, so it can be used again and again.',
          'Enzymes can break large molecules into small ones (e.g. digestion) or join small molecules into large ones (e.g. building proteins or starch).',
        ]],
        ['Common mistakes', [
          'Saying the enzyme and substrate have “the same shape”: they are complementary.',
          'Saying enzymes are “killed”: enzymes aren’t alive; they are denatured.',
        ]],
      ],
      g9: 'At high temperature the active site changes shape so the substrate no longer fits, and the enzyme is denatured. Use “complementary shape”, “active site” and “denatured” in every enzyme answer.',
    },
    'Factors affecting enzymes': {
      s: 'Temperature and pH change how fast an enzyme works. Each enzyme has an optimum; too hot or the wrong pH denatures it.',
      p: [
        '<b>Optimum:</b> the temperature or pH at which an enzyme works fastest.',
        '<b>Rising temperature (below the optimum):</b> molecules have more kinetic energy, so they collide more often and the rate increases.',
        '<b>Denatured:</b> the active site has changed shape, so the substrate no longer fits and the reaction can’t happen.',
        '<b>Above the optimum temperature:</b> bonds holding the enzyme’s shape break, so it denatures and the rate falls quickly.',
        '<b>Wrong pH:</b> also changes the shape of the active site, denaturing the enzyme.',
        '<b>Human enzymes:</b> most have an optimum temperature of about 37 °C.',
        '<b>Pepsin (stomach protease):</b> optimum pH about 2.',
        '<b>Amylase and pancreatic enzymes:</b> optimum pH about 7–8.',
        '<b>Rate:</b> rate = 1000 ÷ time, or amount of product made ÷ time.',
      ],
      figs: [['', 'enzyme-graphs', 'Rate rises to the optimum, then falls steeply as the enzyme denatures']],
      more: [
        ['Required practical: pH and amylase', [
          'Put a drop of iodine in each well of a spotting tile. Mix amylase, a pH buffer solution and starch in a test tube in a water bath at a constant temperature (e.g. 35 °C).',
          'Every 30 seconds, put a drop of the mixture into the next well of iodine. While starch is present the iodine turns blue-black.',
          'When the iodine stays orange-brown, all the starch has been digested. Record the time.',
          'Repeat at different pH values; keep the temperature, volumes and concentrations the same. Calculate rate = 1000 ÷ time.',
        ]],
        ['Worked example', [
          'At pH 6, the starch is digested in 120 s: rate = 1000 ÷ 120 = 8.3 s⁻¹.',
          'At pH 8 it takes 300 s: rate = 1000 ÷ 300 = 3.3 s⁻¹, so the enzyme works faster at pH 6.',
        ]],
        ['Common mistakes', [
          'Saying low temperature denatures enzymes: cold only slows them down; they work again when warmed.',
          'Drawing the temperature curve as symmetrical: the rate falls much more steeply above the optimum.',
        ]],
      ],
      g9: 'Denaturing is permanent. Cold does not denature enzymes; it just slows them down because particles move more slowly.',
    },
    'Digestive enzymes and bile': {
      s: 'Carbohydrases, proteases and lipases break food into small soluble molecules. Bile neutralises stomach acid and emulsifies fats.',
      p: [
        '<b>Carbohydrases:</b> break down carbohydrates into simple sugars.',
        '<b>Amylase:</b> a carbohydrase that breaks starch into sugars (maltose); made in the salivary glands and pancreas.',
        '<b>Proteases:</b> break proteins into amino acids; made in the stomach (pepsin) and pancreas.',
        '<b>Lipases:</b> break lipids (fats and oils) into fatty acids and glycerol; made in the pancreas.',
        '<b>Bile:</b> made in the liver, stored in the gall bladder, released into the small intestine.',
        '<b>Bile is alkaline:</b> it neutralises hydrochloric acid from the stomach, giving the right pH for enzymes in the small intestine.',
        '<b>Emulsifying:</b> bile breaks fat into small droplets, increasing the surface area for lipase to work on.',
        '<b>Uses of the products:</b> building new carbohydrates, lipids and proteins; some glucose is used in respiration.',
      ],
      figs: [['', 'digestive-enzymes', '']],
      more: [
        ['Explained', [
          'Starch, proteins and lipids are too big to be absorbed. Enzymes break them into small, soluble molecules that pass through the wall of the small intestine into the blood.',
          'Bile makes lipase work faster in two ways: the bigger surface area of fat droplets, and the right (slightly alkaline) pH.',
          'Bile does not chemically digest fat itself; it only breaks it into smaller droplets.',
        ]],
        ['Common mistakes', [
          'Calling bile an enzyme.',
          'Saying lipids are broken into “fatty acids” only: the products are fatty acids and glycerol.',
        ]],
      ],
    },
    'Food tests': {
      s: 'Chemical tests (reagents) show which food molecules are present: iodine for starch, Benedict’s for sugars, biuret for protein, Sudan III or ethanol for lipids.',
      p: [
        '<b>Starch test:</b> iodine solution turns from orange-brown to blue-black.',
        '<b>Sugar test (reducing sugars):</b> Benedict’s reagent, heated in a water bath, turns from blue to green, yellow or brick red.',
        '<b>Protein test:</b> biuret reagent turns from blue to purple (lilac).',
        '<b>Lipid test:</b> Sudan III stains lipids red, forming a red oily layer; or the ethanol emulsion test gives a cloudy white layer.',
        '<b>Preparing the food:</b> grind it with a pestle and mortar, mix with distilled water and filter.',
      ],
      figs: [['', 'food-tests', '']],
      more: [
        ['Method', [
          'Benedict’s: add Benedict’s reagent and heat in a water bath at about 75 °C for 5 minutes. Green, then yellow, orange and brick red show increasing amounts of sugar (a semi-quantitative test).',
          'Iodine: add a few drops of iodine solution; blue-black means starch.',
          'Biuret: add biuret reagent (or sodium hydroxide then copper sulfate solution) and shake; purple means protein.',
          'Lipids: add a few drops of Sudan III and shake; a red-stained layer on top means lipid. Or shake with ethanol, then pour into water: a cloudy white emulsion means lipid.',
        ]],
        ['Safety and common mistakes', [
          'Use a water bath, not a Bunsen burner, to heat Benedict’s; wear eye protection. Ethanol is flammable, so keep it away from flames. Biuret contains an irritant alkali.',
          'Forgetting to heat the Benedict’s test: no colour change happens without heating.',
        ]],
      ],
    },
    'The heart': {
      s: 'The heart is a muscular organ that pumps blood around the body in a double circulation: the right side to the lungs, the left side to the rest of the body.',
      p: [
        '<b>Double circulation:</b> blood passes through the heart twice per circuit: right side → lungs, left side → body.',
        '<b>Right atrium:</b> receives deoxygenated blood from the body through the vena cava.',
        '<b>Right ventricle:</b> pumps deoxygenated blood to the lungs through the pulmonary artery.',
        '<b>Left atrium:</b> receives oxygenated blood from the lungs through the pulmonary vein.',
        '<b>Left ventricle:</b> pumps oxygenated blood to the body through the aorta; it has the thickest muscle wall.',
        '<b>Valves:</b> stop blood flowing backwards.',
        '<b>Coronary arteries:</b> branch off the aorta and supply the heart muscle itself with oxygenated blood.',
        '<b>Pacemaker:</b> a group of cells in the wall of the right atrium that controls the natural resting heart rate.',
        '<b>Artificial pacemaker:</b> an electrical device used to correct an irregular heart rate.',
      ],
      figs: [['', 'heart', 'The heart, drawn as if you are facing the person: their left side is on the right of the diagram']],
      more: [
        ['Blood’s route', [
          'Vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body.',
          'The atria contract to push blood into the ventricles; then the ventricles contract to push blood out into the arteries.',
          'Valves between each atrium and ventricle, and at the start of the pulmonary artery and aorta, close to prevent backflow.',
          'In a double circulation, blood returns to the heart after the lungs so it can be pumped to the body at high pressure.',
        ]],
        ['Common mistakes', [
          'Mixing up the pulmonary artery and vein: arteries carry blood away from the heart, even when it is deoxygenated.',
          'Saying the left side is thicker “because it carries more blood”: both sides pump the same volume; the left pumps at higher pressure, all round the body.',
          'Forgetting the diagram is a mirror image: the left side of the heart is on the right of the page.',
        ]],
      ],
      g9: 'The left ventricle wall is thicker because it pumps blood all round the body, needing higher pressure.',
    },
    'The lungs and gas exchange': {
      s: 'Air reaches millions of tiny alveoli in the lungs. Oxygen diffuses into the blood and carbon dioxide diffuses out, across walls only one cell thick.',
      p: [
        '<b>Trachea:</b> the windpipe; carries air from the mouth and nose to the lungs; held open by rings of cartilage.',
        '<b>Bronchi:</b> the two tubes the trachea splits into, one to each lung.',
        '<b>Bronchioles:</b> smaller tubes that branch from the bronchi and end in alveoli.',
        '<b>Alveoli:</b> tiny air sacs where gas exchange happens.',
        '<b>Gas exchange:</b> oxygen diffuses from the air in the alveoli into the blood; carbon dioxide diffuses from the blood into the alveoli.',
        '<b>Large surface area:</b> millions of alveoli give a huge surface area for diffusion.',
        '<b>Thin walls:</b> alveolus and capillary walls are one cell thick, giving a short diffusion distance.',
        '<b>Good blood supply:</b> each alveolus is surrounded by capillaries, which carry oxygen away and keep the concentration gradient steep.',
        '<b>Ventilation:</b> breathing brings in fresh air and removes stale air, keeping the gradients steep.',
      ],
      figs: [['', 'lungs', 'Airways end in alveoli; each alveolus is wrapped in capillaries']],
      more: [
        ['Explained', [
          'Blood arriving at the lungs (from the pulmonary artery) is low in oxygen and high in carbon dioxide; air in the alveoli is high in oxygen and low in carbon dioxide, so both gases diffuse down their concentration gradients.',
          'Oxygenated blood then returns to the heart in the pulmonary vein, to be pumped round the body.',
          'Every feature of the alveoli increases the rate of diffusion: large surface area, short diffusion distance and steep concentration gradients.',
        ]],
        ['Common mistakes', [
          'Saying oxygen “is pumped” into the blood: it diffuses.',
          'Confusing breathing (ventilation) with respiration (releasing energy in cells).',
        ]],
      ],
      g9: 'For any exchange surface, give the feature and its effect on diffusion: “many alveoli give a large surface area, so the rate of diffusion of oxygen into the blood is faster.”',
    },
    'Blood vessels': {
      s: 'Arteries carry blood away from the heart at high pressure, veins bring it back at low pressure, and capillaries exchange substances with the tissues.',
      p: [
        '<b>Arteries:</b> carry blood away from the heart at high pressure.',
        '<b>Artery walls:</b> thick layers of muscle and elastic fibres, to withstand and maintain the high pressure; narrow lumen.',
        '<b>Veins:</b> carry blood back to the heart at low pressure.',
        '<b>Vein structure:</b> thin walls, a wide lumen, and valves to stop blood flowing backwards.',
        '<b>Capillaries:</b> tiny vessels with walls one cell thick, so substances diffuse quickly between blood and tissues.',
        '<b>Lumen:</b> the space inside a blood vessel that blood flows through.',
        '<b>Rate of blood flow:</b> volume of blood ÷ time.',
      ],
      figs: [['', 'vessels', '']],
      more: [
        ['Explained', [
          'Elastic fibres in artery walls stretch as the heart pumps and then recoil, keeping the blood moving; this is what you feel as a pulse.',
          'Veins have a large lumen to reduce resistance to flow at low pressure. Muscles around them squeeze them, and the valves make sure the blood can only go towards the heart.',
          'Capillaries form networks through every tissue, so every cell is close to one. Oxygen and glucose diffuse out to the cells; carbon dioxide and other wastes diffuse in.',
        ]],
        ['Worked example', [
          '2500 ml of blood flows through an artery in 4 minutes. Rate = 2500 ÷ 4 = 625 ml/min.',
        ]],
      ],
      g9: 'Match each feature to a reason: thick, elastic artery walls withstand high pressure; valves in veins stop backflow at low pressure; capillary walls one cell thick give a short diffusion distance.',
    },
    'Blood': {
      s: 'Blood is a tissue made of plasma with red blood cells, white blood cells and platelets suspended in it.',
      p: [
        '<b>Plasma:</b> the pale yellow liquid that carries the blood cells, and dissolved glucose, carbon dioxide, urea, hormones and proteins.',
        '<b>Red blood cells:</b> carry oxygen from the lungs to the cells.',
        '<b>Haemoglobin:</b> the red protein in red blood cells that joins with oxygen (forming oxyhaemoglobin) in the lungs and releases it in the tissues.',
        '<b>Red cell adaptations:</b> no nucleus, so more room for haemoglobin; biconcave disc shape gives a large surface area for oxygen to diffuse.',
        '<b>White blood cells:</b> part of the immune system; they have a nucleus and defend against pathogens.',
        '<b>Platelets:</b> small fragments of cells with no nucleus; they help the blood clot.',
      ],
      figs: [['', 'blood-cells', '']],
      more: [
        ['Explained', [
          'White blood cells fight infection in three ways: some engulf pathogens (phagocytosis); some (lymphocytes) make antibodies and antitoxins.',
          'Clots seal wounds, stopping blood loss and keeping pathogens out.',
          'In a micrograph, red cells have no nucleus and look paler in the middle; white cells are bigger with a large, often lobed nucleus.',
        ]],
        ['Common mistakes', [
          'Saying plasma is a type of cell: it is the liquid part of blood.',
          'Saying platelets are cells: they are fragments of cells.',
        ]],
      ],
      g9: 'Link each blood cell feature to its function: no nucleus means more space for haemoglobin, so more oxygen carried; a biconcave shape gives a large surface area for faster diffusion of oxygen.',
    },
    'Coronary heart disease': {
      s: 'In coronary heart disease, fatty material builds up in the coronary arteries, narrowing them, so less oxygen reaches the heart muscle.',
      p: [
        '<b>Coronary heart disease (CHD):</b> layers of fatty material build up inside the coronary arteries, narrowing them.',
        '<b>Effect:</b> blood flow through the coronary arteries is reduced, so the heart muscle gets less oxygen.',
        '<b>Result:</b> chest pain (angina) or a heart attack if the heart muscle can’t respire.',
        '<b>Stents:</b> mesh tubes inserted to keep the coronary arteries open.',
        '<b>Statins:</b> drugs that reduce blood cholesterol levels, slowing the rate of fatty material deposit.',
        '<b>Non-communicable:</b> CHD can’t be passed from person to person.',
      ],
      figs: [['', 'stent', '']],
      more: [
        ['Explained', [
          'The fatty material contains cholesterol. As it builds up, the lumen of the artery gets narrower and blood clots can form on it.',
          'Without enough oxygen, heart muscle cells can’t respire aerobically to release energy, and they can die.',
          'Risk factors include a diet high in saturated fat, smoking, lack of exercise, obesity and high blood pressure.',
        ]],
        ['Evaluating treatments', [
          'Stents: quick recovery and low risk, and they work straight away; but the artery can narrow again, and there is a risk of blood clots and infection.',
          'Statins: reduce the risk of CHD and need no surgery; but they must be taken every day for life, take time to work, and can have side effects (e.g. liver problems).',
        ]],
      ],
    },
    'Treating heart disease': {
      s: 'Faulty valves can be replaced; heart failure can be treated with a transplant or an artificial heart; an irregular heartbeat with an artificial pacemaker.',
      p: [
        '<b>Faulty valves:</b> may not open fully or may leak, so the heart pumps less efficiently.',
        '<b>Replacement valves:</b> biological (from animals such as pigs or cows) or mechanical.',
        '<b>Heart failure:</b> may be treated by transplanting a donor heart, or a heart and lungs.',
        '<b>Artificial hearts:</b> keep patients alive while they wait for a transplant, or let the heart rest to help recovery.',
        '<b>Artificial pacemaker:</b> an electrical device that corrects an irregular heart rate.',
        '<b>Statin drawbacks:</b> must be taken long term and can have side effects.',
      ],
      figs: [['Weighing up treatments', 'chd-treatments', '']],
      more: [
        ['Weighing up treatments', [
          'Lifestyle changes (healthy diet, exercise, not smoking) are cheap and low risk, but slow to work and rely on the patient.',
        ]],
      ],
      g9: 'Evaluate treatments by weighing effectiveness against risks: surgery risks infection and rejection; drugs have side effects; donor organs are in short supply.',
    },
    'Health and risk factors': {
      s: 'Health is physical and mental well-being. Diseases are communicable or non-communicable, and risk factors (lifestyle, environment, genes) make some diseases more likely.',
      p: [
        '<b>Health:</b> a state of physical and mental well-being.',
        '<b>Communicable disease:</b> caused by a pathogen and can spread from person to person (or animal), e.g. measles.',
        '<b>Non-communicable disease:</b> can’t be passed on, e.g. coronary heart disease, most cancers, Type 2 diabetes.',
        '<b>Risk factor:</b> something linked to an increased rate of a disease, e.g. smoking, obesity, alcohol.',
        '<b>Causal mechanism:</b> some risk factors are proven to cause a disease, e.g. chemicals in tobacco smoke cause lung cancer.',
        '<b>Correlation:</b> a link between a factor and a disease; on its own it does not prove the factor causes it.',
        '<b>Carcinogen:</b> a substance or radiation that causes cancer, e.g. ionising radiation.',
      ],
      more: [
        ['What affects health', [
          'Diet, stress, life situations and whether you have other diseases all affect physical and mental health.',
          'Diseases can interact: a weak immune system makes infection more likely; some viruses in cells can trigger cancer (e.g. HPV and cervical cancer); immune reactions to a pathogen can trigger allergies such as skin rashes and asthma; serious physical illness can lead to depression.',
        ]],
        ['Lifestyle risk factors', [
          '<b>Diet, smoking and lack of exercise:</b> cardiovascular disease.',
          '<b>Obesity:</b> Type 2 diabetes.',
          '<b>Alcohol:</b> liver disease and brain damage.',
          '<b>Smoking:</b> lung disease and lung cancer.',
          '<b>Smoking and alcohol during pregnancy:</b> harm the unborn baby (low birth weight, damage to development).',
          '<b>Carcinogens such as ionising radiation:</b> cancer.',
          'Risk factors can be at the level of a person (e.g. smoking) or a community (e.g. local air pollution).',
        ]],
        ['Cost of non-communicable diseases', [
          'Treating them costs the NHS and the economy a lot (e.g. lost working days), and they affect the quality of life of patients and families.',
        ]],
        ['Interpreting data', [
          'Look for a correlation in the graph or table, then say whether there is a known causal mechanism.',
          'Trust conclusions more if the sample is large, studies were repeated, and other variables (e.g. age, diet) were controlled.',
        ]],
      ],
      g9: 'A correlation alone does not prove cause. Look for a proven mechanism, large samples and repeated studies.',
    },
    'Cancer': {
      s: 'Cancer is the result of changes in cells that lead to uncontrolled growth and division. Tumours can be benign or malignant.',
      p: [
        '<b>Cancer:</b> changes (mutations) in cells lead to uncontrolled growth and division by mitosis.',
        '<b>Tumour:</b> a mass of abnormal cells.',
        '<b>Benign tumour:</b> abnormal cells contained in one area, usually within a membrane; they do not invade other parts of the body.',
        '<b>Malignant tumour:</b> a cancer; invades neighbouring tissues and spreads in the blood to form secondary tumours elsewhere.',
        '<b>Lifestyle risk factors:</b> smoking, obesity, UV exposure (sunbeds and sunlight), alcohol, viral infection.',
        '<b>Genetic risk factors:</b> some inherited alleles increase the risk, e.g. BRCA alleles and breast cancer.',
      ],
      more: [
        ['Explained', [
          'Malignant tumour cells can break off, travel in the blood and settle in other tissues, where they grow into secondary tumours. This spreading is what makes cancer so dangerous.',
          'Benign tumours can still cause harm if they press on organs (e.g. in the brain), but they don’t spread.',
          'Treatments include surgery, radiotherapy and chemotherapy (drugs that stop cells dividing). Screening helps find cancers early, when treatment works best.',
        ]],
      ],
      g9: 'Benign tumours stay in one place inside a membrane; malignant ones invade tissue and spread in the blood to form secondary tumours. That difference is the 2-mark answer.',
    },
    'Plant tissues and organs': {
      s: 'The leaf is a plant organ. Its tissues are arranged so it can photosynthesise, exchange gases and transport water and sugars.',
      p: [
        '<b>Plant organs:</b> roots, stems and leaves; together they form a plant organ system for transporting substances.',
        '<b>Epidermal tissue:</b> covers the plant; the upper epidermis is transparent and coated in a waxy cuticle.',
        '<b>Waxy cuticle:</b> reduces water loss from the leaf.',
        '<b>Palisade mesophyll:</b> tall cells packed with chloroplasts near the top of the leaf; the main site of photosynthesis.',
        '<b>Spongy mesophyll:</b> loosely packed cells with air spaces, so gases diffuse easily.',
        '<b>Xylem and phloem:</b> transport water, mineral ions and sugars; they also support the leaf (veins).',
        '<b>Stomata:</b> pores, mostly on the lower surface, that let carbon dioxide in and oxygen and water vapour out.',
        '<b>Guard cells:</b> pairs of cells around each stoma that open and close it.',
        '<b>Meristem tissue:</b> at the growing tips of shoots and roots; makes new cells that can differentiate.',
      ],
      figs: [['', 'leaf', 'Cross-section of a leaf']],
      more: [
        ['How the leaf is adapted', [
          'Broad and flat, giving a large surface area to absorb light.',
          'Thin, so gases only diffuse a short distance.',
          'The upper epidermis is transparent, so light passes straight through to the palisade cells, which are near the top and full of chloroplasts.',
          'Air spaces in the spongy mesophyll give a large surface area for gas exchange.',
          'Most stomata are on the shaded, cooler lower surface, which reduces water loss.',
        ]],
      ],
      g9: 'Tie each tissue to photosynthesis or gas exchange: palisade cells near the top with many chloroplasts absorb most light; air spaces in the spongy layer let CO₂ reach the cells.',
    },
    'Transpiration and translocation': {
      s: 'Water moves up the xylem in the transpiration stream; dissolved sugars move up and down the phloem by translocation.',
      p: [
        '<b>Transpiration:</b> the loss of water vapour from the leaves, mainly through the stomata.',
        '<b>Transpiration stream:</b> the movement of water from the roots, up the xylem, to the leaves, pulled by transpiration.',
        '<b>Xylem:</b> hollow tubes strengthened by lignin; carry water and mineral ions from the roots to the stem and leaves.',
        '<b>Phloem:</b> elongated living cells with pores in the end walls (sieve plates); carry dissolved sugars.',
        '<b>Translocation:</b> the movement of dissolved sugars (food) in the phloem from the leaves to the rest of the plant, for immediate use or storage.',
        '<b>Guard cells:</b> swell and open the stomata when the plant has plenty of water; become flaccid and close them when it is short of water.',
      ],
      figs: [['', 'xylem-phloem', 'Xylem carries water up; phloem carries sugars both ways']],
      more: [
        ['How transpiration works', [
          'Water evaporates from the surfaces of the mesophyll cells into the air spaces, then diffuses out of the leaf through the stomata.',
          'This pulls water up through the xylem in a continuous column, which in turn draws water into the root hair cells by osmosis.',
          'The transpiration stream also carries mineral ions, keeps cells turgid (supporting the plant) and cools the leaf.',
        ]],
        ['Translocation', [
          'Sugars made by photosynthesis in the leaves are carried to growing regions (e.g. shoot tips) and storage organs (e.g. roots, fruits, seeds).',
          'Phloem can carry sugars both up and down the plant.',
        ]],
        ['Common mistakes', [
          'Saying xylem carries sugar or that transpiration happens in the phloem.',
          'Saying water is “sucked up”: it is pulled up by evaporation from the leaves.',
        ]],
      ],
      g9: 'Transpiration is driven by evaporation at the leaf, not by the roots pushing. Link the steps: evaporation from mesophyll cells → diffusion out of stomata → water pulled up the xylem → osmosis into root hairs.',
    },
    'Factors affecting transpiration': {
      s: 'Anything that speeds up evaporation or diffusion of water vapour from the leaf speeds up transpiration. A potometer estimates the rate.',
      p: [
        '<b>Temperature:</b> warmer means water molecules have more energy, so evaporation and diffusion are faster.',
        '<b>Humidity:</b> drier air gives a steeper concentration gradient of water vapour, so faster transpiration.',
        '<b>Air movement (wind):</b> carries water vapour away from the leaf, keeping the gradient steep, so faster transpiration.',
        '<b>Light intensity:</b> brighter light opens more stomata (for photosynthesis), so more water is lost.',
        '<b>Potometer:</b> measures the rate of water uptake by a cut shoot, which is used to estimate the rate of transpiration.',
        '<b>Rate of water uptake:</b> distance the air bubble moves ÷ time.',
      ],
      figs: [['Measuring it with a potometer', 'potometer', 'As the shoot loses water, it draws water along the tube, so the bubble moves towards the shoot']],
      more: [
        ['Measuring it with a potometer', [
          'Cut the shoot underwater (so no air gets into the xylem) and set up the potometer airtight.',
          'Let a single air bubble into the capillary tube and time how far it moves.',
          'Change one factor (e.g. use a fan for wind, or a lamp) and keep the others the same. Use the reservoir to reset the bubble between readings.',
          'A potometer measures water uptake, not transpiration directly: a little water is used in photosynthesis and to keep cells turgid.',
        ]],
        ['Stomata', [
          'Stomatal density can be estimated by painting nail varnish on a leaf, peeling it off and counting stomata in a known area under a microscope.',
        ]],
        ['Worked example', [
          'A bubble moves 15 mm in 5 minutes in a tube of radius 0.5 mm.',
          'Volume = πr² × distance = π × 0.5² × 15 = 11.8 mm³. Rate = 11.8 ÷ 5 = 2.4 mm³ per minute.',
        ]],
      ],
      g9: 'Rate of water uptake = distance the bubble moves ÷ time; convert to volume using πr² × distance.',
    },
  }, { 'The heart and blood': ['The lungs and gas exchange'] });

  /* ============ 4.3 Infection and response ============ */
  add('binf', {
    'Communicable diseases': {
      s: 'Communicable (infectious) diseases are caused by pathogens: viruses, bacteria, protists and fungi. They spread by direct contact, water or air.',
      p: [
        '<b>Pathogen:</b> a microorganism that causes infectious disease.',
        '<b>Four types of pathogen:</b> viruses, bacteria, protists and fungi; they infect plants and animals.',
        '<b>Ways pathogens spread:</b> direct contact, water, or air (droplets).',
        '<b>Vector:</b> an organism that carries a pathogen from one host to another, e.g. the mosquito for malaria.',
        '<b>Bacteria:</b> reproduce rapidly in the body and may produce toxins (poisons) that damage tissues and make us feel ill.',
        '<b>Viruses:</b> live and reproduce inside cells, causing cell damage when they burst out.',
        '<b>Preventing spread:</b> hygiene, destroying or controlling vectors, isolating infected individuals, and vaccination.',
      ],
      figs: [['All the diseases you need', 'pathogens', 'Learn one line for each disease: pathogen, spread, symptoms, control']],
      more: [
        ['Stopping the spread', [
          '<b>Hygiene:</b> washing hands, disinfecting surfaces, cooking food properly, not sneezing into the air.',
          '<b>Isolation:</b> keeping infected people or animals away from others.',
          '<b>Controlling vectors:</b> e.g. killing mosquitoes or stopping them breeding.',
          '<b>Vaccination:</b> stops people catching the disease, so it can’t be passed on.',
        ]],
        ['All the diseases you need', []],
        ['Common mistakes', [
          'Saying antibiotics kill viruses: they only affect bacteria.',
          'Calling all microorganisms pathogens: only those that cause disease are.',
        ]],
      ],
      g9: 'Viruses damage cells by reproducing inside them and bursting out; bacteria damage tissues with the toxins they release. Naming the mechanism, not just “they make you ill”, earns the mark.',
    },
    'Viral diseases': {
      s: 'Measles, HIV and tobacco mosaic virus (TMV) are the viral diseases you need to know.',
      p: [
        '<b>Measles symptoms:</b> fever and a red skin rash; can be fatal if complications arise.',
        '<b>Measles spread:</b> by inhaling droplets from sneezes and coughs.',
        '<b>Measles prevention:</b> most young children are vaccinated against it.',
        '<b>HIV symptoms:</b> a flu-like illness at first; the virus then attacks the body’s immune cells.',
        '<b>HIV spread:</b> sexual contact, or exchange of body fluids such as blood (e.g. sharing needles).',
        '<b>HIV treatment:</b> antiretroviral drugs, which stop the virus reproducing.',
        '<b>AIDS:</b> late-stage HIV infection, when the immune system is so damaged it can’t deal with other infections or cancers.',
        '<b>Tobacco mosaic virus (TMV):</b> a plant virus causing a mosaic pattern of discoloured leaves (e.g. tomatoes, tobacco).',
        '<b>Effect of TMV:</b> discoloured leaves have less chlorophyll, so less photosynthesis and poor growth.',
      ],
      more: [
        ['Explained', [
          'Viruses can’t be killed by antibiotics, so prevention (vaccination, avoiding contact) and antiviral drugs are the main defences.',
          'With antiretroviral drugs, people with HIV can live a normal life span and the virus is much less likely to be passed on.',
        ]],
      ],
      g9: 'For TMV, chain the effect: discoloured leaves → less chlorophyll → less light absorbed → less photosynthesis → less glucose → poor growth.',
    },
    'Bacterial diseases': {
      s: 'Salmonella food poisoning and gonorrhoea are the bacterial diseases you need to know.',
      p: [
        '<b>Salmonella spread:</b> bacteria eaten in undercooked food, or food prepared in unhygienic conditions.',
        '<b>Salmonella symptoms:</b> fever, abdominal cramps, vomiting and diarrhoea, caused by the bacteria and the toxins they secrete.',
        '<b>Salmonella control:</b> UK poultry are vaccinated against Salmonella; cook food thoroughly; good hygiene.',
        '<b>Gonorrhoea:</b> a sexually transmitted disease (STD).',
        '<b>Gonorrhoea symptoms:</b> a thick yellow or green discharge from the vagina or penis, and pain on urinating.',
        '<b>Gonorrhoea treatment:</b> antibiotics; it used to be treated with penicillin, but many strains are now resistant.',
        '<b>Gonorrhoea prevention:</b> treating infected people with antibiotics, and using a barrier method of contraception such as a condom.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain why gonorrhoea is becoming harder to treat. [2 marks]</i>',
          '✓ Many strains of the bacterium are now resistant to antibiotics such as penicillin.',
          '✓ So the antibiotic no longer kills them, and the resistant bacteria survive and spread.',
        ]],
        ['Common mistakes', [
          'Saying Salmonella is spread by droplets: it is spread in food.',
        ]],
      ],
      g9: 'Gonorrhoea is a real-life example of antibiotic resistance: penicillin stopped working because resistant strains survived and spread by natural selection.',
    },
    'Fungal and protist diseases': {
      s: 'Rose black spot is a fungal disease of plants; malaria is caused by a protist carried by mosquitoes.',
      p: [
        '<b>Rose black spot:</b> a fungus causing purple or black spots on leaves, which often turn yellow and drop early.',
        '<b>Effect of black spot:</b> less photosynthesis, so the plant doesn’t grow well.',
        '<b>Black spot spread:</b> spores carried by water or wind.',
        '<b>Black spot treatment:</b> fungicides, and removing and destroying the affected leaves.',
        '<b>Malaria:</b> caused by a protist; its life cycle includes the mosquito, which is the vector.',
        '<b>Malaria symptoms:</b> recurrent episodes of fever; can be fatal.',
        '<b>Malaria control:</b> stopping mosquitoes breeding (draining standing water, insecticides) and using mosquito nets to avoid being bitten.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Malaria is caused by a protist. Suggest two ways to reduce the spread of malaria. [2 marks]</i>',
          '✓ Stop mosquitoes breeding, e.g. drain standing water or use insecticide.',
          '✓ Use mosquito nets to stop people being bitten.',
        ]],
        ['Common mistakes', [
          'Saying the mosquito causes malaria: it is the vector; a protist is the pathogen.',
        ]],
      ],
      g9: 'Malaria is controlled by targeting the vector: break the mosquito’s breeding or stop it biting, and the protist can’t pass between people.',
    },
    'Non-specific defences': {
      s: 'The body’s first line of defence stops pathogens getting in: the skin, nose, trachea and bronchi, and the stomach.',
      p: [
        '<b>Skin:</b> a physical barrier; it also makes antimicrobial secretions and is covered in harmless microorganisms that compete with pathogens.',
        '<b>Nose:</b> hairs and mucus trap particles that may contain pathogens.',
        '<b>Trachea and bronchi:</b> cells make mucus that traps pathogens; ciliated cells waft the mucus up to the throat, where it is swallowed.',
        '<b>Stomach:</b> hydrochloric acid kills pathogens in food and drink.',
        '<b>Scabs (blood clots):</b> seal cuts so pathogens can’t get in.',
      ],
      more: [
        ['Explained', [
          'These defences are “non-specific”: they work against all pathogens, not one in particular.',
          'If a pathogen gets past them, the immune system (white blood cells) takes over.',
          'Smoking damages the cilia, so mucus and pathogens build up in the lungs, making chest infections more likely.',
        ]],
      ],
      g9: 'Swallowed mucus ends up in the stomach, where the acid kills the trapped pathogens: link the two defences.',
    },
    'The immune system': {
      s: 'If a pathogen gets into the body, white blood cells destroy it by phagocytosis, antibodies and antitoxins. Memory cells give immunity.',
      p: [
        '<b>Phagocytosis:</b> white blood cells (phagocytes) engulf pathogens and digest them with enzymes.',
        '<b>Antigen:</b> a protein on the surface of a pathogen that the immune system recognises as foreign.',
        '<b>Antibodies:</b> proteins made by lymphocytes that bind to a specific antigen, clumping pathogens together or marking them for destruction.',
        '<b>Antitoxins:</b> made by lymphocytes; they neutralise (counteract) the toxins made by bacteria.',
        '<b>Lymphocytes:</b> white blood cells that make antibodies and antitoxins.',
        '<b>Memory cells:</b> stay in the blood after an infection, so antibodies are made quickly if the same pathogen returns.',
        '<b>Immunity:</b> the body can destroy a pathogen before it makes you ill, because it can make the right antibodies fast.',
      ],
      figs: [['Three ways white blood cells help', 'phagocytosis', ''], ['Three ways white blood cells help', 'antibodies', 'Each antibody fits only one antigen shape']],
      more: [
        ['Three ways white blood cells help', [
          'Phagocytes surround a pathogen, take it inside the cell and digest it.',
          'Each pathogen has its own antigens, so lymphocytes must make antibodies with the complementary shape. The first time, this takes a while, so you become ill.',
        ]],
        ['Common mistakes', [
          'Saying white blood cells “eat” bacteria without naming phagocytosis.',
          'Saying antibodies kill pathogens directly: they bind to specific antigens.',
          'Mixing up antigen (on the pathogen) and antibody (made by the body).',
        ]],
      ],
      g9: 'Specificity is the key word: an antibody’s shape is complementary to one antigen, so a new pathogen needs new antibodies, which is why you get ill the first time.',
    },
    'Vaccination': {
      s: 'A vaccine contains dead or inactive pathogens, so the body makes antibodies and memory cells without you getting ill.',
      p: [
        '<b>Vaccine:</b> small quantities of dead or inactive forms of a pathogen (or its antigens) put into the body.',
        '<b>Effect:</b> stimulates white blood cells (lymphocytes) to produce antibodies against the pathogen, and memory cells.',
        '<b>If the real pathogen enters later:</b> the right antibodies are produced rapidly and in large amounts, so you don’t become ill.',
        '<b>Secondary response:</b> faster, larger and longer-lasting than the first response.',
        '<b>Herd immunity:</b> if a large proportion of the population is immune, the spread of the pathogen is greatly reduced, protecting people who can’t be vaccinated.',
      ],
      figs: [['', 'immune-graph', 'The second exposure gives a much faster and bigger antibody response']],
      more: [
        ['Pros and cons', [
          'Vaccines have controlled or wiped out diseases (e.g. smallpox) and prevent epidemics.',
          'They don’t always give immunity, and some people have side effects (usually mild, such as a sore arm or a slight fever).',
          'Some people can’t be vaccinated (e.g. very young babies, people with weak immune systems), so they rely on herd immunity.',
        ]],
      ],
      g9: 'Sketch the antibody graph: the second exposure gives a faster, larger response than the first.',
    },
    'Antibiotics and painkillers': {
      s: 'Antibiotics kill bacteria inside the body; they don’t work on viruses. Painkillers only treat symptoms.',
      p: [
        '<b>Antibiotics:</b> medicines, such as penicillin, that kill infective bacteria inside the body.',
        '<b>Specific:</b> specific bacteria need to be treated with specific antibiotics.',
        '<b>Antibiotics and viruses:</b> antibiotics can’t kill viruses.',
        '<b>Why viruses are hard to treat:</b> they live inside cells, so it is hard to make drugs that kill them without damaging the body’s tissues.',
        '<b>Painkillers:</b> e.g. paracetamol; treat symptoms but don’t kill pathogens.',
        '<b>Antibiotic resistance:</b> strains of bacteria that antibiotics no longer kill, such as MRSA, are increasing.',
      ],
      more: [
        ['Explained', [
          'Antibiotics have greatly reduced deaths from bacterial diseases since penicillin came into use.',
          'Using antibiotics when they aren’t needed (e.g. for colds and flu, which are viruses) helps resistant strains to develop and spread.',
        ]],
        ['Common mistakes', [
          'Saying antibiotics are given for colds or flu.',
          'Saying bacteria “get used to” antibiotics: resistance arises by mutation and natural selection.',
        ]],
      ],
      g9: 'Antibiotics target bacterial structures (such as the cell wall) that human cells don’t have, which is why they can kill bacteria without harming us, and why they can’t touch viruses hidden inside our cells.',
    },
    'Discovering and developing drugs': {
      s: 'Many drugs first came from plants and microorganisms. New drugs are tested in the lab, then in clinical trials, for toxicity, efficacy and dose.',
      p: [
        '<b>Digitalis:</b> a heart drug that came from foxgloves.',
        '<b>Aspirin:</b> a painkiller that came from willow.',
        '<b>Penicillin:</b> discovered by Alexander Fleming from the Penicillium mould.',
        '<b>Modern drugs:</b> mostly synthesised by chemists in the pharmaceutical industry, though the starting point may still be a chemical from a plant.',
        '<b>Toxicity:</b> whether the drug is harmful (safe).',
        '<b>Efficacy:</b> whether the drug works.',
        '<b>Dose:</b> how much of the drug should be given.',
        '<b>Preclinical testing:</b> in the laboratory, using cells, tissues and live animals.',
        '<b>Clinical trials:</b> on healthy volunteers and patients; very low doses at first to test safety, then trials to find the optimum dose.',
        '<b>Placebo:</b> a dummy treatment with no drug in it, given to a control group for comparison.',
        '<b>Double-blind trial:</b> neither the patients nor the doctors know who gets the drug and who gets the placebo, which removes bias.',
        '<b>Peer review:</b> other scientists check the results before they are published, to prevent false claims.',
      ],
      figs: [['', 'drug-trials', '']],
      more: [
        ['Why trials are designed this way', [
          'Testing on cells and animals first means dangerous drugs are stopped before reaching people.',
          'Starting with low doses in healthy volunteers checks for side effects safely.',
          'A placebo group shows whether patients improve because of the drug itself, not just because they expect to.',
          'Double-blinding stops doctors and patients (consciously or not) influencing the results.',
        ]],
      ],
      g9: 'Results are peer reviewed before publication to check the methods and conclusions.',
    },
    'Making monoclonal antibodies': {
      s: 'Monoclonal antibodies are identical antibodies made by a clone of hybridoma cells. Each binds to one specific antigen. (Separate biology, HT)',
      p: [
        '<b>Monoclonal antibodies:</b> identical antibodies produced from a single clone of cells.',
        '<b>Specific:</b> they bind to only one binding site on one antigen, so they can target a specific chemical or cell.',
        '<b>Step 1:</b> a mouse is injected with the chosen antigen; its lymphocytes make antibodies against it.',
        '<b>Step 2:</b> the lymphocytes are collected and combined (fused) with a particular kind of tumour cell.',
        '<b>Hybridoma cell:</b> the fused cell; it divides like a tumour cell and makes the antibody like a lymphocyte.',
        '<b>Step 3:</b> a single hybridoma cell is cloned to produce many identical cells, which all make the same antibody.',
        '<b>Step 4:</b> a large amount of the antibody is collected and purified.',
      ],
      figs: [['', 'monoclonal', '']],
      more: [
        ['Why a hybridoma is needed', [
          'Lymphocytes make the antibody but don’t divide in the lab; tumour cells divide endlessly but make no antibody. Fusing them gives a cell that does both.',
        ]],
      ],
      g9: 'Learn the reason for fusing: the lymphocyte gives the antibody, the tumour cell gives rapid division. Explaining both halves earns the marks.',
    },
    'Uses of monoclonal antibodies': {
      s: 'Because they bind to one specific antigen, monoclonal antibodies are used in pregnancy tests, lab tests, research and cancer treatment. (Separate biology, HT)',
      p: [
        '<b>Pregnancy tests:</b> antibodies detect the hormone hCG in urine.',
        '<b>Laboratory tests:</b> measure the levels of hormones and other chemicals in blood, or detect pathogens.',
        '<b>Research:</b> locate or identify specific molecules in cells or tissues, by binding to them with a fluorescent dye attached.',
        '<b>Treating cancer:</b> antibodies carry a radioactive substance, a toxic drug or a chemical that stops cells dividing straight to cancer cells; or they help the immune system attack the cancer cells.',
        '<b>Advantage in cancer treatment:</b> the drug reaches only cancer cells, so healthy cells are less harmed.',
        '<b>Problem:</b> they create more side effects than expected, so they are not as widely used as everyone hoped.',
      ],
      figs: [['How a pregnancy test works', 'pregnancy-test', ''], ['All the uses', 'monoclonal-uses', '']],
      more: [
        ['How a pregnancy test works', [
          'Urine soaks along the stick. In the first zone, mobile antibodies attached to blue beads bind to any hCG.',
          'At the test line, fixed antibodies trap the hCG (with its bead attached), so a blue line appears only if hCG is present.',
          'At the control line, fixed antibodies trap any beads, whether or not hCG is present, showing the test has worked.',
        ]],
        ['All the uses', []],
      ],
      g9: 'In the pregnancy test, the control line proves the test worked. Two lines means hCG is present; a control line only means it isn’t.',
    },
    'Detecting and identifying plant disease': {
      s: 'Plant diseases and mineral deficiencies show as visible signs. They can be identified with manuals, lab tests or antibody testing kits. (Separate biology)',
      p: [
        '<b>Signs of disease:</b> stunted growth, spots on leaves, areas of decay (rot), growths, malformed stems or leaves, discolouration, and the presence of pests.',
        '<b>Identifying a disease:</b> a gardening manual or website, taking infected plants to a laboratory, or testing kits containing monoclonal antibodies.',
        '<b>Plant pathogens:</b> viral (e.g. TMV), fungal (e.g. rose black spot) and bacterial.',
        '<b>Aphids:</b> insect pests that feed on sap from the phloem, weakening the plant and spreading viruses.',
        '<b>Nitrate deficiency:</b> stunted growth, because nitrate ions are needed to make proteins.',
        '<b>Magnesium deficiency:</b> chlorosis (yellow leaves), because magnesium ions are needed to make chlorophyll.',
      ],
      more: [
        ['Exam-style question', [
          '<i>A gardener’s tomato plants have yellow leaves. Suggest one cause and explain it. [2 marks]</i>',
          '✓ Magnesium deficiency (or a disease such as TMV).',
          '✓ Magnesium is needed to make chlorophyll, so less chlorophyll makes the leaves yellow.',
        ]],
      ],
      g9: 'Link the ion to the molecule: nitrate → amino acids → proteins → growth; magnesium → chlorophyll → photosynthesis → green leaves.',
    },
    'Plant defences': {
      s: 'Plants defend themselves with physical barriers, chemicals and mechanical adaptations. (Separate biology)',
      p: [
        '<b>Cellulose cell walls:</b> a physical barrier to pathogens.',
        '<b>Waxy cuticle:</b> a tough layer on leaves that pathogens can’t easily get through.',
        '<b>Bark:</b> layers of dead cells on stems that fall off, taking pathogens with them.',
        '<b>Antibacterial chemicals:</b> e.g. made by mint and witch hazel.',
        '<b>Poisons:</b> deter herbivores, e.g. tobacco, foxgloves, deadly nightshade.',
        '<b>Thorns and hairs:</b> deter animals from eating the plant.',
        '<b>Drooping or curling leaves:</b> leaves that droop or curl when touched, knocking insects off.',
        '<b>Mimicry:</b> tricks animals, e.g. looking as if the plant already has butterfly eggs, or looks like a stone.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Give one physical and one chemical defence of plants. [2 marks]</i>',
          '✓ Physical: e.g. waxy cuticle, cellulose cell walls or bark.',
          '✓ Chemical: e.g. antibacterial chemicals (mint) or poisons (foxgloves).',
        ]],
        ['Common mistakes', [
          'Calling thorns a physical defence: AQA calls them a mechanical adaptation.',
        ]],
      ],
      g9: 'Sort defences into physical (barriers), chemical (substances) and mechanical (adaptations that deter animals) and give one example of each.',
    },
  });

  /* ============ 4.4 Bioenergetics ============ */
  add('bbio', {
    'Photosynthesis': {
      s: 'In photosynthesis, plants and algae use light energy to make glucose and oxygen from carbon dioxide and water. It is endothermic.',
      p: [
        '<b>Word equation:</b> carbon dioxide + water → glucose + oxygen (light energy absorbed by chlorophyll).',
        '<b>Symbol equation:</b> 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
        '<b>Endothermic:</b> photosynthesis takes in energy from the environment, as light.',
        '<b>Where:</b> in chloroplasts, where chlorophyll absorbs the light.',
        '<b>Carbon dioxide:</b> diffuses into the leaf through the stomata.',
        '<b>Water:</b> comes from the roots, up the xylem.',
        '<b>Oxygen:</b> diffuses out of the leaf through the stomata, or is used in respiration.',
      ],
      more: [
        ['Explained', [
          'Chlorophyll is a green pigment; it absorbs mainly red and blue light.',
          'The glucose made is the starting point of almost every food chain, because consumers get their biomass from plants.',
          'Plants respire all the time, day and night. In bright light, photosynthesis is faster than respiration, so overall they take in CO₂ and give out O₂.',
        ]],
        ['Common mistakes', [
          'Saying plants photosynthesise “instead of” respiring.',
          'Saying photosynthesis is exothermic: it is endothermic (energy in).',
        ]],
      ],
      g9: 'Photosynthesis is endothermic because energy (light) is transferred from the environment to the chloroplasts; respiration is the exothermic reverse.',
    },
    'Rate of photosynthesis': {
      s: 'The rate of photosynthesis depends on temperature, light intensity, carbon dioxide concentration and the amount of chlorophyll. Whichever is in shortest supply limits the rate.',
      p: [
        '<b>Factors:</b> temperature, light intensity, carbon dioxide concentration and the amount of chlorophyll.',
        '<b>Limiting factor:</b> the factor in shortest supply, which stops the rate increasing any further.',
        '<b>Light intensity:</b> more light, faster rate, until another factor limits it.',
        '<b>Carbon dioxide:</b> more CO₂, faster rate, until another factor limits it.',
        '<b>Temperature:</b> increases the rate up to an optimum; above it, the enzymes denature and the rate falls.',
        '<b>Chlorophyll:</b> less chlorophyll (from disease or a lack of magnesium) means less light is absorbed.',
        '<b>Greenhouses:</b> growers use heaters, artificial lighting and extra CO₂ (e.g. paraffin heaters) to increase the rate and the yield.',
      ],
      figs: [['Reading the graphs (HT)', 'limiting', 'While the line rises, light is limiting; where it levels off, something else is']],
      more: [
        ['Reading the graphs (HT)', [
          'While the line is rising, the factor on the x-axis is the limiting factor.',
          'When the line levels off, increasing that factor makes no difference: a different factor is now limiting.',
          'If a second curve with more CO₂ (or a higher temperature) is higher, then CO₂ (or temperature) was the limiting factor on the plateau.',
        ]],
        ['Greenhouse economics (HT)', [
          'Growers add extra heat, light or CO₂ only while it raises the yield enough to pay for itself. Once another factor is limiting, adding more is a waste of money.',
        ]],
        ['Required practical', [
          'Use pondweed to investigate the effect of light intensity: see the Required practicals topic for the full method.',
        ]],
        ['Common mistakes', [
          'Saying a factor is limiting on the flat part of a graph for that factor.',
          'Forgetting that a lamp also heats the plant.',
        ]],
      ],
      g9: 'Higher: on a graph, where the line levels off a different factor has become limiting. Name it from the graph conditions.',
    },
    'Inverse square law and light': {
      s: 'Light intensity is inversely proportional to the square of the distance from the light source. (HT)',
      p: [
        '<b>Inverse square law:</b> light intensity ∝ 1 ÷ distance².',
        '<b>Doubling the distance:</b> the light intensity falls to a quarter (1 ÷ 2²).',
        '<b>Tripling the distance:</b> the light intensity falls to a ninth (1 ÷ 3²).',
        '<b>Use:</b> explains why moving a lamp away from pondweed slows photosynthesis so quickly.',
      ],
      figs: [['', 'inverse-square', '']],
      more: [
        ['Worked example', [
          'A lamp 10 cm from pondweed gives a relative light intensity of 1. What is it at 20 cm?',
          'The distance has doubled, so intensity = 1 ÷ 2² = 0.25.',
          'Using 1/d²: at 10 cm, 1 ÷ 100 = 0.01; at 20 cm, 1 ÷ 400 = 0.0025, which is a quarter.',
        ]],
      ],
      g9: 'Use 1/d² as the light intensity on the x-axis of your graph: it gives a straight-line relationship where light is limiting.',
    },
    'Uses of glucose in plants': {
      s: 'The glucose made in photosynthesis is used for respiration, or turned into starch, cellulose, fats and oils, and amino acids.',
      p: [
        '<b>Respiration:</b> releases energy for the plant’s processes.',
        '<b>Starch:</b> an insoluble storage form of glucose, kept in roots, stems and leaves.',
        '<b>Why insoluble:</b> starch doesn’t affect osmosis, so cells don’t swell with water.',
        '<b>Fats and oils:</b> made for storage, especially in seeds.',
        '<b>Cellulose:</b> made to strengthen cell walls.',
        '<b>Amino acids:</b> made from glucose and nitrate ions absorbed from the soil, then used to make proteins.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain why a plant growing in soil with no nitrate ions has stunted growth. [3 marks]</i>',
          '✓ Nitrate ions are needed to make amino acids from glucose.',
          '✓ Amino acids are needed to make proteins.',
          '✓ Without proteins, the plant can’t make new cells and grow.',
        ]],
      ],
      g9: 'Plants need nitrate from the soil to turn glucose into amino acids, which is why a lack of nitrate stunts growth.',
    },
    'Aerobic respiration': {
      s: 'Respiration is an exothermic reaction that happens continuously in every living cell, releasing the energy the organism needs. Aerobic respiration uses oxygen.',
      p: [
        '<b>Cellular respiration:</b> an exothermic reaction that happens continuously in living cells, releasing energy for living processes.',
        '<b>Aerobic respiration:</b> respiration using oxygen.',
        '<b>Word equation:</b> glucose + oxygen → carbon dioxide + water.',
        '<b>Symbol equation:</b> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O.',
        '<b>Where:</b> mostly in mitochondria.',
        '<b>Energy released:</b> much more per glucose than anaerobic respiration.',
        '<b>Uses of the energy:</b> chemical reactions to build larger molecules, movement (muscle contraction), and keeping warm.',
      ],
      figs: [['Aerobic vs anaerobic', 'respiration-compare', '']],
      more: [
        ['Aerobic vs anaerobic', []],
        ['Common mistakes', [
          'Confusing respiration with breathing (ventilation).',
          'Saying respiration “produces” energy: it transfers (releases) energy.',
        ]],
      ],
      g9: 'Respiration is exothermic and goes on in every living cell, plants included, all the time. That is the contrast examiners look for with photosynthesis.',
    },
    'Anaerobic respiration': {
      s: 'Anaerobic respiration happens without oxygen. It releases much less energy because the glucose is only partly broken down.',
      p: [
        '<b>Anaerobic respiration:</b> respiration without oxygen.',
        '<b>In muscles:</b> glucose → lactic acid.',
        '<b>In plants and yeast:</b> glucose → ethanol + carbon dioxide.',
        '<b>Fermentation:</b> anaerobic respiration in yeast cells.',
        '<b>Energy released:</b> much less than aerobic, because the oxidation of glucose is incomplete.',
        '<b>Uses of fermentation:</b> bread-making (carbon dioxide makes the dough rise) and alcoholic drinks (ethanol).',
      ],
      figs: [['', 'respiration-compare', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain why anaerobic respiration releases less energy than aerobic respiration. [2 marks]</i>',
          '✓ Glucose is only partly broken down (incomplete oxidation).',
          '✓ Lactic acid or ethanol still contain stored energy.',
        ]],
        ['Common mistakes', [
          'Saying yeast makes lactic acid: yeast makes ethanol and carbon dioxide.',
          'Saying anaerobic respiration releases no energy: it releases a small amount.',
        ]],
      ],
      g9: 'Anaerobic respiration releases less energy because glucose is only partly oxidised: lactic acid and ethanol still contain energy.',
    },
    'Response to exercise': {
      s: 'During exercise, heart rate and breathing increase to supply more oxygen to muscles. If there isn’t enough, muscles respire anaerobically and build up an oxygen debt.',
      p: [
        '<b>Heart rate:</b> increases, pumping oxygenated blood to the muscles faster.',
        '<b>Breathing rate and breath volume:</b> increase, taking in more oxygen and removing more carbon dioxide.',
        '<b>Muscle fatigue:</b> during long periods of vigorous activity, muscles tire and stop contracting efficiently.',
        '<b>Anaerobic respiration in muscles:</b> happens when not enough oxygen arrives; it makes lactic acid.',
        '<b>Oxygen debt (HT):</b> the amount of extra oxygen the body needs after exercise to react with the lactic acid and remove it from cells.',
        '<b>Removing lactic acid (HT):</b> blood carries it from the muscles to the liver, where it is converted back into glucose.',
      ],
      figs: [['', 'oxygen-debt', 'You keep breathing hard after exercise to “repay” the oxygen debt']],
      more: [
        ['Explained', [
          'Muscles need more energy during exercise, so they respire faster and need more oxygen and glucose.',
          'Lactic acid build-up lowers the pH in muscle cells and contributes to fatigue and cramp.',
          'After exercise, heart rate and breathing stay high until the oxygen debt has been repaid.',
        ]],
      ],
      g9: 'Oxygen debt explains why breathing stays fast after exercise: the extra oxygen is needed to react with the lactic acid, which the liver turns back into glucose.',
    },
    'Metabolism': {
      s: 'Metabolism is the sum of all the reactions in a cell or the body. Energy from respiration drives many of them.',
      p: [
        '<b>Metabolism:</b> the sum of all the reactions in a cell or the body.',
        '<b>Glucose → starch, glycogen and cellulose:</b> joining glucose into large carbohydrates.',
        '<b>Lipid formation:</b> one molecule of glycerol joined to three fatty acids.',
        '<b>Amino acid formation (plants):</b> glucose and nitrate ions are used to make amino acids, which build proteins.',
        '<b>Respiration:</b> itself a metabolic reaction.',
        '<b>Urea formation:</b> excess proteins (amino acids) are broken down to form urea for excretion.',
      ],
      more: [
        ['Explained', [
          'Cells use energy from respiration to make new molecules: this is how organisms grow and repair themselves.',
          'Nearly all metabolic reactions are controlled by enzymes.',
        ]],
      ],
      g9: 'When asked for examples of metabolism, give both building-up reactions (glucose → starch, amino acids → proteins) and breaking-down ones (respiration, protein → urea).',
    },
  });

  /* ============ 4.5 Homeostasis and response ============ */
  add('bhom', {
    'What homeostasis is': {
      s: 'Homeostasis is keeping the conditions inside the body steady, so cells and enzymes can work at their best.',
      p: [
        '<b>Homeostasis:</b> the regulation of the internal conditions of a cell or organism to maintain optimum conditions for function, in response to internal and external changes.',
        '<b>Why it matters:</b> enzymes and cells only work well within narrow ranges of temperature, pH and water level.',
        '<b>Conditions controlled in humans:</b> blood glucose concentration, body temperature and water levels.',
        '<b>Two control systems:</b> the nervous system (fast, electrical) and the endocrine system (slower, hormones in the blood).',
      ],
      figs: [['Nervous vs hormonal control', 'nervous-hormonal', '']],
      more: [
        ['Nervous vs hormonal control', []],
        ['Explained', [
          'Body temperature is kept near 37 °C, the optimum for human enzymes; too hot and they denature, too cold and reactions slow down.',
          'Blood glucose must be kept steady so cells always have fuel for respiration, without water being drawn out of cells by osmosis.',
        ]],
      ],
      g9: 'Link homeostasis back to enzymes: stable temperature and pH keep enzyme active sites the right shape.',
    },
    'Control systems': {
      s: 'Automatic control systems have receptors, coordination centres and effectors. Most work by negative feedback.',
      p: [
        '<b>Stimulus:</b> a change in the environment (inside or outside the body).',
        '<b>Receptors:</b> cells that detect stimuli.',
        '<b>Coordination centres:</b> such as the brain, spinal cord and pancreas; they receive and process information from receptors.',
        '<b>Effectors:</b> muscles or glands that bring about responses which restore optimum levels.',
        '<b>Muscles:</b> respond by contracting. <b>Glands:</b> respond by secreting hormones.',
      ],
      figs: [['', 'control-system', '']],
      more: [
        ['Exam-style question', [
          '<i>When you get too hot, you sweat. Name the receptor, coordination centre and effector. [3 marks]</i>',
          '✓ Receptor: temperature receptors (in the thermoregulatory centre and skin).',
          '✓ Coordination centre: the thermoregulatory centre in the brain.',
          '✓ Effector: sweat glands.',
        ]],
      ],
      g9: 'In a six-marker, name each part of the system for the example given, e.g. receptor = thermoregulatory centre, effector = sweat glands.',
    },
    'Structure of the nervous system': {
      s: 'The nervous system carries electrical impulses from receptors to the CNS and on to effectors. Neurones are linked by synapses.',
      p: [
        '<b>Pathway:</b> stimulus → receptor → coordinator → effector → response.',
        '<b>Central nervous system (CNS):</b> the brain and spinal cord; it coordinates the response.',
        '<b>Neurones:</b> nerve cells that carry electrical impulses.',
        '<b>Sensory neurone:</b> carries impulses from receptors to the CNS.',
        '<b>Relay neurone:</b> carries impulses from sensory to motor neurones inside the CNS.',
        '<b>Motor neurone:</b> carries impulses from the CNS to effectors.',
        '<b>Synapse:</b> a tiny gap between two neurones.',
        '<b>How a synapse works:</b> the impulse triggers the release of a chemical (neurotransmitter), which diffuses across the gap and starts an impulse in the next neurone.',
      ],
      figs: [['How a synapse works', 'synapse', '']],
      more: [
        ['How a synapse works', [
          'Synapses slow impulses down slightly, because diffusion is slower than an electrical impulse.',
          'They make sure impulses only travel in one direction, and let one neurone connect with many others.',
        ]],
        ['Common mistakes', [
          'Saying the impulse “jumps” the synapse: a chemical diffuses across.',
          'Saying nerves carry “messages”: use the word impulses.',
        ]],
      ],
      g9: 'At a synapse, the signal changes from electrical to chemical and back to electrical. Say “neurotransmitter diffuses across the gap”.',
    },
    'Reflex arcs': {
      s: 'Reflexes are automatic, rapid responses that don’t involve the conscious part of the brain. They protect the body from harm.',
      p: [
        '<b>Reflex action:</b> an automatic and rapid response to a stimulus; it doesn’t involve the conscious brain.',
        '<b>Reflex arc:</b> stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response.',
        '<b>Relay neurone:</b> found in the spinal cord (or unconscious part of the brain).',
        '<b>Examples:</b> pulling your hand off a hot object; blinking; the pupil narrowing in bright light.',
        '<b>Why rapid:</b> the impulse doesn’t go to the conscious brain, so no time is spent deciding.',
      ],
      figs: [['', 'reflex-arc', 'Hand on a hot pan: the hand is pulled away before you feel the pain']],
      more: [
        ['Required practical', [
          'Measure reaction time with the ruler drop test and investigate a factor such as caffeine or practice: see the Required practicals topic.',
        ]],
        ['Common mistakes', [
          'Saying the brain decides in a reflex: the response bypasses conscious thought.',
          'Leaving out the relay neurone or the synapses.',
        ]],
      ],
      g9: 'Name the effector and its response precisely: “the biceps muscle contracts, pulling the hand away”.',
    },
    'The brain': {
      s: 'The brain controls complex behaviour. It is made of billions of interconnected neurones, with different regions doing different jobs. (Separate biology)',
      p: [
        '<b>Cerebral cortex:</b> consciousness, intelligence, memory and language.',
        '<b>Cerebellum:</b> coordinates muscle activity and balance.',
        '<b>Medulla:</b> controls unconscious activities such as heartbeat and breathing.',
        '<b>Studying the brain:</b> patients with brain damage, electrically stimulating parts of the brain, and MRI scans.',
        '<b>Treatment problems:</b> the brain is complex and delicate, easily damaged, and some areas are hard to reach; drugs may not cross into the brain.',
      ],
      figs: [['', 'brain', '']],
      more: [
        ['How scientists map the brain', [
          '<b>Brain damage:</b> if a patient loses one ability after damage to one area, that area probably controls it.',
          '<b>Electrical stimulation:</b> a small electric current applied to an area shows what it controls, e.g. a muscle twitches.',
          '<b>MRI scans:</b> show which areas are active during a task, such as listening to music.',
        ]],
      ],
      g9: 'For “evaluate brain treatment” questions, weigh benefits against the risk of damaging other areas, and the ethics of experimenting on people.',
    },
    'The eye': {
      s: 'The eye is a sense organ with receptors sensitive to light intensity and colour. (Separate biology)',
      p: [
        '<b>Retina:</b> contains light receptor cells: rods (sensitive in dim light) and cones (colour).',
        '<b>Optic nerve:</b> carries impulses from the retina to the brain.',
        '<b>Sclera:</b> tough white outer layer that protects the eye.',
        '<b>Cornea:</b> transparent front part that refracts (bends) light into the eye.',
        '<b>Iris:</b> coloured muscles that control the size of the pupil, and so how much light reaches the retina.',
        '<b>Pupil:</b> the hole in the middle of the iris that lets light in.',
        '<b>Lens:</b> focuses light onto the retina.',
        '<b>Ciliary muscles and suspensory ligaments:</b> change the shape of the lens.',
        '<b>Bright light:</b> circular muscles of the iris contract and radial muscles relax, so the pupil gets smaller.',
        '<b>Dim light:</b> radial muscles contract and circular muscles relax, so the pupil gets wider.',
      ],
      figs: [['', 'eye', '']],
      more: [
        ['Exam-style question', [
          '<i>Describe how the iris responds when someone walks into bright light. [3 marks]</i>',
          '✓ Circular muscles contract.',
          '✓ Radial muscles relax.',
          '✓ The pupil gets smaller, so less light enters and the retina is protected.',
        ]],
        ['Common mistakes', [
          'Saying the pupil contracts: the iris muscles contract; the pupil gets smaller.',
        ]],
      ],
      g9: 'The pupil reflex is a reflex: it protects the retina from damage by bright light.',
    },
    'Focusing and eye defects': {
      s: 'The lens changes shape to focus on near and distant objects (accommodation). Short and long sight are corrected with lenses. (Separate biology)',
      p: [
        '<b>Accommodation:</b> changing the shape of the lens to focus on near or distant objects.',
        '<b>Near object:</b> ciliary muscles contract, suspensory ligaments loosen, lens becomes thicker and refracts light more strongly.',
        '<b>Distant object:</b> ciliary muscles relax, suspensory ligaments are pulled tight, lens is pulled thin and refracts light less.',
        '<b>Myopia (short sight):</b> distant objects are blurred; light focuses in front of the retina. Corrected with a concave lens.',
        '<b>Hyperopia (long sight):</b> near objects are blurred; light focuses behind the retina. Corrected with a convex lens.',
        '<b>Other treatments:</b> hard and soft contact lenses, laser surgery to change the shape of the cornea, and replacement lenses.',
      ],
      figs: [['How the lens changes', 'accommodation', ''], ['Defects and how they are corrected', 'eye-defects', '']],
      more: [
        ['How the lens changes', []],
        ['Defects and how they are corrected', [
          'Myopia: the lens is too thick (or the eyeball too long). A concave lens spreads the light out first.',
          'Hyperopia: the lens is too thin (or the eyeball too short). A convex lens bends the light in first.',
        ]],
        ['Common mistakes', [
          'Getting the ciliary muscles the wrong way round: contract = near.',
          'Saying the ligaments contract: ligaments tighten or slacken; only muscles contract.',
        ]],
      ],
      g9: 'Remember “near: contract, slack, fat”. Muscles contract, ligaments go slack, the lens gets fatter.',
    },
    'Controlling body temperature': {
      s: 'The thermoregulatory centre in the brain keeps body temperature close to 37 °C, using sweating, blood vessels and shivering. (Separate biology)',
      p: [
        '<b>Thermoregulatory centre:</b> in the brain; contains receptors sensitive to the temperature of the blood.',
        '<b>Skin receptors:</b> send impulses about skin temperature to the thermoregulatory centre.',
        '<b>Too hot, sweating:</b> sweat glands release sweat; it evaporates, transferring energy from the skin.',
        '<b>Too hot, vasodilation:</b> blood vessels supplying the skin capillaries dilate (widen), so more blood flows near the surface and more energy is transferred to the surroundings.',
        '<b>Too cold, vasoconstriction:</b> blood vessels supplying the skin capillaries constrict (narrow), so less blood flows near the surface and less energy is lost.',
        '<b>Too cold, sweating:</b> stops, so less energy is transferred by evaporation.',
        '<b>Too cold, shivering:</b> skeletal muscles contract rapidly; this needs respiration, which releases energy as heat.',
      ],
      figs: [['', 'loop-temperature', '']],
      more: [
        ['Common mistakes', [
          'Saying blood vessels “move closer to the skin”: they widen or narrow.',
          'Saying sweat “cools you down” without saying it evaporates and transfers energy.',
        ]],
      ],
      g9: 'Say the vessels supplying the skin capillaries dilate or constrict. The capillaries themselves don’t change size.',
    },
    'The endocrine system': {
      s: 'The endocrine system is glands that secrete hormones straight into the blood. The blood carries them to target organs.',
      p: [
        '<b>Hormone:</b> a chemical messenger secreted by a gland and carried in the blood to a target organ.',
        '<b>Hormones vs nerves:</b> hormonal effects are slower but act for longer.',
        '<b>Pituitary gland:</b> in the brain; a “master gland” that secretes several hormones, which act on other glands to make them release hormones.',
        '<b>Pancreas:</b> insulin and glucagon (blood glucose).',
        '<b>Thyroid:</b> thyroxine (metabolic rate).',
        '<b>Adrenal glands:</b> adrenaline (fight or flight).',
        '<b>Ovaries:</b> oestrogen and progesterone.',
        '<b>Testes:</b> testosterone.',
      ],
      figs: [['', 'endocrine', '']],
      more: [
        ['Exam-style question', [
          '<i>Give two differences between nervous and hormonal responses. [2 marks]</i>',
          '✓ Nervous responses are faster; hormonal ones are slower.',
          '✓ Nervous effects are short-lived; hormonal effects last longer (also: electrical impulses vs chemicals in the blood).',
        ]],
      ],
      g9: 'Hormones reach every cell in the blood, but only target cells with the right receptors respond.',
    },
    'Controlling blood glucose': {
      s: 'The pancreas monitors and controls blood glucose concentration, using insulin and (HT) glucagon.',
      p: [
        '<b>Monitored by:</b> the pancreas.',
        '<b>Too high (e.g. after a meal):</b> the pancreas releases insulin.',
        '<b>Insulin:</b> causes glucose to move from the blood into cells.',
        '<b>Glycogen:</b> in liver and muscle cells, excess glucose is converted to glycogen for storage.',
        '<b>Too low (HT):</b> the pancreas releases glucagon.',
        '<b>Glucagon (HT):</b> causes glycogen to be converted back into glucose and released into the blood.',
        '<b>Negative feedback (HT):</b> insulin and glucagon act against each other to keep the level steady.',
      ],
      figs: [['', 'loop-glucose', '']],
      more: [
        ['Common mistakes', [
          'Confusing glycogen (the storage carbohydrate), glucagon (the hormone) and glucose (the sugar).',
          'Saying insulin “turns into” glycogen: insulin is a hormone that triggers the change.',
        ]],
      ],
      g9: 'Don’t mix up glucagon (the hormone) with glycogen (the storage carbohydrate). Higher papers love this.',
    },
    'Diabetes': {
      s: 'In Type 1 diabetes the pancreas makes too little insulin; in Type 2 the body’s cells stop responding to insulin.',
      p: [
        '<b>Type 1 diabetes:</b> the pancreas produces too little insulin, so blood glucose can rise to dangerous levels.',
        '<b>Type 1 treatment:</b> insulin injections, matched to food eaten and exercise.',
        '<b>Type 2 diabetes:</b> body cells no longer respond to insulin produced by the pancreas.',
        '<b>Type 2 treatment:</b> a carbohydrate-controlled diet and an exercise regime (sometimes drugs too).',
        '<b>Type 2 risk factor:</b> obesity.',
      ],
      figs: [['', 'diabetes-types', '']],
      more: [
        ['Interpreting data', [
          'Graphs often show blood glucose after a meal: a person with diabetes shows a higher peak that takes much longer to fall.',
          'Data show a correlation between obesity (BMI or waist measurement) and Type 2 diabetes; a correlation alone doesn’t prove one causes the other.',
        ]],
      ],
      g9: 'Insulin injections don’t help most people with Type 2 at first, because their cells don’t respond to insulin. Diet and exercise come first.',
    },
    'Maintaining water balance': {
      s: 'The body must balance water and ions so cells don’t swell or shrink by osmosis. The kidneys do this, controlled by ADH. (Separate biology)',
      p: [
        '<b>Losses we can’t control:</b> water from the lungs when we breathe out; water, ions and urea from the skin in sweat.',
        '<b>Losses the kidneys control:</b> excess water, ions and urea removed in urine.',
        '<b>Why it matters:</b> if body cells lose or gain too much water by osmosis, they don’t function efficiently.',
        '<b>Deamination:</b> in the liver, excess amino acids are broken down, forming ammonia.',
        '<b>Urea:</b> ammonia is toxic, so it is immediately converted to urea for safe excretion.',
        '<b>ADH (HT):</b> anti-diuretic hormone, released by the pituitary gland when the blood is too concentrated.',
        '<b>Effect of ADH (HT):</b> makes the kidney tubules more permeable to water, so more water is reabsorbed back into the blood.',
        '<b>Negative feedback (HT):</b> blood too dilute → less ADH → more water lost in urine.',
      ],
      figs: [['', 'loop-water', '']],
      more: [
        ['Explained', [
          'On a hot day you sweat more, so your blood becomes more concentrated: more ADH is released and you make a small volume of concentrated urine.',
          'After drinking a lot, the blood is dilute: less ADH, so a large volume of dilute urine.',
        ]],
      ],
      g9: 'ADH changes the permeability of the tubules. Say “more water is reabsorbed into the blood”, not “the kidney keeps water”.',
    },
    'The kidney': {
      s: 'The kidneys make urine by filtering the blood, then selectively reabsorbing the useful substances. (Separate biology)',
      p: [
        '<b>Filtration:</b> small molecules (water, glucose, ions, urea) are squeezed out of the blood into the kidney tubule.',
        '<b>Stay in the blood:</b> large molecules such as proteins, and blood cells, are too big to be filtered.',
        '<b>Selective reabsorption:</b> all the glucose, and as much water and ions as the body needs, are reabsorbed into the blood.',
        '<b>Urine:</b> contains urea, excess water and excess ions; it goes to the bladder.',
        '<b>Glucose in urine:</b> a sign of diabetes, because glucose is normally all reabsorbed.',
      ],
      figs: [['', 'kidney', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain why there is no glucose in the urine of a healthy person. [2 marks]</i>',
          '✓ Glucose is filtered out of the blood into the tubule.',
          '✓ But all of it is reabsorbed back into the blood (selective reabsorption).',
        ]],
        ['Common mistakes', [
          'Saying glucose isn’t filtered: it is filtered, then reabsorbed.',
        ]],
      ],
      g9: 'Protein in urine is a sign of kidney damage: the filter has been damaged and large molecules are getting through.',
    },
    'Kidney failure': {
      s: 'Kidney failure is treated with dialysis or a kidney transplant. (Separate biology)',
      p: [
        '<b>Dialysis:</b> blood flows next to dialysis fluid, separated by a partially permeable membrane; urea and excess ions diffuse out of the blood.',
        '<b>Dialysis fluid:</b> has the same concentration of glucose and useful ions as normal blood, so these aren’t lost; it contains no urea.',
        '<b>Counter-current flow:</b> blood and fluid flow in opposite directions, keeping a concentration gradient along the whole membrane.',
        '<b>Transplant:</b> a healthy kidney from a donor; it can be rejected by the immune system.',
        '<b>Immunosuppressant drugs:</b> taken after a transplant to reduce the risk of rejection, which makes infections more likely.',
      ],
      figs: [['How dialysis works', 'dialysis', ''], ['Dialysis vs transplant', 'kidney-treatments', '']],
      more: [
        ['How dialysis works', []],
        ['Dialysis vs transplant', []],
      ],
      g9: 'Explain why the fluid has the same glucose concentration as blood: no concentration gradient, so no glucose is lost by diffusion.',
    },
    'Adrenaline and thyroxine': {
      s: 'Adrenaline prepares the body for fight or flight. Thyroxine controls the basal metabolic rate and is kept steady by negative feedback. (HT)',
      p: [
        '<b>Adrenaline:</b> produced by the adrenal glands in times of fear or stress.',
        '<b>Adrenaline effects:</b> increases heart rate and boosts the delivery of oxygen and glucose to the brain and muscles, preparing the body for fight or flight.',
        '<b>Thyroxine:</b> produced by the thyroid gland; stimulates the basal metabolic rate.',
        '<b>Thyroxine and growth:</b> important for growth and development.',
        '<b>TSH:</b> thyroid-stimulating hormone, released by the pituitary; stimulates the thyroid to release thyroxine.',
        '<b>Negative feedback:</b> high thyroxine inhibits TSH release; low thyroxine allows more TSH, so more thyroxine is made.',
      ],
      figs: [['', 'loop-thyroxine', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain how adrenaline prepares the body for “fight or flight”. [3 marks]</i>',
          '✓ Adrenaline increases heart rate.',
          '✓ So more oxygen and glucose are delivered to the brain and muscles.',
          '✓ So muscles can respire faster, releasing more energy.',
        ]],
      ],
      g9: 'Adrenaline is not controlled by negative feedback: it is released in response to a threat, then broken down.',
    },
    'Hormones in human reproduction': {
      s: 'At puberty, reproductive hormones cause secondary sex characteristics to develop.',
      p: [
        '<b>Puberty:</b> reproductive hormones cause secondary sex characteristics to develop.',
        '<b>Oestrogen:</b> the main female reproductive hormone, produced in the ovaries.',
        '<b>Ovulation:</b> at puberty, eggs begin to mature and one is released about every 28 days.',
        '<b>Testosterone:</b> the main male reproductive hormone, produced by the testes; stimulates sperm production.',
      ],
      more: [
        ['Common mistakes', [
          'Saying testosterone is made in the pituitary: it is made in the testes.',
          'Saying an egg is released every month “exactly”: about every 28 days.',
        ]],
      ],
      g9: 'Keep separate which gland makes which hormone: ovaries make oestrogen and progesterone; the pituitary makes FSH and LH.',
    },
    'The menstrual cycle': {
      s: 'Four hormones control the menstrual cycle: FSH, LH, oestrogen and progesterone.',
      p: [
        '<b>FSH:</b> follicle-stimulating hormone, from the pituitary; causes an egg to mature in the ovary.',
        '<b>LH:</b> luteinising hormone, from the pituitary; stimulates the release of the egg (ovulation).',
        '<b>Oestrogen:</b> from the ovaries; causes the uterus lining to thicken.',
        '<b>Progesterone:</b> from the ovaries (the empty follicle); maintains the uterus lining.',
        '<b>Day 1–4:</b> menstruation: the uterus lining breaks down (a period).',
        '<b>Day 4–14:</b> the lining builds up again.',
        '<b>Day 14:</b> ovulation: an egg is released.',
        '<b>Day 14–28:</b> the lining is maintained; if no fertilised egg implants, progesterone falls and the lining breaks down.',
        '<b>Interactions (HT):</b> FSH stimulates the ovary to make oestrogen; oestrogen inhibits FSH and stimulates LH; progesterone inhibits FSH and LH.',
      ],
      figs: [['', 'menstrual', ''], ['Reading the hormone graph (HT)', 'menstrual-hormones', '']],
      more: [
        ['Reading the hormone graph (HT)', [
          'The LH surge happens just before ovulation, around day 14.',
          'Oestrogen rises in the first half of the cycle; progesterone rises after ovulation.',
        ]],
      ],
      g9: 'Higher: oestrogen inhibits FSH and stimulates LH. Progesterone inhibits both FSH and LH, so no new egg matures while the lining is maintained.',
    },
    'Contraception': {
      s: 'Fertility can be controlled by hormonal and non-hormonal methods of contraception.',
      p: [
        '<b>Oral contraceptives (the pill):</b> contain hormones that inhibit FSH production, so no eggs mature.',
        '<b>Injection, implant or skin patch:</b> slowly release progesterone to inhibit the maturation and release of eggs, for months or years.',
        '<b>Barrier methods:</b> condoms and diaphragms stop sperm reaching an egg.',
        '<b>Intrauterine devices (IUDs):</b> prevent the implantation of an embryo or release a hormone.',
        '<b>Spermicidal agents:</b> kill or disable sperm.',
        '<b>Abstaining:</b> not having intercourse when an egg may be in the oviduct.',
        '<b>Surgical methods:</b> male and female sterilisation.',
      ],
      figs: [['', 'contraception', '']],
      more: [
        ['Evaluating methods', [
          'Compare effectiveness, side effects (e.g. hormonal methods can cause mood changes), whether the user has to remember it, whether it can be reversed, and protection from STIs.',
          'Only condoms protect against sexually transmitted infections.',
        ]],
      ],
      g9: 'In evaluate questions, give an advantage and a disadvantage for each method, then a reasoned conclusion.',
    },
    'Treating infertility': {
      s: 'Hormones can help a woman become pregnant; IVF fertilises eggs in the lab. (HT)',
      p: [
        '<b>Fertility drug:</b> FSH and LH given to a woman whose own levels are too low, to help eggs mature.',
        '<b>IVF step 1:</b> the mother is given FSH and LH to stimulate several eggs to mature.',
        '<b>IVF step 2:</b> the eggs are collected and fertilised by sperm from the father in the laboratory.',
        '<b>IVF step 3:</b> the fertilised eggs develop into embryos.',
        '<b>IVF step 4:</b> at the stage of tiny balls of cells, one or two embryos are inserted into the mother’s uterus.',
        '<b>Drawbacks:</b> emotionally and physically stressful; success rates are not high; can lead to multiple births, which are a risk to the babies and mother.',
        '<b>Ethics:</b> what happens to unused embryos; some people object to embryo screening.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Evaluate the use of IVF. [4 marks]</i>',
          '✓ For: allows people who are infertile to have a child of their own.',
          '✓ Against: low success rates; emotionally and physically stressful; expensive.',
          '✓ Against: risk of multiple births, which is dangerous for mother and babies; ethical issues over unused embryos.',
          '✓ A conclusion weighing these points.',
        ]],
      ],
      g9: 'Advances in microscope techniques have improved IVF, e.g. injecting a single sperm into an egg.',
    },
    'Negative feedback': {
      s: 'Negative feedback means a change triggers a response that reverses it, keeping conditions near a set level.',
      p: [
        '<b>Negative feedback:</b> if a level rises, the response lowers it; if it falls, the response raises it.',
        '<b>Blood glucose:</b> insulin lowers it, glucagon raises it.',
        '<b>Thyroxine (HT):</b> controlled by TSH from the pituitary.',
        '<b>Water (HT):</b> controlled by ADH.',
        '<b>Body temperature:</b> controlled by the thermoregulatory centre.',
      ],
      figs: [['', 'loop-thyroxine', 'Every negative feedback loop has the same shape: change → detect → respond → back to normal']],
      more: [
        ['Exam-style question', [
          '<i>Thyroxine levels in the blood fall. Describe how negative feedback returns them to normal. [3 marks]</i>',
          '✓ The low level is detected and the pituitary releases more TSH.',
          '✓ TSH stimulates the thyroid gland to release more thyroxine.',
          '✓ As thyroxine rises, TSH release is inhibited.',
        ]],
      ],
      g9: 'Negative feedback keeps a level fluctuating around a set point. It never stays perfectly still.',
    },
    'Phototropism and gravitropism': {
      s: 'Plants respond to light and gravity using the hormone auxin, which causes unequal growth.',
      p: [
        '<b>Phototropism:</b> growth in response to light.',
        '<b>Gravitropism (geotropism):</b> growth in response to gravity.',
        '<b>Auxin:</b> a plant hormone made in the tips of shoots and roots; unequal distribution causes unequal growth rates.',
        '<b>Shoots and light:</b> auxin moves to the shaded side; it stimulates cell elongation there, so the shoot bends towards the light.',
        '<b>Shoots and gravity:</b> auxin collects on the lower side, which grows more, so the shoot bends upwards.',
        '<b>Roots and gravity:</b> auxin collects on the lower side, where it inhibits growth, so the upper side grows more and the root bends downwards.',
        '<b>Gibberellins:</b> important in starting seed germination.',
        '<b>Ethene:</b> controls cell division and the ripening of fruits.',
      ],
      figs: [['', 'tropism', '']],
      more: [
        ['Required practical', [
          'Investigate the effect of light or gravity on the growth of newly germinated seedlings: see the Required practicals topic.',
        ]],
        ['Common mistakes', [
          'Saying auxin makes cells divide: in shoots it makes them elongate.',
          'Saying auxin has the same effect in roots and shoots: it speeds up shoot growth but slows root growth.',
        ]],
      ],
      g9: 'Higher: auxin stimulates growth in shoots but inhibits it in roots, so shoots bend up and roots bend down.',
    },
    'Uses of plant hormones': {
      s: 'Plant hormones are used in agriculture and horticulture: auxins, ethene and gibberellins. (HT)',
      p: [
        '<b>Auxins as weed killers:</b> selective; they make broad-leaved weeds grow too fast and die, but don’t affect narrow-leaved crops like wheat.',
        '<b>Auxins as rooting powders:</b> make cuttings grow roots quickly.',
        '<b>Auxins in tissue culture:</b> promote growth.',
        '<b>Ethene:</b> controls the ripening of fruit during storage and transport; fruit is picked unripe and ripened with ethene when needed.',
        '<b>Gibberellins:</b> end seed dormancy, promote flowering and increase fruit size (e.g. seedless grapes).',
      ],
      figs: [['', 'plant-hormones', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain why bananas are picked unripe and transported in sealed containers before ethene is added. [3 marks]</i>',
          '✓ Unripe fruit is firm, so it is less likely to be damaged in transport.',
          '✓ It won’t ripen (and rot) on the journey.',
          '✓ Ethene is then added to ripen it just before it is sold.',
        ]],
      ],
      g9: 'Ethene lets fruit be picked unripe, when it is firm and less likely to be damaged, then ripened just before sale.',
    },
  });

  /* ============ 4.6 Inheritance, variation and evolution ============ */
  add('binh', {
    'Sexual and asexual reproduction': {
      s: 'Sexual reproduction joins two gametes, so offspring vary. Asexual reproduction needs one parent and makes identical clones.',
      p: [
        '<b>Sexual reproduction:</b> the joining (fusion) of male and female gametes.',
        '<b>Gametes in animals:</b> sperm and egg cells.',
        '<b>Gametes in flowering plants:</b> pollen and egg cells.',
        '<b>Variation:</b> sexual reproduction mixes genetic information, so the offspring vary.',
        '<b>Gametes are made by:</b> meiosis.',
        '<b>Asexual reproduction:</b> one parent, no fusion of gametes and no mixing of genetic information.',
        '<b>Clones:</b> asexual reproduction gives genetically identical offspring.',
        '<b>Cell division in asexual reproduction:</b> only mitosis.',
      ],
      figs: [['', 'sexual-asexual', '']],
      more: [
        ['Common mistakes', [
          'Saying asexual reproduction uses meiosis: it only uses mitosis.',
          'Saying sexual reproduction always needs two individuals: some plants can self-pollinate, but gametes still fuse.',
        ]],
      ],
      g9: 'The key difference is mixing of genetic information: sexual reproduction gives variation; asexual gives clones.',
    },
    'Meiosis': {
      s: 'Meiosis is cell division that makes four genetically different gametes, each with half the number of chromosomes.',
      p: [
        '<b>Meiosis:</b> cell division in the reproductive organs (testes and ovaries in humans) that makes gametes.',
        '<b>Step 1:</b> copies of the genetic information are made.',
        '<b>Step 2:</b> the cell divides twice, forming four gametes.',
        '<b>Each gamete:</b> has a single set of chromosomes (23 in humans), half the normal number.',
        '<b>Different:</b> all the gametes are genetically different from each other.',
        '<b>Fertilisation:</b> gametes join, restoring the normal number of chromosomes (46 in humans).',
        '<b>After fertilisation:</b> the new cell divides by mitosis, making more cells; as the embryo develops, cells differentiate.',
      ],
      figs: [['', 'meiosis', ''], ['Mitosis vs meiosis', 'mitosis-meiosis', '']],
      more: [
        ['Mitosis vs meiosis', []],
        ['Common mistakes', [
          'Saying meiosis makes two cells: it makes four.',
          'Saying the gametes are identical: they are all genetically different.',
        ]],
      ],
      g9: 'Meiosis halves the chromosome number so fertilisation restores it. Without that, the number would double every generation.',
    },
    'Advantages of each type': {
      s: 'Sexual reproduction gives variation; asexual reproduction is fast and efficient. Some organisms do both. (Separate biology)',
      p: [
        '<b>Sexual, variation:</b> gives a survival advantage if the environment changes, because some individuals may survive.',
        '<b>Sexual, selective breeding:</b> variation lets humans speed up natural selection to breed useful features.',
        '<b>Asexual, one parent:</b> no need to find a mate.',
        '<b>Asexual, efficient:</b> faster, and uses less time and energy.',
        '<b>Asexual, many offspring:</b> many identical offspring can be produced when conditions are favourable.',
        '<b>Malaria parasites:</b> reproduce asexually in the human host and sexually in the mosquito.',
        '<b>Fungi:</b> many reproduce asexually by spores, and also sexually to give variation.',
        '<b>Plants:</b> many make seeds sexually and also reproduce asexually by runners (strawberries) or bulbs (daffodils).',
      ],
      more: [
        ['Exam-style question', [
          '<i>Give one advantage of sexual reproduction and one of asexual reproduction. [2 marks]</i>',
          '✓ Sexual: produces variation, so the species is more likely to survive if the environment changes.',
          '✓ Asexual: faster / needs only one parent / uses less energy.',
        ]],
      ],
      g9: 'Organisms that do both get the best of each: fast asexual reproduction when conditions are good, and sexual reproduction for variation when they change.',
    },
    'DNA and the genome': {
      s: 'DNA is a double helix polymer held in chromosomes. A gene is a section of DNA that codes for one protein.',
      p: [
        '<b>DNA:</b> a polymer made of two strands forming a double helix.',
        '<b>Chromosomes:</b> structures in the nucleus made of DNA.',
        '<b>Gene:</b> a small section of DNA on a chromosome; it codes for a particular sequence of amino acids, to make a specific protein.',
        '<b>Genome:</b> the entire genetic material of an organism.',
        '<b>Human genome:</b> has now been fully studied.',
        '<b>Uses of the genome:</b> finding genes linked to diseases, understanding and treating inherited disorders, and tracing human migration patterns from the past.',
      ],
      figs: [['', 'dna', '']],
      more: [
        ['Exam-style question', [
          '<i>Give two ways that studying the human genome is useful. [2 marks]</i>',
          '✓ To search for genes linked to different types of disease.',
          '✓ To understand and treat inherited disorders, or trace human migration patterns.',
        ]],
        ['Common mistakes', [
          'Mixing up genome (all the genetic material) and gene (one section of DNA).',
        ]],
      ],
      g9: 'Nest the sizes: nucleus → chromosome → DNA → gene → three-base code → one amino acid.',
    },
    'DNA structure': {
      s: 'DNA is made of repeating units called nucleotides. The bases pair up A–T and C–G. (Separate biology)',
      p: [
        '<b>Nucleotide:</b> a common sugar and a phosphate group, with one of four bases attached.',
        '<b>Four bases:</b> A, C, G and T.',
        '<b>Backbone:</b> alternating sugar and phosphate sections, with a base attached to each sugar.',
        '<b>Complementary base pairs:</b> A always pairs with T, and C always pairs with G, on opposite strands.',
        '<b>Triplet code:</b> a sequence of three bases codes for one amino acid.',
        '<b>Order matters:</b> the order of bases controls the order of amino acids, and so the protein made.',
        '<b>Non-coding DNA:</b> not all DNA codes for proteins; non-coding parts can switch genes on and off.',
      ],
      figs: [['', 'dna', '']],
      more: [
        ['Worked example', [
          'One strand reads ATCGGA. What is the complementary strand?',
          'A→T, T→A, C→G, G→C, so TAGCCT.',
          'If 30% of the bases are A, then 30% are T (they pair), leaving 40% for C and G: 20% each.',
        ]],
      ],
      g9: 'Base-percentage questions: A = T and C = G, so if you know one, you know all four.',
    },
    'Protein synthesis': {
      s: 'Proteins are made on ribosomes using a copy of a gene as a template. (Separate biology, HT)',
      p: [
        '<b>Step 1:</b> a copy of the gene is made (mRNA) in the nucleus; it is small enough to leave the nucleus.',
        '<b>Step 2:</b> the copy travels to a ribosome in the cytoplasm.',
        '<b>Step 3:</b> the ribosome reads the template three bases at a time.',
        '<b>Step 4:</b> carrier molecules bring specific amino acids, and they are joined in the order the template sets.',
        '<b>Folding:</b> the finished chain folds into a unique shape, which lets the protein do its job.',
        '<b>Examples of proteins:</b> enzymes, hormones, and structural proteins such as collagen.',
      ],
      figs: [['', 'protein-synthesis', '']],
      more: [
        ['Exam-style question', [
          '<i>Describe how a protein is made from a gene. [4 marks]</i>',
          '✓ A template copy (mRNA) of the gene is made in the nucleus.',
          '✓ It moves into the cytoplasm to a ribosome.',
          '✓ Carrier molecules bring specific amino acids, which are joined in the order set by the template (three bases per amino acid).',
          '✓ The chain folds into a specific shape.',
        ]],
      ],
      g9: 'The DNA itself never leaves the nucleus: the mRNA copy does. That is why a template is needed.',
    },
    'Mutations': {
      s: 'A mutation is a change in the DNA base sequence. Most have no effect; a few change a protein’s shape. (Separate biology)',
      p: [
        '<b>Mutation:</b> a change in the DNA base sequence.',
        '<b>How often:</b> mutations happen continuously.',
        '<b>Most mutations:</b> don’t alter the protein, or alter it so slightly that its appearance or function doesn’t change.',
        '<b>A few mutations:</b> code for an altered protein with a different shape.',
        '<b>Effect on enzymes:</b> the active site may change shape, so the substrate no longer fits.',
        '<b>Effect on structural proteins:</b> they may lose their strength.',
        '<b>Non-coding DNA (HT):</b> mutations here can affect whether genes are switched on or off, i.e. gene expression.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain how a mutation could stop an enzyme working. [3 marks]</i>',
          '✓ The mutation changes the base sequence, so the amino acid sequence changes.',
          '✓ The protein folds into a different shape, so the active site changes shape.',
          '✓ The substrate no longer fits the active site.',
        ]],
      ],
      g9: 'Chain the effect: base sequence changes → amino acid order changes → protein folds differently → active site changes shape → substrate no longer fits.',
    },
    'Genetic inheritance': {
      s: 'Characteristics are controlled by alleles: different versions of genes. Dominant alleles show with one copy; recessive alleles need two.',
      p: [
        '<b>Gamete:</b> a sex cell (sperm or egg) with half the chromosomes.',
        '<b>Chromosome:</b> a long DNA molecule carrying many genes.',
        '<b>Allele:</b> a different version of the same gene.',
        '<b>Dominant allele:</b> always expressed, even if only one copy is present (capital letter, e.g. B).',
        '<b>Recessive allele:</b> only expressed if two copies are present (lower case, e.g. b).',
        '<b>Homozygous:</b> both alleles are the same (BB or bb).',
        '<b>Heterozygous:</b> two different alleles (Bb).',
        '<b>Genotype:</b> the combination of alleles, e.g. Bb.',
        '<b>Phenotype:</b> the characteristic shown, e.g. brown eyes; results from the genotype and its interaction with the environment.',
        '<b>Single-gene characteristics:</b> a few, e.g. fur colour in mice, red-green colour blindness.',
        '<b>Most characteristics:</b> controlled by several genes interacting.',
      ],
      more: [
        ['Common mistakes', [
          'Saying a dominant allele is “more common”: dominant means it is expressed with one copy.',
          'Writing genotypes with two different letters, e.g. Bt: use the same letter in capitals and lower case.',
        ]],
      ],
      g9: 'Genotype is the letters; phenotype is what you see. Always use the words the question uses.',
    },
    'Punnett squares': {
      s: 'Genetic diagrams show which offspring two parents can produce, as a ratio or probability.',
      p: [
        '<b>Punnett square:</b> a grid showing the gametes from each parent and every combination of them.',
        '<b>Steps:</b> parent genotypes → gametes → square → offspring genotypes → phenotypes → ratio or probability.',
        '<b>Bb × Bb:</b> 3 : 1 ratio of dominant to recessive phenotype (75% : 25%).',
        '<b>Bb × bb:</b> 1 : 1 ratio (50% : 50%).',
        '<b>BB × anything:</b> all offspring show the dominant phenotype.',
        '<b>Probability:</b> give as a fraction, decimal, percentage or ratio, whichever the question asks for.',
        '<b>Family trees (pedigrees):</b> used to work out genotypes of relatives.',
      ],
      figs: [['Worked example', 'punnett-bb', ''], ['Test cross', 'punnett-test', ''], ['Reading a family tree', 'pedigree', '']],
      more: [
        ['Worked example', [
          'Two heterozygous parents (Bb × Bb) for brown eyes (B dominant to blue b).',
          'Gametes: B or b from each parent. Offspring: BB, Bb, Bb, bb.',
          'Ratio 3 brown : 1 blue; probability of blue eyes = 1/4 = 25% = 0.25.',
          'Each pregnancy is independent: the ratio is a probability, not a guarantee.',
        ]],
        ['Test cross', [
          'To find out if a brown-eyed individual is BB or Bb, cross it with bb. Any bb offspring means the parent was Bb.',
        ]],
        ['Reading a family tree', [
          'If two unaffected parents have an affected child, the condition is recessive and both parents are carriers (heterozygous).',
        ]],
        ['Common mistakes', [
          'Forgetting to show the gametes separately (they earn a mark).',
          'Giving a ratio when the question asks for a percentage or probability.',
        ]],
      ],
      g9: 'Always show the parent genotypes, the gametes, the square, and then state the ratio or probability clearly.',
    },
    'Inherited disorders': {
      s: 'Some disorders are inherited: polydactyly (dominant) and cystic fibrosis (recessive). Embryo screening raises ethical issues.',
      p: [
        '<b>Polydactyly:</b> extra fingers or toes; caused by a dominant allele, so one affected parent can pass it on.',
        '<b>Cystic fibrosis:</b> a disorder of cell membranes, causing thick sticky mucus in the lungs and digestive system.',
        '<b>Cystic fibrosis allele:</b> recessive, so a child must inherit it from both parents.',
        '<b>Carrier:</b> a heterozygous person (Ff) with a recessive allele who doesn’t have the disorder.',
        '<b>Embryo screening:</b> testing embryos (e.g. in IVF) for faulty alleles before implantation.',
        '<b>Gene therapy:</b> may one day replace faulty alleles with working ones.',
      ],
      figs: [['', 'punnett-cf', 'Two carriers: 1 in 4 chance of a child with cystic fibrosis']],
      more: [
        ['Issues with embryo screening', [
          '<b>Economic:</b> screening is expensive, but caring for someone with a disorder also costs a lot.',
          '<b>Social:</b> fears of “designer babies”; it may suggest people with disorders are less valued.',
          '<b>Ethical:</b> embryos with the faulty allele are destroyed; some people believe every embryo has a right to life.',
        ]],
      ],
      g9: 'For evaluate questions, give economic, social and ethical points, both for and against, and finish with a conclusion.',
    },
    'Sex determination': {
      s: 'One of the 23 pairs of chromosomes decides sex: XX is female, XY is male.',
      p: [
        '<b>Human body cells:</b> 23 pairs of chromosomes; 22 pairs control characteristics only.',
        '<b>Sex chromosomes:</b> the 23rd pair, which carries the genes that determine sex.',
        '<b>Female:</b> XX. <b>Male:</b> XY.',
        '<b>Gametes:</b> eggs all carry X; sperm carry X or Y (half each).',
        '<b>Probability:</b> each child has a 50% chance of being a boy or a girl.',
      ],
      figs: [['', 'punnett-xy', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain why there is a 50% chance that a baby will be a girl. [2 marks]</i>',
          '✓ The mother’s eggs all carry an X chromosome; half the father’s sperm carry X and half carry Y.',
          '✓ So the offspring are XX and XY in a 1 : 1 ratio.',
        ]],
      ],
      g9: 'The father’s sperm decides the sex, because only sperm can carry a Y chromosome.',
    },
    'Variation': {
      s: 'Variation is differences between individuals. It is caused by genes, the environment, or both. All genetic variants arise from mutations.',
      p: [
        '<b>Variation:</b> differences in the characteristics of individuals in a population.',
        '<b>Genetic causes:</b> the genes inherited, e.g. eye colour, blood group.',
        '<b>Environmental causes:</b> the conditions in which they developed, e.g. scars, language spoken.',
        '<b>Both:</b> most characteristics, e.g. height and weight.',
        '<b>Genetic variation:</b> there is usually a lot within a population of a species.',
        '<b>Mutations:</b> all variants arise from mutations; most have no effect on the phenotype, some influence it, and very few determine it.',
        '<b>New phenotypes:</b> very rarely a mutation gives a new phenotype; if it suits an environmental change, it can lead to relatively rapid change in the species.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Height in humans is affected by genes and the environment. Explain how. [2 marks]</i>',
          '✓ Genes inherited from parents set the potential height.',
          '✓ Environmental factors such as diet determine whether that height is reached.',
        ]],
      ],
      g9: 'Identical twins show which features are environmental: any difference between them can’t be genetic.',
    },
    'Evolution by natural selection': {
      s: 'Evolution is a change in the inherited characteristics of a population over time, through natural selection.',
      p: [
        '<b>Evolution:</b> a change in the inherited characteristics of a population over time through natural selection, which may result in a new species.',
        '<b>Step 1, variation:</b> individuals vary because of mutations.',
        '<b>Step 2, competition:</b> for food, mates and space, or pressure from predators and disease.',
        '<b>Step 3, survival:</b> individuals with characteristics best suited to the environment are more likely to survive.',
        '<b>Step 4, breeding:</b> they breed and pass on their alleles.',
        '<b>Step 5, over many generations:</b> the advantageous alleles become more common in the population.',
        '<b>Origin of life:</b> all species evolved from simple life forms that first developed more than three billion years ago.',
        '<b>Species:</b> two populations are different species when they can no longer interbreed to produce fertile offspring.',
      ],
      figs: [['', 'natural-selection', '']],
      more: [
        ['Common mistakes', [
          'Saying organisms “adapt” or “choose” to change during their lifetime: the variation was already there from mutation.',
          'Leaving out “pass on their alleles to their offspring”.',
        ]],
      ],
      g9: 'Use the five-step chain every time: mutation → variation → selection pressure → survive and breed → alleles passed on and become more common.',
    },
    'Selective breeding': {
      s: 'In selective (artificial) breeding, humans choose parents with useful characteristics and breed them over many generations.',
      p: [
        '<b>Selective breeding:</b> humans breed plants and animals for particular genetic characteristics.',
        '<b>Method:</b> choose parents with the desired characteristic → breed them → choose the best offspring and breed them → repeat over many generations until all offspring show it.',
        '<b>Disease resistance:</b> in food crops.',
        '<b>Food:</b> animals that produce more meat or milk.',
        '<b>Gentle nature:</b> in domestic dogs.',
        '<b>Flowers:</b> large or unusual flowers.',
        '<b>Inbreeding:</b> breeding closely related individuals; reduces variation, so some breeds are prone to disease or inherited defects.',
      ],
      figs: [['', 'selective-breeding', '']],
      more: [
        ['Exam-style question', [
          '<i>Describe how a farmer could breed cows that produce more milk. [3 marks]</i>',
          '✓ Choose cows that produce the most milk, and a bull whose mother produced a lot of milk.',
          '✓ Breed them, then choose the offspring that produce the most milk and breed them.',
          '✓ Repeat over many generations.',
        ]],
        ['Common mistakes', [
          'Saying selective breeding happens naturally: humans choose the parents.',
        ]],
      ],
      g9: 'Reduced variation means that if a new disease appears, there may be no resistant individuals, so the whole population could be wiped out.',
    },
    'Genetic engineering': {
      s: 'Genetic engineering changes an organism’s genome by adding a gene from another organism, to give it a useful characteristic.',
      p: [
        '<b>Genetic engineering:</b> modifying the genome of an organism by introducing a gene from another organism to give a desired characteristic.',
        '<b>Human insulin:</b> bacteria have been engineered to make it, to treat diabetes.',
        '<b>GM crops:</b> resistant to diseases, insects or herbicides; or producing bigger, better fruit.',
        '<b>Step 1 (HT):</b> enzymes are used to cut out the required gene.',
        '<b>Step 2 (HT):</b> the gene is inserted into a vector, usually a bacterial plasmid or a virus.',
        '<b>Step 3 (HT):</b> the vector inserts the gene into the required cells.',
        '<b>Step 4 (HT):</b> genes are put into plant or animal cells at an early stage of development, so all the cells develop with the characteristic.',
        '<b>Gene therapy:</b> possible future use to overcome some inherited disorders.',
      ],
      figs: [['', 'genetic-engineering', '']],
      more: [
        ['Benefits and concerns', [
          '<b>Benefits:</b> higher crop yields; less pesticide use; foods with extra nutrients; medicines made cheaply.',
          '<b>Concerns:</b> possible effects on wild flowers and insects (e.g. genes spreading to wild plants); uncertainty about long-term effects on human health.',
        ]],
      ],
      g9: 'Higher: name the enzymes’ job (cutting the gene out and opening the plasmid) and the vector (plasmid or virus).',
    },
    'Cloning': {
      s: 'Clones are genetically identical. Plants are cloned by tissue culture and cuttings; animals by embryo transplants and adult cell cloning. (Separate biology)',
      p: [
        '<b>Tissue culture:</b> small groups of cells from part of a plant are grown into identical new plants; used to preserve rare species and in nurseries.',
        '<b>Cuttings:</b> an older, simple method gardeners use to grow many identical new plants from a parent plant.',
        '<b>Embryo transplants:</b> cells from a developing animal embryo are split apart before they specialise, and the identical embryos are transplanted into host mothers.',
        '<b>Adult cell cloning, step 1:</b> the nucleus is removed from an unfertilised egg cell.',
        '<b>Adult cell cloning, step 2:</b> the nucleus from an adult body cell, such as a skin cell, is inserted into the egg cell.',
        '<b>Adult cell cloning, step 3:</b> an electric shock stimulates the egg cell to divide and form an embryo.',
        '<b>Adult cell cloning, step 4:</b> when the embryo has developed into a ball of cells, it is inserted into the womb of an adult female.',
        '<b>Clone of:</b> the animal that gave the body cell, not the egg donor or the surrogate.',
      ],
      figs: [['', 'adult-cloning', 'Dolly the sheep (1996) was made this way'], ['Comparing the methods', 'cloning-methods', '']],
      more: [
        ['Comparing the methods', []],
        ['Issues', [
          'Clones have reduced genetic variation, so a single disease could kill them all.',
          'Cloned animals may have health problems or age faster.',
          'Ethical concerns about animal welfare and the possibility of cloning humans.',
          'Benefits: preserves rare species; lots of identical, valuable plants or animals quickly.',
        ]],
      ],
      g9: 'In adult cell cloning, the offspring is identical to the animal whose body cell nucleus was used, because that is where the DNA came from.',
    },
    'Darwin and Wallace': {
      s: 'Darwin and Wallace proposed the theory of evolution by natural selection. It was accepted only slowly. (Separate biology)',
      p: [
        '<b>Charles Darwin:</b> proposed evolution by natural selection after a round-the-world voyage (including the Galápagos), years of experiments and discussion, and new knowledge of geology and fossils.',
        '<b>On the Origin of Species:</b> published in 1859.',
        '<b>Slow acceptance, religion:</b> it challenged the idea that God made all animals and plants.',
        '<b>Slow acceptance, evidence:</b> there was not enough evidence at the time to convince many scientists.',
        '<b>Slow acceptance, inheritance:</b> the mechanism of inheritance and variation wasn’t known until 50 years later.',
        '<b>Alfred Russel Wallace:</b> independently proposed natural selection; published joint writings with Darwin in 1858.',
        '<b>Wallace’s work:</b> gathered evidence worldwide, especially on warning colouration in animals and on speciation.',
        '<b>Jean-Baptiste Lamarck:</b> proposed that changes acquired during an organism’s lifetime are inherited; we now know this is not usually the case.',
      ],
      more: [
        ['Darwin vs Lamarck', [
          'Giraffe necks: Lamarck said necks got longer by stretching and the longer necks were inherited.',
          'Darwin: giraffes varied; those with longer necks reached more food, survived and passed on their alleles.',
        ]],
      ],
      g9: 'Lamarck’s idea fails because changes during life (like big muscles from training) don’t change the DNA in gametes.',
    },
    'Speciation': {
      s: 'A new species forms when isolated populations change so much they can no longer interbreed. (Separate biology)',
      p: [
        '<b>Speciation:</b> the formation of a new species.',
        '<b>Step 1, isolation:</b> populations are separated, e.g. by a mountain range, river or sea.',
        '<b>Step 2, variation:</b> each population has genetic variation from mutations.',
        '<b>Step 3, different conditions:</b> each population faces different food, climate or predators.',
        '<b>Step 4, natural selection:</b> different alleles are favoured in each population.',
        '<b>Step 5, new species:</b> eventually the populations are so different they can no longer interbreed to produce fertile offspring.',
      ],
      figs: [['', 'speciation', '']],
      more: [
        ['Common mistakes', [
          'Saying populations become different species as soon as they are separated: it takes many generations of natural selection.',
        ]],
      ],
      g9: 'Wallace’s work on speciation in the Malay archipelago is a classic example of isolation leading to new species.',
    },
    'Understanding of genetics': {
      s: 'Our understanding of genetics built up from Mendel’s pea experiments to the structure of DNA. (Separate biology)',
      p: [
        '<b>Gregor Mendel (mid-1800s):</b> breeding experiments on pea plants; inheritance of each characteristic is determined by “units” passed on unchanged.',
        '<b>Late 1800s:</b> the behaviour of chromosomes during cell division was observed.',
        '<b>Early 1900s:</b> chromosomes and Mendel’s “units” were seen to behave in similar ways, so the units (now called genes) were thought to be on chromosomes.',
        '<b>Mid-1900s:</b> the structure of DNA was worked out, and how genes work.',
        '<b>Why Mendel was ignored:</b> he worked alone, published in an obscure journal, and nobody knew about genes, DNA or chromosomes then.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Suggest why Mendel’s work was not recognised during his lifetime. [2 marks]</i>',
          '✓ Nobody knew about chromosomes, genes or DNA at the time.',
          '✓ He published in a little-known journal, and he was a monk rather than a known scientist.',
        ]],
      ],
      g9: 'Mendel’s ratios (3 : 1) only made sense once chromosomes and meiosis were understood decades later.',
    },
    'Fossils': {
      s: 'Fossils are the remains of organisms from millions of years ago, found in rocks. They are evidence for evolution.',
      p: [
        '<b>Fossils:</b> the remains of organisms from millions of years ago, found in rocks.',
        '<b>Formed from parts that don’t decay:</b> because conditions for decay are absent (e.g. no oxygen, too cold or too acidic).',
        '<b>Formed by mineral replacement:</b> parts are replaced by minerals as they decay.',
        '<b>Preserved traces:</b> footprints, burrows and rootlet traces.',
        '<b>Evidence:</b> fossils show how much or how little organisms have changed over time.',
        '<b>Gaps in the record:</b> many early forms were soft-bodied and left few traces; many fossils were destroyed by geological activity; many haven’t been found.',
        '<b>Origins of life:</b> because of the gaps, scientists can’t be certain how life began.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Give two reasons why the fossil record is incomplete. [2 marks]</i>',
          '✓ Many early organisms were soft-bodied, so they decayed and left few traces.',
          '✓ Many fossils were destroyed by geological activity, or haven’t been found yet.',
        ]],
      ],
      g9: 'Explain gaps by link: soft bodies decay quickly before minerals can replace them, so they rarely fossilise.',
    },
    'Extinction': {
      s: 'A species is extinct when no individuals remain.',
      p: [
        '<b>Extinction:</b> no individuals of a species remain alive.',
        '<b>New predators:</b> the species can’t escape or defend itself.',
        '<b>New diseases:</b> the species has no resistance.',
        '<b>More successful competitors:</b> take its food or habitat.',
        '<b>Environmental change over geological time:</b> e.g. climate change.',
        '<b>Single catastrophic events:</b> e.g. massive volcanic eruptions or an asteroid collision.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Suggest why a species that lives only on one small island is at high risk of extinction. [2 marks]</i>',
          '✓ A single event (such as a new predator, disease or a storm) could affect the whole population.',
          '✓ A small population has little variation, so few individuals may have alleles to survive a change.',
        ]],
      ],
      g9: 'A species with little variation is more at risk, because no individuals may have the alleles to survive a new disease or change.',
    },
    'Antibiotic-resistant bacteria': {
      s: 'Bacteria evolve quickly because they reproduce so fast. Antibiotic-resistant strains are evolution by natural selection happening now.',
      p: [
        '<b>Fast evolution:</b> bacteria reproduce at a fast rate, so many generations pass quickly.',
        '<b>Step 1:</b> a mutation produces a new strain that is resistant to an antibiotic.',
        '<b>Step 2:</b> the antibiotic kills the non-resistant bacteria; the resistant ones survive.',
        '<b>Step 3:</b> the resistant bacteria reproduce, so the resistant population rises.',
        '<b>Step 4:</b> the strain spreads, because people are not immune to it and there is no effective treatment.',
        '<b>MRSA:</b> a strain resistant to many antibiotics.',
        '<b>Doctors:</b> shouldn’t prescribe antibiotics for viral or non-serious infections.',
        '<b>Patients:</b> should complete the course, so all the bacteria are killed and none survive to mutate.',
        '<b>Agriculture:</b> antibiotic use in farming should be restricted.',
        '<b>New antibiotics:</b> development is costly and slow, so it is unlikely to keep up.',
      ],
      figs: [['', 'resistance', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain how a population of antibiotic-resistant bacteria develops. [4 marks]</i>',
          '✓ A mutation makes some bacteria resistant.',
          '✓ The antibiotic kills the non-resistant bacteria.',
          '✓ The resistant bacteria survive and reproduce.',
          '✓ So the resistant allele is passed on and the population of resistant bacteria rises.',
        ]],
        ['Common mistakes', [
          'Saying bacteria become “immune” to antibiotics: they become resistant.',
        ]],
      ],
      g9: 'The antibiotic doesn’t cause the mutation: the mutation was already there; the antibiotic is the selection pressure.',
    },
    'Classification': {
      s: 'Living things are classified into groups. Linnaeus used structure; Woese’s three-domain system uses chemical analysis.',
      p: [
        '<b>Linnaean system:</b> kingdom, phylum, class, order, family, genus, species.',
        '<b>Remember the order:</b> “King Philip Came Over For Good Soup”.',
        '<b>Linnaeus’s basis:</b> structure and characteristics.',
        '<b>Binomial name:</b> genus and species, e.g. <i>Homo sapiens</i>.',
        '<b>New models:</b> better microscopes and understanding of biochemistry led to new ways of classifying.',
        '<b>Three-domain system:</b> proposed by Carl Woese, from chemical analysis.',
        '<b>Archaea:</b> primitive bacteria, often found in extreme environments.',
        '<b>Bacteria:</b> true bacteria.',
        '<b>Eukaryota:</b> protists, fungi, plants and animals.',
        '<b>Evolutionary trees:</b> show how scientists think organisms are related; they use classification data for living organisms and fossil data for extinct ones.',
      ],
      figs: [['', 'classification', ''], ['Reading an evolutionary tree', 'evo-tree', '']],
      more: [
        ['Reading an evolutionary tree', [
          'The closer two branches join, the more recent their common ancestor and the more closely related they are.',
        ]],
      ],
      g9: 'The more classification levels two species share, the more closely related they are. Same genus = very close.',
    },
  });

  /* ============ 4.7 Ecology ============ */
  add('beco', {
    'Communities': {
      s: 'An ecosystem is a community of organisms interacting with the non-living parts of its environment. Species depend on each other and compete for resources.',
      p: [
        '<b>Habitat:</b> the place where an organism lives.',
        '<b>Population:</b> all the organisms of one species living in a habitat.',
        '<b>Community:</b> the populations of different species living in a habitat.',
        '<b>Ecosystem:</b> the interaction of a community of living organisms (biotic) with the non-living (abiotic) parts of their environment.',
        '<b>Plants compete for:</b> light, space, water and mineral ions from the soil.',
        '<b>Animals compete for:</b> food, mates and territory.',
        '<b>Interdependence:</b> species depend on each other for food, shelter, pollination, seed dispersal and so on; removing one species can affect the whole community.',
        '<b>Stable community:</b> all the species and environmental factors are in balance, so population sizes stay roughly constant.',
      ],
      more: [
        ['Explained', [
          'Example of interdependence: bees pollinate flowers; if bee numbers fall, fewer plants make seeds, so animals that eat those seeds or plants also decline.',
          'Stable communities include tropical rainforests, oak woodlands and coral reefs.',
        ]],
      ],
      g9: 'For “what happens if one species is removed” questions, follow the effect both up and down the food web and say why.',
    },
    'Abiotic factors': {
      s: 'Abiotic factors are the non-living parts of an environment. Changes in them affect where organisms live and how many there are.',
      p: [
        '<b>Abiotic:</b> non-living.',
        '<b>Light intensity:</b> affects photosynthesis, so plant growth.',
        '<b>Temperature:</b> affects enzymes and the rate of photosynthesis.',
        '<b>Moisture levels:</b> plants and animals need water.',
        '<b>Soil pH and mineral content:</b> affect which plants can grow.',
        '<b>Wind intensity and direction:</b> affect transpiration and where seeds spread.',
        '<b>Carbon dioxide levels:</b> for plants (photosynthesis).',
        '<b>Oxygen levels:</b> for aquatic animals; some invertebrates survive at low oxygen, others don’t.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Suggest why fewer plants grow on the floor of a dense forest. [2 marks]</i>',
          '✓ The trees block light, so light intensity is low.',
          '✓ So there is less photosynthesis, and less glucose for growth.',
        ]],
      ],
      g9: 'Always link the factor to a process: low light → less photosynthesis → less glucose → fewer plants grow → fewer herbivores.',
    },
    'Biotic factors': {
      s: 'Biotic factors are the living parts of an environment, such as food, predators, pathogens and competitors.',
      p: [
        '<b>Biotic:</b> living.',
        '<b>Food:</b> if less food is available, fewer animals survive and breed.',
        '<b>New predators:</b> can reduce prey numbers sharply, as the prey have no defences against them.',
        '<b>New pathogens:</b> the population may have no resistance.',
        '<b>Competition:</b> one species outcompetes another, so numbers become too low to breed.',
        '<b>Predator–prey cycles:</b> predator and prey numbers rise and fall in linked cycles; the predator peak comes after the prey peak.',
      ],
      figs: [['Predator–prey cycles', 'predator-prey', '']],
      more: [
        ['Predator–prey cycles', [
          'More prey → more food for predators → predator numbers rise.',
          'More predators eat more prey → prey numbers fall.',
          'Less food for predators → predator numbers fall → prey numbers recover.',
          'The predator peak lags behind the prey peak, because predators take time to breed.',
        ]],
      ],
      g9: 'Example: grey squirrels outcompeted red squirrels in the UK, so red squirrels are now rare.',
    },
    'Adaptations': {
      s: 'Organisms have adaptations that let them survive where they live: structural, behavioural and functional.',
      p: [
        '<b>Adaptation:</b> a feature that helps an organism survive in its normal conditions.',
        '<b>Structural:</b> body shape and features, e.g. thick fur, a small surface area to volume ratio, camouflage.',
        '<b>Behavioural:</b> the way an organism behaves, e.g. migration, hibernation, being active at night in hot deserts.',
        '<b>Functional:</b> processes inside the body, e.g. making concentrated urine to save water, lowering metabolism during hibernation.',
        '<b>Extremophiles:</b> organisms that live in extreme environments: high temperature, pressure or salt concentration.',
        '<b>Example extremophiles:</b> bacteria in deep-sea vents.',
      ],
      figs: [['', 'adaptations', '']],
      more: [
        ['Exam-style question', [
          '<i>Camels live in hot deserts. Suggest how two of their features help them survive. [4 marks]</i>',
          '✓ Large feet spread their weight, so they don’t sink into sand.',
          '✓ They store fat in their hump, so there is less fat under the skin elsewhere and they lose heat easily.',
          '✓ They produce very little urine, which saves water.',
          '✓ (Two features, each explained.)',
        ]],
      ],
      g9: 'Explain how the adaptation helps: a small SA:V ratio means less surface for heat loss, so an Arctic animal stays warm.',
    },
    'Food chains': {
      s: 'Food chains show feeding relationships. Every chain starts with a producer, and the arrows show the transfer of biomass.',
      p: [
        '<b>Producer:</b> a photosynthetic organism (green plant or alga) that makes glucose; the source of all biomass in a community.',
        '<b>Primary consumer:</b> eats producers.',
        '<b>Secondary consumer:</b> eats primary consumers.',
        '<b>Tertiary consumer:</b> eats secondary consumers.',
        '<b>Predator:</b> a consumer that kills and eats other animals.',
        '<b>Prey:</b> the animals that are eaten.',
        '<b>Arrows:</b> point from the organism eaten to the one that eats it: they show the direction of biomass (energy) transfer.',
      ],
      figs: [['', 'food-chain', '']],
      more: [
        ['Exam-style question', [
          '<i>In the chain grass → rabbit → fox, explain what would happen to the grass if the foxes were removed. [3 marks]</i>',
          '✓ Fewer rabbits would be eaten, so rabbit numbers rise.',
          '✓ More rabbits eat more grass.',
          '✓ So the amount of grass falls.',
        ]],
      ],
      g9: 'Arrows mean “is eaten by”, pointing towards the eater. Drawing them backwards loses the mark.',
    },
    'Sampling organisms': {
      s: 'Quadrats estimate how many organisms there are; transects show how their distribution changes across a habitat.',
      p: [
        '<b>Quadrat:</b> a square frame (often 0.25 m² or 1 m²) used to sample plants or slow-moving animals.',
        '<b>Random sampling:</b> place quadrats at random coordinates (from a random number generator) to avoid bias.',
        '<b>Estimating population size:</b> mean number per quadrat × (total area ÷ quadrat area).',
        '<b>Transect:</b> a line (tape measure) along which quadrats are placed at regular intervals.',
        '<b>Use of a transect:</b> shows how distribution changes with an abiotic factor, such as light or soil moisture.',
        '<b>More quadrats:</b> give a more reliable estimate.',
      ],
      figs: [['', 'sampling', '']],
      more: [
        ['Worked example', [
          '10 quadrats of 0.25 m² contain 3, 5, 2, 4, 6, 3, 2, 5, 4, 6 daisies. Mean = 40 ÷ 10 = 4 per quadrat.',
          '4 per 0.25 m² = 16 per m².',
          'A field of 1200 m² has about 16 × 1200 = 19 200 daisies.',
        ]],
        ['Required practical', [
          'Measure the population size of a common species and use a transect to investigate distribution: see the Required practicals topic.',
        ]],
        ['Common mistakes', [
          'Placing quadrats where there are lots of plants: they must be random to avoid bias.',
          'Forgetting to scale from the quadrat area to the whole area.',
        ]],
      ],
      g9: 'Random sampling estimates population size; a transect shows distribution. Don’t mix up which to use.',
    },
    'The carbon cycle': {
      s: 'Carbon is constantly recycled: photosynthesis removes CO₂ from the air; respiration, decomposition and combustion return it.',
      p: [
        '<b>Photosynthesis:</b> green plants and algae remove CO₂ from the atmosphere; the carbon becomes part of carbohydrates, fats and proteins.',
        '<b>Feeding:</b> passes carbon compounds along food chains.',
        '<b>Respiration:</b> by plants, animals and decomposers releases CO₂ back into the atmosphere.',
        '<b>Decomposers:</b> bacteria and fungi break down dead organisms and waste, releasing CO₂ and returning mineral ions to the soil.',
        '<b>Combustion:</b> burning fossil fuels and wood releases CO₂.',
        '<b>Fossil fuels:</b> formed from organisms that didn’t decay, locking carbon away for millions of years.',
      ],
      figs: [['', 'carbon-cycle', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain how carbon in a dead leaf is returned to the atmosphere. [3 marks]</i>',
          '✓ Decomposers (bacteria and fungi) break down the leaf.',
          '✓ They use the carbon compounds in respiration.',
          '✓ This releases carbon dioxide into the atmosphere.',
        ]],
      ],
      g9: 'Decomposers return carbon by respiring as they feed. Say “microorganisms respire, releasing CO₂”.',
    },
    'The water cycle': {
      s: 'Water is recycled by evaporation, transpiration, condensation and precipitation, giving fresh water on land.',
      p: [
        '<b>Evaporation:</b> the Sun heats water in seas and lakes, turning it to water vapour.',
        '<b>Transpiration:</b> plants lose water vapour from their leaves.',
        '<b>Condensation:</b> water vapour cools and forms clouds.',
        '<b>Precipitation:</b> water falls as rain, snow or hail, providing fresh water for plants and animals on land.',
        '<b>Run-off:</b> water drains back into rivers and the sea.',
        '<b>Animals:</b> take in water by drinking and eating; return it by breathing out, sweating and in urine.',
      ],
      figs: [['', 'water-cycle', '']],
      more: [
        ['Common mistakes', [
          'Saying condensation turns liquid into gas: it turns water vapour into liquid droplets.',
          'Forgetting transpiration from plants.',
        ]],
      ],
      g9: 'Precipitation over land is the source of fresh water: evaporation leaves salt behind in the sea.',
    },
    'Decomposition': {
      s: 'Decomposers break down dead material, recycling nutrients. The rate depends on temperature, water and oxygen. (Separate biology)',
      p: [
        '<b>Decomposers:</b> bacteria and fungi; they secrete enzymes onto dead material and absorb the small soluble molecules.',
        '<b>Temperature:</b> warm speeds up decay (enzymes work faster); too hot denatures enzymes.',
        '<b>Water:</b> needed for decomposers to grow and for enzymes to work.',
        '<b>Oxygen:</b> needed for aerobic respiration by most decomposers.',
        '<b>Compost:</b> gardeners and farmers give waste warmth, moisture and oxygen (turning it) so it decays quickly into a natural fertiliser.',
        '<b>Anaerobic decay:</b> produces methane gas.',
        '<b>Biogas generators:</b> use anaerobic decay to produce methane as a fuel, for heating, cooking or electricity.',
      ],
      figs: [['', 'decay-factors', '']],
      more: [
        ['Worked example', [
          'The pH of milk falls from 8.0 to 6.0 in 4 hours. Rate = change in pH ÷ time = 2.0 ÷ 4 = 0.5 pH units per hour.',
        ]],
        ['Required practical', [
          'Investigate the effect of temperature on the rate of decay of milk: see the Required practicals topic.',
        ]],
      ],
      g9: 'Food is preserved by removing a decay condition: fridges (cold), drying (no water) and vacuum packing (no oxygen).',
    },
    'Impact of environmental change': {
      s: 'Changes in the environment affect where organisms live. The changes can be seasonal, geographic or caused by humans. (Separate biology, HT)',
      p: [
        '<b>Distribution:</b> where organisms are found in an area.',
        '<b>Factors that change distribution:</b> temperature, availability of water, and the composition of atmospheric gases.',
        '<b>Seasonal changes:</b> e.g. birds migrate as temperatures and food supply change.',
        '<b>Geographic changes:</b> e.g. soil type or altitude varies from place to place.',
        '<b>Human causes:</b> e.g. global warming moving species towards the poles; pollution such as sulfur dioxide limiting where lichens grow.',
        '<b>Indicator species:</b> lichens show clean air; some invertebrates (e.g. mayfly larvae) show clean, oxygen-rich water.',
      ],
      figs: [['', 'env-change', '']],
      more: [
        ['Exam-style question', [
          '<i>Suggest one way that global warming could change the distribution of a species in the UK. [2 marks]</i>',
          '✓ Warmer temperatures could let a species (e.g. an insect) survive further north.',
          '✓ So its range moves north; or a species needing cold conditions disappears from the south.',
        ]],
      ],
      g9: 'Name the change, then the effect on a named species: “warmer temperatures let some insects survive further north, so their range spreads”.',
    },
    'Biodiversity': {
      s: 'Biodiversity is the variety of all the species on Earth or in an ecosystem. High biodiversity makes ecosystems stable.',
      p: [
        '<b>Biodiversity:</b> the variety of all the different species of organisms on Earth, or within an ecosystem.',
        '<b>Stability:</b> high biodiversity reduces the dependence of one species on another for food, shelter and maintaining the physical environment.',
        '<b>Humans:</b> our future relies on maintaining a good level of biodiversity (food, medicines, clean water and air).',
        '<b>Threat:</b> many human activities are reducing biodiversity; only recently have measures been taken to try to stop this.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain why high biodiversity makes an ecosystem more stable. [2 marks]</i>',
          '✓ Species are less dependent on one other species for food and shelter.',
          '✓ So if one species is lost, others can replace it in the food web.',
        ]],
      ],
      g9: 'High biodiversity means that if one food source fails, animals can switch to another, so the ecosystem stays stable.',
    },
    'Waste management and pollution': {
      s: 'A growing population with a higher standard of living uses more resources and makes more waste, which pollutes water, air and land.',
      p: [
        '<b>Why more waste:</b> the human population is growing rapidly, and standards of living are rising.',
        '<b>Water pollution:</b> sewage, fertiliser or toxic chemicals.',
        '<b>Air pollution:</b> smoke and acidic gases (e.g. sulfur dioxide, causing acid rain).',
        '<b>Land pollution:</b> landfill and toxic chemicals (e.g. pesticides and herbicides washed into the soil).',
        '<b>Effect:</b> pollution kills plants and animals, reducing biodiversity.',
      ],
      more: [
        ['Explained', [
          'Fertiliser in water causes eutrophication: algae grow quickly and block light; plants below die; bacteria decompose them and use up the oxygen, so fish die.',
        ]],
      ],
      g9: 'In eutrophication, it is the decomposers using up oxygen, not the algae, that kills the fish.',
    },
    'Land use and deforestation': {
      s: 'Humans use land for building, quarrying, farming and waste, reducing habitats. Destroying peat bogs and forests also releases CO₂.',
      p: [
        '<b>Land use:</b> building, quarrying, farming and dumping waste reduce the land available for other species.',
        '<b>Peat bogs:</b> destroyed to make garden compost.',
        '<b>Effects of destroying peat bogs:</b> less habitat and fewer species; decay or burning of the peat releases CO₂.',
        '<b>Deforestation:</b> large-scale clearing of tropical forests for cattle, rice fields and biofuel crops.',
        '<b>Effects of deforestation:</b> less biodiversity; less CO₂ removed by photosynthesis; more CO₂ released by burning and by decomposers.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain how deforestation increases carbon dioxide levels in the air. [3 marks]</i>',
          '✓ Fewer trees means less carbon dioxide is removed by photosynthesis.',
          '✓ Trees are often burned, releasing carbon dioxide.',
          '✓ Dead wood is decomposed by microorganisms, which respire and release carbon dioxide.',
        ]],
      ],
      g9: 'Deforestation raises CO₂ in two ways: less is absorbed by photosynthesis, and more is released by burning and decay.',
    },
    'Global warming': {
      s: 'Rising levels of carbon dioxide and methane in the atmosphere are causing global warming, with serious biological consequences.',
      p: [
        '<b>Cause:</b> increasing levels of carbon dioxide and methane in the atmosphere (greenhouse gases).',
        '<b>Loss of habitat:</b> low-lying areas flood as sea levels rise.',
        '<b>Changes in distribution:</b> species move as temperature or rainfall changes in an area.',
        '<b>Changes to migration patterns:</b> e.g. birds arrive or leave at different times.',
        '<b>Reduced biodiversity:</b> species that can’t move or adapt may die out.',
        '<b>Evidence:</b> scientists use peer-reviewed evidence; there are some uncertainties, but the overall conclusion is strongly supported.',
      ],
      more: [
        ['Common mistakes', [
          'Confusing global warming with the hole in the ozone layer.',
          'Giving only physical effects (sea level) without the biological effect (loss of habitat).',
        ]],
      ],
      g9: 'Give a named biological effect, not just “it gets hotter”: e.g. warmer seas bleach coral, reducing reef biodiversity.',
    },
    'Maintaining biodiversity': {
      s: 'Scientists, governments and the public use several programmes to reduce the harm humans do to ecosystems and biodiversity.',
      p: [
        '<b>Breeding programmes:</b> for endangered species, e.g. in zoos.',
        '<b>Protecting habitats:</b> protecting and regenerating rare habitats, e.g. coral reefs and peat bogs.',
        '<b>Hedgerows and field margins:</b> reintroduced on farms where only one crop is grown, giving habitats for wild flowers and insects.',
        '<b>Less deforestation and lower CO₂:</b> some governments are reducing deforestation and carbon dioxide emissions.',
        '<b>Recycling:</b> recycling resources rather than dumping waste in landfill.',
      ],
      more: [
        ['Evaluating the measures', [
          'Conservation can conflict with the needs of farmers, landowners or local economies, e.g. hedgerows take up land that could grow crops.',
          'Good evaluations weigh up the benefits to biodiversity against the costs to people, then reach a conclusion.',
        ]],
      ],
      g9: 'In evaluate questions, mention who pays and who benefits: the conflict between conservation and income is the key point.',
    },
    'Trophic levels': {
      s: 'Trophic levels are the feeding levels in a food chain. Decomposers break down dead material at every level. (Separate biology)',
      p: [
        '<b>Trophic level:</b> the position of an organism in a food chain.',
        '<b>Level 1:</b> producers: plants and algae, which make their own food by photosynthesis.',
        '<b>Level 2:</b> primary consumers: herbivores that eat plants or algae.',
        '<b>Level 3:</b> secondary consumers: carnivores that eat herbivores.',
        '<b>Level 4:</b> tertiary consumers: carnivores that eat other carnivores.',
        '<b>Apex predators:</b> carnivores with no predators.',
        '<b>Decomposers:</b> break down dead plant and animal matter by secreting enzymes into the environment; small soluble food molecules then diffuse into the microorganism.',
      ],
      figs: [['', 'food-chain', '']],
      more: [
        ['Common mistakes', [
          'Calling decomposers a trophic level in the food chain: they feed on dead material from every level.',
        ]],
      ],
      g9: 'Decomposers digest food outside their bodies: they secrete enzymes, then absorb the products.',
    },
    'Pyramids of biomass': {
      s: 'A pyramid of biomass shows the mass of living material at each trophic level. It is almost always pyramid-shaped. (Separate biology)',
      p: [
        '<b>Biomass:</b> the mass of living material.',
        '<b>Pyramid of biomass:</b> bars show the relative amount of biomass at each trophic level.',
        '<b>Producers:</b> always the bottom bar.',
        '<b>Shape:</b> each level has less biomass than the one below, because biomass is lost at each step.',
        '<b>Drawing:</b> draw each bar to scale and label it with the organism and trophic level.',
      ],
      figs: [['', 'pyramid', '']],
      more: [
        ['Exam-style question', [
          '<i>Explain why a pyramid of biomass is almost always pyramid-shaped. [2 marks]</i>',
          '✓ Biomass is lost at each trophic level (egestion, excretion and respiration).',
          '✓ So each level has less biomass than the level below.',
        ]],
      ],
      g9: 'A pyramid of numbers can be any shape (one oak tree feeds many caterpillars), but a pyramid of biomass is almost always a pyramid.',
    },
    'Transfer of biomass': {
      s: 'Only about 10% of biomass passes from one trophic level to the next. The rest is lost in egestion, excretion and respiration. (Separate biology)',
      p: [
        '<b>Producers:</b> transfer only about 1% of the light energy falling on them into biomass.',
        '<b>Between levels:</b> only about 10% of the biomass at one level is passed to the level above.',
        '<b>Loss 1, egestion:</b> not all the food eaten can be digested, so some is egested as faeces.',
        '<b>Loss 2, excretion:</b> some absorbed material is lost as waste: CO₂ and water from respiration; water and urea in urine.',
        '<b>Loss 3, respiration:</b> large amounts of glucose are used in respiration, releasing energy for movement and keeping warm.',
        '<b>Efficiency:</b> (biomass transferred to the next level ÷ biomass available at the previous level) × 100.',
        '<b>Why food chains are short:</b> so little biomass reaches the top that there isn’t enough to support more levels.',
      ],
      figs: [['', 'biomass-losses', '']],
      more: [
        ['Worked example', [
          'Grass 10 000 kg → rabbits 950 kg.',
          'Efficiency = 950 ÷ 10 000 × 100 = 9.5%.',
        ]],
      ],
      g9: 'Mammals and birds lose more biomass than cold-blooded animals because they respire more to keep their body temperature steady.',
    },
    'Food security': {
      s: 'Food security means having enough food to feed a population. Several factors threaten it. (Separate biology)',
      p: [
        '<b>Food security:</b> having enough food to feed a population.',
        '<b>Increasing birth rate:</b> in some countries, more people to feed.',
        '<b>Changing diets:</b> in developed countries, scarce food resources are transported around the world.',
        '<b>New pests and pathogens:</b> affect farming.',
        '<b>Environmental changes:</b> e.g. famine when rains fail.',
        '<b>Cost:</b> of agricultural inputs such as fertiliser and fuel.',
        '<b>Conflicts:</b> in parts of the world, affecting the availability of water or food.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Suggest two reasons why food security may get worse in the future. [2 marks]</i>',
          '✓ The human population is rising.',
          '✓ Climate change may cause droughts or floods; or new pests and pathogens may affect crops.',
        ]],
      ],
      g9: 'Sustainable food production means making enough food now without harming the ability of future generations to feed themselves.',
    },
    'Farming techniques': {
      s: 'Intensive farming raises the efficiency of food production by cutting the energy animals lose to their surroundings. (Separate biology)',
      p: [
        '<b>Limit movement:</b> keeping animals in small pens means less energy is used in respiration for movement.',
        '<b>Control temperature:</b> warm surroundings mean less energy is used to keep warm.',
        '<b>Result:</b> more of the food eaten becomes biomass, so animals grow faster.',
        '<b>High-protein foods:</b> fed to some animals to increase growth.',
        '<b>Ethical objections:</b> animal welfare; disease spreads quickly in crowded conditions; overuse of antibiotics.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Evaluate keeping chickens in small, heated sheds. [4 marks]</i>',
          '✓ For: less energy used for movement and keeping warm, so more becomes biomass; cheaper food.',
          '✓ Against: poor animal welfare.',
          '✓ Against: disease spreads quickly, so antibiotics may be overused (resistance).',
          '✓ A conclusion weighing these points.',
        ]],
      ],
      g9: 'Link to biomass transfer: less respiration means less biomass lost, so more is passed on as meat.',
    },
    'Sustainable fisheries': {
      s: 'Fish stocks are falling. Net size control and fishing quotas help keep them at a level where they can still breed. (Separate biology)',
      p: [
        '<b>Problem:</b> fish stocks in the oceans are declining.',
        '<b>Aim:</b> keep fish stocks at a level where breeding continues, or some species may disappear from some areas.',
        '<b>Net size control:</b> a bigger mesh lets young fish escape, so they can reach breeding age.',
        '<b>Fishing quotas:</b> limit the number of certain fish that can be caught.',
      ],
      more: [
        ['Exam-style question', [
          '<i>Explain how increasing the mesh size of fishing nets helps keep fish stocks sustainable. [2 marks]</i>',
          '✓ Young, small fish can escape through the net.',
          '✓ So they survive to breed and replace the fish that are caught.',
        ]],
      ],
      g9: 'Explain why: young fish that escape can breed and replace the fish that are caught.',
    },
    'Biotechnology and food': {
      s: 'Biotechnology can help feed a growing population: mycoprotein, GM bacteria and GM crops. (Separate biology)',
      p: [
        '<b>Culturing microorganisms:</b> modern biotechnology grows large quantities of microorganisms for food.',
        '<b>Mycoprotein:</b> a protein-rich food, suitable for vegetarians, made from the fungus <i>Fusarium</i>.',
        '<b>Making mycoprotein:</b> the fungus is grown on glucose syrup in aerobic conditions in large fermenters; the biomass is harvested and purified.',
        '<b>Human insulin:</b> made by genetically modified bacteria; purified to treat diabetes.',
        '<b>GM crops:</b> could give more food or food with better nutritional value, e.g. golden rice (with extra vitamin A).',
      ],
      more: [
        ['Exam-style question', [
          '<i>Suggest why mycoprotein is grown in sterile fermenters. [2 marks]</i>',
          '✓ To stop other microorganisms growing.',
          '✓ Which would compete with Fusarium or contaminate the food.',
        ]],
      ],
      g9: 'Fermenters are kept at the optimum temperature and pH, with oxygen and nutrients, and are sterilised so no other microbes compete.',
    },
  }, { 'Feeding and cycles': ['Impact of environmental change'] });

  /* ============ Required practicals ============ */
  add('brp', {
    'Microscopy': {
      s: 'Use a light microscope to observe, draw and label a selection of plant and animal cells, and work out their real size.',
      p: [
        '<b>Slide:</b> place a thin layer of tissue (e.g. onion epidermis) on a slide; add a drop of stain; lower a coverslip at an angle to avoid air bubbles.',
        '<b>Stains:</b> iodine for onion cells; methylene blue for cheek cells.',
        '<b>Focusing:</b> start with the lowest-power objective; focus with the coarse focus, then switch to a higher power and use the fine focus.',
        '<b>Drawing:</b> sharp pencil, clear unbroken lines, no shading, labels with ruled lines, and the magnification.',
        '<b>Magnification:</b> eyepiece lens × objective lens.',
        '<b>Real size:</b> image size ÷ magnification.',
      ],
      figs: [['', 'microscope', '']],
      more: [
        ['Common mistakes', [
          'Shading a drawing, or drawing with a pen.',
          'Starting on the high-power lens: always start low.',
        ]],
      ],
      g9: 'Use a scale bar or eyepiece graticule to measure; convert both sizes to the same units before dividing.',
    },
    'Microbiology: antibiotics': {
      s: 'Investigate the effect of antiseptics or antibiotics on bacterial growth using agar plates and measuring zones of inhibition. (Separate biology)',
      p: [
        '<b>Step 1:</b> use aseptic technique to spread bacteria evenly over an agar plate.',
        '<b>Step 2:</b> place paper discs soaked in different antibiotics (or antiseptics) on the plate, plus a control disc soaked in sterile water.',
        '<b>Step 3:</b> tape the lid on at a few points, turn the plate upside down and incubate at 25 °C.',
        '<b>Step 4:</b> measure the diameter of the clear zone around each disc and calculate its area with πr².',
        '<b>Independent variable:</b> type or concentration of antibiotic or antiseptic.',
        '<b>Dependent variable:</b> area of the clear zone.',
        '<b>Control variables:</b> size of disc, volume of solution on each disc, type of bacteria, incubation time and temperature.',
        '<b>Bigger clear zone:</b> the antibiotic is more effective at killing (or stopping) the bacteria.',
      ],
      figs: [['', 'agar-plate', '']],
      more: [
        ['Common mistakes', [
          'Measuring the radius as the diameter in πr².',
          'Opening the lid to check growth: it may let microorganisms in or out.',
        ]],
      ],
      g9: 'Incubate at 25 °C, not 37 °C, to reduce the chance of growing pathogens that could harm humans.',
    },
    'Osmosis': {
      s: 'Investigate the effect of a range of salt or sugar solutions on the mass of plant tissue.',
      p: [
        '<b>Step 1:</b> cut potato cylinders of equal length and diameter with a cork borer.',
        '<b>Step 2:</b> blot dry and weigh each cylinder.',
        '<b>Step 3:</b> put each in a different concentration of sugar or salt solution for the same time (e.g. 24 hours).',
        '<b>Step 4:</b> remove, blot dry in the same way, and reweigh.',
        '<b>Step 5:</b> calculate the percentage change in mass: (change ÷ starting mass) × 100.',
        '<b>Independent variable:</b> concentration of the solution.',
        '<b>Dependent variable:</b> percentage change in mass.',
        '<b>Control variables:</b> size of cylinder, volume of solution, time, temperature, type of potato.',
        '<b>Analysis:</b> where the line crosses the x-axis (no change in mass) shows the concentration of the potato cells.',
      ],
      figs: [['', 'osmosis-graph', '']],
      more: [
        ['Common mistakes', [
          'Not blotting each cylinder the same way: extra water changes the mass.',
          'Reading the concentration of the cells from where the line meets the y-axis: it is where it meets the x-axis.',
        ]],
      ],
      g9: 'Use percentage change, not just change in mass, because the cylinders don’t all start at exactly the same mass.',
    },
    'Food tests practical': {
      s: 'Use qualitative reagents to test foods for carbohydrates, lipids and proteins.',
      p: [
        '<b>Preparing food:</b> grind with a little water using a pestle and mortar, then filter.',
        '<b>Starch:</b> iodine solution turns from orange-brown to blue-black.',
        '<b>Reducing sugars (e.g. glucose):</b> Benedict’s solution, heated in a water bath at about 75 °C; turns from blue to green, yellow or brick red.',
        '<b>Protein:</b> biuret reagent turns from blue to purple (lilac).',
        '<b>Lipids:</b> Sudan III stain gives a red layer on top; or the ethanol emulsion test gives a cloudy white layer.',
        '<b>Safety:</b> eye protection; use a water bath, not a direct flame; ethanol is flammable; biuret reagent is corrosive.',
      ],
      figs: [['', 'food-tests', '']],
      more: [
        ['Common mistakes', [
          'Forgetting to heat Benedict’s solution.',
          'Calling iodine’s colour change “orange to black”: it is orange-brown to blue-black.',
        ]],
      ],
      g9: 'The Benedict’s colour shows how much sugar there is: green = a little, brick red = a lot.',
    },
    'Enzymes: effect of pH': {
      s: 'Investigate the effect of pH on the rate of reaction of amylase, by timing how long it takes to break down starch.',
      p: [
        '<b>Step 1:</b> put a drop of iodine solution in each well of a spotting tile.',
        '<b>Step 2:</b> in a water bath at a set temperature (e.g. 30 °C), mix amylase with a pH buffer, then add starch solution and start the timer.',
        '<b>Step 3:</b> every 10–30 seconds, put a drop of the mixture onto a fresh drop of iodine.',
        '<b>End point:</b> when the iodine stays orange-brown, all the starch has been broken down.',
        '<b>Step 4:</b> repeat with buffers of different pH.',
        '<b>Rate:</b> 1000 ÷ time (s).',
        '<b>Independent variable:</b> pH.',
        '<b>Dependent variable:</b> time taken for the starch to be broken down.',
        '<b>Control variables:</b> temperature, volume and concentration of amylase and starch.',
      ],
      figs: [['', 'enzyme-graphs', '']],
      more: [
        ['Common mistakes', [
          'Not putting the enzyme and starch in the water bath first, so they start at different temperatures.',
          'Forgetting the buffer controls the pH.',
        ]],
      ],
      g9: 'The interval between tests limits the resolution: testing every 10 seconds gives more precise times than every 30.',
    },
    'Photosynthesis: light intensity': {
      s: 'Investigate the effect of light intensity on the rate of photosynthesis, using pondweed and counting oxygen bubbles.',
      p: [
        '<b>Set-up:</b> pondweed in a boiling tube of sodium hydrogencarbonate solution (supplies CO₂).',
        '<b>Step 1:</b> place a lamp at a set distance (e.g. 10 cm) and leave the pondweed to adjust for a few minutes.',
        '<b>Step 2:</b> count the bubbles (or collect the gas in a measuring cylinder or gas syringe) in one minute.',
        '<b>Step 3:</b> repeat at different distances.',
        '<b>Independent variable:</b> distance from the lamp (light intensity).',
        '<b>Dependent variable:</b> number of bubbles per minute, or volume of oxygen.',
        '<b>Control variables:</b> temperature, CO₂ concentration, same piece of pondweed.',
        '<b>Heat:</b> use an LED bulb or a beaker of water as a heat shield so the lamp doesn’t warm the pondweed.',
        '<b>Light intensity (HT):</b> ∝ 1 ÷ distance².',
      ],
      figs: [['', 'pondweed', '']],
      more: [
        ['Common mistakes', [
          'Not leaving the pondweed to adjust after moving the lamp.',
          'Forgetting that a lamp also heats the water.',
        ]],
      ],
      g9: 'Collecting the gas is more accurate than counting bubbles, because bubbles vary in size.',
    },
    'Reaction time': {
      s: 'Plan and carry out an investigation into the effect of a factor on human reaction time.',
      p: [
        '<b>Ruler drop test:</b> one person holds a ruler at the zero mark just above the other person’s open hand; they drop it without warning; the catcher catches it as fast as possible.',
        '<b>Measurement:</b> read the distance the ruler fell; convert it to a reaction time with a conversion table.',
        '<b>Independent variable:</b> e.g. caffeine, practice or distraction.',
        '<b>Dependent variable:</b> distance fallen (reaction time).',
        '<b>Control variables:</b> same hand (dominant), same starting height, same person dropping, no warning.',
        '<b>Reliability:</b> repeat several times and calculate a mean.',
      ],
      more: [
        ['Common mistakes', [
          'Giving a warning before dropping the ruler.',
          'Changing hands between tests.',
        ]],
      ],
      g9: 'Caffeine studies are hard to control: people have different tolerance, and you can’t control what they ate or drank earlier.',
    },
    'Plant responses': {
      s: 'Investigate the effect of light or gravity on the growth of newly germinated seedlings.',
      p: [
        '<b>Step 1:</b> germinate seedlings (e.g. cress) in Petri dishes on damp cotton wool.',
        '<b>Light:</b> put one dish in a box with light from one side only; keep a control in all-round light or darkness.',
        '<b>Gravity:</b> turn dishes on their side, or use a clinostat (slowly rotates, cancelling gravity) as a control.',
        '<b>Measure:</b> the length and direction (angle) of growth over several days.',
        '<b>Independent variable:</b> direction of light (or gravity).',
        '<b>Dependent variable:</b> direction and length of growth.',
        '<b>Control variables:</b> water, temperature, type and number of seeds.',
      ],
      figs: [['', 'tropism', '']],
      more: [
        ['Common mistakes', [
          'Not keeping a control group.',
          'Measuring only height and ignoring the angle of bending.',
        ]],
      ],
      g9: 'Shoots grow towards light because auxin collects on the shaded side and makes those cells elongate more.',
    },
    'Field investigations': {
      s: 'Measure the population size of a common species using quadrats, and use a transect to see how distribution changes.',
      p: [
        '<b>Random quadrats:</b> lay two tape measures at right angles; use random numbers as coordinates; count the organisms in each quadrat.',
        '<b>Estimate:</b> mean per quadrat × (total area ÷ quadrat area).',
        '<b>Transect:</b> lay a tape from one habitat to another; place quadrats at regular intervals; count organisms and measure an abiotic factor (light meter, soil pH, moisture).',
        '<b>Percentage cover:</b> used for plants that are hard to count, such as grass.',
        '<b>Reliability:</b> use enough quadrats for a reliable mean.',
      ],
      figs: [['', 'sampling', '']],
      more: [
        ['Common mistakes', [
          'Choosing where to put quadrats yourself: use random coordinates.',
          'Using a transect to estimate population size: it shows distribution.',
        ]],
      ],
      g9: 'A transect shows a correlation between a factor and distribution. It doesn’t prove the factor causes the change.',
    },
    'Decay': {
      s: 'Investigate the effect of temperature on the rate of decay of fresh milk by measuring pH change. (Separate biology)',
      p: [
        '<b>Set-up:</b> milk, sodium carbonate solution (makes it alkaline) and phenolphthalein indicator (pink in alkali) in a test tube.',
        '<b>Step 1:</b> warm the tube and a tube of lipase in a water bath at a set temperature.',
        '<b>Step 2:</b> add the lipase and start the timer.',
        '<b>Step 3:</b> time how long it takes for the pink colour to disappear.',
        '<b>Why it works:</b> lipase breaks down fat into fatty acids, which lower the pH.',
        '<b>Step 4:</b> repeat at different temperatures.',
        '<b>Rate:</b> 1000 ÷ time (s); or use a pH probe to track the pH.',
        '<b>Control variables:</b> volumes and concentrations of milk, lipase and sodium carbonate.',
      ],
      figs: [['', 'decay-factors', '']],
      more: [
        ['Common mistakes', [
          'Not pre-warming the lipase and milk to the test temperature.',
          'Judging the colour change differently each time: compare with a reference tube.',
        ]],
      ],
      g9: 'Judging when the pink disappears is subjective: a pH probe or a colour standard gives more accurate results.',
    },
  });

  /* ============ Exam skills ============ */
  add('bsk', {
    'Command words': {
      s: 'The command word tells you exactly what to do. Answer that, and nothing else.',
      p: [
        '<b>State / Give / Name:</b> a short answer, no explanation needed.',
        '<b>Describe:</b> say what happens or what the data shows (with numbers), without reasons.',
        '<b>Explain:</b> give reasons, using “because” and “so”.',
        '<b>Compare:</b> give similarities and differences, using comparative words (“higher than”, “whereas”).',
        '<b>Evaluate:</b> give points for and against, then a justified conclusion.',
        '<b>Suggest:</b> apply what you know to a new situation; there may be more than one right answer.',
        '<b>Calculate:</b> show working, give units and the right number of significant figures.',
        '<b>Plan:</b> write a method someone else could follow, with variables and equipment.',
      ],
      more: [
        ['Common mistakes', [
          'Describing a graph without quoting numbers from it.',
          'Answering “explain” with a description of what happens but not why.',
          'In “compare”, writing two separate paragraphs instead of linking the two in each sentence.',
        ]],
      ],
      g9: 'In “describe the graph” questions, give the trend, then quote data with units, then any change in the trend.',
    },
    'Six-mark answers': {
      s: 'Six-mark questions reward a clear, logical sequence of correct points using the right scientific words.',
      p: [
        '<b>Plan:</b> jot 5–6 key points before writing.',
        '<b>Structure:</b> one point per sentence, in a logical order.',
        '<b>Link:</b> connect each point to the next (“this means…”, “so…”).',
        '<b>Vocabulary:</b> use the correct scientific terms (e.g. “diffuses”, “active site”, “alleles”).',
        '<b>Evaluate questions:</b> both sides plus a conclusion.',
        '<b>Practical method questions:</b> equipment, steps in order, the variables, how to measure, and how to make results valid and repeatable.',
        '<b>Marking:</b> levels of response: marks depend on the overall quality and order, not a simple count of facts.',
      ],
      more: [
        ['Example: a six-mark plan', [
          '<i>Describe how you would investigate the effect of temperature on amylase.</i> [6 marks]',
          '1. Equipment: water baths at e.g. 20, 30, 40, 50 °C; amylase; starch; iodine; spotting tile; stopclock.',
          '2. Put iodine on a spotting tile.',
          '3. Warm amylase and starch separately in the water bath, then mix and start the clock.',
          '4. Every 10 s, test a drop with iodine until it stays orange-brown; record the time.',
          '5. Repeat at each temperature; keep pH (buffer), volumes and concentrations the same.',
          '6. Repeat three times and calculate a mean; rate = 1000 ÷ time.',
        ]],
      ],
      g9: 'Re-read the question at the end: many students lose marks by answering a different question to the one asked.',
    },
    'Maths skills': {
      s: 'At least 10% of the marks in GCSE Biology are for maths. Show your working every time.',
      p: [
        '<b>Percentage change:</b> (new − old) ÷ old × 100.',
        '<b>Mean:</b> add the values and divide by how many; leave out anomalies.',
        '<b>Standard form:</b> for very small or large numbers, e.g. 2 µm = 2 × 10⁻⁶ m.',
        '<b>Magnification:</b> image size ÷ real size.',
        '<b>Area of a circle:</b> πr² (clear zones on agar).',
        '<b>Surface area to volume ratio:</b> work out both, then simplify to SA : 1.',
        '<b>Rate:</b> change ÷ time; from a graph, the gradient = change in y ÷ change in x.',
        '<b>Rate at an instant:</b> draw a tangent to the curve and find its gradient.',
        '<b>Significant figures:</b> match the data given; don’t round in the middle of a calculation.',
      ],
      more: [
        ['Worked example', [
          'A plant’s mass goes from 2.50 g to 2.20 g. Percentage change = (2.20 − 2.50) ÷ 2.50 × 100 = −12%.',
          'The minus sign shows a decrease: keep it.',
        ]],
      ],
      g9: 'Always include units and the minus sign for a decrease, and check that your answer is sensible.',
    },
    'Working scientifically': {
      s: 'Ideas about how investigations work come up on both papers, often in questions about required practicals.',
      p: [
        '<b>Independent variable:</b> the one you change.',
        '<b>Dependent variable:</b> the one you measure.',
        '<b>Control variables:</b> kept the same so only the independent variable affects the result.',
        '<b>Control experiment:</b> one where the independent variable isn’t applied, for comparison (e.g. a disc of sterile water).',
        '<b>Hypothesis:</b> a testable idea that explains an observation.',
        '<b>Repeatable:</b> the same person gets similar results using the same method.',
        '<b>Reproducible:</b> others get similar results using a different method or equipment.',
        '<b>Valid:</b> the investigation answers the question, with only the independent variable affecting the dependent variable.',
        '<b>Accurate:</b> close to the true value.',
        '<b>Precise:</b> results are close together (little spread).',
        '<b>Anomaly:</b> a result that doesn’t fit the pattern; exclude it from the mean and suggest why it happened.',
        '<b>Resolution:</b> the smallest change a measuring instrument can detect.',
        '<b>Random error:</b> unpredictable variation in results; reduced by repeating and taking a mean.',
        '<b>Systematic error:</b> results all wrong by the same amount, e.g. a balance that isn’t zeroed.',
      ],
      more: [
        ['Common mistakes', [
          'Mixing up accurate and precise.',
          'Saying repeating makes results “more accurate”: it makes them more repeatable and reduces random error.',
        ]],
      ],
      g9: 'Repeating reduces random error but not systematic error; you fix a systematic error by checking or recalibrating the equipment.',
    },
  });
})();
