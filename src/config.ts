// =============================================================================
// Villa Template Configuration - White & Yellow Theme
// =============================================================================
// All site content is configured here. Components render nothing when their
// primary config fields are empty strings or empty arrays.
// =============================================================================

// -----------------------------------------------------------------------------
// Site Config
// -----------------------------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  keywords: string;
  ogImage: string;
  canonical: string;
}

export const siteConfig: SiteConfig = {
  title: "Alchimie Financière | Stratégies fiscales pour Canadiens",
  description: "Service éducatif pour comprendre, anticiper et gérer stratégiquement vos impôts. Outils pratiques, méthodes éprouvées et guidance structurée pour vous aider à garder plus de votre argent.",
  language: "fr-CA",
  keywords: "impôts Canada, REER, CELI, déductions fiscales, stratégies fiscales, éducation financière, optimisation fiscale, planification successorale",
  ogImage: "/images/hero-banner.jpg",
  canonical: "https://alchimiefinanciere.ca",
};

// -----------------------------------------------------------------------------
// Navigation Config
// -----------------------------------------------------------------------------
export interface NavDropdownItem {
  name: string;
  href: string;
}

export interface NavLink {
  name: string;
  href: string;
  icon: string;
  dropdown?: NavDropdownItem[];
}

export interface NavigationConfig {
  brandName: string;
  brandSubname: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButtonText: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "Alchimie",
  brandSubname: "Financière",
  tagline: "Est. 2026",
  navLinks: [
    { name: "Accueil", href: "#hero", icon: "Home" },
    { name: "Programmes", href: "#wines", icon: "TrendingUp" },
    { name: "Histoire", href: "#story", icon: "BookOpen" },
    { name: "Galerie", href: "#gallery", icon: "ImagesIcon" },
    { name: "Ressources", href: "#journal", icon: "Newspaper" },
    { name: "À propos", href: "#heritage", icon: "Users" },
    { name: "Contact", href: "#contact", icon: "Mail" },
  ],
  ctaButtonText: "Nous contacter",
};

// -----------------------------------------------------------------------------
// Preloader Config
// -----------------------------------------------------------------------------
export interface PreloaderConfig {
  brandName: string;
  brandSubname: string;
  yearText: string;
}

export const preloaderConfig: PreloaderConfig = {
  brandName: "Alchimie Financière",
  brandSubname: "Programme de formation fiscale",
  yearText: "Est. 2026",
};

// -----------------------------------------------------------------------------
// Hero Config
// -----------------------------------------------------------------------------
export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export interface HeroConfig {
  scriptText: string;
  mainTitle: string;
  ctaButtonText: string;
  ctaTarget: string;
  stats: HeroStat[];
  decorativeText: string;
  backgroundImage: string;
  originTagline?: string;      
  originSubtagline?: string;   
}

export const heroConfig: HeroConfig = {
  scriptText: "Programme d'optimisation fiscale",
  mainTitle: "Maîtrisez vos impôts,\nGardez plus",
  ctaButtonText: "Découvrir nos programmes",
  ctaTarget: "#wines",
  stats: [
    { value: 41, suffix: "", label: "Programmes vendus" },
    { value: 37, suffix: "+", label: "Clients formés" },
    { value: 19, suffix: "", label: "Certificats remis" },
  ],
  decorativeText: "OPTIMISATION • STRATÉGIE • AUTONOMIE",
  backgroundImage: "/images/hero-banner.jpg",
  originTagline: "Nous vous avons écouté.",
  originSubtagline: "30+ Québécois ont partagé leur réalité. Voici ce que nous avons construit."
};

// -----------------------------------------------------------------------------
// Wine Showcase Config
// -----------------------------------------------------------------------------
export interface Wine {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  image: string;
  filter: string;
  glowColor: string;
  description: string;
  tastingNotes: string;
  alcohol: string;
  temperature: string;
  aging: string;
}

export interface WineFeature {
  icon: string;
  title: string;
  description: string;
}

export interface WineQuote {
  text: string;
  attribution: string;
  prefix: string;
}

export interface WineShowcaseConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  wines: Wine[];
  features: WineFeature[];
  quote: WineQuote;
}

export const wineShowcaseConfig: WineShowcaseConfig = {
  scriptText: "Nos programmes",
  subtitle: "FORMATION FISCALE",
  mainTitle: "Des programmes concrets pour maîtriser vos impôts",
  wines: [
    {
      id: "optimisation",
      name: "Programme Alchimie en Direct",
      subtitle: "Formation en direct",
      year: "2026",
      image: "/images/wine-white.jpg",
      filter: "brightness(1.1) saturate(0.95)",
      glowColor: "bg-yellow-400/20",
      description: "Rejoignez nos sessions en direct pour apprendre en temps réel, poser vos questions et interagir avec nos experts en fiscalité.",
      tastingNotes: "Sessions interactives, études de cas réelles, questions-réponses en direct.",
      alcohol: "Revenus: tous niveaux",
      temperature: "Sessions: hebdomadaires",
      aging: "Accès aux rediffusions inclus",
    },
    {
      id: "consultation",
      name: "Programme de Consultation Stratégique",
      subtitle: "Accompagnement personnalisé",
      year: "2026",
      image: "/images/wine-rose.jpg",
      filter: "brightness(1.05) saturate(1.05)",
      glowColor: "bg-pink-400/20",
      description: "Un programme privé pour analyser votre situation unique et créer un plan d'action personnalisé pour vos objectifs financiers.",
      tastingNotes: "Analyse de situation, plan d'action personnalisé, suivi stratégique.",
      alcohol: "1h00 de consultation",
      temperature: "Plan d'action écrit",
      aging: "Suivi par courriel pendant 3 mois",
    },
    {
      id: "formations-video",
      name: "Programme de Formation Vidéo",
      subtitle: "Apprenez à votre rythme",
      year: "2026",
      image: "/images/wine-red.jpg",
      filter: "brightness(0.95) saturate(1.1)",
      glowColor: "bg-red-900/20",
      description: "Un programme complet avec accès à notre bibliothèque de formations vidéo sur la fiscalité canadienne. Apprenez à votre rythme, révisez les concepts quand vous voulez, et mettez en pratique immédiatement.",
      tastingNotes: "REER, CELI, travailleurs autonomes, placements, succession, stratégies avancées.",
      alcohol: "3+ vidéos",
      temperature: "Accès illimité",
      aging: "Mises à jour incluses",
    },
  ],
  features: [
    {
      icon: "Calculator",
      title: "Calculateurs exclusifs",
      description: "Outils pratiques pour simuler vos scénarios fiscaux et visualiser l'impact de vos décisions en temps réel.",
    },
    {
      icon: "FileText",
      title: "Guides PDF téléchargeables",
      description: "Documentation complète, aide-mémoires et fiches pratiques à consulter en tout temps, même hors ligne.",
    },
    {
      icon: "Infinity",
      title: "Accès illimité",
      description: "Revoyez le contenu des programmes quand vous le souhaitez, sans limite de temps pendant votre adhésion active.",
    },
    {
      icon: "RefreshCw",
      title: "Mises à jour incluses",
      description: "Nouveautés fiscales chaque année pour rester à jour sans jamais rien débourser de plus.",
    },
  ],
  quote: {
    text: "La connaissance fiscale est la seule stratégie qui garantit un retour sur investissement année après année.",
    attribution: "Équipe Alchimie Financière",
    prefix: "Notre philosophie",
  },
};

// -----------------------------------------------------------------------------
// Winery Carousel Config
// -----------------------------------------------------------------------------
export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  area: string;
  unit: string;
  description: string;
}

export interface WineryCarouselConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  locationTag: string;
  slides: CarouselSlide[];
}

export const wineryCarouselConfig: WineryCarouselConfig = {
  scriptText: "Notre philosophie",
  subtitle: "CHANGER DE REGARD",
  mainTitle: "Du 'gagner plus' au 'garder plus'",
  locationTag: "Une nouvelle perspective",
  slides: [
    {
      image: "/images/winery-1.jpg",
      title: "Le vrai richesse",
      subtitle: "Ce qu'on garde, pas ce qu'on gagne",
      area: "3 500",
      unit: "$ économisés en moyenne",
      description: "Nous avons passé des années à courir après des augmentations. Personne ne nous a dit que la vraie richesse ne se mesure pas à ce qu'on gagne, mais à ce qu'on garde.",
    },
    {
      image: "/images/winery-2.jpg",
      title: "Éducateurs, pas comptables",
      subtitle: "La connaissance, pas la complexité",
      area: "87",
      unit: "% se sentent plus en contrôle",
      description: "Un comptable remplit des cases. Un éducateur financier remplit des coffres. Nous avons choisi d'être des éducateurs.",
    },
    {
      image: "/images/winery-3.jpg",
      title: "L'argent au service de la vie",
      subtitle: "Liberté retrouvée",
      area: "92",
      unit: "% ne veulent pas revenir en arrière",
      description: "Chaque dollar que vous ne donnez pas à l'ARC & ARQ peut devenir un dollar qui travaille pour vous, pour vos enfants, pour votre liberté.",
    },
  ],
};

// -----------------------------------------------------------------------------
// Museum Config
// -----------------------------------------------------------------------------
export interface TimelineEvent {
  year: string;
  event: string;
}

export interface MuseumTabContent {
  title: string;
  description: string;
  highlight: string;
}

export interface MuseumTab {
  id: string;
  name: string;
  icon: string;
  image: string;
  content: MuseumTabContent;
}

export interface MuseumQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface MuseumConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  timeline: TimelineEvent[];
  timelineTitle?: string;   
  tabs: MuseumTab[];
  openingHours: string;
  openingHoursLabel: string;
  ctaButtonText: string;
  yearBadge: string;
  yearBadgeLabel: string;
  quote: MuseumQuote;
  founderPhotoAlt: string;
  founderPhoto: string;
}

export const museumConfig: MuseumConfig = {
  scriptText: "Notre approche",
  subtitle: "ÉDUCATION FISCALE",
  mainTitle: "Démystifions le système ensemble",
  introText: "Chez Alchimie Financière, nous croyons que la connaissance est la clé de l'autonomie financière. Notre approche éducative vous donne les outils pour comprendre le système fiscal canadien, sans jargon inutile, avec des explications claires et des stratégies applicables immédiatement.",
  timeline: [
    { year: "2025", event: "Fondation d'Alchimie Financière" },
    { year: "", event: "Lancement du premier programme REER/CELI" },
    { year: "", event: "Expansion en ligne et premières consultations virtuelles" },
    { year: "", event: "Ajout des programmes pour travailleurs autonomes" },
  ],
  tabs: [
    {
      id: "history",
      name: "Concepts clés",
      icon: "BookOpen",
      image: "/images/museum-history.jpg",
      content: {
        title: "Les fondements de l'optimisation",
        description: "Comprendre la différence entre déductions et crédits, l'impact sur votre taux marginal d'imposition, et comment structurer vos placements pour minimiser l'impôt.",
        highlight: "La connaissance est le meilleur outil fiscal: nos clients économisent en moyenne 3 500$ par année.",
      },
    },
    {
      id: "process",
      name: "Stratégies avancées",
      icon: "Award",
      image: "/images/museum-process.jpg",
      content: {
        title: "Pour ceux qui veulent aller plus loin",
        description: "Fractionnement du revenu, comptes au nom du conjoint, roulements de REER, stratégies pour travailleurs autonomes, et planification successorale.",
        highlight: "Les stratégies que les comptables n'ont pas le temps d'expliquer, mais qui font toute la différence.",
      },
    },
    {
      id: "awards",
      name: "Erreurs courantes",
      icon: "AlertCircle",
      image: "/images/museum-awards.jpg",
      content: {
        title: "Ce qui coûte cher aux Canadiens",
        description: "Les pièges les plus fréquents: mauvais calcul de cotisation REER, oubli de crédits provinciaux, fractionnement mal planifié, et déclaration incorrecte de revenus de placement.",
        highlight: "Évitez ces erreurs = économies garanties. Certains clients récupèrent jusqu'à 5 000$ dès la première année.",
      },
    },
  ],
  openingHours: "Accessible 24/7 en ligne",
  openingHoursLabel: "Disponibilité",
  ctaButtonText: "Explorer nos programmes",
  yearBadge: "2026",
  yearBadgeLabel: "Fondation",
  quote: {
    prefix: "Notre philosophie",
    text: "Nous ne faisons pas vos impôts à votre place. Nous vous apprenons à les maîtriser vous-même pour que vous gardiez plus de votre argent, année après année.",
    attribution: "Équipe Alchimie Financière",
  },
  founderPhotoAlt: "",
  founderPhoto: "",
};

// -----------------------------------------------------------------------------
// Team Config
// -----------------------------------------------------------------------------
export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: {
    linkedin?: string;
    email?: string;
  };
}

export interface TeamConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  description: string;
  teamMembers: TeamMember[];
}

export const teamConfig: TeamConfig = {
  scriptText: "Notre équipe",
  subtitle: "EXPERTS FISCAUX",
  mainTitle: "Des passionnés à votre service",
  description: "Une équipe dédiée à démystifier la fiscalité canadienne et à vous donner les clés de votre autonomie financière.",
  teamMembers: [
    {
      id: 1,
      name: "Karl Mompoint",
      role: "Formateur & Spécialiste réseaux sociaux",
      bio: "Spécialisé en optimisation fiscale et investisseur immobilier, j'aide les citoyens à mieux comprendre et utiliser les leviers financiers à leur disposition.",
      image: "/images/team-1.jpg",
      social: {
        linkedin: "https://linkedin.com/in/marieclaudedubois",
        email: "marie-claude@alchimiefinanciere.com"
      }
    },
    {
      id: 2,
      name: "Elijah Davis",
      role: "Opérations & Systèmes Clarity Edge",
      bio: "Conçoit et opère l'architecture backend, les systèmes, les données et l'organisation pour qu'Alchimie Financière grandisse sans chaos ni compromis.",
      image: "/images/team-2.jpg",
      social: {
        linkedin: "https://linkedin.com/in/thomasbergeron",
        email: "thomas@alchimiefinanciere.com"
      }
    },
    {
      id: 3,
      name: "Isabelle Tremblay",
      role: "Formatrice & Conférencière",
      bio: "Experte en fiscalité des travailleurs autonomes et petites entreprises. Isabelle anime nos programmes de formation et ateliers en ligne.",
      image: "/images/team-3.jpg",
      social: {
        linkedin: "https://linkedin.com/in/isabelletremblay",
        email: "isabelle@alchimiefinanciere.com"
      }
    },
    {
      id: 4,
      name: "David Lefebvre",
      role: "Analyste fiscal",
      bio: "Passionné par la recherche et l'analyse, David veille à ce que nos stratégies restent à jour avec les dernières modifications législatives.",
      image: "/images/team-4.jpg",
      social: {
        linkedin: "https://linkedin.com/in/davidlefebvre",
        email: "david@alchimiefinanciere.com"
      }
    }
  ]
};

// -----------------------------------------------------------------------------
// Gallery Config
// -----------------------------------------------------------------------------
export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  category?: string;
}

export interface GalleryConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  description: string;
  images: GalleryImage[];
  viewMoreText: string;
}

export const galleryConfig: GalleryConfig = {
  scriptText: "NOTRE TRAVAIL",
  subtitle: "En images",
  mainTitle: "Alchimie Financière en action",
  description: "Découvrez nos programmes, nos formations et l'impact de notre approche à travers ces images.",
  images: [
    {
      id: 1,
      src: "/images/gallery/duotang-closeup.jpg",
      alt: "Le Duotang Alchimie Financière",
      title: "Le Duotang Alchimie",
      description: "Votre guide de référence complet",
      category: "Produit",
    },
    {
      id: 2,
      src: "/images/gallery/training-session.jpg",
      alt: "Formation en présentiel de 2 jours",
      title: "Formation en présentiel",
      description: "2 jours intensifs au sein de votre agence",
      category: "Formation",
    },
    {
      id: 3,
      src: "/images/gallery/certification.jpg",
      alt: "Certification Alchimiste des Finances",
      title: "Certification",
      description: "Validation des compétences acquises",
      category: "Certification",
    },
    {
      id: 4,
      src: "/images/gallery/team-work.jpg",
      alt: "L'équipe Alchimie Financière",
      title: "Notre équipe",
      description: "Des passionnés à votre service",
      category: "Équipe",
    },
    {
      id: 5,
      src: "/images/gallery/flowchart-example.jpg",
      alt: "Exemple d'organigramme binaire",
      title: "Organigramme binaire",
      description: "Des chemins clairs pour chaque stratégie",
      category: "Outil",
    },
    {
      id: 6,
      src: "/images/gallery/client-session.jpg",
      alt: "Consultation client",
      title: "Consultation client",
      description: "Des stratégies adaptées à chaque situation",
      category: "Service",
    },
    {
      id: 7,
      src: "/images/gallery/binder-contents.jpg",
      alt: "Le contenu du Duotang",
      title: "Le contenu du Duotang",
      description: "Listes de déclenchement, organigrammes, ancres de vérité",
      category: "Produit",
    },
    {
      id: 8,
      src: "/images/gallery/workshop.jpg",
      alt: "Atelier pratique",
      title: "Atelier pratique",
      description: "Mise en pratique des stratégies fiscales",
      category: "Formation",
    },
  ],
  viewMoreText: "",
};

// -----------------------------------------------------------------------------
// News Config
// -----------------------------------------------------------------------------
export interface NewsArticle {
  id: number;
  image: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  content?: string; 
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface StoryQuote {
  prefix: string;
  text: string;
  attribution: string;
}

export interface StoryTimelineItem {
  value: string;
  label: string;
}

export interface NewsConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  viewAllText: string;
  readMoreText: string;
  articles: NewsArticle[];
  testimonialsScriptText: string;
  testimonialsSubtitle: string;
  testimonialsMainTitle: string;
  testimonials: Testimonial[];
  storyScriptText: string;
  storySubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  storyTimeline: StoryTimelineItem[];
  storyQuote: StoryQuote;
  storyImage: string;
  storyImageCaption: string;
}

export const newsConfig: NewsConfig = {
  scriptText: "Ressources",
  subtitle: "BLOG FISCAL",
  mainTitle: "Actualités et conseils",
  viewAllText: "",
  readMoreText: "",
  articles: [
    {
      id: 1,
      image: "/images/news-1.jpg",
      title: "REER : 5 erreurs qui vous coûtent cher",
      excerpt: "La date limite de cotisation approche. Découvrez les erreurs les plus courantes qui réduisent votre retour d'impôt et comment les éviter.",
      date: "15 février 2026",
      category: "REER",
      // --- ADD YOUR FULL ARTICLE TEXT HERE ---
      content: `<p>Voici le contenu complet de l'article sur les erreurs de REER...</p>
                <p>La date limite de cotisation REER pour l'année d'imposition 2025 approche à grands pas. Chaque année, des milliers de Canadiens commettent des erreurs coûteuses qui réduisent leur retour d'impôt ou, pire encore, déclenchent des pénalités.\n\n1. Oublier de cotiser avant la date limite.\n2. Dépasser son plafond de cotisation.\n3. Ne pas déclarer ses cotisations à l'ARC.\n4. Ignorer le fractionnement du revenu avec un REER conjoint.\n5. Retirer des fonds sans comprendre les conséquences fiscales.\n\nÉvitez ces pièges en planifiant vos cotisations dès aujourd'hui.</p>`
    },
    {
      id: 2,
      image: "/images/news-2.jpg",
      title: "CELI vs REER : Le guide complet",
      excerpt: "Lequel privilégier selon votre situation? Notre analyse détaillée pour vous aider à prendre la meilleure décision pour vos objectifs.",
      date: "3 mars 2026",
      category: "Placements",
      content: `<p>Le dilemme classique de l'épargnant canadien : dois-je cotiser à mon CELI ou à mon REER ? La réponse n'est pas unique, mais elle dépend de votre situation financière et de vos objectifs.\n\nPour faire le bon choix, il faut comprendre la différence fondamentale : le REER offre un avantage fiscal immédiat (le remboursement d'impôt) tandis que le CELI offre une flexibilité totale et des retraits libres d'impôt.\n\nSi vous êtes dans un taux d'imposition élevé et que vous visez la retraite, le REER peut être votre meilleur allié. Si vous avez des projets à court terme (comme l'achat d'une maison) ou si vous êtes dans une tranche d'imposition plus basse, le CELI est souvent le choix le plus judicieux.</p>`
    },
    {
      id: 3,
      image: "/images/news-3.jpg",
      title: "Guide du travailleur autonome",
      excerpt: "Déductions, facturation, cotisations: tout ce que vous devez savoir pour optimiser vos impôts quand vous travaillez à votre compte.",
      date: "22 mars 2026",
      category: "Travailleurs",
      content: `<p>Être travailleur autonome offre une grande liberté, mais vient avec une responsabilité fiscale souvent sous-estimée. Comprendre les déductions auxquelles vous avez droit est la clé pour garder plus de votre argent durement gagné.\n\nLes dépenses déductibles incluent souvent : le bureau à domicile, les frais de véhicule pour les déplacements professionnels, les cotisations aux associations professionnelles, et une partie de vos frais de téléphone et internet.\n\nUn conseil d'or : tenez un journal de bord précis de vos dépenses et conservez tous vos reçus. L'ARC aime les preuves, pas les estimations.</p>`
    },
    {
      id: 4,
      image: "/images/news-4.jpg",
      title: "Nouveautés fiscales 2026",
      excerpt: "Ce qui change cette année: seuils d'imposition, plafonds REER/CELI, et nouveaux crédits auxquels vous pourriez avoir droit.",
      date: "10 avril 2026",
      category: "Actualités",
      content: `<p>L'année 2026 apporte son lot de changements fiscaux. Il est essentiel de rester à jour pour maximiser vos économies.\n\nVoici les principaux changements à retenir :\n\n- Les seuils d'imposition ont été ajustés pour tenir compte de l'inflation.\n- Le plafond de cotisation au REER a légèrement augmenté.\n- Le plafond du CELI reste à 7 000 $ pour l'année en cours.\n- De nouveaux crédits d'impôt pour les rénovations écoénergétiques sont disponibles.\n\nNe laissez pas ces opportunités vous passer sous le nez. Planifiez vos finances en fonction de ces nouvelles règles pour tirer le meilleur parti de votre situation.</p>`
    },
  ],
  testimonialsScriptText: "Témoignages",
  testimonialsSubtitle: "CE QU'ILS EN DISENT",
  testimonialsMainTitle: "Des clients satisfaits",
  testimonials: [
    {
      name: "Sophie L.",
      role: "Infirmière",
      text: "Je redoutais la période des impôts chaque année. Maintenant, je comprends et je planifie. Mon comptable tourne moins souvent et j'économise des milliers de dollars.",
      rating: 5,
    },
    {
      name: "Marc B.",
      role: "Ingénieur",
      text: "Leurs calculateurs REER m'ont ouvert les yeux. J'ai optimisé mes cotisations et mon retour d'impôt a augmenté de 40% cette année.",
      rating: 5,
    },
    {
      name: "Julie C.",
      role: "Travailleuse autonome",
      text: "Je ne savais pas que je pouvais déduire autant de dépenses. Le programme m'a fait économiser plus de 4 000$ en impôts la première année.",
      rating: 5,
    },
    // --- NEW TESTIMONIALS ---
    {
      name: "David R.",
      role: "Comptable retraité",
      text: "J'ai passé 40 ans à remplir des déclarations pour les autres. Alchimie m'a appris à optimiser la mienne. C'est rafraîchissant de voir la fiscalité du point de vue du client.",
      rating: 5,
    },
    {
      name: "Émilie T.",
      role: "Directrice marketing",
      text: "J'avais toujours peur de faire une erreur. Maintenant, j'ai confiance en mes décisions. C'est un sentiment de liberté que je ne troquerais pour rien.",
      rating: 5,
    },
    {
      name: "Jean-Philippe M.",
      role: "Propriétaire de PME",
      text: "Les stratégies pour travailleurs autonomes ont changé ma façon de gérer mes finances. J'ai récupéré des milliers de dollars que je ne savais même pas que je pouvais réclamer.",
      rating: 5,
    },
    {
      name: "Stéphanie G.",
      role: "Enseignante",
      text: "Je pensais que les impôts étaient trop compliqués pour moi. Grâce à leur approche, tout est devenu clair. Je recommande à tous mes collègues.",
      rating: 5,
    },
  ],
  storyScriptText: "Notre histoire",
  storySubtitle: "POURQUOI NOUS",
  storyTitle: "Rendre la fiscalité accessible",
  storyParagraphs: [
    "Fondée en 2025, Alchimie Financière est née d'un constat simple: les Canadiens paient trop d'impôts parce qu'ils ne comprennent pas le système. Les comptables remplissent des formulaires sans enseigner les stratégies.",
    "Notre mission est de démocratiser la connaissance fiscale. Nous transformons un sujet complexe en concepts clairs et applicables, pour que chacun puisse prendre des décisions éclairées tout au long de l'année, pas seulement en avril.",
    "Aujourd'hui, plusieurs clients à travers le Canada nous font confiance pour les guider vers une meilleure santé financière et une plus grande autonomie face au système fiscal.",
  ],
  storyTimeline: [
    { value: "40+", label: "clients formés" },
    { value: "4.3/5", label: "satisfaction" },
    { value: "3+", label: "programmes" },
  ],
  storyQuote: {
    prefix: "Notre engagement",
    text: "Un client éduqué est un client qui garde son argent. Notre succès se mesure à votre autonomie financière.",
    attribution: "L'équipe Alchimie Financière",
  },
  storyImage: "/images/story.jpg",
  storyImageCaption: "Notre équipe à Montréal",
};

// -----------------------------------------------------------------------------
// Contact Form Config
// -----------------------------------------------------------------------------
export interface ContactInfoItem {
  icon: string;
  label: string;
  value: string;
  subtext: string;
}

export interface ContactFormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  visitDateLabel: string;
  visitorsLabel: string;
  visitorsOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  submittingText: string;
  successMessage: string;
  errorMessage: string;
}

export interface ContactFormConfig {
  scriptText: string;
  subtitle: string;
  mainTitle: string;
  introText: string;
  contactInfoTitle: string;
  contactInfo: ContactInfoItem[];
  form: ContactFormFields;
  privacyNotice: string;
  formEndpoint: string;
}

export const contactFormConfig: ContactFormConfig = {
  scriptText: "Nous joindre",
  subtitle: "CONSULTATION",
  mainTitle: "Planifiez votre rencontre",
  introText: "Notre équipe d'experts fiscaux est à votre disposition pour répondre à vos questions et vous accompagner dans votre parcours d'optimisation financière.",
  contactInfoTitle: "Informations",
  contactInfo: [
    {
      icon: "MapPin",
      label: "Bureau",
      value: "2572 Bd Daniel-Johnson",
      subtext: "Laval, QC H7T 2R3",
    },
    {
      icon: "Phone",
      label: "Téléphone",
      value: "+1 (514) 555-1234",
      subtext: "Lun-Ven, 9h-17h",
    },
    {
      icon: "Mail",
      label: "Courriel",
      value: "team@team.alchimiefinanciere.com",
      subtext: "Réponse garantie sous 24h",
    },
    {
      icon: "Clock",
      label: "Disponibilité",
      value: "Consultations virtuelles",
      subtext: "Partout au Canada",
    },
  ],
  form: {
    nameLabel: "Nom et prénom",
    namePlaceholder: "Votre nom",
    emailLabel: "Adresse courriel",
    emailPlaceholder: "vous@exemple.com",
    phoneLabel: "Numéro de téléphone",
    phonePlaceholder: "(555) 123-4567",
    visitDateLabel: "Date préférée",
    visitorsLabel: "Sujet de la consultation",
    visitorsOptions: ["REER/CELI", "Optimisation annuelle", "Travailleur autonome", "Planification successorale", "Autre"],
    messageLabel: "Description",
    messagePlaceholder: "Décrivez brièvement votre situation...",
    submitText: "Soumettre la demande",
    submittingText: "Traitement en cours...",
    successMessage: "Demande reçue! Un membre de notre équipe vous contactera sous 24-48h.",
    errorMessage: "Erreur lors de l'envoi. Veuillez réessayer ou nous appeler directement.",
  },
  privacyNotice: "Conformément à la Loi sur la protection des renseignements personnels, vos informations ne seront jamais partagées sans votre consentement.",
  formEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
};

// -----------------------------------------------------------------------------
// Footer Config
// -----------------------------------------------------------------------------
export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterContactItem {
  icon: string;
  text: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactItems: FooterContactItem[];
  newsletterLabel: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  newsletterErrorText: string;
  newsletterEndpoint: string;
  copyrightText: string;
  legalLinks: string[];
  icpText: string;
  backToTopText: string;
  ageVerificationText: string;
}

export const footerConfig: FooterConfig = {
  brandName: "Alchimie Financière",
  tagline: "Programmes fiscaux",
  description: "Service éducatif dédié à la compréhension et l'optimisation fiscale pour les Canadiens. Autonomie, stratégie et confiance pour vous aider à garder plus de votre argent.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://www.instagram.com/alchimiefinanciere.ca" },
    { icon: "Facebook", label: "Facebook", href: "https://www.facebook.com/share/1Asi5ZRP2y/?mibextid=wwXIfr" },
    { icon: "Youtube", label: "YouTube", href: "https://youtube.com/@alchimie_financiere?si=6eCQuDWlrPIOuOWj" },
    { icon: "Tiktok", label: "TikTok", href: "https://www.tiktok.com/@alchimie.financiere" },
  ],
  linkGroups: [
    {
      title: "Programmes",
      links: [
        { name: "Programme REER/CELI", href: "#reer-celi" },
        { name: "Optimisation annuelle", href: "#optimisation" },
        { name: "Consultation stratégique", href: "#consultation" },
        { name: "Planification successorale", href: "#succession" },
      ],
    },
    {
      title: "Ressources",
      links: [
        { name: "Blog fiscal", href: "#blog" },
        { name: "Calculateurs", href: "#calculators" },
        { name: "Guide PDF gratuit", href: "#guide" },
        { name: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "À propos",
      links: [
        { name: "Notre équipe", href: "#team" },
        { name: "Témoignages", href: "#testimonials" },
        { name: "Carrières", href: "#careers" },
        { name: "Contact", href: "#contact" },
      ],
    },
  ],
  contactItems: [
    { icon: "MapPin", text: "2572 Bd Daniel-Johnson, Laval, QC H7T 2R3" },
    { icon: "Phone", text: "+1 (514) 123-4567" },
    { icon: "Mail", text: "team@team.alchimiefinanciere.com" },
  ],
  newsletterLabel: "Infolettre fiscale",
  newsletterPlaceholder: "Votre courriel",
  newsletterButtonText: "S'abonner",
  newsletterSuccessText: "Merci de votre inscription! Vérifiez vos courriels pour confirmer.",
  newsletterErrorText: "Erreur. Veuillez réessayer ou nous contacter directement.",
  newsletterEndpoint: "https://formspree.io/f/YOUR_NEWSLETTER_ID",
  copyrightText: "© Alchimie Financière. Tous droits réservés.",
  legalLinks: ["Politique de confidentialité", "Conditions d'utilisation", "Avis légal"],
  icpText: "Service éducatif - Non affilié à l'ARC",
  backToTopText: "Haut de page",
  ageVerificationText: "Ce site est destiné aux Canadiens de tous âges souhaitant optimiser leurs impôts.",
};

// -----------------------------------------------------------------------------
// Scroll To Top Config
// -----------------------------------------------------------------------------
export interface ScrollToTopConfig {
  ariaLabel: string;
}

export const scrollToTopConfig: ScrollToTopConfig = {
  ariaLabel: "Retour en haut",
};