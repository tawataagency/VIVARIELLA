export type CategoryId =
  | 'all'
  | 'necklaces'
  | 'bracelets'
  | 'earrings'
  | 'rings'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌ها و زیورآلات منتخب در فروشگاه نمونه ویواریلا',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و چوکر',
    shortTitle: 'گردنبند',
    description: 'گردنبندهای دولایه، پلاک‌های ظریف مرواریدی و چوکرهای مینیمال',
  },
  {
    id: 'bracelets',
    title: 'دستبند و پابند',
    shortTitle: 'دستبند',
    description: 'بنگل‌های صیقلی، دستبندهای زنجیری ظریف و پابندهای تابستانی',
  },
  {
    id: 'earrings',
    title: 'گوشواره و ایرکاف',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای، آویز مروارید طبیعی و ایرکاف‌های مدرن',
  },
  {
    id: 'rings',
    title: 'انگشتر و بندانگشتی',
    shortTitle: 'انگشتر',
    description: 'پک‌های انگشتر چندتایی، مدل‌های نگین‌دار و سیگنت مینیمال',
  },
  {
    id: 'sets',
    title: 'ست هدیه و اکسسوری',
    shortTitle: 'هدیه',
    description: 'باکس‌های هدیه مخملی، اکسسوری مو و ست‌های هماهنگ زنانه و دخترانه',
  },
];
