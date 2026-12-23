/* Le Grimoire — fabrique des questions (maths et français) */
(function () {
  "use strict";

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  // Construit la liste de choix : la bonne réponse + des pièges distincts.
  function choixNumeriques(bonne, pieges, n) {
    const out = [bonne];
    for (const p of pieges) {
      if (out.length >= n) break;
      if (Number.isInteger(p) && p >= 0 && !out.includes(p)) out.push(p);
    }
    let k = 1;
    while (out.length < n) {
      const c = bonne + (k % 2 ? k : -k);
      if (c >= 0 && !out.includes(c)) out.push(c);
      k++;
    }
    return shuffle(out.slice(0, n)).map(String);
  }

  /* ------------------------------ Maths ------------------------------ */

  const CONSIGNES = {
    add: ["Combien de gouttes en tout ?", "Combien de plumes en tout ?", "Mélange les ingrédients !", "Combien d'étoiles en tout ?"],
    sub: ["Combien en reste-t-il ?", "Combien de gouttes restent dans la fiole ?", "Il en reste combien ?"],
    mul: ["Combien de gouttes dans le chaudron ?", "Combien de pépites en tout ?", "Combien de graines magiques ?"]
  };

  function sansRetenue(a, b) { // erreur fréquente : oublier la retenue
    let r = 0, m = 1;
    while (a > 0 || b > 0) { r += ((a % 10 + b % 10) % 10) * m; a = Math.floor(a / 10); b = Math.floor(b / 10); m *= 10; }
    return r;
  }

  function addition(niveau) {
    let a, b;
    if (niveau <= 1) { a = rnd(12, 89); b = rnd(3, 9); }
    else if (niveau === 2) { a = rnd(15, 89); b = rnd(11, Math.min(99, 199 - a)); }
    else { a = rnd(105, 699); b = rnd(25, Math.min(300, 999 - a)); }
    const s = a + b;
    let indice;
    if (niveau <= 1) {
      const comp = (10 - (a % 10)) % 10;
      indice = comp && comp < b
        ? `Va d'abord jusqu'à ${a + comp} (${a} + ${comp}), puis ajoute encore ${b - comp}.`
        : `Compte à partir de ${a} : ajoute ${b}.`;
    } else if (niveau === 2) {
      const d = b - (b % 10);
      indice = `Ajoute d'abord les dizaines : ${a} + ${d} = ${a + d}, puis les unités : ${a + d} + ${b % 10}.`;
    } else {
      indice = "Calcule les unités, puis les dizaines, puis les centaines. N'oublie pas les retenues !";
    }
    return {
      id: `add:${a}+${b}`, theme: "add", type: "calcul",
      consigne: pick(CONSIGNES.add), enonce: `${a} + ${b} = ___`,
      bonne: String(s),
      choix: choixNumeriques(s, [sansRetenue(a, b), s + 10, s - 10, s + 1, s - 1, s + 2], 4),
      indice, explication: `${a} + ${b} = ${s}`
    };
  }

  function soustraction(niveau) {
    let a, b;
    if (niveau <= 1) { a = rnd(21, 99); b = rnd(3, 9); }
    else if (niveau === 2) { a = rnd(40, 99); b = rnd(11, a - 10); }
    else { a = rnd(150, 999); b = rnd(25, Math.min(a - 20, 400)); }
    const d = a - b;
    let indice;
    if (niveau <= 1) {
      const u = a % 10;
      indice = u && u < b
        ? `Enlève d'abord ${u} pour arriver à ${a - u}, puis enlève encore ${b - u}.`
        : `Recule de ${b} à partir de ${a}.`;
    } else if (niveau === 2) {
      const dz = b - (b % 10);
      indice = `Enlève d'abord les dizaines : ${a} − ${dz} = ${a - dz}, puis les unités : ${a - dz} − ${b % 10}.`;
    } else {
      indice = "Astuce : vérifie en faisant l'addition à l'envers. Le résultat + " + b + " doit donner " + a + ".";
    }
    const oubli = Math.abs((a % 10) - (b % 10)) + (Math.floor(a / 10) - Math.floor(b / 10)) * 10;
    return {
      id: `sub:${a}-${b}`, theme: "sub", type: "calcul",
      consigne: pick(CONSIGNES.sub), enonce: `${a} − ${b} = ___`,
      bonne: String(d),
      choix: choixNumeriques(d, [oubli, d + 10, d - 10, d + 1, d - 1, d + 2], 4),
      indice, explication: `${a} − ${b} = ${d}`
    };
  }

  function multiplication(table) {
    const a = table || pick([2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5]);
    const b = rnd(1, 10);
    const p = a * b;
    const inverse = parseInt(String(p).split("").reverse().join(""), 10);
    let indice;
    if (b === 1) indice = `Multiplier par 1, c'est facile : le nombre ne change pas.`;
    else if (b === 10) indice = `Multiplier par 10 : on ajoute un zéro à droite.`;
    else if (b === 2) indice = `${a} × 2, c'est le double : ${a} + ${a}.`;
    else indice = `Tu connais peut-être ${a} × ${b - 1} = ${a * (b - 1)}. Ajoute encore ${a}.`;
    return {
      id: `mul:${a}x${b}`, theme: "mul", type: "calcul", table: a,
      consigne: pick(CONSIGNES.mul), enonce: `${a} × ${b} = ___`,
      bonne: String(p),
      choix: choixNumeriques(p, [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, inverse, p + 1], 4),
      indice, explication: `${a} × ${b} = ${p}`
    };
  }

  /* ----------------------------- Français ----------------------------- */

  const FR = () => window.GRIMOIRE_FRANCAIS;
  const majuscule = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // Sert aux homophones (a / à…) et aux mots jumeaux (mer / mère / maire…).
  function homophone(theme, groupes) {
    const nom = pick(Object.keys(groupes));
    const g = groupes[nom];
    const i = rnd(0, g.phrases.length - 1);
    const [phrase, bonne] = g.phrases[i];
    const debut = phrase.startsWith("___");
    const f = (m) => (debut ? majuscule(m) : m);
    return {
      id: `${theme}:${nom}:${i}`, theme, type: "phrase",
      consigne: `Choisis : ${g.mots.join(" ou ")}`, enonce: phrase,
      bonne: f(bonne), choix: g.mots.map(f),
      indice: g.astuce, explication: phrase.replace("___", f(bonne))
    };
  }

  // Fabrique de fausses orthographes, pour les mots de la semaine sans pièges.
  function faussesOrthographes(mot) {
    const regles = [
      [/mm/, "m"], [/nn/, "n"], [/ll/, "l"], [/tt/, "t"], [/ss/, "s"], [/pp/, "p"], [/rr/, "r"], [/ff/, "f"],
      [/([aeiou])m([^m])/, "$1mm$2"], [/([aeiou])n([^n])/, "$1nn$2"], [/([aeiou])l([aeiou])/, "$1ll$2"],
      [/([aeiou])t([aeiou])/, "$1tt$2"], [/([aeiou])s([aeiou])/, "$1ss$2"],
      [/en/, "an"], [/an/, "en"], [/em/, "am"], [/am/, "em"], [/ph/, "f"], [/qu/, "k"], [/au/, "o"], [/eau/, "o"],
      [/ai/, "è"], [/è/, "ai"], [/é/, "er"], [/er$/, "é"], [/ç/, "ss"], [/c([ei])/, "s$1"], [/g([ei])/, "j$1"],
      [/h/, ""], [/[stdxp]$/, ""], [/e$/, ""], [/([^e])$/, "$1e"], [/ou/, "oo"], [/on/, "om"], [/in/, "ain"], [/ain/, "in"]
    ];
    const out = new Set();
    for (const [re, rep] of shuffle(regles)) {
      const v = mot.replace(re, rep);
      if (v !== mot && v.length > 1) out.add(v);
      if (out.size >= 3) break;
    }
    let k = 0;
    while (out.size < 3 && k < 10) { // repli : on double une lettre
      const pos = rnd(1, Math.max(1, mot.length - 1));
      out.add(mot.slice(0, pos) + mot[pos - 1] + mot.slice(pos));
      k++;
    }
    return Array.from(out).slice(0, 3);
  }

  function questionOrthographe(theme, idx, mot, phrase, pieges, indice) {
    const fausses = (pieges && pieges.length >= 3 ? pieges : faussesOrthographes(mot)).slice(0, 3);
    const enonce = phrase || "Quelle est la bonne orthographe ?";
    return {
      id: `${theme}:${mot}`, theme, type: phrase ? "phrase" : "mot",
      consigne: phrase ? "Choisis la bonne orthographe" : "Trouve le mot bien écrit",
      enonce, bonne: mot, choix: shuffle([mot, ...fausses]),
      indice, explication: phrase ? phrase.replace("___", mot) : `On écrit : ${mot}`
    };
  }

  function invariable() {
    const liste = FR().invariables;
    const i = rnd(0, liste.length - 1);
    const [mot, phrase, pieges] = liste[i];
    return questionOrthographe("inv", i, mot, phrase, pieges,
      "C'est un mot invariable : il s'écrit toujours de la même façon. Regarde bien chaque lettre.");
  }

  function motSemaine() {
    const liste = (window.GRIMOIRE_SEMAINE && window.GRIMOIRE_SEMAINE.mots) || [];
    if (!liste.length) return invariable();
    const i = rnd(0, liste.length - 1);
    const [mot, phrase, pieges] = liste[i];
    return questionOrthographe("sem", i, mot, phrase, pieges, "C'est un mot de la semaine. Ferme les yeux et revois-le dans ta tête.");
  }

  /* Conjugaison */
  const PERSONNES = [
    { p: "je", i: 0 }, { p: "tu", i: 1 }, { p: "il", i: 2 }, { p: "elle", i: 2 }, { p: "on", i: 2 },
    { p: "nous", i: 3 }, { p: "vous", i: 4 }, { p: "ils", i: 5 }, { p: "elles", i: 5 }
  ];
  const TERM = {
    pres1: ["e", "es", "e", "ons", "ez", "ent"],
    pres2: ["is", "is", "it", "issons", "issez", "issent"],
    imp: ["ais", "ais", "ait", "ions", "iez", "aient"]
  };

  function conjugue(v, temps) {
    if (v[temps]) return v[temps];
    const rad = v.inf.slice(0, -2);
    if (v.g === 2) {
      return temps === "pres" ? TERM.pres2.map((t) => rad + t) : TERM.imp.map((t) => rad + "iss" + t);
    }
    // 1er groupe, avec manger → mangeons, mangeais
    const avecE = (t) => (rad.endsWith("g") && /^[ao]/.test(t) ? rad + "e" + t : rad + t);
    return (temps === "pres" ? TERM.pres1 : TERM.imp).map(avecE);
  }

  const CONTEXTES = {
    pres: ["Aujourd'hui,", "En ce moment,", "Maintenant,", "Ce soir,"],
    imp: ["Autrefois,", "L'an dernier,", "Avant,", "Il y a longtemps,", "Hier,"]
  };

  function conjugaison(temps) {
    const verbes = FR().verbes;
    const v = pick(verbes);
    // Une fois sur trois, le sujet n'est pas un pronom : « mes amis », « Alice »…
    const sujet = Math.random() < 1 / 3 ? pick(FR().sujets) : null;
    const pers = sujet ? { p: sujet[0], i: PERSONNES.find((x) => x.p === sujet[1]).i } : pick(PERSONNES);
    const formes = conjugue(v, temps);
    const autre = conjugue(v, temps === "pres" ? "imp" : "pres");
    const bonne = formes[pers.i];
    let pronom = pers.p;
    if (pronom === "je" && /^[aeéèêiouh]/i.test(bonne)) pronom = "j'";
    const ctx = pick(CONTEXTES[temps]);
    const enonce = `${ctx} ${pronom}${pronom.endsWith("'") ? "" : " "}___ ${v.suite}.`;
    const pieges = shuffle([autre[pers.i]]).concat(shuffle(formes.filter((f) => f !== bonne)), shuffle(autre));
    const choix = [bonne];
    for (const f of pieges) { if (choix.length >= 4) break; if (!choix.includes(f)) choix.push(f); }
    const nomTemps = temps === "pres" ? "au présent" : "à l'imparfait";
    let indice;
    if (temps === "imp") indice = "À l'imparfait, les terminaisons sont : -ais, -ais, -ait, -ions, -iez, -aient.";
    else if (v.g === 1) indice = "Au présent, les verbes en -er finissent par : -e, -es, -e, -ons, -ez, -ent.";
    else if (v.g === 2) indice = "Au présent, les verbes comme finir font : -is, -is, -it, -issons, -issez, -issent.";
    else indice = `« ${v.inf} » est un verbe à connaître par cœur. Récite-le dans ta tête : je…, tu…, il…`;
    if (sujet) indice = `Remplace « ${sujet[0]} » par « ${sujet[1]} ». ` + indice;
    return {
      id: `${temps}:${v.inf}:${pers.p}`, theme: temps, type: "phrase",
      consigne: `Conjugue « ${v.inf} » ${nomTemps}`, enonce,
      bonne, choix: shuffle(choix), indice, explication: enonce.replace("___", bonne)
    };
  }

  /* ---------------------- Orthographe et grammaire ---------------------- */

  const GR = () => window.GRIMOIRE_GRAMMAIRE;

  function sOuSs() {
    const [trou, bonne] = pick(GR().sOuSs);
    const [avant, apres] = trou.split("___");
    const voyelle = /[aeiouyéèêâîôû]/i;
    const entreVoyelles = voyelle.test(avant.slice(-1)) && voyelle.test(apres[0]);
    const regle = !entreVoyelles ? "Il n'est pas entre deux voyelles : un seul s suffit."
      : bonne === "ss" ? "Entre deux voyelles, il faut ss pour faire le son « sss »."
        : "Entre deux voyelles, un seul s fait le son « zzz ».";
    return {
      id: `sss:${trou}`, theme: "sss", type: "mot",
      consigne: "s ou ss ?", enonce: trou, bonne, choix: ["s", "ss"],
      indice: entreVoyelles
        ? "Il y a une voyelle de chaque côté. Lis le mot : si tu entends « zzz », écris s. Si tu entends « sss », écris ss."
        : "Regarde les lettres de chaque côté du trou. On écrit ss seulement entre deux voyelles.",
      explication: `${avant}${bonne}${apres}. ${regle}`
    };
  }

  const NATURES = {
    inv: ["mot invariable", "Il s'écrit toujours pareil, au singulier comme au pluriel."],
    nc: ["nom commun", "On peut mettre « un », « une » ou « des » devant."],
    det: ["déterminant", "C'est un petit mot placé devant un nom."],
    np: ["nom propre", "C'est le nom d'une personne, d'un lieu ou d'une fête : il prend toujours une majuscule."],
    v: ["verbe", "On peut le conjuguer : hier, aujourd'hui, demain."],
    pro: ["pronom personnel", "Il remplace un nom : je, tu, il, elle, nous, vous, ils, elles."]
  };

  function nature() {
    const [phrase, mots] = pick(GR().natures);
    const mot = pick(Object.keys(mots));
    const [bonne, astuce] = NATURES[mots[mot]];
    const autres = shuffle(Object.values(NATURES).map((n) => n[0]).filter((n) => n !== bonne)).slice(0, 3);
    return {
      id: `nature:${phrase}:${mot}`, theme: "nature", type: "phrase",
      consigne: "Quelle est la nature du mot en couleur ?", enonce: phrase, cible: mot,
      bonne, choix: shuffle([bonne, ...autres]),
      indice: astuce, explication: `« ${mot} » : ${bonne}. ${astuce}`
    };
  }

  const sansPonctuation = (m) => m.replace(/[.,!?;:]/g, "");
  const ASTUCE_ADJECTIF = "Un adjectif dit comment est une personne, un animal ou une chose : grand, rouge, drôle…";

  // Questions « toucher » : on touche un ou plusieurs mots (bons = positions des bonnes réponses).
  function adjectifsListe() {
    const n = rnd(2, 3);
    const adjs = shuffle(GR().adjectifs).slice(0, n);
    const mots = shuffle([...adjs, ...shuffle(GR().autresMots).slice(0, 6 - n)]);
    return {
      id: `adj:liste:${adjs.slice().sort().join("+")}`, theme: "adj", type: "toucher", grille: true,
      consigne: `Touche les ${n} adjectifs`, mots, bons: mots.map((m, i) => (adjs.includes(m) ? i : -1)).filter((i) => i >= 0),
      indice: ASTUCE_ADJECTIF, explication: `Les adjectifs : ${adjs.join(", ")}.`
    };
  }

  function adjectifsPhrase() {
    const [phrase, adjs] = pick(GR().phrasesAdjectifs);
    const mots = phrase.split(" ");
    const liste = Object.keys(adjs);
    const bons = mots.map((m, i) => (liste.includes(sansPonctuation(m)) ? i : -1)).filter((i) => i >= 0);
    return {
      id: `adj:phrase:${phrase}`, theme: "adj", type: "toucher",
      consigne: bons.length > 1 ? `Touche les ${bons.length} adjectifs de la phrase` : "Touche l'adjectif de la phrase",
      mots, bons, indice: ASTUCE_ADJECTIF,
      explication: liste.map((a) => `« ${a} » décrit « ${adjs[a]} ».`).join(" ")
    };
  }

  function adjectifNom() {
    const [phrase, adjs] = pick(GR().phrasesAdjectifs);
    const adj = pick(Object.keys(adjs));
    const mots = phrase.split(" ");
    return {
      id: `adj:nom:${phrase}:${adj}`, theme: "adj", type: "toucher",
      consigne: `Touche le nom que décrit « ${adj} »`, mots,
      cible: adj, bons: [mots.findIndex((m) => sansPonctuation(m) === adjs[adj])],
      indice: `Pose la question : qui est-ce qui est « ${adj} » ?`,
      explication: `« ${adj} » décrit « ${adjs[adj]} ».`
    };
  }

  const GENRES = { MS: "masculin singulier", FS: "féminin singulier", MP: "masculin pluriel", FP: "féminin pluriel" };

  function genreNombre() {
    const [gn, code, preuve] = pick(GR().groupes);
    return {
      id: `genre:${gn}`, theme: "genre", type: "mot",
      consigne: "Quel est le genre et le nombre ?", enonce: gn,
      bonne: GENRES[code], choix: Object.values(GENRES),
      indice: "Genre : essaie « un » (masculin) ou « une » (féminin) devant le nom. Nombre : y en a-t-il un seul, ou plusieurs ?",
      explication: `${gn} : on dit « ${preuve} », donc ${GENRES[code]}.`
    };
  }

  /* ------------------------------ Catalogue ------------------------------ */

  const THEMES = {
    add: { matiere: "potions", nom: "Additions", court: "Additions", fab: (o) => addition(o.niveau) },
    sub: { matiere: "potions", nom: "Soustractions", court: "Soustractions", fab: (o) => soustraction(o.niveau) },
    mul: { matiere: "potions", nom: "Tables de multiplication", court: "Tables", fab: (o) => multiplication(o.table) },
    homo: { matiere: "formules", nom: "Homophones", court: "Homophones", fab: () => homophone("homo", FR().homophones) },
    jum: { matiere: "formules", nom: "Mots jumeaux", court: "Mots jumeaux", fab: () => homophone("jum", GR().jumeaux) },
    sss: { matiere: "formules", nom: "s ou ss", court: "S ou SS", fab: () => sOuSs() },
    nature: { matiere: "formules", nom: "Nature des mots", court: "Nature des mots", fab: () => nature() },
    adj: { matiere: "formules", nom: "Adjectifs", court: "Adjectifs", fab: () => pick([adjectifsListe, adjectifsPhrase, adjectifNom])() },
    genre: { matiere: "formules", nom: "Genre et nombre", court: "Genre et nombre", fab: () => genreNombre() },
    inv: { matiere: "formules", nom: "Mots invariables", court: "Mots invariables", fab: () => invariable() },
    pres: { matiere: "formules", nom: "Présent", court: "Présent", fab: () => conjugaison("pres") },
    imp: { matiere: "formules", nom: "Imparfait", court: "Imparfait", fab: () => conjugaison("imp") },
    sem: { matiere: "formules", nom: "Mots de la semaine", court: "Mots de la semaine", fab: () => motSemaine() }
  };

  window.Questions = { THEMES, shuffle, pick, rnd };
})();
