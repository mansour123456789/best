import type { Locale, ExpertiseFamilyId } from '@/types';

export interface NavSubItem {
  label: Record<Locale, string>;
  href: string;
}

export const COMPANY_SUBMENU: NavSubItem[] = [
  {
    label: { fr: 'Qui sommes-nous', en: 'Who we are', ar: 'من نحن' },
    href: '/entreprise/qui-sommes-nous',
  },
  {
    label: { fr: 'Notre équipe', en: 'Our team', ar: 'فريقنا الهندسي' },
    href: '/entreprise/equipe',
  },
  {
    label: { fr: 'Démarche qualité', en: 'Quality approach', ar: 'منهجية الجودة' },
    href: '/entreprise/qualite',
  },
  {
    label: { fr: 'Moyens et outils', en: 'Tools & resources', ar: 'الوسائل والبرمجيات' },
    href: '/entreprise/moyens-et-outils',
  },
  {
    label: { fr: 'Réseau de partenaires', en: 'Partner network', ar: 'شبكة الشركاء' },
    href: '/entreprise/partenaires',
  },
  {
    label: { fr: 'Clients et bailleurs de fonds', en: 'Clients & donors', ar: 'الحرفاء والممولون' },
    href: '/entreprise/clients-et-bailleurs',
  },
  {
    label: { fr: 'BEST Conseils Guinée', en: 'BEST Conseils Guinea', ar: 'فرع غينيا كوناكري' },
    href: '/entreprise/guinee',
  },
];

export const EXPERTISE_MEGA_GROUPS: Array<{
  family: ExpertiseFamilyId;
  title: Record<Locale, string>;
  slugs: string[];
}> = [
  {
    family: 'transport',
    title: {
      fr: 'Infrastructures de transport',
      en: 'Transport infrastructure',
      ar: 'البنية التحتية للنقل',
    },
    slugs: [
      'routes-et-autoroutes',
      'ouvrages-d-art',
      'aeroports',
      'ports',
      'chemins-de-fer',
    ],
  },
  {
    family: 'eau-environnement',
    title: {
      fr: 'Eau & Environnement',
      en: 'Water & Environment',
      ar: 'المياه والبيئة',
    },
    slugs: [
      'hydrologie-et-hydraulique',
      'etudes-environnementales',
      'etudes-economiques',
    ],
  },
  {
    family: 'amenagement-batiment',
    title: {
      fr: 'Aménagement & Bâtiment',
      en: 'Urban & Building',
      ar: 'التهيئة والمباني',
    },
    slugs: [
      'amenagement-urbain-et-vrd',
      'routes-rurales',
      'structures-de-batiments',
    ],
  },
  {
    family: 'missions',
    title: {
      fr: 'Missions',
      en: 'Engineering services',
      ar: 'المهام الهندسية',
    },
    slugs: [
      'etudes-et-conception',
      'suivi-et-controle-de-chantier',
      'assistance-technique-et-pilotage',
      'diagnostics-et-expertises',
      'formation',
    ],
  },
];
