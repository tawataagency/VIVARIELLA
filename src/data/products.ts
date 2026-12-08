import type { CategoryId } from './categories';

import layeredNecklaceImg from '../assets/images/product_layered_necklace_1796733217589.jpg';
import minimalBraceletImg from '../assets/images/product_minimal_bracelet_1796733217742.jpg';
import pearlEarringsImg from '../assets/images/product_pearl_earrings_1796733218374.jpg';
import stackingRingsImg from '../assets/images/product_stacking_rings_1796733218359.jpg';
import giftSetImg from '../assets/images/product_jewelry_giftset_1796733218431.jpg';
import chokerBarSvg from '../assets/images/product_choker_bar.svg';
import ankletChainSvg from '../assets/images/product_anklet_chain.svg';
import earCuffDuoSvg from '../assets/images/product_earcuff_duo.svg';
import hairClawSvg from '../assets/images/product_hair_claw.svg';
import signetRingSvg from '../assets/images/product_signet_ring.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'vivariella-pearl-layered-necklace',
    title: 'گردنبند دولایه مروارید و زنجیر ظریف ویواریلا',
    englishModel: 'VIVARIELLA Aura Pearl Layered',
    brandName: 'VIVARIELLA',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: layeredNecklaceImg,
    gallery: [layeredNecklaceImg, chokerBarSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'انتخاب طراح',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند دولایه مینیمال با آویز مروارید سفید و زنجیر ظریف قابل تنظیم برای استایل روزمره و مجلسی.',
    fullDescription:
      'مدل نمونه Aura Pearl برای نمایش ترکیب ظریف زنجیر دوپله و آویز مروارید در فروشگاه ویواریلا طراحی شده است. این طراحی سبک و مینیمال به‌راحتی با یقه باز، شومیز و استایل‌های لایه‌ای ست می‌شود و قفل خرچنگی همراه با زنجیر تنظیم طول دارد.',
    variants: [
      {
        id: 'aura-gold-40',
        label: 'طلایی شامپاینی · ۴۰ + ۵ سانتی‌متر',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c89e60',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '40 + 5 cm',
        price: 580000,
        originalPrice: 690000,
        stock: 12,
        image: layeredNecklaceImg,
      },
      {
        id: 'aura-rose-45',
        label: 'رزگلد ملایم · ۴۵ + ۵ سانتی‌متر',
        colorName: 'رزگلد ملایم',
        colorHex: '#b97a63',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '45 + 5 cm',
        price: 610000,
        originalPrice: 690000,
        stock: 7,
        image: layeredNecklaceImg,
      },
      {
        id: 'aura-silver-45',
        label: 'نقره‌ای روشن · ۴۵ + ۵ سانتی‌متر',
        colorName: 'نقره‌ای روشن',
        colorHex: '#94a3b8',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '45 + 5 cm',
        price: 590000,
        stock: 0,
        image: layeredNecklaceImg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'گردنبند دولایه با آویز مروارید پرورشی' },
      { label: 'جنس پایه', value: 'آلیاژ برنج با آبکاری رنگ ثابت (مشخصات نمایشی)' },
      { label: 'نوع قفل', value: 'قفل خرچنگی همراه با ۵ سانتی‌متر زنجیر تنظیم' },
      { label: 'سبک طراحی', value: 'مینیمال، زنانه و دخترانه' },
      { label: 'نکته نگهداری', value: 'دور از عطر، اسپری مستقیم و رطوبت طولانی نگهداری شود' },
    ],
    faqs: [
      {
        question: 'آیا دو زنجیر این گردنبند به‌هم متصل هستند یا جداگانه بسته می‌شوند؟',
        answer: 'در این مدل نمایشی هر دو ردیف به یک قفل مشترک متصل هستند تا روی گردن جابه‌جا نشوند و گره نخورند.',
      },
      {
        question: 'چگونه طول گردنبند را روی یقه لباس تنظیم کنیم؟',
        answer: 'به کمک ۵ سانتی‌متر زنجیر اضافی انتهای قفل می‌توانید ارتفاع آویز را متناسب با یقه تغییر دهید.',
      },
    ],
  },
  {
    id: 'vivariella-cuff-chain-bracelet',
    title: 'ست دستبند بنگل صیقلی و زنجیر فیگارو ویواریلا',
    englishModel: 'VIVARIELLA Luna Cuff Duo',
    brandName: 'VIVARIELLA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و پابند',
    image: minimalBraceletImg,
    gallery: [minimalBraceletImg, ankletChainSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'ست دو عددی دستبند شامل یک بنگل باز مینیمال و یک دستبند زنجیری ظریف با درخشش ملایم.',
    fullDescription:
      'ست Luna Cuff Duo ترکیب متعادلی از سادگی یک دستبند بنگل صیقلی و ظرافت زنجیر بافت ظریف است. می‌توان هر دو را کنار هم یا به‌صورت تکی همراه ساعت مچی استفاده کرد.',
    variants: [
      {
        id: 'luna-gold-free',
        label: 'طلایی براق · تک‌سایز قابل تنظیم',
        colorName: 'طلایی براق',
        colorHex: '#cfa462',
        optionGroupLabel: 'اندازه مچ',
        optionValue: 'Free Size (16 - 19 cm)',
        price: 540000,
        originalPrice: 640000,
        stock: 15,
        image: minimalBraceletImg,
      },
      {
        id: 'luna-silver-small',
        label: 'نقره‌ای استیل · سایز ظریف',
        colorName: 'نقره‌ای استیل',
        colorHex: '#9ca3af',
        optionGroupLabel: 'اندازه مچ',
        optionValue: 'Small (15 - 17 cm)',
        price: 510000,
        stock: 8,
        image: minimalBraceletImg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۲ عدد (۱ بنگل باز + ۱ دستبند زنجیری)' },
      { label: 'نوع بسته شدن', value: 'بنگل نیمه‌باز قابل تنظیم + قفل طوطی برای زنجیر' },
      { label: 'پرداخت سطح', value: 'آینه‌ای صیقلی و بدون لبه‌های تیز' },
      { label: 'استفاده پیشنهادی', value: 'روزمره، کژوال و ست کنار ساعت مچی' },
    ],
    faqs: [
      {
        question: 'آیا سایز بنگل برای مچ‌های ظریف مناسب است؟',
        answer: 'طراحی نیمه‌باز بنگل اجازه می‌دهد با فشار بسیار ملایم تا چند میلی‌متر متناسب با مچ تنظیم شود.',
      },
    ],
  },
  {
    id: 'vivariella-pearl-hoop-earrings',
    title: 'گوشواره حلقه‌ای بافت‌دار با آویز مروارید ویواریلا',
    englishModel: 'VIVARIELLA Solis Pearl Hoops',
    brandName: 'VIVARIELLA',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: pearlEarringsImg,
    gallery: [pearlEarringsImg, earCuffDuoSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'گوشواره حلقه‌ای سبک با بافت ظریف دست‌ساز و آویز جداشدنی مروارید سفید.',
    fullDescription:
      'Solis Pearl Hoops ترکیبی از حلقه کلاسیک طلایی و آویز لطیف مرواریدی است. آویز مروارید را می‌توان از حلقه جدا کرد تا در موقعیت‌های روزمره از خود حلقه به‌تنهایی استفاده شود.',
    variants: [
      {
        id: 'solis-gold-18',
        label: 'طلایی و مروارید سفید · قطر ۱۸ میلی‌متر',
        colorName: 'طلایی و مروارید سفید',
        colorHex: '#c89e60',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '18 mm · آویز جداشدنی',
        price: 460000,
        originalPrice: 540000,
        stock: 14,
        image: pearlEarringsImg,
      },
      {
        id: 'solis-rose-24',
        label: 'رزگلد و مروارید کرم · قطر ۲۴ میلی‌متر',
        colorName: 'رزگلد و مروارید کرم',
        colorHex: '#b97a63',
        optionGroupLabel: 'قطر حلقه',
        optionValue: '24 mm · آویز جداشدنی',
        price: 495000,
        stock: 6,
        image: pearlEarringsImg,
      },
    ],
    specs: [
      { label: 'وزن تقریبی هر جفت', value: '۶.۵ گرم (سبک برای استفاده طولانی)' },
      { label: 'نوع قفل', value: 'قفل لولایی کلیکی مخفی' },
      { label: 'قابلیت کاربردی', value: 'امکان استفاده دو حالته (با آویز مروارید یا حلقه ساده)' },
      { label: 'پوشش میله', value: 'سطح صاف و ضدحساسیت نمایشی' },
    ],
    faqs: [
      {
        question: 'آیا وزن گوشواره باعث کشیدگی نرمه گوش می‌شود؟',
        answer: 'طراحی توخالی و سبک حلقه باعث شده در استفاده چندساعته فشار محسوسی ایجاد نشود.',
      },
    ],
  },
  {
    id: 'vivariella-trio-stacking-rings',
    title: 'پک سه‌تایی انگشتر مینیمال نگین‌دار ویواریلا',
    englishModel: 'VIVARIELLA Trio Stack Rings',
    brandName: 'VIVARIELLA',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و بندانگشتی',
    image: stackingRingsImg,
    gallery: [stackingRingsImg, signetRingSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'سه حلقه ظریف با بافت طنابی، چکش‌کاری‌شده و تک‌نگین زیرکونیا مناسب چیدمان روی یک یا چند انگشت.',
    fullDescription:
      'پک سه‌تایی Trio Stack برای علاقه‌مندان به ترکیب دو رنگ طلایی و نقره‌ای طراحی شده است. می‌توانید هر سه حلقه را به‌صورت پله‌ای روی یک انگشت بیندازید یا بین انگشت‌های دست تقسیم کنید.',
    variants: [
      {
        id: 'trio-mix-6',
        label: 'ترکیب طلایی و نقره‌ای · سایز ۶',
        colorName: 'ترکیب طلایی و نقره‌ای',
        colorHex: '#c89e60',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 6 (16.5 mm)',
        price: 390000,
        originalPrice: 465000,
        stock: 18,
        image: stackingRingsImg,
      },
      {
        id: 'trio-gold-7',
        label: 'تمام طلایی · سایز ۷',
        colorName: 'تمام طلایی',
        colorHex: '#b08446',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 7 (17.3 mm)',
        price: 390000,
        stock: 9,
        image: stackingRingsImg,
      },
      {
        id: 'trio-silver-8',
        label: 'تمام نقره‌ای · سایز ۸',
        colorName: 'تمام نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'سایز انگشتر',
        optionValue: 'Size 8 (18.1 mm)',
        price: 375000,
        stock: 0,
        image: stackingRingsImg,
      },
    ],
    specs: [
      { label: 'محتوای پک', value: '۳ عدد انگشتر هماهنگ (طاقچه‌ای، طنابی و تک‌نگین)' },
      { label: 'نوع نگین', value: 'نگین زیرکونیا با تراش گرد و فریم محافظ' },
      { label: 'ضخامت حلقه', value: '۱.۵ تا ۲ میلی‌متر' },
    ],
    faqs: [
      {
        question: 'چگونه سایز مناسب انگشتر را انتخاب کنیم؟',
        answer: 'قطر داخلی یک انگشتر متناسب خود را با خط‌کش اندازه‌گیری کنید و با عدد میلی‌متری کنار هر سایز تطبیق دهید.',
      },
    ],
  },
  {
    id: 'vivariella-heart-gift-box',
    title: 'ست هدیه مخملی گردنبند و گوشواره قلب ویواریلا',
    englishModel: 'VIVARIELLA Velvet Heart Set',
    brandName: 'VIVARIELLA',
    categoryId: 'sets',
    categoryLabel: 'ست هدیه و اکسسوری',
    image: giftSetImg,
    gallery: [giftSetImg, layeredNecklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'مناسب هدیه',
    bestSellerRank: 5,
    shortDescription:
      'باکس مخملی عاجی‌رنگ شامل گردنبند ظریف و گوشواره میخی طرح قلب سه بعدی همراه با روبان ساتن.',
    fullDescription:
      'اگر به دنبال یک هدیه شیک و آماده تقدیم هستید، ست Velvet Heart در جعبه‌ای مخملی با رنگ خنثی و گرم چیدمان شده است تا بدون نیاز به بسته‌بندی مجزا، تجربه‌ای دلنشین بسازد.',
    variants: [
      {
        id: 'heart-gold-box',
        label: 'طلایی در باکس مخمل عاجی',
        colorName: 'طلایی شامپاینی',
        colorHex: '#c89e60',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'باکس مخملی + روبان ساتن',
        price: 780000,
        originalPrice: 920000,
        stock: 10,
        image: giftSetImg,
      },
      {
        id: 'heart-rose-box',
        label: 'رزگلد در باکس مخمل عاجی',
        colorName: 'رزگلد ملایم',
        colorHex: '#b97a63',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'باکس مخملی + روبان ساتن',
        price: 795000,
        stock: 5,
        image: giftSetImg,
      },
    ],
    specs: [
      { label: 'اقلام داخل باکس', value: '۱ گردنبند قلب + ۱ جفت گوشواره میخی قلب' },
      { label: 'جنس جعبه', value: 'مخمل نرم رنگ عاجی با جایگاه نگه‌دارنده مجزا' },
      { label: 'طول زنجیر گردنبند', value: '۴۲ سانتی‌متر + ۴ سانتی‌متر زنجیر تنظیم' },
      { label: 'مناسبت پیشنهادی', value: 'تولد، سالگرد، روز دختر و هدایای دوستانه' },
    ],
    faqs: [
      {
        question: 'آیا بسته‌بندی هدیه همراه محصول ارسال می‌شود؟',
        answer: 'در این محصول نمونه، جعبه مخملی و روبان ساتن به‌عنوان بخش اصلی ست تعریف شده است.',
      },
    ],
  },
  {
    id: 'vivariella-choker-bar-necklace',
    title: 'چوکر زنجیری و پلاک خطی مینیمال ویواریلا',
    englishModel: 'VIVARIELLA Line Bar Choker',
    brandName: 'VIVARIELLA',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و چوکر',
    image: chokerBarSvg,
    gallery: [chokerBarSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'چوکر ظریف با پلاک میله‌ای صیقلی، مناسب استایل‌های روزمره و لایه‌بندی زیر گردنبندهای بلند.',
    fullDescription:
      'Line Bar Choker یک قطعه پایه در جعبه زیورآلات است که به‌تنهایی جلوه‌ای تمیز و مدرن دارد و در ترکیب با گردنبندهای آویزدار، لایه اول زیبایی ایجاد می‌کند.',
    variants: [
      {
        id: 'choker-gold-38',
        label: 'طلایی مات · ۳۸ + ۵ سانتی‌متر',
        colorName: 'طلایی مات',
        colorHex: '#c89e60',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '38 + 5 cm',
        price: 345000,
        originalPrice: 410000,
        stock: 16,
        image: chokerBarSvg,
      },
      {
        id: 'choker-silver-38',
        label: 'نقره‌ای براق · ۳۸ + ۵ سانتی‌متر',
        colorName: 'نقره‌ای براق',
        colorHex: '#94a3b8',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '38 + 5 cm',
        price: 335000,
        stock: 11,
        image: chokerBarSvg,
      },
    ],
    specs: [
      { label: 'طول پایه', value: '۳۸ سانتی‌متر (چوکر) + ۵ سانتی‌متر زنجیر تنظیم' },
      { label: 'ابعاد پلاک', value: '۲۴ × ۲.۵ میلی‌متر' },
      { label: 'نوع زنجیر', value: 'زنجیر ریز ظریف با انعکاس ملایم نور' },
    ],
    faqs: [
      {
        question: 'آیا برای گردن‌های مختلف قابل تنظیم است؟',
        answer: 'بله، زنجیر امتداد ۵ سانتی‌متری امکان بستن راحت به‌صورت چوکر یا کمی آزادتر را می‌دهد.',
      },
    ],
  },
  {
    id: 'vivariella-anklet-pearl',
    title: 'پابند زنجیری ظریف با مهره‌های مرواریدی ویواریلا',
    englishModel: 'VIVARIELLA Breeze Anklet',
    brandName: 'VIVARIELLA',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و پابند',
    image: ankletChainSvg,
    gallery: [ankletChainSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پابند سبک تابستانی با زنجیر حلقه‌ریز و سه دانه مروارید سفید با قفل قابل تنظیم.',
    fullDescription:
      'پابند Breeze Anklet برای تکمیل استایل‌های بهاری و تابستانی در کنار صندل و کتانی سفید طراحی شده و به لطف زنجیر تنظیم، به‌راحتی روی مچ پا می‌نشیند.',
    variants: [
      {
        id: 'anklet-pearl-std',
        label: 'طلایی ظریف · ۲۲ + ۴ سانتی‌متر',
        colorName: 'طلایی و مروارید',
        colorHex: '#cfa462',
        optionGroupLabel: 'طول پابند',
        optionValue: '22 + 4 cm',
        price: 295000,
        originalPrice: 350000,
        stock: 22,
        image: ankletChainSvg,
      },
    ],
    specs: [
      { label: 'طول کلی', value: '۲۲ سانتی‌متر + ۴ سانتی‌متر زنجیر افزایش سایز' },
      { label: 'تزئینات', value: '۳ عدد مهره مرواریدی ظریف' },
      { label: 'وزن', value: '۴ گرم' },
    ],
    faqs: [
      {
        question: 'آیا اندازه پابند برای مچ پای معمولی مناسب است؟',
        answer: 'بله، بازه ۲۲ تا ۲۶ سانتی‌متر با اکثر سایزهای مچ پا هماهنگ است.',
      },
    ],
  },
  {
    id: 'vivariella-earcuff-duo',
    title: 'جفت ایرکاف مینیمال بدون نیاز به سوراخ گوش ویواریلا',
    englishModel: 'VIVARIELLA Minimal Ear Cuff',
    brandName: 'VIVARIELLA',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره و ایرکاف',
    image: earCuffDuoSvg,
    gallery: [earCuffDuoSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست دو عددی ایرکاف منحنی صیقلی و مرواریددار که بدون نیاز به پیرسینگ روی لبه گوش قرار می‌گیرد.',
    fullDescription:
      'با ایرکاف‌های دوگانه ویواریلا می‌توانید جلوه چندگوشواره‌ای و مدرن را بدون نیاز به سوراخ اضافه روی گوش تجربه کنید و آن‌ها را کنار گوشواره‌های حلقه‌ای خود ست کنید.',
    variants: [
      {
        id: 'earcuff-gold-pair',
        label: 'طلایی براق · قابل تنظیم',
        colorName: 'طلایی براق',
        colorHex: '#cfa462',
        optionGroupLabel: 'نوع نصب',
        optionValue: 'بدون سوراخ · فشاری نرم',
        price: 265000,
        stock: 20,
        image: earCuffDuoSvg,
      },
    ],
    specs: [
      { label: 'تعداد', value: '۱ جفت (۲ طرح مکمل در یک ست)' },
      { label: 'نحوه قرارگیری', value: 'روی غضروف میانی گوش بدون نیاز به سوراخ' },
      { label: 'پوشش انتهایی', value: 'لبه‌های گرد و صیقلی جهت راحتی گوش' },
    ],
    faqs: [
      {
        question: 'چطور ایرکاف را روی گوش محکم کنیم که نیفتد؟',
        answer: 'ابتدا از باریک‌ترین قسمت بالای لبه گوش وارد کنید و سپس به سمت بخش میانی بلغزانید تا به‌آرامی فیکس شود.',
      },
    ],
  },
  {
    id: 'vivariella-hair-claw-pearl',
    title: 'کلیپس موی صدفی و مرواریددار دخترانه ویواریلا',
    englishModel: 'VIVARIELLA Shell Hair Claw',
    brandName: 'VIVARIELLA',
    categoryId: 'sets',
    categoryLabel: 'ست هدیه و اکسسوری',
    image: hairClawSvg,
    gallery: [hairClawSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'کلیپس مو استات صیقلی با طراحی لطیف و مرواریدهای تزئینی برای جمع کردن سریع و شیک مو.',
    fullDescription:
      'این کلیپس موی سبک با فنر مقاوم و دندانه‌های نرم، بدون کشیدن تارهای مو، حجم متوسط تا پر موها را به‌خوبی نگه می‌دارد و ظاهر مرتب و ظریفی می‌سازد.',
    variants: [
      {
        id: 'claw-ivory',
        label: 'عاجی صدفی',
        colorName: 'عاجی صدفی',
        colorHex: '#eadfce',
        optionGroupLabel: 'رنگ بدنه',
        optionValue: 'Ivory Pearl · ۹ سانتی‌متر',
        price: 245000,
        originalPrice: 290000,
        stock: 24,
        image: hairClawSvg,
      },
      {
        id: 'claw-caramel',
        label: 'کاراملی مرمرین',
        colorName: 'کاراملی مرمرین',
        colorHex: '#a1623b',
        optionGroupLabel: 'رنگ بدنه',
        optionValue: 'Caramel Marble · ۹ سانتی‌متر',
        price: 245000,
        stock: 13,
        image: hairClawSvg,
      },
    ],
    specs: [
      { label: 'طول کلیپس', value: '۹ سانتی‌متر' },
      { label: 'جنس بدنه', value: 'استات سلولز براق با فنر فلزی مقاوم' },
      { label: 'مناسب حجم مو', value: 'معمولی تا پرپشت' },
    ],
    faqs: [
      {
        question: 'آیا برای موهای بلند و ضخیم مناسب است؟',
        answer: 'ابعاد ۹ سانتی‌متری و دهانه باز فنر برای جمع کردن موهای متوسط تا بلند مناسب طراحی شده است.',
      },
    ],
  },
  {
    id: 'vivariella-signet-ring',
    title: 'انگشتر سیگنت بیضی مینیمال ویواریلا',
    englishModel: 'VIVARIELLA Oval Signet',
    brandName: 'VIVARIELLA',
    categoryId: 'rings',
    categoryLabel: 'انگشتر و بندانگشتی',
    image: signetRingSvg,
    gallery: [signetRingSvg],
    hasVariants: false,
    shortDescription:
      'انگشتر کلاسیک با صفحه بیضی صیقلی و رکاب نیمه‌باز قابل تنظیم برای استایل مینیمال روزانه.',
    fullDescription:
      'Oval Signet با سطح آینه‌ای ساده و فرم بیضی کلاسیک، جلوه‌ای شیک و امروزی به انگشت اشاره یا انگشت کوچک می‌بخشد و به دلیل طراحی پشت باز با سایزهای مختلف سازگار است.',
    variants: [
      {
        id: 'signet-gold-free',
        label: 'طلایی صیقلی · فری‌سایز',
        colorName: 'طلایی صیقلی',
        colorHex: '#c89e60',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (قابل تنظیم)',
        price: 320000,
        stock: 15,
        image: signetRingSvg,
      },
    ],
    specs: [
      { label: 'فرم صفحه', value: 'بیضی صاف آینه‌ای' },
      { label: 'تنظیم سایز', value: 'رکاب پشت باز (مناسب سایز ۵.۵ تا ۸)' },
      { label: 'سبک', value: 'کلاسیک مدرن، تک‌استفاده یا همراه حلقه‌های باریک' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
