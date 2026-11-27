import type { CareerOpening } from '@/types';

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'ing-routes-senior',
    title: {
      fr: 'Ingénieur Routier / Chef de Projet Études (H/F)',
      en: 'Senior Highway Design Engineer / Project Manager',
      ar: 'مهندس أول في تصميم الطرقات / رئيس مشروع',
    },
    location: {
      fr: 'Ariana, Tunisie (déplacements ponctuels Afrique)',
      en: 'Ariana, Tunisia (occasional Africa travel)',
      ar: 'أريانة، تونس (مع تنقلات ظرفية بإفريقيا)',
    },
    contractType: { fr: 'CDI — Temps plein', en: 'Permanent — Full-time', ar: 'عقد دائم — دوام كامل' },
    experience: { fr: '5 à 10 ans', en: '5–10 years', ar: '5 إلى 10 سنوات' },
    department: { fr: 'Pôle Transport', en: 'Transport Division', ar: 'قطب النقل' },
    summary: {
      fr: 'Pilotage des études APS/APD/DCE de routes, voies rapides et échangeurs sous AutoCAD Civil 3D et Covadis.',
      en: 'Lead APS/APD/DCE highway and interchange design studies using AutoCAD Civil 3D and Covadis.',
      ar: 'قيادة دراسات الطرقات والمحولات باستخدام برمجيات Civil 3D وCovadis.',
    },
    requirements: {
      fr: [
        'Diplôme d’ingénieur en génie civil / VRD',
        'Maîtrise avancée de Civil 3D, Covadis ou Mensura',
        'Expérience sur dossiers d’appels d’offres nationaux ou bailleurs',
      ],
      en: [
        'Civil engineering degree',
        'Advanced proficiency in Civil 3D, Covadis, or Mensura',
        'Experience in national and donor-funded road tenders',
      ],
      ar: [
        'شهادة مهندس في الهندسة المدنية',
        'إتقان متقدم لبرمجيات Civil 3D وCovadis',
        'خبرة في ملفات طلب العروض الوطنية والدولية',
      ],
    },
  },
  {
    id: 'ing-oa-structures',
    title: {
      fr: 'Ingénieur Ouvrages d’Art & Structures (H/F)',
      en: 'Bridge & Structural Engineer',
      ar: 'مهندس منشآت فنية وهياكل',
    },
    location: { fr: 'Ariana, Tunisie', en: 'Ariana, Tunisia', ar: 'أريانة، تونس' },
    contractType: { fr: 'CDI — Temps plein', en: 'Permanent — Full-time', ar: 'عقد دائم — دوام كامل' },
    experience: { fr: '4 à 8 ans', en: '4–8 years', ar: '4 إلى 8 سنوات' },
    department: { fr: 'Pôle Structures & OA', en: 'Structures Division', ar: 'قطب الهياكل والمنشآت' },
    summary: {
      fr: 'Dimensionnement de ponts, dalots, fondations profondes et bâtiments industriels sous CSI Bridge et Robot.',
      en: 'Structural design of bridges, culverts, deep foundations, and industrial buildings using CSI Bridge and Robot.',
      ar: 'تصميم وحساب الجسور والمنشآت المائية والأساسات العميقة والمباني الصناعية.',
    },
    requirements: {
      fr: [
        'Ingénieur génie civil spécialité structures / ouvrages d’art',
        'Maîtrise des Eurocodes, Robot Structural Analysis et CSI Bridge / SAP2000',
        'Capacité de revue des plans d’exécution (visa)',
      ],
      en: [
        'Structural / Civil engineering degree',
        'Proficiency in Eurocodes, Autodesk Robot, and CSI Bridge / SAP2000',
        'Experience reviewing contractor shop drawings',
      ],
      ar: [
        'شهادة مهندس اختصاص هياكل ومنشآت فنية',
        'إتقان المعايير الأوروبية وبرمجيات Robot وCSI Bridge',
        'خبرة في مراجعة مخططات التنفيذ',
      ],
    },
  },
  {
    id: 'ing-hydraulique',
    title: {
      fr: 'Ingénieur Hydraulicien & Hydrologue (H/F)',
      en: 'Hydraulic & Hydrology Engineer',
      ar: 'مهندس هيدروليك وهيدرولوجيا',
    },
    location: { fr: 'Ariana, Tunisie', en: 'Ariana, Tunisia', ar: 'أريانة، تونس' },
    contractType: { fr: 'CDI — Temps plein', en: 'Permanent — Full-time', ar: 'عقد دائم — دوام كامل' },
    experience: { fr: '3 à 7 ans', en: '3–7 years', ar: '3 إلى 7 سنوات' },
    department: { fr: 'Pôle Eau & Environnement', en: 'Water & Environment', ar: 'قطب المياه والبيئة' },
    summary: {
      fr: 'Modélisation des crues 1D/2D, assainissement pluvial urbain et dimensionnement des réseaux VRD.',
      en: '1D/2D flood modeling, urban stormwater master plans, and VRD water network sizing.',
      ar: 'نمذجة الفيضانات وتصريف مياه الأمطار الحضرية وشبكات المياه.',
    },
    requirements: {
      fr: [
        'Ingénieur en hydraulique / génie rural / génie civil',
        'Maîtrise de HEC-RAS, HEC-HMS, SWMM, EPANET et QGIS',
        'Rédaction technique soignée en français et anglais souhaitée',
      ],
      en: [
        'Hydraulic or civil engineering degree',
        'Proficiency in HEC-RAS, HEC-HMS, SWMM, EPANET, and QGIS',
        'Strong technical writing in French and English',
      ],
      ar: [
        'شهادة مهندس في الهيدروليك أو الهندسة المدنية',
        'إتقان برمجيات HEC-RAS وHEC-HMS وSWMM وQGIS',
        'قدرة ممتازة على التحرير التقني',
      ],
    },
  },
  {
    id: 'chef-mission-controle-guinee',
    title: {
      fr: 'Chef de Mission Contrôle Travaux Routiers (H/F)',
      en: 'Resident Team Leader — Highway Supervision',
      ar: 'رئيس مهمة مراقبة أشغال الطرقات (غينيا)',
    },
    location: {
      fr: 'Conakry & Régions — BEST Conseils Guinée',
      en: 'Conakry & Regions — BEST Conseils Guinea',
      ar: 'كوناكري والجهات — فرع غينيا',
    },
    contractType: { fr: 'Contrat de mission / Expatriation', en: 'Project contract', ar: 'عقد مهمة ميدانية' },
    experience: { fr: '10 ans et plus', en: '10+ years', ar: '10 سنوات فأكثر' },
    department: { fr: 'Pôle Supervision Internationale', en: 'International Supervision', ar: 'قطب المراقبة الدولية' },
    summary: {
      fr: 'Direction d’équipe résidente de contrôle des travaux routiers et ouvrages d’art financés par les bailleurs en Afrique de l’Ouest.',
      en: 'Lead resident supervision teams for donor-funded road and bridge construction works in West Africa.',
      ar: 'قيادة فريق مراقبة مقيم لأوراش الطرقات والمنشآت الفنية الممولة دولياً في غرب إفريقيا.',
    },
    requirements: {
      fr: [
        'Ingénieur génie civil sénior avec références avérées en Afrique subsaharienne',
        'Expérience sur projets BAD, BOAD, BADEA ou Banque Mondiale',
        'Maîtrise des procédures FIDIC et du reporting mensuel bailleurs',
      ],
      en: [
        'Senior civil engineer with proven Sub-Saharan Africa supervision references',
        'Experience on AfDB, BOAD, BADEA, or World Bank projects',
        'Familiarity with FIDIC contracts and donor monthly reporting',
      ],
      ar: [
        'مهندس أول في الهندسة المدنية بخبرة ميدانية في إفريقيا جنوب الصحراء',
        'تجربة في مشاريع BAD وBOAD أو البنك الدولي',
        'إلمام بعقود FIDIC والتقارير الشهرية للممولين',
      ],
    },
  },
];
