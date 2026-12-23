/*
  Le Grimoire — contenu d'orthographe et de grammaire (CE2)
  ---------------------------------------------------------
  Comme francais.js : uniquement des listes, à compléter librement.
*/
window.GRIMOIRE_GRAMMAIRE = {

  /* Mots jumeaux : même son, sens différent. [phrase avec ___, bonne réponse] */
  jumeaux: {
    "mer / mère / maire": {
      mots: ["mer", "mère", "maire"],
      astuce: "La mer, c'est l'eau salée. La mère, c'est la maman. Le maire dirige la ville.",
      phrases: [
        ["Je me baigne dans la ___.", "mer"],
        ["Ils se sont mariés devant le ___.", "maire"],
        ["C'est l'anniversaire de ma ___.", "mère"],
        ["Les bateaux flottent sur la ___.", "mer"],
        ["Le ___ travaille à la mairie.", "maire"],
        ["La ___ du chaton le lèche.", "mère"]
      ]
    },
    "pin / pain": {
      mots: ["pin", "pain"],
      astuce: "Le pin est un arbre. Le pain se mange : on l'achète à la boulangerie.",
      phrases: [
        ["Le ___ est un arbre.", "pin"],
        ["Il coupe du ___.", "pain"],
        ["Le boulanger fait cuire le ___.", "pain"],
        ["L'écureuil grimpe dans le ___.", "pin"],
        ["Je mange du ___ avec du beurre.", "pain"]
      ]
    },
    "paire / père": {
      mots: ["paire", "père"],
      astuce: "Une paire, ce sont deux choses qui vont ensemble. Le père, c'est le papa.",
      phrases: [
        ["J'ai une nouvelle ___ de lunettes.", "paire"],
        ["Mon ___ vient me chercher.", "père"],
        ["Il achète une ___ de chaussures.", "paire"],
        ["Le ___ de Zoé est cuisinier.", "père"],
        ["Il me faut une ___ de gants.", "paire"]
      ]
    },
    "champ / chant": {
      mots: ["champ", "chant"],
      astuce: "Le chant vient de « chanter » : il prend un t. Le champ est un terrain : il prend un p.",
      phrases: [
        ["Ce ___ est recouvert de blé.", "champ"],
        ["Le ___ de cet oiseau est joli.", "chant"],
        ["Les vaches broutent dans le ___.", "champ"],
        ["La chorale apprend un nouveau ___.", "chant"],
        ["Le fermier laboure son ___.", "champ"]
      ]
    },
    "trait / très": {
      mots: ["trait", "très"],
      astuce: "Un trait se trace à la règle. « Très » veut dire « vraiment ».",
      phrases: [
        ["Je trace ce ___ à la règle.", "trait"],
        ["Cet élève est ___ gentil.", "très"],
        ["Souligne le titre d'un ___ rouge.", "trait"],
        ["Le château est ___ haut.", "très"],
        ["Dessine un ___ bien droit.", "trait"],
        ["La nuit est ___ noire.", "très"]
      ]
    },
    "signe / cygne": {
      mots: ["signe", "cygne"],
      astuce: "Le cygne est un oiseau blanc. Un signe, c'est un geste ou un dessin.",
      phrases: [
        ["Je lui fais un ___ de la main.", "signe"],
        ["Le ___ nage dans l'étang.", "cygne"],
        ["Le ___ a de belles plumes blanches.", "cygne"],
        ["Fais-moi ___ quand tu es prête.", "signe"],
        ["Le ___ « + » sert à additionner.", "signe"],
        ["Le long cou du ___ est élégant.", "cygne"]
      ]
    },
    "bond / bon": {
      mots: ["bond", "bon"],
      astuce: "Le bond vient de « bondir » : il prend un d. « Bon » se dit d'une chose qui plaît : bon, bonne.",
      phrases: [
        ["Le kangourou fait un ___.", "bond"],
        ["Ce gâteau est ___.", "bon"],
        ["Le chat fait un ___ sur le lit.", "bond"],
        ["Quel ___ repas !", "bon"],
        ["D'un ___, le lapin saute le fossé.", "bond"]
      ]
    },
    "patte / pâtes": {
      mots: ["patte", "pâtes"],
      astuce: "La patte est celle d'un animal. Les pâtes se mangent : elles ont un accent circonflexe.",
      phrases: [
        ["Le chien se lèche la ___.", "patte"],
        ["Je prépare un plat de ___.", "pâtes"],
        ["J'aime les ___ à la tomate.", "pâtes"],
        ["Le chat s'est blessé à la ___.", "patte"],
        ["Les ___ cuisent dans l'eau chaude.", "pâtes"]
      ]
    }
  },

  /*
    s ou ss : [mot à trou, « s » ou « ss »].
    À éviter : les mots qui existent des deux façons (poison / poisson, cousin / coussin).
  */
  sOuSs: [
    ["une chai___e", "s"], ["une boi___on", "ss"], ["dépen___er", "s"], ["un vi___age", "s"],
    ["une ta___e", "ss"], ["un maga___in", "s"], ["un e___cargot", "s"], ["une chemi___e", "s"],
    ["un sauci___on", "ss"], ["une surpri___e", "s"], ["une chau___ure", "ss"], ["je gli___e", "ss"],
    ["je traver___e", "s"], ["une fu___ée", "s"], ["une per___onne", "s"], ["une ca___erole", "ss"],
    ["une ceri___e", "s"], ["une pa___oire", "ss"], ["un in___ecte", "s"], ["un arti___te", "s"],
    ["un rui___eau", "ss"], ["une cour___e", "s"], ["un pa___age", "ss"], ["une blou___e", "s"],
    ["une prince___e", "ss"], ["un voi___in", "s"], ["la pou___ière", "ss"], ["la mu___ique", "s"],
    ["des ci___eaux", "s"], ["une maître___e", "ss"],
    ["une mai___on", "s"], ["un tré___or", "s"], ["un oi___eau", "s"], ["un de___in", "ss"],
    ["une ro___e", "s"], ["un bui___on", "ss"], ["une dan___e", "s"], ["une vali___e", "s"],
    ["la cui___ine", "s"], ["une ve___te", "s"], ["une répon___e", "s"], ["la vai___elle", "ss"],
    ["la mou___e", "ss"], ["une a___iette", "ss"], ["un me___age", "ss"], ["un va___e", "s"]
  ],

  /*
    Nature des mots. Chaque phrase indique la nature de quelques-uns de ses mots :
    inv = mot invariable, nc = nom commun, det = déterminant, np = nom propre,
    v = verbe, pro = pronom personnel.
  */
  natures: [
    ["Pour Halloween, les enfants se déguisent en monstres.",
      { Pour: "inv", Halloween: "np", les: "det", enfants: "nc", "déguisent": "v", monstres: "nc" }],
    ["Puis ils demandent des bonbons.",
      { Puis: "inv", ils: "pro", demandent: "v", des: "det", bonbons: "nc" }],
    ["Ils crient dans la rue et ils font peur aux passants.",
      { Ils: "pro", crient: "v", dans: "inv", la: "det", rue: "nc", font: "v", passants: "nc" }],
    ["Demain, nous visiterons Paris avec ma tante.",
      { Demain: "inv", nous: "pro", visiterons: "v", Paris: "np", avec: "inv", ma: "det", tante: "nc" }],
    ["Tu caresses toujours le chat de Léo.",
      { Tu: "pro", caresses: "v", toujours: "inv", le: "det", chat: "nc", "Léo": "np" }],
    ["La sorcière prépare une potion pendant la nuit.",
      { "sorcière": "nc", "prépare": "v", une: "det", potion: "nc", pendant: "inv", nuit: "nc" }],
    ["Vous habitez en France depuis longtemps.",
      { Vous: "pro", habitez: "v", France: "np", depuis: "inv", longtemps: "inv" }],
    ["Alice range ses livres sous le lit.",
      { Alice: "np", range: "v", ses: "det", livres: "nc", sous: "inv", lit: "nc" }],
    ["Hier, elle jouait dehors avec son frère.",
      { Hier: "inv", elle: "pro", jouait: "v", dehors: "inv", son: "det", "frère": "nc" }]
  ],

  /* Adjectifs à retrouver dans une liste de mots. */
  adjectifs: ["gentille", "heureux", "immense", "solitaire", "drôle", "fatigué", "petite", "sombre", "triste",
    "merveilleuse", "longue", "joyeux", "étroite", "courageux", "brillante", "minuscule", "léger", "bruyante"],
  autresMots: ["aujourd'hui", "voiture", "bientôt", "vélo", "aussitôt", "courir", "village", "oiseau", "assez",
    "partir", "toujours", "chaise", "chaudron", "dormir", "forêt", "souvent", "manger", "chapeau", "écrire", "pendant"],

  /* Adjectifs dans une phrase : [phrase, { adjectif: nom qu'il décrit }] */
  phrasesAdjectifs: [
    ["Un jour ensoleillé, un rat voyageait.", { "ensoleillé": "jour" }],
    ["Un petit rat vivait dans un joli village.", { petit: "rat", joli: "village" }],
    ["Il invita un cousin lointain.", { lointain: "cousin" }],
    ["Son cousin habitait la ville voisine.", { voisine: "ville" }],
    ["Il passa une journée entière au village.", { "entière": "journée" }],
    ["Le rat admira les beaux épis dorés.", { beaux: "épis", "dorés": "épis" }],
    ["Les coquelicots rouges poussent dans le champ.", { rouges: "coquelicots" }],
    ["Le rat trouva le dîner léger.", { "léger": "dîner" }],
    ["La vieille sorcière porte un chapeau pointu.", { vieille: "sorcière", pointu: "chapeau" }],
    ["Une chouette blanche survole la forêt sombre.", { blanche: "chouette", sombre: "forêt" }],
    ["Le chaudron brûlant contient une potion verte.", { "brûlant": "chaudron", verte: "potion" }],
    ["Mon frère lit un livre passionnant.", { passionnant: "livre" }],
    ["Le chat noir dort sur une grande chaise.", { noir: "chat", grande: "chaise" }]
  ],

  /* Verbe, sujet, infinitif : [groupes de la phrase, rang du sujet, rang du verbe (0 = premier), infinitif, pièges] */
  verbeSujet: [
    [["Ma camarade de classe", "aime", "les livres."], 0, 1, "aimer", ["aimé", "aimez", "aimait"]],
    [["L'été,", "les plages de sable", "attirent", "les vacanciers."], 1, 2, "attirer", ["attiré", "attirez", "attire"]],
    [["Devant la fenêtre,", "le chat", "observe", "les oiseaux."], 1, 2, "observer", ["observé", "observez", "observait"]],
    [["Rosalie", "parlait", "souvent", "à sa poupée."], 0, 1, "parler", ["parlé", "parlez", "parle"]],
    [["Chaque jour,", "les enfants", "mangent", "à la cantine."], 1, 2, "manger", ["mangé", "mangez", "mange"]],
    [["Le matin,", "le marchand", "ouvre", "son magasin."], 1, 2, "ouvrir", ["ouvrer", "ouvert", "ouvrez"]],
    [["Ma sœur et moi", "aimons", "les châteaux de sable."], 0, 1, "aimer", ["aimez", "aimé", "aime"]],
    [["Le soir,", "la chouette", "vole", "au-dessus du lac."], 1, 2, "voler", ["volé", "volez", "volait"]],
    [["Dans la tour,", "les élèves", "finissent", "leur potion."], 1, 2, "finir", ["finisser", "fini", "finit"]],
    [["Le vieux sorcier", "prend", "son balai."], 0, 1, "prendre", ["prener", "pris", "prendra"]],
    [["Demain,", "nous", "irons", "à la piscine."], 1, 2, "aller", ["irer", "allez", "allé"]],
    [["Tes amis", "font", "un gâteau."], 0, 1, "faire", ["fonter", "faites", "fait"]]
  ],

  /* Pronoms : [sujet, suite de la phrase, pronom qui remplace le sujet] */
  pronoms: [
    ["Le boulanger", "allume le four.", "il"], ["Les arbres", "perdent leurs feuilles.", "ils"],
    ["La maîtresse", "range les cahiers.", "elle"], ["Léa et moi", "rentrons ensemble.", "nous"],
    ["Alice et sa sœur", "chantent bien.", "elles"], ["Léo et Pierre", "grimpent à l'arbre.", "ils"],
    ["Ma robe jaune", "est tachée.", "elle"], ["Paul et toi", "aimez lire des livres.", "vous"],
    ["Les sorcières", "préparent une potion.", "elles"], ["Le hibou", "dort le jour.", "il"],
    ["Mon frère et moi", "jouons aux cartes.", "nous"], ["Zoé et Tom", "partent en voyage.", "ils"],
    ["Ta cousine et toi", "arrivez demain.", "vous"], ["Les fleurs", "poussent au soleil.", "elles"],
    ["La lune", "brille ce soir.", "elle"], ["Les chats", "dorment sur le lit.", "ils"]
  ],

  /* Ponctuation : [phrase, point qui convient] */
  points: [
    ["Est-ce que le voyage va durer longtemps", "?"], ["C'est le premier jour des vacances", "."],
    ["Les valises sont dans la voiture", "."], ["Où as-tu rangé ta baguette", "?"],
    ["Quel âge as-tu", "?"], ["Nous nous installons à l'arrière", "."],
    ["Pourquoi le chat miaule-t-il", "?"], ["La chouette dort dans la tour", "."],
    ["Veux-tu jouer avec moi", "?"], ["Je ne sais pas nager", "."],
    ["Combien de fioles reste-t-il", "?"], ["Il neige depuis ce matin", "."]
  ],
  /* Textes sans majuscules : une phrase par ligne, sans son point (l'app l'ajoute) ; il faut retrouver le début de chacune. */
  textes: [
    ["c'est le premier jour des vacances", "les valises sont dans la voiture"],
    ["nous nous installons à l'arrière", "nous sommes très contents"],
    ["la nuit tombe", "les chouettes sortent du château"],
    ["il pleut très fort", "je prends mon parapluie"],
    ["le chaudron bout", "la potion est prête", "elle sent bon"],
    ["mon chat a faim", "il miaule devant la porte"],
    ["la cloche sonne", "les élèves rentrent en classe"]
  ],

  /* Genre et nombre : [groupe nominal, MS / FS / MP / FP, preuve au singulier avec un ou une] */
  groupes: [
    ["l'arbre", "MS", "un arbre"], ["ma trousse", "FS", "une trousse"], ["le chat", "MS", "un chat"],
    ["sa chambre", "FS", "une chambre"], ["des chaussures", "FP", "une chaussure"],
    ["les voitures", "FP", "une voiture"], ["l'habit", "MS", "un habit"], ["les oiseaux", "MP", "un oiseau"],
    ["les chaises", "FP", "une chaise"], ["l'échelle", "FS", "une échelle"],
    ["mes amis", "MP", "un ami"], ["l'étoile", "FS", "une étoile"], ["des chaudrons", "MP", "un chaudron"],
    ["ces potions", "FP", "une potion"], ["ton cartable", "MS", "un cartable"], ["l'école", "FS", "une école"],
    ["les hiboux", "MP", "un hibou"], ["tes plumes", "FP", "une plume"], ["cette forêt", "FS", "une forêt"],
    ["l'escargot", "MS", "un escargot"], ["des livres", "MP", "un livre"], ["les images", "FP", "une image"],
    ["ses gâteaux", "MP", "un gâteau"], ["l'orage", "MS", "un orage"]
  ]
};
