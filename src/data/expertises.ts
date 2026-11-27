import type { ExpertiseFamily, ExpertiseItem } from '@/types';

export const EXPERTISE_FAMILIES: ExpertiseFamily[] = [
  {
    id: 'transport',
    title: {
      fr: 'Infrastructures de transport',
      en: 'Transport infrastructure',
      ar: 'البنية التحتية للنقل',
    },
    description: {
      fr: 'Conception, modernisation et contrôle des réseaux routiers, autoroutiers, ouvrages d’art, plateformes aéroportuaires, portuaires et ferroviaires.',
      en: 'Design, upgrading, and supervision of roads, motorways, bridges, airports, seaports, and rail networks.',
      ar: 'تصميم وتحديث ومراقبة شبكات الطرقات والطرقات السيارة، المنشآت الفنية، المطارات، الموانئ والسكك الحديدية.',
    },
  },
  {
    id: 'eau-environnement',
    title: {
      fr: 'Eau, environnement & économie',
      en: 'Water, environment & economics',
      ar: 'المياه، البيئة والدراسات الاقتصادية',
    },
    description: {
      fr: 'Études hydrologiques et hydrauliques, évaluation environnementale et sociale, et modélisation économique de faisabilité.',
      en: 'Hydrological and hydraulic studies, environmental and social impact assessments, and economic feasibility modeling.',
      ar: 'الدراسات الهيدرولوجية والهيدروليكية، تقييم الأثر البيئي والاجتماعي، ودراسات الجدوى الاقتصادية.',
    },
  },
  {
    id: 'amenagement-batiment',
    title: {
      fr: 'Aménagement urbain & bâtiment',
      en: 'Urban development & buildings',
      ar: 'التهيئة الحضرية والمباني',
    },
    description: {
      fr: 'Voiries et réseaux divers (VRD), lotissements, désenclavement par routes rurales et calcul de structures de bâtiments.',
      en: 'Urban roads and utilities (VRD), residential/industrial plots, rural connectivity roads, and building structural design.',
      ar: 'التهيئة الحضرية والشبكات المختلفة، المسالك الفلاحية والريفية، وهندسة هياكل المباني السكنية والصناعية.',
    },
  },
  {
    id: 'missions',
    title: {
      fr: 'Missions transverses d’ingénierie',
      en: 'Cross-cutting engineering services',
      ar: 'المهام الهندسية المتكاملة',
    },
    description: {
      fr: 'De l’étude de conception jusqu’au suivi de chantier, l’assistance technique, les diagnostics et la formation des équipes.',
      en: 'End-to-end engineering from design and site supervision to technical assistance, forensic diagnostics, and training.',
      ar: 'مواكبة شاملة من التصميم والمخططات إلى متابعة الورش، المساعدة الفنية، التشخيص والتكوين.',
    },
  },
];

const DEFAULT_METHOD = {
  fr: [
    'Reconnaissance du site et collecte des données topographiques, géotechniques et de trafic',
    'Modélisation technique, variantes d’aménagement et dimensionnement multi-critères',
    'Production des plans d’exécution, notes de calcul, métrés et cahier des charges (DCE)',
    'Revue qualité interne et accompagnement jusqu’à la réception des travaux',
  ],
  en: [
    'Field investigation and topographic, geotechnical, and traffic data collection',
    'Technical modeling, alignment options, and multi-criteria structural sizing',
    'Delivery of execution drawings, calculation notes, BOQs, and tender documents',
    'Internal quality review and engineering support through final handover',
  ],
  ar: [
    'المعاينة الميدانية وجمع المعطيات الطبوغرافية والجيوتقنية ومعطيات المرور',
    'النمذجة التقنية ودراسة البدائل والاختيار الأمثل للأبعاد الهندسية',
    'إعداد المخططات التنفيذية، مذكرات الحساب، الجداول الكمية وملف طلب العروض',
    'المراقبة الداخلية للجودة والمواكبة إلى غاية التسليم النهائي للأشغال',
  ],
};

export const EXPERTISES: ExpertiseItem[] = [
  {
    slug: 'routes-et-autoroutes',
    family: 'transport',
    iconName: 'Route',
    featuredOnHome: true,
    image: '/images/visuals/roads-highways.jpg',
    title: {
      fr: 'Routes et autoroutes',
      en: 'Roads and highways',
      ar: 'الطرقات والطرقات السيارة',
    },
    shortDesc: {
      fr: 'Études de tracé, chaussées, voies rapides urbaines et liaisons autoroutières (neuf, modernisation, réhabilitation).',
      en: 'Alignment studies, pavement design, urban expressways, and motorway links (new build, upgrade, rehabilitation).',
      ar: 'دراسات المسارات، طبقات الرصف، المحاور الحضرية السريعة والربط بالطرقات السيارة.',
    },
    tagline: {
      fr: 'Liaisons autoroutières, voies rapides urbaines et réseaux routiers structurants',
      en: 'Motorway corridors, urban expressways, and national road networks',
      ar: 'محاور الطرقات السيارة، الطرق السريعة الحضرية والشبكات الطرقية المهيكلة',
    },
    intro: {
      fr: 'BEST Conseils réalise les études complètes des infrastructures routières, des voies rapides urbaines et des liaisons autoroutières, qu’il s’agisse de tracés neufs, de dédoublement, de modernisation ou de réhabilitation sous circulation.',
      en: 'BEST Conseils delivers comprehensive engineering for national highways, urban expressways, and motorway corridors covering new alignments, widening, modernization, and live-traffic rehabilitation.',
      ar: 'ينجز مكتب BEST Conseils الدراسات الكاملة للطرقات السيارة والمحاور السريعة الحضرية والشبكات الوطنية سواء في المشاريع الجديدة أو التوسعة أو التحديث وإعادة التأهيل.',
    },
    activities: {
      fr: [
        'Études routières : projets neufs, modernisation et réhabilitation de chaussées',
        'Études des voies rapides urbaines et pénétrantes à fort trafic',
        'Études des liaisons autoroutières, échangeurs dénivelés et gares de péage',
        'Audit de sécurité routière, signalisation horizontale/verticale et équipements de retenue',
      ],
      en: [
        'Highway engineering: new corridors, upgrading, and pavement rehabilitation',
        'Urban expressways and high-capacity metropolitan radial arteries',
        'Motorway corridors, grade-separated interchanges, and toll plazas',
        'Road safety audits, signage, markings, and safety barrier design',
      ],
      ar: [
        'دراسات الطرقات: مشاريع جديدة، تحديث وإعادة تأهيل طبقات السير',
        'دراسات المحاور الحضرية السريعة ذات الكثافة المرورية العالية',
        'دراسات الطرقات السيارة والمحولات متعددة المستويات ومحطات الاستخلاص',
        'التدقيق في السلامة المرورية والتشوير وتجهيزات الحماية',
      ],
    },
    deliverables: {
      fr: [
        'Études de trafic et dossiers APS / APD',
        'Plans géométriques (tracé en plan, profil en long, profils en travers types)',
        'Notes de calcul de structure de chaussée et drainage longitudinal',
        'Dossier de Consultation des Entreprises (DCE), métrés et bordereaux des prix',
      ],
      en: [
        'Traffic studies and preliminary/detailed designs (APS/APD)',
        'Geometric alignment plans, longitudinal profiles, and typical cross-sections',
        'Pavement design notes and longitudinal drainage calculations',
        'Complete tender dossier (DCE), bills of quantities, and cost estimates',
      ],
      ar: [
        'دراسات حركة المرور وملفات الدراسات الأولية والتفصيلية',
        'المخططات الهندسية للمسار والمقاطع الطولية والعرضية',
        'مذكرات حساب هيكل الطريق وتصريف المياه',
        'ملف طلب العروض (DCE)، الجداول الكمية والتقديرات المالية',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['AutoCAD Civil 3D', 'Covadis', 'Mensura Genius', 'Alizé-LCPC'],
    faqs: [
      {
        question: {
          fr: 'Intervenez-vous à la fois sur les projets autoroutiers neufs et sur la réhabilitation ?',
          en: 'Do you handle both new motorway projects and existing road rehabilitation?',
          ar: 'هل تتدخلون في مشاريع الطرقات الجديدة وإعادة تأهيل الطرقات القائمة معاً؟',
        },
        answer: {
          fr: 'Oui. Nous accompagnons les maîtres d’ouvrage aussi bien sur l’ouverture de nouveaux corridors autoroutiers que sur l’auscultation, le renforcement de chaussées et la mise à 2×2 voies sous exploitation.',
          en: 'Yes. We support public authorities on greenfield motorway alignments as well as pavement deflection diagnostics, strengthening, and widening under live traffic.',
          ar: 'نعم، نواكب أصحاب المشاريع في فتح المسارات الجديدة كما في تشخيص وتقوية الطرقات القائمة ومضاعفتها.',
        },
      },
      {
        question: {
          fr: 'Comment intégrez-vous le drainage hydraulique dans vos études routières ?',
          en: 'How is hydraulic drainage integrated into your highway designs?',
          ar: 'كيف يتم إدماج التصريف المائي ضمن دراسات الطرقات؟',
        },
        answer: {
          fr: 'Chaque tracé routier fait l’objet d’une étude hydrologique des bassins versants traversés afin de dimensionner les dalots, buses, fossés et ouvrages de franchissement pour des crues de référence adaptées.',
          en: 'Every corridor undergoes a watershed hydrological study to size culverts, side ditches, and cross-drainage structures against climate-resilient return-period floods.',
          ar: 'تخضع كل دراسة طرقية لتحليل هيدرولوجي للأحواض المائية لضبط أبعاد المنشآت المائية وقنوات التصريف.',
        },
      },
      {
        question: {
          fr: 'Rédigez-vous les dossiers d’appel d’offres conformes aux procédures des bailleurs ?',
          en: 'Do you prepare tender documents compliant with international lender procedures?',
          ar: 'هل تعدّون ملفات طلب العروض وفق إجراءات الممولين الدوليين؟',
        },
        answer: {
          fr: 'Oui, nos DCE sont structurés selon les directives nationales et celles des bailleurs (BAD, BEI, KfW, AFD, BOAD, FADES, BADEA).',
          en: 'Yes, our tender documents comply with national procurement rules and multilateral lender guidelines (AfDB, EIB, KfW, AFD, BOAD, AFESD, BADEA).',
          ar: 'نعم، يتم إعداد ملفات طلب العروض وفق التراتيب الوطنية ومعايير الممولين الدوليين.',
        },
      },
    ],
    keywords: {
      fr: ['bureau d’études routes Tunisie', 'étude autoroute', 'voie rapide urbaine'],
      en: ['road design consultancy Tunisia', 'highway engineering Africa'],
      ar: ['مكتب دراسات طرقات تونس', 'الطرقات السيارة'],
    },
  },
  {
    slug: 'ouvrages-d-art',
    family: 'transport',
    iconName: 'Landmark',
    featuredOnHome: true,
    image: '/images/visuals/bridges-viaduct.jpg',
    title: {
      fr: "Ouvrages d'art",
      en: 'Bridges & structures',
      ar: 'المنشآت الفنية والجسور',
    },
    shortDesc: {
      fr: 'Ponts, viaducs, échangeurs, dalots cadres et grands ouvrages hydrauliques routiers.',
      en: 'Bridges, viaducts, interchange flyovers, box culverts, and major hydraulic crossings.',
      ar: 'الجسور، القناطر، المحولات، المنشآت المائية الكبرى وهياكل العبور.',
    },
    tagline: {
      fr: 'Ponts routiers et ferroviaires, viaducs, échangeurs et ouvrages hydrauliques',
      en: 'Highway and rail bridges, viaducts, flyovers, and hydraulic crossing structures',
      ar: 'الجسور الطرقية والحديدية، المحولات والمنشآت الفنية الكبرى',
    },
    intro: {
      fr: 'Nous concevons et vérifions les ouvrages d’art routiers, ferroviaires et hydrauliques : ponts à poutres, dalles précontraintes, viaducs multi-travées, passages supérieurs/inférieurs et grands ouvrages de franchissement d’oueds.',
      en: 'We design and verify road, rail, and hydraulic civil structures: girder bridges, prestressed slabs, multi-span viaducts, grade-separated crossings, and major river bridges.',
      ar: 'نصمم وندقق المنشآت الفنية الطرقية والحديدية والمائية بما في ذلك الجسور الخرسانية مسبقة الإجهاد، المحولات وممرات الأودية الكبرى.',
    },
    activities: {
      fr: [
        'Études des ouvrages d’art routiers, autoroutiers et ferroviaires',
        'Ouvrages hydrauliques de franchissement (grands dalots, ponts sur oueds)',
        'Calculs sismiques, fondations profondes (pieux, barrettes) et soutènements',
        'Inspection détaillée, diagnostic pathologique et confortement d’ouvrages existants',
      ],
      en: [
        'Road, motorway, and railway bridge engineering',
        'Major hydraulic crossing structures and flood-resilient river bridges',
        'Seismic analysis, deep foundations (piles, caissons), and retaining walls',
        'Structural inspections, pathology diagnostics, and strengthening design',
      ],
      ar: [
        'دراسات المنشآت الفنية الطرقية والحديدية',
        'منشآت عبور الأودية والفيضانات الكبرى',
        'الحساب الزلزالي والأساسات العميقة والجدران الساندة',
        'تشخيص وتقوية الجسور والمنشآت القائمة',
      ],
    },
    deliverables: {
      fr: [
        'Dossiers préliminaires d’ouvrage d’art (POA) avec comparaison technico-économique',
        'Notes de calcul complètes aux Eurocodes / normes en vigueur',
        'Plans de coffrage, ferraillage, précontrainte et appareils d’appui',
        'Cahiers des clauses techniques particulières (CCTP) et suivi de réalisation',
      ],
      en: [
        'Preliminary bridge option studies with technical-economic comparison',
        'Full structural calculation reports to Eurocodes and applicable standards',
        'Formwork, reinforcement, prestressing, and bearing layout drawings',
        'Technical specifications and construction supervision',
      ],
      ar: [
        'الدراسات الأولية للمنشآت الفنية ومقارنة البدائل',
        'مذكرات الحساب الإنشائي وفق المعايير المعتمدة',
        'مخططات القولبة، التسليح، الشد المسبق والارتكازات',
        'كراسات الشروط الفنية الخاصة ومتابعة الإنجاز',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['CSI Bridge / SAP2000', 'Autodesk Robot', 'Plaxis 2D/3D', 'AutoCAD Civil 3D'],
    faqs: [
      {
        question: {
          fr: 'Quels types de tabliers dimensionnez-vous ?',
          en: 'What bridge deck typologies do you engineer?',
          ar: 'ما هي أنواع الجسور التي تقومون بدراستها؟',
        },
        answer: {
          fr: 'Ponts dalles en béton armé ou précontraint, tabliers à poutres préfabriquées précontraintes par post-tension (VIPP/PRAD), caissons et ouvrages mixtes acier-béton.',
          en: 'Reinforced and prestressed concrete slab bridges, precast post-tensioned girder decks, box girders, and composite steel-concrete bridges.',
          ar: 'الجسور البلاطية المسلحة أو مسبقة الإجهاد، جسور العوارض مسبقة الصنع، والمنشآت المختلطة فولاذ-خرسانة.',
        },
      },
      {
        question: {
          fr: 'Réalisez-vous le contrôle des plans d’exécution des entreprises (visa) ?',
          en: 'Do you perform contractor shop drawing review and approval?',
          ar: 'هل تؤمنون المصادقة على مخططات التنفيذ (Visa)؟',
        },
        answer: {
          fr: 'Oui, lors des missions de suivi et de contrôle, nos ingénieurs structures vérifient l’ensemble des notes de calcul et plans de ferraillage fournis par les entreprises.',
          en: 'Yes, during supervision mandates our structural specialists review and approve all contractor calculation notes and shop drawings.',
          ar: 'نعم، يتولى مهندسو الهياكل لدينا مراجعة والمصادقة على كافة مخططات التنفيذ ومذكرات الحساب المقدمة من المقاولات.',
        },
      },
      {
        question: {
          fr: 'Prenez-vous en compte l’affouillement et le risque sismique ?',
          en: 'Do you account for scour and seismic loading?',
          ar: 'هل تشمل الدراسات مخاطر الانجراف المائي والزلازل؟',
        },
        answer: {
          fr: 'Systématiquement : couplage hydraulique-géotechnique pour le calcul des profondeurs d’affouillement et modélisation dynamique modale selon les zonages sismiques.',
          en: 'Always: coupled hydraulic-geotechnical scour depth assessment and modal dynamic seismic modeling per regional seismic codes.',
          ar: 'بشكل منهجي، عبر دراسة الانجراف الهيدروليكي للأساسات والنمذجة الزلزالية الديناميكية.',
        },
      },
    ],
    keywords: {
      fr: ['étude ouvrage d’art Tunisie', 'conception pont viaduc', 'calcul structure pont'],
      en: ['bridge design consultancy', 'viaduct structural engineering'],
      ar: ['دراسات الجسور والمنشآت الفنية', 'هندسة القناطر'],
    },
  },
  {
    slug: 'aeroports',
    family: 'transport',
    iconName: 'Plane',
    featuredOnHome: true,
    image: '/images/visuals/airports-ports.jpg',
    title: {
      fr: 'Infrastructures aéroportuaires',
      en: 'Airport infrastructure',
      ar: 'البنية التحتية للمطارات',
    },
    shortDesc: {
      fr: 'Études d’aménagement des pistes d’envol, voies de circulation, aires de stationnement et drainage.',
      en: 'Runway design, taxiways, aircraft aprons, pavement strengthening, and airfield drainage studies.',
      ar: 'دراسات تهيئة مدارج الطائرات، مسالك التنقل، ساحات التوقف وتصريف المياه.',
    },
    tagline: {
      fr: 'Pistes d’envol, taxiways, aires de trafic et chaussées aéronautiques',
      en: 'Runways, taxiways, aprons, and heavy-duty airfield pavements',
      ar: 'مدارج الهبوط والإقلاع، مسالك الطائرات وساحات الوقوف',
    },
    intro: {
      fr: 'BEST Conseils accompagne les autorités aéroportuaires dans les études d’aménagement, d’extension et de réhabilitation des chaussées aéronautiques (pistes d’envol, taxiways, parkings avions) dans le strict respect des normes OACI.',
      en: 'BEST Conseils supports aviation authorities on design, expansion, and rehabilitation of airside infrastructure (runways, taxiways, aprons) in full compliance with ICAO standards.',
      ar: 'يواكب مكتبنا مشاريع تهيئة وتوسعة وإعادة تأهيل المدارج وساحات وقوف الطائرات وفق معايير المنظمة الدولية للطيران المدني (OACI).',
    },
    activities: {
      fr: [
        'Études d’aménagement et de renforcement des pistes d’envol (PCN/ACN)',
        'Géométrie aéronautique des taxiways, raquettes de retournement et aires de stationnement',
        'Assainissement pluvial des plateformes aéroportuaires et génie civil du balisage',
        'Assistance technique et contrôle des travaux en milieu aéroportuaire exploité',
      ],
      en: [
        'Runway design, geometric layout, and PCN/ACN pavement strengthening',
        'Taxiways, turn pads, and commercial/cargo aircraft apron engineering',
        'Airfield stormwater drainage and civil works for aeronautical ground lighting',
        'Technical assistance and night-window supervision on live airfields',
      ],
      ar: [
        'دراسات تهيئة وتقوية مدارج الطائرات (PCN/ACN)',
        'الهندسة الجوية لمسالك الدوران وساحات التوقف',
        'شبكات تصريف مياه الأمطار والأشغال المدنية للإنارة الملاحية',
        'المساعدة الفنية ومراقبة الأشغال بالمطارات المستغلة',
      ],
    },
    deliverables: {
      fr: [
        'Schémas directeurs et études APS / APD airside',
        'Notes de dimensionnement des chaussées aéronautiques (FAARFIELD / méthode rationnelle)',
        'Plans de phasage des travaux sous contrainte d’exploitation',
        'Dossiers d’appel d’offres et rapports de contrôle qualité des enrobés spéciaux',
      ],
      en: [
        'Airside master plans and APS/APD engineering dossiers',
        'Airfield pavement thickness design reports (FAARFIELD / mechanistic)',
        'Operational phasing plans minimizing runway closure windows',
        'Tender dossiers and specialized asphalt/concrete QA reports',
      ],
      ar: [
        'المخططات التوجيهية والدراسات الأولية والتفصيلية',
        'مذكرات حساب طبقات رصف المدارج',
        'مخططات جدولة الأشغال دون تعطيل حركة الطيران',
        'ملفات طلب العروض وتقارير مراقبة جودة الإسفلت',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['AutoCAD Civil 3D', 'FAARFIELD', 'HEC-RAS', 'Primavera P6'],
    faqs: [
      {
        question: {
          fr: 'Comment gérez-vous les contraintes d’exploitation lors des réhabilitations de pistes ?',
          en: 'How do you manage operational constraints during runway rehabilitation?',
          ar: 'كيف تتم إدارة إكراهات الاستغلال أثناء أشغال صيانة المدارج؟',
        },
        answer: {
          fr: 'Nous élaborons des plans de phasage précis par fenêtres nocturnes ou tronçons sécurisés afin de maintenir la continuité du trafic aérien.',
          en: 'We design strict night-window and zoned phasing schedules to preserve continuous airport operations.',
          ar: 'نعد مخططات برمجة دقيقة حسب الفترات الليلية والمقاطع المؤمنة لضمان استمرارية الملاحة الجوية.',
        },
      },
      {
        question: {
          fr: 'Traitez-vous également les accès routiers et parkings côté ville ?',
          en: 'Do you also engineer landside road access and parking areas?',
          ar: 'هل تشمل خدماتكم أيضاً الطرقات المؤدية للمطارات ومآوي السيارات؟',
        },
        answer: {
          fr: 'Oui, nous prenons en charge les VRD, échangeurs d’accès, dépose-minute et parkings de l’ensemble de la plateforme.',
          en: 'Yes, we design landside access interchanges, drop-off zones, utilities, and parking facilities.',
          ar: 'نعم، نؤمن دراسات التهيئة والطرقات الموصلة للمطار والشبكات المختلفة.',
        },
      },
      {
        question: {
          fr: 'Vos études respectent-elles les annexes OACI ?',
          en: 'Do your studies comply with ICAO Annexes?',
          ar: 'هل تحترم دراساتكم ملاحق منظمة الطيران المدني الدولي OACI؟',
        },
        answer: {
          fr: 'Toutes les géométries de bandes de piste, dégagements d’obstacles et pentes respectent les exigences de l’Annexe 14 de l’OACI.',
          en: 'All runway strips, obstacle limitation surfaces, and grading slopes comply with ICAO Annex 14.',
          ar: 'تلتزم كافة التصاميم الهندسية للمدارج والانحدارات بمتطلبات الملحق 14 لمنظمة OACI.',
        },
      },
    ],
    keywords: {
      fr: ['étude aéroportuaire', 'piste d’envol', 'infrastructure aéroport Tunisie'],
      en: ['airport runway engineering', 'airfield pavement design'],
      ar: ['دراسات المطارات', 'تهيئة مدارج الطائرات'],
    },
  },
  {
    slug: 'ports',
    family: 'transport',
    iconName: 'Anchor',
    featuredOnHome: true,
    image: '/images/visuals/airports-ports.jpg',
    title: {
      fr: 'Infrastructures portuaires',
      en: 'Port & maritime infrastructure',
      ar: 'البنية التحتية للموانئ',
    },
    shortDesc: {
      fr: 'Études d’aménagement et d’extension de quais, digues, terre-pleins logistiques et réseaux portuaires.',
      en: 'Design and expansion of port quays, breakwaters, container yards, and maritime utilities.',
      ar: 'دراسات تهيئة وتوسعة الأرصفة المينائية، الحواجز البحرية، المسطحات اللوجستية والشبكات.',
    },
    tagline: {
      fr: 'Quais commerciaux, ports de pêche, terre-pleins et ouvrages maritimes',
      en: 'Commercial quays, fishing ports, logistics yards, and coastal structures',
      ar: 'الأرصفة التجارية، موانئ الصيد البحري والمنشآت البحرية',
    },
    intro: {
      fr: 'BEST Conseils intervient dans les études d’aménagement, de modernisation et de suivi des infrastructures portuaires : quais en caissons ou pieux, terre-pleins à conteneurs, digues de protection et VRD portuaires.',
      en: 'BEST Conseils delivers planning, design, and supervision for port infrastructure including deepwater quays, container terminals, breakwaters, and port logistics utilities.',
      ar: 'يتدخل مكتب BEST Conseils في دراسات تهيئة وتحديث ومتابعة الأشغال بالموانئ التجارية وموانئ الصيد والأرصفة والمسطحات اللوجستية.',
    },
    activities: {
      fr: [
        'Études d’aménagement et d’extension de quais de commerce, Ro-Ro et pêche',
        'Dimensionnement des dalles lourdes pour grues, portiques et terre-pleins',
        'Ouvrages de protection côtière, digues et confortement d’appontements',
        'Réseaux portuaires (eau, incendie, drainage, énergie) et suivi de chantier maritime',
      ],
      en: [
        'Design and expansion of commercial, Ro-Ro, and fishing port quays',
        'Heavy-duty pavements for gantry cranes, reach stackers, and yards',
        'Coastal protection breakwaters and berth rehabilitation',
        'Port utilities (water, firefighting, drainage) and marine works supervision',
      ],
      ar: [
        'دراسات تهيئة وتوسعة الأرصفة التجارية وموانئ الصيد',
        'حساب البلاطات الثقيلة للرافعات والمسطحات اللوجستية',
        'حواجز الأمواج وحماية المنشآت البحرية',
        'شبكات الموانئ ومتابعة الأشغال البحرية',
      ],
    },
    deliverables: {
      fr: [
        'Études d’avant-projet et modélisation structurelle des quais',
        'Plans d’aménagement des terre-pleins et réseaux divers',
        'Dossiers de consultation (DCE) et analyse des offres',
        'Contrôle d’exécution et réception des ouvrages maritimes',
      ],
      en: [
        'Preliminary engineering and structural modeling of quay walls',
        'Terminal yard layout and utilities execution drawings',
        'Tender documents and technical bid evaluations',
        'Marine works QA/QC and commissioning support',
      ],
      ar: [
        'الدراسات الأولية ونمذجة هياكل الأرصفة',
        'مخططات تهيئة المسطحات والشبكات',
        'ملفات طلب العروض وتحليل العروض الفنية',
        'مراقبة التنفيذ واستلام المنشآت البحرية',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Plaxis 2D/3D', 'SAP2000', 'AutoCAD Civil 3D', 'Primavera P6'],
    faqs: [
      {
        question: {
          fr: 'Travaillez-vous sur la réhabilitation des quais anciens ?',
          en: 'Do you handle rehabilitation of aging port quays?',
          ar: 'هل تنجزون دراسات إعادة تأهيل الأرصفة القديمة؟',
        },
        answer: {
          fr: 'Oui, nous réalisons le diagnostic structurel, l’analyse de durabilité en milieu marin agressif et les projets de confortement et de renforcement de capacité portante.',
          en: 'Yes, we conduct structural condition audits in marine environments and design berth strengthening and capacity upgrades.',
          ar: 'نعم، ننجز التشخيص الإنشائي في الوسط البحري ودراسات التقوية والرفع من طاقة التحمل.',
        },
      },
      {
        question: {
          fr: 'Prenez-vous en compte les charges exceptionnelles de manutention ?',
          en: 'Do you design for heavy port handling equipment loads?',
          ar: 'هل تشمل الدراسات الأحمال الثقيلة لمعدات الشحن المينائية؟',
        },
        answer: {
          fr: 'Nos modèles intègrent les charges de portiques sur rails, grues mobiles portuaires, chariots cavaliers et conteneurs gerbés.',
          en: 'Our models account for rail-mounted gantry cranes, mobile harbor cranes, reach stackers, and multi-tier container stacks.',
          ar: 'تدمج حساباتنا أحمال الرافعات المينائية الثقيلة وحاويات الشحن المتعددة الطوابق.',
        },
      },
      {
        question: {
          fr: 'Assurez-vous le volet environnemental des projets portuaires ?',
          en: 'Do you cover environmental studies for port projects?',
          ar: 'هل تغطون الجانب البيئي للمشاريع المينائية؟',
        },
        answer: {
          fr: 'Oui, nos équipes environnementales réalisent les EIES relatives aux dragages, à la gestion des sédiments et à la qualité des eaux portuaires.',
          en: 'Yes, our environmental team conducts ESIAs covering dredging, sediment management, and harbor water quality.',
          ar: 'نعم، ينجز فريقنا البيئي دراسات الأثر البيئي الخاصة بأشغال الجرف وحماية الوسط البحري.',
        },
      },
    ],
    keywords: {
      fr: ['étude portuaire Tunisie', 'infrastructure maritime', 'quai portuaire'],
      en: ['port engineering consultancy', 'maritime quay design'],
      ar: ['دراسات الموانئ', 'البنية التحتية البحرية'],
    },
  },
  {
    slug: 'chemins-de-fer',
    family: 'transport',
    iconName: 'TrainFront',
    featuredOnHome: true,
    image: '/images/visuals/rail-urban-vrd.jpg',
    title: {
      fr: 'Chemins de fer',
      en: 'Railways & urban transit',
      ar: 'السكك الحديدية والنقل الحضري',
    },
    shortDesc: {
      fr: 'Études d’infrastructures ferroviaires, réseaux rapides urbains (RFR), métro léger et ouvrages de croisement.',
      en: 'Railway track geometry, rapid urban rail (RFR), light rail transit, and grade-separated rail crossings.',
      ar: 'دراسات البنية التحتية للسكك الحديدية، الشبكة السريعة، المترو الخفيف وممرات التقاطع.',
    },
    tagline: {
      fr: 'Lignes ferroviaires nationales, RFR, tramways et suppression de passages à niveau',
      en: 'Mainline railways, suburban rapid transit, light rail, and grade separations',
      ar: 'الخطوط الحديدية الوطنية، الشبكة السريعة، المترو وإزالة التقاطعات',
    },
    intro: {
      fr: 'BEST Conseils met son expertise au service des réseaux ferroviaires nationaux et urbains : géométrie de voie, plateforme et assainissement ferroviaire, ouvrages d’art de croisement rail-route, gares et suivi de travaux.',
      en: 'BEST Conseils supports national and urban railway authorities on track alignment, rail earthworks and drainage, rail-over-road bridges, station civil works, and construction supervision.',
      ar: 'يضع مكتبنا خبرته في خدمة مشاريع السكك الحديدية والنقل الحضري الموجه من تصميم المسارات، السطح الحديدي، منشآت التقاطع ومحطات المسافرين إلى متابعة الأشغال.',
    },
    activities: {
      fr: [
        'Études d’aménagement et de modernisation des infrastructures ferroviaires',
        'Insertion urbaine de lignes de métro léger et réseau ferroviaire rapide (RFR)',
        'Suppression de passages à niveau par ponts-rails et trémies routières',
        'Suivi et contrôle des travaux de plateforme, génie civil et VRD de gares',
      ],
      en: [
        'Railway alignment design, track bed engineering, and network modernization',
        'Urban insertion of light rail and rapid suburban transit corridors',
        'Level-crossing elimination via rail underpasses and highway overpasses',
        'Supervision of trackbed earthworks, stations, and rail civil structures',
      ],
      ar: [
        'دراسات تهيئة وتحديث البنية التحتية للسكك الحديدية',
        'الإدماج الحضري لخطوط المترو الخفيف والشبكة الحديدية السريعة',
        'إلغاء التقاطعات السطحية عبر الجسور والأنفاق',
        'مراقبة أشغال الهندسة المدنية للمحطات والمنشآت الحديدية',
      ],
    },
    deliverables: {
      fr: [
        'Tracés ferroviaires, profils en long et gabarits d’implantation',
        'Dossiers d’ouvrages d’art ferroviaires et déviation des réseaux concessionnaires',
        'Dossiers d’appel d’offres et plannings de coupures de voie',
        'Rapports de suivi technique et réception des plateformes',
      ],
      en: [
        'Track geometry alignments, vertical profiles, and clearance envelopes',
        'Rail bridge designs and utility relocation packages',
        'Tender documents and track-possession phasing schedules',
        'Construction monitoring reports and formation handover',
      ],
      ar: [
        'مسارات السكك الحديدية والمقاطع الطولية ومقاييس الخلوص',
        'ملفات المنشآت الفنية وتحويل الشبكات',
        'ملفات طلب العروض وجدولة الفترات التنفيذية',
        'تقارير المتابعة الفنية واستلام الأشغال',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['AutoCAD Civil 3D', 'Covadis', 'CSI Bridge', 'Primavera P6'],
    faqs: [
      {
        question: {
          fr: 'Intervenez-vous sur la déviation des réseaux urbains lors de projets tram/RFR ?',
          en: 'Do you manage urban utility diversions for light rail and RFR corridors?',
          ar: 'هل تشمل دراساتكم تحويل الشبكات الحضرية في مشاريع المترو والشبكة السريعة؟',
        },
        answer: {
          fr: 'Oui, nous réalisons l’inventaire, la coordination avec les concessionnaires (eau, assainissement, énergie, télécoms) et les plans de dévoiement complets.',
          en: 'Yes, we survey existing utilities, coordinate with all utility operators, and produce complete diversion execution designs.',
          ar: 'نعم، ننجز جرد الشبكات القائمة والتنسيق مع جميع المتدخلين وإعداد مخططات التحويل الكاملة.',
        },
      },
      {
        question: {
          fr: 'Concevez-vous des ponts supportant des charges ferroviaires UIC ?',
          en: 'Do you design bridges for UIC railway traffic loads?',
          ar: 'هل تصممون الجسور الحاملة لأحمال القطارات وفق معايير UIC؟',
        },
        answer: {
          fr: 'Oui, nos ingénieurs structures dimensionnent les ouvrages selon les convois UIC et Eurocode 1 Partie 2, y compris les effets dynamiques.',
          en: 'Yes, our structural engineers design rail bridges to UIC load models and Eurocode 1 Part 2 including dynamic amplification.',
          ar: 'نعم، يعتمد مهندسونا نماذج الأحمال الحديدية UIC ومعايير Eurocode مع حساب الأثر الديناميكي.',
        },
      },
      {
        question: {
          fr: 'Assurez-vous le suivi de chantier en zone urbaine dense ?',
          en: 'Do you provide construction supervision in dense urban areas?',
          ar: 'هل تؤمنون متابعة الأشغال داخل المناطق الحضرية الكثيفة؟',
        },
        answer: {
          fr: 'Oui, avec gestion de la circulation provisoire, coordination riverains et contrôle rigoureux de la sécurité de chantier.',
          en: 'Yes, including temporary traffic management, stakeholder coordination, and strict site safety control.',
          ar: 'نعم، مع تنظيم حركة المرور الوقتية والتنسيق الميداني ومراقبة السلامة المهنية.',
        },
      },
    ],
    keywords: {
      fr: ['ingénierie ferroviaire Tunisie', 'RFR', 'métro léger'],
      en: ['railway engineering Tunisia', 'urban rail consultancy'],
      ar: ['هندسة السكك الحديدية', 'النقل الحديدي السريع'],
    },
  },
  {
    slug: 'hydrologie-et-hydraulique',
    family: 'eau-environnement',
    iconName: 'Droplets',
    featuredOnHome: true,
    image: '/images/visuals/water-hydraulics.jpg',
    title: {
      fr: 'Hydrologie et hydraulique',
      en: 'Hydrology & hydraulics',
      ar: 'الهيدرولوجيا والهيدروليك',
    },
    shortDesc: {
      fr: 'Modélisation des crues, protection des villes contre les inondations, assainissement pluvial et ouvrages hydrauliques.',
      en: 'Flood modeling, urban flood protection, stormwater drainage, and hydraulic structures design.',
      ar: 'نمذجة الفيضانات، حماية المدن، شبكات تصريف مياه الأمطار والمنشآت الهيدروليكية.',
    },
    tagline: {
      fr: 'Maîtrise des eaux pluviales, protection contre les crues et réseaux hydrauliques',
      en: 'Stormwater management, flood resilience, and hydraulic network engineering',
      ar: 'التحكم في مياه الأمطار، الحماية من الفيضانات والشبكات الهيدروليكية',
    },
    intro: {
      fr: 'Face aux enjeux climatiques croissants, BEST Conseils réalise les études hydrologiques et hydrauliques indispensables à la protection des territoires, des infrastructures de transport et des zones urbaines.',
      en: 'Addressing growing climate risks, BEST Conseils delivers hydrological and hydraulic studies vital to protecting cities, transport corridors, and agricultural basins.',
      ar: 'في ظل التحديات المناخية المتزايدة، ينجز مكتبنا الدراسات الهيدرولوجية والهيدروليكية لحماية المدن ومحاور النقل والأحواض من مخاطر الفيضانات.',
    },
    activities: {
      fr: [
        'Délimitation de bassins versants et calcul des débits de crue (T10 à T100)',
        'Modélisation hydraulique 1D/2D d’oueds et cartes de zones inondables',
        'Schémas directeurs d’assainissement pluvial urbain et bassins de rétention',
        'Dimensionnement des réseaux AEP, stations de pompage et ouvrages de protection',
      ],
      en: [
        'Watershed delineation and design flood hydrograph calculation (10 to 100-year events)',
        '1D/2D river hydraulic modeling and flood hazard mapping',
        'Urban stormwater master plans and detention/retention basins',
        'Potable water networks, pumping stations, and flood protection works',
      ],
      ar: [
        'تحديد الأحواض المائية وحساب تدفقات الفيضانات لمختلف فترات الرجوع',
        'النمذجة الهيدروليكية للأودية وخرائط المناطق المهددة بالفيضانات',
        'المخططات التوجيهية لتصريف مياه الأمطار وأحواض التجميع',
        'دراسة شبكات الماء الصالح للشرب ومحطات الضخ ومنشآت الحماية',
      ],
    },
    deliverables: {
      fr: [
        'Rapports hydrologiques et calage de modèles HEC-HMS / HEC-RAS',
        'Plans des collecteurs, canaux de protection, dalots et ouvrages de dissipation',
        'Dossiers techniques d’avant-projet et d’appel d’offres',
        'Contrôle d’exécution des ouvrages hydrauliques et réseaux',
      ],
      en: [
        'Hydrological studies and calibrated HEC-HMS / HEC-RAS models',
        'Storm drains, protection channels, culverts, and energy dissipation structures',
        'Preliminary/detailed engineering and tender dossiers',
        'Construction supervision of hydraulic infrastructure',
      ],
      ar: [
        'تقارير هيدرولوجية ونماذج HEC-HMS / HEC-RAS معايرة',
        'مخططات القنوات المجمعة ومنشآت الحماية وتهدئة الطاقة',
        'ملفات الدراسات التفصيلية وطلب العروض',
        'مراقبة تنفيذ المنشآت والشبكات المائية',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['HEC-RAS', 'HEC-HMS', 'EPA SWMM', 'EPANET', 'QGIS'],
    faqs: [
      {
        question: {
          fr: 'Réalisez-vous des schémas directeurs de protection contre les inondations ?',
          en: 'Do you prepare municipal flood protection master plans?',
          ar: 'هل تنجزون مخططات توجيهية لحماية المدن من الفيضانات؟',
        },
        answer: {
          fr: 'Oui, nous modélisons l’écoulement en 2D sur MNT haute résolution pour localiser les points critiques et dimensionner digues, canaux et bassins tampons.',
          en: 'Yes, we run 2D overland flood modeling on high-resolution DEMs to pinpoint bottlenecks and size levees, channels, and retention basins.',
          ar: 'نعم، نعتمد النمذجة ثنائية الأبعاد لتحديد نقاط الخطر وضبط أبعاد قنوات الحماية وأحواض التخزين.',
        },
      },
      {
        question: {
          fr: 'Utilisez-vous des données SIG et satellitaires ?',
          en: 'Do you leverage GIS and satellite terrain data?',
          ar: 'هل تستعملون نظم المعلومات الجغرافية والمعطيات الفضائية؟',
        },
        answer: {
          fr: 'Oui, nous couplons levés topographiques de précision, SIG (QGIS/ArcGIS) et séries pluviométriques régionales.',
          en: 'Yes, we combine precision field surveys, GIS layers (QGIS/ArcGIS), and regional rainfall time series.',
          ar: 'نعم، ندمج المسوحات الطبوغرافية الدقيقة مع نظم المعلومات الجغرافية والسلاسل المطرية.',
        },
      },
      {
        question: {
          fr: 'Dimensionnez-vous également les réseaux d’eau potable et d’assainissement ?',
          en: 'Do you also size potable water and wastewater networks?',
          ar: 'هل تشمل دراساتكم شبكات الماء الصالح للشرب والتطهير؟',
        },
        answer: {
          fr: 'Oui, sous EPANET et SWMM pour les zones urbaines, lotissements, zones industrielles et projets ruraux.',
          en: 'Yes, using EPANET and SWMM for urban developments, industrial parks, and rural water supply schemes.',
          ar: 'نعم، باستعمال برمجيات EPANET وSWMM للمناطق الحضرية والصناعية والريفية.',
        },
      },
    ],
    keywords: {
      fr: ['étude hydraulique Tunisie', 'modélisation hydrologique', 'protection inondation'],
      en: ['hydraulic engineering Tunisia', 'flood modeling consultancy'],
      ar: ['دراسات هيدروليكية تونس', 'الحماية من الفيضانات'],
    },
  },
  {
    slug: 'etudes-environnementales',
    family: 'eau-environnement',
    iconName: 'Leaf',
    featuredOnHome: false,
    image: '/images/visuals/water-hydraulics.jpg',
    title: {
      fr: 'Études environnementales',
      en: 'Environmental studies (ESIA)',
      ar: 'الدراسات البيئية والاجتماعية',
    },
    shortDesc: {
      fr: 'Études d’impact environnemental et social (EIES), PGES et conformité aux normes des bailleurs internationaux.',
      en: 'Environmental and Social Impact Assessments (ESIA), ESMPs, and multilateral lender safeguard compliance.',
      ar: 'دراسات الأثر البيئي والاجتماعي، خطط الإدارة البيئية ومطابقة معايير الممولين الدوليين.',
    },
    tagline: {
      fr: 'EIES, plans de gestion environnementale et sociale et concertation publique',
      en: 'ESIA, environmental & social management plans, and stakeholder consultation',
      ar: 'دراسات الأثر البيئي والاجتماعي والمطابقة مع المعايير الدولية',
    },
    intro: {
      fr: 'Nous intégrons la durabilité environnementale et sociale dès l’amont des projets d’infrastructures afin de garantir leur acceptabilité, leur conformité réglementaire (ANPE) et l’éligibilité aux financements internationaux.',
      en: 'We embed environmental and social sustainability from project inception to ensure regulatory clearance and compliance with multilateral bank safeguard frameworks.',
      ar: 'ندمج البعد البيئي والاجتماعي منذ مراحل الدراسة الأولى لضمان مطابقة المشاريع للتراتيب الوطنية ومتطلبات هيئات التمويل الدولية.',
    },
    activities: {
      fr: [
        'Études d’Impact sur l’Environnement et le Social (EIES / ÉIE)',
        'Plans de Gestion Environnementale et Sociale (PGES) et suivi en phase chantier',
        'Plans d’Action de Réinstallation (PAR) et consultations des parties prenantes',
        'Audits environnementaux et mesures d’adaptation au changement climatique',
      ],
      en: [
        'Environmental and Social Impact Assessments (ESIA)',
        'Environmental & Social Management Plans (ESMP) and site compliance monitoring',
        'Resettlement Action Plans (RAP) and public stakeholder consultations',
        'Environmental audits and climate-resilience screening',
      ],
      ar: [
        'دراسات الأثر البيئي والاجتماعي (EIES)',
        'مخططات الإدارة البيئية والاجتماعية (PGES) ومراقبتها بالورش',
        'خطط إعادة التوطين والاستشارات العمومية',
        'التدقيق البيئي وإجراءات التكيف المناخي',
      ],
    },
    deliverables: {
      fr: [
        'Rapports EIES complets et résumés non techniques multilingues',
        'Matrices d’atténuation des impacts et budgets PGES intégrés aux DCE',
        'Cadres de suivi environnemental et social de chantier',
      ],
      en: [
        'Full ESIA reports and multilingual non-technical summaries',
        'Impact mitigation matrices and ESMP budgets integrated into tender documents',
        'Construction-phase environmental and social monitoring frameworks',
      ],
      ar: [
        'تقارير الأثر البيئي والاجتماعي والملخصات غير التقنية',
        'مصفوفات التخفيف وميزانيات المخطط البيئي ضمن ملفات طلب العروض',
        'منظومات المتابعة البيئية والاجتماعية خلال الأشغال',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['QGIS / ArcGIS', 'Matrices EIES', 'Standards SFI / BAD / BEI'],
    faqs: [
      {
        question: {
          fr: 'Vos EIES répondent-elles aux sauvegardes de la BAD, BEI, KfW et AFD ?',
          en: 'Do your ESIAs meet AfDB, EIB, KfW, and AFD safeguard standards?',
          ar: 'هل تستجيب دراساتكم لمعايير البنك الإفريقي للتنمية والبنك الأوروبي للاستثمار؟',
        },
        answer: {
          fr: 'Oui, nous appliquons les systèmes de sauvegardes intégrées des principaux bailleurs internationaux en complément de la législation nationale.',
          en: 'Yes, we align deliverables with multilateral lender integrated safeguard systems alongside national environmental law.',
          ar: 'نعم، نطبق منظومات الحماية البيئية والاجتماعية المعتمدة لدى الممولين الدوليين إلى جانب التشريع الوطني.',
        },
      },
      {
        question: {
          fr: 'Assurez-vous le suivi du PGES pendant les travaux ?',
          en: 'Do you monitor ESMP implementation during construction?',
          ar: 'هل تتابعون تنفيذ المخطط البيئي خلال فترة الأشغال؟',
        },
        answer: {
          fr: 'Oui, nos missions de contrôle incluent un expert HSE/Environnement qui vérifie la gestion des déchets, nuisances, sécurité et remise en état des emprunts.',
          en: 'Yes, our supervision teams include HSE/Environmental specialists auditing waste, dust, safety, and borrow-pit restoration.',
          ar: 'نعم، تضم فرق المراقبة مختصين في البيئة والسلامة لمتابعة الورش واحترام شروط الحماية.',
        },
      },
      {
        question: {
          fr: 'Menez-vous les consultations publiques sur le terrain ?',
          en: 'Do you conduct public consultations in the field?',
          ar: 'هل تنجزون الاستشارات العمومية في الميدان؟',
        },
        answer: {
          fr: 'Oui, en Tunisie comme en Guinée et en Afrique de l’Ouest, en associant collectivités, riverains et services techniques.',
          en: 'Yes, in Tunisia as well as Guinea and West Africa, engaging local municipalities, communities, and technical agencies.',
          ar: 'نعم، في تونس وغينيا وغرب إفريقيا بمشاركة السلطات المحلية والمتساكنين.',
        },
      },
    ],
    keywords: {
      fr: ['étude environnementale EIES', 'PGES infrastructures', 'étude d’impact Tunisie'],
      en: ['ESIA consultancy Tunisia Africa', 'environmental impact infrastructure'],
      ar: ['دراسة الأثر البيئي', 'الإدارة البيئية والاجتماعية'],
    },
  },
  {
    slug: 'etudes-economiques',
    family: 'eau-environnement',
    iconName: 'BarChart3',
    featuredOnHome: false,
    image: '/images/visuals/roads-highways.jpg',
    title: {
      fr: 'Études économiques',
      en: 'Economic feasibility studies',
      ar: 'الدراسات الاقتصادية والجدوى',
    },
    shortDesc: {
      fr: 'Évaluation de rentabilité économique et financière (TRI, VAN), modélisation de trafic et analyse coûts-bénéfices.',
      en: 'Economic and financial viability assessments (EIRR, NPV), traffic forecasting, and cost-benefit analysis.',
      ar: 'تقييم الجدوى الاقتصادية والمالية، توقعات المرور وتحليل التكلفة والعائد.',
    },
    tagline: {
      fr: 'Faisabilité économique des projets d’infrastructures et dossiers bailleurs',
      en: 'Infrastructure economic feasibility and multilateral financing dossiers',
      ar: 'الجدوى الاقتصادية لمشاريع البنية التحتية وملفات التمويل',
    },
    intro: {
      fr: 'Nos économistes et ingénieurs transport évaluent la pertinence socio-économique des investissements publics : prévisions de trafic, coûts d’exploitation des véhicules, gains de temps, analyse de sensibilité et montage financier.',
      en: 'Our transport economists and engineers evaluate public investment viability through traffic demand modeling, vehicle operating cost savings, travel-time valuation, and sensitivity analysis.',
      ar: 'يقوم خبراؤنا بتقييم الجدوى الاقتصادية والاجتماعية للاستثمارات العمومية عبر نمذجة الطلب على النقل وحساب المردودية الداخلية والقيمة الحالية الصافية.',
    },
    activities: {
      fr: [
        'Enquêtes de trafic O-D, comptages et modèles de prévision de la demande',
        'Analyses Coûts-Bénéfices (ACB) avec modèle HDM-4 et calcul TRI / VAN',
        'Évaluation multi-critères de variantes de tracés ou d’aménagement',
        'Préparation des notes économiques pour requêtes de financement auprès des bailleurs',
      ],
      en: [
        'Origin-Destination traffic surveys and long-term demand forecasting',
        'Cost-Benefit Analyses (CBA) with HDM-4 modeling, EIRR, and NPV',
        'Multi-criteria comparison of route alignments and phasing options',
        'Economic justification reports for multilateral lender appraisal',
      ],
      ar: [
        'مسوحات وتوقعات حركة المرور والطلب على النقل',
        'تحليل التكلفة والعائد باستخدام نموذج HDM-4 وحساب المردودية',
        'المقارنة متعددة المعايير بين البدائل الهندسية',
        'إعداد الملفات الاقتصادية لطلبات التمويل الدولي',
      ],
    },
    deliverables: {
      fr: [
        'Rapports d’études de trafic et matrices Origine-Destination',
        'Dossiers économiques HDM-4 / ACB avec tests de sensibilité',
        'Tableaux comparatifs des variantes d’investissement',
      ],
      en: [
        'Traffic forecast reports and Origin-Destination matrices',
        'HDM-4 / Cost-Benefit analysis models with sensitivity testing',
        'Investment option comparison matrices',
      ],
      ar: [
        'تقارير حركة المرور ومصفوفات التنقل',
        'ملفات التحليل الاقتصادي HDM-4 واختبارات الحساسية',
        'جداول مقارنة بدائل الاستثمار',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['HDM-4', 'Modèles de trafic', 'Excel avancé / Python'],
    faqs: [
      {
        question: {
          fr: 'Utilisez-vous le modèle HDM-4 pour les projets routiers ?',
          en: 'Do you use the HDM-4 model for highway economic appraisals?',
          ar: 'هل تعتمدون نموذج HDM-4 في التقييم الاقتصادي للطرقات؟',
        },
        answer: {
          fr: 'Oui, HDM-4 est notre outil de référence pour évaluer les stratégies d’entretien, de réhabilitation et de construction neuve.',
          en: 'Yes, HDM-4 is our standard modeling tool for evaluating road maintenance, rehabilitation, and new highway investments.',
          ar: 'نعم، يعد HDM-4 أداة مرجعية لتقييم مشاريع الصيانة والتأهيل والطرقات الجديدة.',
        },
      },
      {
        question: {
          fr: 'Vos études incluent-elles les bénéfices climatiques et sociaux ?',
          en: 'Do your economic studies monetize climate and social benefits?',
          ar: 'هل تدمج الدراسات الاقتصادية الفوائد المناخية والاجتماعية؟',
        },
        answer: {
          fr: 'Oui, nous valorisons les réductions d’émissions CO₂, les gains de sécurité routière et le désenclavement rural.',
          en: 'Yes, we incorporate CO₂ emission reductions, road safety savings, and rural accessibility gains.',
          ar: 'نعم، نحتسب خفض الانبعاثات ومكاسب السلامة المرورية وفك العزلة.',
        },
      },
      {
        question: {
          fr: 'Intervenez-vous en appui lors des missions d’évaluation des bailleurs ?',
          en: 'Do you support clients during lender appraisal missions?',
          ar: 'هل تواكبون أصحاب المشاريع خلال مهام تقييم الممولين؟',
        },
        answer: {
          fr: 'Oui, nous présentons et défendons les hypothèses techniques et économiques face aux experts des institutions financières.',
          en: 'Yes, we present and substantiate technical and economic assumptions directly with multilateral appraisal teams.',
          ar: 'نعم، نساند الحرفاء في عرض وتدعيم الفرضيات التقنية والاقتصادية أمام بعثات التمويل.',
        },
      },
    ],
    keywords: {
      fr: ['étude faisabilité économique infrastructure', 'HDM-4 Tunisie', 'analyse trafic'],
      en: ['transport economic feasibility', 'HDM-4 road appraisal'],
      ar: ['دراسة الجدوى الاقتصادية', 'التحليل الاقتصادي للبنية التحتية'],
    },
  },
  {
    slug: 'amenagement-urbain-et-vrd',
    family: 'amenagement-batiment',
    iconName: 'Building2',
    featuredOnHome: true,
    image: '/images/visuals/rail-urban-vrd.jpg',
    title: {
      fr: 'Aménagement urbain et VRD',
      en: 'Urban development & VRD',
      ar: 'التهيئة الحضرية والشبكات (VRD)',
    },
    shortDesc: {
      fr: 'Voiries et réseaux divers des lotissements, pôles urbains, zones d’activités et réhabilitation de quartiers.',
      en: 'Urban roads and utilities for residential developments, business districts, industrial zones, and neighborhood upgrades.',
      ar: 'الطرقات والشبكات المختلفة للتقسيمات السكنية والمناطق الصناعية وتأهيل الأحياء.',
    },
    tagline: {
      fr: 'Voiries, assainissement, eau potable, éclairage public et aménagement de lotissements',
      en: 'Streets, drainage, water supply, public lighting, and master-planned utilities',
      ar: 'الطرقات الحضرية، التطهير، الماء الصالح للشرب، التنوير العمومي والتهيئة',
    },
    intro: {
      fr: 'BEST Conseils conçoit et supervise les infrastructures de voiries et réseaux divers (VRD) pour les lotissements publics et privés, les zones touristiques et industrielles, ainsi que les programmes de réhabilitation urbaine.',
      en: 'BEST Conseils designs and supervises urban roads and utility networks (VRD) for public and private developments, tourism/industrial estates, and urban upgrading programs.',
      ar: 'يصمم مكتبنا ويشرف على أشغال التهيئة الحضرية والشبكات المختلفة للتقسيمات العقارية والسياحية والصناعية وبرامج تهذيب الأحياء.',
    },
    activities: {
      fr: [
        'Études de voiries urbaines, carrefours, cheminements piétons et stationnements',
        'Réseaux d’assainissement eaux usées et eaux pluviales',
        'Réseaux d’eau potable, défense incendie et réseaux souterrains énergie / télécoms',
        'Réhabilitation des VRD de quartiers existants et coordination concessionnaires',
      ],
      en: [
        'Urban streets, intersections, pedestrian walkways, and parking layouts',
        'Wastewater and stormwater collection systems',
        'Potable water, fire protection, underground power, and telecom ducting',
        'VRD rehabilitation for existing districts and utility operator coordination',
      ],
      ar: [
        'دراسات الطرقات الحضرية والمفترقات وأرصفة المشاة',
        'شبكات الصرف الصحي وتصريف مياه الأمطار',
        'شبكات الماء الصالح للشرب، الإطفاء والإنارة العمومية والاتصالات',
        'إعادة تأهيل الشبكات بالأحياء القائمة والتنسيق مع المصالح المختصة',
      ],
    },
    deliverables: {
      fr: [
        'Plans de masse VRD coordonnés et coupes types de tranchées multi-réseaux',
        'Notes de calcul hydrauliques et dimensionnement des voiries',
        'Dossiers d’approbation auprès des concessionnaires (STEG, SONEDE, ONAS)',
        'DCE, devis estimatifs et contrôle des travaux VRD',
      ],
      en: [
        'Coordinated utility master plans and multi-service trench cross-sections',
        'Hydraulic calculation notes and urban street pavement designs',
        'Approval packages for utility authorities (STEG, SONEDE, ONAS)',
        'Tender documents, cost estimates, and VRD site supervision',
      ],
      ar: [
        'المخططات المنسقة للشبكات والمقاطع النموذجية للخنادق',
        'مذكرات الحساب الهيدروليكي وهندسة الطرقات الحضرية',
        'ملفات المصادقة لدى المصالح الوطنية (STEG، SONEDE، ONAS)',
        'ملفات طلب العروض ومتابعة أشغال التهيئة',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Covadis', 'AutoCAD Civil 3D', 'EPANET', 'EPA SWMM'],
    faqs: [
      {
        question: {
          fr: 'Gérez-vous les autorisations auprès des concessionnaires tunisiens ?',
          en: 'Do you handle technical clearances with Tunisian utility operators?',
          ar: 'هل تواكبون ملفات المصادقة لدى المؤسسات العمومية التونسية؟',
        },
        answer: {
          fr: 'Oui, nous préparons et déposons les dossiers techniques conformément aux référentiels de la SONEDE, de l’ONAS, de la STEG, des opérateurs télécoms et des municipalités.',
          en: 'Yes, we prepare and submit full technical dossiers compliant with SONEDE, ONAS, STEG, telecoms, and municipal requirements.',
          ar: 'نعم، نعد الملفات التقنية وفق مواصفات SONEDE وONAS وSTEG والبلديات.',
        },
      },
      {
        question: {
          fr: 'Intervenez-vous pour les promoteurs privés comme pour les agences foncières ?',
          en: 'Do you work for both private developers and public land agencies?',
          ar: 'هل تعملون مع الباعثين العقاريين الخواص والوكالات العقارية العمومية؟',
        },
        answer: {
          fr: 'Oui, nous accompagnons des agences publiques (AFT, SPLT, collectivités) ainsi que des promoteurs immobiliers, hôteliers et industriels.',
          en: 'Yes, we serve public development agencies (AFT, SPLT, municipalities) as well as private real estate, hospitality, and industrial developers.',
          ar: 'نعم، نعمل مع الوكالات العمومية والبلديات وكذلك مع المستثمرين والبعث العقاري والصناعي.',
        },
      },
      {
        question: {
          fr: 'Réalisez-vous le contrôle et la réception des travaux VRD ?',
          en: 'Do you supervise and inspect VRD construction works?',
          ar: 'هل تؤمنون مراقبة واستلام أشغال التهيئة والشبكات؟',
        },
        answer: {
          fr: 'Oui, jusqu’aux essais d’étanchéité, contrôles de compactage et rédaction des plans de récolement.',
          en: 'Yes, through pressure/leakage testing, compaction QC, and final as-built drawings.',
          ar: 'نعم، إلى غاية اختبارات الضغط والتراص وإعداد مخططات الجرد النهائية.',
        },
      },
    ],
    keywords: {
      fr: ['étude VRD lotissement', 'aménagement urbain Tunisie', 'réseaux divers'],
      en: ['VRD engineering Tunisia', 'urban utilities design'],
      ar: ['دراسات التهيئة الحضرية', 'الشبكات المختلفة VRD'],
    },
  },
  {
    slug: 'routes-rurales',
    family: 'amenagement-batiment',
    iconName: 'MapPin',
    featuredOnHome: false,
    image: '/images/visuals/roads-highways.jpg',
    title: {
      fr: 'Routes rurales & pistes',
      en: 'Rural roads & feeder tracks',
      ar: 'المسالك الريفية والفلاحية',
    },
    shortDesc: {
      fr: 'Désenclavement territorial, pistes agricoles, revêtements économiques et petits ouvrages d’écoulement.',
      en: 'Rural connectivity, agricultural feeder roads, cost-effective pavements, and low-water crossings.',
      ar: 'فك العزلة عن المناطق الريفية، المسالك الفلاحية والمنشآت المائية الصغرى.',
    },
    tagline: {
      fr: 'Désenclavement rural, pistes agricoles et résilience des territoires',
      en: 'Rural accessibility, agricultural tracks, and climate-resilient local roads',
      ar: 'فك العزلة الريفية والمسالك الفلاحية المستدامة',
    },
    intro: {
      fr: 'Les programmes de routes rurales jouent un rôle vital pour l’accès aux services essentiels et le transport des productions agricoles en Tunisie et en Afrique de l’Ouest. BEST Conseils optimise le tracé et le coût au kilomètre tout en garantissant la tenue hydraulique.',
      en: 'Rural road programs are essential for connecting communities to healthcare, education, and markets in Tunisia and West Africa. BEST Conseils optimizes alignment and lifecycle cost while ensuring flood resilience.',
      ar: 'تساهم المسالك الريفية في فك العزلة وتسهيل نقل المنتجات الفلاحية في تونس وإفريقيا. يعمل مكتبنا على تحسين المسارات وتقليص الكلفة مع ضمان متانة التصريف المائي.',
    },
    activities: {
      fr: [
        'Études d’aménagement et de bitumage de routes et pistes rurales',
        'Optimisation des terrassements et valorisation des matériaux locaux',
        'Dimensionnement de radiers submersibles, dalots et protection de talus',
        'Contrôle de chantier sur linéaires étendus en zones isolées',
      ],
      en: [
        'Rural road upgrading and surface-dressing/paving design',
        'Earthworks optimization and use of locally sourced quarry/laterite materials',
        'Low-water vented fords, box culverts, and erosion protection',
        'Field supervision across dispersed rural road networks',
      ],
      ar: [
        'دراسات تهيئة وتعبيد الطرقات والمسالك الريفية',
        'تثمين المواد المحلية وترشيد أشغال التتريب',
        'تصميم المعابر المائية والمنشآت الصغرى وحماية المنحدرات',
        'مراقبة الأشغال على امتداد الشبكات الريفية',
      ],
    },
    deliverables: {
      fr: [
        'Cartographie et diagnostics d’état de pistes existantes',
        'Cahiers de plans types et profils adaptés au relief',
        'Dossiers d’appel d’offres par lots géographiques',
      ],
      en: [
        'Condition surveys and corridor mapping of existing tracks',
        'Standardized cross-sections and terrain-adapted alignments',
        'Lot-based tender packages for regional contractors',
      ],
      ar: [
        'جرد وتشخيص حالة المسالك القائمة',
        'مخططات نموذجية متكيفة مع التضاريس',
        'ملفات طلب عروض مقسمة حسب الأقساط الجهوية',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['AutoCAD Civil 3D', 'QGIS', 'HEC-HMS'],
    faqs: [
      {
        question: {
          fr: 'Comment adaptez-vous les chaussées aux contextes géotechniques africains ?',
          en: 'How do you tailor rural pavements to African geotechnical conditions?',
          ar: 'كيف تتكيف تصاميم الطرقات مع الخصوصيات الجيوتقنية الإفريقية؟',
        },
        answer: {
          fr: 'Nous adaptons les structures de chaussée aux matériaux disponibles localement (graveleux latéritiques, grave concassée, enduits superficiels ou béton) après campagnes géotechniques ciblées.',
          en: 'We tailor pavement structures to locally available materials (lateritic gravels, crushed aggregate, surface dressings, or concrete slabs) backed by targeted geotechnical testing.',
          ar: 'نكيف طبقات الرصف مع المواد المحلية المتوفرة مثل التربة اللاتيريتية والحصى والخرسانة بعد تجارب مخبرية دقيقة.',
        },
      },
      {
        question: {
          fr: 'Intégrez-vous les enjeux d’érosion et de saisons des pluies ?',
          en: 'Do you design for heavy rainy-season runoff and erosion?',
          ar: 'هل تراعي الدراسات مواسم الأمطار الغزيرة والانجراف؟',
        },
        answer: {
          fr: 'Oui, notamment en Guinée et Afrique de l’Ouest où les ouvrages d’assainissement et radiers sont calibrés pour de fortes intensités pluviométriques.',
          en: 'Yes, particularly in Guinea and West Africa where cross-drainage and slope protection are engineered for intense tropical rainfall.',
          ar: 'نعم، خاصة في غينيا وغرب إفريقيا حيث تُصمم منشآت التصريف لمقاومة الأمطار الاستوائية الغزيرة.',
        },
      },
      {
        question: {
          fr: 'Pouvez-vous suivre plusieurs lots simultanément ?',
          en: 'Can you supervise multiple rural road lots simultaneously?',
          ar: 'هل يمكنكم مراقبة عدة أقساط طرقية في آن واحد؟',
        },
        answer: {
          fr: 'Oui, grâce à des équipes mobiles dédiées et un reporting centralisé par avancement kilométrique.',
          en: 'Yes, through dedicated mobile supervision teams and centralized kilometer-by-kilometer progress tracking.',
          ar: 'نعم، عبر فرق مراقبة متنقلة وتقارير موحدة لمتابعة التقدم الكيلومتري.',
        },
      },
    ],
    keywords: {
      fr: ['routes rurales', 'pistes agricoles Tunisie Guinée', 'désenclavement'],
      en: ['rural roads engineering', 'feeder road consultancy Africa'],
      ar: ['المسالك الريفية', 'فك العزلة القروية'],
    },
  },
  {
    slug: 'structures-de-batiments',
    family: 'amenagement-batiment',
    iconName: 'Warehouse',
    featuredOnHome: false,
    image: '/images/visuals/industrial-structures.jpg',
    title: {
      fr: 'Structures de bâtiments',
      en: 'Building structures',
      ar: 'هياكل المباني السكنية والصناعية',
    },
    shortDesc: {
      fr: 'Calculs structurels béton armé, charpente métallique et fondations pour bâtiments d’habitation et industriels.',
      en: 'Reinforced concrete, structural steel, and foundation engineering for residential, public, and industrial buildings.',
      ar: 'حساب الهياكل الخرسانية والمعدنية والأساسات للمباني السكنية والعمومية والصناعية.',
    },
    tagline: {
      fr: 'Bâtiments industriels, tertiaires, équipements publics et ensembles résidentiels',
      en: 'Industrial plants, commercial buildings, public facilities, and residential complexes',
      ar: 'المباني الصناعية، الإدارية والسكنية الكبرى',
    },
    intro: {
      fr: 'BEST Conseils assure les études de structures des bâtiments à usage d’habitation, administratif, commercial et industriel : modélisation sismique, dimensionnement béton armé et charpente métallique, optimisation des fondations.',
      en: 'BEST Conseils provides complete structural engineering for residential, institutional, commercial, and industrial facilities, covering seismic modeling, reinforced concrete, steel structures, and foundation optimization.',
      ar: 'يؤمن مكتب BEST Conseils دراسات الهياكل الإنشائية للمباني السكنية والإدارية والصناعية من النمذجة الزلزالية إلى مخططات الخرسانة المسلحة والهياكل المعدنية.',
    },
    activities: {
      fr: [
        'Études de structures des bâtiments à usage d’habitation et tertiaire',
        'Études de structures des bâtiments industriels, hangars et unités logistiques',
        'Dimensionnement des dallages industriels lourds et massifs de machines',
        'Reprises en sous-œuvre, extensions et audits structurels de bâtiments existants',
      ],
      en: [
        'Structural design for residential and multi-story commercial buildings',
        'Industrial plants, long-span steel warehouses, and logistics hubs',
        'Heavy industrial floor slabs and equipment foundations',
        'Underpinning, vertical extensions, and structural condition audits',
      ],
      ar: [
        'دراسات هياكل المباني السكنية والعمومية متعددة الطوابق',
        'دراسات الهياكل المعدنية والخرسانية للمصانع والمستودعات اللوجستية',
        'حساب الأرضيات الصناعية الثقيلة وقواعد الآلات',
        'تشخيص وتدعيم وتوسعة المباني القائمة',
      ],
    },
    deliverables: {
      fr: [
        'Modèles 3D aux éléments finis et notes de calcul sismiques',
        'Plans de coffrage et de ferraillage / plans guides charpente métallique',
        'Métrés des aciers et bétons, CCTP gros œuvre',
      ],
      en: [
        '3D finite-element models and seismic calculation reports',
        'Formwork, rebar drawings, and structural steel general arrangements',
        'Concrete/steel take-offs and structural technical specifications',
      ],
      ar: [
        'نماذج العناصر المحدودة ثلاثية الأبعاد ومذكرات الحساب الزلزالي',
        'مخططات القولبة والتسليح والهياكل الفولاذية',
        'الجداول الكمية للحديد والخرسانة وكراسات الشروط الفنية',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Autodesk Robot Structural Analysis', 'Graitec Arche', 'CSI ETABS', 'AutoCAD'],
    faqs: [
      {
        question: {
          fr: 'Dimensionnez-vous les charpentes métalliques de grande portée ?',
          en: 'Do you engineer long-span industrial steel structures?',
          ar: 'هل تصممون الهياكل المعدنية ذات الفضاءات الكبرى؟',
        },
        answer: {
          fr: 'Oui, portiques industriels avec ponts roulants, fermes treillis, assemblages boulonnés/soudés et vérification au flambement et au vent.',
          en: 'Yes, including crane-girder portal frames, trusses, bolted/welded connections, and wind/buckling checks.',
          ar: 'نعم، بما في ذلك المستودعات الصناعية والرافعات العلوية والوصلات الفولاذية.',
        },
      },
      {
        question: {
          fr: 'Travaillez-vous en coordination avec les architectes et bureaux de contrôle ?',
          en: 'Do you coordinate closely with architects and technical inspection bureaus?',
          ar: 'هل تنسقون مع المهندسين المعماريين ومكاتب المراقبة الفنية؟',
        },
        answer: {
          fr: 'Oui, dès la phase esquisse pour optimiser les trames porteuses et répondre rapidement aux remarques des bureaux de contrôle technique.',
          en: 'Yes, from schematic design onward to optimize structural grids and address technical controller reviews efficiently.',
          ar: 'نعم، منذ المراحل الأولى لتحسين الشبكة الحاملة والاستجابة السريعة لملاحظات مكاتب المراقبة.',
        },
      },
      {
        question: {
          fr: 'Proposez-vous des solutions d’optimisation du ratio acier/béton ?',
          en: 'Do you optimize steel and concrete material ratios?',
          ar: 'هل تقدمون حلولاً لترشيد كميات الحديد والخرسانة؟',
        },
        answer: {
          fr: 'Oui, nos calculs itératifs permettent de maîtriser le coût du gros œuvre sans jamais compromettre les coefficients de sécurité.',
          en: 'Yes, iterative finite-element optimization controls structural cost while maintaining full code safety margins.',
          ar: 'نعم، عبر حسابات دقيقة تقلص الكلفة الإجمالية مع احترام كامل لمعاملات الأمان.',
        },
      },
    ],
    keywords: {
      fr: ['étude structure bâtiment industriel', 'béton armé charpente Tunisie'],
      en: ['structural building engineering', 'industrial warehouse structural design'],
      ar: ['هندسة هياكل المباني', 'الهياكل المعدنية والخرسانية'],
    },
  },
  {
    slug: 'etudes-et-conception',
    family: 'missions',
    iconName: 'Compass',
    featuredOnHome: false,
    image: '/images/visuals/site-supervision.jpg',
    title: {
      fr: 'Études et conception',
      en: 'Engineering studies & design',
      ar: 'الدراسات والتصميم الهندسي',
    },
    shortDesc: {
      fr: 'Conception complète APS, APD, modélisations 3D, calculs structurels et élaboration des dossiers DCE.',
      en: 'End-to-end APS/APD design, 3D modeling, structural calculations, and tender dossier preparation.',
      ar: 'التصميم الكامل، الدراسات الأولية والتفصيلية، النمذجة ثلاثية الأبعاد وإعداد ملفات طلب العروض.',
    },
    tagline: {
      fr: 'De l’esquisse préliminaire aux plans d’exécution prêts pour l’appel d’offres',
      en: 'From preliminary concept to tender-ready engineering designs',
      ar: 'من الدراسة الأولية إلى المخططات التنفيذية الجاهزة لطلب العروض',
    },
    intro: {
      fr: 'BEST Conseils assure l’étude et la conception de vos projets dans les règles de l’art, qu’ils relèvent des infrastructures de transport, de l’hydraulique, de l’aménagement urbain ou de la construction. En lien avec des partenaires tunisiens, européens, asiatiques et africains, nous finalisons chaque phase dans le respect strict des contraintes du terrain.',
      en: 'BEST Conseils delivers state-of-the-art engineering design across transport, water, urban development, and building projects. Collaborating with qualified partners across Tunisia, Europe, Asia, and Africa, we tailor every design to site realities.',
      ar: 'يؤمن مكتب BEST Conseils دراسة وتصميم مشاريعكم وفق القواعد الفنية السليمة بالتعاون مع شبكة شركاء في تونس وإفريقيا وأوروبا وآسيا مع احترام تام لخصوصيات الموقع.',
    },
    activities: {
      fr: [
        'Études préliminaires et Avant-Projet Sommaire (APS) avec analyse multicritères',
        'Avant-Projet Détaillé (APD) : modélisations géométriques, structurelles et hydrauliques',
        'Rédaction des Dossiers de Consultation des Entreprises (DCE) et devis confidentiels',
        'Assistance au maître d’ouvrage lors de l’analyse technique et financière des offres',
      ],
      en: [
        'Preliminary feasibility and conceptual designs (APS) with multi-criteria analysis',
        'Detailed design (APD): geometric, structural, and hydraulic modeling',
        'Tender documentation (DCE) and confidential engineer’s cost estimates',
        'Bid evaluation support during procurement',
      ],
      ar: [
        'الدراسات الأولية والمقارنة الفنية والاقتصادية للبدائل (APS)',
        'الدراسات التفصيلية والنمذجة والحساب الإنشائي والهيدروليكي (APD)',
        'إعداد ملفات طلب العروض (DCE) والتقديرات المالية',
        'المساندة التقنية أثناء فرز وتقييم العروض',
      ],
    },
    deliverables: {
      fr: [
        'Rapports justificatifs APS / APD',
        'Plans complets d’ensemble et de détail',
        'Notes de calcul vérifiées et métrés détaillés',
        'Pièces écrites et techniques du DCE',
      ],
      en: [
        'APS / APD technical justification reports',
        'Full general and detail drawing sets',
        'Verified calculation reports and detailed BOQs',
        'Complete tender technical specifications',
      ],
      ar: [
        'التقارير التبريرية للدراسات الأولية والتفصيلية',
        'مجموعات المخططات العامة والتفصيلية',
        'مذكرات الحساب المدققة والجداول الكمية',
        'كراسات الشروط الفنية لملف طلب العروض',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['AutoCAD Civil 3D', 'Autodesk Robot', 'HEC-RAS', 'Covadis'],
    faqs: [
      {
        question: {
          fr: 'Quelle est la différence entre APS, APD et DCE ?',
          en: 'What is the scope of APS, APD, and DCE phases?',
          ar: 'ما الفرق بين مراحل APS وAPD وDCE؟',
        },
        answer: {
          fr: 'L’APS compare les variantes et fixe les grands choix techniques ; l’APD arrête les dimensions et calculs définitifs ; le DCE formalise les plans et pièces contractuelles pour lancer l’appel d’offres travaux.',
          en: 'APS compares options and sets core concepts; APD finalizes all dimensions and calculations; DCE packages drawings and specifications for contractor tendering.',
          ar: 'تُعنى مرحلة APS بمقارنة البدائل، وتضبط مرحلة APD الأبعاد والحسابات النهائية، فيما يجمع ملف DCE الوثائق والمخططات لطرح صفقة الأشغال.',
        },
      },
      {
        question: {
          fr: 'Intégrez-vous les campagnes géotechniques et topographiques ?',
          en: 'Do you specify and integrate topographic and geotechnical surveys?',
          ar: 'هل تدمجون الحملات الطبوغرافية والجيوتقنية في الدراسات؟',
        },
        answer: {
          fr: 'Oui, nous définissons les programmes de sondages et levés, puis intégrons directement les résultats dans nos modèles de calcul.',
          en: 'Yes, we define survey/borehole programs and directly incorporate field data into our engineering models.',
          ar: 'نعم، نحدد برامج السبر والمسوحات وندمج نتائجها مباشرة في نماذج الحساب.',
        },
      },
      {
        question: {
          fr: 'Livrez-vous les fichiers natifs modifiables et formats BIM/SIG ?',
          en: 'Do you deliver native CAD/BIM/GIS files alongside PDFs?',
          ar: 'هل تسلمون الملفات الأصلية القابلة للتعديل؟',
        },
        answer: {
          fr: 'Oui, selon les clauses contractuelles, nous remettons les livrables en PDF signé et formats natifs (DWG, IFC, Shapefile).',
          en: 'Yes, per contract requirements we provide signed PDFs alongside native DWG, IFC, and GIS files.',
          ar: 'نعم، نسلم المخرجات بصيغ PDF المعتمدة والملفات الرقمية الأصلية حسب التعاقد.',
        },
      },
    ],
    keywords: {
      fr: ['étude et conception des plans', 'APS APD DCE Tunisie', 'bureau d’études génie civil'],
      en: ['engineering design consultancy', 'APS APD tender documents'],
      ar: ['دراسة وتصميم المخططات', 'ملفات طلب العروض'],
    },
  },
  {
    slug: 'suivi-et-controle-de-chantier',
    family: 'missions',
    iconName: 'HardHat',
    featuredOnHome: true,
    image: '/images/visuals/site-supervision.jpg',
    title: {
      fr: 'Suivi et contrôle de chantier',
      en: 'Site planning & supervision',
      ar: 'تخطيط ومراقبة الأشغال',
    },
    shortDesc: {
      fr: 'Planification OPC, coordination des travaux, contrôle qualité matériaux et maîtrise des délais jusqu’à la livraison.',
      en: 'Construction scheduling, contractor coordination, materials QA/QC, and deadline control through handover.',
      ar: 'البرمجة، تنسيق الورش، مراقبة جودة المواد والالتزام بالآجال حتى التسليم النهائي.',
    },
    tagline: {
      fr: 'Rigueur sur le terrain du démarrage des travaux jusqu’à la réception définitive',
      en: 'Field discipline from mobilization to final project handover',
      ar: 'صرامة ميدانية من انطلاق الأشغال إلى القبول النهائي',
    },
    intro: {
      fr: 'L’équipe de BEST Conseils assure une planification adaptée et un contrôle qualité continu dès le lancement des travaux jusqu’à la livraison du projet. Nous organisons la coordination des intervenants pour garantir la conformité technique, la sécurité et l’achèvement dans les délais convenus.',
      en: 'BEST Conseils delivers tailored construction planning and continuous QA/QC supervision from site mobilization through project handover, coordinating stakeholders to ensure technical compliance, safety, and on-time completion.',
      ar: 'يؤمن فريق BEST Conseils التخطيط الملائم والمراقبة الميدانية المستمرة منذ انطلاق الأشغال إلى التسليم النهائي لضمان الجودة والسلامة واحترام الآجال التعاقدية.',
    },
    activities: {
      fr: [
        'Visa des plans d’exécution et notes techniques des entreprises de travaux',
        'Contrôle qualité permanent des matériaux, bétons, enrobés et terrassements',
        'Planification détaillée (OPC), suivi de la courbe d’avancement et gestion des retards',
        'Vérification des attachements, décomptes mensuels et assistance aux réceptions',
      ],
      en: [
        'Review and approval of contractor shop drawings and method statements',
        'Continuous QA/QC oversight of earthworks, concrete, asphalt, and lab testing',
        'Master scheduling (OPC), S-curve progress tracking, and delay mitigation',
        'Measurement verification, interim payment certificates, and commissioning inspections',
      ],
      ar: [
        'المصادقة على مخططات التنفيذ وطرق العمل المقدمة من المقاولات',
        'المراقبة المستمرة لجودة المواد، الخرسانة، الإسفلت والأتربة',
        'تخطيط الورش، متابعة نسب التقدم ومعالجة الانحرافات الزمنية',
        'مراقبة الكشوفات الشهرية ومواكبة عمليات القبول الوقتي والنهائي',
      ],
    },
    deliverables: {
      fr: [
        'Procès-verbaux hebdomadaires de chantier et registres des non-conformités',
        'Rapports mensuels techniques, financiers et QHSE destinés au maître d’ouvrage et aux bailleurs',
        'Attachements contradictoires et dossiers des ouvrages exécutés (DOE / récolement)',
      ],
      en: [
        'Weekly site minutes and non-conformance/corrective action logs',
        'Monthly technical, financial, and HSE reports for owners and lenders',
        'Verified quantity measurements and final as-built (DOE) dossiers',
      ],
      ar: [
        'محاضر جلسات الورش الأسبوعية وسجلات عدم المطابقة',
        'التقارير الشهرية التقنية والمالية والبيئية لأصحاب المشاريع والممولين',
        'الكشوفات المصادق عليها وملفات الجرد النهائي (DOE)',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Primavera P6', 'MS Project', 'BIM 360 / CDE', 'Contrôle topographique GNSS'],
    faqs: [
      {
        question: {
          fr: 'Fournissez-vous une équipe résidente à temps plein sur site ?',
          en: 'Do you mobilize full-time resident supervision teams on site?',
          ar: 'هل توفرون فريقاً مقيماً بصفة دائمة في موقع الأشغال؟',
        },
        answer: {
          fr: 'Oui, selon la taille du marché, nous déployons un Chef de Mission, des ingénieurs contrôle spécialisés et des surveillants de travaux permanents.',
          en: 'Yes, depending on contract scale we deploy a Resident Team Leader, specialist discipline engineers, and full-time site inspectors.',
          ar: 'نعم، نوفر رئيس مهمة مقيماً ومهندسين مختصين ومراقبي أشغال بصفة دائمة حسب حجم المشروع.',
        },
      },
      {
        question: {
          fr: 'Comment contrôlez-vous les essais géotechniques et de laboratoire ?',
          en: 'How do you oversee geotechnical and laboratory testing?',
          ar: 'كيف تتم مراقبة التجارب الجيوتقنية والمخبرية؟',
        },
        answer: {
          fr: 'Nos contrôleurs assistent aux prélèvements, valident les planches d’essai, vérifient la fréquence contractuelle des essais et analysent chaque PV avant acceptation des ouvrages.',
          en: 'Our inspectors witness sampling, validate trial sections, enforce testing frequencies, and review every lab report prior to layer approval.',
          ar: 'يحضر مراقبونا عمليات أخذ العينات ويتحققون من دورية التجارب المخبرية ونتائجها قبل قبول الطبقات.',
        },
      },
      {
        question: {
          fr: 'Gérez-vous également le suivi des clauses environnementales et sécurité ?',
          en: 'Do you also enforce site HSE and environmental compliance?',
          ar: 'هل تشمل المراقبة أيضاً شروط السلامة المهنية والبيئية؟',
        },
        answer: {
          fr: 'Oui, la vérification des EPI, de la signalisation temporaire et du PGES fait partie intégrante de nos comptes rendus hebdomadaires.',
          en: 'Yes, PPE enforcement, temporary traffic safety, and ESMP compliance are audited in every weekly site report.',
          ar: 'نعم، مراقبة السلامة والتشوير الوقتي واحترام المخطط البيئي جزء أساسي من تقاريرنا.',
        },
      },
    ],
    keywords: {
      fr: ['suivi et contrôle de chantier', 'planification travaux Tunisie', 'OPC génie civil'],
      en: ['construction supervision Tunisia', 'site monitoring consultancy'],
      ar: ['متابعة ومراقبة الأشغال', 'إدارة الأوراش'],
    },
  },
  {
    slug: 'assistance-technique-et-pilotage',
    family: 'missions',
    iconName: 'ShieldCheck',
    featuredOnHome: false,
    image: '/images/visuals/site-supervision.jpg',
    title: {
      fr: 'Assistance technique & pilotage',
      en: 'Technical assistance & PMO',
      ar: 'المساعدة الفنية وقيادة المشاريع',
    },
    shortDesc: {
      fr: 'Assistance à maîtrise d’ouvrage (AMO), pilotage global des études et des constructions, gestion des interfaces.',
      en: 'Owner’s engineering (AMO), integrated program management across design and construction, and interface coordination.',
      ar: 'مرافقة صاحب المشروع (AMO)، القيادة الشاملة للدراسات والأشغال وإدارة التداخلات.',
    },
    tagline: {
      fr: 'Sécuriser vos décisions techniques, budgétaires et contractuelles',
      en: 'Safeguarding technical, budget, and contractual decisions for project owners',
      ar: 'تأمين القرارات التقنية والمالية والتعاقدية لأصحاب المشاريع',
    },
    intro: {
      fr: 'En tant qu’Assistant à Maîtrise d’Ouvrage (AMO) ou pilote de projet, BEST Conseils représente vos intérêts à chaque étape : cadrage des besoins, sélection des intervenants, gestion des interfaces et maîtrise des risques.',
      en: 'Acting as Owner’s Engineer (AMO) or Project Management Office (PMO), BEST Conseils safeguards your interests from scoping and procurement through interface management and risk mitigation.',
      ar: 'بصفتنا مساعداً لصاحب المشروع (AMO)، نحمي مصالحكم في كل مرحلة من تحديد الحاجيات ومراجعة الدراسات إلى تنسيق المتدخلين وإدارة المخاطر.',
    },
    activities: {
      fr: [
        'Pilotage complet des projets (phase études et phase construction)',
        'Revue critique indépendante (tierce expertise) de dossiers techniques',
        'Gestion contractuelle des réclamations, avenants et délais',
        'Coordination multi-lots et interface avec les administrations et bailleurs',
      ],
      en: [
        'End-to-end project management across design and construction phases',
        'Independent peer review of third-party engineering dossiers',
        'Contract administration, variation orders, and claims analysis',
        'Multi-package interface management with authorities and lenders',
      ],
      ar: [
        'القيادة الشاملة للمشاريع في مرحلتي الدراسات والتنفيذ',
        'المراجعة التقنية المستقلة لملفات الدراسات',
        'التصرف التعاقدي في الملاحق والمطالبات والآجال',
        'تنسيق الأقساط المتعددة والتواصل مع الإدارات والممولين',
      ],
    },
    deliverables: {
      fr: [
        'Tableaux de bord de pilotage coûts-délais-risques',
        'Notes d’avis technique sur variantes et avenants',
        'Rapports d’avancement exécutifs pour comités de pilotage',
      ],
      en: [
        'Executive cost-schedule-risk dashboards',
        'Technical review memos on value engineering and variation orders',
        'Steering committee progress briefings',
      ],
      ar: [
        'لوحات قيادة لمتابعة الكلفة والآجال والمخاطر',
        'مذكرات رأي تقني حول البدائل والملاحق',
        'تقارير تنفيذية للجان قيادة المشاريع',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Primavera P6', 'Matrice des risques', 'Plateformes collaboratives CDE'],
    faqs: [
      {
        question: {
          fr: 'Quelle est la valeur ajoutée d’une mission AMO ?',
          en: 'What value does an Owner’s Engineer (AMO) bring?',
          ar: 'ما هي القيمة المضافة لمهمة مساعدة صاحب المشروع؟',
        },
        answer: {
          fr: 'Elle apporte au maître d’ouvrage une capacité d’expertise pluridisciplinaire immédiate pour challenger les offres, anticiper les dérives budgétaires et fluidifier les arbitrages.',
          en: 'It gives project owners immediate senior multidisciplinary capacity to challenge technical proposals, prevent cost overruns, and accelerate decisions.',
          ar: 'تمنح صاحب المشروع كفاءة هندسية متخصصة لتقييم العروض واستباق تجاوزات الكلفة وتسريع اتخاذ القرار.',
        },
      },
      {
        question: {
          fr: 'Intervenez-vous en appui des cellules de gestion de projets financés par les bailleurs ?',
          en: 'Do you support Project Implementation Units (PIUs) for donor-funded programs?',
          ar: 'هل تساندون وحدات التصرف في المشاريع الممولة من المانحين؟',
        },
        answer: {
          fr: 'Oui, nous assistons régulièrement les unités de gestion de projets dans la préparation des DAO, le suivi des décaissements et le reporting bailleurs.',
          en: 'Yes, we regularly assist PIUs with tender preparation, disbursement tracking, and lender reporting.',
          ar: 'نعم، نواكب وحدات التصرف في إعداد ملفات الصفقات وإعداد التقارير الموجهة للممولين.',
        },
      },
      {
        question: {
          fr: 'Pouvez-vous reprendre le pilotage d’un chantier en difficulté ?',
          en: 'Can you step in to recover a distressed project schedule?',
          ar: 'هل يمكنكم التدخل لتدارك مشاريع متعثرة زمنياً؟',
        },
        answer: {
          fr: 'Oui, par un diagnostic rapide du chemin critique et la mise en place d’un plan de rattrapage contractuel et technique.',
          en: 'Yes, via a rapid critical-path diagnostic and structured technical and contractual recovery plan.',
          ar: 'نعم، عبر تشخيص سريع للمسار الحرج ووضع خطة تدارك تقنية وتعاقدية.',
        },
      },
    ],
    keywords: {
      fr: ['assistance technique pilotage projet', 'AMO infrastructures Tunisie'],
      en: ['technical assistance PMO Africa', 'owners engineer Tunisia'],
      ar: ['المساعدة الفنية', 'قيادة المشاريع'],
    },
  },
  {
    slug: 'diagnostics-et-expertises',
    family: 'missions',
    iconName: 'SearchCheck',
    featuredOnHome: false,
    image: '/images/visuals/bridges-viaduct.jpg',
    title: {
      fr: 'Diagnostics, expertises & évaluations',
      en: 'Diagnostics, audits & appraisals',
      ar: 'التشخيص، الخبرة والتقييم الفني',
    },
    shortDesc: {
      fr: 'Audits techniques d’infrastructures, diagnostics pathologiques d’ouvrages, évaluations ex-post et recommandations.',
      en: 'Infrastructure condition audits, structural pathology diagnostics, ex-post evaluations, and rehabilitation plans.',
      ar: 'التدقيق الفني للبنية التحتية، تشخيص أعطاب المنشآت، التقييمات البعدية وخطط الإصلاح.',
    },
    tagline: {
      fr: 'Auscultation, analyse des causes racines et programmes de réhabilitation ciblés',
      en: 'Condition assessment, root-cause analysis, and targeted rehabilitation programs',
      ar: 'الفحص الدقيق، تحديد أسباب الخلل وبرامج التأهيل المستهدفة',
    },
    intro: {
      fr: 'Avant tout investissement de réhabilitation ou face à un désordre structurel ou routier, BEST Conseils réalise des diagnostics approfondis, expertises techniques indépendantes et évaluations de performance des actifs existants.',
      en: 'Before major rehabilitation investments or when structural/pavement distress appears, BEST Conseils delivers forensic diagnostics, independent technical expertises, and asset performance evaluations.',
      ar: 'قبل أي استثمار لإعادة التأهيل أو عند ظهور اختلالات بالمنشآت، ينجز مكتبنا تشخيصاً معمقاً وخبرات تقنية مستقلة وتقييماً لأداء البنية التحتية القائمة.',
    },
    activities: {
      fr: [
        'Diagnostics visuels et instrumentés de routes, ouvrages d’art et bâtiments',
        'Expertises techniques indépendantes et analyse de pathologies structurelles ou hydrauliques',
        'Évaluations techniques et économiques de projets achevés ou en cours',
        'Définition de scénarios de confortement chiffrés et priorisation budgétaire',
      ],
      en: [
        'Visual and instrumented diagnostics of highways, bridges, and buildings',
        'Independent technical expertises and structural/hydraulic pathology root-cause audits',
        'Technical and economic project appraisals and ex-post evaluations',
        'Costed strengthening scenarios and multi-year maintenance prioritization',
      ],
      ar: [
        'التشخيص الميداني والمخبري للطرقات والجسور والمباني',
        'الخبرات التقنية المستقلة وتحليل أسباب التدهور الإنشائي أو المائي',
        'التقييم الفني والاقتصادي للمشاريع المنجزة أو الجارية',
        'ضبط سيناريوهات التدعيم المرقمة وترتيب أولويات الصيانة',
      ],
    },
    deliverables: {
      fr: [
        'Rapports de diagnostic avec cartographie des désordres et relevés photographiques',
        'Programmes d’investigations complémentaires (carottages, essais non destructifs)',
        'Avant-projets de réparation et estimation des travaux de confortement',
      ],
      en: [
        'Diagnostic reports with defect mapping and photographic logs',
        'Targeted testing specifications (coring, NDT, deflection tests)',
        'Repair concept designs and strengthening cost estimates',
      ],
      ar: [
        'تقارير تشخيص مدعمة بخرائط الأعطاب والصور الميدانية',
        'برامج التجارب التكميلية وغير الإتلافية',
        'تصاميم الإصلاح وتقديرات كلفة أشغال التدعيم',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Essais non destructifs (NDT)', 'Alizé / Deflexion', 'Robot Structural', 'QGIS'],
    faqs: [
      {
        question: {
          fr: 'Réalisez-vous des audits de patrimoine routier à l’échelle d’un réseau ?',
          en: 'Do you perform network-level road asset audits?',
          ar: 'هل تنجزون تدقيقاً شاملاً لرصيد الشبكة الطرقية؟',
        },
        answer: {
          fr: 'Oui, avec hiérarchisation des tronçons selon l’état de surface, le trafic et le retour sur investissement des travaux d’entretien.',
          en: 'Yes, prioritizing road segments based on surface condition, traffic volume, and maintenance return on investment.',
          ar: 'نعم، مع ترتيب المقاطع حسب الحالة الفنية وحجم المرور وجدوى الصيانة.',
        },
      },
      {
        question: {
          fr: 'Intervenez-vous en qualité d’expert technique pour des assurances ou maîtres d’ouvrage ?',
          en: 'Do you provide independent expert witness / technical audits?',
          ar: 'هل تنجزون خبرات تقنية مستقلة لفائدة المؤسسات أو شركات التأمين؟',
        },
        answer: {
          fr: 'Oui, nous produisons des rapports factuels, rigoureux et documentés sur l’origine des désordres et les solutions réparatoires.',
          en: 'Yes, we issue factual, rigorous, and well-documented reports on defect root causes and remedial engineering.',
          ar: 'نعم، نصدر تقارير علمية موثقة تحدد أسباب الأعطاب والحلول الإصلاحية.',
        },
      },
      {
        question: {
          fr: 'Vos évaluations couvrent-elles aussi les projets en exploitation ?',
          en: 'Do your evaluations cover operational projects?',
          ar: 'هل تشمل تقييماتكم المشاريع التي دخلت حيز الاستغلال؟',
        },
        answer: {
          fr: 'Oui, évaluations techniques à mi-parcours et ex-post pour administrations et bailleurs de fonds.',
          en: 'Yes, including mid-term reviews and ex-post evaluations for ministries and development banks.',
          ar: 'نعم، تقييمات منتصف المدة والتقييم البعدي لفائدة الإدارات والممولين.',
        },
      },
    ],
    keywords: {
      fr: ['diagnostic ouvrage d’art', 'expertise technique génie civil', 'audit routier'],
      en: ['bridge condition audit', 'civil engineering diagnostics'],
      ar: ['تشخيص المنشآت', 'الخبرة الفنية في الهندسة المدنية'],
    },
  },
  {
    slug: 'formation',
    family: 'missions',
    iconName: 'GraduationCap',
    featuredOnHome: false,
    image: '/images/visuals/site-supervision.jpg',
    title: {
      fr: 'Formation & transfert de compétences',
      en: 'Training & capacity building',
      ar: 'التكوين ونقل الخبرات',
    },
    shortDesc: {
      fr: 'Programmes de formation technique et transfert de savoir-faire pour les équipes des maîtres d’ouvrage et collectivités.',
      en: 'Applied technical training and capacity building for public authorities, municipal engineers, and site teams.',
      ar: 'برامج تكوين تقني ونقل الخبرات لفائدة إطارات الإدارات العمومية والبلديات.',
    },
    tagline: {
      fr: 'Renforcement des capacités techniques des équipes locales et des administrations',
      en: 'Strengthening technical capabilities of local engineering teams and agencies',
      ar: 'تعزيز الكفاءات التقنية للفرق المحلية والإدارات العمومية',
    },
    intro: {
      fr: 'Convaincu que la durabilité des infrastructures repose aussi sur la maîtrise locale, BEST Conseils conçoit et anime des sessions de formation pratique à destination des ingénieurs et techniciens des administrations, collectivités et exploitants.',
      en: 'Believing that sustainable infrastructure relies on local technical ownership, BEST Conseils delivers hands-on training programs for engineers and technicians in public ministries, municipalities, and operating agencies.',
      ar: 'إيماناً بأن ديمومة البنية التحتية ترتكز على الكفاءة المحلية، ينظم مكتب BEST Conseils دورات تكوينية تطبيقية لفائدة مهندسي وتقنيي الإدارات والبلديات.',
    },
    activities: {
      fr: [
        'Formation pratique à la gestion et au contrôle de chantiers d’infrastructures',
        'Ateliers sur la conception routière, l’hydraulique urbaine et l’entretien préventif',
        'Prise en main de logiciels de conception, modélisation et planification',
        'Transfert de compétences intégré aux missions d’assistance technique en Afrique',
      ],
      en: [
        'Hands-on training in infrastructure construction supervision and QA/QC',
        'Workshops on road engineering, urban drainage, and preventive asset maintenance',
        'Software training for CAD, hydraulic modeling, and project scheduling',
        'Embedded capacity building within technical assistance mandates across Africa',
      ],
      ar: [
        'تكوين تطبيقي في قيادة ومراقبة أوراش البنية التحتية',
        'ورشات عمل حول تصميم الطرقات، الصرف المائي والصيانة الوقائية',
        'التدريب على برمجيات التصميم والنمذجة والبرمجة',
        'نقل الخبرات المدمج ضمن مهام المساعدة الفنية في إفريقيا',
      ],
    },
    deliverables: {
      fr: [
        'Supports pédagogiques techniques et guides méthodologiques',
        'Études de cas pratiques adaptées au contexte du maître d’ouvrage',
        'Évaluations des acquis et attestations de participation',
      ],
      en: [
        'Technical training manuals and field methodology guides',
        'Applied case studies tailored to the client’s infrastructure portfolio',
        'Skills assessments and completion certificates',
      ],
      ar: [
        'مناهج تكوينية تقنية وأدلة إجرائية ميدانية',
        'دراسات حالة تطبيقية مطابقة لمشاريع الحريف',
        'تقييم المكتسبات وشهادات التكوين',
      ],
    },
    methodSteps: DEFAULT_METHOD,
    tools: ['Études de cas terrain', 'AutoCAD Civil 3D', 'QGIS', 'Primavera P6'],
    faqs: [
      {
        question: {
          fr: 'Proposez-vous des formations sur site lors des projets internationaux ?',
          en: 'Do you deliver on-the-job training during international projects?',
          ar: 'هل توفرون تكويناً ميدانياً خلال المشاريع الدولية؟',
        },
        answer: {
          fr: 'Oui, notamment dans le cadre de nos missions en Guinée et en Afrique de l’Ouest, où nos experts travaillent en binôme avec les cadres nationaux.',
          en: 'Yes, notably in our Guinea and West Africa assignments where our experts work alongside counterpart engineers.',
          ar: 'نعم، خصوصاً ضمن مهامنا في غينيا وغرب إفريقيا عبر العمل الميداني المشترك مع الإطارات المحلية.',
        },
      },
      {
        question: {
          fr: 'Les programmes peuvent-ils être adaptés à nos logiciels ou normes internes ?',
          en: 'Can training modules be customized to our internal standards and software?',
          ar: 'هل يمكن تكييف البرامج التكوينية وفق معاييرنا الداخلية؟',
        },
        answer: {
          fr: 'Entièrement : chaque module est bâti sur vos référentiels techniques, vos procédures de marché et vos cas concrets.',
          en: 'Fully: each curriculum is built around your technical manuals, procurement rules, and live project cases.',
          ar: 'بالتأكيد، يُبنى كل برنامج انطلاقاً من مراجعكم التقنية وحالات مشاريعكم الواقعية.',
        },
      },
      {
        question: {
          fr: 'Qui anime les sessions de formation ?',
          en: 'Who leads the training sessions?',
          ar: 'من يشرف على تأطير الدورات التكوينية؟',
        },
        answer: {
          fr: 'Nos ingénieurs seniors et chefs de mission disposant d’une expérience terrain éprouvée en conception et en direction de travaux.',
          en: 'Our senior principal engineers and team leaders with extensive field experience in design and construction supervision.',
          ar: 'مهندسونا المستشارون ورؤساء المهام ذوو الخبرة الميدانية الواسعة في الدراسات والأشغال.',
        },
      },
    ],
    keywords: {
      fr: ['formation génie civil Tunisie', 'renforcement capacités infrastructures'],
      en: ['civil engineering training Africa', 'infrastructure capacity building'],
      ar: ['تكوين مهندسين', 'نقل الخبرات الهندسية'],
    },
  },
];

export function getExpertiseBySlug(slug: string): ExpertiseItem | undefined {
  return EXPERTISES.find((item) => item.slug === slug);
}

export function getExpertisesByFamily(familyId: ExpertiseItem['family']): ExpertiseItem[] {
  return EXPERTISES.filter((item) => item.family === familyId);
}
