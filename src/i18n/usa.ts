import type { Lang, Translations } from "./translations";

/** Versions élargies des textes : les traductions USA ne sont pas des littéraux figés. */
type Wide<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Wide<U>[]
    : T extends object
      ? { [K in keyof T]?: Wide<T[K]> }
      : T;

type UsaOverrides = {
  [L in Lang]: Wide<Translations[L]> & {
    seo: Record<string, { title: string; description: string }>;
  };
};

/**
 * Contenus de la section ASED USA. Les clés absentes reprennent automatiquement
 * celles du site principal (formulaires, mentions de démonstration, etc.).
 */
export const usaTranslations = {
  fr: {
    brand: {
      name: "ASED USA",
      tagline: "Solidarité avec les enfants démunis",
    },
    nav: {
      home: "Accueil USA",
      usa: "ASED USA",
      mali: "Retour au Mali",
      association: "À propos USA",
      team: "Notre équipe USA",
      vision: "Notre vision USA",
      mission: "Notre mission USA",
      projects: "Nos programmes USA",
      contact: "Nous contacter",
      partnerships: "Partenariats USA",
      news: "Actualités USA",
      gallery: "Galerie USA",
      donate: "Faire un geste",
      sponsor: "Parrainer un enfant",
      actions: "Agir",
      takeAction: "Agir",
    },
    home: {
      tagline: "Habiller, nourrir, accompagner",
      subtitle:
        "ASED USA soutient les enfants démunis en leur fournissant des vêtements, des repas et des activités récréatives et communautaires sûres et inclusives, qui favorisent leur bien-être et leur sentiment d'appartenance.",
      ctaDon: "Soutenir les enfants",
      ctaDiscover: "Découvrir ASED USA",
      actionsTitle: "Nos activités USA",
      pillars: [
        {
          title: "Vêtements",
          text: "Des vêtements adaptés pour que chaque enfant soit habillé, protégé et traité avec dignité.",
        },
        {
          title: "Repas",
          text: "Des repas réguliers pour que l'enfant ait l'énergie d'apprendre, de jouer et de grandir.",
        },
        {
          title: "Loisirs sûrs",
          text: "Des espaces de jeu sûrs où chaque enfant peut participer, créer et se détendre.",
        },
        {
          title: "Communauté inclusive",
          text: "Des activités qui rassemblent familles et voisins et renforcent le sentiment d'appartenance.",
        },
      ],
      figuresTitle: "Notre engagement USA",
      figures: [
        { value: "4", label: "domaines d'accompagnement" },
        { value: "1", label: "mission commune avec ASED Care" },
        { value: "100 %", label: "au service des enfants" },
        { value: "USA", label: "solidarité depuis les États-Unis" },
      ],
      historyTitle: "Notre histoire USA",
      historyText:
        "ASED USA est le cercle de solidarité américain d'ASED Care. Il mobilise des personnes et des partenaires aux États-Unis pour soutenir des actions concrètes : habiller, nourrir et offrir aux enfants des moments de jeu, de rencontre et d'appartenance, en lien avec les équipes d'ASED au Mali.",
      ctaGallery: "Voir les activités",
      badge: "ASED USA · Solidarité avec les enfants",
      brandEyebrow: "ASED USA",
      historyEyebrow: "États-Unis · Mali",
      floatYear: "USA",
      floatPlace: "Solidarité avec ASED Care",
      heroAltMain: "Enfants accompagnés par la communauté ASED",
      heroAltHousing: "Familles accompagnées par ASED",
      heroAltChildren: "Enfants participant aux activités ASED",
      historyAlt: "Membres de la communauté ASED",
      impactTitle: "Chaque geste crée un sentiment d'appartenance",
      impactText:
        "Rejoignez ASED USA pour que chaque enfant se sente habillé, nourri, en sécurité et inclus.",
      ctaTitle: "Ensemble, faisons la différence depuis les États-Unis",
      ctaText:
        "Votre soutien finance des vêtements, des repas et des activités sûres et inclusives pour les enfants accompagnés.",
      ctaButton: "Soutenir ASED USA",
    },
    association: {
      title: "À propos d'ASED USA",
      intro:
        "ASED USA soutient les enfants démunis en leur fournissant des vêtements, des repas et des activités récréatives et communautaires sûres et inclusives, qui favorisent leur bien-être et leur sentiment d'appartenance.",
      sections: [
        {
          title: "Qui sommes-nous ?",
          text: "Un cercle de solidarité basé aux États-Unis qui mobilise des bénévoles, des familles et des partenaires autour d'actions simples et concrètes en faveur des enfants.",
        },
        {
          title: "Nos valeurs",
          text: "Bien-être, inclusion, dignité et solidarité. Nous veillons à ce que chaque activité soit sûre, accueillante et respectueuse des enfants comme des familles.",
        },
        {
          title: "Notre lien avec le Mali",
          text: "ASED USA agit en complément d'ASED Care à Kidal. Les dons et les initiatives américaines soutiennent des priorités définies avec les équipes de terrain.",
        },
      ],
      cta: "Découvrir notre vision USA",
    },
    vision: {
      title: "Notre vision USA",
      intro: "Que chaque enfant se sente en sécurité, inclus et accompagné.",
      items: [
        {
          title: "Le bien-être des enfants",
          text: "Être habillé, bien nourri et pouvoir jouer en sécurité : des conditions essentielles pour grandir sereinement.",
        },
        {
          title: "Le sentiment d'appartenance",
          text: "Créer des moments de rencontre et d'activité où chaque enfant se sent accueilli, reconnu et valorisé.",
        },
      ],
      quote:
        "Un enfant habillé, nourri et inclus est un enfant qui peut imaginer son avenir.",
      cta: "Notre mission USA",
    },
    mission: {
      title: "Notre mission USA",
      intro: "Quatre engagements concrets, au service du bien-être de l'enfant.",
      items: [
        {
          title: "Fournir des vêtements",
          text: "Collecter et distribuer des vêtements adaptés pour protéger les enfants et préserver leur dignité.",
        },
        {
          title: "Assurer des repas",
          text: "Soutenir des repas réguliers et nutritifs pour que les enfants aient l'énergie d'apprendre et de jouer.",
        },
        {
          title: "Offrir des loisirs sûrs",
          text: "Organiser ou soutenir des activités récréatives sûres, accessibles à tous les enfants.",
        },
        {
          title: "Créer du lien communautaire",
          text: "Favoriser des activités inclusives qui rassemblent enfants, familles et communautés.",
        },
      ],
      resultsTitle: "Ce que nous voulons rendre possible",
      results: [
        "Des enfants habillés et protégés",
        "Des repas réguliers partagés",
        "Des moments de jeu en sécurité",
        "Une communauté où chaque enfant a sa place",
      ],
      cta: "Soutenir la mission USA",
    },
    team: {
      title: "Notre équipe USA",
      intro:
        "Des bénévoles et des membres engagés aux États-Unis, en lien avec les équipes d'ASED au Mali. Les noms et photos seront complétés par l'association.",
      roles: [
        { role: "Coordination USA", name: "À compléter", text: "Coordination générale des actions et des partenariats américains." },
        { role: "Collecte & logistique", name: "À compléter", text: "Collecte de vêtements, préparation et acheminement des dons matériels." },
        { role: "Activités & bénévolat", name: "À compléter", text: "Organisation d'activités récréatives et communautaires sûres et inclusives." },
        { role: "Lien avec ASED Mali", name: "À compléter", text: "Interface avec les équipes d'ASED Care à Kidal pour identifier les besoins." },
      ],
      joinTitle: "Rejoindre ASED USA",
      joinText: "Vous souhaitez aider, organiser une collecte ou faire partie de l'équipe ? Écrivez-nous.",
      cta: "Nous contacter",
    },
    projects: {
      title: "Programmes USA",
      intro: "Nos programmes solidaires, pensés depuis les États-Unis et utiles sur le terrain.",
      items: [
        {
          title: "Programme Vêtements",
          text: "Collecte et distribution de vêtements et de chaussures adaptés aux besoins des enfants.",
        },
        {
          title: "Programme Repas",
          text: "Soutien à des repas réguliers et nutritifs pour les enfants et leurs familles.",
        },
        {
          title: "Programme Loisirs sûrs",
          text: "Activités récréatives accessibles, encadrées et sûres pour favoriser le bien-être.",
        },
        {
          title: "Programme Communauté & Appartenance",
          text: "Rencontres et activités inclusives qui renforcent les liens entre enfants, familles et voisins.",
        },
      ],
      cta: "Financer un programme USA",
    },
    partnerships: {
      title: "Partenariats USA",
      intro:
        "ASED USA construit des partenariats avec des associations, des écoles, des entreprises et des donateurs américains.",
      items: [
        {
          title: "Partenaires communautaires",
          text: "Associations de quartier, groupes de bénévoles, écoles et familles qui organisent des collectes et des activités.",
        },
        {
          title: "Partenaires solidaires",
          text: "Entreprises, fondations et donateurs individuels qui soutiennent les vêtements, les repas et les loisirs.",
        },
        {
          title: "Lien avec ASED Care",
          text: "Coordination avec l'association d'origine à Kidal pour que les soutiens répondent à des besoins réels.",
        },
      ],
      cta: "Devenir partenaire USA",
    },
    news: {
      title: "Actualités USA",
      intro: "Les nouvelles d'ASED USA et de ses actions solidaires.",
      readMore: "Lire la suite",
      items: [
        {
          date: "À compléter",
          title: "Les actualités USA arrivent",
          text: "Les nouvelles des activités menées par ASED USA seront publiées ici par l'association.",
        },
      ],
    },
    gallery: {
      title: "Galerie USA",
      intro:
        "Photos d'illustration issues de la médiathèque d'ASED Care. Les images des activités ASED USA seront ajoutées par l'association.",
      caption2006Members: "Illustration — Membres de la communauté ASED",
      caption2006Housing: "Illustration — Familles accompagnées par ASED",
      caption2006Boys: "Illustration — Enfants accompagnés par ASED",
      caption2008Families: "Illustration — Familles et entraide",
      caption2006Girls: "Illustration — Enfants d'ASED",
      caption2006Family: "Illustration — Membres et enfants d'ASED",
      captionSchool: "Illustration — Enfants à l'école",
      captionMeal: "Illustration — Repas partagé",
      captionHealth: "Illustration — Suivi des enfants",
      videoTitle: "Apprendre à lire à la maison",
      videoText:
        "Une vidéo de l'association partenaire ASED Care au Mali, montrant les apprentissages de la lecture à domicile.",
    },
    donate: {
      title: "Soutenir ASED USA",
      intro:
        "Votre don aide ASED USA à fournir vêtements, repas et activités sûres et inclusives. Formulaire de démonstration — aucun paiement en ligne réel pour l'instant.",
      amountLabel: "Montant du don (USD)",
      currency: "$",
      presets: ["10", "25", "50", "100"],
      nameLabel: "Nom complet",
      emailLabel: "Adresse e-mail",
      messageLabel: "Message (optionnel)",
      submit: "Valider mon don",
      success:
        "Simulation terminée : aucune donnée n'a été envoyée. Pour soutenir réellement ASED USA, contactez l'association.",
      infoTitle: "Où va votre don ?",
      info: [
        "Vêtements et chaussures pour les enfants",
        "Repas réguliers et nutritifs",
        "Activités récréatives sûres",
        "Activités communautaires inclusives",
      ],
    },
    sponsor: {
      title: "Parrainer avec ASED USA",
      intro:
        "Le parrainage permet d'accompagner un enfant dans la durée : vêtements, repas et activités qui renforcent son bien-être et son sentiment d'appartenance.",
      childLabel: "Âge de l'enfant (indicatif)",
      childOptions: ["Moins de 6 ans", "6 - 12 ans", "13 - 17 ans"],
      submit: "Je souhaite parrainer",
      success:
        "Simulation terminée : aucune donnée n'a été envoyée. Pour parrainer réellement un enfant avec ASED USA, contactez l'association.",
    },
    contact: {
      title: "Contacter ASED USA",
      intro: "Une question, une idée d'action aux États-Unis ? Écrivez-nous.",
      emailLabel: "Adresse e-mail",
      subjectLabel: "Sujet",
      messageLabel: "Message",
      submit: "Envoyer le message",
      success:
        "Simulation terminée : aucun message n'a été envoyé. Écrivez-nous directement à asedkidal@yahoo.fr.",
      infoTitle: "Coordonnées",
      email: "asedkidal@yahoo.fr",
      city: "États-Unis — en lien avec ASED Care, Kidal (Mali)",
      facebook: "Page Facebook ASED",
    },
    footer: {
      about:
        "ASED USA — solidarité avec les enfants démunis : vêtements, repas et activités sûres et inclusives, en lien avec ASED Care au Mali.",
      links: "Navigation USA",
      contactTitle: "Contact",
      socialTitle: "Suivre",
      facebook: "Facebook",
      facebookMali: "Facebook (ASED Mali)",
      location: "États-Unis · Kidal, Mali",
      rights: "Tous droits réservés.",
      langLabel: "Langue",
    },
    notFound: {
      title: "Cette page USA n'existe pas",
      text: "Le lien USA que vous avez suivi est introuvable ou a été déplacé. Retrouvez la section USA depuis son accueil.",
      cta: "Retour à l'accueil USA",
    },
    donor: {
      successTitle: "Merci pour votre geste !",
      successText:
        "Votre intention de don a bien été enregistrée. ASED USA vous contactera pour finaliser le don et vous remettre un reçu.",
      failedTitle: "Le don n'a pas abouti",
      failedText:
        "Aucun paiement n'a été effectué. Vous pouvez réessayer ou nous écrire directement pour convenir d'un autre moyen de soutien.",
      historyTitle: "Historique de vos dons USA",
      historyText:
        "Le suivi individualisé des dons sera disponible lorsque le paiement en ligne sera activé. Pour toute question, contactez ASED USA.",
      dashboardTitle: "Espace donateur USA",
      dashboardText:
        "Votre espace donateur centralisera vos dons et vos parrainages ASED USA. Cette page est actuellement en préparation.",
      demoNote: "Page de démonstration — aucune donnée bancaire ou personnelle n'est traitée.",
      cta: "Faire un don à ASED USA",
    },
    seo: {
      "/usa": {
        title: "ASED USA — Vêtements, repas et activités pour les enfants",
        description:
          "ASED USA soutient les enfants démunis avec des vêtements, des repas et des activités sûres et inclusives.",
      },
      "/usa/notre-association": {
        title: "À propos d'ASED USA — ASED USA",
        description: "Découvrez le cercle de solidarité américain d'ASED Care.",
      },
      "/usa/notre-vision": {
        title: "Notre vision USA — ASED USA",
        description: "Bien-être et sentiment d'appartenance pour chaque enfant accompagné.",
      },
      "/usa/notre-mission": {
        title: "Notre mission USA — ASED USA",
        description: "Vêtements, repas, loisirs sûrs et activités communautaires inclusives.",
      },
      "/usa/notre-equipe": {
        title: "Notre équipe USA — ASED USA",
        description: "Les bénévoles et membres engagés d'ASED USA.",
      },
      "/usa/projets-et-programmes": {
        title: "Programmes USA — ASED USA",
        description: "Les programmes vêtements, repas, loisirs et communauté d'ASED USA.",
      },
      "/usa/partenariats": {
        title: "Partenariats USA — ASED USA",
        description: "Associations, écoles, entreprises et donateurs partenaires d'ASED USA.",
      },
      "/usa/actualites": {
        title: "Actualités USA — ASED USA",
        description: "Les nouvelles des actions solidaires d'ASED USA.",
      },
      "/usa/galerie": {
        title: "Galerie USA — ASED USA",
        description: "Photos d'illustration des activités et de la communauté ASED.",
      },
      "/usa/faire-un-don": {
        title: "Soutenir ASED USA — ASED USA",
        description: "Soutenez les vêtements, les repas et les activités inclusives pour les enfants.",
      },
      "/usa/parrainer-un-enfant": {
        title: "Parrainer un enfant — ASED USA",
        description: "Parrainez un enfant avec ASED USA et accompagnez son bien-être.",
      },
      "/usa/nous-contacter": {
        title: "Contacter ASED USA — ASED USA",
        description: "Contactez ASED USA : asedkidal@yahoo.fr.",
      },
      "/usa/donation-confirmation": {
        title: "Merci pour votre don USA — ASED USA",
        description: "Confirmation de votre intention de don en faveur d'ASED USA.",
      },
      "/usa/donation-failed": {
        title: "Don USA non finalisé — ASED USA",
        description: "Votre donation n'a pas pu être finalisée. Découvrez les alternatives.",
      },
      "/usa/donation-history": {
        title: "Historique des dons USA — ASED USA",
        description: "Espace donateur ASED USA : historique de vos soutiens.",
      },
      "/usa/donor-dashboard": {
        title: "Espace donateur USA — ASED USA",
        description: "Retrouvez vos dons et vos parrainages ASED USA.",
      },
    },
    form: {
      demoNotice:
        "Formulaire de démonstration : aucune donnée bancaire n'est traitée et aucune information n'est envoyée.",
      demoContact: "Pour un véritable don ou parrainage avec ASED USA, écrivez à l'association :",
      demoContactLink: "asedkidal@yahoo.fr",
    },
    common: {
      learnMore: "En savoir plus",
      close: "Fermer",
      menu: "Menu",
    },
  },
  en: {
    brand: {
      name: "ASED USA",
      tagline: "Standing with children in need",
    },
    nav: {
      home: "USA home",
      usa: "ASED USA",
      mali: "Back to Mali",
      association: "About USA",
      team: "Our USA team",
      vision: "Our USA vision",
      mission: "Our USA mission",
      projects: "USA programs",
      contact: "Contact us",
      partnerships: "USA partnerships",
      news: "USA news",
      gallery: "USA gallery",
      donate: "Make a gesture",
      sponsor: "Sponsor a child",
      actions: "Take action",
      takeAction: "Take action",
    },
    home: {
      tagline: "Clothing, meals, belonging",
      subtitle:
        "ASED USA supports children in need by providing clothing, meals and safe, inclusive recreational and community activities that promote their well-being and sense of belonging.",
      ctaDon: "Support the children",
      ctaDiscover: "Discover ASED USA",
      actionsTitle: "Our USA activities",
      pillars: [
        {
          title: "Clothing",
          text: "Appropriate clothing so every child is dressed, protected and treated with dignity.",
        },
        {
          title: "Meals",
          text: "Regular meals so children have the energy to learn, play and grow.",
        },
        {
          title: "Safe recreation",
          text: "Safe play spaces where every child can take part, create and unwind.",
        },
        {
          title: "Inclusive community",
          text: "Activities that bring families and neighbors together and strengthen belonging.",
        },
      ],
      figuresTitle: "Our USA commitment",
      figures: [
        { value: "4", label: "areas of support" },
        { value: "1", label: "shared mission with ASED Care" },
        { value: "100 %", label: "for the children" },
        { value: "USA", label: "solidarity from the United States" },
      ],
      historyTitle: "Our USA story",
      historyText:
        "ASED USA is the American solidarity circle of ASED Care. It mobilizes people and partners in the United States to support practical action: clothing children, providing meals and creating moments of play, connection and belonging, together with ASED's teams in Mali.",
      ctaGallery: "See the activities",
      badge: "ASED USA · Standing with children",
      brandEyebrow: "ASED USA",
      historyEyebrow: "United States · Mali",
      floatYear: "USA",
      floatPlace: "Standing with ASED Care",
      heroAltMain: "Children accompanied by the ASED community",
      heroAltHousing: "Families accompanied by ASED",
      heroAltChildren: "Children taking part in ASED activities",
      historyAlt: "Members of the ASED community",
      impactTitle: "Every gesture creates a sense of belonging",
      impactText:
        "Join ASED USA so every child feels dressed, fed, safe and included.",
      ctaTitle: "Together, let's make a difference from the United States",
      ctaText:
        "Your support funds clothing, meals and safe, inclusive activities for the children we accompany.",
      ctaButton: "Support ASED USA",
    },
    association: {
      title: "About ASED USA",
      intro:
        "ASED USA supports children in need by providing clothing, meals and safe, inclusive recreational and community activities that promote their well-being and sense of belonging.",
      sections: [
        {
          title: "Who are we?",
          text: "A U.S.-based solidarity circle bringing volunteers, families and partners together around simple, practical action for children.",
        },
        {
          title: "Our values",
          text: "Well-being, inclusion, dignity and solidarity. We make sure every activity is safe, welcoming and respectful of children and families.",
        },
        {
          title: "Our link with Mali",
          text: "ASED USA works alongside ASED Care in Kidal. U.S. donations and initiatives support priorities defined with the teams on the ground.",
        },
      ],
      cta: "Discover our USA vision",
    },
    vision: {
      title: "Our USA vision",
      intro: "Every child should feel safe, included and supported.",
      items: [
        {
          title: "Children's well-being",
          text: "Being dressed, well fed and able to play safely: essential conditions for growing up with confidence.",
        },
        {
          title: "A sense of belonging",
          text: "Creating moments of meeting and activity where every child feels welcomed, recognized and valued.",
        },
      ],
      quote:
        "A dressed, fed and included child is a child who can imagine a future.",
      cta: "Our USA mission",
    },
    mission: {
      title: "Our USA mission",
      intro: "Four practical commitments, serving children's well-being.",
      items: [
        {
          title: "Provide clothing",
          text: "Collect and distribute appropriate clothing to protect children and preserve their dignity.",
        },
        {
          title: "Provide meals",
          text: "Support regular, nutritious meals so children have the energy to learn and play.",
        },
        {
          title: "Offer safe recreation",
          text: "Organize or support safe, accessible recreational activities for every child.",
        },
        {
          title: "Build community connection",
          text: "Encourage inclusive activities that bring children, families and neighbors together.",
        },
      ],
      resultsTitle: "What we want to make possible",
      results: [
        "Children dressed and protected",
        "Regular meals shared",
        "Safe moments of play",
        "A community where every child belongs",
      ],
      cta: "Support the USA mission",
    },
    team: {
      title: "Our USA team",
      intro:
        "Volunteers and committed members in the United States, connected with ASED's teams in Mali. Names and photos will be completed by the association.",
      roles: [
        { role: "U.S. coordination", name: "To be completed", text: "Overall coordination of U.S. actions and partnerships." },
        { role: "Collecting & logistics", name: "To be completed", text: "Clothing drives, preparation and shipping of material donations." },
        { role: "Activities & volunteering", name: "To be completed", text: "Organizing safe, inclusive recreational and community activities." },
        { role: "Liaison with ASED Mali", name: "To be completed", text: "Liaising with ASED Care in Kidal to identify needs." },
      ],
      joinTitle: "Join ASED USA",
      joinText: "Would you like to help, organize a drive or join the team? Write to us.",
      cta: "Contact us",
    },
    projects: {
      title: "USA programs",
      intro: "Solidarity programs designed in the United States and useful on the ground.",
      items: [
        {
          title: "Clothing program",
          text: "Collecting and distributing clothing and shoes adapted to children's needs.",
        },
        {
          title: "Meals program",
          text: "Supporting regular, nutritious meals for children and their families.",
        },
        {
          title: "Safe recreation program",
          text: "Accessible, supervised and safe activities that promote well-being.",
        },
        {
          title: "Community & belonging program",
          text: "Gatherings and inclusive activities that strengthen bonds between children, families and neighbors.",
        },
      ],
      cta: "Fund a USA program",
    },
    partnerships: {
      title: "USA partnerships",
      intro:
        "ASED USA builds partnerships with associations, schools, businesses and donors in the United States.",
      items: [
        {
          title: "Community partners",
          text: "Neighborhood associations, volunteer groups, schools and families organizing drives and activities.",
        },
        {
          title: "Solidarity partners",
          text: "Businesses, foundations and individual donors supporting clothing, meals and recreation.",
        },
        {
          title: "Link with ASED Care",
          text: "Coordination with the original association in Kidal so support meets real needs.",
        },
      ],
      cta: "Become a USA partner",
    },
    news: {
      title: "USA news",
      intro: "News from ASED USA and its solidarity actions.",
      readMore: "Read more",
      items: [
        {
          date: "To be completed",
          title: "USA news is coming",
          text: "Updates on ASED USA activities will be published here by the association.",
        },
      ],
    },
    gallery: {
      title: "USA gallery",
      intro:
        "Illustrative photos from ASED Care's media library. Images of ASED USA activities will be added by the association.",
      caption2006Members: "Illustration — Members of the ASED community",
      caption2006Housing: "Illustration — Families accompanied by ASED",
      caption2006Boys: "Illustration — Children accompanied by ASED",
      caption2008Families: "Illustration — Families and mutual support",
      caption2006Girls: "Illustration — ASED children",
      caption2006Family: "Illustration — ASED members and children",
      captionSchool: "Illustration — Children at school",
      captionMeal: "Illustration — Shared meal",
      captionHealth: "Illustration — Child follow-up",
      videoTitle: "Learning to read at home",
      videoText:
        "A video from partner association ASED Care in Mali, showing reading lessons at home.",
    },
    donate: {
      title: "Support ASED USA",
      intro:
        "Your donation helps ASED USA provide clothing, meals and safe, inclusive activities. Demonstration form — no real online payment for now.",
      amountLabel: "Donation amount (USD)",
      currency: "$",
      presets: ["10", "25", "50", "100"],
      nameLabel: "Full name",
      emailLabel: "Email address",
      messageLabel: "Message (optional)",
      submit: "Confirm my donation",
      success:
        "Simulation complete: no data was sent. To really support ASED USA, please contact the association.",
      infoTitle: "Where does your donation go?",
      info: [
        "Clothing and shoes for children",
        "Regular, nutritious meals",
        "Safe recreational activities",
        "Inclusive community activities",
      ],
    },
    sponsor: {
      title: "Sponsor with ASED USA",
      intro:
        "Sponsorship supports a child over time: clothing, meals and activities that promote well-being and belonging.",
      childLabel: "Child's age (indicative)",
      childOptions: ["Under 6", "6 - 12", "13 - 17"],
      submit: "I want to sponsor",
      success:
        "Simulation complete: no data was sent. To sponsor a child with ASED USA, please contact the association.",
    },
    contact: {
      title: "Contact ASED USA",
      intro: "A question, an idea for an action in the United States? Write to us.",
      emailLabel: "Email address",
      subjectLabel: "Subject",
      messageLabel: "Message",
      submit: "Send the message",
      success:
        "Simulation complete: no message was sent. Please email us directly at asedkidal@yahoo.fr.",
      infoTitle: "Contact details",
      email: "asedkidal@yahoo.fr",
      city: "United States — linked with ASED Care, Kidal (Mali)",
      facebook: "ASED Facebook page",
    },
    footer: {
      about:
        "ASED USA — standing with children in need: clothing, meals and safe, inclusive activities, alongside ASED Care in Mali.",
      links: "USA navigation",
      contactTitle: "Contact",
      socialTitle: "Follow",
      facebook: "Facebook",
      facebookMali: "Facebook (ASED Mali)",
      location: "United States · Kidal, Mali",
      rights: "All rights reserved.",
      langLabel: "Language",
    },
    notFound: {
      title: "This USA page does not exist",
      text: "The USA link you followed is missing or has moved. Find the USA section from its homepage.",
      cta: "Back to USA home",
    },
    donor: {
      successTitle: "Thank you for your gesture!",
      successText:
        "Your donation intention has been recorded. ASED USA will contact you to complete the donation and send you a receipt.",
      failedTitle: "The donation did not go through",
      failedText:
        "No payment was made. You can try again or write to us directly to arrange another way to support the association.",
      historyTitle: "Your USA donation history",
      historyText:
        "Individual donation tracking will be available once online payments are enabled. Please contact ASED USA with any question.",
      dashboardTitle: "USA donor space",
      dashboardText:
        "Your donor space will bring together your ASED USA donations and sponsorships. This page is currently being prepared.",
      demoNote: "Demonstration page — no bank or personal data is processed.",
      cta: "Donate to ASED USA",
    },
    seo: {
      "/usa": {
        title: "ASED USA — Clothing, meals and activities for children",
        description:
          "ASED USA supports children in need with clothing, meals and safe, inclusive activities.",
      },
      "/usa/notre-association": {
        title: "About ASED USA — ASED USA",
        description: "Discover the American solidarity circle of ASED Care.",
      },
      "/usa/notre-vision": {
        title: "Our USA vision — ASED USA",
        description: "Well-being and belonging for every child we accompany.",
      },
      "/usa/notre-mission": {
        title: "Our USA mission — ASED USA",
        description: "Clothing, meals, safe recreation and inclusive community activities.",
      },
      "/usa/notre-equipe": {
        title: "Our USA team — ASED USA",
        description: "The committed volunteers and members of ASED USA.",
      },
      "/usa/projets-et-programmes": {
        title: "USA programs — ASED USA",
        description: "ASED USA clothing, meals, recreation and community programs.",
      },
      "/usa/partenariats": {
        title: "USA partnerships — ASED USA",
        description: "Associations, schools, businesses and donors partnering with ASED USA.",
      },
      "/usa/actualites": {
        title: "USA news — ASED USA",
        description: "News from ASED USA solidarity actions.",
      },
      "/usa/galerie": {
        title: "USA gallery — ASED USA",
        description: "Illustrative photos of the ASED community and activities.",
      },
      "/usa/faire-un-don": {
        title: "Support ASED USA — ASED USA",
        description: "Fund clothing, meals and inclusive activities for children.",
      },
      "/usa/parrainer-un-enfant": {
        title: "Sponsor a child — ASED USA",
        description: "Sponsor a child with ASED USA and support their well-being.",
      },
      "/usa/nous-contacter": {
        title: "Contact ASED USA — ASED USA",
        description: "Contact ASED USA: asedkidal@yahoo.fr.",
      },
      "/usa/donation-confirmation": {
        title: "Thank you for your USA donation — ASED USA",
        description: "Confirmation of your donation intention for ASED USA.",
      },
      "/usa/donation-failed": {
        title: "USA donation not completed — ASED USA",
        description: "Your donation could not be completed. Discover other ways to support.",
      },
      "/usa/donation-history": {
        title: "USA donation history — ASED USA",
        description: "ASED USA donor space: history of your support.",
      },
      "/usa/donor-dashboard": {
        title: "USA donor space — ASED USA",
        description: "Find your ASED USA donations and sponsorships.",
      },
    },
    form: {
      demoNotice:
        "Demonstration form: no bank data is processed and no information is sent.",
      demoContact: "For a real donation or sponsorship with ASED USA, write to the association:",
      demoContactLink: "asedkidal@yahoo.fr",
    },
    common: {
      learnMore: "Learn more",
      close: "Close",
      menu: "Menu",
    },
  },
} as UsaOverrides;
