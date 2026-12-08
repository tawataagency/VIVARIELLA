export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'vivariella',
  persianName: 'ویواریلا',
  latinName: 'VIVARIELLA',
  domainTitle: 'اکسسوری، بدلیجات و زیورآلات زنانه و دخترانه',
  slogan: 'ظرافت در جزئیات، درخشش استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ویواریلا برای معرفی انواع گردنبند، دستبند، گوشواره، انگشتر و اکسسوری‌های مینیمال و ترند زنانه و دخترانه، ویژه تکمیل استایل شخصی و هدایای ماندگار.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/804365538_18106039729987989_1143517444768123663_n_dd8af5a0.jpg`,
  palette: {
    primary: '#141414',
    primaryHover: '#2b2b2b',
    primarySoft: 'rgba(20, 20, 20, 0.08)',
    secondary: '#2d5a46',
    background: '#f4f2ee',
    surface: '#ffffff',
    surfaceAlt: '#eae7e1',
    text: '#141414',
    muted: '#666460',
    border: '#dfdcd5',
    dark: '#141414',
    darkElevated: '#22211f',
  },
  searchKeywords: [
    'گردنبند مروارید',
    'دستبند بنگل',
    'گوشواره حلقه‌ای',
    'ست انگشتر',
    'پابند زنجیری',
    'باکس هدیه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
