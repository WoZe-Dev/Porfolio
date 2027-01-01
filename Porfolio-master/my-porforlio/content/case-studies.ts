export interface CaseStudyCapture {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Résumé en une phrase, affiché dans la liste et utilisé pour le référencement */
  summary: string;
  /** Cadre du projet : équipe, école, année */
  context: string;
  image: string;
  imageAlt: string;
  tags: string[];
  source: string;
  website?: string;
  problem: string[];
  role: string[];
  choices: { title: string; text: string }[];
  difficulty: { title: string; problem: string; solution: string; result: string };
  /** Vraies captures du projet uniquement, jamais d'illustration */
  captures: CaseStudyCapture[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "eztech",
    title: "EzTech",
    summary: "Louer du matériel tech et suivre sa livraison en direct sur une carte.",
    context: "Projet final ESGI, équipe de 3, 2026",
    image: "/eztech.png",
    imageAlt: "Page d'accueil d'EzTech",
    tags: ["Nuxt", "Express", "Prisma", "PostgreSQL", "Socket.IO", "Docker"],
    source: "https://github.com/mohed-abbas/eztech",
    website: "https://eztech.thecodeman.cloud",
    problem: [
      "Louer un écran ou un ordinateur pour quelques jours et le recevoir rapidement à Paris demande de coordonner plusieurs personnes.",
      "Le client, le livreur, l'entrepôt et l'administrateur doivent voir la même commande avancer, chacun avec ses propres actions.",
    ],
    role: [
      "Prototype de la carte, de la page de paiement et du suivi de livraison",
      "Espace livreur : commandes disponibles, livraisons, gains, retours et notifications",
      "Espace entrepôt : stock, préparation des commandes et retours",
      "Télémétrie et tests de bout en bout des parcours livreur et entrepôt",
    ],
    choices: [
      {
        title: "Un journal de stock",
        text: "Chaque ajustement enregistre qui l'a fait, quand et de combien. La quantité et le journal changent dans la même transaction.",
      },
      {
        title: "Un accès limité à son entrepôt",
        text: "Une seule fonction vérifie les droits : un gestionnaire ne voit que son entrepôt, un administrateur les voit tous.",
      },
      {
        title: "Un temps d'arrivée calculé localement",
        text: "Le temps affiché vient de la distance et d'une vitesse moyenne en ville. C'est une estimation, mais elle ne dépend d'aucun service externe.",
      },
    ],
    difficulty: {
      title: "Deux livreurs acceptent la même commande",
      problem:
        "Une commande est proposée à plusieurs livreurs en même temps. Si deux d'entre eux cliquent sur « Accepter » au même instant, elle risque d'être attribuée deux fois.",
      solution:
        "L'attribution se fait en une seule requête, qui ne modifie la commande que si elle n'a pas encore de livreur. La base de données départage les deux demandes.",
      result: "Le premier obtient la livraison, le serveur répond au second que la commande n'est plus disponible.",
    },
    captures: [
      {
        src: "/etudes-de-cas/eztech-livreur.webp",
        alt: "Tableau de bord du livreur avec la liste des commandes à accepter ou refuser",
        caption: "Espace livreur, avec des données de démonstration",
        width: 1440,
        height: 900,
      },
      {
        src: "/etudes-de-cas/eztech-entrepot.webp",
        alt: "Tableau de bord de l'entrepôt avec les commandes à préparer et les alertes de stock",
        caption: "Espace entrepôt : commandes à préparer et stock bas",
        width: 1440,
        height: 900,
      },
      {
        src: "/etudes-de-cas/eztech-catalogue.webp",
        alt: "Catalogue des produits à louer",
        caption: "Catalogue côté client",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "vexilon-esport",
    title: "Vexilon Esport",
    summary: "Le site d'une association esport, qu'elle met à jour sans toucher au code.",
    context: "Site d'une association, 2026",
    image: "/vexilon-esport.jpg",
    imageAlt: "Visuel du site Vexilon Esport",
    tags: ["Next.js", "React", "TypeScript", "GSAP", "Tailwind CSS"],
    source: "https://github.com/wozevalo/vexilon",
    website: "https://vexilon-esport.fr/",
    problem: [
      "L'association avait besoin de présenter ses membres et d'annoncer ses événements.",
      "Le contenu change souvent : il fallait pouvoir publier un article ou un événement sans passer par un développeur.",
    ],
    role: [
      "Développement du site public : accueil, membres, événements et actualités",
      "Espace de gestion avec éditeur de texte et envoi d'images et de vidéos",
      "Référencement : plan du site et données structurées",
    ],
    choices: [
      {
        title: "Des fichiers JSON plutôt qu'une base",
        text: "Le volume de contenu est petit. Chaque écriture passe par un fichier temporaire puis un renommage, pour qu'une coupure ne laisse jamais un fichier incomplet.",
      },
      {
        title: "Un contenu nettoyé côté serveur",
        text: "Le texte de l'éditeur passe par une liste de balises autorisées avant d'être enregistré. Les scripts sont supprimés.",
      },
      {
        title: "Un fond animé qui s'adapte",
        text: "Le site mesure la fluidité sur les premières images et baisse la qualité du fond si l'appareil ne suit pas.",
      },
    ],
    difficulty: {
      title: "Les images envoyées restaient introuvables",
      problem:
        "En production, une image ajoutée depuis l'espace de gestion renvoyait une erreur 404 jusqu'au redémarrage du serveur. Next.js ne lit la liste des fichiers publics qu'une fois, au démarrage.",
      solution:
        "J'ai ajouté une route qui sert les nouveaux fichiers. Elle contrôle le nom et l'extension, et gère la lecture partielle dont les vidéos ont besoin.",
      result: "Une image ou une vidéo est visible dès son envoi, sans redémarrage.",
    },
    captures: [
      {
        src: "/etudes-de-cas/vexilon-evenements.webp",
        alt: "Page des événements de Vexilon Esport",
        caption: "Page des événements",
        width: 1440,
        height: 900,
      },
      {
        src: "/etudes-de-cas/vexilon-actualites.webp",
        alt: "Page des actualités de Vexilon Esport",
        caption: "Page des actualités, gérée par l'association",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "palestre",
    title: "Palestre",
    summary: "Une machine virtuelle en Rust qui exécute des programmes reçus par le réseau.",
    context: "Projet ESGI en équipe, 2026",
    image: "/palestre.jpg",
    imageAlt: "Illustration antique du projet Palestre",
    tags: ["Rust", "Cargo", "TCP", "JSON"],
    source: "https://github.com/mohed-abbas/protjet-rust",
    problem: [
      "Des agents écrits en bytecode s'affrontent dans une arène. Le même programme doit toujours donner le même résultat.",
      "Le serveur reçoit des fichiers et des messages d'inconnus : aucun ne doit pouvoir le faire planter ni remplir sa mémoire.",
    ],
    role: [
      "Responsable du chargement des fichiers, du protocole d'échange et du serveur d'exécution",
      "Comparaison des solutions, choix et justification de chaque décision dans le journal du projet",
      "Code de cette partie écrit avec un assistant IA, puis vérifié par des tests et des mesures, comme le détaille le journal",
    ],
    choices: [
      {
        title: "Un fil d'exécution par connexion",
        text: "Un client lent ne bloque pas les autres. Rien n'est partagé entre les connexions, donc aucun verrou n'est nécessaire.",
      },
      {
        title: "Une structure Rust par message",
        text: "Les types sont vérifiés à la lecture. Dans nos mesures, c'est environ deux fois plus rapide que de parcourir un arbre JSON.",
      },
      {
        title: "Une simple liste pour les sessions",
        text: "Avec 16 sessions au plus, une liste suffit et reste plus simple à expliquer qu'une table de hachage.",
      },
    ],
    difficulty: {
      title: "Un client qui ment sur la taille de son message",
      problem:
        "Chaque message annonce sa longueur. Un client peut annoncer 4 Go et ne rien envoyer : si le serveur réserve la mémoire tout de suite, c'est le client qui décide de sa consommation.",
      solution:
        "Le serveur lit les 5 octets d'en-tête et compare la longueur à une limite avant toute réservation. Les mesures ont aussi montré que la première version perdait du temps à remplir la mémoire de zéros : elle a été remplacée.",
      result: "Un message trop long est refusé sans être lu. Face à un client qui ment, la version retenue est environ 50 fois plus rapide que la première.",
    },
    captures: [],
  },
  {
    slug: "leboncoin-terminal",
    title: "Leboncoin en terminal",
    summary: "Une plateforme d'achat complète, utilisable depuis un terminal ou en SSH.",
    context: "Projet ESGI en équipe de 3, 2026",
    image: "/projet-go.svg",
    imageAlt: "Illustration du projet Leboncoin en terminal",
    tags: ["Go", "PostgreSQL", "Docker", "SSH"],
    source: "https://github.com/WoZe-Dev/Projet-Go",
    problem: [
      "Proposer un vrai parcours d'achat sans navigateur : compte, recherche, panier, paiement simulé et commandes.",
      "Le client et l'administrateur ont chacun leur application, reliée au même serveur.",
    ],
    role: [
      "Inscription confirmée par un code reçu par email, connexion et mot de passe oublié",
      "Gestion des utilisateurs côté administrateur",
      "Recherche de produits par nom, catégorie et prix HT ou TTC",
      "Panier enregistré sur le serveur et lié au compte",
    ],
    choices: [
      {
        title: "Les prix calculés par PostgreSQL",
        text: "La TVA et les totaux utilisent des nombres décimaux exacts, ce qui évite les erreurs d'arrondi des nombres à virgule.",
      },
      {
        title: "Des recherches protégées",
        text: "Les critères sont transmis à part de la requête SQL, jamais écrits dedans. Cela protège des injections.",
      },
      {
        title: "Des réponses qui ne révèlent rien",
        text: "Le message est le même que l'email existe ou non. On ne peut donc pas deviner qui possède un compte.",
      },
    ],
    difficulty: {
      title: "Un seul panier par utilisateur",
      problem:
        "Le panier est créé à la première utilisation. Deux requêtes simultanées peuvent essayer de le créer en même temps, et la référence tirée au hasard peut déjà exister.",
      solution:
        "La base impose l'unicité du panier et de sa référence. En cas de conflit, rien n'est inséré et le serveur relit le panier, avec cinq essais au maximum.",
      result: "Les deux requêtes retrouvent le même panier, sans doublon ni erreur pour l'utilisateur.",
    },
    captures: [],
  },
  {
    slug: "wtr-tourney",
    title: "WTR-Tourney",
    summary: "Des tournois à élimination directe suivis en temps réel.",
    context: "Projet ESGI en équipe de 3, 2026",
    image: "/miniature.png",
    imageAlt: "Arbre d'un tournoi terminé dans WTR-Tourney",
    tags: ["React", "TypeScript", "Express", "Socket.IO", "Prisma", "PostgreSQL"],
    source: "https://github.com/WilsonSan5/wtr-tourney",
    problem: [
      "Jusqu'à 16 joueurs rejoignent un salon, s'affrontent en duel et suivent l'arbre du tournoi en direct.",
      "Tout le monde doit voir le même état, même quand un joueur recharge sa page ou perd sa connexion.",
    ],
    role: [
      "Présence des joueurs dans les salons",
      "Reprise après une coupure réseau",
      "Vérification des messages reçus par le serveur",
      "Tests de bout en bout des salons",
    ],
    choices: [
      {
        title: "Un délai de 4 secondes avant « hors ligne »",
        text: "Recharger la page ne fait plus clignoter le statut du joueur pour les autres.",
      },
      {
        title: "Un suivi par onglet",
        text: "Un joueur reste en ligne tant qu'il garde au moins un onglet ouvert.",
      },
      {
        title: "Une remise à zéro au démarrage",
        text: "Après un arrêt brutal du serveur, personne ne reste affiché en ligne par erreur.",
      },
    ],
    difficulty: {
      title: "Le 17e joueur dans un salon de 16",
      problem:
        "Quand plusieurs joueurs demandent la dernière place au même instant, chacun peut lire « 15 inscrits » et être accepté.",
      solution:
        "Une nouvelle inscription verrouille le salon dans la base, puis relit la liste des joueurs. Les demandes passent ainsi l'une après l'autre.",
      result: "Un test envoie quatre demandes simultanées pour la dernière place : une seule est acceptée, les trois autres sont refusées.",
    },
    captures: [
      {
        src: "/miniature.png",
        alt: "Tournoi terminé avec l'arbre des matchs et le chat",
        caption: "Tournoi terminé : arbre des matchs, vainqueur et chat",
        width: 1920,
        height: 1080,
      },
    ],
  },
  {
    slug: "hackathon-michelin",
    title: "Hackathon Michelin",
    summary: "Une application pour découvrir des restaurants et collectionner ses souvenirs.",
    context: "Hackathon en équipe, 2026",
    image: "/michelin.jpg",
    imageAlt: "Visuel du hackathon Michelin",
    tags: ["Next.js", "React", "Express", "Prisma", "Docker"],
    source: "https://github.com/mohed-abbas/leguidemichelin",
    problem: [
      "Donner envie à la Gen Z de découvrir des restaurants, avec un parcours proche du jeu : visites, points et souvenirs.",
      "Pour que l'application vive, l'équipe devait aussi pouvoir gérer les restaurants, les cartes et les comptes.",
    ],
    role: [
      "Tableau de bord administrateur avec les chiffres clés",
      "Gestion des restaurants et de leurs plats",
      "Gestion des utilisateurs et de leurs rôles",
      "Script de vérification et liste de tests manuels",
    ],
    choices: [
      {
        title: "Désactiver au lieu de supprimer",
        text: "Un restaurant désactivé disparaît de l'application et peut être réactivé en un clic.",
      },
      {
        title: "Des prix en centimes",
        text: "L'administrateur saisit des euros, le serveur enregistre un nombre entier de centimes.",
      },
      {
        title: "Un accès contrôlé côté serveur",
        text: "Le rôle est vérifié avant d'afficher la page. Un visiteur ou un client est redirigé.",
      },
    ],
    difficulty: {
      title: "Vérifier trois profils en peu de temps",
      problem:
        "Client, restaurateur et administrateur n'ont pas les mêmes droits. Tout retester à la main après chaque changement n'était pas possible pendant un hackathon.",
      solution:
        "J'ai écrit un script qui se connecte avec les trois profils et appelle les adresses utilisées par l'administration, complété par une liste de tests manuels pour l'interface.",
      result: "Une seule commande suffit pour vérifier les accès et les opérations principales.",
    },
    captures: [],
  },
  {
    slug: "collaboard",
    title: "Collaboard",
    summary: "Un outil de gestion de projet en équipe, dans l'esprit de Trello.",
    context: "Projet annuel ESGI en équipe de 3, 2025",
    image: "/kanboard.png",
    imageAlt: "Illustration d'un tableau de tâches",
    tags: ["Laravel", "Livewire", "SQL", "JavaScript"],
    source: "https://github.com/mohed-abbas/collaboard",
    problem: [
      "Une équipe a besoin de voir au même endroit ce qui est à faire, en cours et terminé.",
      "Chaque personne participe à plusieurs projets et doit passer facilement de l'un à l'autre.",
    ],
    role: [
      "Tableau de bord : liste, création, modification et suppression des projets",
      "Modification et suppression des colonnes d'un tableau",
      "Navigation entre les projets et leurs tableaux",
    ],
    choices: [
      {
        title: "Livewire",
        text: "Les fenêtres et les listes se mettent à jour sans recharger la page, en restant dans Laravel.",
      },
      {
        title: "Une validation côté serveur",
        text: "Le nom d'un projet ou d'une colonne est vérifié avant chaque enregistrement.",
      },
      {
        title: "Une fenêtre pour créer et modifier",
        text: "Le même formulaire sert aux deux actions, ce qui évite de maintenir deux écrans.",
      },
    ],
    difficulty: {
      title: "Montrer les bons projets à la bonne personne",
      problem:
        "Un utilisateur doit retrouver les projets qu'il a créés et ceux où il a été invité, sans pouvoir supprimer le projet d'un autre.",
      solution:
        "Une seule requête réunit les projets créés et les projets rejoints. Avant une suppression, le serveur vérifie que la demande vient du propriétaire.",
      result: "Tous les projets sont au même endroit, et un membre invité ne peut pas supprimer le travail de l'équipe.",
    },
    captures: [],
  },
  {
    slug: "recherche-images",
    title: "Recherche d'images",
    summary: "Retrouver la référence d'un produit à partir d'une simple photo.",
    context: "Projet réalisé seul, 2024",
    image: "/recherche-img.png",
    imageAlt: "Outil de recherche d'images similaires",
    tags: ["Python", "Flask", "TensorFlow", "scikit-learn"],
    source: "https://github.com/WoZe-Dev/tricycle-research",
    website: "/tricycle-office-img",
    problem: [
      "Dans un catalogue de mobilier, retrouver un produit sans connaître son nom ni sa référence prend du temps.",
      "L'idée : envoyer une photo et obtenir les produits du catalogue qui lui ressemblent le plus.",
    ],
    role: [
      "Récupération des images du catalogue",
      "Analyse et comparaison des images",
      "Interface web d'envoi et d'affichage des résultats",
    ],
    choices: [
      {
        title: "Un modèle déjà entraîné",
        text: "VGG16 transforme chaque image en une suite de nombres. Pas besoin de constituer et d'annoter un jeu de données.",
      },
      {
        title: "Un cache par image",
        text: "Les images du catalogue sont analysées au démarrage. Une recherche n'a plus que la nouvelle photo à analyser.",
      },
      {
        title: "Un seuil qui s'adapte",
        text: "La limite de ressemblance dépend des résultats obtenus. Dix images au maximum sont affichées.",
      },
    ],
    difficulty: {
      title: "Des photos prises dans des conditions différentes",
      problem:
        "La même chaise photographiée dans un bureau sombre ou sur fond blanc donne deux images très différentes pour l'ordinateur.",
      solution:
        "Toutes les images passent par la même préparation : même taille, niveaux de gris, puis lumière et contraste uniformisés.",
      result: "La comparaison porte davantage sur la forme du produit que sur l'éclairage de la photo.",
    },
    captures: [
      {
        src: "/recherche-img.png",
        alt: "Zone d'envoi d'une image dans l'outil de recherche",
        caption: "Envoi d'une photo pour lancer la recherche",
        width: 1354,
        height: 376,
      },
    ],
  },
  {
    slug: "betweenus",
    title: "BetweenUs",
    summary: "Une galerie pour réunir et partager les photos d'un voyage entre amis.",
    context: "Projet ESGI en équipe de 3, 2025",
    image: "/betweenus.png",
    imageAlt: "Page d'accueil de BetweenUs",
    tags: ["PHP", "SCSS", "JavaScript", "Docker"],
    source: "https://github.com/mohedabbas/betweenus",
    website: "/betweenus",
    problem: [
      "Après un voyage, les photos sont dispersées entre les téléphones de chacun.",
      "BetweenUs les réunit dans des galeries, accessibles avec un compte.",
    ],
    role: [
      "Pages d'inscription, de connexion et de mot de passe oublié",
      "Menu, pied de page et profil utilisateur",
      "Bouton d'envoi de plusieurs photos à la fois",
    ],
    choices: [
      {
        title: "Un fichier SCSS par composant",
        text: "Boutons, formulaires, menu et pied de page ont chacun leur fichier. Une modification reste localisée.",
      },
      {
        title: "Un envoi sans formulaire classique",
        text: "Le navigateur envoie les photos en arrière-plan dès qu'elles sont choisies.",
      },
      {
        title: "Une protection CSRF",
        text: "Chaque envoi contient un jeton, vérifié par le serveur avant d'accepter les photos.",
      },
    ],
    difficulty: {
      title: "Envoyer plusieurs photos en une fois",
      problem:
        "PHP ne regroupe pas les données par photo : il donne d'un côté tous les noms, de l'autre toutes les tailles. Le code existant n'acceptait qu'un seul fichier.",
      solution:
        "Le serveur reconstitue chaque photo une par une, puis utilise la même fonction d'enregistrement que pour un envoi simple.",
      result: "L'utilisateur choisit toutes ses photos d'un coup, et l'envoi d'une seule photo continue de fonctionner.",
    },
    captures: [
      {
        src: "/betweenus.png",
        alt: "Page d'accueil de BetweenUs",
        caption: "Page d'accueil",
        width: 1390,
        height: 750,
      },
    ],
  },
];
