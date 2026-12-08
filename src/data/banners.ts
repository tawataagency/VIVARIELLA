import type { CategoryId } from './categories';

import heroJewelryImg from '../assets/images/hero_vivariella_jewelry_1796733220161.jpg';
import layeredNecklaceImg from '../assets/images/product_layered_necklace_1796733217589.jpg';
import minimalBraceletImg from '../assets/images/product_minimal_bracelet_1796733217742.jpg';
import pearlEarringsImg from '../assets/images/product_pearl_earrings_1796733218374.jpg';
import stackingRingsImg from '../assets/images/product_stacking_rings_1796733218359.jpg';
import giftSetImg from '../assets/images/product_jewelry_giftset_1796733218431.jpg';
import hairClawSvg from '../assets/images/product_hair_claw.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن مینیمال ویواریلا',
    title: 'ظرافت در جزئیات، درخشش استایل تو',
    subtitle:
      'منتخب گردنبندهای دولایه، گوشواره‌های مروارید و دستبندهای ظریف زنانه و دخترانه برای استایل روزمره و مجلسی',
    ctaLabel: 'مشاهده گردنبند مروارید',
    targetProductId: 'vivariella-pearl-layered-necklace',
    image: heroJewelryImg,
    gradientBg: 'from-[#141414] via-[#1f1f1d] to-[#2e2d2a]',
  },
  {
    id: 'slide-earrings',
    eyebrow: 'ترندهای مروارید و طلایی',
    title: 'گوشواره‌های حلقه‌ای Solis',
    subtitle: 'طراحی دوحالته با آویز مروارید جداشدنی؛ سبک، خوش‌فرم و هماهنگ با استایل‌های مدرن',
    ctaLabel: 'بررسی گوشواره‌ها',
    targetProductId: 'vivariella-pearl-hoop-earrings',
    image: pearlEarringsImg,
    gradientBg: 'from-[#141414] via-[#22211f] to-[#141414]',
  },
  {
    id: 'slide-giftbox',
    eyebrow: 'هدیه‌ای ماندگار و متفاوت',
    title: 'باکس‌های مخملی ویواریلا',
    subtitle: 'ست‌های هماهنگ گردنبند و گوشواره با بسته‌بندی عاجی‌رنگ آماده تقدیم برای مناسبت‌های خاص',
    ctaLabel: 'مشاهده ست‌های هدیه',
    targetCategory: 'sets',
    image: giftSetImg,
    gradientBg: 'from-[#141414] via-[#262522] to-[#191918]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-necklaces',
    tag: 'گردنبند و چوکر',
    title: 'زنجیرهای دولایه و مروارید',
    subtitle: 'ظرافت برای استایل لایه‌ای',
    categoryId: 'necklaces',
    image: layeredNecklaceImg,
    surfaceGradient: 'from-[#141414] via-[#22211f] to-[#34322e]',
  },
  {
    id: 'quad-bracelets',
    tag: 'دستبند و پابند',
    title: 'بنگل‌ها و زنجیرهای ظریف',
    subtitle: 'هماهنگ با ساعت مچی',
    categoryId: 'bracelets',
    image: minimalBraceletImg,
    surfaceGradient: 'from-[#191917] via-[#282724] to-[#3a3833]',
  },
  {
    id: 'quad-rings',
    tag: 'انگشتر و بندانگشتی',
    title: 'ست‌های چندتایی مینیمال',
    subtitle: 'ترکیب طلایی و نقره‌ای',
    categoryId: 'rings',
    image: stackingRingsImg,
    surfaceGradient: 'from-[#141414] via-[#201f1d] to-[#302e2a]',
  },
  {
    id: 'quad-sets',
    tag: 'اکسسوری و هدیه',
    title: 'باکس هدیه و کلیپس صدفی',
    subtitle: 'انتخاب‌های شیک و به‌روز',
    categoryId: 'sets',
    image: hairClawSvg,
    surfaceGradient: 'from-[#1c1b19] via-[#2a2926] to-[#141414]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-pearl', name: 'Pearl Edit', subtitle: 'مرواریدهای لطیف و کلاسیک' },
  { id: 'c-minimal', name: 'Minimal Line', subtitle: 'خطوط ساده و ظریف روزانه' },
  { id: 'c-layered', name: 'Layered Chains', subtitle: 'گردنبندهای چندلایه ترند' },
  { id: 'c-hoops', name: 'Hoop Studio', subtitle: 'گوشواره‌های حلقه‌ای سبک' },
  { id: 'c-stacking', name: 'Stacking Rings', subtitle: 'پک‌های انگشتر هماهنگ' },
  { id: 'c-velvet', name: 'Velvet Gift', subtitle: 'باکس‌های مخملی هدیه' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-cuff', name: 'Bangle & Cuff', subtitle: 'بنگل‌های صیقلی مدرن' },
  { id: 'c-earcuff', name: 'Ear Cuff', subtitle: 'اکسسوری گوش بدون پیرسینگ' },
  { id: 'c-anklet', name: 'Breeze Anklet', subtitle: 'پابندهای ظریف زنجیری' },
  { id: 'c-hair', name: 'Hair Atelier', subtitle: 'کلیپس‌های صدفی و نگین‌دار' },
  { id: 'c-rose', name: 'Rose Bronze', subtitle: 'طیف رنگ گرم رزگلد' },
  { id: 'c-silver', name: 'Pure Tone', subtitle: 'استایل خنثی و نقره‌ای' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-necklaces',
    title: 'گردنبندها و پلاک‌های ظریف',
    subtitle: 'از چوکرهای خطی تا زنجیرهای دولایه مرواریدی',
    categoryId: 'necklaces',
    image: layeredNecklaceImg,
  },
  {
    id: 'spot-earrings',
    title: 'گوشواره و ست‌های انگشتر',
    subtitle: 'جزئیاتی درخشان برای تکمیل استایل شخصی شما',
    categoryId: 'earrings',
    image: pearlEarringsImg,
  },
];
