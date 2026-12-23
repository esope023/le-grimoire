/*
  Le Grimoire — petits problèmes (CE2)
  ------------------------------------
  On peut ajouter une ligne sans toucher au reste de l'app. L'app tire les nombres au hasard
  entre les bornes données et calcule la réponse.
    type "total"   : a + b                  (« intrus » : un nombre inutile, pour apprendre à trier)
    type "groupes" : a paquets de b, a × b
    type "achats"  : a objets à pa euros et b objets à pb euros (deux étapes)
    type "partie"  : a est le tout, b une partie ; on cherche l'autre, a − b (a toujours plus grand que b)
*/
window.GRIMOIRE_MATHS = {
  problemes: [
    { type: "achats", a: [2, 5], pa: [4, 9], b: [2, 5], pb: [10, 10], texte: "Pour la bibliothèque, j'achète {a} livres à {pa} euros et {b} BD à {pb} euros. Combien vais-je payer en tout ?" },
    { type: "achats", a: [2, 4], pa: [3, 6], b: [2, 4], pb: [5, 9], texte: "Au marché magique, tu prends {a} plumes à {pa} euros et {b} fioles à {pb} euros. Combien dois-tu payer ?" },
    { type: "groupes", a: [3, 6], b: [3, 6], texte: "Dans un paquet de gâteaux, il y a {a} sachets de {b} gâteaux. Combien y a-t-il de gâteaux en tout ?" },
    { type: "groupes", a: [2, 5], b: [10, 15], texte: "En 5 minutes, une fleuriste prépare {a} bouquets de {b} roses. Combien de roses a-t-elle utilisées ?" },
    { type: "groupes", a: [3, 5], b: [4, 10], texte: "Le sorcier range {a} boîtes de {b} plumes. Combien de plumes a-t-il en tout ?" },
    { type: "groupes", a: [2, 5], b: [5, 12], texte: "Il y a {a} tables dans la grande salle, avec {b} élèves par table. Combien y a-t-il d'élèves ?" },
    { type: "total", a: [11, 40], b: [3, 19], intrus: [30, 45], texte: "La maman de Lou a {intrus} ans. Lou lui offre {a} roses rouges et {b} roses blanches. Combien de roses y a-t-il dans le bouquet ?" },
    { type: "total", a: [12, 45], b: [11, 40], texte: "Tom a {a} billes. Zoé en a {b} de plus que lui. Combien de billes a Zoé ?" },
    { type: "total", a: [15, 60], b: [12, 35], intrus: [2, 6], texte: "En {intrus} jours, la chouette a livré {a} lettres et {b} colis. Combien d'objets a-t-elle livrés ?" },
    { type: "partie", a: [20, 40], b: [4, 18], texte: "Lina avait {a} roses dans son jardin. Elle en a coupé pour un bouquet. Il en reste {b}. Combien de roses a-t-elle coupées ?" },
    { type: "partie", a: [25, 60], b: [5, 20], texte: "Il y a {a} fioles sur l'étagère. {b} fioles se cassent. Combien en reste-t-il ?" },
    { type: "partie", a: [30, 80], b: [11, 28], texte: "Il faut {a} graines pour la potion. Tu en as déjà {b}. Combien de graines manque-t-il ?" },
    { type: "partie", a: [30, 70], b: [8, 27], texte: "Dans la forêt, il y a {a} oiseaux. {b} sont des hiboux et les autres des chouettes. Combien y a-t-il de chouettes ?" }
  ]
};
