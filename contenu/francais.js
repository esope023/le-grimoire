/*
  Le Grimoire — contenu de français (CE2)
  ---------------------------------------
  Ce fichier ne contient que des listes : on peut y ajouter des phrases ou des mots
  sans toucher au reste de l'app. « ___ » marque le trou à compléter.
*/
window.GRIMOIRE_FRANCAIS = {

  /* Homophones : chaque groupe a ses deux mots, une astuce, et des phrases [phrase, bonne réponse]. */
  homophones: {
    "a / à": {
      mots: ["a", "à"],
      astuce: "Remplace par « avait ». Si ça marche, écris « a » sans accent. Sinon, c'est « à ».",
      phrases: [
        ["Léa ___ un chat noir.", "a"],
        ["Il va ___ l'école.", "à"],
        ["Mon frère ___ huit ans.", "a"],
        ["Nous allons ___ la piscine.", "à"],
        ["Le sorcier ___ perdu sa baguette.", "a"],
        ["Elle pense ___ son anniversaire.", "à"],
        ["Tom ___ mangé une pomme.", "a"],
        ["Je joue ___ cache-cache.", "à"],
        ["La chouette ___ des plumes grises.", "a"],
        ["C'est un gâteau ___ la fraise.", "à"],
        ["Papa ___ oublié ses clés.", "a"],
        ["Il habite ___ côté du château.", "à"]
      ]
    },
    "et / est": {
      mots: ["et", "est"],
      astuce: "Remplace par « était ». Si ça marche, écris « est ». Si tu peux dire « et puis », écris « et ».",
      phrases: [
        ["Le ciel ___ bleu.", "est"],
        ["J'ai un chien ___ un chat.", "et"],
        ["Ma sœur ___ malade.", "est"],
        ["Il mange du pain ___ du fromage.", "et"],
        ["La potion ___ prête.", "est"],
        ["Le chaudron ___ très lourd.", "est"],
        ["Paul ___ Zoé jouent au ballon.", "et"],
        ["Elle ___ dans le jardin.", "est"],
        ["Je prends ma plume ___ mon cahier.", "et"],
        ["Ce livre ___ magique.", "est"],
        ["Il fait froid ___ il neige.", "et"]
      ]
    },
    "son / sont": {
      mots: ["son", "sont"],
      astuce: "Remplace par « étaient ». Si ça marche, écris « sont ». Si tu peux dire « mon », écris « son ».",
      phrases: [
        ["Les enfants ___ dans la cour.", "sont"],
        ["Il range ___ cartable.", "son"],
        ["Mes amis ___ gentils.", "sont"],
        ["Léo promène ___ chien.", "son"],
        ["Les étoiles ___ brillantes.", "sont"],
        ["Elle a perdu ___ écharpe.", "son"],
        ["Les bonbons ___ dans la boîte.", "sont"],
        ["Le chat lèche ___ museau.", "son"],
        ["Ils ___ partis en vacances.", "sont"],
        ["La sorcière cherche ___ grimoire.", "son"]
      ]
    },
    "on / ont": {
      mots: ["on", "ont"],
      astuce: "Remplace par « avaient ». Si ça marche, écris « ont ». Si tu peux dire « il », écris « on ».",
      phrases: [
        ["Mes parents ___ une voiture rouge.", "ont"],
        ["___ va au parc cet après-midi.", "on"],
        ["Les élèves ___ fini leur travail.", "ont"],
        ["Le soir, ___ regarde les étoiles.", "on"],
        ["Ils ___ trouvé un trésor.", "ont"],
        ["À l'école, ___ apprend à lire.", "on"],
        ["Les chats ___ des moustaches.", "ont"],
        ["Demain, ___ fera une potion.", "on"],
        ["Mes cousins ___ un grand jardin.", "ont"],
        ["Les hiboux ___ de grands yeux.", "ont"]
      ]
    },
    "ou / où": {
      mots: ["ou", "où"],
      astuce: "Si tu peux dire « ou bien », écris « ou ». Si on parle d'un endroit, écris « où ».",
      phrases: [
        ["Tu veux du jus ___ de l'eau ?", "ou"],
        ["___ est mon cartable ?", "où"],
        ["Je ne sais pas ___ il habite.", "où"],
        ["Rouge ___ bleu, quelle couleur préfères-tu ?", "ou"],
        ["La ville ___ j'habite est petite.", "où"],
        ["Tu viens à pied ___ à vélo ?", "ou"],
        ["___ vas-tu ce soir ?", "où"],
        ["Prends une plume ___ un crayon.", "ou"],
        ["Voici la tour ___ dort la chouette.", "où"],
        ["Lundi ___ mardi, je viendrai.", "ou"]
      ]
    }
  },

  /* Mots invariables : [mot, phrase avec ___, [trois fausses orthographes]] */
  invariables: [
    ["toujours", "Je me brosse ___ les dents le soir.", ["toujour", "toujoure", "toujourt"]],
    ["beaucoup", "Il y a ___ d'étoiles ce soir.", ["beaucou", "beaucoups", "bocoup"]],
    ["maintenant", "Range ta chambre ___ !", ["maintenan", "maintenent", "mintenant"]],
    ["aujourd'hui", "Il fait beau ___.", ["aujourdhui", "aujourd'hu", "aujourd'huit"]],
    ["demain", "Nous irons au marché ___.", ["demin", "deumain", "demains"]],
    ["hier", "J'ai lu un livre ___ soir.", ["hièr", "yer", "hiere"]],
    ["souvent", "Le chat dort ___ sur le lit.", ["souvant", "souven", "souvents"]],
    ["parfois", "Il pleut ___ en été.", ["parfoi", "parfoit", "parfoix"]],
    ["jamais", "Je ne mange ___ de piment.", ["jamai", "jamè", "jamait"]],
    ["avec", "Je joue ___ mon frère.", ["avek", "avecque", "avèc"]],
    ["dans", "La potion est ___ le chaudron.", ["dan", "dents", "dant"]],
    ["pendant", "Il a dormi ___ le film.", ["pendan", "pandant", "pendent"]],
    ["ensuite", "Lave tes mains, ___ viens manger.", ["ansuite", "ensuit", "enssuite"]],
    ["après", "On ira au parc ___ le goûter.", ["aprés", "apprès", "aprè"]],
    ["avant", "Lave-toi les mains ___ de manger.", ["avent", "avan", "avantt"]],
    ["déjà", "Tu as ___ fini ?", ["deja", "déjat", "dèja"]],
    ["encore", "Je veux ___ du gâteau.", ["encor", "ancore", "encorre"]],
    ["très", "Cette potion est ___ chaude.", ["trés", "trè", "trait"]],
    ["trop", "Ce sac est ___ lourd.", ["tro", "trot", "trops"]],
    ["bientôt", "Les vacances arrivent ___.", ["bientot", "biento", "bientôs"]],
    ["longtemps", "Il a attendu ___.", ["longtemp", "lontemps", "longtant"]],
    ["quand", "Je souris ___ il fait beau.", ["quant", "kand", "quan"]],
    ["comme", "Il court ___ le vent.", ["come", "comm", "côme"]],
    ["alors", "Il pleuvait, ___ nous sommes restés.", ["alor", "allors", "alord"]],
    ["parce que", "Je mets un pull ___ j'ai froid.", ["par ce que", "parsque", "parce-que"]],
    ["pourquoi", "Dis-moi ___ tu pleures.", ["pourquoit", "pour quoi", "pourkoi"]],
    ["mais", "Je voulais sortir, ___ il pleuvait.", ["mès", "mai", "mait"]],
    ["chez", "Je vais ___ ma grand-mère.", ["ché", "chet", "chèz"]],
    ["sans", "Il est parti ___ son manteau.", ["san", "sens", "sant"]],
    ["sous", "Le chat dort ___ la table.", ["sou", "sout", "soue"]],
    ["vers", "Le hibou vole ___ la tour.", ["ver", "vert", "vair"]],
    ["devant", "Il attend ___ la porte.", ["devan", "devent", "deuvant"]],
    ["derrière", "Le balai est ___ la porte.", ["derière", "derrièr", "dérrière"]],
    ["ici", "Viens ___ !", ["issi", "icci", "isi"]],
    ["loin", "La forêt est ___ du château.", ["loins", "louin", "loint"]],
    ["près", "J'habite ___ de l'école.", ["prés", "prè", "prait"]],
    ["aussi", "Moi ___, j'aime les étoiles.", ["ausi", "osi", "aussit"]],
    ["peut-être", "Il neigera ___ demain.", ["peut être", "peutêtre", "peut-etre"]],
    ["enfin", "Le voilà ___ !", ["anfin", "enfain", "enfint"]],
    ["ensemble", "Nous jouons ___.", ["ansemble", "ensembles", "ensamble"]],
    ["vite", "Le lapin court ___.", ["vitte", "vit", "vites"]],
    ["rien", "Je n'entends ___.", ["riens", "rient", "rein"]],
    ["d'abord", "Il faut ___ lire la consigne.", ["dabord", "d'abbord", "d'abors"]],
    ["soudain", "Il marchait quand, ___, il tomba.", ["soudin", "soudains", "soudun"]],
    ["dehors", "Les enfants jouent ___.", ["dehor", "deors", "dehorts"]],
    ["moins", "J'ai ___ de billes que toi.", ["moin", "mouins", "moinx"]],
    ["plus", "Elle est ___ grande que moi.", ["plu", "plut", "pluce"]],
    ["tard", "Il est ___, va dormir.", ["tar", "tare", "tart"]],
    ["tôt", "Je me lève ___.", ["tot", "tô", "taux"]],
    ["puis", "Il mange, ___ il dort.", ["pui", "puit", "puie"]],
    ["autour", "Les étoiles tournent ___ de la lune.", ["otour", "autoure", "autours"]],
    ["contre", "Le balai est ___ le mur.", ["conte", "kontre", "contres"]],
    ["depuis", "J'attends ___ ce matin.", ["depui", "depuit", "deupuis"]],
    ["combien", "Tu as ___ de billes ?", ["conbien", "combiens", "combein"]],
    ["sur", "Pose le livre ___ la table.", ["sure", "surre", "sûrt"]],
    ["à côté", "Le restaurant est ___ de la gare.", ["a coté", "à cotté", "acôté"]],
    ["au-dessus", "L'avion vole ___ des nuages.", ["au-desus", "o-dessus", "au-dessu"]],
    ["au-dessous", "Le chat est caché ___ de la table.", ["au-desous", "o-dessous", "au-dessou"]],
    ["partout", "Il y a des fleurs ___ dans le jardin.", ["partou", "par tout", "parrtout"]],
    ["peu", "Il y a ___ de monde.", ["peut", "peux", "peus"]],
    ["assez", "J'ai ___ de crayons.", ["assé", "asser", "acez"]],
    ["tellement", "Elle est ___ belle.", ["telement", "tellemant", "tèlement"]],
    ["autant", "J'ai ___ de cartes que toi.", ["otant", "autent", "autan"]],
    ["plusieurs", "Il joue avec ___ amis.", ["plusieur", "plussieurs", "plusieures"]],
    ["car", "Il est absent ___ il est malade.", ["quar", "carre", "kar"]],
    ["à cause", "Il est absent ___ de sa blessure.", ["a cause", "à cose", "acause"]]
  ],
  /* Familles de mots invariables, comme sur les fiches de la classe. */
  famillesInvariables: {
    "de lieu": ["dans", "dehors", "sur", "sous", "à côté", "au-dessus", "au-dessous", "partout", "devant", "derrière", "loin", "chez"],
    "de quantité": ["combien", "beaucoup", "peu", "trop", "assez", "tellement", "autant", "moins", "plusieurs"],
    "de cause": ["pourquoi", "parce que", "car", "à cause de"]
  },

  /*
    Passé composé ou imparfait ? [phrase, infinitif, bonne réponse, temps, indice de temps, pièges]
    Le premier piège est toujours l'autre temps. Avec « je », le pronom est dans la réponse (j'ai / je).
  */
  passes: [
    ["Quand il était petit, il ___ en vacances en août.", "partir", "partait", "imp", "Quand il était petit", ["est parti", "partais", "a parti"]],
    ["L'année dernière, il ___ en juillet.", "partir", "est parti", "pc", "L'année dernière", ["partait", "a parti", "est partir"]],
    ["En CE1, Lucia ___ un livre tous les jours.", "lire", "lisait", "imp", "tous les jours", ["a lu", "lisais", "lisaient"]],
    ["Elle ___ un livre hier soir.", "lire", "a lu", "pc", "hier soir", ["lisait", "a lire", "est lu"]],
    ["Hier soir, ___ un dessin animé.", "regarder", "j'ai regardé", "pc", "Hier soir", ["je regardais", "j'ai regarder", "je regarde"]],
    ["Avant, ___ souvent des dessins animés.", "regarder", "je regardais", "imp", "souvent", ["j'ai regardé", "je regardait", "je regarder"]],
    ["Jeudi dernier, il ___ à l'étude.", "aller", "est allé", "pc", "Jeudi dernier", ["allait", "a allé", "est aller"]],
    ["L'année dernière, tous les jeudis, il ___ à l'étude.", "aller", "allait", "imp", "tous les jeudis", ["est allé", "allais", "allaient"]],
    ["Ce matin, ___ pour aller à l'école.", "marcher", "j'ai marché", "pc", "Ce matin", ["je marchais", "j'ai marcher", "je suis marché"]],
    ["En CE1, tous les jours, ___ pour aller à l'école.", "marcher", "je marchais", "imp", "tous les jours", ["j'ai marché", "je marchait", "je marcher"]],
    ["L'année dernière, en août, tu ___ en Italie.", "voyager", "as voyagé", "pc", "L'année dernière", ["voyageais", "as voyager", "es voyagé"]],
    ["Autrefois, tous les ans, tu ___ en Italie.", "voyager", "voyageais", "imp", "tous les ans", ["as voyagé", "voyageait", "voyagais"]],
    ["Hier, tout à coup, nous ___ malades.", "être", "avons été", "pc", "tout à coup", ["étions", "sommes été", "avons étés"]],
    ["Dans notre enfance, nous ___ souvent malades.", "être", "étions", "imp", "souvent", ["avons été", "étiez", "étaient"]],
    ["Cet été, ils ___ le train pour Paris.", "prendre", "ont pris", "pc", "Cet été", ["prenaient", "ont prendre", "sont pris"]],
    ["Avant, tous les étés, ils ___ le train pour Paris.", "prendre", "prenaient", "imp", "tous les étés", ["ont pris", "prenait", "prennaient"]],
    ["Pendant leur enfance, Lila et son frère ___ souvent des cadeaux.", "avoir", "avaient", "imp", "souvent", ["ont eu", "avait", "avais"]],
    ["Samedi, pour leur anniversaire, Lila et son frère ___ de jolis cadeaux.", "avoir", "ont eu", "pc", "Samedi", ["avaient", "sont eu", "a eu"]],
    ["Autrefois, la sorcière ___ chaque nuit.", "voler", "volait", "imp", "chaque nuit", ["a volé", "volais", "volaient"]],
    ["Hier, le chaudron ___ d'un seul coup.", "exploser", "a explosé", "pc", "d'un seul coup", ["explosait", "a exploser", "est explosé"]],
    ["Ce matin, vous ___ votre potion.", "finir", "avez fini", "pc", "Ce matin", ["finissiez", "avez finir", "êtes fini"]],
    ["Avant, vous ___ toujours en retard.", "arriver", "arriviez", "imp", "toujours", ["êtes arrivés", "arrivez", "arriver"]],
    ["Lundi dernier, nous ___ un trésor.", "trouver", "avons trouvé", "pc", "Lundi dernier", ["trouvions", "avons trouver", "sommes trouvé"]],
    ["Chaque dimanche, nous ___ chez mamie.", "manger", "mangions", "imp", "Chaque dimanche", ["avons mangé", "mangiez", "mangeions"]]
  ],

  /* Être, avoir, aller au présent : [phrase, bonne réponse, infinitif] */
  etreAvoirAller: [
    ["Tu ___ très gentille.", "es", "être"], ["Je ___ en CE2.", "suis", "être"], ["Nous ___ dans la cour.", "sommes", "être"],
    ["Vous ___ encore en retard !", "êtes", "être"], ["Elle ___ partie tôt ce matin.", "est", "être"],
    ["Elles ___ en vacances.", "sont", "être"], ["Les oiseaux ___ dans l'arbre.", "sont", "être"], ["Le château ___ immense.", "est", "être"],
    ["Tu ___ un joli sac.", "as", "avoir"], ["Nous ___ des cartes de jeu.", "avons", "avoir"], ["Ils ___ neuf ans.", "ont", "avoir"],
    ["Vous ___ de la chance.", "avez", "avoir"], ["J'___ envie d'un bonbon.", "ai", "avoir"], ["Elle ___ des lunettes.", "a", "avoir"],
    ["Elles ___ une belle maison.", "ont", "avoir"],
    ["Tu ___ à l'école.", "vas", "aller"], ["Nous ___ au parc.", "allons", "aller"], ["Je ___ lui demander un conseil.", "vais", "aller"],
    ["Ils ___ manger à la cantine.", "vont", "aller"], ["Vous ___ me manquer.", "allez", "aller"], ["Elle ___ fêter son anniversaire.", "va", "aller"]
  ],

  /* Être ou avoir ? [phrase, bonne réponse, la même personne avec l'autre verbe] */
  etreOuAvoir: [
    ["Vous ___ en retard.", "êtes", "avez"], ["Il ___ très peur.", "a", "est"], ["Nous ___ les premiers.", "sommes", "avons"],
    ["Vous ___ du courage.", "avez", "êtes"], ["Elles ___ joyeuses.", "sont", "ont"], ["Elle ___ malade.", "est", "a"],
    ["Vous ___ de bonnes idées.", "avez", "êtes"], ["Ils ___ raison.", "ont", "sont"], ["Elles ___ mal dormi.", "ont", "sont"],
    ["Tu ___ prêt à partir.", "es", "as"], ["Elles ___ en CE2.", "sont", "ont"], ["Vous ___ 9 ans.", "avez", "êtes"],
    ["Ils ___ dans la cour.", "sont", "ont"], ["Tu ___ de la patience.", "as", "es"]
  ],

  /* Terminaisons au présent : [phrase, terminaison]. L'app en fabrique d'autres avec les verbes en -er. */
  terminaisons: [
    ["Tu chant___ dans la cour.", "es"], ["Tu fin___ ton travail.", "is"], ["Tu veu___ jouer dehors.", "x"],
    ["Nous jou___ au ballon.", "ons"], ["Nous termin___ notre exercice.", "ons"], ["Nous somm___ contents.", "es"],
    ["Nous regard___ la télévision.", "ons"], ["Vous chant___ très bien.", "ez"], ["Vous regard___ un livre.", "ez"],
    ["Vous ê___ en retard.", "tes"], ["Vous fai___ un dessin.", "tes"], ["Ils jou___ dans le jardin.", "ent"],
    ["Elles regard___ les oiseaux.", "ent"], ["Ils s___ très heureux.", "ont"]
  ],

  /* Sujets autres que les pronoms : [sujet, pronom qui le remplace] */
  sujets: [
    ["Alice", "elle"], ["mon frère", "il"], ["la sorcière", "elle"], ["le hibou", "il"],
    ["mes amis", "ils"], ["les élèves", "ils"], ["mes sœurs", "elles"], ["Tom et Zoé", "ils"],
    ["mon frère et moi", "nous"], ["ton frère et toi", "vous"]
  ],

  /*
    Verbes pour la conjugaison (présent et imparfait).
    groupe 1 et 2 : conjugués automatiquement. « irr » : formes écrites à la main
    dans l'ordre je, tu, il/elle/on, nous, vous, ils/elles.
    « pp » : participe passé ; « aux » : auxiliaire du passé composé, si ce n'est pas avoir.
  */
  verbes: [
    { inf: "chanter", g: 1, suite: "une chanson" },
    { inf: "jouer", g: 1, suite: "au ballon" },
    { inf: "parler", g: 1, suite: "aux hiboux" },
    { inf: "regarder", g: 1, suite: "les étoiles" },
    { inf: "danser", g: 1, suite: "dans la grande salle" },
    { inf: "aimer", g: 1, suite: "les potions" },
    { inf: "marcher", g: 1, suite: "dans la forêt" },
    { inf: "écouter", g: 1, suite: "le professeur" },
    { inf: "chercher", g: 1, suite: "la clé" },
    { inf: "voler", g: 1, suite: "sur un balai" },
    { inf: "manger", g: 1, suite: "une pomme" },
    { inf: "nager", g: 1, suite: "dans le lac" },
    { inf: "plier", g: 1, suite: "la lettre" },
    { inf: "crier", g: 1, suite: "très fort" },
    { inf: "sauter", g: 1, suite: "dans l'eau" },
    { inf: "tomber", g: 1, aux: "être", suite: "par terre" },
    { inf: "arriver", g: 1, aux: "être", suite: "en retard" },
    { inf: "rentrer", g: 1, aux: "être", suite: "à la maison" },
    { inf: "finir", g: 2, suite: "la potion" },
    { inf: "choisir", g: 2, suite: "un livre" },
    { inf: "grandir", g: 2, suite: "vite" },
    { inf: "réussir", g: 2, suite: "le sortilège" },
    { inf: "être", pp: "été", suite: "à l'école",
      pres: ["suis", "es", "est", "sommes", "êtes", "sont"],
      imp: ["étais", "étais", "était", "étions", "étiez", "étaient"] },
    { inf: "avoir", pp: "eu", suite: "un chat",
      pres: ["ai", "as", "a", "avons", "avez", "ont"],
      imp: ["avais", "avais", "avait", "avions", "aviez", "avaient"] },
    { inf: "aller", pp: "allé", aux: "être", suite: "à la bibliothèque",
      pres: ["vais", "vas", "va", "allons", "allez", "vont"],
      imp: ["allais", "allais", "allait", "allions", "alliez", "allaient"] },
    { inf: "faire", pp: "fait", suite: "une potion",
      pres: ["fais", "fais", "fait", "faisons", "faites", "font"],
      imp: ["faisais", "faisais", "faisait", "faisions", "faisiez", "faisaient"] },
    { inf: "dire", pp: "dit", suite: "bonjour",
      pres: ["dis", "dis", "dit", "disons", "dites", "disent"],
      imp: ["disais", "disais", "disait", "disions", "disiez", "disaient"] },
    { inf: "venir", pp: "venu", aux: "être", suite: "au château",
      pres: ["viens", "viens", "vient", "venons", "venez", "viennent"],
      imp: ["venais", "venais", "venait", "venions", "veniez", "venaient"] },
    { inf: "pouvoir", pp: "pu", suite: "lire",
      pres: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
      imp: ["pouvais", "pouvais", "pouvait", "pouvions", "pouviez", "pouvaient"] },
    { inf: "voir", pp: "vu", suite: "la lune",
      pres: ["vois", "vois", "voit", "voyons", "voyez", "voient"],
      imp: ["voyais", "voyais", "voyait", "voyions", "voyiez", "voyaient"] },
    { inf: "vouloir", pp: "voulu", suite: "un gâteau",
      pres: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
      imp: ["voulais", "voulais", "voulait", "voulions", "vouliez", "voulaient"] },
    { inf: "prendre", pp: "pris", suite: "le train",
      pres: ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
      imp: ["prenais", "prenais", "prenait", "prenions", "preniez", "prenaient"] },
    { inf: "partir", pp: "parti", aux: "être", suite: "en voyage",
      pres: ["pars", "pars", "part", "partons", "partez", "partent"],
      imp: ["partais", "partais", "partait", "partions", "partiez", "partaient"] },
    { inf: "sortir", pp: "sorti", aux: "être", suite: "du château",
      pres: ["sors", "sors", "sort", "sortons", "sortez", "sortent"],
      imp: ["sortais", "sortais", "sortait", "sortions", "sortiez", "sortaient"] },
    { inf: "boire", pp: "bu", suite: "un jus de citrouille",
      pres: ["bois", "bois", "boit", "buvons", "buvez", "boivent"],
      imp: ["buvais", "buvais", "buvait", "buvions", "buviez", "buvaient"] },
    { inf: "lire", pp: "lu", suite: "un grimoire",
      pres: ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
      imp: ["lisais", "lisais", "lisait", "lisions", "lisiez", "lisaient"] }
  ]
};
