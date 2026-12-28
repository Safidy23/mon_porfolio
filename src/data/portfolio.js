// Centralise toutes les informations du portfolio ici.
// Modifie ce fichier pour mettre à jour le contenu du site sans toucher aux composants.

export const portfolio = {
  seo: {
    title: 'Randriamahafaly Safidy Thierry — Développeur Full Stack & Mobile',
    description:
      "Portfolio de Randriamahafaly Safidy Thierry, étudiant en Génie Logiciel et développeur Full Stack & Mobile. Découvrez mes projets, compétences et parcours.",
  },

  personal: {
    name: 'Randriamahafaly Safidy Thierry',
    title: 'Développeur Full Stack & Mobile',
    tagline: 'Je conçois des applications web et mobiles modernes, performantes et intuitives.',
    description:
      "Étudiant en Génie Logiciel et Développement d'Applications Mobiles, je conçois des solutions web et mobiles robustes, du back-end à l'interface utilisateur. Curieux et rigoureux, j'aime transformer des idées en produits concrets, et je m'investis également dans la cybersécurité, l'animation et le montage de projets techniques.",
    location: 'Fandriana, Madagascar',
    email: 'safilaureat@gmail.com',
    phone: '038 05 456 18',
    avatar: '/images/profile.jpeg',
    cv: '/CV_Safidy_Thierry.pdf',
    quote: "Il n'y a pas de problème sans solution.",
  },

  // Envoi du formulaire de contact (service FormSubmit, sans serveur).
  // Les messages sont transférés à l'adresse indiquée à la fin de l'URL.
  // Pour changer de service (Formspree, EmailJS...), modifie simplement cette URL.
  contactForm: {
    endpoint: 'https://formsubmit.co/ajax/safilaureat@gmail.com',
  },

  social: {
    github: 'https://github.com/Safidy23',
    linkedin: 'https://www.linkedin.com/in/safilaureat',
    facebook: 'https://www.facebook.com/profile.php?id=100070846701466',
    instagram: 'https://instagram.com/Safilaureat.Randriamahafaly',
  },

  stats: [
    { label: 'Projets déployés', value: 4 },
    { label: 'Technologies maîtrisées', value: 10 },
    { label: 'Projets en cours de réalisation', value: 15 },
  ],

  about: {
    specialty:
      "Développement Full Stack (web) et développement d'applications mobiles avec Flutter.",
    approach:
      "Méthodique et curieux : j'aborde chaque projet par une analyse claire du besoin avant de coder, en veillant à produire un code propre, testé et maintenable.",
    goals:
      "Renforcer mon expertise en génie logiciel et en cybersécurité, et contribuer à des projets ambitieux, du web au mobile.",
    passion:
      "Résoudre des problèmes concrets par le code — fidèle à ma devise : « Il n'y a pas de problème sans solution. »",
  },

  skills: [
    {
      category: 'Frontend',
      items: [
        { name: 'HTML', description: 'Structure sémantique des pages web' },
        { name: 'CSS', description: 'Mise en forme et responsive design' },
        { name: 'JavaScript', description: 'Logique et interactivité côté client' },
        { name: 'React', description: 'Interfaces utilisateur modernes et réactives' },
        { name: 'Angular', description: 'Framework front-end structuré en TypeScript' },
        { name: 'Tailwind CSS', description: 'Framework CSS utility-first' },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'PHP', description: 'Développement backend côté serveur' },
        { name: 'Laravel', description: 'Framework PHP robuste et élégant' },
        { name: 'Java', description: 'Programmation orientée objet et applications robustes' },
        { name: 'C++', description: 'Programmation performante et algorithmique' },
      ],
    },
    {
      category: 'Mobile',
      items: [
        { name: 'Flutter', description: 'Applications mobiles cross-platform' },
        { name: 'Android Studio', description: 'IDE officiel pour développer des applications Android' },
      ],
    },
    {
      category: 'Base de données',
      items: [
        { name: 'MySQL', description: 'Système de gestion de base de données relationnelle' },
        { name: 'PostgreSQL', description: 'Base de données relationnelle avancée' },
        { name: 'SQLite', description: 'Base de données légère et embarquée' },
      ],
    },
    {
      category: 'Outils',
      items: [
        { name: 'Git', description: 'Gestion de versions du code' },
        { name: 'GitHub', description: 'Hébergement et collaboration de code' },
        { name: 'VS Code', description: 'Éditeur de code principal' },
      ],
    },
  ],

  projects: [
    {
      title: 'Menabe Travel',
      description:
        'Site touristique du Menabe (Madagascar) : destinations, circuits, activités, carte interactive et demande de réservation.',
      details:
        'Menabe Travel est un site touristique dédié à l’ouest de Madagascar — baobabs, forêt sèche, mangroves et villages côtiers. Il propose des destinations, des circuits, des activités et des événements, avec recherche et filtres, galerie, carte interactive, demande de devis et comptes clients. Une interface d’administration permet de gérer le catalogue. Pensé d’abord pour Android, installable comme une application (PWA) et disponible en français, anglais et malgache. Déployé sur Vercel.',
      features: [
        'Destinations, circuits, activités et événements avec recherche et filtres',
        'Carte interactive et galerie photos',
        'Demande de devis et de réservation, suivi des demandes',
        'Comptes clients et espace d’administration (catalogue, messages)',
        'Application installable (PWA), pensée d’abord pour Android',
        'Français, anglais et malgache, mode clair / sombre',
      ],
      image: '/images/projects/tour-menabe.png',
      technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Leaflet'],
      category: 'Web',
      github: 'https://github.com/Safidy23/tour-menabe',
      demo: 'https://tour-menabe.vercel.app',
    },
    {
      title: 'ISSTM — Site institutionnel',
      description:
        'Site web officiel de l’Institut Supérieur des Sciences et Technologies de Mahajanga : présentation, actualités, galerie et inscription.',
      details:
        'Site institutionnel en ligne de l’ISSTM (Mahajanga), présentant l’établissement, la vie étudiante, les actualités, la galerie photo et la procédure d’inscription, avec un formulaire de contact. Il propose une recherche, un mode clair/sombre et un choix de langue.',
      features: [
        'Pages Établissement, Vie étudiante, Actualités et Galerie',
        'Inscription en ligne et page de contact',
        'Recherche dans le site',
        'Mode clair / sombre et choix de la langue',
        'Interface responsive',
      ],
      image: '/images/projects/isstm.png',
      technologies: ['PHP', 'Laravel', 'React', 'JavaScript', 'Tailwind CSS'],
      category: 'Web',
      github: 'https://github.com/Safidy23/isstm-site',
      demo: 'https://isstm.gasycoder.com',
    },
    {
      title: 'SafeBox',
      description:
        'Application web de stockage de fichiers privé et sécurisé : dépôt, organisation et partage de documents.',
      details:
        'SafeBox est une application web de stockage de fichiers personnel, construite avec Next.js et Supabase (authentification, base de données PostgreSQL et stockage). Chaque utilisateur dépose ses documents, images, vidéos et musiques, les organise et les retrouve depuis tous ses appareils. Les fichiers sont privés par défaut et ne sont partagés que par un lien créé par l’utilisateur. Déployée sur Vercel.',
      features: [
        'Inscription, connexion et réinitialisation du mot de passe',
        'Dépôt de fichiers par glisser-déposer (50 Mo maximum), classés en documents, images, vidéos et musiques',
        'Favoris, corbeille et liens de partage sécurisés',
        'Amis, groupes et messagerie entre utilisateurs',
        'Espace administrateur : utilisateurs, fichiers et partages',
        'Thème clair / sombre et interface adaptée à tous les écrans',
      ],
      image: '/images/projects/safebox.png',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      category: 'Web',
      github: 'https://github.com/Safidy23/application-stockage-docs',
      demo: 'https://safebox-seven.vercel.app',
    },
    {
      title: 'LiveConnex',
      description:
        'Application web de réseau social : se connecter, communiquer et partager, en français, anglais et malgache.',
      details:
        'LiveConnex est une application web construite avec Next.js, pensée pour connecter les gens, communiquer et partager (« Connecter. Communiquer. Partager. »). Elle propose la création de compte, la connexion et la récupération du mot de passe, un choix de langue FR / EN / MG et peut s’installer sur le téléphone comme une application. Déployée sur Vercel.',
      features: [
        'Création de compte, connexion et mot de passe oublié',
        'Interface disponible en français, anglais et malgache',
        'Installable sur téléphone (application web progressive)',
        'Interface responsive adaptée au mobile',
      ],
      image: '/images/projects/liveconnex.png',
      technologies: ['Next.js', 'React'],
      category: 'Web',
      github: 'https://github.com/Safidy23/liveconnex',
      demo: 'https://liveconnex.vercel.app',
    },
  ],

  experiences: [
    {
      period: '2024',
      role: 'Développeur Logiciel',
      organization: 'Bibliothèque Numérique de Mahajanga, ISSTM',
      description:
        'Conception et développement d’applications web et mobiles : sites web, applications Flutter, logiciels de gestion.',
      technologies: ['PHP', 'Laravel', 'Flutter', 'Java'],
    },
    {
      period: '2025',
      role: 'Chargé du montage de projet',
      description:
        'Participation au montage et à la structuration de projets techniques, de l’idée à la mise en œuvre.',
      missions: [
        'Analyser les besoins et définir les objectifs du projet',
        'Rédiger le cahier des charges et structurer les différentes étapes',
        'Planifier les tâches, les ressources et le calendrier de réalisation',
        'Coordonner les intervenants et suivre l’avancement du projet',
        'Préparer et présenter les documents de projet',
      ],
      technologies: [],
    },
    {
      period: '2025',
      role: 'Animateur',
      description: 'Animation d’activités et encadrement de groupes.',
      missions: [
        'Concevoir et animer des activités pour des groupes de participants',
        'Encadrer les groupes et veiller à leur sécurité et à leur bonne entente',
        'Communiquer clairement, motiver et fédérer les participants',
        'Travailler en équipe avec les autres animateurs et les responsables',
        'Gérer les imprévus avec calme et sens des responsabilités',
      ],
      technologies: [],
    },
    {
      period: '2024 - Présent',
      role: 'Développeur indépendant',
      organization: 'Projets personnels',
      description:
        'Développement de projets personnels — applications mobiles, sites web et logiciels — en autoformation continue.',
      technologies: ['PHP', 'Flutter', 'Java', 'C++'],
    },
  ],

  education: [
    {
      degree: 'BEPC',
      institution: 'Lycée St Pierre, Miandrivazo',
      year: '2019 - 2020',
      field: 'Lauréat — Mention : Très Bien',
      icon: 'Award',
    },
    {
      degree: 'Baccalauréat (BACC)',
      institution: 'Lycée St Pierre, Miandrivazo',
      year: '2022 - 2023',
      field: 'Série D',
      icon: 'BookOpen',
    },
    {
      degree: 'Licence',
      institution: 'Institut Supérieur des Sciences et Technologies de Mahajanga',
      year: '2025 - 2026',
      field: 'Génie Logiciel & Développement d’Applications Mobiles',
      icon: 'GraduationCap',
    },
    {
      degree: 'Formation en Cybersécurité',
      year: '2025',
      field: 'Cybersécurité',
      icon: 'ShieldCheck',
    },
  ],

  services: [
    {
      title: 'Développement Web',
      description: 'Création de sites web modernes, performants et responsives.',
    },
    {
      title: 'Applications Web & Mobiles',
      description: 'Conception d’applications web et mobiles complètes et sur mesure (Flutter).',
    },
    {
      title: 'UI/UX',
      description: 'Conception d’interfaces intuitives centrées sur l’utilisateur.',
    },
    {
      title: 'Backend & API',
      description: 'Développement d’API robustes et de logique métier côté serveur.',
    },
    {
      title: 'Base de données',
      description: 'Conception et optimisation de bases de données relationnelles.',
    },
    {
      title: 'Maintenance',
      description: 'Suivi, correction et amélioration continue des applications existantes.',
    },
  ],

  process: [
    {
      step: '01',
      title: 'Analyse',
      description: 'Compréhension des besoins, objectifs et contraintes du projet.',
    },
    {
      step: '02',
      title: 'Conception',
      description: 'Définition de l’architecture, des maquettes et de l’expérience utilisateur.',
    },
    {
      step: '03',
      title: 'Développement',
      description: 'Mise en œuvre technique avec un code propre et maintenable.',
    },
    {
      step: '04',
      title: 'Tests',
      description: 'Vérification de la qualité, de la stabilité et du responsive.',
    },
    {
      step: '05',
      title: 'Déploiement',
      description: 'Mise en ligne et suivi post-déploiement.',
    },
  ],
};
