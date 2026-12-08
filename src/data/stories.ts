import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'gem'
  | 'sparkles'
  | 'heart'
  | 'gift'
  | 'circle'
  | 'star'
  | 'sun'
  | 'crown';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-pearl-necklace',
    title: 'گردنبند مروارید',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'گردنبند دولایه Aura Pearl',
        caption: 'ترکیب دو زنجیر ظریف با آویز مروارید سفید، مناسب استایل روزمره و مهمانی.',
        accentLabel: 'کالکشن مروارید',
        targetProductId: 'vivariella-pearl-layered-necklace',
        gradientClass: 'from-[#141414] via-[#262522] to-[#141414]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ طلایی، رزگلد و نقره‌ای',
        caption: 'در صفحه محصول می‌توانید رنگ، طول زنجیر و موجودی هر نسخه را بررسی کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'vivariella-pearl-layered-necklace',
        gradientClass: 'from-[#191917] via-[#2e2d2a] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-hoops',
    title: 'گوشواره Solis',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'یک گوشواره، دو استایل متفاوت',
        caption: 'آویز مروارید گوشواره‌های Solis به‌راحتی جدا می‌شود تا حلقه ساده هم داشته باشید.',
        accentLabel: 'گوشواره دوحالته',
        targetProductId: 'vivariella-pearl-hoop-earrings',
        gradientClass: 'from-[#141414] via-[#252422] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-rings',
    title: 'ست انگشتر',
    icon: 'crown',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پک سه‌تایی انگشتر مینیمال',
        caption: 'سه حلقه هماهنگ با بافت طنابی و تک‌نگین درخشان برای چیدمان آزاد روی دست.',
        accentLabel: 'انگشترهای پله‌ای',
        targetProductId: 'vivariella-trio-stacking-rings',
        gradientClass: 'from-[#141414] via-[#282724] to-[#1c1b19]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'باکس هدیه',
    icon: 'gift',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'هدیه‌ای ظریف در باکس مخملی',
        caption: 'ست گردنبند و گوشواره قلب با جعبه عاجی و روبان ساتن آماده تقدیم.',
        accentLabel: 'پیشنهاد هدیه',
        targetProductId: 'vivariella-heart-gift-box',
        gradientClass: 'from-[#181816] via-[#2c2b28] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-bracelet',
    title: 'ست بنگل',
    icon: 'circle',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بنگل صیقلی و زنجیر ظریف',
        caption: 'طراحی نیمه‌باز قابل تنظیم برای نشستن راحت روی مچ دست و ست شدن با ساعت.',
        accentLabel: 'دستبند و بنگل',
        targetProductId: 'vivariella-cuff-chain-bracelet',
        gradientClass: 'from-[#141414] via-[#242321] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-earcuff',
    title: 'ایرکاف مدرن',
    icon: 'star',
    slides: [
      {
        id: 'st-6-1',
        headline: 'جلوه چندگوشواره‌ای بدون پیرسینگ',
        caption: 'جفت ایرکاف سبک و صیقلی ویواریلا با لبه‌های نرم برای استفاده راحت.',
        accentLabel: 'اکسسوری گوش',
        targetProductId: 'vivariella-earcuff-duo',
        gradientClass: 'from-[#141414] via-[#22211f] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-anklet',
    title: 'پابند ظریف',
    icon: 'sun',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پابند زنجیری با مهره مروارید',
        caption: 'طراحی سبک و تابستانی با زنجیر تنظیم طول برای استفاده روزانه.',
        accentLabel: 'استایل تابستانی',
        targetProductId: 'vivariella-anklet-pearl',
        gradientClass: 'from-[#171715] via-[#2b2a27] to-[#141414]',
      },
    ],
  },
  {
    id: 'story-hair',
    title: 'کلیپس صدفی',
    icon: 'heart',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کلیپس موی صدفی و مرواریددار',
        caption: 'اکسسوری مو از جنس استات براق برای جمع کردن مرتب مو بدون آسیب به تار مو.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'vivariella-hair-claw-pearl',
        gradientClass: 'from-[#141414] via-[#262522] to-[#141414]',
      },
    ],
  },
];
