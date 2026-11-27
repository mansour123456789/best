import type { LocalizedText } from '@/types';

export interface KeyFigure {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  label: LocalizedText;
  sublabel: LocalizedText;
}

export interface TimelineEvent {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TeamDepartment {
  id: string;
  title: LocalizedText;
  leadRole: LocalizedText;
  bio: LocalizedText;
  specialties: Record<'fr' | 'en' | 'ar', string[]>;
}

export const COMPANY_INFO = {
  name: 'BEST Conseils',
  legalName: "Bureau d'Études et de Suivi des Travaux (BEST Conseils)",
  foundedYear: 2006,
  guineaFoundedDate: '2011-10',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.bestconseils.tn',
  headquarters: {
    addressLine1: 'Résidence Tunis-Carthage, Bloc A, Bureau A10',
    addressLine2: 'Borj Baccouche, 2027 Ariana, Tunisie',
    city: 'Ariana',
    country: 'Tunisie',
    coordinates: { lat: 36.8514, lng: 10.1958 },
  },
  guineaOffice: {
    name: 'BEST Conseils Guinée',
    city: 'Conakry',
    country: 'République de Guinée',
    foundedLabel: {
      fr: 'Inaugurée en octobre 2011',
      en: 'Established in October 2011',
      ar: 'تأسس في أكتوبر 2011',
    },
  },
  contact: {
    phoneDisplay: '+216 70 732 651',
    phoneHref: 'tel:+21670732651',
    faxDisplay: '+216 70 732 652',
    whatsappHref: 'https://wa.me/21670732651',
    email: 'bestconseils@bestconseils.tn',
    emailProposals: 'bestconseils@bestconseils.tn',
    linkedin: 'https://www.linkedin.com/company/best-conseils/',
    hours: {
      fr: 'Lundi – Vendredi : 08h30 – 17h30',
      en: 'Monday – Friday: 08:30 – 17:30',
      ar: 'الاثنين – الجمعة: 08:30 – 17:30',
    },
  },
};

/**
 * Chiffres clés consolidés.
 * Peuvent être ajustés directement ici selon les bilans annuels validés par la Direction.
 */
export const KEY_FIGURES: KeyFigure[] = [
  {
    id: 'experience',
    value: 20,
    suffix: '+',
    label: {
      fr: "Années d'expérience",
      en: 'Years of experience',
      ar: 'سنة من الخبرة',
    },
    sublabel: {
      fr: 'Fondé en 2006 à Tunis-Ariana',
      en: 'Founded in 2006 in Tunis-Ariana',
      ar: 'تأسس سنة 2006 بأريانة تونس',
    },
  },
  {
    id: 'projects',
    value: 140,
    suffix: '+',
    label: {
      fr: 'Missions & Projets',
      en: 'Assignments & Projects',
      ar: 'مهمة ومشروع',
    },
    sublabel: {
      fr: 'Études et suivis d’infrastructures',
      en: 'Design studies & works supervision',
      ar: 'دراسات ومتابعة أشغال البنية التحتية',
    },
  },
  {
    id: 'continents',
    value: 3,
    suffix: '',
    label: {
      fr: 'Continents partenaires',
      en: 'Partner continents',
      ar: 'قارات ضمن شبكة الشركاء',
    },
    sublabel: {
      fr: 'Afrique · Europe · Asie',
      en: 'Africa · Europe · Asia',
      ar: 'إفريقيا · أوروبا · آسيا',
    },
  },
  {
    id: 'domains',
    value: 16,
    suffix: '',
    label: {
      fr: 'Pôles d’expertise',
      en: 'Engineering disciplines',
      ar: 'تخصصاً هندسياً',
    },
    sublabel: {
      fr: 'Transport, Eau, VRD & Bâtiment',
      en: 'Transport, Water, Urban & Buildings',
      ar: 'النقل، المياه، التهيئة والمباني',
    },
  },
];

export const COMPANY_TIMELINE: TimelineEvent[] = [
  {
    year: '2006',
    title: {
      fr: 'Création de BEST Conseils en Tunisie',
      en: 'Founding of BEST Conseils in Tunisia',
      ar: 'تأسيس مكتب BEST Conseils في تونس',
    },
    description: {
      fr: 'Lancement du Bureau d’Études et de Suivi des Travaux à Ariana pour accompagner le développement des infrastructures nationales.',
      en: 'Launch of the engineering consultancy in Ariana to support national transport and urban infrastructure programs.',
      ar: 'إطلاق مكتب الدراسات ومتابعة الأشغال بأريانة لمواكبة مشاريع البنية التحتية الوطنية.',
    },
  },
  {
    year: '2008 – 2010',
    title: {
      fr: 'Déploiement sur les grands corridors de transport',
      en: 'Expansion into major transport corridors',
      ar: 'التوسع في مشاريع محاور النقل الكبرى',
    },
    description: {
      fr: 'Intervention sur les liaisons autoroutières, voies rapides urbaines, ouvrages d’art et études ferroviaires et portuaires.',
      en: 'Engineering studies and supervision for motorways, urban expressways, bridges, rail corridors, and port facilities.',
      ar: 'إنجاز دراسات الطرقات السيارة، المحاور الحضرية السريعة، المنشآت الفنية والسكك الحديدية.',
    },
  },
  {
    year: 'Oct. 2011',
    title: {
      fr: 'Inauguration de BEST Conseils Guinée',
      en: 'Opening of BEST Conseils Guinea',
      ar: 'افتتاح فرع BEST Conseils غينيا',
    },
    description: {
      fr: 'Ouverture de la filiale à Conakry pour piloter des études et contrôles de travaux en Afrique de l’Ouest aux côtés des bailleurs internationaux.',
      en: 'Establishment of our Conakry subsidiary to deliver design and supervision mandates across West Africa with international lenders.',
      ar: 'تأسيس الفرع الدولي بكوناكري لإدارة الدراسات ومراقبة الأشغال في غرب إفريقيا مع الممولين الدوليين.',
    },
  },
  {
    year: '2015 – 2022',
    title: {
      fr: 'Alliance pluridisciplinaire sur 3 continents',
      en: '3-Continent multidisciplinary partner network',
      ar: 'شراكات متعددة التخصصات عبر 3 قارات',
    },
    description: {
      fr: 'Consolidation de partenariats techniques en Afrique, Europe et Asie et adoption des outils numériques de modélisation 3D et de calcul avancé.',
      en: 'Strengthening technical partnerships across Africa, Europe, and Asia alongside 3D modeling and structural analysis workflows.',
      ar: 'تعزيز التحالفات التقنية في إفريقيا وأوروبا وآسيا واعتماد منظومات النمذجة ثلاثية الأبعاد والحساب المتقدم.',
    },
  },
  {
    year: '2026',
    title: {
      fr: 'Près de 20 ans d’ingénierie au service du développement',
      en: 'Nearly 20 years of engineering for sustainable development',
      ar: 'قرابة 20 سنة من الهندسة في خدمة التنمية المستدامة',
    },
    description: {
      fr: 'Engagement continu en faveur de la qualité, de la résilience climatique des ouvrages et de la maîtrise d’œuvre sur le terrain.',
      en: 'Continued commitment to engineering quality, climate-resilient infrastructure, and field-level construction supervision.',
      ar: 'التزام متواصل بالجودة، ومقاومة المنشآت للتغيرات المناخية، ومتابعة الأشغال الميدانية.',
    },
  },
];

export const ENGINEERING_TOOLS = [
  {
    category: {
      fr: 'Conception routière & VRD',
      en: 'Highway & Civil 3D Design',
      ar: 'تصميم الطرقات والتهيئة',
    },
    items: ['AutoCAD Civil 3D', 'Covadis', 'Mensura Genius', 'InfraWorks'],
  },
  {
    category: {
      fr: 'Calcul de structures & Géotechnique',
      en: 'Structural & Geotechnical Analysis',
      ar: 'حساب الهياكل والجيوتقنية',
    },
    items: ['Autodesk Robot Structural Analysis', 'CSI SAP2000 / Bridge', 'Graitec Arche', 'Plaxis 2D/3D'],
  },
  {
    category: {
      fr: 'Hydrologie, Hydraulique & SIG',
      en: 'Hydrology, Hydraulics & GIS',
      ar: 'الهيدرولوجيا والهيدروليك ونظم المعلومات الجغرافية',
    },
    items: ['HEC-RAS', 'HEC-HMS', 'EPA SWMM', 'EPANET', 'QGIS / ArcGIS'],
  },
  {
    category: {
      fr: 'Planification & Pilotage de chantier',
      en: 'Scheduling & Project Controls',
      ar: 'البرمجة وقيادة المشاريع',
    },
    items: ['Primavera P6', 'Microsoft Project', 'BIM 360 / CDE', 'Outils topographiques GNSS'],
  },
];

export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  {
    id: 'direction',
    title: {
      fr: 'Direction Générale & Pilotage Technique',
      en: 'Executive Management & Technical Direction',
      ar: 'الإدارة العامة والقيادة التقنية',
    },
    leadRole: {
      fr: 'Ingénieurs Conseils & Chefs de Mission',
      en: 'Principal Engineers & Team Leaders',
      ar: 'مهندسون مستشارون ورؤساء مهام',
    },
    bio: {
      fr: 'Supervise la stratégie du cabinet en Tunisie et en Guinée, valide la conformité des livrables et coordonne les groupements internationaux.',
      en: 'Oversees corporate strategy in Tunisia and Guinea, validates technical deliverables, and coordinates international joint ventures.',
      ar: 'تشرف على استراتيجية المكتب في تونس وغينيا، وتصادق على جودة المخرجات التقنية وتنسق التحالفات الدولية.',
    },
    specialties: {
      fr: ['Gouvernance de projets complexes', 'Appels d’offres bailleurs', 'Arbitrage technique'],
      en: ['Complex program governance', 'Multilateral tenders', 'Technical arbitration'],
      ar: ['حوكمة المشاريع الكبرى', 'صفقات الممولين الدوليين', 'التحكيم التقني'],
    },
  },
  {
    id: 'transport',
    title: {
      fr: 'Pôle Infrastructures de Transport & Ouvrages d’Art',
      en: 'Transport Infrastructure & Bridges Division',
      ar: 'قطب البنية التحتية للنقل والمنشآت الفنية',
    },
    leadRole: {
      fr: 'Ingénieurs Routes, Rail, Ports, Aéroports & Structures',
      en: 'Highway, Rail, Port, Airport & Structural Engineers',
      ar: 'مهندسو الطرقات، السكك، الموانئ، المطارات والمنشآت',
    },
    bio: {
      fr: 'Conçoit les tracés géométriques, chaussées, échangeurs, ponts en béton armé/précontraint, pistes aéroportuaires et quais portuaires.',
      en: 'Designs highway alignments, pavements, interchanges, reinforced/prestressed concrete bridges, airport runways, and port quays.',
      ar: 'يصمم المسارات الهندسية، طبقات الرصف، المحولات، الجسور الخرسانية، مدارج المطارات والأرصفة المينائية.',
    },
    specialties: {
      fr: ['APS / APD / DCE routiers', 'Dimensionnement de ponts', 'Plateformes multimodales'],
      en: ['Preliminary & detailed road design', 'Bridge engineering', 'Multimodal platforms'],
      ar: ['الدراسات الأولية والتفصيلية للطرقات', 'هندسة الجسور', 'المنصات متعددة الوسائط'],
    },
  },
  {
    id: 'water-env',
    title: {
      fr: 'Pôle Eau, Environnement & Études Économiques',
      en: 'Water, Environment & Economic Studies Division',
      ar: 'قطب المياه، البيئة والدراسات الاقتصادية',
    },
    leadRole: {
      fr: 'Ingénieurs Hydrauliciens, Environnementalistes & Économistes',
      en: 'Hydraulic, Environmental & Transport Economist Engineers',
      ar: 'مهندسو الهيدروليك والبيئة وخبراء الاقتصاد',
    },
    bio: {
      fr: 'Réalise les modélisations hydrologiques et hydrauliques, études d’impact environnemental et social (EIES) et analyses coûts-bénéfices.',
      en: 'Conducts hydrological/hydraulic modeling, environmental & social impact assessments (ESIA), and economic feasibility analyses.',
      ar: 'ينجز النمذجة الهيدرولوجية والهيدروليكية، دراسات الأثر البيئي والاجتماعي، ودراسات الجدوى الاقتصادية.',
    },
    specialties: {
      fr: ['Protection contre les crues', 'EIES normes bailleurs', 'Analyse économique TRI / VAN'],
      en: ['Flood protection modeling', 'Lender-compliant ESIA', 'Economic IRR / NPV analysis'],
      ar: ['الحماية من الفيضانات', 'دراسات الأثر البيئي والاجتماعي', 'التحليل الاقتصادي'],
    },
  },
  {
    id: 'supervision',
    title: {
      fr: 'Pôle Planification, VRD & Contrôle des Travaux',
      en: 'Planning, Urban Utilities & Works Supervision Division',
      ar: 'قطب التخطيط، التهيئة الحضرية ومراقبة الأشغال',
    },
    leadRole: {
      fr: 'Ingénieurs Contrôle, OPC & Chefs de Chantier',
      en: 'Resident Engineers, Scheduling & QA/QC Inspectors',
      ar: 'مهندسو المراقبة، التنسيق والقيادة الميدانية',
    },
    bio: {
      fr: 'Assure le suivi permanent des chantiers, le contrôle géotechnique et matériaux, les attachements et le respect des délais contractuels.',
      en: 'Delivers resident site supervision, geotechnical and materials testing oversight, progress certificates, and schedule control.',
      ar: 'يؤمن المتابعة اليومية للأوراش، مراقبة جودة المواد والتربة، الكشوفات الحسابية واحترام الآجال.',
    },
    specialties: {
      fr: ['Direction de travaux', 'Visa des plans d’exécution', 'VRD & bâtiments industriels'],
      en: ['Construction supervision', 'Shop drawing approval', 'Urban utilities & industrial plants'],
      ar: ['قيادة الأشغال', 'المصادقة على مخططات التنفيذ', 'الشبكات والمباني الصناعية'],
    },
  },
];
