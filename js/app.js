/* Le Grimoire — écrans, séances et commandes (tactile, croix, A/B/X/Y) */
(function () {
  "use strict";

  const D = window.Dessins, P = window.Progression, S = window.Sons, Q = window.Questions, F = window.Figures;
  const stage = document.getElementById("stage");
  // Séries courtes, pour donner envie d'en faire plusieurs ; seuls les deux grands mélanges sont plus longs.
  const NB_SERIE = 5, NB_GRAND_MELANGE = 10;
  const nbQuestions = (theme) => (theme === "potions-mix" || theme === "formules-mix" ? NB_GRAND_MELANGE : NB_SERIE);

  // Prépare un texte pour l'écran ; les espaces de « », ? ! : ; ne passent jamais à la ligne.
  const esc = (s) => String(s).replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------------------------- Mise à l'échelle ---------------------------- */
  function ajuster() {
    const s = Math.min(window.innerWidth, window.innerHeight) / 720;
    stage.style.transform = `scale(${s})`;
  }
  stage.style.marginLeft = "-360px"; stage.style.marginTop = "-360px"; stage.style.transformOrigin = "center";
  window.addEventListener("resize", ajuster); ajuster();

  /* ------------------------------ Navigation ------------------------------ */
  let ecranCourant = "accueil";
  let seance = null;
  let rechargerAuRetour = false;

  function afficher(nom, html, focus) {
    ecranCourant = nom;
    stage.innerHTML = `<div class="ecran ecran-${nom}">${html}</div>`;
    focaliser(focus);
  }
  function focaliser(selecteur) {
    const el = (selecteur && stage.querySelector(selecteur)) || stage.querySelector("[data-defaut]") || boutons()[0];
    if (el) el.focus({ preventScroll: true });
  }
  const boutons = () => {
    const voile = stage.querySelector(".voile");
    return Array.from((voile || stage).querySelectorAll("button:not([disabled])")).filter((b) => b.offsetParent !== null && !b.classList.contains("cache"));
  };

  const decorEtoiles = `<svg class="decor" aria-hidden="true" width="720" height="720" viewBox="0 0 720 720"><g fill="#EBC06A"><circle cx="560" cy="150" r="2"/><circle cx="420" cy="22" r="1.6"/><circle cx="470" cy="70" r="2.4"/><circle cx="330" cy="96" r="1.4"/><circle cx="610" cy="118" r="1.6"/><circle cx="690" cy="460" r="1.8"/><circle cx="18" cy="420" r="1.6"/></g><path d="M0 720 V650 h24 v-26 h20 v26 h24 v-40 h22 v40 h610 v-44 h22 v-30 h18 v30 h22 v120 z" fill="#14122A"/></svg>`;

  const barreTitre = (t1, t2, extra = "") => `
    <div class="barre-titre">
      <button class="rond" data-action="retour" aria-label="Retour">${D.retour()}</button>
      <div class="titres"><span class="t1">${t1}</span>${t2 ? `<span class="t2">${t2}</span>` : ""}</div>
      ${extra}
    </div>`;

  /* ------------------------------ Écran titre ------------------------------ */
  function titre() {
    afficher("titre", window.Titre.html());
    retourVers = null;
  }

  /* -------------------------------- Accueil -------------------------------- */
  function accueil() {
    if (rechargerAuRetour) { location.reload(); return; }
    const e = P.etat;
    const h = new Date().getHours();
    const salut = h >= 18 || h < 5 ? "Bonsoir" : "Bonjour";
    const duesP = P.erreursDues(themesDe("potions-mix")).length;
    const duesF = P.erreursDues(themesDe("formules-mix")).length;
    const pts = e.points % 200;
    afficher("accueil", `
      ${decorEtoiles}
      <div class="entete">
        <div class="marque">${D.embleme(64)}<div><h1>Le Grimoire</h1><p>${salut}, apprentie !</p></div></div>
        <div class="pastilles">
          <div class="pastille" aria-label="Série de jours">${D.chandelle()}${P.serieActuelle()} j</div>
          <div class="pastille" aria-label="Étoiles">${D.etoile(28)}${e.etoiles}</div>
          <button class="rond" data-action="reglages" aria-label="Réglages">${D.reglages()}</button>
        </div>
      </div>
      <div class="grille2">
        <button class="parchemin carte-matiere" data-action="menu" data-arg="potions" data-defaut>
          <div class="medaillon vert">${D.potion()}</div>
          <h2>Potions</h2>
          <p>Calcul, nombres, problèmes</p>
          <span class="badge vert">${duesP ? `${duesP} à revoir` : "Séries de 5"}</span>
        </button>
        <button class="parchemin carte-matiere" data-action="menu" data-arg="formules">
          <div class="medaillon prune">${D.formule()}</div>
          <h2>Formules</h2>
          <p>Orthographe, grammaire, conjugaison</p>
          <span class="badge prune">${duesF ? `${duesF} à revoir` : "Séries de 5"}</span>
        </button>
      </div>
      <div class="maison">
        ${D.blason()}
        <div class="infos">
          <span class="nom">Maison de la Lune</span>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="jauge"><div style="width:${Math.max(3, (pts / 200) * 100)}%"></div></div>
            <span style="font-size:22px;font-weight:700;white-space:nowrap">${e.points} pts</span>
          </div>
        </div>
        <button class="btn-or" data-action="tresors">${D.coffre()}Mes trésors</button>
      </div>`);
  }

  /* --------------------------------- Menus --------------------------------- */
  const MENUS = {
    potions: {
      titre: "Potions", sous: "Choisis ta potion",
      items: [
        { theme: "calcul-mix", n: "Calcul mental", d: "Dans ta tête !", action: "menu", vers: "calcul" },
        { theme: "operations-mix", n: "Opérations", d: "Plus, moins, tables", action: "menu", vers: "operations" },
        { theme: "nombres-mix", n: "Nombres", d: "Comparer, fractions…", action: "menu", vers: "nombres" },
        { theme: "prob", d: "Lis bien l'histoire" },
        { theme: "potions-mix", n: "Grand mélange", d: "10 questions variées" }
      ]
    },
    calcul: {
      titre: "Calcul mental", sous: "Choisis ta potion", parent: "potions",
      items: [
        { theme: "comp", d: "53 + ? = 60" },
        { theme: "tete", d: "7 + 5, 13 − 6…" },
        { theme: "dbl", d: "16 + 16…" },
        { theme: "dix", d: "12 × 10, 3 × 40…" },
        { theme: "calcul-mix", n: "Mélange", d: "Tout le calcul mental" }
      ]
    },
    operations: {
      titre: "Opérations", sous: "Choisis ta potion", parent: "potions",
      items: [
        { theme: "add", d: "Mélange les ingrédients" },
        { theme: "sub", d: "Vide les fioles" },
        { theme: "mul", d: "Choisis une table", action: "tables" },
        { theme: "pos", d: "Chiffre par chiffre" },
        { theme: "operations-mix", n: "Mélange", d: "Toutes les opérations" }
      ]
    },
    nombres: {
      titre: "Nombres", sous: "Choisis ta potion", parent: "potions",
      items: [
        { theme: "num", d: "Centaines, dizaines…" },
        { theme: "cub", d: "Où y en a-t-il le plus ?" },
        { theme: "cmp", d: "Plus petit, plus grand" },
        { theme: "suite", d: "Trouve le nombre caché" },
        { theme: "frac", d: "Un demi, un tiers…" },
        { theme: "nombres-mix", n: "Mélange", d: "Tous les nombres" }
      ]
    },
    formules: {
      titre: "Formules", sous: "Choisis ta formule",
      items: [
        { theme: "orthographe-mix", n: "Orthographe", d: "Bien écrire les mots", action: "menu", vers: "orthographe" },
        { theme: "grammaire-mix", n: "Grammaire", d: "Noms, verbes, adjectifs…", action: "menu", vers: "grammaire" },
        { theme: "conjugaison-mix", n: "Conjugaison", d: "Présent, passé", action: "menu", vers: "conjugaison" },
        { theme: "sem", d: "La leçon de la semaine", siMots: true },
        { theme: "formules-mix", n: "Grand mélange", d: "10 questions variées" }
      ]
    },
    orthographe: {
      titre: "Orthographe", sous: "Choisis ta formule", parent: "formules",
      items: [
        { theme: "homo", d: "a/à, et/est, son/sont…" },
        { theme: "jum", d: "mer, mère, maire…" },
        { theme: "inv", d: "Toujours, beaucoup…" },
        { theme: "sss", d: "Une tasse, une chaise…" },
        { theme: "ponct", d: "Où commence la phrase ?" },
        { theme: "orthographe-mix", n: "Mélange", d: "Toute l'orthographe" }
      ]
    },
    grammaire: {
      titre: "Grammaire", sous: "Choisis ta formule", parent: "formules",
      items: [
        { theme: "nature", d: "Nom, verbe, déterminant…" },
        { theme: "adj", d: "Touche les bons mots" },
        { theme: "genre", d: "Masculin, féminin, pluriel" },
        { theme: "verbe", d: "Et son infinitif" },
        { theme: "pron", d: "Il, elle, nous, vous…" },
        { theme: "quest", d: "Où, quand, est-ce que…" },
        { theme: "grammaire-mix", n: "Mélange", d: "Toute la grammaire" }
      ]
    },
    conjugaison: {
      titre: "Conjugaison", sous: "Choisis ta formule", parent: "formules",
      items: [
        { theme: "pres", d: "Aujourd'hui, je chante" },
        { theme: "imp", d: "Autrefois, je chantais" },
        { theme: "pc", d: "Hier, j'ai chanté" },
        { theme: "pci", d: "Composé ou imparfait ?" },
        { theme: "eaa", d: "Je suis, j'ai, je vais" },
        { theme: "term", d: "Tu chantes, ils chantent" },
        { theme: "conjugaison-mix", n: "Mélange", d: "Toute la conjugaison" }
      ]
    }
  };
  const MELANGES = {
    "calcul-mix": ["comp", "tete", "dbl", "dix"],
    "operations-mix": ["add", "sub", "mul", "pos"],
    "nombres-mix": ["num", "cub", "cmp", "suite", "frac"],
    "orthographe-mix": ["homo", "jum", "inv", "sss", "ponct"],
    "grammaire-mix": ["nature", "adj", "genre", "verbe", "pron", "quest"],
    "conjugaison-mix": ["pres", "imp", "pc", "pci", "eaa", "term"]
  };
  const themesDe = (theme) => {
    if (theme === "potions-mix") return [...MELANGES["calcul-mix"], ...MELANGES["operations-mix"], ...MELANGES["nombres-mix"], "prob"];
    if (theme === "formules-mix") {
      return [...MELANGES["orthographe-mix"], ...MELANGES["grammaire-mix"], ...MELANGES["conjugaison-mix"]]
        .concat(aDesMotsSemaine() ? ["sem"] : []);
    }
    return MELANGES[theme] || [theme];
  };
  const aDesMotsSemaine = () => !!(window.GRIMOIRE_SEMAINE && window.GRIMOIRE_SEMAINE.mots && window.GRIMOIRE_SEMAINE.mots.length);

  function menu(matiere) {
    const m = MENUS[matiere];
    const items = m.items.filter((it) => !it.siMots || aDesMotsSemaine());
    afficher("menu", `
      ${barreTitre(m.titre, m.sous)}
      <div class="menu">
        ${items.map((it, i) => {
          const dues = P.erreursDues(themesDe(it.theme)).length;
          const nom = it.n || Q.THEMES[it.theme].court;
          const titreSemaine = it.theme === "sem" && window.GRIMOIRE_SEMAINE.titre;
          return `<button class="parchemin choix-theme" data-action="${it.action || "seance"}" data-arg="${it.vers || it.theme}" ${i === 0 ? "data-defaut" : ""}>
            ${dues ? `<span class="revoir">${dues} à revoir</span>` : ""}
            <span class="n">${esc(titreSemaine || nom)}</span><span class="d">${esc(it.d)}</span></button>`;
        }).join("")}
      </div>`);
    ecranCourant = "menu";
    retourVers = m.parent ? () => menu(m.parent) : accueil;
  }

  function tables() {
    afficher("tables", `
      ${barreTitre("Tables de multiplication", "Quelle table veux-tu réviser ?")}
      <div class="tables">
        ${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((t, i) => `<button class="parchemin" data-action="seance" data-arg="mul" data-table="${t}" ${i === 0 ? "data-defaut" : ""}>${t}</button>`).join("")}
        <button class="parchemin" data-action="seance" data-arg="mul" style="grid-column: span 1; font-size: 26px; font-family: 'Cinzel', serif; font-weight: 800">Toutes</button>
      </div>`);
    retourVers = () => menu("operations");
  }

  /* -------------------------------- Séance -------------------------------- */
  function preparerSeance(theme, table) {
    const themes = themesDe(theme), nb = nbQuestions(theme);
    let dues = P.erreursDues(themes);
    if (table) dues = dues.filter((e) => e.q.table === table);
    const questions = Q.shuffle(dues).slice(0, nb > 5 ? 3 : 2).map((e) => Object.assign({}, e.q, e.q.choix ? { choix: Q.shuffle(e.q.choix) } : {}, { revision: true }));
    const ids = new Set(questions.map((q) => q.id));
    let essais = 0;
    while (questions.length < nb && essais < 300) {
      essais++;
      const th = Q.pick(themes);
      const q = Q.THEMES[th].fab({ niveau: P.etat.niveaux[th] || 1, table });
      if (ids.has(q.id) && essais < 250) continue;
      ids.add(q.id); questions.push(q);
    }
    return { theme, table, questions: Q.shuffle(questions), i: 0, resultats: [], essais: 0, indice: false, verrou: false };
  }

  function demarrerSeance(theme, table) {
    seance = preparerSeance(theme, table);
    question();
  }

  function titreSeance() {
    const th = seance.theme;
    const matiere = Q.THEMES[themesDe(th)[0]].matiere === "potions" ? "Potions" : "Formules";
    let sous;
    if (th === "mul" && seance.table) sous = `La table de ${seance.table}`;
    else if (th.endsWith("-mix")) sous = (MENUS[th.slice(0, -4)] && MENUS[th.slice(0, -4)].parent) ? MENUS[th.slice(0, -4)].titre : "Grand mélange";
    else sous = th === "sem" ? window.GRIMOIRE_SEMAINE.titre : Q.THEMES[th].court;
    return { matiere, sous };
  }

  function classeTaille(choix) {
    const max = Math.max(...choix.map((c) => c.length));
    return max <= 6 ? "" : max <= 9 ? "m" : max <= 12 ? "s" : max <= 16 ? "xs" : "xs deux-lignes";
  }

  const lettre = "A-Za-zÀ-ÖØ-öø-ÿŒœ";

  // Affiche « 1/4 » comme en classe, et les cases « fig:… » en dessin.
  function rendu(m) {
    if (m.startsWith("boite:")) return F.boite(m.slice(6));
    if (m.startsWith("fig:")) return F.fraction(m.slice(4));
    const f = /^(\d+)\/(\d+)$/.exec(m);
    return f ? `<span class="frac" aria-label="${m}"><span>${f[1]}</span><span>${f[2]}</span></span>` : esc(m);
  }

  function texteEnonce(q, rempli) {
    if (q.type === "posee") return F.posee(q, rempli ? 3 : seance.colonne);
    if (q.type === "tableau") return F.tableau(q, rempli);
    if (q.type === "jetons") return F.jetons(q);
    if (q.type === "blocs") return F.blocs(q);
    if (q.type === "droite") return F.droite(q, rempli);
    if (q.type === "figure") return q.figure.startsWith("boite:") ? `<span class="boite">${F.boite(q.figure.slice(6))}</span>` : F.fraction(q.figure.slice(4), true);
    if (q.type === "toucher") {
      return q.mots.map((m, k) => {
        const cible = q.cible && m.replace(/[.,!?;:]/g, "") === q.cible;
        return `<button class="mot-choix ${cible ? "cible" : ""}" data-action="toucher" data-arg="${k}" ${k === 0 ? "data-defaut" : ""}>${rendu(m)}</button>`;
      }).join("");
    }
    if (q.cible) {
      return esc(q.enonce).replace(new RegExp(`(^|[^${lettre}])(${esc(q.cible)})(?![${lettre}])`), '$1<span class="cible">$2</span>');
    }
    const parts = esc(q.enonce).split("___");
    const trou = rempli ? `<span class="trou rempli">${esc(q.bonne)}</span>` : `<span class="trou">?</span>`;
    return parts.join(trou);
  }

  function question() {
    const q = seance.questions[seance.i];
    seance.essais = 0; seance.indice = false; seance.verrou = false; seance.colonne = 0;
    const { matiere, sous } = titreSeance();
    const fioles = seance.questions.map((_, k) => {
      const r = seance.resultats[k];
      const c = r ? (r.premier ? "ok" : r.trouve ? "moyen" : "rev") : k === seance.i ? "ici" : "";
      return `<div class="${c}"></div>`;
    }).join("");
    const toucher = q.type === "toucher";
    const posee = q.type === "posee";
    const taille = toucher || posee ? "" : classeTaille(q.choix);
    const colonnes = posee ? "cinq" : toucher || taille ? "" : q.choix.length === 3 ? "trois" : ["probleme", "tableau", "droite", "figure", "jetons", "blocs"].includes(q.type) ? "quatre" : "";
    afficher("question", `
      <div class="barre-titre">
        <button class="rond" data-action="quitter" aria-label="Retour au château">${D.retour()}</button>
        <div class="titres"><span class="t1" style="font-size:30px">${matiere}</span>
          <span class="t2">${esc(sous)} · question ${seance.i + 1} sur ${seance.questions.length}</span></div>
        <button class="btn-contour" data-action="indice" style="font-size:22px">${D.indice()}Indice</button>
      </div>
      <div class="fioles" style="--n:${seance.questions.length}" role="img" aria-label="Avancement">${fioles}</div>
      <div class="parchemin enonce ${toucher ? "a-toucher" : posee ? "a-poser" : ""}">
        <span class="consigne">${q.revision ? "On revoit celle-ci ! · " : ""}${esc(q.consigne)}</span>
        <span class="texte ${q.type} ${q.grille ? "grille" : ""} ${q.theme === "frac" ? "trio" : ""} ${q.theme === "cub" ? "cubes" : ""} ${q.grille && q.theme === "frac" && q.mots.length > 4 ? "six" : ""}" id="texte">${texteEnonce(q, false)}</span>
        <span class="message" id="message">&nbsp;</span>
        <div id="bulle"></div>
      </div>
      <div class="reponses ${colonnes}" id="reponses">
        ${toucher ? "" : posee ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((c, k) => `<button class="reponse touche" data-action="chiffre" data-arg="${c}" ${k === 0 ? "data-defaut" : ""}>${c}</button>`).join("") : q.choix.map((c, k) => `<button class="reponse ${taille}" data-action="repondre" data-arg="${esc(c)}" ${k === 0 ? "data-defaut" : ""}>${rendu(c)}</button>`).join("")}
      </div>`);
    retourVers = demanderQuitter;
    ajusterTexte();
  }

  // Réduit la taille d'une phrase trop longue pour tenir dans le parchemin.
  function ajusterTexte() {
    const t = document.getElementById("texte");
    if (!t) return;
    const carte = t.parentElement;
    let taille = parseFloat(getComputedStyle(t).fontSize);
    let n = 0;
    while ((t.scrollWidth > carte.clientWidth - 40 || carte.scrollHeight > carte.clientHeight + 2) && taille > 24 && n < 30) {
      taille -= 4; t.style.fontSize = taille + "px"; n++;
    }
  }

  const BRAVO = ["Bravo !", "Magnifique !", "Excellent !", "Parfait !", "Bien joué !", "Super !", "Quelle magicienne !"];

  function repondre(btn, valeur) {
    if (!seance || seance.verrou) return;
    const q = seance.questions[seance.i];
    const msg = document.getElementById("message");
    if (valeur === q.bonne) {
      seance.verrou = true;
      btn.classList.add("juste");
      document.getElementById("texte").innerHTML = texteEnonce(q, true);
      msg.className = "message"; msg.textContent = seance.essais === 0 ? Q.pick(BRAVO) : "Oui, c'est ça !";
      S.juste();
      seance.resultats[seance.i] = { q: nettoyer(q), premier: seance.essais === 0, trouve: true };
      setTimeout(suivante, 1300);
      return;
    }
    seance.essais++;
    btn.classList.add("faux", "secoue"); btn.disabled = true;
    S.encore();
    const restants = boutons().filter((b) => b.classList.contains("reponse"));
    if (seance.essais === 1 && restants.length > 1) {
      msg.className = "message doux"; msg.textContent = "Presque ! Essaie encore.";
      const autre = restants[0]; if (autre) autre.focus({ preventScroll: true });
      return;
    }
    // Deuxième erreur : on montre la réponse, sans gronder.
    seance.verrou = true;
    seance.resultats[seance.i] = { q: nettoyer(q), premier: false, trouve: false };
    document.getElementById("texte").innerHTML = texteEnonce(q, true);
    msg.className = "message doux"; msg.textContent = "Ce n'est pas grave !";
    montrerExplication(q);
  }

  // Opération posée : on tape le résultat chiffre par chiffre, en partant des unités.
  function chiffre(btn, n) {
    if (!seance || seance.verrou || btn.classList.contains("faux")) return;
    const q = seance.questions[seance.i];
    const msg = document.getElementById("message"), texte = document.getElementById("texte");
    const touches = Array.from(stage.querySelectorAll(".touche"));
    if (n === F.chiffres(q.bonne)[seance.colonne]) {
      seance.colonne++;
      texte.innerHTML = texteEnonce(q, false);
      touches.forEach((t) => t.classList.remove("faux", "secoue"));
      document.getElementById("bulle").innerHTML = ""; seance.indice = false; document.querySelector(".enonce").classList.remove("avec-indice");
      msg.className = "message";
      if (seance.colonne < 3) { S.clic(); msg.textContent = seance.colonne === 1 ? "Oui ! Les dizaines, maintenant." : "Oui ! Et les centaines."; return; }
      seance.verrou = true;
      msg.textContent = seance.essais === 0 ? Q.pick(BRAVO) : "Oui, c'est ça !";
      S.juste();
      seance.resultats[seance.i] = { q: nettoyer(q), premier: seance.essais === 0, trouve: true };
      setTimeout(suivante, 1300);
      return;
    }
    seance.essais++;
    btn.classList.add("faux", "secoue");
    S.encore();
    msg.className = "message doux";
    if (seance.essais === 1) { msg.textContent = "Presque ! Essaie encore."; return; }
    seance.verrou = true;
    seance.resultats[seance.i] = { q: nettoyer(q), premier: false, trouve: false };
    texte.innerHTML = texteEnonce(q, true);
    msg.textContent = "Ce n'est pas grave !";
    montrerExplication(q);
  }

  const schema = (q) => (q.schema ? `<br>${F.schema(q.schema)}` : "");

  function montrerExplication(q) {
    stage.querySelector(".enonce").classList.add("revele");
    document.getElementById("bulle").innerHTML = `<div class="bulle">${D.indice()}<span>${esc(q.explication)}${schema(q)}<br>Elle reviendra dans quelques jours.</span></div>`;
    document.getElementById("reponses").className = "reponses";
    document.getElementById("reponses").innerHTML = `<button class="btn-or continuer" data-action="suivante" data-defaut>Continuer</button>`;
    ajusterTexte();
    setTimeout(() => { seance && (seance.verrou = false); focaliser(".continuer"); }, 50);
  }

  // Questions « toucher » : on trouve un ou plusieurs mots, un par un.
  function toucher(btn, k) {
    if (!seance || seance.verrou || btn.classList.contains("juste") || btn.classList.contains("faux")) return;
    const q = seance.questions[seance.i];
    const msg = document.getElementById("message");
    const mots = Array.from(stage.querySelectorAll(".mot-choix"));
    const trouves = q.bons.filter((b) => mots[b].classList.contains("juste")).length;
    if (q.ordre ? q.bons[trouves] === k : q.bons.includes(k)) {
      btn.classList.add("juste");
      if (q.ordre) btn.insertAdjacentHTML("beforeend", `<span class="rang">${trouves + 1}</span>`);
      const reste = q.bons.filter((b) => !mots[b].classList.contains("juste")).length;
      msg.className = "message";
      if (reste) { S.clic(); msg.textContent = `Oui ! Encore ${reste}.`; return; }
      seance.verrou = true;
      msg.textContent = seance.essais === 0 ? Q.pick(BRAVO) : "Oui, c'est ça !";
      S.juste();
      seance.resultats[seance.i] = { q: nettoyer(q), premier: seance.essais === 0, trouve: true };
      setTimeout(suivante, 1300);
      return;
    }
    seance.essais++;
    btn.classList.add(q.ordre ? "a-refaire" : "faux", "secoue");
    if (q.ordre) setTimeout(() => btn.classList.remove("a-refaire", "secoue"), 600);
    S.encore();
    msg.className = "message doux";
    if (seance.essais === 1) { msg.textContent = "Presque ! Essaie encore."; return; }
    seance.verrou = true;
    seance.resultats[seance.i] = { q: nettoyer(q), premier: false, trouve: false };
    q.bons.forEach((b) => mots[b].classList.add("juste"));
    mots.forEach((m) => { m.disabled = true; });
    msg.textContent = "Ce n'est pas grave !";
    montrerExplication(q);
  }

  const nettoyer = (q) => { const c = Object.assign({}, q); delete c.revision; return c; };

  function indice() {
    if (!seance || seance.verrou || seance.indice) return;
    seance.indice = true;
    const q = seance.questions[seance.i];
    document.querySelector(".enonce").classList.add("avec-indice");
    document.getElementById("bulle").innerHTML = `<div class="bulle">${D.indice()}<span>${esc(q.type === "posee" ? F.aidePosee(q, seance.colonne) : q.indice)}${schema(q)}</span></div>`;
    if (q.type === "posee") { ajusterTexte(); focaliser(".touche:not(.faux)"); return; }
    // On retire aussi une mauvaise réponse quand il y en a au moins trois.
    const mauvais = boutons().filter((b) => b.classList.contains("reponse") && b.dataset.arg !== q.bonne);
    if (mauvais.length >= 2) {
      const b = Q.pick(mauvais); b.classList.add("cache"); b.disabled = true;
    }
    ajusterTexte();
    focaliser(".reponse:not([disabled]), .mot-choix");
  }

  function suivante() {
    if (!seance) return;
    seance.i++;
    if (seance.i >= seance.questions.length) finSeance(); else question();
  }

  function demanderQuitter() {
    if (stage.querySelector(".voile")) return;
    const v = document.createElement("div");
    v.className = "voile";
    v.innerHTML = `<div class="parchemin boite"><p>Arrêter la séance et rentrer au château ?</p>
      <div class="actions"><button class="btn-contour" data-action="fermer-voile" data-defaut style="color:#7A3B6E;border-color:#7A3B6E">Continuer</button>
      <button class="btn-or" data-action="accueil">Rentrer</button></div></div>`;
    stage.appendChild(v);
    focaliser(".voile [data-defaut]");
  }

  /* ----------------------------- Fin de séance ----------------------------- */
  function finSeance() {
    const theme = seance.theme;
    const b = P.finSeance(theme, seance.resultats);
    const potions = titreSeance().matiere === "Potions";
    const mot = potions ? "Potion" : "Formule";
    const titre = b.etoiles === 3 ? `${mot} parfaite !` : b.etoiles === 2 ? `${mot} réussie !` : "Bel effort !";
    const tailles = [92, 118, 92];
    const etoiles = [0, 1, 2].map((k) => k < b.etoiles
      ? `<span class="pop" style="animation-delay:${0.2 + k * 0.35}s">${D.etoile(tailles[k])}</span>`
      : D.etoileVide(tailles[k])).join("");
    let recompense;
    if (b.nouveaux.length) {
      const t = b.nouveaux[b.nouveaux.length - 1];
      recompense = `<div class="medaillon">${D.tresor(t.id, 76)}</div><div style="display:flex;flex-direction:column;gap:4px">
        <span class="sur">Nouveau trésor</span><span class="titre">${esc(t.nom)}</span><span class="sous">Il t'attend dans ton coffre.</span></div>`;
    } else {
      const t = P.prochainTresor();
      recompense = t
        ? `<div class="medaillon">${D.cadenas(56)}</div><div style="display:flex;flex-direction:column;gap:4px">
          <span class="sur">Prochain trésor</span><span class="titre">${esc(t.nom)}</span>
          <span class="sous">Encore ${t.etoiles - P.etat.etoiles} étoile${t.etoiles - P.etat.etoiles > 1 ? "s" : ""} à gagner.</span></div>`
        : `<div class="medaillon">${D.tresor("couronne", 76)}</div><div style="display:flex;flex-direction:column;gap:4px">
          <span class="sur">Coffre complet</span><span class="titre">Tous les trésors !</span><span class="sous">Tu es une grande magicienne.</span></div>`;
    }
    const aRevoir = seance.resultats.filter((r) => !r.premier).length;
    afficher("fin", `
      <svg class="decor" aria-hidden="true" width="720" height="720" viewBox="0 0 720 720"><g fill="#EBC06A"><circle cx="90" cy="60" r="2.4"/><circle cx="150" cy="140" r="1.6"/><circle cx="630" cy="56" r="2"/><circle cx="580" cy="150" r="1.6"/><circle cx="60" cy="300" r="1.8"/><circle cx="670" cy="320" r="2"/></g></svg>
      <div style="position:relative;display:flex;flex-direction:column;gap:6px">
        <h1>${titre}</h1>
        <p class="score">${b.bonnes} bonne${b.bonnes > 1 ? "s" : ""} réponse${b.bonnes > 1 ? "s" : ""} sur ${b.total}${aRevoir ? ` · ${aRevoir} à revoir bientôt` : ""}</p>
      </div>
      <div class="etoiles" role="img" aria-label="${b.etoiles} étoiles gagnées">${etoiles}</div>
      <div class="gains">
        <div class="pastille">${D.blason(30, 34)}+${b.points} points pour la Lune</div>
        <div class="pastille">${D.chandelle(24, 30)}${b.serie} jour${b.serie > 1 ? "s" : ""} de suite</div>
      </div>
      <div class="parchemin recompense">${recompense}</div>
      <div class="actions">
        <button class="btn-contour" data-action="rejouer" style="min-height:76px">Rejouer</button>
        <button class="btn-or" data-action="accueil" data-defaut>Retour au château</button>
      </div>`);
    retourVers = accueil;
    for (let k = 0; k < b.etoiles; k++) setTimeout(() => S.etoile(), 200 + k * 350);
    if (b.nouveaux.length) setTimeout(() => S.tresor(), 300 + b.etoiles * 350);
    seance = { theme, table: seance.table, termine: true };
  }

  /* -------------------------------- Trésors -------------------------------- */
  function tresors() {
    const e = P.etat;
    afficher("tresors", `
      ${barreTitre("Mes trésors", `${e.etoiles} étoile${e.etoiles > 1 ? "s" : ""} gagnée${e.etoiles > 1 ? "s" : ""}`)}
      <div class="coffre">
        ${P.TRESORS.map((t) => e.tresors.includes(t.id)
          ? `<div class="tresor ouvert"><div class="medaillon">${D.tresor(t.id, 60)}</div><span class="nom">${esc(t.nom)}</span></div>`
          : `<div class="tresor ferme">${D.cadenas(44)}<span class="nom" style="display:flex;align-items:center;gap:4px">${D.etoile(20)}${t.etoiles}</span></div>`
        ).join("")}
      </div>`);
    retourVers = accueil;
  }

  /* --------------------------- Réglages et bilan --------------------------- */
  function reglages() {
    const r = P.etat.reglages;
    const ligne = (cle, nom) => `<button class="ligne-reglage" data-action="basculer" data-arg="${cle}">${nom}<span class="interrupteur ${r[cle] ? "on" : ""}"></span></button>`;
    afficher("reglages", `
      ${barreTitre("Réglages", "")}
      <div class="liste">
        ${ligne("musique", "Musique du château")}
        ${ligne("bruitages", "Bruitages")}
        ${ligne("inverserAB", "Inverser les boutons A et B")}
        <button class="ligne-reglage" data-action="bilan">Bilan pour les parents<span style="color:var(--or)">›</span></button>
      </div>
      <p class="petit">Manette : la croix pour choisir, A pour valider, B pour revenir, Y pour un indice. Si A et B sont à l'envers, active « Inverser ».</p>
      <p class="petit" style="margin-top:auto">Le Grimoire · tout reste sur cette console, rien n'est envoyé.</p>`, focusReglage);
    focusReglage = null;
    retourVers = accueil;
  }
  let focusReglage = null;

  function bilan() {
    const e = P.etat;
    const lignes = Object.keys(Q.THEMES).filter((th) => e.stats[th]).map((th) => {
      const s = e.stats[th];
      const dues = e.erreurs.filter((x) => x.q.theme === th).length;
      return `<tr><td>${esc(Q.THEMES[th].court)}</td><td class="n">${s.seances}</td><td class="n">${Math.round((100 * s.bonnes) / s.total)} %</td><td class="n">${dues}</td></tr>`;
    }).join("");
    const semaine = e.historique.filter((h) => Date.now() - new Date(h.date).getTime() < 7 * 86400000).length;
    const erreurs = e.erreurs.slice(-12).reverse().map((x) => `<li>${esc(x.q.explication)}</li>`).join("");
    afficher("bilan", `
      ${barreTitre("Bilan", `${semaine} séance${semaine > 1 ? "s" : ""} ces 7 derniers jours · série : ${P.serieActuelle()} j`)}
      <div class="bilan">
        ${lignes ? `<table><tr><th>Thème</th><th class="n">Séances</th><th class="n">Réussite</th><th class="n">À revoir</th></tr>${lignes}</table>` : "<p>Pas encore de séance.</p>"}
        ${erreurs ? `<p style="margin-top:12px;color:var(--or);font-weight:700">Dernières questions à revoir</p><ul style="margin:6px 0 0;padding-left:22px">${erreurs}</ul>` : ""}
      </div>`);
    retourVers = reglages;
  }

  /* ------------------------------ Actions ------------------------------ */
  let retourVers = null;

  const ACTIONS = {
    commencer: () => { S.tresor(); accueil(); },
    menu: (arg) => menu(arg),
    seance: (arg, el) => demarrerSeance(arg, el.dataset.table ? Number(el.dataset.table) : null),
    tables: () => tables(),
    repondre: (arg, el) => repondre(el, arg),
    toucher: (arg, el) => toucher(el, Number(arg)),
    chiffre: (arg, el) => chiffre(el, Number(arg)),
    indice: () => indice(),
    suivante: () => suivante(),
    quitter: () => demanderQuitter(),
    "fermer-voile": () => { const v = stage.querySelector(".voile"); if (v) v.remove(); focaliser(".reponse:not([disabled]), .mot-choix:not([disabled])"); },
    accueil: () => { seance = null; accueil(); },
    rejouer: () => demarrerSeance(seance.theme, seance.table),
    tresors: () => tresors(),
    reglages: () => reglages(),
    bilan: () => bilan(),
    basculer: (arg) => {
      P.reglage(arg, !P.reglage(arg));
      if (arg === "musique") { if (P.reglage("musique")) S.demarrerMusique(); else S.arreterMusique(); }
      focusReglage = `[data-arg="${arg}"]`;
      reglages();
    },
    retour: () => retour()
  };

  function retour() {
    const v = stage.querySelector(".voile");
    if (v) { ACTIONS["fermer-voile"](); return; }
    if (ecranCourant === "accueil" || ecranCourant === "titre") return;
    if (retourVers) retourVers(); else accueil();
  }

  function activer(el) {
    if (!el || el.disabled) return;
    const action = el.dataset.action;
    if (!action || !ACTIONS[action]) return;
    if (action !== "repondre" && action !== "toucher" && action !== "chiffre") S.clic();
    ACTIONS[action](el.dataset.arg, el);
  }

  stage.addEventListener("click", (ev) => {
    const el = ev.target.closest("button[data-action]");
    if (el) activer(el);
  });

  /* ------------------------- Son et musique au 1er toucher ------------------------- */
  let premierContact = false;
  function contact() {
    if (premierContact) return;
    premierContact = true;
    S.debloquer(); S.demarrerMusique();
  }
  window.addEventListener("pointerdown", () => { contact(); stage.classList.remove("manette"); }, true);

  /* ----------------------- Croix et boutons A/B/X/Y ----------------------- */
  function deplacer(dir) {
    const liste = boutons();
    if (!liste.length) return;
    const actif = document.activeElement;
    if (!liste.includes(actif)) { liste[0].focus({ preventScroll: true }); return; }
    const r0 = actif.getBoundingClientRect();
    const c0 = { x: r0.left + r0.width / 2, y: r0.top + r0.height / 2 };
    let meilleur = null, score = Infinity;
    for (const b of liste) {
      if (b === actif) continue;
      const r = b.getBoundingClientRect();
      const c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      const dx = c.x - c0.x, dy = c.y - c0.y;
      const avant = dir === "droite" ? dx : dir === "gauche" ? -dx : dir === "bas" ? dy : -dy;
      const cote = dir === "droite" || dir === "gauche" ? Math.abs(dy) : Math.abs(dx);
      if (avant <= 4) continue;
      const s = avant + cote * 2;
      if (s < score) { score = s; meilleur = b; }
    }
    if (meilleur) { meilleur.focus({ preventScroll: true }); S.clic(); }
  }

  // Les deux voies (clavier et manette) peuvent signaler la même pression : on ne la compte qu'une fois.
  let derniere = { cmd: null, t: 0 };
  function commande(cmd) {
    const t = performance.now();
    if (derniere.cmd === cmd && t - derniere.t < 80) return;
    derniere = { cmd, t };
    contact();
    stage.classList.add("manette");
    if (["haut", "bas", "gauche", "droite"].includes(cmd)) deplacer(cmd);
    else if (cmd === "valider") {
      const liste = boutons();
      const a = document.activeElement;
      if (liste.includes(a)) activer(a); else if (liste[0]) liste[0].focus({ preventScroll: true });
    } else if (cmd === "retour") { S.clic(); retour(); }
    else if (cmd === "indice" && ecranCourant === "question") indice();
  }

  const TOUCHES = {
    ArrowUp: "haut", ArrowDown: "bas", ArrowLeft: "gauche", ArrowRight: "droite",
    Enter: "valider", " ": "valider", NumpadEnter: "valider",
    Escape: "retour", Backspace: "retour", GoBack: "retour", BrowserBack: "retour",
    y: "indice", Y: "indice", h: "indice"
  };
  window.addEventListener("keydown", (ev) => {
    let cmd = TOUCHES[ev.key];
    if (P.reglage("inverserAB")) { if (cmd === "valider" && ev.key !== " ") cmd = "retour"; else if (cmd === "retour" && ev.key === "Escape") cmd = "valider"; }
    if (!cmd) return;
    ev.preventDefault();
    commande(cmd);
  });

  // Manette (API Gamepad) : A=0, B=1, X=2, Y=3, croix=12..15.
  let precedent = {}, boucle = null, repetition = {};
  function lireManette() {
    const pads = navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(Boolean) : [];
    if (!pads.length) { boucle = null; return; }
    const inv = P.reglage("inverserAB");
    const carte = { 0: inv ? "retour" : "valider", 1: inv ? "valider" : "retour", 3: "indice", 12: "haut", 13: "bas", 14: "gauche", 15: "droite" };
    const etat = {};
    for (const pad of pads) {
      pad.buttons.forEach((b, i) => { if (b.pressed && carte[i]) etat[carte[i]] = true; });
      const [ax, ay] = pad.axes;
      if (ax < -0.6) etat.gauche = true; if (ax > 0.6) etat.droite = true;
      if (ay < -0.6) etat.haut = true; if (ay > 0.6) etat.bas = true;
    }
    const t = performance.now();
    for (const cmd of Object.keys(etat)) {
      if (!precedent[cmd]) { commande(cmd); repetition[cmd] = t + 450; }
      else if (["haut", "bas", "gauche", "droite"].includes(cmd) && t > repetition[cmd]) { commande(cmd); repetition[cmd] = t + 160; }
    }
    precedent = etat;
    boucle = requestAnimationFrame(lireManette);
  }
  window.addEventListener("gamepadconnected", () => { if (!boucle) boucle = requestAnimationFrame(lireManette); });

  /* ------------------------ Hors ligne et mises à jour ------------------------ */
  if ("serviceWorker" in navigator) {
    const avaitDejaUnGardien = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js").catch(() => {});
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!avaitDejaUnGardien) return;
      if (ecranCourant === "accueil") location.reload(); else rechargerAuRetour = true;
    });
  }

  // Les polices chargées, on affiche l'accueil.
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(titre, titre);
  window.GrimoireApp = { titre, accueil, demarrerSeance, preparerSeance };
})();
