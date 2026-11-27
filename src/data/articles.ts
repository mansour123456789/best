import type { ArticleItem } from '@/types';

export const ARTICLES: ArticleItem[] = [
  {
    slug: 'conception-3d-et-drainage-resilient-infrastructures-routieres',
    publishedAt: '2026-10-14',
    readTimeMinutes: 5,
    category: {
      fr: 'Ingénierie Routière',
      en: 'Highway Engineering',
      ar: 'هندسة الطرقات',
    },
    image: '/images/visuals/roads-highways.jpg',
    title: {
      fr: 'Conception 3D et résilience hydraulique : les nouveaux standards des projets routiers',
      en: '3D design and hydraulic resilience: modern standards for highway corridors',
      ar: 'التصميم ثلاثي الأبعاد والمرونة المائية: المعايير الحديثة لمشاريع الطرقات',
    },
    excerpt: {
      fr: 'Comment le couplage AutoCAD Civil 3D et modélisation hydrologique HEC-RAS sécurise la durabilité des routes face aux pluies extrêmes.',
      en: 'How coupling Civil 3D modeling with HEC-RAS flood simulation protects highway corridors against extreme rainfall.',
      ar: 'كيف يساهم الربط بين النمذجة الهندسية والمحاكاة الهيدروليكية في حماية الطرقات من الأمطار القصوى.',
    },
    content: {
      fr: [
        'Les infrastructures routières en Afrique du Nord et en Afrique de l’Ouest sont aujourd’hui soumises à des épisodes pluviométriques plus intenses et concentrés. Un dimensionnement géométrique classique ne suffit plus : la résilience hydraulique doit être intégrée dès la phase APS.',
        'Chez BEST Conseils, chaque étude de tracé s’appuie sur une extraction fine des bassins versants sous SIG couplée à des modèles HEC-HMS et HEC-RAS. Cette approche permet d’ajuster la cote projet du profil en long et de calibrer les dalots et radiers avant même d’entamer les plans de détail.',
        'Sur le plan économique, anticiper les points critiques d’écoulement réduit drastiquement les coûts de réparation post-crue et prolonge la durée de service des chaussées.',
      ],
      en: [
        'Road corridors across North and West Africa face increasingly intense rainfall events. Traditional geometric sizing alone is no longer sufficient: hydraulic resilience must be embedded from preliminary design onward.',
        'At BEST Conseils, every highway alignment study couples GIS watershed delineation with HEC-HMS and HEC-RAS hydraulic models, optimizing vertical grade lines and cross-drainage culverts before detailed design.',
        'From a lifecycle standpoint, addressing hydraulic bottlenecks early drastically lowers post-flood repair costs and preserves pavement longevity.',
      ],
      ar: [
        'تشهد شبكات الطرقات في شمال وغرب إفريقيا تساقطات مطرية أكثر شدة، مما يجعل إدماج المرونة المائية منذ مرحلة الدراسات الأولية ضرورة هندسية حتمية.',
        'نعتمد في BEST Conseils ربط نظم المعلومات الجغرافية بنماذج HEC-HMS وHEC-RAS لضبط المناسيب الطولية وأبعاد المنشآت المائية بدقة.',
        'تتيح هذه المنهجية تقليص تكاليف الصيانة الناتجة عن الفيضانات وإطالة العمر الافتراضي للطرقات.',
      ],
    },
    author: 'Direction Technique — Pôle Transport',
    authorRole: {
      fr: 'Ingénierie Infrastructures',
      en: 'Transport Infrastructure Division',
      ar: 'قطب البنية التحتية للنقل',
    },
  },
  {
    slug: 'maitrise-oeuvre-chantiers-bailleurs-exigences-qualite-delais',
    publishedAt: '2026-09-02',
    readTimeMinutes: 4,
    category: {
      fr: 'Suivi de Chantier',
      en: 'Works Supervision',
      ar: 'مراقبة الأشغال',
    },
    image: '/images/visuals/site-supervision.jpg',
    title: {
      fr: 'Réussir le contrôle de travaux sur financements bailleurs internationaux',
      en: 'Delivering rigorous construction supervision on donor-funded projects',
      ar: 'مفاتيح نجاح مراقبة الأشغال في المشاريع الممولة من المانحين الدوليين',
    },
    excerpt: {
      fr: 'Traçabilité des essais géotechniques, gestion du planning OPC et suivi PGES : retour d’expérience entre la Tunisie et la Guinée.',
      en: 'Geotechnical QA traceability, OPC schedule tracking, and ESMP compliance: field lessons from Tunisia and Guinea.',
      ar: 'تتبع التجارب الجيوتقنية، التحكم في الآجال ومتابعة المخطط البيئي: خلاصة التجربة بين تونس وغينيا.',
    },
    content: {
      fr: [
        'Les projets cofinancés par la BAD, la BEI, la KfW, l’AFD ou la BOAD exigent une rigueur documentaire et technique exemplaire tout au long de l’exécution.',
        'La réussite d’une mission de contrôle repose sur trois piliers : un visa rapide et structuré des plans d’exécution, un contrôle indépendant des essais de laboratoire sur site, et un suivi mensuel transparent des indicateurs physiques, financiers et environnementaux (PGES).',
        'Depuis l’ouverture de BEST Conseils Guinée en 2011, nos équipes capitalisent sur cette double culture opérationnelle entre le Maghreb et l’Afrique de l’Ouest.',
      ],
      en: [
        'Projects co-financed by AfDB, EIB, KfW, AFD, or BOAD require rigorous technical and documentary traceability throughout construction.',
        'Successful supervision rests on three pillars: structured shop-drawing approvals, independent verification of field lab tests, and transparent monthly tracking of physical, financial, and environmental (ESMP) KPIs.',
        'Since opening BEST Conseils Guinée in 2011, our teams have leveraged shared field discipline across North and West Africa.',
      ],
      ar: [
        'تتطلب المشاريع الممولة من المانحين الدوليين صرامة تقنية وتوثيقية عالية طوال فترة التنفيذ.',
        'يرتكز نجاح مهام المراقبة على المصادقة السريعة على مخططات التنفيذ، التحقق المستقل من التجارب المخبرية، وإعداد تقارير شهرية شاملة للمؤشرات الفنية والمالية والبيئية.',
        'منذ افتتاح فرع غينيا سنة 2011، عززت فرقنا تبادل الخبرات الميدانية بين شمال وغرب إفريقيا.',
      ],
    },
    author: 'Pôle Planification & Contrôle',
    authorRole: {
      fr: 'Direction de Travaux',
      en: 'Construction Management',
      ar: 'إدارة ومراقبة الأوراش',
    },
  },
  {
    slug: 'ouvrages-d-art-maintenance-preventive-et-diagnostic',
    publishedAt: '2026-06-18',
    readTimeMinutes: 4,
    category: {
      fr: 'Ouvrages d’Art',
      en: 'Bridges & Structures',
      ar: 'المنشآت الفنية',
    },
    image: '/images/visuals/bridges-viaduct.jpg',
    title: {
      fr: 'Diagnostic des ouvrages d’art : pourquoi investir dans l’inspection préventive ?',
      en: 'Bridge diagnostics: why preventive structural audits protect public budgets',
      ar: 'تشخيص الجسور والمنشآت الفنية: أهمية الفحص الوقائي في حماية الاستثمارات',
    },
    excerpt: {
      fr: 'L’auscultation régulière des ponts et viaducs permet d’intervenir avant l’apparition de pathologies irréversibles sur les appuis et tabliers.',
      en: 'Scheduled bridge inspections enable targeted repairs before irreversible deterioration affects piers and decks.',
      ar: 'يسمح الفحص الدوري للجسور بالتدخل المبكر قبل تفاقم الأعطاب في الركائز والبلاطات.',
    },
    content: {
      fr: [
        'Le vieillissement naturel des ouvrages, combiné à l’augmentation des charges de transport routier, impose une gestion proactive du patrimoine d’ouvrages d’art.',
        'Un programme d’inspection structuré identifie très tôt les défauts d’étanchéité, les appareils d’appui bloqués ou les débuts d’affouillement, permettant de planifier des réparations ciblées pour une fraction du coût d’une reconstruction.',
      ],
      en: [
        'Natural aging combined with heavier freight traffic makes proactive bridge asset management essential.',
        'Structured inspection campaigns detect waterproofing failures, seized bearings, or early scour before costly structural rehabilitation is required.',
      ],
      ar: [
        'يفرض تقادم المنشآت وتزايد أحمال النقل البري اعتماد صيانة استباقية لرصيد الجسور.',
        'يمكّن التشخيص الدوري من رصد تسربات المياه أو تضرر الارتكازات مبكراً ومعالجتها بكلفة محدودة.',
      ],
    },
    author: 'Pôle Structures & OA',
    authorRole: {
      fr: 'Ingénierie Ouvrages d’Art',
      en: 'Bridge Engineering',
      ar: 'هندسة الجسور والمنشآت',
    },
  },
  {
    slug: 'vingt-ans-ingenierie-tunisie-guinee-reseau-trois-continents',
    publishedAt: '2026-04-10',
    readTimeMinutes: 3,
    category: {
      fr: 'Vie du Cabinet',
      en: 'Company Insights',
      ar: 'أخبار المكتب',
    },
    image: '/images/visuals/hero-infrastructure.jpg',
    title: {
      fr: '2006 – 2026 : près de 20 ans d’ingénierie entre la Tunisie, la Guinée et nos partenaires internationaux',
      en: '2006 – 2026: nearly 20 years of engineering across Tunisia, Guinea, and global partners',
      ar: '2006 – 2026: قرابة 20 سنة من الهندسة بين تونس وغينيا وشركائنا الدوليين',
    },
    excerpt: {
      fr: 'Retour sur le parcours de BEST Conseils depuis sa création à Ariana en 2006 et l’inauguration de sa filiale guinéenne en 2011.',
      en: 'Looking back at BEST Conseils’ growth since its 2006 founding in Ariana and the 2011 launch of its Guinea subsidiary.',
      ar: 'محطات من مسيرة مكتب BEST Conseils منذ تأسيسه في أريانة سنة 2006 وافتتاح فرع غينيا سنة 2011.',
    },
    content: {
      fr: [
        'Fondé en 2006 pour répondre aux besoins croissants de développement des infrastructures, BEST Conseils approche aujourd’hui de ses 20 ans d’existence avec une conviction intacte : l’exigence technique et la proximité terrain font la différence.',
        'L’ouverture de BEST Conseils Guinée en octobre 2011 et la constitution d’un réseau de partenaires pluridisciplinaires en Afrique, en Europe et en Asie nous permettent d’aborder des projets de plus en plus complexes et intégrés.',
      ],
      en: [
        'Founded in 2006 to meet growing infrastructure demand, BEST Conseils now celebrates nearly 20 years built on technical rigor and field presence.',
        'With BEST Conseils Guinée opened in October 2011 and multidisciplinary partners across Africa, Europe, and Asia, we continue delivering integrated infrastructure solutions.',
      ],
      ar: [
        'منذ تأسيسه سنة 2006، واكب مكتب BEST Conseils مسيرة قرابة عشرين عاماً من التميز الهندسي والحضور الميداني.',
        'وبفضل فرع غينيا كوناكري المفتتح سنة 2011 وشبكة الشركاء عبر إفريقيا وأوروبا وآسيا، نواصل إنجاز أضخم المشاريع التنموية.',
      ],
    },
    author: 'Direction Générale',
    authorRole: {
      fr: 'BEST Conseils',
      en: 'BEST Conseils',
      ar: 'الإدارة العامة',
    },
  },
];

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
