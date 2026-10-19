export type Lang = "fr" | "en";

export const translations = {
  fr: {
    nav: {
      association: "Notre association",
      team: "Notre équipe",
      vision: "Notre vision",
      mission: "Notre mission",
      projects: "Projets et Programmes",
      contact: "Nous contacter",
      partnerships: "Partenariats",
      news: "Actualités",
      gallery: "Galerie",
      donate: "Faire un geste",
      sponsor: "Parrainer un enfant",
      home: "Accueil",
      actions: "Agir",
      takeAction: "Agir",
    },
    home: {
      tagline: "Un enfant réinséré, un avenir assuré",
      subtitle:
        "ASED Care — Aide et Soutien à l'Enfant Démuni. Depuis Kidal (Mali), nous accompagnons les enfants vulnérables vers l'école, la santé et la dignité.",
      ctaDon: "Je fais un geste pour les enfants",
      ctaDiscover: "Découvrir notre mission",
      actionsTitle: "Nos actions pour les enfants",
      pillars: [
        {
          title: "Éducation",
          text: "Des enfants enregistrés à l'État civil, inscrits à l'école et scolarisés. Des fournitures scolaires distribuées grâce à vos dons.",
        },
        {
          title: "Nourriture",
          text: "Un repas chaud est donné aux enfants chaque midi.",
        },
        {
          title: "Santé",
          text: "Depuis 1999, les enfants malades sont pris en charge par ASED à Kidal.",
        },
        {
          title: "Vestimentaire",
          text: "Deux tenues et une paire de chaussures sont données à chaque enfant une fois par an.",
        },
      ],
      figuresTitle: "Nos engagements en chiffres",
      figures: [
        { value: "1999", label: "Prise en charge sanitaire lancée" },
        { value: "2006", label: "Association active à Kidal" },
        { value: "4", label: "Domaines d'intervention" },
        { value: "100 %", label: "Des dons vont aux enfants" },
      ],
      historyTitle: "Notre histoire",
      historyText:
        "ASED est née dans le quartier Kassabougou à Kidal, au sein de familles démunies. D'abord un soutien entre voisins pour scolariser et nourrir les enfants, l'association a structuré ses actions : état civil, école, santé, alimentation et vêtements.",
      ctaGallery: "Voir la galerie photo",
    },
    association: {
      title: "Notre association",
      intro:
        "ASED Care (Aide et Soutien à l'Enfant Démuni) est une association basée à Kidal, dans le nord du Mali. Elle accompagne les enfants démunis et leurs familles vers l'autonomie.",
      sections: [
        {
          title: "Qui sommes-nous ?",
          text: "Une équipe d'engagés de Kidal qui, depuis plus de vingt ans, œuvre pour que chaque enfant ait une chance : une identité, une école, un repas, des soins et des vêtements.",
        },
        {
          title: "Nos valeurs",
          text: "Dignité, solidarité, transparence et proximité. Nous agissons au plus près des familles, dans le respect des cultures locales.",
        },
        {
          title: "Notre terrain",
          text: "Kidal et ses quartiers, dont Kassabougou, une zone sahélienne où l'accès aux services publics reste très limité.",
        },
      ],
      cta: "Découvrir notre vision",
    },
    vision: {
      title: "Notre vision",
      intro: "Ensemble, améliorons durablement la vie des enfants.",
      items: [
        {
          title: "L'éducation des enfants",
          text: "Chaque enfant doit pouvoir aller à l'école. Nous construisons le pont entre la rue, la famille et la salle de classe.",
        },
        {
          title: "L'aide alimentaire pour les enfants",
          text: "La faim ne peut pas être une fatalité. Un repas quotidien permet à l'enfant d'apprendre et de grandir.",
        },
      ],
      quote:
        "Un enfant réinséré, un avenir assuré — pour sa famille et pour toute sa communauté.",
      cta: "Notre mission",
    },
    mission: {
      title: "Notre mission",
      intro: "Trois engagements concrets, au service de l'enfant.",
      items: [
        {
          title: "Cibler les enfants démunis",
          text: "Identifier les enfants les plus vulnérables, avec les familles et les quartiers de Kidal.",
        },
        {
          title: "Réinsérer les enfants dans le système scolaire",
          text: "Inscription à l'état civil, inscription à l'école, fournitures et suivi pour que la scolarité tienne.",
        },
        {
          title: "Assurer la prise en charge des enfants",
          text: "Santé, alimentation, vêtements : couvrir les besoins essentiels toute l'année.",
        },
      ],
      resultsTitle: "Nos réalisations",
      results: [
        "Des enfants réinsérés dans leur famille",
        "Des actes de naissance procurés",
        "Des vêtements et fournitures scolaires distribués",
        "Des enfants malades pris en charge",
      ],
      cta: "Soutenir la mission",
    },
    team: {
      title: "Notre équipe",
      intro:
        "Des bénévoles et membres du bureau engagés à Kidal. Les noms et photos seront complétés par l'association.",
      roles: [
        { role: "Bureau", name: "À compléter", text: "Présidence, trésorerie et secrétariat de l'association." },
        { role: "Éducation", name: "À compléter", text: "Suivi des inscriptions scolaires et distribution de fournitures." },
        { role: "Santé", name: "À compléter", text: "Coordination de la prise en charge des enfants malades depuis 1999." },
        { role: "Terrain", name: "À compléter", text: "Repérage des familles et actions de terrain dans les quartiers." },
      ],
      joinTitle: "Rejoindre ASED",
      joinText: "Vous souhaitez aider, parrainer ou faire partie de l'équipe ? Écrivez-nous.",
      cta: "Nous contacter",
    },
    projects: {
      title: "Projets et Programmes",
      intro: "Nos programmes structurants, actifs à Kidal.",
      items: [
        {
          title: "Programme Éducation",
          text: "État civil, inscription scolaire, fournitures et suivi de la scolarité des enfants accompagnés.",
        },
        {
          title: "Programme Alimentation",
          text: "Distribution d'un repas chaud quotidien et aide alimentaire aux familles démunies.",
        },
        {
          title: "Programme Santé",
          text: "Prise en charge des enfants malades à Kidal, en lien avec les structures de santé locales, depuis 1999.",
        },
        {
          title: "Programme Vestimentaire",
          text: "Deux tenues et une paire de chaussures par enfant et par an, avant la saison des pluies et l'hivernage.",
        },
      ],
      cta: "Financer un projet",
    },
    partnerships: {
      title: "Partenariats",
      intro:
        "ASED Care construit des partenariats avec des associations, des institutions et des donateurs pour amplifier son action.",
      items: [
        {
          title: "Partenaires locaux",
          text: "Familles, leaders communautaires et structures de santé de Kidal.",
        },
        {
          title: "Partenaires institutionnels",
          text: "État civil, écoles et autorités locales pour la scolarisation et les identités des enfants.",
        },
        {
          title: "Partenaires solidaires",
          text: "Associations maliennes et internationales, donateurs individuels et mécènes.",
        },
      ],
      cta: "Devenir partenaire",
    },
    news: {
      title: "Actualités",
      intro: "Les nouvelles d'ASED Care et de nos actions à Kidal.",
      readMore: "Lire la suite",
      items: [
        {
          date: "2026-06-15",
          title: "Rentrée scolaire : distribution de fournitures",
          text: "Des fournitures scolaires ont été distribuées aux enfants accompagnés par ASED, pour préparer la rentrée dans les meilleures conditions.",
        },
        {
          date: "2026-03-02",
          title: "Prise en charge sanitaire renforcée",
          text: "Le programme santé continue de couvrir les enfants malades à Kidal, dans la continuité engagée depuis 1999.",
        },
        {
          date: "2025-12-20",
          title: "Distribution vestimentaire de fin d'année",
          text: "Chaque enfant accompagné a reçu deux tenues et une paire de chaussures, comme chaque année.",
        },
      ],
    },
    gallery: {
      title: "Galerie photos",
      intro: "Quelques images de l'histoire d'ASED à Kidal (placeholders à remplacer par les photos de l'association).",
      caption2006Members: "2006 — Membres de ASED",
      caption2006Housing: "2006 — Habitations des familles démunies, quartier Kassabougou, Kidal",
      caption2006Boys: "2006 — Quelques garçons de ASED",
      caption2008Families: "2008 — Habitants d'une famille démunie, quartier Kassabougou, Kidal",
      caption2006Girls: "2006 — Quelques filles de ASED",
      caption2006Family: "2006 — Photo de famille : membres et enfants de ASED",
      captionSchool: "Enfants à l'école",
      captionMeal: "Le repas de midi",
      captionHealth: "Suivi santé des enfants",
    },
    donate: {
      title: "Faire un geste",
      intro:
        "Votre don finance l'éducation, l'alimentation, la santé et l'habillement des enfants de Kidal. Remplissez le formulaire : l'association vous recontactera pour finaliser le don (démo — aucun paiement en ligne réel pour l'instant).",
      amountLabel: "Montant du don (€)",
      presets: ["10", "25", "50", "100"],
      nameLabel: "Nom complet",
      emailLabel: "Adresse e-mail",
      messageLabel: "Message (optionnel)",
      submit: "Valider mon don",
      success:
        "Merci ! Votre intention de don a bien été enregistrée. L'association ASED vous recontactera pour finaliser le geste.",
      infoTitle: "Où va votre don ?",
      info: [
        "Fournitures scolaires et inscriptions",
        "Repas chauds quotidiens",
        "Prise en charge des enfants malades",
        "Vêtements et chaussures annuels",
      ],
    },
    sponsor: {
      title: "Parrainer un enfant",
      intro:
        "Le parrainage permet d'accompagner un enfant dans la durée : scolarité, repas, santé et vêtements. Laissez vos coordonnées, l'association vous expliquera le fonctionnement.",
      childLabel: "Âge de l'enfant (indicatif)",
      childOptions: ["Moins de 6 ans", "6 - 12 ans", "13 - 17 ans"],
      submit: "Je souhaite parrainer",
      success: "Merci ! Votre demande de parrainage a bien été enregistrée. L'association vous recontactera très vite.",
    },
    contact: {
      title: "Nous contacter",
      intro: "Une question, une envie d'aider ? Écrivez-nous.",
      emailLabel: "Adresse e-mail",
      subjectLabel: "Sujet",
      messageLabel: "Message",
      submit: "Envoyer le message",
      success: "Merci ! Votre message a bien été envoyé (démo). Nous vous répondrons dès que possible.",
      infoTitle: "Coordonnées",
      email: "asedkidal@yahoo.fr",
      city: "Kidal, Mali — Quartier Kassabougou",
      facebook: "Page Facebook ASED",
    },
    footer: {
      about:
        "ASED Care — Aide et Soutien à l'Enfant Démuni. Association d'aide aux enfants démunis à Kidal, Mali.",
      links: "Navigation",
      contactTitle: "Contact",
      rights: "Tous droits réservés.",
      langLabel: "Langue",
    },
    common: {
      learnMore: "En savoir plus",
    },
  },
  en: {
    nav: {
      association: "Our association",
      team: "Our team",
      vision: "Our vision",
      mission: "Our mission",
      projects: "Projects and Programs",
      contact: "Contact us",
      partnerships: "Partnerships",
      news: "News",
      gallery: "Gallery",
      donate: "Make a gesture",
      sponsor: "Sponsor a child",
      home: "Home",
      actions: "Take action",
      takeAction: "Take action",
    },
    home: {
      tagline: "A child reintegrated, a future secured",
      subtitle:
        "ASED Care — Aid and Support for the Destitute Child. From Kidal (Mali), we guide vulnerable children toward school, health and dignity.",
      ctaDon: "I make a gesture for the children",
      ctaDiscover: "Discover our mission",
      actionsTitle: "Our actions for children",
      pillars: [
        {
          title: "Education",
          text: "Children registered with the civil registry, enrolled and schooled. School supplies distributed thanks to your donations.",
        },
        {
          title: "Food",
          text: "A hot meal is given to the children every day at noon.",
        },
        {
          title: "Health",
          text: "Since 1999, sick children have been cared for by ASED in Kidal.",
        },
        {
          title: "Clothing",
          text: "Two outfits and a pair of shoes are given to each child once a year.",
        },
      ],
      figuresTitle: "Our commitments in figures",
      figures: [
        { value: "1999", label: "Healthcare program launched" },
        { value: "2006", label: "Association active in Kidal" },
        { value: "4", label: "Areas of action" },
        { value: "100 %", label: "Of donations go to children" },
      ],
      historyTitle: "Our history",
      historyText:
        "ASED was born in the Kassabougou neighborhood of Kidal, among destitute families. What began as support between neighbors to send children to school and feed them became a structured association: civil registry, school, health, food and clothing.",
      ctaGallery: "View the photo gallery",
    },
    association: {
      title: "Our association",
      intro:
        "ASED Care (Aid and Support for the Destitute Child) is an association based in Kidal, northern Mali. It supports destitute children and their families toward autonomy.",
      sections: [
        {
          title: "Who are we?",
          text: "A team of volunteers from Kidal who, for more than twenty years, have worked so that every child gets a chance: an identity, a school, a meal, care and clothes.",
        },
        {
          title: "Our values",
          text: "Dignity, solidarity, transparency and closeness. We act right next to families, respecting local cultures.",
        },
        {
          title: "Our ground",
          text: "Kidal and its neighborhoods, including Kassabougou, a Sahelian area where access to public services remains very limited.",
        },
      ],
      cta: "Discover our vision",
    },
    vision: {
      title: "Our vision",
      intro: "Together, let's sustainably improve children's lives.",
      items: [
        {
          title: "Children's education",
          text: "Every child must be able to go to school. We build the bridge between the street, the family and the classroom.",
        },
        {
          title: "Food aid for children",
          text: "Hunger must not be a fatality. A daily meal lets a child learn and grow.",
        },
      ],
      quote:
        "A child reintegrated, a future secured — for the family and the whole community.",
      cta: "Our mission",
    },
    mission: {
      title: "Our mission",
      intro: "Three concrete commitments, serving the child.",
      items: [
        {
          title: "Target destitute children",
          text: "Identify the most vulnerable children together with families and neighborhoods of Kidal.",
        },
        {
          title: "Reintegrate children into school",
          text: "Civil registry enrollment, school enrollment, supplies and follow-up so schooling lasts.",
        },
        {
          title: "Ensure children's care",
          text: "Health, food, clothing: cover essential needs all year round.",
        },
      ],
      resultsTitle: "Our achievements",
      results: [
        "Children reintegrated with their families",
        "Birth certificates obtained",
        "Clothing and school supplies distributed",
        "Sick children cared for",
      ],
      cta: "Support the mission",
    },
    team: {
      title: "Our team",
      intro:
        "Volunteers and board members committed in Kidal. Names and photos will be completed by the association.",
      roles: [
        { role: "Board", name: "To be completed", text: "Presidency, treasury and secretariat of the association." },
        { role: "Education", name: "To be completed", text: "School enrollment follow-up and supplies distribution." },
        { role: "Health", name: "To be completed", text: "Coordination of sick children's care since 1999." },
        { role: "Field", name: "To be completed", text: "Identifying families and field actions in the neighborhoods." },
      ],
      joinTitle: "Join ASED",
      joinText: "Want to help, sponsor or join the team? Write to us.",
      cta: "Contact us",
    },
    projects: {
      title: "Projects and Programs",
      intro: "Our core programs, active in Kidal.",
      items: [
        {
          title: "Education Program",
          text: "Civil registry, school enrollment, supplies and schooling follow-up for the children we support.",
        },
        {
          title: "Food Program",
          text: "A daily hot meal and food aid to destitute families.",
        },
        {
          title: "Health Program",
          text: "Care for sick children in Kidal with local health structures, since 1999.",
        },
        {
          title: "Clothing Program",
          text: "Two outfits and a pair of shoes per child per year, before the rainy season and wintering.",
        },
      ],
      cta: "Fund a project",
    },
    partnerships: {
      title: "Partnerships",
      intro:
        "ASED Care builds partnerships with associations, institutions and donors to amplify its action.",
      items: [
        {
          title: "Local partners",
          text: "Families, community leaders and health structures of Kidal.",
        },
        {
          title: "Institutional partners",
          text: "Civil registry, schools and local authorities for schooling and children's identities.",
        },
        {
          title: "Solidarity partners",
          text: "Malian and international associations, individual donors and patrons.",
        },
      ],
      cta: "Become a partner",
    },
    news: {
      title: "News",
      intro: "News from ASED Care and our actions in Kidal.",
      readMore: "Read more",
      items: [
        {
          date: "2026-06-15",
          title: "School year: school supplies distribution",
          text: "School supplies were distributed to the children supported by ASED, to prepare for the new school year in the best conditions.",
        },
        {
          date: "2026-03-02",
          title: "Healthcare strengthened",
          text: "The health program keeps covering sick children in Kidal, continuing the commitment made since 1999.",
        },
        {
          date: "2025-12-20",
          title: "End-of-year clothing distribution",
          text: "Each supported child received two outfits and a pair of shoes, as every year.",
        },
      ],
    },
    gallery: {
      title: "Photo gallery",
      intro: "Some images of ASED's history in Kidal (placeholders to be replaced by the association's photos).",
      caption2006Members: "2006 — ASED members",
      caption2006Housing: "2006 — Homes of destitute families, Kassabougou neighborhood, Kidal",
      caption2006Boys: "2006 — Some ASED boys",
      caption2008Families: "2008 — Residents of a destitute family, Kassabougou neighborhood, Kidal",
      caption2006Girls: "2006 — Some ASED girls",
      caption2006Family: "2006 — Family photo: ASED members and children",
      captionSchool: "Children at school",
      captionMeal: "Lunch time",
      captionHealth: "Children's health follow-up",
    },
    donate: {
      title: "Make a gesture",
      intro:
        "Your donation funds education, food, health and clothing of children in Kidal. Fill in the form: the association will contact you to complete the donation (demo — no real online payment for now).",
      amountLabel: "Donation amount (€)",
      presets: ["10", "25", "50", "100"],
      nameLabel: "Full name",
      emailLabel: "Email address",
      messageLabel: "Message (optional)",
      submit: "Confirm my donation",
      success:
        "Thank you! Your donation intention has been recorded. ASED will contact you to finalize the gesture.",
      infoTitle: "Where does your donation go?",
      info: [
        "School supplies and enrollments",
        "Daily hot meals",
        "Care for sick children",
        "Annual clothing and shoes",
      ],
    },
    sponsor: {
      title: "Sponsor a child",
      intro:
        "Sponsorship supports a child over time: schooling, meals, health and clothing. Leave your contact details and the association will explain how it works.",
      childLabel: "Child's age (indicative)",
      childOptions: ["Under 6", "6 - 12", "13 - 17"],
      submit: "I want to sponsor",
      success: "Thank you! Your sponsorship request has been recorded. The association will contact you very soon.",
    },
    contact: {
      title: "Contact us",
      intro: "A question, a wish to help? Write to us.",
      emailLabel: "Email address",
      subjectLabel: "Subject",
      messageLabel: "Message",
      submit: "Send the message",
      success: "Thank you! Your message has been sent (demo). We will answer as soon as possible.",
      infoTitle: "Contact details",
      email: "asedkidal@yahoo.fr",
      city: "Kidal, Mali — Kassabougou neighborhood",
      facebook: "ASED Facebook page",
    },
    footer: {
      about:
        "ASED Care — Aid and Support for the Destitute Child. Association helping destitute children in Kidal, Mali.",
      links: "Navigation",
      contactTitle: "Contact",
      rights: "All rights reserved.",
      langLabel: "Language",
    },
    common: {
      learnMore: "Learn more",
    },
  },
} as const;

export type Translations = typeof translations;
export type Dict = Translations[Lang];
