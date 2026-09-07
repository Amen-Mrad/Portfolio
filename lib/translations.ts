export type Lang = "fr" | "en" | "de"

export const translations = {
  fr: {
    meta: {
      title: "Amenallah Mrad — Développeur Full Stack",
      description:
        "Portfolio d’Amenallah Mrad, développeur full stack à Tunis. Applications web métier, caisse, télédéclaration et digitalisation.",
    },
    nav: {
      about: "À propos",
      skills: "Compétences",
      work: "Projets",
      experience: "Parcours",
      contact: "Contact",
      menu: "Menu",
      language: "Langue",
    },
    hero: {
      available: "Ouvert aux opportunités",
      hello: "Bonjour, je m'appelle",
      role: "Développeur Full Stack",
      tagline:
        "Développeur full stack à Tunis. Je conçois des applications web concrètes — caisse, télédéclaration, suivi métier — du modèle de données jusqu’à l’interface.",
      viewWork: "Voir mes projets",
      downloadCv: "Télécharger le CV",
      contact: "Me contacter",
    },
    stats: [
      { value: "1+", label: "An d’expérience" },
      { value: "3", label: "Projets livrés" },
      { value: "ISG", label: "Licence mention Bien" },
      { value: "TN", label: "Basé à Tunis" },
    ],
    about: {
      title: "À propos",
      portrait: "Portrait de",
      paragraphs: [
        "Diplômé d’une Licence en Informatique de Gestion à l’ISG Tunis, spécialité Business Information Systems, mention Bien. J’ai aujourd’hui une année d’expérience en développement d’applications web et logicielles.",
        "Chez le Cabinet Comptable Ghoufa Mohamed (CCGM), je développe et modernise le site officiel ainsi que des applications internes pour digitaliser le quotidien de l’équipe comptable : caisse, clients, mouvements financiers, déclarations fiscales et suivi CNSS.",
        "Rigoureux et motivé, je cherche à mettre mes compétences techniques au service de projets utiles, et à continuer de progresser en full stack.",
      ],
    },
    skills: {
      title: "Compétences",
      subtitle: "Les outils et méthodes que j’utilise pour concevoir et livrer des applications web.",
      languagesLabel: "Langues",
      groups: [
        { group: "Frontend", items: ["React", "React.js", "JavaScript", "HTML / CSS"] },
        { group: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "ASP.NET", "C#", "Java", "Python", "C"] },
        { group: "Bases de données", items: ["MySQL", "Oracle"] },
        { group: "Méthodes & outils", items: ["Git", "SCRUM", "Communication", "Travail en équipe", "Résolution de problèmes"] },
      ],
      spoken: ["Français", "Anglais", "Allemand"],
    },
    services: {
      title: "Ce que je fais",
      subtitle: "Développement full stack et digitalisation pour cabinets et équipes métier.",
      items: [
        {
          title: "Applications web métier",
          description:
            "Conception et développement d’applications full stack pour la gestion quotidienne : caisse, clients, dossiers et suivi opérationnel.",
          icon: "Layers",
        },
        {
          title: "Digitalisation cabinet",
          description:
            "Modernisation des processus comptables et administratifs pour gagner en efficacité et fluidifier le travail d’équipe.",
          icon: "Server",
        },
        {
          title: "Télédéclaration & suivi",
          description:
            "Outils de gestion des déclarations fiscales, sociales et des dossiers CNSS, avec un parcours clair pour les utilisateurs.",
          icon: "Gauge",
        },
        {
          title: "Sites & interfaces",
          description:
            "Amélioration de la visibilité et de l’ergonomie des sites (comme le site officiel CCGM) avec une interface soignée et utilisable.",
          icon: "Palette",
        },
      ],
    },
    projects: {
      title: "Projets",
      subtitle: "Deux réalisations chez CCGM, plus mon projet PFE à la Poste Tunisienne.",
      screenshot: "Capture du projet",
      items: [
        {
          title: "Application de caisse — CCGM",
          description:
            "Application web de gestion de caisse comptable : clients, mouvements financiers et modules métier. Connexion sécurisée, données à jour et interface pensée pour un cabinet.",
        },
        {
          title: "Télédéclaration fiscale & CNSS — DECGM",
          description:
            "Application web pour la gestion et le suivi des déclarations fiscales, sociales et des dossiers CNSS : clients, télédéclaration, téléliquidation et suivi.",
        },
        {
          title: "Gestion des colis Rapid-Poste",
          description:
            "Application web full stack pour gérer les colis et collecter les données clients du service Rapid-Poste (Poste Tunisienne).",
        },
      ],
    },
    experience: {
      title: "Expérience",
      items: [
        {
          role: "Full Stack Developer",
          company: "Cabinet Comptable Ghoufa Mohamed (CCGM)",
          description:
            "Développement et amélioration du site officiel de CCGM pour optimiser sa visibilité et son ergonomie. Conception et modernisation d’applications internes destinées à accompagner l’équipe comptable. Contribution à la digitalisation des processus pour améliorer l’efficacité au quotidien.",
        },
        {
          role: "Stagiaire PFE",
          company: "Siège de la Poste Tunisienne — Mohamed V, Tunis",
          description:
            "Conception et développement d’une application web full stack de gestion des colis pour le service Rapid-Poste, avec Spring Boot, ReactJS et Oracle SGBD.",
        },
      ],
    },
    education: {
      title: "Formation",
      items: [
        {
          title: "Licence en Informatique de Gestion — BIS",
          school: "Institut Supérieur de Gestion de Tunis (ISG)",
          description: "Spécialité Business Information Systems, mention Bien.",
        },
        {
          title: "Baccalauréat Économie et Gestion",
          school: "Lycée Hay El Amal Fouchana",
          description: "",
        },
      ],
    },
    contact: {
      title: "Contact",
      heading: "Un projet, un stage, un poste ?",
      headingAccent: " Écrivons-nous.",
      body: "Disponible pour un CDI, un freelance ou une mission. Vous pouvez m’écrire par e-mail ou laisser un message ici.",
      name: "Nom",
      namePlaceholder: "Votre nom",
      email: "E-mail",
      emailPlaceholder: "vous@exemple.com",
      message: "Message",
      messagePlaceholder: "Parlez-moi de votre besoin...",
      send: "Envoyer",
      sending: "Envoi...",
      sent: "Message envoyé. Je vous réponds sur votre e-mail.",
      error: "L’envoi a échoué. Réessayez, ou écrivez-moi directement par e-mail.",
      confirm:
        "Ouvre Gmail et clique sur « ACTIVATE FORM » une seule fois. Ensuite, les messages arriveront directement.",
    },
    footer: {
      built: "Construit avec React & Tailwind.",
    },
  },
  en: {
    meta: {
      title: "Amenallah Mrad — Full Stack Developer",
      description:
        "Portfolio of Amenallah Mrad, a full stack developer in Tunis. Business web apps, cash register, e-filing and digitalization.",
    },
    nav: {
      about: "About",
      skills: "Skills",
      work: "Work",
      experience: "Experience",
      contact: "Contact",
      menu: "Menu",
      language: "Language",
    },
    hero: {
      available: "Open to opportunities",
      hello: "Hi, my name is",
      role: "Full Stack Developer",
      tagline:
        "Full stack developer in Tunis. I build practical web apps — cash register, e-filing, business tracking — from the data model to the interface.",
      viewWork: "View my work",
      downloadCv: "Download CV",
      contact: "Get in touch",
    },
    stats: [
      { value: "1+", label: "Year of experience" },
      { value: "3", label: "Shipped projects" },
      { value: "ISG", label: "Bachelor, Honours" },
      { value: "TN", label: "Based in Tunis" },
    ],
    about: {
      title: "About",
      portrait: "Portrait of",
      paragraphs: [
        "I hold a Bachelor’s degree in Management Computing from ISG Tunis, majoring in Business Information Systems, with Honours. I now have one year of experience building web and software applications.",
        "At Cabinet Comptable Ghoufa Mohamed (CCGM), I develop and modernize the official website and internal tools that digitize the accounting team’s daily work: cash register, clients, financial movements, tax filings and CNSS tracking.",
        "I am thorough and motivated. I want to put my technical skills to work on useful products, and keep growing as a full stack developer.",
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "The tools and methods I use to design and ship web applications.",
      languagesLabel: "Languages",
      groups: [
        { group: "Frontend", items: ["React", "React.js", "JavaScript", "HTML / CSS"] },
        { group: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "ASP.NET", "C#", "Java", "Python", "C"] },
        { group: "Databases", items: ["MySQL", "Oracle"] },
        { group: "Methods & tools", items: ["Git", "SCRUM", "Communication", "Teamwork", "Problem solving"] },
      ],
      spoken: ["French", "English", "German"],
    },
    services: {
      title: "What I do",
      subtitle: "Full stack development and digitalization for firms and business teams.",
      items: [
        {
          title: "Business web apps",
          description:
            "Design and development of full stack apps for daily operations: cash register, clients, files and operational tracking.",
          icon: "Layers",
        },
        {
          title: "Firm digitalization",
          description:
            "Modernizing accounting and administrative processes to work faster and more smoothly as a team.",
          icon: "Server",
        },
        {
          title: "E-filing & tracking",
          description:
            "Tools to manage tax and social filings and CNSS files, with a clear path for users.",
          icon: "Gauge",
        },
        {
          title: "Sites & interfaces",
          description:
            "Improving visibility and usability of websites (such as the official CCGM site) with a polished, practical interface.",
          icon: "Palette",
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "Two products built at CCGM, plus my graduation project at La Poste Tunisienne.",
      screenshot: "Screenshot of",
      items: [
        {
          title: "Cash register app — CCGM",
          description:
            "Web app for accounting cash management: clients, financial movements and business modules. Secure login, live data and an interface designed for a firm.",
        },
        {
          title: "Tax & CNSS e-filing — DECGM",
          description:
            "Web app to manage and track tax and social filings and CNSS client files: clients, e-declaration, e-payment and follow-up.",
        },
        {
          title: "Rapid-Poste parcel management",
          description:
            "Full stack web app to manage parcels and collect client data for Rapid-Poste (La Poste Tunisienne).",
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          role: "Full Stack Developer",
          company: "Cabinet Comptable Ghoufa Mohamed (CCGM)",
          description:
            "Developed and improved the official CCGM website for better visibility and usability. Designed and modernized internal apps for the accounting team. Helped digitize processes to make day-to-day work more efficient.",
        },
        {
          role: "Graduation intern",
          company: "La Poste Tunisienne HQ — Mohamed V, Tunis",
          description:
            "Designed and built a full stack web app for Rapid-Poste parcel management, using Spring Boot, ReactJS and Oracle DBMS.",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          title: "Bachelor in Management Computing — BIS",
          school: "Institut Supérieur de Gestion de Tunis (ISG)",
          description: "Major in Business Information Systems, with Honours.",
        },
        {
          title: "Baccalaureate in Economics and Management",
          school: "Lycée Hay El Amal Fouchana",
          description: "",
        },
      ],
    },
    contact: {
      title: "Contact",
      heading: "A project, an internship, a role?",
      headingAccent: " Let’s talk.",
      body: "Available for full-time, freelance or project work. Email me or leave a message here.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Tell me about your need...",
      send: "Send",
      sending: "Sending...",
      sent: "Message sent. I will reply to your email.",
      error: "Sending failed. Please try again, or email me directly.",
      confirm:
        "Open Gmail and click “ACTIVATE FORM” once. After that, messages will arrive directly.",
    },
    footer: {
      built: "Built with React & Tailwind.",
    },
  },
  de: {
    meta: {
      title: "Amenallah Mrad — Full-Stack-Entwickler",
      description:
        "Portfolio von Amenallah Mrad, Full-Stack-Entwickler in Tunis. Fachanwendungen, Kasse, elektronische Erklärung und Digitalisierung.",
    },
    nav: {
      about: "Über mich",
      skills: "Kompetenzen",
      work: "Projekte",
      experience: "Werdegang",
      contact: "Kontakt",
      menu: "Menü",
      language: "Sprache",
    },
    hero: {
      available: "Offen für neue Aufgaben",
      hello: "Hallo, ich heiße",
      role: "Full-Stack-Entwickler",
      tagline:
        "Full-Stack-Entwickler in Tunis. Ich baue praxisnahe Webanwendungen — Kasse, elektronische Erklärung, Fachtracking — vom Datenmodell bis zur Oberfläche.",
      viewWork: "Projekte ansehen",
      downloadCv: "Lebenslauf laden",
      contact: "Kontakt aufnehmen",
    },
    stats: [
      { value: "1+", label: "Jahr Erfahrung" },
      { value: "3", label: "Umgesetzte Projekte" },
      { value: "ISG", label: "Bachelor, gut" },
      { value: "TN", label: "Standort Tunis" },
    ],
    about: {
      title: "Über mich",
      portrait: "Porträt von",
      paragraphs: [
        "Ich habe einen Bachelor in Wirtschaftsinformatik am ISG Tunis, Schwerpunkt Business Information Systems, mit der Note Gut. Ich bringe ein Jahr Erfahrung in der Entwicklung von Web- und Softwareanwendungen mit.",
        "Beim Cabinet Comptable Ghoufa Mohamed (CCGM) entwickle und modernisiere ich die offizielle Website sowie interne Anwendungen, die den Alltag des Buchhaltungsteams digitalisieren: Kasse, Mandanten, Finanzbewegungen, Steuererklärungen und CNSS-Verfolgung.",
        "Ich arbeite gründlich und motiviert. Ich möchte meine technischen Fähigkeiten in nützliche Projekte einbringen und mich als Full-Stack-Entwickler weiterentwickeln.",
      ],
    },
    skills: {
      title: "Kompetenzen",
      subtitle: "Werkzeuge und Methoden, mit denen ich Webanwendungen konzipiere und umsetze.",
      languagesLabel: "Sprachen",
      groups: [
        { group: "Frontend", items: ["React", "React.js", "JavaScript", "HTML / CSS"] },
        { group: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "ASP.NET", "C#", "Java", "Python", "C"] },
        { group: "Datenbanken", items: ["MySQL", "Oracle"] },
        { group: "Methoden & Tools", items: ["Git", "SCRUM", "Kommunikation", "Teamarbeit", "Problemlösung"] },
      ],
      spoken: ["Französisch", "Englisch", "Deutsch"],
    },
    services: {
      title: "Was ich mache",
      subtitle: "Full-Stack-Entwicklung und Digitalisierung für Kanzleien und Fachteams.",
      items: [
        {
          title: "Fachanwendungen",
          description:
            "Konzeption und Entwicklung von Full-Stack-Anwendungen für den Alltag: Kasse, Mandanten, Akten und operative Nachverfolgung.",
          icon: "Layers",
        },
        {
          title: "Digitalisierung der Kanzlei",
          description:
            "Modernisierung von Buchhaltungs- und Verwaltungsprozessen, damit Teams effizienter und reibungsloser arbeiten.",
          icon: "Server",
        },
        {
          title: "Elektronische Erklärung & Tracking",
          description:
            "Werkzeuge für Steuer- und Sozialerklärungen sowie CNSS-Akten, mit einem klaren Ablauf für die Nutzer.",
          icon: "Gauge",
        },
        {
          title: "Websites & Oberflächen",
          description:
            "Bessere Sichtbarkeit und Bedienbarkeit von Websites (wie der offiziellen CCGM-Seite) mit einer klaren, nutzbaren Oberfläche.",
          icon: "Palette",
        },
      ],
    },
    projects: {
      title: "Projekte",
      subtitle: "Zwei Umsetzungen bei CCGM sowie mein Abschlussprojekt bei der tunesischen Post.",
      screenshot: "Screenshot von",
      items: [
        {
          title: "Kassenanwendung — CCGM",
          description:
            "Webanwendung für die buchhalterische Kassenverwaltung: Mandanten, Finanzbewegungen und Fachmodule. Sichere Anmeldung, aktuelle Daten und eine Oberfläche für die Kanzlei.",
        },
        {
          title: "Elektronische Steuer- & CNSS-Erklärung — DECGM",
          description:
            "Webanwendung zur Verwaltung und Nachverfolgung von Steuer- und Sozialerklärungen sowie CNSS-Mandantenakten: Mandanten, elektronische Erklärung, Zahlung und Follow-up.",
        },
        {
          title: "Paketverwaltung Rapid-Poste",
          description:
            "Full-Stack-Webanwendung zur Verwaltung von Paketen und Kundendaten für Rapid-Poste (tunesische Post).",
        },
      ],
    },
    experience: {
      title: "Berufserfahrung",
      items: [
        {
          role: "Full-Stack-Entwickler",
          company: "Cabinet Comptable Ghoufa Mohamed (CCGM)",
          description:
            "Entwicklung und Verbesserung der offiziellen CCGM-Website für bessere Sichtbarkeit und Ergonomie. Konzeption und Modernisierung interner Anwendungen für das Buchhaltungsteam. Beitrag zur Digitalisierung der Prozesse im Alltag.",
        },
        {
          role: "Abschlusspraktikant",
          company: "Hauptsitz der Poste Tunisienne — Mohamed V, Tunis",
          description:
            "Konzeption und Entwicklung einer Full-Stack-Webanwendung zur Paketverwaltung für Rapid-Poste mit Spring Boot, ReactJS und Oracle DBMS.",
        },
      ],
    },
    education: {
      title: "Ausbildung",
      items: [
        {
          title: "Bachelor Wirtschaftsinformatik — BIS",
          school: "Institut Supérieur de Gestion de Tunis (ISG)",
          description: "Schwerpunkt Business Information Systems, Note Gut.",
        },
        {
          title: "Abitur Wirtschaft und Management",
          school: "Lycée Hay El Amal Fouchana",
          description: "",
        },
      ],
    },
    contact: {
      title: "Kontakt",
      heading: "Ein Projekt, ein Praktikum, eine Stelle?",
      headingAccent: " Schreiben Sie mir.",
      body: "Verfügbar für Festanstellung, Freelance oder Projektarbeit. Schreiben Sie per E-Mail oder hinterlassen Sie hier eine Nachricht.",
      name: "Name",
      namePlaceholder: "Ihr Name",
      email: "E-Mail",
      emailPlaceholder: "sie@beispiel.com",
      message: "Nachricht",
      messagePlaceholder: "Beschreiben Sie Ihren Bedarf...",
      send: "Senden",
      sending: "Senden...",
      sent: "Nachricht gesendet. Ich antworte per E-Mail.",
      error: "Senden fehlgeschlagen. Bitte erneut versuchen oder direkt eine E-Mail schreiben.",
      confirm:
        "Öffnen Sie Gmail und klicken Sie einmal auf „ACTIVATE FORM“. Danach kommen die Nachrichten direkt an.",
    },
    footer: {
      built: "Erstellt mit React & Tailwind.",
    },
  },
} as const
