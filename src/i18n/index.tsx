import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type Language = 'en' | 'fr';

type Translations = Record<string, Record<string, string>>;

const translations: Translations = {
  en: {
        // en
    hero_available: 'Available for Freelance',
    hero_title_1: 'Designing Digital Experiences That',
    hero_title_highlight: 'Drive Results',
    hero_description: "I'm a graphic & UI/UX designer and developer crafting impactful visuals, modern websites, and digital products.",
    hero_hire_me: 'Hire Me',
    hero_watch_intro: 'Watch Intro',
    i_capable :'What am I capable of',
    my_perspective :'Fresh perspectives',
    my_perspecive_hightlight :'Driven creative minds',
    perspective_description:'From the first sketch to the final product, I provide tailored creative services to elevate your brand and set you apart.',
    my_projects :"My Projects",
    uiux:"UI/UX",
    project_hightlight :"Projects",
    project_description:"Explore our creative projects that make an impact.",
    view_all:"View All Projects",
    whatch :"Watch the showreel",
    video_title:"Video Work",
     // Latest Work
    latest_work: 'Latest Work',
    latest_work_description: 'Explore my recent projects',
    view_project: 'View project',
    video_title_hightlight:"",

    project_pokedex: 'Pokedex',
    project_book_reading: 'Book Reading',
    project_marketplace: 'MarketPlace',
    project_portfolio: 'Portfolio',
    my_tools: 'My Tools',
    my_skills:'MY SKILLS',
    technologies:"Technologies",
    i_master:"I Master",
    title_dev_project :"Architecture ",
    title_dev_project_hightkight:"& Components React",
    my_folio:"Mon portfolio",
    dev_folio:"web designer and integrator",
    administratif_title:"Online university registration platform",
    tsena_mlg:"Simplified interface for Malagasy farmers",
    // about
    about_heading: "A Creative Partner for Modern Brands",
    about_description: "I blend creativity, strategy, and technology to build digital experiences that not only look great but also drive real business growth.",
    about_label: "ABOUT ME",
    about_service_1: "Brand, UI/UX Design & Product Thinking",
    about_service_2: "Clean & Scalable Web Development",
    about_service_3: "Business-Focused Solutions",
    about_button: "More About Me",
    // form 
    
    // contact_title: "Let's Work Together",
    contact_form_title: "Send me a message",
    contact_name: "Name",
    contact_name_placeholder: "Your name",
    contact_email: "Email",
    contact_email_placeholder: "you@example.com",
    contact_message: "Message",
    contact_message_placeholder: "Tell me about your project, timeline, and goals...",
    contact_send: "Send Message",

    contact_description: "I'm always open to discussing new opportunities, creative projects, or partnerships. Whether you have a specific project in mind or just want to explore possibilities, I'd love to connect.",

    contact_service_1: "Mobile & Web Development",
    contact_service_2: "UI/UX Design",
    contact_service_3: "Technical Consulting",
    contact_service_4: "Speaking & Workshops",

    contact_socials: "My Socials",
    contact_footer: "Looking forward to connecting with you!",

    contact_email_subject: "New portfolio contact",
    contact_email_name: "Name",
    contact_email_sender: "Email",
    contact_email_message: "Message",
    contact_sending: "Sending...",
    contact_success: "Your message has been sent successfully!",
    contact_error: "Something went wrong. Please try again.",
    // view cv 
    cv_view: "View my CV",
    cv_back: "Go back",
    cv_title: "My Curriculum Vitae",
    cv_subtitle: "Graphic Designer & Web Developer",
    cv_download: "Download",
    cv_open: "Open in a new tab",
    cv_close: "Close",
    cv_fallback: "Your browser does not support displaying the CV directly on this page. You can open it in a new tab or download it to view it.",




    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_work: 'Work',
    nav_process: 'Process',
    nav_testimonials: 'Testimonials',
    nav_contact: 'Contact',
    nav_lets_work:"Let's Work together",
    nav_lets_talk: "Let's Talk",
    hero_hello: "Hello, I'm",
    hero_name: 'RAKOTOARIMANGA Avotraina Fanantenana',
    hero_title: 'Digital Product Designer',
    hero_desc: "I craft meaningful digital experiences that are intuitive, beautiful and built with purpose.",
    hero_view_work: 'View My Work',
    hero_download_cv: 'Download CV',
    hero_trusted_by: 'Trusted by',
    hero_profile_alt: 'Profile',
    // about_heading: 'Designing with Empathy',
    about_subheading: 'Building with Purpose',
    about_desc: "I'm a digital product designer with 5+ years of experience turning complex problems into simple, intuitive and engaging experiences. I believe in user-centered design, clean aesthetics and thoughtful details.",
    about_more: 'More About Me',
    stat_years: 'Years Experience',
    stat_projects: 'Projects Completed',
    stat_clients: 'Happy Clients',
    services_title: 'Services I Offer',
    services_subtitle: 'Crafting digital experiences across product and interface design.',
    services_learn_more: 'Learn more',
    tools_title: 'Tools & Skills I Use',
    tools_subtitle: 'My design and prototyping toolkit.',
    work_title: 'Some of My Recent Work',
    work_subtitle: 'Some of my recent work',
    work_view_all: 'View All Projects',
    work_view_project: 'View project',
    process_title: 'My Process I Follow',
    process_subtitle: 'A structured approach to every project.',
    dev_title: 'Developer Web & Mobile',
    dev_subtitle: 'Full stack development for modern web and mobile applications.',
    dev_web: 'Web Development',
    dev_mobile: 'Mobile Development',
    dev_web_desc: 'Building responsive, performant web applications with modern frameworks. Clean code, accessible UI, and seamless user experiences across all devices.',
    dev_mobile_desc: 'Cross-platform mobile apps that feel native. Smooth interactions, offline support, and app-store ready performance for iOS and Android.',
    graphic_title: 'Some of my recent',
    graphic_title_hightlight :'Graphic designProjects .',
    graphic_subtitle: 'Visual identity, interfaces and user-centered experiences.',
    testimonials_title: 'Testimonials',
    testimonials_subtitle: 'What clients say',
    contact_title: "Let's Connect",
    contact_subtitle: 'Have a project in mind? Let\'s create something amazing together.',
    contact_name_label: 'Email',
    contact_phone_label: 'Phone',
    contact_location_label: 'Location',
    contact_form_name: 'Your Name',
    contact_form_email: 'Your Email',
    contact_form_project: 'Your Project',
    contact_form_message: 'Your Message',
    contact_form_submit: 'Send Message',
    footer_copyright: '© 2026 Aarav Singh. All rights reserved.',
    footer_privacy: 'Privacy',
    footer_terms: 'Terms',
    lang_switcher: 'Language',
    services_dev: 'Web Development',
    services_dev_desc: 'Build powerful and scalable websites.',
    services_ui_ux: 'UI/UX Design',
    services_ui_ux_desc: 'Create stunning and user-friendly experiences.',
    services_graphic: 'Graphic Designer',
    services_graphic_desc: 'Grow your brand with smartstrategies.',
    services_video: 'Video Editing',
    services_video_desc: 'Bring your ideas to life with cinematic visuals.',
    work_irooa: 'E-Commerce Platform',
    work_scholar: ' Platform for managing and tracking academic assessments',
    work_vacc: 'Platform for managing and monitoring vaccination treatments in livestock farming',
    work_saas: 'SaaS Landing Page',
    work_web_design: 'Web Design',
    process_discover: 'Discover',
    process_discover_desc: 'Understanding your goals and problem.',
    process_define: 'Define',
    process_define_desc: 'Research, user needs and scope.',
    process_ideate: 'Ideate',
    process_ideate_desc: 'Brainstorming and concepts.',
    process_design: 'Design',
    process_design_desc: 'Crafting UI and interactions.',
    process_test: 'Test & Iterate',
    process_test_desc: 'Testing with users and refining.',
    graphic_brand: 'Brand Identity',
    graphic_brand_desc: 'Logos, color systems, typography and brand guidelines that tell your story.',
    graphic_ui: 'UI Design',
    graphic_ui_desc: 'Beautiful, functional interfaces crafted for web, mobile and desktop products.',
    graphic_ux: 'UX Design',
    graphic_ux_desc: 'User research, wireframes, prototypes and journey maps for optimal experiences.',
    testimonial_rohit_role: 'CEO, TechNova',
    testimonial_rohit_text: "Aarav is an exceptional designer. He understands user needs deeply and delivers outstanding results for every project.",
    testimonial_neha_role: 'Lead, Lumos',
    testimonial_neha_text: "Working with Aarav was smooth and inspiring. His attention to detail is truly impressive.",
    testimonial_karan_role: 'Founder, StackFlow',
    testimonial_karan_text: "Aarav's designs not only look amazing but also solve user problems. Highly recommended.",
  },
  fr: {
    // fr
    hero_available: 'Disponible pour des missions freelance',
    hero_title_1: 'Concevoir des expériences digitales qui',
    hero_title_highlight: 'génèrent des résultats',
    hero_description: "Je suis designer graphique et UI/UX ainsi que développeur ; je conçois des visuels percutants, des sites web modernes et des produits numériques.",
    hero_hire_me: 'Me recruter',
    hero_watch_intro: "Voir l'intro",
    i_capable :'De quoi suis-je capable ',
    my_perspective :'Perspectives nouvelles',
    my_perspecive_hightlight :'Esprits créatifs et dynamiques',
    perspective_description:'Du premier croquis au produit final, je propose des services créatifs sur mesure pour valoriser votre marque et vous démarquer.',
    my_projects :"Mes Projets",
    uiux:"UI/UX",
    project_hightlight :"Projets",
    project_description:"Découvrez des projets créatifs qui ont un impact.",
    view_all:"Voir tous les projets",
    whatch :"Regardez la bande-démo",
    // Latest Work
    latest_work: 'Mes réalisations',
    latest_work_description: 'Découvrez mes projets récents',
    view_project: 'Voir le projet',

    project_pokedex: 'Pokedex',
    project_book_reading: 'Lecture de livres',
    project_marketplace: 'MarketPlace',
    project_portfolio: 'Portfolio',
    my_tools: 'Mes outils',
    my_skills:'Mes compétences',
    technologies:"Technologies que",
    i_master:"je maîtrise",
    title_dev_project :"Architecture ",
    title_dev_project_hightkight:"& Composants React",
    dev_folio:"designeur et intégrateur web",
    my_folio:"My portfolio",
    administratif_title:"Plateforme d'inscription universitaire en ligne",
    tsena_mlg:"Interface facilitée pour les agriculteurs malagasy",
    video_title:"Travail vidéo",
    video_title_hightlight:"",
    // about 
    about_heading: "Un partenaire créatif pour les marques modernes",
    about_description: "Je combine créativité, stratégie et technologie pour concevoir des expériences numériques qui ne sont pas seulement esthétiques, mais qui génèrent également de la valeur pour les entreprises.",
    about_label: "À PROPOS DE MOI",
    about_service_1: "Branding, design UI/UX et réflexion produit",
    about_service_2: "Développement web propre et évolutif",
    about_service_3: "Solutions orientées business",
    about_button: "En savoir plus",
    // form

    // contact_title: "Travaillons ensemble",
    contact_form_title: "Envoyez-moi un message",
    contact_name: "Nom",
    contact_name_placeholder: "Votre nom",
    contact_email: "Email",
    contact_email_placeholder: "vous@exemple.com",
    contact_message: "Message",
    contact_message_placeholder: "Parlez-moi de votre projet, de vos objectifs...",
    contact_send: "Envoyer le message",
    contact_sending: "Envoi en cours...",
    contact_success: "Votre message a été envoyé avec succès !",
    contact_error: "Une erreur est survenue. Veuillez réessayer.",
    // 





    contact_description: "Je suis toujours ouvert à discuter de nouvelles opportunités, de projets créatifs ou de collaborations. Que vous ayez un projet précis en tête ou souhaitiez simplement explorer des possibilités, n'hésitez pas à me contacter.",

    contact_service_1: "Développement mobile & Web",
    contact_service_2: "Design UI/UX",
    contact_service_3: "Consulting technique",
    contact_service_4: "Conférences & ateliers",

    contact_socials: "Mes réseaux sociaux",
    contact_footer: "Au plaisir de collaborer avec vous !",

    contact_email_subject: "Nouveau contact portfolio",
    contact_email_name: "Nom",
    contact_email_sender: "Email",
    contact_email_message: "Message",
    // view cv 
    cv_view: "Voir mon CV",
    cv_back: "Retour",
    cv_title: "Mon Curriculum Vitae",
    cv_subtitle: "Designer graphique & Développeur Web",
    cv_download: "Télécharger",
    cv_open: "Ouvrir dans un nouvel onglet",
    cv_close: "Fermer",
    cv_fallback: "Votre navigateur ne permet pas d'afficher le CV directement sur cette page. Vous pouvez l'ouvrir dans un nouvel onglet ou le télécharger pour le consulter.",





    nav_home: 'Accueil',
    nav_about: 'À propos',
    nav_services: 'Services',
    nav_work: 'Travaux',
    nav_process: 'Processus',
    nav_testimonials: 'Témoignages',
    nav_contact: 'Contact',
    nav_lets_talk: "Parlons-en",
    nav_lets_work:"Travaillons ensemble",
    hero_hello: "Bonjour, je suis",
    hero_name: 'RAKOTOARIMANGA Avotraina Fanantenana',
    hero_title: 'Designer Produit Digital',
    hero_desc: "Je conçois des expériences digitales significatives, intuitives, belles et construites avec un but.",
    hero_view_work: 'Voir mes travaux',
    hero_download_cv: 'Télécharger CV',
    hero_trusted_by: 'Approuvé par',
    hero_profile_alt: 'Profil',
    // about_heading: 'Concevoir avec empathie',
    about_subheading: 'Construire avec un but',
    about_desc: "Je suis un designer produit digital avec plus de 5 ans d'expérience à transformer des problèmes complexes en expériences simples, intuitives et engageantes. Je crois au design centré utilisateur, à l'esthétique épurée et aux détails réfléchis.",
    about_more: 'En savoir plus sur moi',
    stat_years: "Années d'expérience",
    stat_projects: 'Projets réalisés',
    stat_clients: 'Clients satisfaits',
    services_title: 'Services que je propose',
    services_subtitle: 'Création d’expériences digitales pour le design de produit et d’interface.',
    services_learn_more: 'En savoir plus',
    tools_title: 'Outils et compétences',
    tools_subtitle: 'Ma boîte à outils de design et de prototypage.',
    work_title: 'Projets en vedette',
    work_subtitle: 'Quelques-uns de mes travaux récents',
    work_view_all: 'Voir tous les projets',
    work_view_project: 'Voir le projet',
    process_title: 'Mon processus',
    process_subtitle: 'Une approche structurée pour chaque projet.',
    dev_title: 'Développeur Web & Mobile',
    dev_subtitle: 'Développement full stack pour applications web et mobiles modernes.',
    dev_web: 'Développement Web',
    dev_mobile: 'Développement Mobile',
    dev_web_desc: 'Création d’applications web réactives et performantes avec des frameworks modernes. Code propre, UI accessible et expérience utilisateur fluide sur tous les appareils.',
    dev_mobile_desc: 'Applications mobiles multiplateformes qui semblent natives. Interactions fluides, support hors ligne, et performance prête pour l’App Store sur iOS et Android.',
    graphic_title: 'Quelques-uns de mes projets récents',
    graphic_title_hightlight :'de conception graphique.',
    graphic_subtitle: 'Identité visuelle, interfaces et expériences centrées utilisateur.',
    testimonials_title: 'Témoignages',
    testimonials_subtitle: 'Ce que disent les clients',
    contact_title: 'Contactez-moi',
    contact_subtitle: 'Vous avez un projet en tête ? Créons quelque chose d\'exceptionnel ensemble.',
    contact_name_label: 'Email',
    contact_phone_label: 'Téléphone',
    contact_location_label: 'Localisation',
    contact_form_name: 'Votre nom',
    contact_form_email: 'Votre email',
    contact_form_project: 'Votre projet',
    contact_form_message: 'Votre message',
    contact_form_submit: 'Envoyer le message',
    footer_copyright: '© RAKOTOARIMANGA Avotraina Fanantenana.',
    footer_privacy: 'Confidentialité',
    footer_terms: 'Conditions',
    lang_switcher: 'Langue',
    services_dev: 'Développement web',
    services_dev_desc: 'Créez des sites web puissants et évolutifs .',
    services_ui_ux: 'Design UI/UX',
    services_ui_ux_desc: 'Créez des expériences remarquables et intuitives.',
    services_graphic: 'Graphiste',
    services_graphic_desc: 'Développez votre marque grâce à des stratégies intelligentes.',
    services_video: 'Montage Vidéo',
    services_video_desc: 'Donnez vie à vos idées grâce à des visuels dignes du cinéma.',
    work_irooa: 'Task Management App',
    work_scholar: 'Plateforme de gestion et de suivi des évaluations scolaires ',
    work_vacc: 'Plateforme de gestion et de suivi des traitements vaccinaux en élevage',
    work_ui_design: 'Design UI',
    work_saas: 'Page d\'accueil SaaS',
    work_web_design: 'Design Web',
    process_discover: 'Découvrir',
    process_discover_desc: 'Comprendre vos objectifs et votre problème.',
    process_define: 'Définir',
    process_define_desc: 'Recherche, besoins utilisateurs et portée.',
    process_ideate: 'Idéation',
    process_ideate_desc: 'Brainstorming et concepts.',
    process_design: 'Conception',
    process_design_desc: 'Conception de l\'UI et des interactions.',
    process_test: 'Tester et itérer',
    process_test_desc: 'Tests avec les utilisateurs et amélioration.',
    graphic_brand: 'Identité de marque',
    graphic_brand_desc: 'Logos, systèmes de couleur, typographie et chartes graphiques qui racontent votre histoire.',
    graphic_ui: 'Design UI',
    graphic_ui_desc: 'Interfaces belles et fonctionnelles conçues pour les produits web, mobile et desktop.',
    graphic_ux: 'Design UX',
    graphic_ux_desc: 'Recherche utilisateur, wireframes, prototypes et parcours pour des expériences optimales.',
    testimonial_rohit_role: 'PDG, TechNova',
    testimonial_rohit_text: "Aarav est un designer exceptionnel. Il comprend profondément les besoins des utilisateurs et livre des résultats exceptionnels pour chaque projet.",
    testimonial_neha_role: 'Responsable, Lumos',
    testimonial_neha_text: "Travailler avec Aarav a été fluide et inspirant. Son attention aux détails est vraiment impressionnante.",
    testimonial_karan_role: 'Fondateur, StackFlow',
    testimonial_karan_text: "Les designs d'Aarav ne sont pas seulement magnifiques, ils résolvent aussi les problèmes des utilisateurs. Hautement recommandé.",
  },
};

type TranslationKey = keyof typeof translations.en;

const STORAGE_KEY = 'portfolio-lang';
const DEFAULT_LANG: Language = 'en';

const isLanguage = (value: unknown): value is Language =>
  value === 'en' || value === 'fr';

// Langue sauvegardée lue AVANT le premier rendu : plus de flash en anglais
// suivi d'un passage en français, ni de second rendu au chargement.
const getInitialLang = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // localStorage indisponible (navigation privée, etc.) : langue par défaut
  }
  return DEFAULT_LANG;
};

type I18nContextValue = {
  t: (key: TranslationKey) => string;
  lang: Language;
  setLang: (lang: Language) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  // Indique la langue au navigateur (accessibilité, lecteurs d'écran, SEO)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignoré : la langue reste valable pour la session
    }
  }, []);

  // Si une clé manque dans la langue choisie : anglais, puis la clé elle-même
  // (au lieu d'afficher un texte vide)
  const t = useCallback(
    (key: TranslationKey) =>
      translations[lang][key] ?? translations[DEFAULT_LANG][key] ?? key,
    [lang],
  );

  // Valeur mémorisée : les composants ne se redessinent que si la langue change
  const value = useMemo(() => ({ t, lang, setLang }), [t, lang, setLang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useTranslation = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within I18nProvider');
  }
  return ctx;
};

export const LanguageSwitcher = () => {
  const { lang, setLang } = useTranslation();
  const next: Language = lang === 'en' ? 'fr' : 'en';

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === 'en' ? 'Passer en français' : 'Switch to English'}
      className="rounded-full bg-gradient-to-br from-[#A855F7] via-[#8B5CF6] to-[#7C3AED] px-[13px] py-[8px] text-[14px] font-semibold text-white"
    >
      <span>{next.toUpperCase()}</span>
    </button>
  );
};
