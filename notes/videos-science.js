/* Orbit: YouTube video links for Biology, Chemistry and Physics (AQA GCSE 8461 / 8462 / 8463, Higher tier).
   app.js asks window.ORBIT_VIDEO for a link and shows a "Video" button (TV icon) that opens it in a new tab.
     - Each topic gets a topic overview from Science Shorts.
     - Each subtopic gets the matching Freesciencelessons lesson.
   Both channels follow the AQA specification.

   How a link is made:
     1. If IDS has an exact YouTube video id for it, the button opens that video.
     2. Otherwise it opens a YouTube search for that channel and the topic, so the right lesson is the top result.
   To pin an exact video, copy the 11 characters after "watch?v=" in its address and add a line to IDS, e.g.
       'bcell|Osmosis': 'xxxxxxxxxxx',      (a subtopic: topic id | subtopic name)
       'bcell': 'xxxxxxxxxxx',              (a topic overview: topic id on its own)
   Exam skills and the Physics equations topic have no videos: they aren't spec topics. */
(function () {
  const SUBJ = { bio: 'Biology', chem: 'Chemistry', phys: 'Physics' };
  const SKIP = new Set(['bsk', 'csk', 'fsk', 'feq']);
  const PRACTICALS = new Set(['brp', 'crp', 'frp']);

  /* Exact video ids (see above). */
  const IDS = {};

  /* Search words for subtopics whose names in Orbit are too vague, or worded differently from the lesson title */
  const Q = {
    'bcell|Microscopy and magnification': 'microscopy magnification',
    'bbio|Inverse square law and light': 'inverse square law photosynthesis',
    'bbio|Response to exercise': 'exercise response',
    'bhom|What homeostasis is': 'homeostasis',
    'bhom|Control systems': 'homeostasis control systems',
    'bhom|Focusing and eye defects': 'eye accommodation defects',
    'bhom|Negative feedback': 'negative feedback adrenaline thyroxine',
    'binh|Advantages of each type': 'advantages sexual asexual reproduction',
    'binh|Understanding of genetics': 'Mendel genetics',
    'binh|Variation': 'variation',
    'beco|Communities': 'ecosystems communities',
    'beco|Sampling organisms': 'quadrats sampling',
    'beco|Biotechnology and food': 'mycoprotein biotechnology',
    'brp|Microbiology: antibiotics': 'microbiology antibiotics',
    'brp|Food tests practical': 'food tests',
    'brp|Enzymes: effect of pH': 'enzymes pH',
    'brp|Photosynthesis: light intensity': 'photosynthesis light intensity',
    'brp|Plant responses': 'plant responses light',
    'brp|Field investigations': 'quadrats field investigation',
    'catom|Group 0': 'noble gases group 0',
    'catom|Group 1': 'alkali metals group 1',
    'catom|Group 7': 'halogens group 7',
    'cquant|Apparent mass changes': 'mass changes conservation of mass',
    'cquant|Uncertainty': 'uncertainty',
    'cquant|Masses from equations': 'reacting masses',
    'cquant|Balancing using moles': 'balancing equations using moles',
    'cquant|Concentration in mol/dm³': 'concentration moles',
    'cchange|Metal oxides': 'oxidation reduction metal oxides',
    'cchange|Half equations': 'half equations electrolysis',
    'crate|Calculating rates': 'rate of reaction calculating',
    'crate|Changing concentration': 'equilibrium concentration',
    'crate|Changing temperature': 'equilibrium temperature',
    'crate|Changing pressure': 'equilibrium pressure',
    'canal|Metal hydroxides': 'metal hydroxides precipitate',
    'canal|Testing for negative ions': 'tests for anions',
    'canal|Instrumental methods': 'flame emission spectroscopy instrumental methods',
    'catmo|Today’s atmosphere': 'atmosphere',
    'catmo|How oxygen increased': 'atmosphere oxygen increased',
    'catmo|How carbon dioxide decreased': 'atmosphere carbon dioxide decreased',
    'cres|Using the Earth’s resources': 'sustainable development',
    'cres|Reducing the use of resources': 'recycling reducing use of resources',
    'cres|Alloys as useful materials': 'alloys',
    'crp|Chromatography practical': 'chromatography',
    'crp|Temperature changes': 'temperature changes',
    'fen|Reducing wasted energy': 'reducing unwanted energy transfers',
    'fen|Trends in energy use': 'energy resources',
    'felec|I–V characteristics': 'IV characteristics',
    'felec|Energy transfers in appliances': 'energy transfers appliances',
    'felec|Static charge': 'static electricity',
    'fpart|Increasing the pressure of a gas': 'increasing pressure of a gas work done',
    'fatom|Structure of the atom': 'structure of the atom',
    'fatom|Development of the model': 'development of the atomic model',
    'fforce|Upthrust and atmospheric pressure': 'upthrust atmospheric pressure',
    'fwave|Properties of waves': 'wave properties',
    'fwave|Radio waves and circuits': 'radio waves',
    'fwave|Visible light and colour': 'visible light colour',
    'fmag|Poles and fields': 'magnets magnetic fields',
    'fmag|Fleming’s left-hand rule': 'motor effect Fleming left hand rule',
    'frp|Specific heat capacity practical': 'specific heat capacity',
    'frp|I–V characteristics practical': 'IV characteristics',
    'frp|Density practical': 'density',
    'frp|Waves': 'waves ripple tank',
    'frp|Light': 'light reflection refraction',
    'frp|Radiation and absorption': 'infrared radiation absorption'
  };

  const tidy = x => String(x).replace(/[’‘]/g, "'").replace(/[–—]/g, ' ').replace(/\(HT\)/g, '').replace(/\s+/g, ' ').trim();
  const watch = id => 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
  const search = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(tidy(q)).replace(/%20/g, '+');

  /* Topic overview (Science Shorts). t = a topic from app.js. Returns { url, title } or null. */
  function topic(t) {
    const subj = t && t.def && SUBJ[t.def.id];
    if (!subj || SKIP.has(t.id)) return null;
    if (IDS[t.id]) return { url: watch(IDS[t.id]), title: `${t.name}: topic overview on YouTube (Science Shorts)` };
    const what = PRACTICALS.has(t.id) ? 'required practicals' : t.name;
    return { url: search(`Science Shorts AQA GCSE ${subj} ${what}`), title: `${t.name}: topic overview on YouTube (Science Shorts)` };
  }
  /* Subtopic lesson (Freesciencelessons). s = a subtopic from app.js. */
  function sub(s) {
    const t = s && s.topic, subj = t && t.def && SUBJ[t.def.id];
    if (!subj || SKIP.has(t.id)) return null;
    const k = t.id + '|' + s.name;
    if (IDS[k]) return { url: watch(IDS[k]), title: `${s.name}: lesson on YouTube (Freesciencelessons)` };
    const what = (PRACTICALS.has(t.id) ? 'required practical ' : '') + (Q[k] || s.name);
    return { url: search(`Freesciencelessons GCSE ${subj} ${what}`), title: `${s.name}: lesson on YouTube (Freesciencelessons)` };
  }
  window.ORBIT_VIDEO = { topic, sub };
})();
