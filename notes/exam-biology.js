/* Orbit: exam-style questions (with ✓ mark-scheme lines) and common mistakes for the Biology subtopics that
   lacked them (AQA GCSE Biology 8461, Higher). Loaded after notes/biology.js; applyExtraNotes() appends these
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

  add('bcell', {
    'Animal and plant cells': [[
      'Give two structures found in a plant cell but not in an animal cell, and the function of each. [4 marks]',
      '✓ Chloroplast: absorbs light for photosynthesis.',
      '✓ Cell wall (made of cellulose): strengthens and supports the cell.',
      '✓ (Or) permanent vacuole: filled with cell sap, keeps the cell turgid.',
      '✓ One mark per structure, one per matching function.',
    ], 0],
    'Cell specialisation': [[
      'Explain how a sperm cell is adapted to its function. [3 marks]',
      '✓ Tail (flagellum) to swim to the egg.',
      '✓ Many mitochondria to release energy (by respiration) for swimming.',
      '✓ Acrosome contains enzymes to digest through the egg’s outer layer.',
    ], 0],
    'Cell differentiation': [[
      'Compare cell differentiation in animals and plants. [3 marks]',
      '✓ Most animal cells differentiate at an early stage of development.',
      '✓ Many plant cells keep the ability to differentiate throughout life.',
      '✓ In mature animals, cell division is mainly for repair and replacement.',
    ], [
      'Saying differentiated cells “change their DNA”: every body cell has the same genes; differentiation switches different genes on.',
      'Mixing up differentiation (becoming specialised) with division (making more cells).',
    ]],
    'Chromosomes': [[
      'Describe the relationship between DNA, genes and chromosomes. [3 marks]',
      '✓ Chromosomes are made of DNA.',
      '✓ A gene is a small section of DNA on a chromosome.',
      '✓ Each gene codes for a particular protein / characteristic.',
    ], [
      'Saying body cells have 23 chromosomes: they have 23 pairs (46); gametes have 23.',
      'Writing that chromosomes are found in the cytoplasm of human cells: they are in the nucleus.',
    ]],
    'Stem cells': [[
      'Evaluate the use of embryonic stem cells to treat diseases. [4 marks]',
      '✓ For: they can differentiate into any type of cell, so could treat conditions such as diabetes or paralysis.',
      '✓ For: embryos are often spare ones from IVF that would be destroyed anyway.',
      '✓ Against: ethical / religious objections because the embryo could become a person.',
      '✓ Against: risk of viral infection being transferred or of uncontrolled division (cancer). A conclusion is needed for full marks.',
    ], [
      'Saying adult stem cells can become any type of cell: adult bone-marrow stem cells form only certain types, mainly blood cells.',
      'Forgetting plant meristems: they make stem cells throughout the plant’s life and are used to clone plants.',
    ]],
    'Diffusion': [[
      'Explain why the rate of diffusion of oxygen into a cell increases when the concentration gradient is steeper. [2 marks]',
      '✓ Diffusion is the net movement of particles from a higher to a lower concentration.',
      '✓ A bigger difference in concentration means more particles move in than out per second, so the net movement is faster.',
    ], 0],
    'Active transport': [[
      'Root hair cells absorb mineral ions from the soil by active transport. Explain why active transport is needed and why root hair cells have many mitochondria. [3 marks]',
      '✓ The concentration of mineral ions is lower in the soil than in the root hair cell, so ions must move against the concentration gradient.',
      '✓ Active transport needs energy.',
      '✓ Mitochondria release this energy by (aerobic) respiration.',
    ], [
      'Saying active transport “needs oxygen”: it needs energy from respiration (oxygen is needed for aerobic respiration, which releases it).',
      'Describing it as movement down a gradient: active transport moves substances from a dilute to a more concentrated solution.',
    ]],
    'Surface area to volume ratio': [[
      'A cube has sides of 3 cm. Calculate its surface area to volume ratio. [2 marks]',
      '✓ Surface area = 6 × 3 × 3 = 54 cm²; volume = 3 × 3 × 3 = 27 cm³.',
      '✓ Ratio = 54 : 27 = 2 : 1.',
    ], [
      'Calculating the area of only one face: a cube has six faces.',
      'Saying larger organisms have a larger SA:V ratio: as size increases the ratio decreases, which is why they need exchange surfaces and transport systems.',
    ]],
  });

  add('borg', {
    'Cells, tissues, organs and systems': [0, [
      'Calling the stomach a tissue: it is an organ made of several tissues (muscular, glandular, epithelial).',
      'Getting the order wrong: cell → tissue → organ → organ system → organism.',
    ]],
    'The digestive system': [[
      'Describe the role of the small intestine in digestion. [3 marks]',
      '✓ Enzymes (from the pancreas and its own wall) complete digestion of food.',
      '✓ Soluble products (e.g. glucose, amino acids) are absorbed into the blood.',
      '✓ Villi give a large surface area, with a good blood supply and thin walls, for fast absorption.',
    ], 0],
    'Enzymes and the lock and key model': [[
      'Explain why an enzyme stops working at a high temperature. [3 marks]',
      '✓ The shape of the active site changes (the enzyme is denatured).',
      '✓ The substrate no longer fits the active site.',
      '✓ So no enzyme–substrate complexes can form and the reaction is not catalysed.',
    ], 0],
    'Digestive enzymes and bile': [[
      'Explain how bile helps the digestion of fats. [3 marks]',
      '✓ Bile is alkaline, so it neutralises stomach acid, giving the best pH for lipase in the small intestine.',
      '✓ Bile emulsifies fats into small droplets.',
      '✓ This increases the surface area for lipase to act on, so fat is digested faster.',
    ], 0],
    'Food tests': [[
      'Describe how to test a food sample for protein, including the positive result. [2 marks]',
      '✓ Add Biuret reagent to the food solution.',
      '✓ Colour changes from blue to purple/lilac if protein is present.',
    ], 0],
    'The heart': [[
      'Describe the path of blood through the heart from the vena cava to the aorta. [4 marks]',
      '✓ Vena cava → right atrium → (through a valve) right ventricle.',
      '✓ Right ventricle → pulmonary artery → lungs (to be oxygenated).',
      '✓ Pulmonary vein → left atrium → left ventricle.',
      '✓ Left ventricle → aorta → rest of the body.',
    ], 0],
    'Blood vessels': [0, [
      'Saying arteries carry oxygenated blood and veins deoxygenated: the pulmonary artery carries deoxygenated blood and the pulmonary vein oxygenated. Arteries carry blood away from the heart.',
      'Saying capillary walls are “one cell thick” as their only feature without linking it to a short diffusion distance.',
    ]],
    'Blood': [[
      'Explain how red blood cells are adapted to carry oxygen. [3 marks]',
      '✓ Contain haemoglobin, which binds to oxygen.',
      '✓ No nucleus, so more room for haemoglobin.',
      '✓ Biconcave disc shape gives a large surface area for oxygen to diffuse in.',
    ], 0],
    'Coronary heart disease': [[
      'Explain how a build-up of fatty material in the coronary arteries can cause a heart attack. [3 marks]',
      '✓ The coronary arteries narrow, reducing blood flow to the heart muscle.',
      '✓ Less oxygen reaches the heart muscle cells.',
      '✓ The muscle cannot respire (aerobically) enough, so cells are damaged or die.',
    ], [
      'Saying the blood inside the heart supplies its muscle: the heart muscle is supplied by the coronary arteries.',
      'Confusing CHD (blocked coronary arteries) with faulty valves (blood leaks backwards).',
    ]],
    'Treating heart disease': [[
      'Give one advantage and one disadvantage of using statins rather than a stent. [2 marks]',
      '✓ Advantage: no surgery needed / reduce blood cholesterol and slow fatty build-up.',
      '✓ Disadvantage: must be taken long-term / take time to work / possible side effects (e.g. liver problems).',
    ], [
      'Saying statins remove existing blockages: they lower blood cholesterol to slow further build-up.',
      'Forgetting the downsides of transplants: a donor is needed, and the patient must take immunosuppressants for life.',
    ]],
    'The lungs and gas exchange': [[
      'Explain how the alveoli are adapted for efficient gas exchange. [3 marks]',
      '✓ Very large surface area (millions of alveoli).',
      '✓ Thin walls (one cell thick) give a short diffusion distance.',
      '✓ Good blood supply (and ventilation) keeps a steep concentration gradient.',
    ], 0],
    'Health and risk factors': [[
      'A study shows a correlation between smoking and lung cancer. Explain why a correlation alone does not prove that smoking causes cancer. [2 marks]',
      '✓ Another factor could cause both / the link could be due to chance.',
      '✓ A causal mechanism must be shown (e.g. carcinogens in tobacco smoke damage DNA) for cause to be accepted.',
    ], [
      'Treating correlation as proof of cause.',
      'Forgetting that diseases interact: e.g. a weakened immune system makes infection more likely; viruses can trigger cancers.',
    ]],
    'Cancer': [[
      'Compare benign and malignant tumours. [3 marks]',
      '✓ Both are masses of cells formed by uncontrolled cell division.',
      '✓ Benign tumours stay in one place, often within a membrane, and do not invade other tissues.',
      '✓ Malignant tumours invade neighbouring tissues and spread in the blood to form secondary tumours.',
    ], [
      'Saying benign tumours are always harmless: they can still press on organs (e.g. in the brain).',
      'Saying cancer is caused by “bacteria”: it is caused by changes (mutations) in cells leading to uncontrolled growth.',
    ]],
    'Plant tissues and organs': [[
      'Name two plant tissues in a leaf and describe the function of each. [4 marks]',
      '✓ Palisade mesophyll: where most photosynthesis happens (many chloroplasts).',
      '✓ Spongy mesophyll: air spaces allow gases to diffuse.',
      '✓ (Or) xylem / phloem: transport water and minerals / dissolved sugars.',
      '✓ (Or) epidermis: covers the leaf; guard cells control the stomata.',
    ], [
      'Calling a leaf a tissue: the leaf is an organ; palisade mesophyll is a tissue.',
      'Saying the waxy cuticle is a layer of cells: it is a waterproof layer on top of the epidermis.',
    ]],
    'Transpiration and translocation': [[
      'Compare transport in xylem and phloem. [4 marks]',
      '✓ Xylem carries water and mineral ions; phloem carries dissolved sugars (sucrose).',
      '✓ Xylem flow is one way, up from the roots; phloem flow is in both directions.',
      '✓ Xylem is made of dead cells (hollow tubes strengthened with lignin).',
      '✓ Phloem is living cells, with pores in the end walls (sieve plates).',
    ], 0],
    'Factors affecting transpiration': [0, [
      'Saying a potometer measures transpiration directly: it measures water uptake, which is close to (but not exactly) water lost.',
      'Saying humidity increases transpiration: higher humidity reduces the concentration gradient, so transpiration slows.',
    ]],
  });

  add('binf', {
    'Communicable diseases': [[
      'Describe three ways communicable diseases can be spread, with an example of each. [3 marks]',
      '✓ By air (droplets), e.g. measles / influenza.',
      '✓ By direct contact, e.g. tobacco mosaic virus between plants / HIV by sexual contact.',
      '✓ By water / food, e.g. Salmonella in food; or by vectors, e.g. mosquitoes and malaria.',
    ], 0],
    'Viral diseases': [[
      'Explain why measles is serious and how its spread is prevented. [3 marks]',
      '✓ Measles can be fatal if complications arise (e.g. brain inflammation).',
      '✓ It is spread by droplets from sneezes and coughs.',
      '✓ Spread is prevented by vaccinating young children (there is no treatment).',
    ], [
      'Saying antibiotics treat viral diseases: antibiotics only kill bacteria.',
      'Saying viruses produce toxins: bacteria do; viruses damage cells by reproducing inside them and bursting them.',
    ]],
    'Non-specific defences': [[
      'Describe how the trachea and bronchi help defend the body against pathogens. [2 marks]',
      '✓ They are lined with cells that produce mucus to trap pathogens.',
      '✓ Cilia move (waft) the mucus up to the throat, where it is swallowed.',
    ], [
      'Saying the stomach acid “dissolves” pathogens: hydrochloric acid kills them.',
      'Confusing non-specific defences (skin, nose, trachea, stomach) with the immune system (white blood cells).',
    ]],
    'The immune system': [[
      'Describe three ways white blood cells defend the body. [3 marks]',
      '✓ Phagocytosis: engulfing and digesting pathogens.',
      '✓ Producing antibodies, which bind to specific antigens on pathogens.',
      '✓ Producing antitoxins, which neutralise toxins.',
    ], 0],
    'Vaccination': [[
      'Explain how vaccination prevents illness. [4 marks]',
      '✓ A small quantity of dead or inactive pathogen (with its antigens) is injected.',
      '✓ White blood cells produce specific antibodies (and memory cells are made).',
      '✓ If the live pathogen enters later, antibodies are produced rapidly and in large amounts.',
      '✓ So the pathogen is destroyed before it can cause illness.',
    ], [
      'Saying the vaccine contains antibodies: it contains antigens (dead or inactive pathogen); the body makes the antibodies.',
      'Forgetting herd immunity: if most people are vaccinated, the spread of the pathogen is greatly reduced.',
    ]],
    'Antibiotics and painkillers': [[
      'Explain why doctors do not prescribe antibiotics for a cold. [2 marks]',
      '✓ Colds are caused by viruses.',
      '✓ Antibiotics kill bacteria and have no effect on viruses (viruses live inside cells, so are hard to kill without damaging tissue).',
    ], 0],
    'Discovering and developing drugs': [[
      'Describe the stages of testing a new drug. [4 marks]',
      '✓ Preclinical testing on cells, tissues and live animals for toxicity, efficacy and dose.',
      '✓ Clinical trials: very low doses on healthy volunteers first, to check safety.',
      '✓ Then trials on patients to find the optimum dose.',
      '✓ Double-blind trials with a placebo; results peer reviewed before publication.',
    ], [
      'Saying “blind” means the volunteers cannot see: it means they do not know which group they are in; in a double-blind trial the doctors do not know either.',
      'Saying a placebo “contains a small dose”: it contains no drug.',
    ]],
    'Making monoclonal antibodies': [[
      'Describe how monoclonal antibodies are produced. [4 marks]',
      '✓ A mouse is injected with an antigen; its lymphocytes produce the specific antibody.',
      '✓ Lymphocytes are combined with tumour (myeloma) cells to make hybridoma cells.',
      '✓ The hybridoma divides rapidly and makes the antibody.',
      '✓ A single hybridoma cell is cloned and the antibody collected and purified.',
    ], [
      'Missing why a tumour cell is used: lymphocytes make antibodies but do not divide; tumour cells divide rapidly.',
      'Saying monoclonal antibodies can bind to any antigen: each binds to one specific antigen.',
    ]],
    'Uses of monoclonal antibodies': [[
      'Explain how monoclonal antibodies can be used to treat cancer. [3 marks]',
      '✓ The antibody is specific to an antigen on cancer cells.',
      '✓ It can carry a radioactive substance, toxic drug or chemical that stops cell growth.',
      '✓ So it delivers the treatment to cancer cells without harming other cells (much).',
    ], [
      'Writing “monoclonal antibodies kill cancer cells” without saying how (they carry a drug, or trigger the immune system).',
      'Forgetting the downside: they have more side effects than first expected.',
    ]],
    'Detecting and identifying plant disease': [0, [
      'Confusing nitrate deficiency (stunted growth) with magnesium deficiency (chlorosis, yellow leaves).',
      'Naming only symptoms in “how could you identify a disease”: also give methods (gardening manual / website, lab tests, monoclonal antibody test kits).',
    ]],
  });

  add('bbio', {
    'Photosynthesis': [[
      'Write the word equation for photosynthesis and explain why it is endothermic. [3 marks]',
      '✓ carbon dioxide + water → glucose + oxygen (light needed).',
      '✓ Energy is transferred from the environment (light) to the chloroplasts.',
      '✓ So it is an endothermic reaction.',
    ], 0],
    'Rate of photosynthesis': [[
      'Explain why increasing light intensity beyond a certain point does not increase the rate of photosynthesis. [2 marks]',
      '✓ Another factor becomes limiting.',
      '✓ e.g. carbon dioxide concentration or temperature (or the amount of chlorophyll).',
    ], 0],
    'Inverse square law and light': [0, [
      'Halving instead of quartering: doubling the distance makes the light intensity one quarter (1/d²).',
      'Forgetting a lamp also heats the plant: use a heat shield (glass block / water) to control temperature.',
    ]],
    'Uses of glucose in plants': [0, [
      'Saying plants store glucose: they store it as insoluble starch, which does not affect osmosis.',
      'Forgetting nitrate ions are needed with glucose to make amino acids (and so proteins).',
    ]],
    'Aerobic respiration': [[
      'Compare aerobic and anaerobic respiration in muscles. [3 marks]',
      '✓ Aerobic uses oxygen; anaerobic does not.',
      '✓ Aerobic produces carbon dioxide and water; anaerobic produces lactic acid.',
      '✓ Aerobic transfers much more energy per glucose molecule.',
    ], 0],
    'Response to exercise': [[
      'Explain why breathing rate stays high for a while after exercise. [3 marks]',
      '✓ Muscles respired anaerobically, creating an oxygen debt.',
      '✓ Lactic acid built up and must be removed.',
      '✓ Blood carries lactic acid to the liver, where it is converted back to glucose using oxygen.',
    ], [
      'Saying respiration “makes energy”: it releases or transfers energy.',
      'Saying lactic acid is broken down in the muscles: it is carried to the liver.',
    ]],
    'Metabolism': [[
      'Give three examples of metabolic reactions in the body. [3 marks]',
      '✓ Conversion of glucose to glycogen (or starch / cellulose in plants).',
      '✓ Forming lipids from glycerol and three fatty acids; forming proteins from amino acids.',
      '✓ Respiration; or breakdown of excess proteins to form urea.',
    ], [
      'Defining metabolism as “respiration only”: it is the sum of all the reactions in a cell or the body.',
      'Saying urea is made in the kidneys: it is made in the liver and removed by the kidneys.',
    ]],
  });

  add('bhom', {
    'What homeostasis is': [[
      'Define homeostasis and give two conditions it controls in the human body. [3 marks]',
      '✓ The regulation of internal conditions to maintain optimum conditions for function (in response to changes).',
      '✓ e.g. blood glucose concentration.',
      '✓ e.g. body temperature / water levels.',
    ], [
      'Saying homeostasis keeps conditions “the same”: it keeps them within narrow limits around an optimum.',
      'Forgetting why: to keep enzymes and cells working properly.',
    ]],
    'Control systems': [0, [
      'Mixing up receptors (detect the stimulus), coordination centres (process the information) and effectors (bring about the response).',
      'Saying effectors are only muscles: glands are effectors too.',
    ]],
    'Structure of the nervous system': [[
      'Describe the order of a response to a stimulus through the nervous system. [3 marks]',
      '✓ stimulus → receptor → sensory neurone.',
      '✓ → CNS (coordinator) → motor neurone.',
      '✓ → effector → response.',
    ], 0],
    'Reflex arcs': [[
      'Explain how information crosses a synapse. [3 marks]',
      '✓ An electrical impulse arrives at the end of the neurone.',
      '✓ A chemical (neurotransmitter) is released and diffuses across the gap.',
      '✓ It binds to receptors on the next neurone, starting a new impulse.',
    ], 0],
    'The brain': [[
      'Explain why it is difficult to treat brain damage and disorders. [3 marks]',
      '✓ The brain is complex and delicate, so surgery risks further damage.',
      '✓ It is hard to reach / protected by the skull.',
      '✓ It is hard to identify which part is responsible for a function, and drugs may not cross into the brain.',
    ], [
      'Mixing up the regions: cerebral cortex (memory, language, consciousness), cerebellum (coordination of muscles), medulla (unconscious actions like heart rate and breathing).',
      'Forgetting how scientists study the brain: damaged patients, electrical stimulation and MRI scans.',
    ]],
    'Focusing and eye defects': [[
      'Describe how the eye focuses on a near object. [3 marks]',
      '✓ The ciliary muscles contract.',
      '✓ The suspensory ligaments loosen (slacken).',
      '✓ The lens becomes thicker (more curved) and refracts light more strongly.',
    ], 0],
    'Controlling body temperature': [[
      'Explain how the body responds when its core temperature rises too high. [4 marks]',
      '✓ The thermoregulatory centre in the brain detects the change in blood temperature.',
      '✓ Sweat glands release more sweat, which evaporates and transfers energy from the skin.',
      '✓ Blood vessels supplying skin capillaries dilate (vasodilation).',
      '✓ More blood flows near the surface, so more energy is transferred to the surroundings.',
    ], 0],
    'The endocrine system': [0, [
      'Saying hormones travel along nerves: they are carried in the blood to a target organ.',
      'Saying hormonal responses are faster than nervous ones: they are slower but last longer.',
    ]],
    'Controlling blood glucose': [[
      'Describe how the body responds to a high blood glucose concentration after a meal. [3 marks]',
      '✓ The pancreas detects the rise and releases insulin into the blood.',
      '✓ Insulin causes glucose to move from the blood into cells.',
      '✓ In liver and muscle cells excess glucose is converted to glycogen for storage.',
    ], 0],
    'Diabetes': [[
      'Compare the causes and treatments of Type 1 and Type 2 diabetes. [4 marks]',
      '✓ Type 1: the pancreas produces too little insulin.',
      '✓ Type 1 is treated with insulin injections.',
      '✓ Type 2: body cells no longer respond to insulin.',
      '✓ Type 2 is treated with a carbohydrate-controlled diet and exercise; obesity is a risk factor.',
    ], [
      'Spelling or confusing glycogen, glucagon and glucose (only glucagon is a hormone).',
      'Saying Type 2 diabetics make no insulin: they make it but their cells do not respond.',
    ]],
    'Maintaining water balance': [[
      'Explain how ADH helps control the water content of the blood when a person is dehydrated. [4 marks]',
      '✓ The brain detects the blood is too concentrated.',
      '✓ The pituitary gland releases more ADH into the blood.',
      '✓ ADH makes the kidney tubules more permeable to water.',
      '✓ More water is reabsorbed into the blood, so a smaller volume of concentrated urine is produced.',
    ], [
      'Saying the kidney “filters out glucose”: glucose is filtered but all of it is reabsorbed.',
      'Getting ADH backwards: more ADH means less, more concentrated urine.',
    ]],
    'Kidney failure': [[
      'Evaluate kidney transplants compared with dialysis. [4 marks]',
      '✓ Transplant: a long-term cure with fewer restrictions on diet or time.',
      '✓ Transplant: risk of rejection; the patient needs immunosuppressant drugs; donor kidneys are in short supply.',
      '✓ Dialysis: available while waiting, but needs several sessions a week and is expensive over time.',
      '✓ Conclusion: a transplant is better long-term if a matching donor is found.',
    ], [
      'Saying dialysis fluid contains no glucose: it has the same glucose concentration as normal blood, so glucose is not lost.',
      'Forgetting the partially permeable membrane in dialysis: urea diffuses out into the fluid.',
    ]],
    'Adrenaline and thyroxine': [0, [
      'Mixing up the glands: adrenaline from the adrenal glands; thyroxine from the thyroid.',
      'Saying adrenaline speeds up digestion: it increases heart rate and delivery of oxygen and glucose to the brain and muscles, preparing for “fight or flight”.',
    ]],
    'Hormones in human reproduction': [[
      'Name the hormone that causes the main changes in boys at puberty and where it is made. [2 marks]',
      '✓ Testosterone.',
      '✓ Made in the testes (it also stimulates sperm production).',
    ], 0],
    'The menstrual cycle': [[
      'Describe the roles of FSH and LH in the menstrual cycle. [3 marks]',
      '✓ FSH (from the pituitary) causes an egg to mature in the ovary.',
      '✓ FSH also stimulates the ovaries to produce oestrogen.',
      '✓ LH stimulates the release of the egg (ovulation) around day 14.',
    ], [
      'Saying the ovaries release FSH or LH: both come from the pituitary gland.',
      'Mixing up oestrogen (builds up the uterus lining, inhibits FSH) and progesterone (maintains the lining, inhibits FSH and LH).',
    ]],
    'Contraception': [[
      'Compare hormonal and non-hormonal methods of contraception. [4 marks]',
      '✓ Hormonal (e.g. the pill, implant) inhibits FSH so eggs do not mature / are not released.',
      '✓ Hormonal methods are more effective but can have side effects.',
      '✓ Barrier methods (condoms, diaphragm) stop sperm reaching the egg.',
      '✓ Condoms also protect against sexually transmitted infections.',
    ], [
      'Saying the pill “kills sperm”: spermicidal agents do; the pill contains oestrogen/progesterone to stop eggs maturing.',
      'Forgetting that only condoms protect against STIs.',
    ]],
    'Treating infertility': [0, [
      'Mixing up the order of IVF: FSH and LH to mature several eggs → eggs collected → fertilised in the lab → embryos grow → one or two inserted into the uterus.',
      'Ignoring the issues: low success rate, emotional and physical stress, multiple births risk.',
    ]],
    'Negative feedback': [0, [
      'Describing a response without the “reversal”: negative feedback means a change triggers a response that brings the level back towards normal.',
      'Saying thyroxine stimulates TSH: high thyroxine inhibits TSH release from the pituitary.',
    ]],
    'Phototropism and gravitropism': [[
      'Explain why a plant shoot grows towards light. [3 marks]',
      '✓ Auxin moves to the shaded side of the shoot.',
      '✓ In shoots, auxin causes cells to elongate (grow) more.',
      '✓ So the shaded side grows faster and the shoot bends towards the light.',
    ], 0],
    'Uses of plant hormones': [0, [
      'Mixing up the hormones: auxins (weedkillers, rooting powder), ethene (ripening fruit), gibberellins (seed germination, flowering, bigger fruit).',
      'Saying selective weedkillers kill all plants: they affect broad-leaved weeds, not narrow-leaved crops like wheat.',
    ]],
  });

  add('binh', {
    'Sexual and asexual reproduction': [[
      'Compare sexual and asexual reproduction. [4 marks]',
      '✓ Sexual involves two parents and the fusion of gametes; asexual involves one parent and no fusion.',
      '✓ Sexual uses meiosis to make gametes; asexual uses mitosis.',
      '✓ Sexual produces variation in the offspring.',
      '✓ Asexual produces genetically identical offspring (clones).',
    ], 0],
    'Meiosis': [[
      'Describe what happens during meiosis. [4 marks]',
      '✓ Copies of the genetic information are made.',
      '✓ The cell divides twice to form four gametes.',
      '✓ Each gamete has a single set of chromosomes (half the normal number).',
      '✓ All gametes are genetically different from each other.',
    ], 0],
    'Advantages of each type': [0, [
      'Saying asexual reproduction gives more variation: it gives none (apart from mutations).',
      'Not linking variation to survival: variation means some individuals may survive if the environment changes, so natural selection can act.',
    ]],
    'DNA structure': [0, [
      'Saying DNA is a protein: it is a polymer made of nucleotides, forming a double helix.',
      'Pairing the bases wrongly: A pairs with T and C pairs with G.',
    ]],
    'Protein synthesis': [0, [
      'Saying the ribosome reads one base at a time: each amino acid is coded by a sequence of three bases.',
      'Forgetting that a protein folds into a specific shape, which lets it do its job (e.g. an enzyme’s active site).',
    ]],
    'Mutations': [0, [
      'Saying all mutations are harmful: most have no effect; a few are harmful or, rarely, beneficial.',
      'Missing the chain of effect: change in bases → different amino acid sequence → protein folds differently → shape changes, e.g. active site no longer fits.',
    ]],
    'Genetic inheritance': [[
      'Two parents are both heterozygous (Bb) for a characteristic. Use a Punnett square to find the probability that a child is homozygous recessive. [3 marks]',
      '✓ Gametes: B and b from each parent.',
      '✓ Offspring: BB, Bb, Bb, bb.',
      '✓ Probability of bb = 1 in 4 (0.25 / 25%).',
    ], 0],
    'Inherited disorders': [[
      'A couple are both carriers of cystic fibrosis. Explain why they might choose to have embryo screening. [3 marks]',
      '✓ Cystic fibrosis is caused by a recessive allele; each child has a 1 in 4 chance of having it.',
      '✓ Embryo screening (with IVF) can identify embryos with the disorder.',
      '✓ So only embryos without it are implanted (though screening is expensive and raises ethical issues).',
    ], [
      'Saying polydactyly is recessive: it is caused by a dominant allele; cystic fibrosis is recessive.',
      'Saying carriers have the disorder: a carrier has one recessive allele and shows no symptoms.',
    ]],
    'Sex determination': [0, [
      'Saying the mother decides the sex of a baby: eggs all carry X; the sperm carries X or Y.',
      'Forgetting the probability is always 50% for each pregnancy, whatever the previous children were.',
    ]],
    'Variation': [0, [
      'Saying all variation is genetic: it can be genetic, environmental, or (most often) both.',
      'Forgetting that new variants come from mutations, which happen continuously.',
    ]],
    'Evolution by natural selection': [[
      'Explain how bacteria become resistant to an antibiotic. [4 marks]',
      '✓ A random mutation gives some bacteria resistance.',
      '✓ When the antibiotic is used, non-resistant bacteria are killed.',
      '✓ Resistant bacteria survive and reproduce.',
      '✓ They pass on the resistance allele, so the resistant population grows.',
    ], 0],
    'Genetic engineering': [[
      'Describe how bacteria can be genetically engineered to produce human insulin. [4 marks]',
      '✓ The insulin gene is cut from human DNA using restriction enzymes.',
      '✓ A plasmid is cut with the same enzyme.',
      '✓ The gene is joined into the plasmid using ligase.',
      '✓ The plasmid (vector) is inserted into bacteria, which multiply and make insulin.',
    ], [
      'Saying the gene is put into the bacterium’s nucleus: bacteria have no nucleus; it goes into a plasmid.',
      'Giving only benefits when asked to evaluate GM crops: include concerns (effect on wild flowers and insects, unknown long-term effects of eating them).',
    ]],
    'Cloning': [[
      'Describe the stages of adult cell cloning. [4 marks]',
      '✓ The nucleus is removed from an unfertilised egg cell.',
      '✓ The nucleus from an adult body cell (e.g. skin cell) is inserted into the egg.',
      '✓ An electric shock stimulates the egg to divide to form an embryo.',
      '✓ The embryo is inserted into the womb of an adult female.',
    ], [
      'Confusing embryo transplants (splitting an early embryo) with adult cell cloning (Dolly the sheep).',
      'Forgetting that clones are identical to the nucleus donor, not the egg donor or surrogate.',
    ]],
    'Darwin and Wallace': [[
      'Give reasons why Darwin’s theory of evolution was only gradually accepted. [3 marks]',
      '✓ It challenged the idea that God made all living things.',
      '✓ There was not enough evidence at the time.',
      '✓ The mechanism of inheritance and variation (genes) was not known until 50 years later.',
    ], [
      'Writing about Lamarck as if he were right: acquired characteristics (e.g. stretched necks) are not inherited.',
      'Leaving Wallace out: he independently proposed natural selection and worked on warning colouration and speciation.',
    ]],
    'Speciation': [[
      'Explain how two populations of one species can become two separate species. [4 marks]',
      '✓ The populations are isolated (e.g. by a geographical barrier).',
      '✓ There is genetic variation in each population, and conditions differ.',
      '✓ Natural selection favours different alleles in each population.',
      '✓ Eventually they can no longer interbreed to produce fertile offspring.',
    ], 0],
    'Understanding of genetics': [0, [
      'Saying Mendel discovered genes: he described “units” of inheritance; genes and DNA were discovered much later.',
      'Forgetting why his work was ignored: he died before it was recognised and nobody knew of chromosomes.',
    ]],
    'Fossils': [0, [
      'Naming only one way fossils form: from hard parts that do not decay, from parts that did not decay because conditions were wrong (no oxygen, too cold, too acidic), or from preserved traces (footprints, burrows).',
      'Forgetting why the record is incomplete: soft-bodied early life rarely fossilised, and many fossils were destroyed by geological activity.',
    ]],
    'Extinction': [0, [
      'Giving only one cause: new predators, new diseases, more successful competitors, catastrophic events (volcanoes, asteroids) or environmental change.',
      'Saying species become extinct “because they don’t adapt”: individuals cannot adapt; the population cannot evolve fast enough.',
    ]],
    'Classification': [[
      'Explain why the three-domain system replaced the five-kingdom system. [2 marks]',
      '✓ Chemical analysis (of RNA / DNA) showed some organisms (e.g. archaea) were very different from bacteria.',
      '✓ So Woese divided life into archaea, bacteria and eukaryota.',
    ], [
      'Writing binomial names wrongly: genus with a capital, species lower case, e.g. Homo sapiens.',
      'Forgetting the order: kingdom, phylum, class, order, family, genus, species.',
    ]],
  });

  add('beco', {
    'Communities': [[
      'Explain why removing one species from a community can affect many others. [2 marks]',
      '✓ Species in a community are interdependent (food, pollination, shelter).',
      '✓ Losing one changes the numbers of its predators, prey or competitors, so the community may become unstable.',
    ], [
      'Mixing up population (one species in a habitat) and community (all the populations in a habitat).',
      'Saying a stable community never changes: species numbers stay roughly constant over time.',
    ]],
    'Abiotic factors': [0, [
      'Mixing up abiotic (non-living: light, temperature, moisture, pH, wind, CO₂, oxygen in water, mineral ions) and biotic factors.',
      'Naming a factor without linking it to the organism, e.g. “low light reduces photosynthesis, so less plant growth”.',
    ]],
    'Biotic factors': [[
      'Suggest two biotic factors that could cause the population of a species to fall. [2 marks]',
      '✓ A new predator / a new pathogen (disease).',
      '✓ Less food available / a new competitor that outcompetes it.',
    ], [
      'Listing abiotic factors (e.g. temperature) when biotic ones are asked for.',
    ]],
    'Adaptations': [0, [
      'Mixing up the three types: structural (body shape), behavioural (migration) and functional (body processes, e.g. reduced urine in desert animals).',
      'Naming an adaptation without explaining how it helps survival.',
    ]],
    'Food chains': [0, [
      'Drawing arrows the wrong way: they show the direction energy/biomass flows (towards the eater).',
      'Forgetting the producer is usually a green plant or alga that makes glucose by photosynthesis.',
    ]],
    'The carbon cycle': [0, [
      'Saying decomposers “eat” carbon: they respire, releasing carbon dioxide into the air.',
      'Missing combustion of fossil fuels as a route returning carbon to the atmosphere.',
    ]],
    'The water cycle': [[
      'Describe how water moves from the sea to the land. [3 marks]',
      '✓ Water evaporates from the sea.',
      '✓ Water vapour cools and condenses to form clouds.',
      '✓ It falls as precipitation (rain) on the land, providing fresh water.',
    ], 0],
    'Decomposition': [0, [
      'Saying decay is fastest at very high temperatures: the enzymes of decomposers denature; it is fastest when warm, moist and with oxygen.',
      'Forgetting the gas: anaerobic decay produces methane (biogas).',
    ]],
    'Impact of environmental change': [0, [
      'Describing a change without the effect on distribution (where species live).',
      'Forgetting changes can be seasonal, geographic or caused by humans.',
    ]],
    'Biodiversity': [0, [
      'Defining biodiversity as “lots of animals”: it is the variety of all the different species on Earth or in an ecosystem.',
      'Missing why it matters: high biodiversity makes ecosystems more stable and less dependent on one species.',
    ]],
    'Waste management and pollution': [[
      'Describe how water can be polluted by human activity. [3 marks]',
      '✓ Sewage.',
      '✓ Fertiliser run-off from farms.',
      '✓ Toxic chemicals (e.g. from industry).',
    ], [
      'Just listing pollutants without effects: pollution kills plants and animals, so reduces biodiversity.',
      'Forgetting land pollution (landfill and toxic chemicals) and air pollution (smoke, acidic gases → acid rain).',
    ]],
    'Land use and deforestation': [0, [
      'Forgetting peat bogs: draining them for compost releases carbon dioxide (they are carbon stores).',
      'Giving only one reason for deforestation: cattle, rice fields, biofuel crops.',
    ]],
    'Global warming': [[
      'Describe two biological consequences of global warming. [2 marks]',
      '✓ Loss of habitat (e.g. from rising sea levels / flooding).',
      '✓ Changes in species distribution / changes in migration patterns / reduced biodiversity.',
    ], 0],
    'Maintaining biodiversity': [[
      'Describe three ways humans are reducing the negative effects of their activity on biodiversity. [3 marks]',
      '✓ Breeding programmes for endangered species.',
      '✓ Protecting and regenerating rare habitats; reintroducing field margins and hedgerows.',
      '✓ Reducing deforestation and carbon dioxide emissions; recycling instead of landfill.',
    ], [
      'Ignoring the conflicts: protecting biodiversity can cost money, jobs or food production.',
    ]],
    'Trophic levels': [[
      'Describe trophic level 2 and the role of decomposers. [2 marks]',
      '✓ Level 2 is primary consumers: herbivores that eat plants or algae.',
      '✓ Decomposers break down dead plant and animal matter by secreting enzymes and absorbing the small soluble products.',
    ], 0],
    'Pyramids of biomass': [0, [
      'Drawing the pyramid by number of organisms: a pyramid of biomass is drawn to scale using the mass of living material at each level.',
      'Forgetting the producer is always at the bottom.',
    ]],
    'Transfer of biomass': [0, [
      'Forgetting the units in efficiency: efficiency = biomass transferred ÷ biomass available × 100 (a percentage).',
      'Giving only one reason for loss: not all eaten, some egested (faeces), lost as waste (urea, CO₂, water), and used in respiration.',
    ]],
    'Food security': [0, [
      'Listing threats without explaining them: rising population, changing diets, new pests and pathogens, climate change, cost of farming, conflict.',
    ]],
    'Farming techniques': [0, [
      'Only giving benefits of intensive farming: include ethical concerns about animal welfare.',
      'Missing the reason it works: limiting movement and keeping animals warm reduces energy lost in respiration, so more goes into biomass.',
    ]],
    'Sustainable fisheries': [0, [
      'Saying net size “catches fewer fish” without the reason: larger holes let young fish escape to breed.',
      'Forgetting fishing quotas, which limit the number of fish caught.',
    ]],
    'Biotechnology and food': [0, [
      'Mixing up mycoprotein (from the fungus Fusarium, grown in fermenters on glucose syrup) with GM crops.',
      'Forgetting GM examples: golden rice (more vitamin A) and bacteria making human insulin.',
    ]],
  });

  add('brp', {
    'Microscopy': [[
      'A cell is 25 mm across in a drawing with a magnification of ×500. Calculate the real size in µm. [2 marks]',
      '✓ Real size = image size ÷ magnification = 25 ÷ 500 = 0.05 mm.',
      '✓ = 50 µm.',
    ], 0],
    'Microbiology: antibiotics': [[
      'A clear zone around an antibiotic disc has a diameter of 14 mm. Calculate its area. [2 marks]',
      '✓ r = 7 mm; area = πr² = 3.14 × 7².',
      '✓ = 154 mm² (153.9).',
    ], 0],
    'Osmosis': [[
      'Explain why calculating the percentage change in mass is better than using the change in mass. [2 marks]',
      '✓ The potato cylinders had different starting masses.',
      '✓ Percentage change allows a fair comparison between them.',
    ], 0],
    'Food tests practical': [[
      'Describe how to test a sample for reducing sugars, including the positive result. [3 marks]',
      '✓ Add Benedict’s reagent to the food solution.',
      '✓ Heat in a water bath (about 75 °C) for a few minutes.',
      '✓ Colour changes from blue to green, yellow or brick red depending on the amount of sugar.',
    ], 0],
    'Enzymes: effect of pH': [[
      'Explain why iodine is sampled every 30 seconds in the amylase and pH practical. [2 marks]',
      '✓ Iodine turns blue-black when starch is present.',
      '✓ The time when it stays orange shows all the starch has been broken down, so the rate can be compared at each pH.',
    ], 0],
    'Photosynthesis: light intensity': [[
      'Give two variables that must be controlled when investigating light intensity with pondweed. [2 marks]',
      '✓ Temperature (e.g. use a water bath or heat shield).',
      '✓ Carbon dioxide concentration (same amount of sodium hydrogencarbonate) / same pondweed / same time.',
    ], 0],
    'Reaction time': [[
      'Explain why the ruler-drop test should be repeated several times. [2 marks]',
      '✓ To identify anomalous results / reduce the effect of random errors.',
      '✓ So a more accurate mean can be calculated.',
    ], 0],
    'Plant responses': [[
      'Describe how to show that light affects the direction of growth of shoots. [3 marks]',
      '✓ Grow seedlings (cress) in dishes with light from one side only, and a control in all-round light or dark.',
      '✓ Keep other variables the same (water, temperature, type of seed).',
      '✓ After a few days, observe / measure the angle or length of growth.',
    ], 0],
    'Field investigations': [[
      'Describe how to estimate the population of daisies in a field using quadrats. [4 marks]',
      '✓ Place quadrats at random (e.g. using random-number coordinates).',
      '✓ Count the daisies in each quadrat and repeat many times.',
      '✓ Calculate the mean number per quadrat (per m²).',
      '✓ Multiply by the total area of the field.',
    ], 0],
    'Decay': [[
      'Explain why milk with lipase added decreases in pH as it decays. [2 marks]',
      '✓ Lipase breaks down fat (lipids) into fatty acids and glycerol.',
      '✓ The fatty acids lower the pH.',
    ], 0],
  });

  add('bsk', {
    'Command words': [[
      'What is the difference between “describe” and “explain” in a Biology question? [2 marks]',
      '✓ Describe: say what happens / give the features (no reasons needed).',
      '✓ Explain: give reasons, saying why or how it happens (use “because” / “so”).',
    ], 0],
    'Six-mark answers': [0, [
      'Writing a list of facts with no linking: marks need a logical sequence with reasons.',
      'Answering only one side when asked to evaluate or compare: cover both and give a conclusion.',
    ]],
    'Maths skills': [0, [
      'Rounding too early: keep full values until the final answer, then give suitable significant figures.',
      'Forgetting to convert units (mm → µm × 1000) before using a formula.',
    ]],
    'Working scientifically': [[
      'Explain the difference between repeatable and reproducible results. [2 marks]',
      '✓ Repeatable: the same person using the same method and equipment gets similar results.',
      '✓ Reproducible: a different person, or a different method or equipment, gets similar results.',
    ], 0],
  });
})();
