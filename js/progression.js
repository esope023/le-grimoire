/* Le Grimoire — progression, gardée uniquement sur la console (localStorage) */
(function () {
  "use strict";

  const CLE = "grimoire.v1";
  const JOUR = 86400000;

  const TRESORS = [
    { id: "plume", nom: "La plume d'argent", etoiles: 3 },
    { id: "fiole", nom: "La fiole d'étoiles", etoiles: 10 },
    { id: "chaudron", nom: "Le chaudron de cuivre", etoiles: 20 },
    { id: "chapeau", nom: "Le chapeau pointu", etoiles: 32 },
    { id: "chouette", nom: "La chouette de nuit", etoiles: 46 },
    { id: "baguette", nom: "La baguette de saule", etoiles: 62 },
    { id: "sablier", nom: "Le sablier d'or", etoiles: 80 },
    { id: "carte", nom: "La carte du ciel", etoiles: 100 },
    { id: "balai", nom: "Le balai volant", etoiles: 125 },
    { id: "cle", nom: "La clé des étoiles", etoiles: 155 },
    { id: "dragon", nom: "Le dragon de poche", etoiles: 190 },
    { id: "couronne", nom: "La couronne de lune", etoiles: 230 }
  ];

  const defaut = () => ({
    etoiles: 0,
    points: 0,
    serie: { jours: 0, dernier: null },
    tresors: [],
    niveaux: { add: 1, sub: 1 },
    erreurs: [], // { q, due, boite }
    stats: {}, // theme -> { seances, bonnes, total }
    historique: [], // { date, theme, bonnes, total }
    reglages: { musique: true, bruitages: true, inverserAB: false }
  });

  let etat;
  try {
    etat = Object.assign(defaut(), JSON.parse(localStorage.getItem(CLE) || "{}"));
    etat.reglages = Object.assign(defaut().reglages, etat.reglages);
    // Anciennes questions de majuscules, affichées sans les points : on ne les repropose plus.
    etat.erreurs = etat.erreurs.filter((e) => !e.q.id.startsWith("ponct:texte:"));
  } catch (e) {
    etat = defaut();
  }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* plein */ } };

  // Demande au navigateur de ne pas effacer les données.
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

  const aujourdhui = (d = new Date()) => {
    const z = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  };
  const hier = () => aujourdhui(new Date(Date.now() - JOUR));

  function serieActuelle() {
    const d = etat.serie.dernier;
    return d === aujourdhui() || d === hier() ? etat.serie.jours : 0;
  }

  function erreursDues(themes) {
    const now = Date.now();
    return etat.erreurs.filter((e) => e.due <= now && themes.includes(e.q.theme));
  }

  function noterErreur(q) {
    const ex = etat.erreurs.find((e) => e.q.id === q.id);
    const due = Date.now() + 2 * JOUR - 4 * 3600000; // revient dans 2 jours (un peu avant)
    if (ex) { ex.due = due; ex.boite = 1; ex.q = q; }
    else etat.erreurs.push({ q, due, boite: 1 });
    if (etat.erreurs.length > 200) etat.erreurs.splice(0, etat.erreurs.length - 200);
  }

  function noterReussite(q) {
    const ex = etat.erreurs.find((e) => e.q.id === q.id);
    if (!ex || ex.due > Date.now()) return;
    if (ex.boite >= 2) etat.erreurs = etat.erreurs.filter((e) => e !== ex);
    else { ex.boite = 2; ex.due = Date.now() + 5 * JOUR - 4 * 3600000; }
  }

  function etoilesPour(bonnes, total) {
    const r = bonnes / total;
    return r >= 0.9 ? 3 : r >= 0.6 ? 2 : 1; // toujours au moins une étoile
  }

  // Fin de séance : met tout à jour et renvoie le bilan à afficher.
  function finSeance(themeSeance, resultats) {
    const total = resultats.length;
    const bonnes = resultats.filter((r) => r.premier).length;
    const etoiles = etoilesPour(bonnes, total);
    const points = bonnes * 2;
    const t = aujourdhui();
    if (etat.serie.dernier !== t) {
      etat.serie.jours = etat.serie.dernier === hier() ? etat.serie.jours + 1 : 1;
      etat.serie.dernier = t;
    }
    etat.etoiles += etoiles;
    etat.points += points;

    for (const r of resultats) {
      const th = r.q.theme;
      const s = (etat.stats[th] = etat.stats[th] || { seances: 0, bonnes: 0, total: 0 });
      s.total++; if (r.premier) s.bonnes++;
      if (r.premier) noterReussite(r.q); else noterErreur(r.q);
    }
    const themesVus = new Set(resultats.map((r) => r.q.theme));
    themesVus.forEach((th) => etat.stats[th].seances++);

    // Niveau des calculs : monte après une très bonne séance, redescend en douceur.
    for (const th of ["add", "sub"]) {
      const rs = resultats.filter((r) => r.q.theme === th);
      if (rs.length < 4) continue;
      const ok = rs.filter((r) => r.premier).length / rs.length;
      if (ok >= 0.9) etat.niveaux[th] = Math.min(3, etat.niveaux[th] + 1);
      else if (ok < 0.5) etat.niveaux[th] = Math.max(1, etat.niveaux[th] - 1);
    }

    etat.historique.push({ date: t, theme: themeSeance, bonnes, total });
    if (etat.historique.length > 120) etat.historique.shift();

    const nouveaux = TRESORS.filter((tr) => tr.etoiles <= etat.etoiles && !etat.tresors.includes(tr.id));
    nouveaux.forEach((tr) => etat.tresors.push(tr.id));
    sauver();
    return { bonnes, total, etoiles, points, serie: etat.serie.jours, nouveaux };
  }

  function prochainTresor() {
    return TRESORS.find((tr) => !etat.tresors.includes(tr.id)) || null;
  }

  window.Progression = {
    TRESORS,
    get etat() { return etat; },
    sauver, serieActuelle, erreursDues, finSeance, prochainTresor,
    reglage(nom, val) { if (val !== undefined) { etat.reglages[nom] = val; sauver(); } return etat.reglages[nom]; },
    toutEffacer() { etat = defaut(); sauver(); }
  };
})();
