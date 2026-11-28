/* The Orchard: Spanish verb engine.
   Conjugates every verb in SP_VERBS in every tense the GCSE needs, from rules
   plus a small table of irregular forms. Used by the Tenses drill and the
   Verbs tab. window.spConj(verb, tense) → six forms (yo … ellos). */
(function () {
  "use strict";
  const PERSONS = [
    { es: "yo", en: "I" }, { es: "tú", en: "you" }, { es: "él / ella / usted", en: "he / she / you (formal)" },
    { es: "nosotros", en: "we" }, { es: "vosotros", en: "you all" }, { es: "ellos / ellas / ustedes", en: "they / you all (formal)" }
  ];
  const REFL = ["me", "te", "se", "nos", "os", "se"];

  /* Verbs. t: e = stem change e→ie, o = o→ue, i = e→i, u = u→ue (jugar).
     yo: irregular present yo form. pret: strong preterite stem. fut: irregular future stem.
     pp: irregular past participle. ger: irregular gerund. Full irregular tenses in FULL below. */
  const SP_VERBS = [
    // Irregular
    { v: "ser", en: "to be (permanent)", g: "irr" },
    { v: "estar", en: "to be (temporary, location)", g: "irr" },
    { v: "ir", en: "to go", g: "irr", ger: "yendo" },
    { v: "tener", en: "to have", g: "irr", t: "e", yo: "tengo", pret: "tuv", fut: "tendr" },
    { v: "hacer", en: "to do / to make", g: "irr", yo: "hago", pret: "hic", fut: "har", pp: "hecho" },
    { v: "poder", en: "to be able to / can", g: "irr", t: "o", pret: "pud", fut: "podr", ger: "pudiendo" },
    { v: "querer", en: "to want / to love", g: "irr", t: "e", pret: "quis", fut: "querr" },
    { v: "decir", en: "to say / to tell", g: "irr", t: "i", yo: "digo", pret: "dij", fut: "dir", pp: "dicho", ger: "diciendo" },
    { v: "venir", en: "to come", g: "irr", t: "e", yo: "vengo", pret: "vin", fut: "vendr", ger: "viniendo" },
    { v: "poner", en: "to put", g: "irr", yo: "pongo", pret: "pus", fut: "pondr", pp: "puesto" },
    { v: "salir", en: "to go out / to leave", g: "irr", yo: "salgo", fut: "saldr" },
    { v: "saber", en: "to know (facts, how to)", g: "irr", yo: "sé", pret: "sup", fut: "sabr" },
    { v: "conocer", en: "to know (people, places)", g: "irr", yo: "conozco" },
    { v: "dar", en: "to give", g: "irr" },
    { v: "ver", en: "to see / to watch", g: "irr", yo: "veo", pp: "visto" },
    { v: "traer", en: "to bring", g: "irr", yo: "traigo", pret: "traj", ger: "trayendo", pp: "traído" },
    { v: "oír", en: "to hear", g: "irr", fut: "oir", ger: "oyendo", pp: "oído" },
    { v: "conducir", en: "to drive", g: "irr", yo: "conduzco", pret: "conduj" },
    { v: "leer", en: "to read", g: "irr", ger: "leyendo", pp: "leído" },
    { v: "creer", en: "to believe", g: "irr", ger: "creyendo", pp: "creído" },
    { v: "haber", en: "to have (helping verb) / there is", g: "irr", pret: "hub", fut: "habr" },
    // Stem-changing
    { v: "jugar", en: "to play (sport, games)", g: "stem", t: "u" },
    { v: "empezar", en: "to start", g: "stem", t: "e" },
    { v: "pensar", en: "to think", g: "stem", t: "e" },
    { v: "preferir", en: "to prefer", g: "stem", t: "e" },
    { v: "entender", en: "to understand", g: "stem", t: "e" },
    { v: "perder", en: "to lose / to miss", g: "stem", t: "e" },
    { v: "sentir", en: "to feel / to be sorry", g: "stem", t: "e" },
    { v: "volver", en: "to return / to go back", g: "stem", t: "o", pp: "vuelto" },
    { v: "dormir", en: "to sleep", g: "stem", t: "o" },
    { v: "encontrar", en: "to find / to meet", g: "stem", t: "o" },
    { v: "costar", en: "to cost", g: "stem", t: "o" },
    { v: "recordar", en: "to remember", g: "stem", t: "o" },
    { v: "morir", en: "to die", g: "stem", t: "o", pp: "muerto" },
    { v: "pedir", en: "to ask for / to order", g: "stem", t: "i" },
    { v: "servir", en: "to serve / to be useful", g: "stem", t: "i" },
    { v: "repetir", en: "to repeat", g: "stem", t: "i" },
    // Regular
    { v: "hablar", en: "to speak / to talk", g: "reg" },
    { v: "trabajar", en: "to work", g: "reg" },
    { v: "estudiar", en: "to study", g: "reg" },
    { v: "escuchar", en: "to listen (to)", g: "reg" },
    { v: "comprar", en: "to buy", g: "reg" },
    { v: "viajar", en: "to travel", g: "reg" },
    { v: "ayudar", en: "to help", g: "reg" },
    { v: "llevar", en: "to wear / to carry", g: "reg" },
    { v: "tomar", en: "to take / to drink", g: "reg" },
    { v: "visitar", en: "to visit", g: "reg" },
    { v: "ganar", en: "to win / to earn", g: "reg" },
    { v: "gastar", en: "to spend (money)", g: "reg" },
    { v: "cocinar", en: "to cook", g: "reg" },
    { v: "bailar", en: "to dance", g: "reg" },
    { v: "nadar", en: "to swim", g: "reg" },
    { v: "descansar", en: "to rest", g: "reg" },
    { v: "llegar", en: "to arrive", g: "reg" },
    { v: "buscar", en: "to look for", g: "reg" },
    { v: "sacar", en: "to take out / to get (marks)", g: "reg" },
    { v: "pagar", en: "to pay (for)", g: "reg" },
    { v: "practicar", en: "to practise", g: "reg" },
    { v: "organizar", en: "to organise", g: "reg" },
    { v: "comer", en: "to eat", g: "reg" },
    { v: "beber", en: "to drink", g: "reg" },
    { v: "aprender", en: "to learn", g: "reg" },
    { v: "comprender", en: "to understand", g: "reg" },
    { v: "vender", en: "to sell", g: "reg" },
    { v: "deber", en: "must / should / to owe", g: "reg" },
    { v: "correr", en: "to run", g: "reg" },
    { v: "vivir", en: "to live", g: "reg" },
    { v: "escribir", en: "to write", g: "reg", pp: "escrito" },
    { v: "abrir", en: "to open", g: "reg", pp: "abierto" },
    { v: "compartir", en: "to share", g: "reg" },
    { v: "recibir", en: "to receive", g: "reg" },
    { v: "decidir", en: "to decide", g: "reg" },
    { v: "subir", en: "to go up / to upload", g: "reg" },
    { v: "discutir", en: "to argue / to discuss", g: "reg" },
    { v: "descubrir", en: "to discover", g: "reg", pp: "descubierto" },
    // Reflexive
    { v: "levantarse", en: "to get up", g: "refl" },
    { v: "ducharse", en: "to have a shower", g: "refl" },
    { v: "llamarse", en: "to be called", g: "refl" },
    { v: "llevarse", en: "to get on (bien / mal con)", g: "refl" },
    { v: "quedarse", en: "to stay", g: "refl" },
    { v: "acostarse", en: "to go to bed", g: "refl", t: "o" },
    { v: "despertarse", en: "to wake up", g: "refl", t: "e" },
    { v: "divertirse", en: "to have fun", g: "refl", t: "e" },
    { v: "vestirse", en: "to get dressed", g: "refl", t: "i" },
    { v: "aburrirse", en: "to get bored", g: "refl" },
    { v: "preocuparse", en: "to worry", g: "refl" },
    { v: "enfadarse", en: "to get angry", g: "refl" }
  ];

  /* Whole tenses that don't follow any rule */
  const FULL = {
    ser: { pres: "soy eres es somos sois son", pret: "fui fuiste fue fuimos fuisteis fueron", imp: "era eras era éramos erais eran", subj: "sea seas sea seamos seáis sean" },
    estar: { pres: "estoy estás está estamos estáis están", pret: "estuve estuviste estuvo estuvimos estuvisteis estuvieron", subj: "esté estés esté estemos estéis estén" },
    ir: { pres: "voy vas va vamos vais van", pret: "fui fuiste fue fuimos fuisteis fueron", imp: "iba ibas iba íbamos ibais iban", subj: "vaya vayas vaya vayamos vayáis vayan" },
    dar: { pres: "doy das da damos dais dan", pret: "di diste dio dimos disteis dieron", subj: "dé des dé demos deis den" },
    ver: { pres: "veo ves ve vemos veis ven", pret: "vi viste vio vimos visteis vieron", imp: "veía veías veía veíamos veíais veían" },
    oír: { pres: "oigo oyes oye oímos oís oyen", pret: "oí oíste oyó oímos oísteis oyeron", subj: "oiga oigas oiga oigamos oigáis oigan" },
    leer: { pret: "leí leíste leyó leímos leísteis leyeron" },
    creer: { pret: "creí creíste creyó creímos creísteis creyeron" },
    saber: { subj: "sepa sepas sepa sepamos sepáis sepan" },
    haber: { pres: "he has ha hemos habéis han", subj: "haya hayas haya hayamos hayáis hayan" },
    hacer: { pret: "hice hiciste hizo hicimos hicisteis hicieron" }
  };

  const TENSES = [
    { id: "pres", name: "Present", en: "I speak / I am speaking" },
    { id: "cont", name: "Present continuous", en: "I am speaking (right now)" },
    { id: "pret", name: "Preterite", en: "I spoke (finished action)" },
    { id: "imp", name: "Imperfect", en: "I used to speak / I was speaking" },
    { id: "perf", name: "Perfect", en: "I have spoken" },
    { id: "plup", name: "Pluperfect", en: "I had spoken" },
    { id: "near", name: "Near future", en: "I am going to speak" },
    { id: "fut", name: "Future", en: "I will speak" },
    { id: "cond", name: "Conditional", en: "I would speak" },
    { id: "subj", name: "Present subjunctive", en: "(that) I speak" },
    { id: "isubj", name: "Imperfect subjunctive", en: "(if) I spoke / were to speak" }
  ];

  const E = {
    pres: { ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"] },
    pret: { ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"] },
    strong: ["e", "iste", "o", "imos", "isteis", "ieron"],
    imp: { ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"] },
    fut: ["é", "ás", "á", "emos", "éis", "án"],
    cond: ["ía", "ías", "ía", "íamos", "íais", "ían"],
    subj: { ar: ["e", "es", "e", "emos", "éis", "en"], er: ["a", "as", "a", "amos", "áis", "an"] }
  };
  const HABER_PRES = ["he", "has", "ha", "hemos", "habéis", "han"];
  const HABER_IMP = ["había", "habías", "había", "habíamos", "habíais", "habían"];
  const ESTAR_PRES = ["estoy", "estás", "está", "estamos", "estáis", "están"];
  const IR_PRES = ["voy", "vas", "va", "vamos", "vais", "van"];

  const STRESSED = [0, 1, 2, 5];
  const bare = v => v.replace(/se$/, "");
  const cls = inf => { const e = inf.slice(-2); return e === "ír" ? "ir" : e; };
  const stemOf = inf => inf.slice(0, -2);
  const lastVowel = (s, ch) => s.lastIndexOf(ch);
  function change(stem, t) {
    const map = { e: ["e", "ie"], o: ["o", "ue"], i: ["e", "i"], u: ["u", "ue"] }[t];
    if (!map) return stem;
    const i = lastVowel(stem, map[0]);
    return i < 0 ? stem : stem.slice(0, i) + map[1] + stem.slice(i + 1);
  }
  /* -ir stem changers: e→i, o→u in the preterite (3rd persons), gerund and subjunctive nosotros/vosotros */
  function weak(stem, t) {
    if (t === "o") { const i = lastVowel(stem, "o"); return i < 0 ? stem : stem.slice(0, i) + "u" + stem.slice(i + 1); }
    if (t === "e" || t === "i") { const i = lastVowel(stem, "e"); return i < 0 ? stem : stem.slice(0, i) + "i" + stem.slice(i + 1); }
    return stem;
  }
  /* Keep the sound before an e: -car → qu, -gar → gu, -zar → c */
  const soft = stem => stem.replace(/c$/, "qu").replace(/g$/, "gu").replace(/z$/, "c");
  const accentLast = s => { const m = { a: "á", e: "é", i: "í", o: "ó", u: "ú" }; const i = s.length - 1; return m[s[i]] ? s.slice(0, i) + m[s[i]] : s; };

  const find = inf => SP_VERBS.find(x => x.v === inf);
  const cache = new Map();

  function simple(verb, tense) {
    const inf = bare(verb.v), c = cls(inf), k = c === "ar" ? "ar" : "er", st = stemOf(inf);
    const full = FULL[inf] && FULL[inf][tense];
    if (full) return full.split(" ");
    const ir = c === "ir";
    switch (tense) {
      case "pres": {
        const out = E.pres[c].map((e, p) => (STRESSED.includes(p) ? change(st, verb.t) : st) + e);
        if (verb.yo) out[0] = verb.yo;
        if (inf === "decir") { out[3] = "decimos"; out[4] = "decís"; }
        return out;
      }
      case "pret": {
        if (verb.pret) {
          const j = /j$/.test(verb.pret);
          return E.strong.map((e, p) => verb.pret + (j && p === 5 ? "eron" : e));
        }
        const out = E.pret[k].map(e => st + e);
        if (c === "ar") out[0] = soft(st) + "é";
        if (ir && verb.t) { out[2] = weak(st, verb.t) + "ió"; out[5] = weak(st, verb.t) + "ieron"; }
        return out;
      }
      case "imp": return E.imp[k].map(e => st + e);
      case "fut": return E.fut.map(e => (verb.fut || inf) + e);
      case "cond": return E.cond.map(e => (verb.fut || inf) + e);
      case "subj": {
        const ends = E.subj[c === "ar" ? "ar" : "er"];
        if (verb.yo && verb.yo.endsWith("o")) { const b = verb.yo.slice(0, -1); return ends.map(e => b + e); }
        return ends.map((e, p) => {
          let s = STRESSED.includes(p) ? change(st, verb.t) : (ir && verb.t ? weak(st, verb.t) : st);
          if (c === "ar") s = soft(s);
          return s + e;
        });
      }
      case "isubj": {
        const base = simple(verb, "pret")[5].replace(/ron$/, "");
        return ["ra", "ras", "ra", "ramos", "rais", "ran"].map((e, p) => (p === 3 ? accentLast(base) : base) + e);
      }
    }
    return [];
  }
  function participle(verb) {
    if (verb.pp) return verb.pp;
    const inf = bare(verb.v), c = cls(inf), st = stemOf(inf);
    return st + (c === "ar" ? "ado" : "ido");
  }
  function gerund(verb) {
    if (verb.ger) return verb.ger;
    const inf = bare(verb.v), c = cls(inf), st = stemOf(inf);
    if (c === "ar") return st + "ando";
    return (c === "ir" && verb.t ? weak(st, verb.t) : st) + "iendo";
  }
  /* The six forms for a verb (object or infinitive) in a tense */
  function conj(v, tense) {
    const verb = typeof v === "string" ? find(v) : v;
    if (!verb) return null;
    const key = verb.v + "|" + tense;
    if (cache.has(key)) return cache.get(key);
    const refl = /se$/.test(verb.v), inf = bare(verb.v);
    let out;
    if (tense === "perf") out = HABER_PRES.map(h => h + " " + participle(verb));
    else if (tense === "plup") out = HABER_IMP.map(h => h + " " + participle(verb));
    else if (tense === "cont") out = ESTAR_PRES.map(h => h + " " + gerund(verb));
    else if (tense === "near") out = IR_PRES.map((h, p) => h + " a " + inf + (refl ? REFL[p] : ""));
    else out = simple(verb, tense);
    if (refl && tense !== "near") out = out.map((f, p) => REFL[p] + " " + f);
    cache.set(key, out);
    return out;
  }

  window.SP_VERBS = SP_VERBS;
  window.SP_TENSES = TENSES;
  window.SP_PERSONS = PERSONS;
  window.spConj = conj;
  window.spParticiple = v => participle(typeof v === "string" ? find(v) : v);
  window.spGerund = v => gerund(typeof v === "string" ? find(v) : v);
})();
