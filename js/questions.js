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
    if (niveau <= 2 && Math.random() < 0.2) { // dizaines entières : 60 + 70
      a = 10 * rnd(3, 9); b = 10 * rnd(3, 9);
      return {
        id: `add:${a}+${b}`, theme: "add", type: "calcul", consigne: pick(CONSIGNES.add),
        enonce: `${a} + ${b} = ___`, bonne: String(a + b),
        choix: choixNumeriques(a + b, [a + b + 10, a + b - 10, (a + b) / 10, a + b + 100], 4),
        indice: `Compte en dizaines : ${a / 10} + ${b / 10} = ${(a + b) / 10}. Combien font ${(a + b) / 10} dizaines ?`,
        explication: `${a} + ${b} = ${a + b}`
      };
    }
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

  /* ----------------------------- Calcul mental ----------------------------- */

  const calcul = (theme, consigne, enonce, bonne, pieges, indice, explication) => ({
    id: `${theme}:${enonce}`, theme, type: "calcul", consigne, enonce, bonne: String(bonne),
    choix: choixNumeriques(bonne, pieges, 4), indice, explication
  });

  // Compléments à la dizaine : 53 + … = 60, de 68 pour aller à 70, 80 − 7.
  function complement() {
    const dizaine = pick([10, 20, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
    const c = rnd(1, 9), n = dizaine - c;
    const forme = rnd(0, 2);
    if (forme === 2) {
      return calcul("comp", "Enlève à une dizaine", `${dizaine} − ${c} = ___`, n,
        [dizaine + 10 - c, dizaine + c, n - 10, n + 1, n - 1],
        `Pense à ce qui va avec ${c} pour faire 10 : c'est ${10 - c}. Le résultat est juste avant ${dizaine}.`,
        `${dizaine} − ${c} = ${n}, car ${n} + ${c} = ${dizaine}`);
    }
    const indice = n % 10 && n > 10 ? `Regarde les unités : ${n % 10} + combien font 10 ?` : `Compte à partir de ${n} jusqu'à ${dizaine}.`;
    const pieges = [c + 1, c - 1, c + 10, c + 2, c - 2].filter((x) => x > 0);
    const q = calcul("comp", forme ? "Combien faut-il ajouter ?" : "Complète jusqu'à la dizaine",
      forme ? `De ${n} pour aller à ${dizaine} : ___` : `${n} + ___ = ${dizaine}`, c, pieges, indice, `${n} + ${c} = ${dizaine}`);
    return q;
  }

  // Petits calculs à connaître par cœur, jusqu'à 18.
  function deTete() {
    const a = rnd(2, 9), b = rnd(2, 9), s = a + b;
    if (Math.random() < 0.5) {
      return calcul("tete", "De tête !", `${a} + ${b} = ___`, s, [s + 1, s - 1, s + 2, s - 2],
        s > 10 && a !== b ? `Passe par 10 : ${Math.max(a, b)} + ${10 - Math.max(a, b)} = 10, puis ajoute ${s - 10}.` : `Pars de ${Math.max(a, b)} et ajoute ${Math.min(a, b)}.`,
        `${a} + ${b} = ${s}`);
    }
    return calcul("tete", "De tête !", `${s} − ${a} = ___`, b, [b + 1, b - 1, b + 2, b - 2],
      `Pense à l'addition : ${a} + combien font ${s} ?`, `${s} − ${a} = ${b}, car ${a} + ${b} = ${s}`);
  }

  function doubles() {
    const n = pick([11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 28, 30, 32, 34, 35, 40, 45, 50]);
    const d = n - (n % 10), u = n % 10;
    return calcul("dbl", "Quel est le double ?", `${n} + ${n} = ___`, 2 * n,
      [sansRetenue(n, n), 2 * n + 10, 2 * n - 10, 2 * n + 2, 2 * n - 2, 2 * n + 1].filter((x) => x > 9),
      u ? `Le double de ${d}, c'est ${2 * d}. Le double de ${u}, c'est ${2 * u}. Additionne les deux.` : `Pense à ${d / 10} + ${d / 10}, en dizaines.`,
      u ? `${2 * d} + ${2 * u} = ${2 * n}` : `${n} + ${n} = ${2 * n}`);
  }

  /* ---------------------------- Opération posée ---------------------------- */
  function posee() {
    const forme = pick(["+", "−", "−", "×", "×", "trous"]);
    let a, b, r;
    if (forme === "×") {
      do { a = rnd(23, 299); b = rnd(2, 9); r = a * b; } while (r < 100 || r > 999 || a % 10 === 0);
    } else {
      do {
        a = rnd(145, 989); b = rnd(112, 799); r = forme === "−" ? a - b : a + b;
      } while (r < 100 || r > 999 || (forme !== "−" && a % 10 + b % 10 < 10 && Math.random() < 0.7) || (forme === "−" && a % 10 >= b % 10 && Math.random() < 0.6));
    }
    const base = { theme: "pos", type: "posee", consigne: "Commence par les unités, à droite" };
    if (forme === "trous") {
      return Object.assign(base, { id: `pos:${a}+?=${r}`, consigne: "Trouve le nombre du milieu", a, total: r, trous: true, op: "+", bonne: String(b), explication: `${a} + ${b} = ${r}` });
    }
    return Object.assign(base, { id: `pos:${a}${forme}${b}`, a, b, op: forme, bonne: String(r), explication: `${a} ${forme} ${b} = ${r}` });
  }

  /* ------------------- Multiplier par 10, 100, 1000, 20, 300 ------------------- */
  function foisDix() {
    const forme = rnd(0, 2);
    if (forme < 2) {
      const z = pick([10, 10, 100, 100, 1000]);
      const n = z === 1000 ? rnd(2, 9) : z === 100 ? pick([rnd(2, 9), rnd(11, 60)]) : pick([rnd(11, 99), 10 * rnd(2, 30)]);
      const p = n * z, zeros = String(z).length - 1;
      if (forme === 0) {
        return calcul("dix", "Multiplie", Math.random() < 0.5 ? `${n} × ${z} = ___` : `${z} × ${n} = ___`, p, [p / 10, p * 10, p + z, n + z],
          `Chaque chiffre avance de ${zeros} rang${zeros > 1 ? "s" : ""} : on écrit ${zeros} zéro${zeros > 1 ? "s" : ""} à droite.`, `${n} × ${z} = ${p}`);
      }
      return calcul("dix", "Trouve le nombre caché", `${p} = ___ × ${z}`, n, [n * 10, n / 10, n * 100, p, n + 1, n - 1],
        `Combien de fois ${z} dans ${p} ? Enlève ${zeros} zéro${zeros > 1 ? "s" : ""}.`, `${p} = ${n} × ${z}`);
    }
    const a = rnd(2, 9), k = rnd(2, 9), z = pick([10, 10, 100]), deux = z === 10 && Math.random() < 0.3;
    const g = deux ? a * 10 : a, d = k * z, p = g * d;
    return calcul("dix", "Multiplie", `${g} × ${d} = ___`, p, [p / 10, p * 10, p + d, p - d, a * k],
      `Calcule d'abord ${a} × ${k} = ${a * k}, puis remets ${deux ? "les 2 zéros" : z === 10 ? "le zéro" : "les 2 zéros"}.`, `${g} × ${d} = ${p}`);
  }

  /* -------------------------------- Nombres -------------------------------- */
  // Nombres jusqu'à 9 999 : étiquettes, matériel de classe, billets.
  function grandsNombres() {
    const forme = rnd(0, 2);
    const base = { theme: "num", consigne: "Quel est ce nombre ?" };
    if (forme === 2) {
      const m = rnd(1, 9), c = rnd(1, 9), d = rnd(1, 9), u = rnd(1, 9);
      const [enonce, r, pieges, indice] = pick([
        [`Pour faire ${m}${c}${d}0 euros, il faut ___ billets de 10.`, 100 * m + 10 * c + d, [d, 10 * m + c, 10 * c + d], "Cache le dernier chiffre : il reste le nombre de dizaines."],
        [`Pour faire ${m}${c}00 euros, il faut ___ billets de 100.`, 10 * m + c, [c, m, 100 * m + 10 * c], "Cache les deux derniers chiffres : il reste le nombre de centaines."],
        [`${m}${c}${d}${u}, c'est ___ centaines et ${d}${u} unités.`, 10 * m + c, [c, m, 100 * m + 10 * c + d], "1 millier, c'est 10 centaines."],
        [`${m}${c}${d}${u}, c'est ___ dizaines et ${u} unités.`, 100 * m + 10 * c + d, [d, 10 * c + d, 10 * m + c], "Cache le chiffre des unités : il reste le nombre de dizaines."]
      ]);
      return Object.assign(base, { id: `num:${enonce}`, type: "phrase", consigne: "Complète", enonce, bonne: String(r),
        choix: choixNumeriques(r, pieges, 4), indice, explication: enonce.replace("___", r) });
    }
    if (forme === 1) {
      const dix = Math.random() < 0.2; // dix plaques font un millier
      const m = dix ? 0 : rnd(1, 2), c = dix ? 10 : rnd(0, 5), d = dix ? 0 : rnd(0, 4), u = rnd(1, 9);
      const n = 1000 * m + 100 * c + 10 * d + u;
      return Object.assign(base, { id: `num:blocs:${m}-${c}-${d}-${u}`, type: "blocs", blocs: [m, c, d, u], bonne: String(n),
        choix: choixNumeriques(n, [Number([m, c, d, u].filter(Boolean).join("")), n + 100, n + 10, n - 1, n + 1], 4),
        indice: "Grand cube : 1000. Plaque : 100. Barre : 10. Petit cube : 1.",
        explication: `${dix ? "10 plaques font 1000. " : ""}${[1000 * m + (dix ? 1000 : 0), dix ? 0 : 100 * c, 10 * d, u].filter(Boolean).join(" + ")} = ${n}` });
    }
    const m = rnd(1, 6), c = rnd(0, 4), d = rnd(0, 3), u = rnd(1, 5), n = 1000 * m + 100 * c + 10 * d + u;
    const jetons = shuffle([...Array(m).fill(1000), ...Array(c).fill(100), ...Array(d).fill(10), ...Array(u).fill(1)]);
    return Object.assign(base, { id: `num:jetons:${n}`, type: "jetons", jetons, bonne: String(n),
      choix: choixNumeriques(n, [Number([m, c, d, u].filter(Boolean).join("")), n + 1000, n - 100, n + 10, n + 100], 4),
      indice: "Compte d'abord les 1000, puis les 100, puis les 10, puis les 1.",
      explication: `${[1000 * m, 100 * c, 10 * d, u].filter(Boolean).join(" + ")} = ${n}` });
  }

  function numeration() {
    if (Math.random() < 0.5) return grandsNombres();
    const c = rnd(1, 8), d = rnd(0, 9), u = rnd(1, 9), n = 100 * c + 10 * d + u;
    const forme = rnd(0, 2);
    const base = { theme: "num", consigne: "Quel est ce nombre ?" };
    if (forme === 0) { // tableau avec trop de dizaines ou d'unités : 4 c, 3 d, 25 u
      let C = c, D = d, U = u;
      if (d >= 1) { const k = rnd(1, Math.min(3, d)); D -= k; U += 10 * k; }
      if (c >= 2 && Math.random() < 0.4) { C -= 1; D += 10; }
      return Object.assign(base, {
        id: `num:${C}/${D}/${U}`, type: "tableau", cdu: [C, D, U], bonne: String(n),
        choix: choixNumeriques(n, [100 * C + 10 * (D % 10) + (U % 10), n + 10, n - 10, n + 100, n - 100], 4),
        indice: `${C} centaine${C > 1 ? "s" : ""}, c'est ${100 * C}. ${D} dizaine${D > 1 ? "s" : ""}, c'est ${10 * D}. Ajoute encore ${U}.`,
        explication: `${100 * C} + ${10 * D} + ${U} = ${n}`
      });
    }
    const parts = shuffle([[c, 100], [d, 10], [u, 1]].filter((x) => x[0]));
    const enonce = parts.map(([k, v]) => (forme === 1 ? k * v : `(${k} × ${v})`)).join(" + ") + " = ___";
    const envers = Number(parts.map((x) => x[0]).join(""));
    return Object.assign(base, {
      id: `num:${enonce}`, type: "calcul", enonce, bonne: String(n),
      choix: choixNumeriques(n, [envers, 100 * c + 10 * u + d, n + 100, n + 10, n - 10], 4),
      indice: "Cherche d'abord les centaines, puis les dizaines, puis les unités.",
      explication: `${c} centaine${c > 1 ? "s" : ""}, ${d} dizaine${d > 1 ? "s" : ""}, ${u} unité${u > 1 ? "s" : ""} : ${n}`
    });
  }

  // Boîtes de cubes : barres de 10, plaques de 100 et cubes groupés par 5.
  function boites() {
    const petite = Math.random() < 0.5; // moins de 100 cubes, ou entre 100 et 200
    const total = (b) => 100 * b[0] + 10 * b[1] + b[2];
    const tirer = () => {
      const forme = rnd(0, 2);
      if (petite) return forme === 0 ? [0, rnd(5, 9), rnd(0, 4)] : forme === 1 ? [0, 0, rnd(9, 17) * 5] : [0, rnd(2, 5), rnd(15, 38)];
      return forme === 0 ? [0, rnd(11, 18), rnd(0, 9)] : forme === 1 ? [1, rnd(0, 3), rnd(20, 60)] : [1, rnd(4, 9), rnd(0, 9)];
    };
    const signe = (b) => `boite:${b.join(":")}`;
    if (Math.random() < 0.3) {
      const b = tirer(), n = total(b);
      return { id: `cub:compte:${b.join("-")}`, theme: "cub", type: "figure", figure: signe(b), consigne: "Combien de cubes dans la boîte ?",
        bonne: String(n), choix: choixNumeriques(n, [n + 10, n - 10, n + 5, n - 5, n + 1], 4),
        indice: "Une plaque : 100. Une barre : 10. Les petits cubes sont groupés par 5 : deux groupes font 10.",
        explication: `${[100 * b[0], 10 * b[1], b[2]].filter(Boolean).join(" + ")} = ${n}` };
    }
    let trois;
    do trois = [tirer(), tirer(), tirer()]; while (new Set(trois.map(total)).size < 3);
    const mots = trois.map(signe), n = trois.map(total);
    const ordre = [0, 1, 2].sort((a, b) => n[a] - n[b]);
    const plus = Math.random() < 0.5;
    return { id: `cub:${plus ? "plus" : "ordre"}:${n.join("-")}`, theme: "cub", type: "toucher", grille: true, mots,
      ordre: !plus, bons: plus ? [ordre[2]] : ordre,
      consigne: plus ? "Dans quelle boîte y a-t-il le plus de cubes ?" : "Touche les boîtes, du moins au plus de cubes",
      indice: "Compte chaque boîte. Une plaque : 100. Une barre : 10. Deux groupes de 5 petits cubes : 10.",
      explication: `De haut en bas : ${n.join(", ")} cubes.` };
  }

  function comparaison() {
    const c = rnd(1, 9), d = rnd(0, 9), u = rnd(0, 9);
    const n = 100 * c + 10 * d + u;
    const decompose = (x) => shuffle([100 * Math.floor(x / 100), 10 * (Math.floor(x / 10) % 10), x % 10].filter(Boolean)).join(" + ");
    let m = pick([100 * c + 10 * u + d, 100 * c + 10 * d + rnd(0, 9), 100 * c + 10 * rnd(0, 9) + u, 100 * rnd(1, 9) + rnd(0, 99), 10 * d + u, n]);
    if (m < 10) m = n + 1;
    let g = String(n), h = String(m);
    if (m === n || Math.random() < 0.35) { g = decompose(n); if (m !== n) h = decompose(m); }
    const bonne = n < m ? "<" : n > m ? ">" : "=";
    return {
      id: `cmp:${g}/${h}`, theme: "cmp", type: "calcul", consigne: "Quel signe faut-il ?",
      enonce: `${g} ___ ${h}`, bonne, choix: ["<", "=", ">"],
      indice: "Compare d'abord les centaines, puis les dizaines, puis les unités. Le signe s'ouvre du côté du plus grand.",
      explication: bonne === "=" ? `Les deux font ${n}.` : `${n} est plus ${n < m ? "petit" : "grand"} que ${m}.`
    };
  }

  function suites() {
    if (Math.random() < 0.4) {
      const n = pick([rnd(101, 998), 10 * rnd(11, 99), 100 * rnd(2, 9), 100 * rnd(1, 9) + 1, 100 * rnd(1, 9) + 99]);
      const avant = Math.random() < 0.5, r = avant ? n - 1 : n + 1;
      return calcul("suite", avant ? "Quel nombre vient juste avant ?" : "Quel nombre vient juste après ?",
        avant ? `___ , ${n}` : `${n} , ___`, r, [avant ? n + 1 : n - 1, r + 10, r - 10, r + 100],
        avant ? "Recule d'un seul pas." : "Avance d'un seul pas.", `${r} est juste ${avant ? "avant" : "après"} ${n}.`);
    }
    const pas = pick([1, 2, 5, 10, 10, 100]);
    const debut = pas === 100 ? 100 * rnd(1, 3) : pas * rnd(Math.ceil(100 / pas), Math.floor((990 - 6 * pas) / pas));
    const nombres = [0, 1, 2, 3, 4, 5, 6].map((i) => debut + i * pas);
    const v = rnd(0, 4), visibles = [v, v + 1, v + 2];
    const trou = pick([0, 1, 2, 3, 4, 5, 6].filter((i) => !visibles.includes(i)));
    const n = nombres[trou];
    return {
      id: `suite:${debut}:${pas}:${trou}:${v}`, theme: "suite", type: "droite", consigne: "Quel nombre se cache sur la droite ?",
      nombres, visibles, trou, bonne: String(n),
      choix: choixNumeriques(n, [n + pas, n - pas, n + 1, n - 1, n + 10], 4),
      indice: `Regarde l'écart entre ${nombres[v]} et ${nombres[v + 1]}. C'est toujours le même entre deux traits.`,
      explication: `On avance de ${pas} en ${pas} : ${nombres.slice(Math.max(0, trou - 1), trou + 2).join(", ")}.`
    };
  }

  /* ------------------------------- Fractions ------------------------------- */
  const PARTS = [2, 3, 4, 5, 6, 8, 10];
  const NOMS_FRACTIONS = { 2: "un demi", 3: "un tiers", 4: "un quart", 5: "un cinquième", 6: "un sixième", 8: "un huitième", 10: "un dixième" };
  function figure(n) {
    const formes = ["barre"];
    if (n <= 8) formes.push("disque");
    if (n % 2 === 0 && n > 2) formes.push("grille");
    return `fig:${pick(formes)}:${n}:${rnd(0, n - 1)}`;
  }

  function fractions() {
    const forme = rnd(0, 5);
    if (forme >= 4) { // plusieurs parts : 3/5, 6/8
      const n = pick([3, 4, 5, 6, 8]), k = rnd(2, n - 1);
      const dessin = (p, q) => `${pick(q <= 8 ? ["barre", "disque"] : ["barre"])}:${q}:0:${p}`;
      if (forme === 4) {
        const f = (a, b) => `${a}/${b}`;
        const pieges = [f(n - k, n), f(k, n - k), f(k, n + 1), f(k - 1, n), f(1, n)].filter((x) => x !== f(k, n) && !x.startsWith("0"));
        return { id: `frac:lire:${k}/${n}`, theme: "frac", type: "figure", consigne: "Quelle fraction est coloriée ?",
          figure: `fig:${dessin(k, n)}`, bonne: f(k, n), choix: shuffle([f(k, n), ...Array.from(new Set(pieges)).slice(0, 3)]),
          indice: "En bas : toutes les parts. En haut : les parts coloriées.", explication: `${k} parts coloriées sur ${n} : ${k}/${n}.` };
      }
      const autres = [[n - k, n], [1, n], [k, n + 1], [k - 1, n], [k + 1, n + 1], [1, n + 1], [n, n + 1]].filter(([p, q]) => p * n !== k * q);
      const vus = new Set(), fausses = [];
      for (const [p, q] of autres) { if (!vus.has(`${p}/${q}`) && fausses.length < 3) { vus.add(`${p}/${q}`); fausses.push(`fig:${dessin(p, q)}`); } }
      const bon = `fig:${dessin(k, n)}`, mots = shuffle([bon, ...fausses]);
      return { id: `frac:trouver:${k}/${n}`, theme: "frac", type: "toucher", grille: true, consigne: `Touche la figure coloriée aux ${k}/${n}`,
        mots, bons: [mots.indexOf(bon)], indice: `Cherche ${n} parts en tout, dont ${k} coloriées.`, explication: `${k}/${n} : ${k} parts coloriées sur ${n}.` };
    }
    if (forme === 0) { // toutes les façons de montrer un sixième
      const n = pick([3, 4, 5, 6]);
      const autres = PARTS.filter((x) => x !== n);
      const bonnes = [`1/${n}`, figure(n)];
      if (Math.random() < 0.5) { let f; do { f = figure(n); } while (f === bonnes[1]); bonnes.push(f); }
      const pieges = [String(n), figure(pick(autres)), `1/${pick(autres)}`, figure(pick(autres))];
      const mots = shuffle([...bonnes, ...Array.from(new Set(pieges)).slice(0, 6 - bonnes.length)]);
      return {
        id: `frac:tout:${n}:${bonnes.length}`, theme: "frac", type: "toucher", grille: true,
        consigne: `Touche les ${bonnes.length} cases qui montrent ${NOMS_FRACTIONS[n]}`, mots,
        bons: mots.map((m, i) => (bonnes.includes(m) ? i : -1)).filter((i) => i >= 0),
        indice: `On partage en ${n} parts égales et on en colorie une seule.`,
        explication: `${NOMS_FRACTIONS[n]}, c'est une part sur ${n}.`.replace(/^./, (x) => x.toUpperCase())
      };
    }
    if (forme === 1) { // ranger
      const choisis = shuffle(PARTS).slice(0, 4);
      const mots = choisis.map((n) => `1/${n}`);
      const ordre = choisis.slice().sort((x, y) => y - x);
      return {
        id: `frac:ordre:${ordre.join("-")}`, theme: "frac", type: "toucher", grille: true, ordre: true,
        consigne: "Touche de la plus petite à la plus grande", mots, bons: ordre.map((n) => choisis.indexOf(n)),
        indice: "Plus on partage en beaucoup de parts, plus chaque part est petite.",
        explication: ordre.map((n) => `1/${n}`).join(" < ")
      };
    }
    const n = pick(PARTS);
    return {
      id: `frac:lire:${n}`, theme: "frac", type: "figure", consigne: "Quelle fraction est coloriée ?",
      figure: figure(n), bonne: `1/${n}`,
      choix: shuffle([n, ...shuffle(PARTS.filter((x) => x !== n)).slice(0, 3)]).map((x) => `1/${x}`),
      indice: "Compte toutes les parts : c'est le nombre du bas.",
      explication: `${n} parts égales, une coloriée : 1/${n}, ${NOMS_FRACTIONS[n]}.`
    };
  }

  /* ------------------------------- Problèmes ------------------------------- */
  function probleme() {
    const liste = window.GRIMOIRE_MATHS.problemes;
    const i = rnd(0, liste.length - 1), p = liste[i];
    const a = rnd(p.a[0], p.a[1]), b = rnd(p.b[0], p.b[1]);
    const intrus = p.intrus ? rnd(p.intrus[0], p.intrus[1]) : null;
    const pa = p.pa ? rnd(p.pa[0], p.pa[1]) : 0, pb = p.pb ? rnd(p.pb[0], p.pb[1]) : 0;
    const texte = p.texte.replace("{a}", a).replace("{b}", b).replace("{intrus}", intrus).replace("{pa}", pa).replace("{pb}", pb);
    const achat = a * pa + b * pb;
    const T = {
      total: { r: a + b, pieges: [a - b, intrus !== null ? a + b + intrus : a + b + 10, a + b - 1, a + b - 10], schema: { tout: "?", parties: [a, b] },
        indice: "On réunit deux quantités : cherche le tout.", calcul: `${a} + ${b} = ${a + b}` },
      achats: { r: achat, pieges: [a * pa, b * pb, a + pa + b + pb, achat + 10, achat - pa], schema: { tout: "?", parties: [`${a} × ${pa}`, `${b} × ${pb}`] },
        indice: "Il faut deux multiplications, puis une addition.", calcul: `${a} × ${pa} + ${b} × ${pb} = ${achat}` },
      groupes: { r: a * b, pieges: [a + b, a * (b - 1), a * (b + 1), a * b + 10], schema: { tout: "?", parties: Array(a).fill(b), egales: true },
        indice: `Il y a ${a} fois la même quantité.`, calcul: `${a} × ${b} = ${a * b}` },
      partie: { r: a - b, pieges: [a + b, a - b + 10, a - b + 1, a - b - 1], schema: { tout: a, parties: [b, "?"] },
        indice: "On connaît le tout et une partie : cherche l'autre partie.", calcul: `${a} − ${b} = ${a - b}` }
    }[p.type];
    return {
      id: `prob:${i}:${a}:${b}:${pa}:${pb}`, theme: "prob", type: "probleme", consigne: "Problème", enonce: texte,
      bonne: String(T.r), choix: choixNumeriques(T.r, T.pieges, 4),
      schema: T.schema, indice: T.indice, explication: T.calcul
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
    if (window.GRIMOIRE_FRANCAIS.famillesInvariables && Math.random() < 0.15) {
      const F = FR().famillesInvariables, nom = pick(Object.keys(F)), n = rnd(2, 3);
      const bonnes = shuffle(F[nom]).slice(0, n);
      const autres = shuffle(Object.keys(F).filter((k) => k !== nom).flatMap((k) => F[k])).slice(0, 6 - n);
      const mots = shuffle([...bonnes, ...autres]);
      return { id: `inv:famille:${bonnes.slice().sort().join("+")}`, theme: "inv", type: "toucher", grille: true, mots,
        consigne: `Touche les ${n} mots ${nom}`, bons: mots.map((m, i) => (bonnes.includes(m) ? i : -1)).filter((i) => i >= 0),
        indice: { "de lieu": "Ils répondent à la question « où ? ».", "de quantité": "Ils répondent à la question « combien ? ».", "de cause": "Ils servent à demander ou à donner une raison." }[nom],
        explication: `Mots ${nom} : ${bonnes.join(", ")}.` };
    }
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
    imp: ["Autrefois,", "Avant,", "Chaque été,"],
    pc: ["Hier,", "Ce matin,", "Samedi dernier,", "Hier soir,"]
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
    const forme = Math.random();
    if (forme < 0.2) {
      const [texte, bonne, pieges] = pick(GR().devinettes);
      return { id: `sss:dev:${bonne}`, theme: "sss", type: "phrase", consigne: "Devinette : trouve le mot bien écrit", enonce: texte, bonne,
        choix: shuffle([bonne, ...pieges]), indice: "Entre deux voyelles, ss fait « sss » et un seul s fait « zzz ».", explication: `C'est ${bonne}.` };
    }
    if (forme < 0.4) {
      const [phrase, bonne, autre] = pick(GR().paires);
      return { id: `sss:paire:${phrase}`, theme: "sss", type: "phrase", consigne: `Choisis : ${[bonne, autre].sort().join(" ou ")}`, enonce: phrase, bonne,
        choix: [bonne, autre].sort(), indice: "Lis les deux mots : ss fait « sss », un seul s fait « zzz ». Lequel va dans la phrase ?",
        explication: phrase.replace("___", bonne) };
    }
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
    pro: ["pronom personnel", "Il remplace un nom : je, tu, il, elle, nous, vous, ils, elles."],
    adj: ["adjectif", "Il dit comment est le nom. On peut mettre « il est » ou « elle est » devant."]
  };

  function nature() {
    const forme = Math.random();
    if (forme < 0.15) {
      const [np, bonne, pieges] = pick(GR().nomsPropres);
      return { id: `nature:np:${np}`, theme: "nature", type: "mot", consigne: "Quel nom commun va avec ce nom propre ?", enonce: np, bonne,
        choix: shuffle([bonne, ...pieges]), indice: "Le nom propre est le nom précis, avec une majuscule. Le nom commun dit ce que c'est, en général.",
        explication: `« ${np} » est un nom propre, « ${bonne} » est un nom commun.` };
    }
    if (forme < 0.45) {
      const cle = pick(Object.keys(GR().motsSeuls)), mot = pick(GR().motsSeuls[cle]);
      const [bonne, astuce] = NATURES[cle];
      return { id: `nature:mot:${mot}`, theme: "nature", type: "mot", consigne: "Quelle est la nature de ce mot ?", enonce: mot, bonne,
        choix: shuffle([bonne, ...shuffle(Object.values(NATURES).map((n) => n[0]).filter((n) => n !== bonne)).slice(0, 3)]),
        indice: astuce, explication: `« ${mot} » : ${bonne}. ${astuce}` };
    }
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

  function infinitif() {
    if (Math.random() < 0.5) {
      const [forme, bonne, pieges] = pick(GR().infinitifs);
      return { id: `verbe:inf:${forme}`, theme: "verbe", type: "mot", consigne: "Quel est l'infinitif de ce verbe ?", enonce: forme, bonne,
        choix: shuffle([bonne, ...pieges]), indice: "Dis « il faut… » devant le verbe.", explication: `« ${forme} » : il faut ${bonne}.` };
    }
    const conjugues = Math.random() < 0.4, n = rnd(2, 3);
    const bonnes = shuffle(conjugues ? GR().verbesConjugues : GR().verbesInfinitif).slice(0, n);
    const autres = conjugues ? GR().verbesInfinitif : [...GR().verbesConjugues, ...GR().fauxInfinitifs];
    const mots = shuffle([...bonnes, ...shuffle(autres).slice(0, 6 - n)]);
    return { id: `verbe:tri:${bonnes.slice().sort().join("+")}`, theme: "verbe", type: "toucher", grille: true, mots,
      consigne: conjugues ? `Touche les ${n} verbes conjugués` : `Touche les ${n} verbes à l'infinitif`,
      bons: mots.map((m, i) => (bonnes.includes(m) ? i : -1)).filter((i) => i >= 0),
      indice: "À l'infinitif, le verbe finit par -er, -ir, -re ou -oir, et on peut dire « il faut » devant.",
      explication: `C'était : ${bonnes.join(", ")}.` };
  }

  function verbeSujet() {
    if (Math.random() < 0.4) return infinitif();
    const [groupes, s, v, inf, pieges] = pick(GR().verbeSujet);
    const phrase = groupes.join(" "), verbe = sansPonctuation(groupes[v]), sujet = groupes[s];
    const forme = rnd(0, 2);
    const base = { id: `verbe:${forme}:${phrase}`, theme: "verbe" };
    if (forme === 0) {
      const mots = phrase.split(" ");
      return Object.assign(base, { type: "toucher", consigne: "Touche le verbe conjugué", mots, bons: [mots.findIndex((m) => sansPonctuation(m) === verbe)],
        indice: "Change le temps de la phrase : hier, demain… Le mot qui change est le verbe.", explication: `Le verbe est « ${verbe} » (${inf}).` });
    }
    if (forme === 1) {
      return Object.assign(base, { type: "toucher", consigne: "Touche le sujet du verbe", mots: groupes, cible: verbe, bons: [s],
        indice: `Pose la question : qui est-ce qui ${verbe} ?`, explication: `Le sujet de « ${verbe} » est « ${sujet} ».` });
    }
    return Object.assign(base, { type: "phrase", consigne: "Quel est l'infinitif du verbe en couleur ?", enonce: phrase, cible: verbe, bonne: inf,
      choix: shuffle([inf, ...pieges]), indice: "L'infinitif, c'est le nom du verbe. Dis : « il faut… ».", explication: `« ${verbe} » : c'est le verbe ${inf}.` });
  }

  function pronom() {
    const [sujet, suite, bonne] = pick(GR().pronoms);
    const proche = { il: "ils", ils: "il", elle: "elles", elles: "elle", nous: "vous", vous: "nous" }[bonne];
    const autres = shuffle(["il", "elle", "ils", "elles", "nous", "vous"].filter((x) => x !== bonne && x !== proche)).slice(0, 2);
    return {
      id: `pron:${sujet}`, theme: "pron", type: "phrase", consigne: "Par quel pronom remplacer le sujet en couleur ?",
      enonce: `${sujet} ${suite}`, cible: sujet, bonne, choix: shuffle([bonne, proche, ...autres]),
      indice: "Un seul ou plusieurs ? Masculin ou féminin ? Avec « et moi », c'est nous. Avec « et toi », c'est vous.",
      explication: `« ${sujet} », c'est « ${bonne} » : ${bonne} ${suite}`
    };
  }

  function ponctuation() {
    if (Math.random() < 0.5) {
      const [phrase, bonne] = pick(GR().points);
      return { id: `ponct:${phrase}`, theme: "ponct", type: "phrase", consigne: "Quel point faut-il ?", enonce: `${phrase} ___`,
        bonne, choix: [".", "?"], indice: "Est-ce qu'on pose une question ? Si oui, il faut un point d'interrogation.",
        explication: `${phrase}${bonne === "?" ? " ?" : "."}` };
    }
    const phrases = pick(GR().textes);
    const mots = [], bons = [];
    phrases.forEach((p) => { bons.push(mots.length); mots.push(...(p + ".").split(" ")); });
    return { id: `ponct:majuscules:${phrases[0]}`, theme: "ponct", type: "toucher", consigne: `Touche les ${bons.length} mots qui prennent une majuscule`,
      mots, bons, indice: "Une phrase commence par une majuscule. Cherche les points : une nouvelle phrase commence juste après.",
      explication: phrases.map((p) => majuscule(p) + ".").join(" ") };
  }

  // Former le passé composé : auxiliaire + participe passé.
  function passeCompose() {
    const v = pick(FR().verbes);
    const pp = v.pp || v.inf.slice(0, -2) + (v.g === 2 ? "i" : "é");
    const avecEtre = v.aux === "être";
    // Avec être, le participe s'accorde : on garde les sujets dont on connaît le genre et le nombre.
    const pronoms = avecEtre ? PERSONNES.filter((x) => ["il", "elle", "ils", "elles"].includes(x.p)) : PERSONNES;
    const sujet = Math.random() < 1 / 3 ? pick(FR().sujets.filter((x) => !avecEtre || /^(ils?|elles?)$/.test(x[1]))) : null;
    const pron = sujet ? sujet[1] : pick(pronoms).p;
    const i = PERSONNES.find((x) => x.p === pron).i;
    const auxiliaire = (inf) => FR().verbes.find((x) => x.inf === inf).pres;
    const [bon, autre] = avecEtre ? [auxiliaire("être"), auxiliaire("avoir")] : [auxiliaire("avoir"), auxiliaire("être")];
    const accord = { elle: "e", ils: "s", elles: "es" }[pron] || "";
    const bonne = `${bon[i]} ${pp}${avecEtre ? accord : ""}`;
    const pieges = [`${bon[i]} ${v.inf}`, `${autre[i]} ${pp}`];
    if (avecEtre) pieges.push(...shuffle(["", "e", "s", "es"].filter((x) => x !== accord)).slice(0, 1).map((x) => `${bon[i]} ${pp}${x}`));
    else pieges.push(`${pick(bon.filter((x) => x !== bon[i]))} ${pp}`);
    const nom = sujet ? sujet[0] : pron === "je" ? "j'" : pron;
    const enonce = `${pick(CONTEXTES.pc)} ${nom}${nom === "j'" ? "" : " "}___ ${v.suite}.`;
    return {
      id: `pc:${v.inf}:${nom}`, theme: "pc", type: "phrase", consigne: `Conjugue « ${v.inf} » au passé composé`, enonce, bonne,
      choix: shuffle([bonne, ...pieges]),
      indice: avecEtre
        ? `« ${v.inf} » se conjugue avec être. Le participe s'accorde avec le sujet : -e au féminin, -s au pluriel.`
        : "Il faut deux mots : le verbe avoir au présent, puis le participe passé (chanté, fini, pris…).",
      explication: enonce.replace("___", bonne)
    };
  }

  function passeOuImparfait() {
    const [phrase, inf, bonne, temps, signal, pieges] = pick(FR().passes);
    return {
      id: `pci:${phrase}`, theme: "pci", type: "phrase", consigne: `Verbe « ${inf} » : passé composé ou imparfait ?`, enonce: phrase, bonne,
      choix: shuffle([bonne, ...pieges]),
      indice: "Une habitude, qui se répétait : imparfait. Une action finie, arrivée une fois : passé composé.",
      explication: `« ${signal} » : ${temps === "imp" ? "c'était une habitude, donc imparfait" : "c'est arrivé une fois, donc passé composé"}. On écrit « ${bonne} ».`
    };
  }

  function etreAvoirAller() {
    if (Math.random() < 0.4) {
      const [phrase, bonne, autre] = pick(FR().etreOuAvoir);
      const reste = shuffle(["es", "est", "sommes", "êtes", "sont", "as", "a", "avons", "avez", "ont"].filter((f) => f !== bonne && f !== autre)).slice(0, 2);
      return { id: `eaa:ou:${phrase}`, theme: "eaa", type: "phrase", consigne: "Être ou avoir au présent ?", enonce: phrase, bonne,
        choix: shuffle([bonne, autre, ...reste]), indice: "Essaie à l'imparfait : « était » ou « avait » ? Puis choisis la bonne personne.", explication: phrase.replace("___", bonne) };
    }
    const [phrase, bonne, inf] = pick(FR().etreAvoirAller);
    const formes = Array.from(new Set(FR().verbes.find((v) => v.inf === inf).pres));
    return { id: `eaa:${phrase}`, theme: "eaa", type: "phrase", consigne: `Le verbe ${inf} au présent`, enonce: phrase, bonne,
      choix: shuffle([bonne, ...shuffle(formes.filter((f) => f !== bonne)).slice(0, 3)]),
      indice: `Récite le verbe ${inf} dans ta tête : je…, tu…, il…, nous…, vous…, ils…`, explication: phrase.replace("___", bonne) };
  }

  function terminaison() {
    let phrase, bonne;
    if (Math.random() < 0.5) [phrase, bonne] = pick(FR().terminaisons);
    else {
      const v = pick(FR().verbes.filter((x) => x.g === 1 && !/ger$/.test(x.inf) && !/^[aeiouhéè]/.test(x.inf)));
      const p = pick(PERSONNES);
      phrase = `${majuscule(p.p)} ${v.inf.slice(0, -2)}___ ${v.suite}.`; bonne = TERM.pres1[p.i];
    }
    const autres = shuffle(["e", "es", "ons", "ez", "ent"].filter((t) => t !== bonne)).slice(0, 3);
    return { id: `term:${phrase}`, theme: "term", type: "phrase", consigne: "Mets la bonne terminaison", enonce: phrase, bonne, choix: shuffle([bonne, ...autres]),
      indice: "Regarde le sujet. Avec tu, souvent -s. Avec nous, -ons. Avec vous, -ez. Avec ils ou elles, -ent. Attention aux verbes spéciaux !",
      explication: phrase.replace("___", bonne) };
  }

  function adjectifOuNom() {
    const [phrase, mot, code] = pick(GR().adjectifOuNom);
    const bonne = NATURES[code][0];
    return { id: `adj:ounom:${phrase}`, theme: "adj", type: "phrase", consigne: "Le mot en couleur : adjectif ou nom commun ?", enonce: phrase, cible: mot,
      bonne, choix: ["adjectif", "nom commun"], indice: "Un nom commun a son déterminant : un, le, mon… Un adjectif accompagne un nom, et on peut le supprimer.",
      explication: `Ici, « ${mot} » est un ${bonne}.` };
  }

  function accordAdjectif() {
    const a = pick(GR().accords), [groupe, rang] = pick(a.groupes);
    const bonne = a.formes[rang];
    return { id: `adj:accord:${groupe}:${bonne}`, theme: "adj", type: "mot", consigne: "Accorde l'adjectif avec le nom", enonce: groupe, bonne,
      choix: a.formes.slice(), indice: "Féminin : on ajoute souvent un e. Pluriel : on ajoute un s.", explication: `${groupe.replace("___", bonne)} : ${Object.values(GENRES)[rang]}.` };
  }

  function questions() {
    if (Math.random() < 0.5) {
      const [reponse, trou, bonne, pieges] = pick(GR().motsQuestions);
      return { id: `quest:${reponse}`, theme: "quest", type: "phrase", consigne: `Réponse : « ${reponse} »`, enonce: trou, bonne,
        choix: shuffle([bonne, ...pieges]), indice: "Où : un lieu. Quand : un moment. Pourquoi : une raison. Combien : un nombre.",
        explication: `${trou.replace("___", bonne)} ${reponse}` };
    }
    const [parlee, trou, bonne, pieges] = pick(GR().tournures);
    const inverse = !bonne.startsWith("Est-ce");
    return { id: `quest:${bonne}:${trou}`, theme: "quest", type: "phrase", consigne: `Demande autrement : « ${parlee} »`, enonce: trou, bonne,
      choix: shuffle([bonne, ...pieges]),
      indice: inverse ? "Le verbe passe devant, avec un trait d'union. Entre deux voyelles : -t-." : "On écrit « est-ce que », et « est-ce qu' » devant une voyelle.",
      explication: trou.replace("___", bonne) };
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
    comp: { matiere: "potions", nom: "Compléments", court: "Compléments", fab: () => complement() },
    tete: { matiere: "potions", nom: "Calcul de tête", court: "De tête", fab: () => deTete() },
    dbl: { matiere: "potions", nom: "Doubles", court: "Doubles", fab: () => doubles() },
    dix: { matiere: "potions", nom: "Fois 10, 100, 1000", court: "Fois 10, 100…", fab: () => foisDix() },
    pos: { matiere: "potions", nom: "Opérations posées", court: "Posées", fab: () => posee() },
    num: { matiere: "potions", nom: "Centaines, dizaines, unités", court: "Numération", fab: () => numeration() },
    cub: { matiere: "potions", nom: "Boîtes de cubes", court: "Boîtes de cubes", fab: () => boites() },
    cmp: { matiere: "potions", nom: "Comparer", court: "Comparer", fab: () => comparaison() },
    suite: { matiere: "potions", nom: "Droite graduée", court: "Droite graduée", fab: () => suites() },
    frac: { matiere: "potions", nom: "Fractions", court: "Fractions", fab: () => fractions() },
    prob: { matiere: "potions", nom: "Problèmes", court: "Problèmes", fab: () => probleme() },
    homo: { matiere: "formules", nom: "Homophones", court: "Homophones", fab: () => homophone("homo", FR().homophones) },
    jum: { matiere: "formules", nom: "Mots jumeaux", court: "Mots jumeaux", fab: () => homophone("jum", GR().jumeaux) },
    sss: { matiere: "formules", nom: "s ou ss", court: "S ou SS", fab: () => sOuSs() },
    nature: { matiere: "formules", nom: "Nature des mots", court: "Nature des mots", fab: () => nature() },
    adj: { matiere: "formules", nom: "Adjectifs", court: "Adjectifs", fab: () => pick([adjectifsListe, adjectifsPhrase, adjectifNom, adjectifOuNom, accordAdjectif])() },
    verbe: { matiere: "formules", nom: "Verbe et sujet", court: "Verbe et sujet", fab: () => verbeSujet() },
    pron: { matiere: "formules", nom: "Pronoms", court: "Pronoms", fab: () => pronom() },
    quest: { matiere: "formules", nom: "Poser des questions", court: "Questions", fab: () => questions() },
    ponct: { matiere: "formules", nom: "Points et majuscules", court: "Points et majuscules", fab: () => ponctuation() },
    pc: { matiere: "formules", nom: "Passé composé", court: "Passé composé", fab: () => passeCompose() },
    pci: { matiere: "formules", nom: "Passé composé ou imparfait", court: "Quel passé ?", fab: () => passeOuImparfait() },
    eaa: { matiere: "formules", nom: "Être, avoir, aller", court: "Être, avoir, aller", fab: () => etreAvoirAller() },
    term: { matiere: "formules", nom: "Terminaisons", court: "Terminaisons", fab: () => terminaison() },
    genre: { matiere: "formules", nom: "Genre et nombre", court: "Genre et nombre", fab: () => genreNombre() },
    inv: { matiere: "formules", nom: "Mots invariables", court: "Mots invariables", fab: () => invariable() },
    pres: { matiere: "formules", nom: "Présent", court: "Présent", fab: () => conjugaison("pres") },
    imp: { matiere: "formules", nom: "Imparfait", court: "Imparfait", fab: () => conjugaison("imp") },
    sem: { matiere: "formules", nom: "Mots de la semaine", court: "Mots de la semaine", fab: () => motSemaine() }
  };

  window.Questions = { THEMES, shuffle, pick, rnd };
})();
