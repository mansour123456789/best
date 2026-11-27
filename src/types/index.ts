export type Locale = 'fr' | 'en' | 'ar';

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type ExpertiseFamilyId =
  | 'transport'
  | 'eau-environnement'
  | 'amenagement-batiment'
  | 'missions';

export interface ExpertiseFaq {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ExpertiseItem {
  slug: string;
  family: ExpertiseFamilyId;
  iconName:
    | 'Route'
    | 'Landmark'
    | 'Plane'
    | 'Anchor'
    | 'TrainFront'
    | 'Droplets'
    | 'Leaf'
    | 'BarChart3'
    | 'Building2'
    | 'MapPin'
    | 'Warehouse'
    | 'Compass'
    | 'HardHat'
    | 'ShieldCheck'
    | 'SearchCheck'
    | 'GraduationCap';
  featuredOnHome: boolean;
  image: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  tagline: LocalizedText;
  intro: LocalizedText;
  activities: LocalizedList;
  deliverables: LocalizedList;
  methodSteps: LocalizedList;
  tools: string[];
  faqs: ExpertiseFaq[];
  keywords: LocalizedList;
}

export interface ExpertiseFamily {
  id: ExpertiseFamilyId;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  client: string;
  clientShort: string;
  donor: string;
  donorShort: string;
  country: LocalizedText;
  countryCode: 'TN' | 'GN' | 'INT';
  region: LocalizedText;
  year: number;
  period: string;
  family: ExpertiseFamilyId;
  expertiseSlug: string;
  missionType: 'etudes' | 'suivi' | 'assistance' | 'mixte';
  missionLabel: LocalizedText;
  scale: string;
  image: string;
  featured: boolean;
  context: LocalizedText;
  challenges: LocalizedText;
  intervention: LocalizedText;
  results: LocalizedText;
  metrics: ProjectMetric[];
  tags: LocalizedList;
}

export interface ClientOrDonor {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  category: 'client' | 'donor';
  country: string;
  sector: LocalizedText;
  alt: LocalizedText;
}

export interface ArticleItem {
  slug: string;
  publishedAt: string;
  readTimeMinutes: number;
  category: LocalizedText;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedList;
  author: string;
  authorRole: LocalizedText;
}

export interface CareerOpening {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  contractType: LocalizedText;
  experience: LocalizedText;
  department: LocalizedText;
  summary: LocalizedText;
  requirements: LocalizedList;
}
