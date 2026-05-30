export type Lang = 'en' | 'ar';

export type ThemeId =
  | 'pure-spec'
  | 'aurora-holo'
  | 'frost-glass'
  | 'onyx'
  | 'brand-gradient'
  | 'mesh-pastel'
  | 'midnight'
  | 'mono-white'
  | 'indigo-wave'
  | 'linkq-signature'
  | 'transparent-glass'
  | 'crystal-liquid-glass'
  | 'boho-glass'
  | 'riyadh-landmarks'
  | 'egypt-landmarks';

export interface CardField {
  id: string;
  type: 'name' | 'title' | 'company' | 'email' | 'phone' | 'website' | 'address' | 'social' | 'custom';
  label: string;
  value: string;
  visible: boolean;
}

export interface AppState {
  lang: Lang;
  theme: ThemeId;
  fields: CardField[];
  profileUrl: string;
  qrDataUrl: string;
  cardFlipped: boolean;
}

export const THEMES: { id: ThemeId; labelEn: string; labelAr: string }[] = [
  { id: 'pure-spec', labelEn: 'Pure Spec', labelAr: 'بيور سبيك' },
  { id: 'aurora-holo', labelEn: 'Aurora Holo', labelAr: 'أورورا هولو' },
  { id: 'frost-glass', labelEn: 'Frost Glass', labelAr: 'زجاج صقيع' },
  { id: 'onyx', labelEn: 'Onyx', labelAr: 'أونيكس' },
  { id: 'brand-gradient', labelEn: 'Brand Gradient', labelAr: 'تدرج العلامة' },
  { id: 'mesh-pastel', labelEn: 'Mesh Pastel', labelAr: 'باستيل شبكي' },
  { id: 'midnight', labelEn: 'Midnight', labelAr: 'منتصف الليل' },
  { id: 'mono-white', labelEn: 'Mono White', labelAr: 'أبيض أحادي' },
  { id: 'indigo-wave', labelEn: 'Indigo Wave', labelAr: 'موجة نيلية' },
  { id: 'linkq-signature', labelEn: 'Linkq Signature', labelAr: 'توقيع لينك' },
  { id: 'transparent-glass', labelEn: 'Transparent Glass', labelAr: 'زجاج شفاف' },
  { id: 'crystal-liquid-glass', labelEn: 'Crystal Liquid Glass', labelAr: 'زجاج بلوري سائل' },
  { id: 'boho-glass', labelEn: 'Boho Glass', labelAr: 'بوهو زجاج' },
  { id: 'riyadh-landmarks', labelEn: 'Riyadh Landmarks', labelAr: 'معالم الرياض' },
  { id: 'egypt-landmarks', labelEn: 'Egypt Landmarks', labelAr: 'معالم مصر' },
];

export const DEFAULT_FIELDS: CardField[] = [
  { id: 'f1', type: 'name', label: 'Full Name', value: 'Sarah Al-Rashid', visible: true },
  { id: 'f2', type: 'title', label: 'Title', value: 'Creative Director', visible: true },
  { id: 'f3', type: 'company', label: 'Company', value: 'Linkq Studio', visible: true },
  { id: 'f4', type: 'email', label: 'Email', value: 'sarah@linkq.app', visible: true },
  { id: 'f5', type: 'phone', label: 'Phone', value: '+966 50 123 4567', visible: true },
  { id: 'f6', type: 'website', label: 'Website', value: 'https://linkq.app', visible: true },
];
