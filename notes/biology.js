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
})();
