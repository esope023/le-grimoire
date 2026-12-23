/* Le Grimoire — figures de maths : fractions, droite graduée, schéma en barre, opération posée */
(function () {
  "use strict";

  const ENCRE = "#2B1D12", PRUNE = "#7A3B6E", VIDE = "#FFF9E8", OR = "#C9953F", VERT = "#2F7A5B";
  const svg = (l, h, contenu, nom) => `<svg width="${l}" height="${h}" viewBox="0 0 ${l} ${h}" role="img" aria-label="${nom}">${contenu}</svg>`;

  // Figure partagée en n parts égales. code : "barre:4:1" (forme, parts, première part coloriée) ;
  // « barre:5:0:3 » colorie 3 parts sur 5.
  function fraction(code, grand) {
    const [forme, n, k, combien = 1] = code.split(":").map((x, i) => (i ? Number(x) : x));
    const pleine = (i) => (i - k + n) % n < combien;
    const trait = `stroke="${ENCRE}" stroke-width="3"`;
    const nom = `Figure en ${n} parts égales, ${combien} coloriée${combien > 1 ? "s" : ""}`;
    let s = "";
    if (forme === "disque") {
      const d = grand ? 150 : 72, r = d / 2 - 2, c = d / 2;
      for (let i = 0; i < n; i++) {
        const p = (j) => { const a = (2 * Math.PI * j) / n - Math.PI / 2; return `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`; };
        s += `<path d="M${c} ${c} L${p(i)} A${r} ${r} 0 0 1 ${p(i + 1)} Z" fill="${pleine(i) ? PRUNE : VIDE}" ${trait}/>`;
      }
      return svg(d, d, s, nom);
    }
    const rangs = forme === "grille" ? 2 : 1, cols = n / rangs;
    const L = grand ? (forme === "grille" ? 300 : 540) : (forme === "grille" ? 130 : 200);
    const H = grand ? (forme === "grille" ? 120 : 80) : (forme === "grille" ? 60 : 44);
    for (let i = 0; i < n; i++) {
      s += `<rect x="${2 + ((i % cols) * (L - 4)) / cols}" y="${2 + (Math.floor(i / cols) * (H - 4)) / rangs}" width="${(L - 4) / cols}" height="${(H - 4) / rangs}" fill="${pleine(i) ? PRUNE : VIDE}" ${trait}/>`;
    }
    return svg(L, H, s, nom);
  }

  // Boîte de cubes « plaques:barres:cubes » ; les petits cubes sont groupés par 5, sur deux lignes.
  function boite(code) {
    const [c, d, u] = code.split(":").map(Number);
    const trait = `stroke="${ENCRE}"`, pas = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    let s = "", x = 2;
    for (let i = 0; i < c; i++) {
      s += `<rect x="${x}" y="2" width="60" height="60" fill="#A9D3BC" ${trait} stroke-width="1.5"/>`;
      s += `<path d="${pas.map((k) => `M${x + 6 * k} 2v60M${x} ${2 + 6 * k}h60`).join("")}" ${trait} stroke-width="0.6"/>`;
      x += 68;
    }
    for (let i = 0; i < d; i++) {
      if (i && i % 5 === 0) x += 4;
      s += `<rect x="${x}" y="2" width="7" height="60" fill="#A9C6E8" ${trait} stroke-width="1.2"/>`;
      s += `<path d="${pas.map((k) => `M${x} ${2 + 6 * k}h7`).join("")}" ${trait} stroke-width="0.6"/>`;
      x += 10;
    }
    if (d) x += 5;
    for (let i = 0; i < u; i++) {
      const g = Math.floor(i / 5), [dx, dy] = [[0, 0], [16, 0], [8, 8], [0, 16], [16, 16]][i % 5];
      s += `<rect x="${x + Math.floor(g / 2) * 31 + dx}" y="${4 + (g % 2) * 33 + dy}" width="7" height="7" fill="#F0C56B" ${trait} stroke-width="1.2"/>`;
    }
    return svg(290, 64, s, "Boîte de cubes").replace("<svg ", '<svg preserveAspectRatio="xMinYMid meet" ');
  }

  // Droite graduée : 7 nombres, trois sont écrits, on cherche celui du « ? ».
  function droite(q, rempli) {
    let s = `<line x1="6" y1="34" x2="594" y2="34" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`;
    q.nombres.forEach((n, i) => {
      const x = 48 + i * 84;
      s += `<line x1="${x}" y1="22" x2="${x}" y2="46" stroke="${ENCRE}" stroke-width="4"/>`;
      if (i === q.trou) s += `<text x="${x}" y="88" text-anchor="middle" font-size="36" font-weight="700" fill="${rempli ? VERT : OR}">${rempli ? n : "?"}</text>`;
      else if (q.visibles.includes(i)) s += `<text x="${x}" y="86" text-anchor="middle" font-size="30" font-weight="700" fill="${ENCRE}">${n}</text>`;
    });
    return svg(600, 100, s, "Droite graduée");
  }

  // Schéma en barre des problèmes, comme en classe : le tout au-dessus, les parties dessous.
  function schema(sc) {
    const n = sc.parties.length, L = 480;
    const poids = sc.egales ? sc.parties.map(() => 1) : [1.3, 1];
    const somme = poids.reduce((a, b) => a + b, 0);
    let x = 0, s = "";
    const clair = "#EFE5CC", or = "#EBC06A";
    s += `<text x="${L / 2}" y="20" text-anchor="middle" font-size="22" font-weight="700" fill="${sc.tout === "?" ? or : clair}">${sc.tout}</text>`;
    s += `<path d="M4 32 V26 H${L - 4} V32" fill="none" stroke="${clair}" stroke-width="2"/>`;
    for (let i = 0; i < n; i++) {
      const w = (L * poids[i]) / somme;
      s += `<rect x="${x + 2}" y="36" width="${w - 4}" height="36" rx="6" fill="#3E3768" stroke="${clair}" stroke-width="2"/>`;
      s += `<text x="${x + w / 2}" y="62" text-anchor="middle" font-size="22" font-weight="700" fill="${sc.parties[i] === "?" ? or : clair}">${sc.parties[i]}</text>`;
      x += w;
    }
    return svg(L, 76, s, "Schéma du problème");
  }

  const chiffres = (n) => String(n).padStart(3, "0").split("").map(Number).reverse(); // unités d'abord

  // Le nombre du haut, celui du bas et le résultat. Dans une addition à trous, c'est celui du bas qu'on cherche.
  const lignes = (q) => (q.trous ? [q.a, Number(q.bonne), q.total] : [q.a, q.b, Number(q.bonne)]);

  // Retenues : retenues[i] = ce que la colonne i envoie à la colonne suivante.
  function retenues(q) {
    const [A, B] = lignes(q), a = chiffres(A), b = chiffres(B), out = [];
    let r = 0;
    for (let i = 0; i < 3; i++) {
      if (q.op === "×") r = Math.floor((a[i] * B + r) / 10);
      else if (q.op === "+") r = a[i] + b[i] + r > 9 ? 1 : 0;
      else r = a[i] < b[i] + r ? 1 : 0;
      out.push(r);
    }
    return out;
  }

  // Opération posée ; « faites » = nombre de colonnes déjà remplies en partant des unités.
  function posee(q, faites) {
    const [A, B, R] = lignes(q);
    const a = chiffres(A), b = chiffres(B), res = chiffres(R), r = retenues(q);
    const cherche = (i, n) => (faites > i ? `<b class="fait">${n}</b>` : `<b class="${faites === i ? "ici" : "vide"}">${faites === i ? "?" : ""}</b>`);
    let haut = "<i></i>", l1 = "<i></i>", l2 = `<b>${q.op}</b>`, l3 = "<i></i>";
    for (let i = 2; i >= 0; i--) {
      const recue = i > 0 && faites >= i && r[i - 1];
      haut += `<small>${recue && q.op !== "−" ? `+${r[i - 1]}` : ""}</small>`;
      l1 += `<b>${q.op === "−" && faites > i && r[i] ? "<sup>1</sup>" : ""}${i >= String(A).length ? "" : a[i]}</b>`;
      l2 += q.trous ? cherche(i, b[i]) : `<b>${i >= String(B).length ? "" : b[i]}${recue && q.op === "−" ? "<sub>+1</sub>" : ""}</b>`;
      l3 += q.trous ? `<b>${res[i]}</b>` : cherche(i, res[i]);
    }
    return `<span class="op-posee">${haut}${l1}${l2}<span class="trait"></span>${l3}</span>`;
  }

  // Coup de pouce pour la colonne en cours.
  function aidePosee(q, col) {
    const [A, B, R] = lignes(q);
    const a = chiffres(A)[col], b = chiffres(B)[col], r = col > 0 ? retenues(q)[col - 1] : 0;
    const nom = ["unités", "dizaines", "centaines"][col];
    if (q.op === "×") {
      if (col >= String(A).length) return "Il reste la retenue : écris-la.";
      return `${B} × ${a}${r ? `, puis ajoute la retenue ${r}` : ""}. ${a * B + r > 9 && col < 2 ? "Écris le chiffre des unités et retiens l'autre." : ""}`;
    }
    if (q.trous) {
      const t = chiffres(R)[col], base = a + r;
      return `Les ${nom} : ${a}${r ? " + 1 de retenue" : ""} + combien font ${t >= base ? t : t + 10} ?`;
    }
    if (q.op === "+") {
      return `Les ${nom} : ${a} + ${b}${r ? " + 1 de retenue" : ""}. ${a + b + r > 9 ? "Écris le chiffre des unités et retiens 1." : ""}`;
    }
    const bas = b + r;
    return `Les ${nom} : ${a} − ${bas}${r ? ` (${b} + 1 de retenue)` : ""}. ${a < bas ? `Impossible ! Prends 10 de plus en haut : ${a + 10} − ${bas}.` : ""}`;
  }

  // Étiquettes 1000, 100, 10, 1 mélangées.
  const jetons = (q) => `<span class="jetons">${q.jetons.map((j) => `<b class="j${j}">${j}</b>`).join("")}</span>`;

  // Cubes, plaques, barres et petits cubes, comme le matériel de classe.
  function blocs(q) {
    const [m, c, d, u] = q.blocs;
    const trait = `stroke="${ENCRE}" stroke-width="2"`;
    let x = 4, s = "";
    for (let i = 0; i < m; i++) {
      s += `<path d="M${x} 32 L${x + 18} 14 H${x + 92} L${x + 74} 32 Z M${x + 74} 32 L${x + 92} 14 V88 L${x + 74} 106 Z" fill="#5A3E22" ${trait}/><rect x="${x}" y="32" width="74" height="74" fill="#D9A8CC" ${trait}/>`;
      for (let k = 1; k < 5; k++) s += `<path d="M${x + k * 14.8} 32 V106 M${x} ${32 + k * 14.8} H${x + 74}" stroke="${ENCRE}" stroke-width="0.8"/>`;
      x += 106;
    }
    const rang = c > 6 ? Math.ceil(c / 2) : 3;
    for (let i = 0; i < c; i++) {
      const px = x + (i % rang) * 54, py = 4 + Math.floor(i / rang) * 54;
      s += `<rect x="${px}" y="${py}" width="48" height="48" fill="#A9D3BC" ${trait}/>`;
      for (let k = 1; k < 5; k++) s += `<path d="M${px + k * 9.6} ${py} V${py + 48} M${px} ${py + k * 9.6} H${px + 48}" stroke="${ENCRE}" stroke-width="0.8"/>`;
    }
    if (c) x += Math.min(c, rang) * 54 + 10;
    for (let i = 0; i < d; i++) s += `<rect x="${x + i * 16}" y="6" width="11" height="98" fill="#A9C6E8" ${trait}/>`;
    if (d) x += d * 16 + 10;
    for (let i = 0; i < u; i++) s += `<rect x="${x + (i % 3) * 20}" y="${6 + Math.floor(i / 3) * 20}" width="14" height="14" fill="#F0C56B" ${trait}/>`;
    if (u) x += Math.min(u, 3) * 20;
    return svg(Math.max(x + 4, 60), 110, s, "Cubes, plaques, barres et unités");
  }

  function tableau(q, rempli) {
    return `<span class="cdu"><span>centaines</span><span>dizaines</span><span>unités</span>${q.cdu.map((n) => `<b>${n}</b>`).join("")}</span>
      <span class="cdu-total">= <span class="trou ${rempli ? "rempli" : ""}">${rempli ? q.bonne : "?"}</span></span>`;
  }

  window.Figures = { fraction, boite, droite, jetons, blocs, schema, posee, aidePosee, tableau, chiffres };
})();
