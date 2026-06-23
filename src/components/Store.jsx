import React, { useState, useEffect } from 'react';
import { Search, Plus, Check, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Product Database
const PRODUCTS = [
  {
    id: 1,
    name: 'صفحه مسی ۵۰*۵۰ با ضخامت ۳ میلیمتر با خلوص ۹۹.۹٪',
    enName: 'Pure Copper Plate 50x50cm (3mm)',
    category: 'earthing',
    price: 3850000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['خلوص مسی بالای ۹۹.۹٪', 'ضخامت واقعی ۳ میلیمتر', 'وزن تقریبی ۶.۸ کیلوگرم', 'مناسب چاه ارت استاندارد مسکونی و صنعتی'],
    enSpecs: ['Copper purity > 99.9%', '3mm actual thickness', 'Approx weight 6.8kg', 'Suitable for standard residential & industrial pits'],
    svgType: 'plate'
  },
  {
    id: 2,
    name: 'سیم مسی لخت بدون روکش نمره ۵۰ هفت لا',
    enName: 'Bare Copper Wire size 50 (7-strand)',
    category: 'earthing',
    price: 420000,
    unit: 'متر',
    enUnit: 'meter',
    specs: ['هادی مسی آنیل شده', 'هدایت الکتریکی فوق العاده بالا', 'نمره ۵۰ استاندارد چاه ارت', 'مقاوم در برابر خوردگی خاک'],
    enSpecs: ['Annealed copper conductor', 'Ultra-high electrical conductivity', 'Size 50 grounding standard', 'Corrosion resistant in soil'],
    svgType: 'wire'
  },
  {
    id: 3,
    name: 'میله ارت فولادی با روکش مس قطر ۱۶ طول ۱.۵ متر',
    enName: 'Copper Bonded Steel Earth Rod 16mm (1.5m)',
    category: 'earthing',
    price: 650000,
    unit: 'شاخه',
    enUnit: 'pc',
    specs: ['مغز فولاد کربن بالا جهت استحکام کوبش', 'روکش مس به ضخامت حداقل ۲۵۰ میکرون', 'اتصال اتمیک مس به فولاد بدون ترک خوردگی', 'دنده شده جهت اتصال طولی'],
    enSpecs: ['High carbon steel core for high strength', 'Copper plating >= 250 microns', 'Atomic copper-steel bond', 'Threaded for sequential extensions'],
    svgType: 'rod'
  },
  {
    id: 4,
    name: 'بنتونیت کاهنده مقاومت زمین (کیسه ۱۵ کیلویی سوپر اکتیو)',
    enName: 'Bentonite Soil Enhancing Clay (15kg Super Active)',
    category: 'earthing',
    price: 120000,
    unit: 'کیسه',
    enUnit: 'bag',
    specs: ['جذب آب بسیار بالا و حفظ رطوبت چاه', 'مقاومت الکتریکی بسیار ناچیز', 'فاقد مواد شیمیایی آلاینده سفره آب زیرزمینی', 'شستشو داده شده و دانه بندی یکنواخت'],
    enSpecs: ['High water absorption & moisture retention', 'Extremely low electrical resistivity', 'Eco-friendly, water table safe', 'Washed & uniform grain size'],
    svgType: 'bentonite'
  },
  {
    id: 5,
    name: 'کلمپ ارت برنجی سایز سیم ۵۰ به صفحه مسی (چهار پیچ)',
    enName: 'Brass Earth Clamp Wire 50 to Plate',
    category: 'earthing',
    price: 95000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['ساخته شده از آلیاژ برنج فورج شده با استحکام بالا', 'پیچ های گالوانیزه مقاوم در برابر زنگ زدگی', 'اتصال محکم الکتریکی سیم به صفحه', 'بدون لق شدگی در طول زمان'],
    enSpecs: ['Forged brass alloy with high strength', 'Rust-resistant galvanized bolts', 'Rock-solid wire-to-plate connection', 'No loosening over time'],
    svgType: 'clamp'
  },
  {
    id: 6,
    name: 'تابلو تست باکس چاه ارت فلزی بارانی با شینه مسی',
    enName: 'Metal Outdoor Earth Test Box with Copper Busbar',
    category: 'earthing',
    price: 320000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['ورق فلزی با رنگ الکترواستاتیک ضد آب', 'مجهز به شینه مسی ۳ سوراخ ضخیم', 'درب لولایی قفل شو بارانی', 'جهت تست دوره ای مقاومت چاه ارت'],
    enSpecs: ['Waterproof electrostatic painted steel sheet', 'Thick 3-hole copper busbar included', 'Lockable hinged weatherproof cover', 'For periodic earth resistance testing'],
    svgType: 'testbox'
  },
  {
    id: 7,
    name: 'صاعقه‌گیر الکترونیکی خازنی فرانسوی LPI شعاع ۶۰ متر',
    enName: 'LPI Active Electronic Lightning Rod (60m radius)',
    category: 'lightning',
    price: 18500000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['عملکرد خازنی مستقل بدون نیاز به باتری', 'شعاع پوشش تا ۶۰ متر در کلاس حفاظتی ۴', 'بدنه استیل ضد زنگ ۳۱۶ مقاوم در برابر رعد و برق', 'استاندارد فرانسوی NFC 17-102'],
    enSpecs: ['Self-charging capacitive cell (no battery)', 'Up to 60m protection radius (Class IV)', '316 stainless steel heavy-duty body', 'French NFC 17-102 standard compliant'],
    svgType: 'lightningrod'
  },
  {
    id: 8,
    name: 'شمارنده صاعقه‌گیر دیجیتال (کانتر صاعقه الکترونیکی)',
    enName: 'Digital Lightning Strike Counter',
    category: 'lightning',
    price: 4200000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['ثبت تعداد صاعقه های اصابت کرده به دکل', 'عملکرد القایی بدون افت ولتاژ در هادی میانی', 'نمایشگر دیجیتال LCD با طول عمر باتری ۱۰ سال', 'مقاوم در برابر نفوذ گرد و غبار و باران IP67'],
    enSpecs: ['Logs count of strikes hit on mast', 'Inductive sensing without voltage drop', 'Digital LCD display with 10-year battery', 'Dust & waterproof IP67 rating'],
    svgType: 'counter'
  },
  {
    id: 9,
    name: 'چراغ سولار صاعقه‌گیر دکل چشمک زن خورشیدی LED',
    enName: 'Solar Blinking Mast Obstruction LED Light',
    category: 'lightning',
    price: 850000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['تامین برق مستقل توسط پنل خورشیدی داخلی', 'سنسور نوری اتوماتیک روشن شونده در شب', 'حباب پلی کربنات نشکن ضد اشعه UV', 'ال ای دی های پرقدرت با دید ۳۶۰ درجه'],
    enSpecs: ['Self-powered by built-in solar panels', 'Auto day/night photo sensor switch', 'Unbreakable UV-resistant polycarbonate dome', 'High-intensity LEDs with 360-degree visibility'],
    svgType: 'solarlight'
  },
  {
    id: 10,
    name: 'ارت تستر دیجیتال کیوریتسو ژاپن مدل ۴۱۰۵A اصلی',
    enName: 'Kyoritsu 4105A Digital Earth Tester',
    category: 'testers',
    price: 9450000,
    unit: 'دستگاه',
    enUnit: 'unit',
    specs: ['اندازه گیری مقاومت زمین به روش ۲ سیمه و ۳ سیمه', 'محدوده مقاومت تا ۲۰۰۰ اهم', 'مقاوم در برابر گرد و غبار و رطوبت IP54', 'همراه با کابل های تست و میخ های کمکی اورجینال'],
    enSpecs: ['Earth resistance test via 2-wire & 3-wire', 'Resistance range up to 2000 Ohms', 'Dust and moisture resistant IP54 case', 'Includes original test leads & aux spikes'],
    svgType: 'tester'
  },
  {
    id: 11,
    name: 'ارت سنج کلمپی هیوکی ژاپن مدل FT6380-50 بلوتوث دار',
    enName: 'Hioki FT6380-50 Clamp-on Earth Tester',
    category: 'testers',
    price: 24500000,
    unit: 'دستگاه',
    enUnit: 'unit',
    specs: ['اندازه گیری مقاومت زمین بدون نیاز به کوبیدن میخ کمکی', 'سایز دهانه کلمپ ۳۲ میلیمتر', 'دارای بلوتوث جهت انتقال اطلاعات به موبایل', 'دقت فوق العاده بالا ساخت ژاپن'],
    enSpecs: ['Clamp-on measurement (no aux spikes needed)', 'Core clamp diameter size 32mm', 'Bluetooth wireless data transfer to mobile', 'Precision instrument made in Japan'],
    svgType: 'clamp-tester'
  },
  {
    id: 12,
    name: 'سرج ارستر تک پل کلاس ۱+۲ برند OBO آلمان مدل V50',
    enName: 'OBO V50 Class I+II Single Pole Surge Arrester',
    category: 'surge',
    price: 3150000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['حفاظت در برابر اضافه ولتاژهای صاعقه و سوئیچینگ', 'جریان تخلیه ضربه ای صاعقه تا ۵۰ کیلو آمپر', 'قابلیت نصب آسان روی ریل مینیاتوری DIN', 'ساخت کمپانی OBO Bettermann آلمان'],
    enSpecs: ['Protects against lightning & switching spikes', 'Surge discharge current up to 50kA', 'Easy installation on DIN-rail tracks', 'Made by OBO Bettermann Germany'],
    svgType: 'arrester'
  },
  {
    id: 13,
    name: 'سرج ارستر خورشیدی DC کلاس ۲ برند OBO آلمان مخصوص پنل',
    enName: 'OBO PV Solar DC Class II Surge Arrester',
    category: 'surge',
    price: 2850000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['ویژه حفاظت از اینورتر و پنل های خورشیدی', 'ولتاژ کارکرد تا ۱۰۰۰ ولت مستقیم (DC)', 'مجهز به نشانگر سلامت فیزیکی خشاب', 'تایپ ۲ حفاظتی برای سیستمهای فتوولتائیک'],
    enSpecs: ['Specifically protects solar panels & inverters', 'Working voltage up to 1000V DC', 'Equipped with physical health cartridge status window', 'Type II protection for PV arrays'],
    svgType: 'solar-arrester'
  },
  {
    id: 14,
    name: 'قالب گرافیتی جوش کدولد اتصال سیم ۵۰ به صفحه مسی',
    enName: 'Exothermic Cadweld Graphite Mold (Wire 50 to Plate)',
    category: 'cadweld',
    price: 1100000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['ساخته شده از گرافیت با کیفیت جهت تحمل حرارت بالا', 'طول عمر بالای ۵۰ بار جوش کاری مداوم', 'ایجاد اتصال همگن بدون افزایش مقاومت الکتریکی', 'بدون ایجاد درز یا حباب در محل اتصال'],
    enSpecs: ['Premium graphite material handles extreme heat', 'Lifespan of over 50 continuous welds', 'Creates homogeneous junction without resistivity', 'No pores or air bubbles in weld joint'],
    svgType: 'mold'
  },
  {
    id: 15,
    name: 'پودر جوش کدولد مخلوط اکسید مس و آلومینیوم (کیسه ۹۰ گرمی)',
    enName: 'Cadweld Exothermic Welding Powder (90g Bag)',
    category: 'cadweld',
    price: 55000,
    unit: 'عدد',
    enUnit: 'pc',
    specs: ['فرمول ویژه جهت ایجاد مذاب روان و یکنواخت', 'همراه با پولک چشمی و چاشنی احتراق', 'بدون تولید دود سمی و جرقه پراکنده', 'ایجاد جوش بی نقص و براق'],
    enSpecs: ['Special blend for smooth running molten metal', 'Ignition starter capsule & disk included', 'Low smoke, minimal spark scatter formula', 'Creates a flawless shiny weld bead'],
    svgType: 'powder'
  },
  {
    id: 16,
    name: 'دستکش عایق برق فشار ضعیف کلاس ۰ برند Regeltex فرانسه',
    enName: 'Regeltex Class 0 Low Voltage Insulating Gloves',
    category: 'safety',
    price: 1850000,
    unit: 'جفت',
    enUnit: 'pair',
    specs: ['مقاومت عایقی تا ولتاژ ۱۰۰۰ ولت متناوب', 'ساخته شده از لاتکس طبیعی انعطاف پذیر', 'دارای استانداردهای بین المللی ایمنی برق IEC 60903', 'ارگونومیک عالی جهت کارکرد راحت سیمبان'],
    enSpecs: ['Insulating protection up to 1000V AC', 'Made of highly flexible natural latex', 'Compliant with safety standard IEC 60903', 'Excellent ergonomic fit for line-work dexterity'],
    svgType: 'gloves'
  },
  {
    id: 17,
    name: 'کفپوش عایق برق فشار متوسط ۲۰ کیلوولت ضخامت ۴ میلیمتر',
    enName: '20kV Medium Voltage Electrical Insulating Rubber Sheet',
    category: 'safety',
    price: 980000,
    unit: 'متر',
    enUnit: 'meter',
    specs: ['مخصوص پهن کردن جلوی تابلوهای برق فشار متوسط', 'تست شده تا ولتاژ ۲۰۰۰۰ ولت کارکرد', 'مقاوم در برابر پارگی، سایش و اسیدها', 'دارای تاییدیه پژوهشگاه نیرو'],
    enSpecs: ['Designed for placement in front of MV switchgear panels', 'Tested up to 20kV operational isolation', 'Tear, abrasion, and acid resistant', 'Power Research Institute certified'],
    svgType: 'rubbersheet'
  }
];

const CATEGORIES = [
  { id: 'all', name: 'همه کالاها', enName: 'All Products' },
  { id: 'earthing', name: 'تجهیزات چاه ارت', enName: 'Earthing Equipment' },
  { id: 'lightning', name: 'صاعقه‌گیر الکترونیکی', enName: 'Lightning Protection' },
  { id: 'testers', name: 'ارت سنج و تستر', enName: 'Earth Testers' },
  { id: 'surge', name: 'سرج ارستر', enName: 'Surge Arresters' },
  { id: 'cadweld', name: 'جوش کدولد', enName: 'Cadweld Exothermic' },
  { id: 'safety', name: 'ایمنی برقکاران', enName: 'Electrical Safety' }
];

function Store({ lang, addToCart, searchQuery, setSearchQuery }) {
  const [selectedCat, setSelectedCat] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [addedItemFeedback, setAddedItemFeedback] = useState(null);

  const t = {
    fa: {
      searchPlaceholder: 'جستجو در نام محصول یا کد کالا...',
      noResults: 'هیچ کالایی متناسب با جستجوی شما یافت نشد.',
      sortLabel: 'مرتب‌سازی:',
      sortPopular: 'پرطرفدارترین',
      sortLowHigh: 'ارزان‌ترین به گران‌ترین',
      sortHighLow: 'گران‌ترین به ارزان‌ترین',
      addToCart: 'افزودن به سبد',
      added: 'اضافه شد',
      priceFluctuation: 'به علت نوسانات قیمت مس و ارز در بازار، نرخ نهایی سفارش‌ها صادر می‌شود.',
      specTitle: 'مشخصات فنی کالا:'
    },
    en: {
      searchPlaceholder: 'Search product names or specs...',
      noResults: 'No products matched your search criteria.',
      sortLabel: 'Sort by:',
      sortPopular: 'Popularity',
      sortLowHigh: 'Price: Low to High',
      sortHighLow: 'Price: High to Low',
      addToCart: 'Add to Cart',
      added: 'Added',
      priceFluctuation: 'Due to copper market fluctuations, contact sales for a final quote.',
      specTitle: 'Technical Specifications:'
    }
  };

  const currentT = t[lang];

  // Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter((p) => {
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery = query === '' || 
      p.name.toLowerCase().includes(query) || 
      p.enName.toLowerCase().includes(query) ||
      p.specs.some(s => s.toLowerCase().includes(query)) ||
      p.enSpecs.some(s => s.toLowerCase().includes(query));

    const matchesCat = selectedCat === 'all' || p.category === selectedCat;

    return matchesQuery && matchesCat;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'low-high') return a.price - b.price;
    if (sortBy === 'high-low') return b.price - a.price;
    return a.id - b.id; // default (popular/natural order)
  });

  const handleAddToCartClick = (p) => {
    addToCart(p);
    setAddedItemFeedback(p.id);
    setTimeout(() => {
      setAddedItemFeedback(null);
    }, 1500);
  };

  // Render clean vector diagram matching the item
  const renderProductSVG = (type) => {
    const color = 'var(--accent-copper)';
    const gold = 'var(--accent-gold)';
    const stroke = 'var(--text-secondary)';
    
    switch (type) {
      case 'plate':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="30" width="60" height="50" rx="4" fill={color} opacity="0.8" stroke={color} strokeWidth="2" />
            <line x1="20" y1="38" x2="80" y2="38" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <line x1="20" y1="46" x2="80" y2="46" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <circle cx="50" cy="55" r="8" stroke="#ffffff" strokeWidth="2" />
            <path d="M 50 55 C 50 20, 10 20, 10 10" stroke={gold} strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'wire':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10,50 Q 30,20 50,50 T 90,50" stroke={color} strokeWidth="6" strokeLinecap="round" />
            <path d="M10,40 Q 30,10 50,40 T 90,40" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            <path d="M10,60 Q 30,30 50,60 T 90,60" stroke={color} strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          </svg>
        );
      case 'rod':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="47" y="10" width="6" height="80" rx="3" fill="#94a3b8" stroke={color} strokeWidth="2.5" />
            <path d="M 45 15 L 50 5 L 55 15 Z" fill={color} />
            <circle cx="50" cy="45" r="8" stroke={gold} strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="50" cy="65" r="8" stroke={gold} strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        );
      case 'bentonite':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 25,85 L 75,85 L 65,20 L 35,20 Z" fill="var(--bg-tertiary)" stroke={color} strokeWidth="2.5" />
            <rect x="40" y="35" width="20" height="25" fill={color} opacity="0.2" rx="2" />
            <text x="50" y="52" fill={color} fontSize="12" fontWeight="bold" textAnchor="middle">B</text>
            <path d="M 30,20 L 70,20" stroke={gold} strokeWidth="4" strokeLinecap="round" />
          </svg>
        );
      case 'clamp':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="25" stroke={color} strokeWidth="5" />
            <rect x="44" y="15" width="12" height="15" fill={gold} rx="2" />
            <rect x="44" y="70" width="12" height="15" fill={gold} rx="2" />
            <rect x="15" y="44" width="15" height="12" fill={gold} rx="2" />
            <rect x="70" y="44" width="15" height="12" fill={gold} rx="2" />
            <circle cx="50" cy="50" r="10" fill="var(--bg-primary)" stroke="var(--border-color)" />
          </svg>
        );
      case 'testbox':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="20" width="50" height="60" rx="6" fill="var(--bg-tertiary)" stroke={stroke} strokeWidth="3" />
            <rect x="35" y="40" width="30" height="8" rx="2" fill={color} />
            <circle cx="42" cy="44" r="2" fill="#ffffff" />
            <circle cx="50" cy="44" r="2" fill="#ffffff" />
            <circle cx="58" cy="44" r="2" fill="#ffffff" />
            <line x1="50" y1="48" x2="50" y2="70" stroke={gold} strokeWidth="3" />
          </svg>
        );
      case 'lightningrod':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="50" y1="90" x2="50" y2="25" stroke={stroke} strokeWidth="3" />
            <circle cx="50" cy="50" r="16" fill="var(--bg-tertiary)" stroke={color} strokeWidth="2" />
            <circle cx="50" cy="50" r="10" fill={color} opacity="0.3" />
            <path d="M 45 25 L 50 10 L 55 25 Z" fill={gold} />
            <circle cx="50" cy="10" r="4" fill={gold} />
          </svg>
        );
      case 'counter':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="25" width="50" height="50" rx="8" fill="var(--bg-tertiary)" stroke={color} strokeWidth="3" />
            <rect x="35" y="38" width="30" height="15" rx="3" fill="#000000" stroke={stroke} />
            <text x="50" y="49" fill="#22c55e" fontSize="10" fontFamily="monospace" textAnchor="middle">00042</text>
            <circle cx="50" cy="65" r="4" fill={gold} />
          </svg>
        );
      case 'solarlight':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="38" y="20" width="24" height="10" rx="1" fill="var(--bg-tertiary)" stroke={stroke} />
            <circle cx="50" cy="50" r="18" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="8" fill="#ef4444" />
            <line x1="50" y1="68" x2="50" y2="90" stroke={stroke} strokeWidth="3" />
          </svg>
        );
      case 'tester':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="60" height="60" rx="8" fill="var(--bg-tertiary)" stroke={color} strokeWidth="3" />
            <rect x="30" y="30" width="40" height="18" rx="3" fill="#d1fae5" stroke="#047857" />
            <text x="50" y="43" fill="#065f46" fontSize="10" fontWeight="bold" textAnchor="middle">1.25 Ω</text>
            <circle cx="40" cy="62" r="6" fill={gold} />
            <circle cx="60" cy="62" r="6" fill={stroke} />
          </svg>
        );
      case 'clamp-tester':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="30" r="16" stroke={color} strokeWidth="6" />
            <rect x="38" y="42" width="24" height="48" rx="4" fill="var(--bg-tertiary)" stroke={stroke} strokeWidth="2.5" />
            <rect x="43" y="50" width="14" height="12" fill="#000000" />
            <text x="50" y="59" fill="#22c55e" fontSize="7" textAnchor="middle">0.45</text>
          </svg>
        );
      case 'arrester':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="20" width="30" height="60" rx="4" fill="var(--bg-tertiary)" stroke={color} strokeWidth="3" />
            <rect x="42" y="32" width="16" height="16" fill="#22c55e" rx="1" />
            <path d="M 45 60 L 55 60 L 48 70 L 52 70" stroke={gold} strokeWidth="2" />
          </svg>
        );
      case 'solar-arrester':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="20" width="40" height="60" rx="4" fill="var(--bg-tertiary)" stroke={color} strokeWidth="3" />
            <rect x="36" y="32" width="12" height="16" fill="#22c55e" rx="1" />
            <rect x="52" y="32" width="12" height="16" fill="#22c55e" rx="1" />
            <path d="M 47 62 L 53 62" stroke={gold} strokeWidth="3" />
          </svg>
        );
      case 'mold':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="32" y="25" width="36" height="50" rx="4" fill="#334155" stroke={stroke} strokeWidth="2.5" />
            <path d="M 32,45 L 68,45" stroke={gold} strokeWidth="2" />
            <circle cx="50" cy="45" r="5" fill="none" stroke={color} strokeWidth="2.5" />
            <line x1="50" y1="25" x2="50" y2="40" stroke="#000000" strokeWidth="2" />
          </svg>
        );
      case 'powder':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 30,80 L 70,80 L 60,30 L 40,30 Z" fill={color} opacity="0.6" stroke={color} strokeWidth="2" />
            <circle cx="50" cy="60" r="10" fill={gold} opacity="0.8" />
            <line x1="45" y1="60" x2="55" y2="60" stroke="#ffffff" strokeWidth="2" />
          </svg>
        );
      case 'gloves':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 35,85 C 35,50 25,50 30,30 C 32,25 38,25 40,35 C 42,25 48,25 50,35 C 52,25 58,25 60,35 C 62,30 68,30 68,45 C 68,60 65,85 65,85 Z" fill={color} stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="38" y="72" width="24" height="6" fill="#000000" />
          </svg>
        );
      case 'rubbersheet':
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 15,30 L 65,30 L 85,70 L 35,70 Z" fill="var(--bg-tertiary)" stroke={color} strokeWidth="3" />
            <line x1="25" y1="40" x2="75" y2="40" stroke={gold} strokeWidth="1.5" />
            <line x1="30" y1="50" x2="80" y2="50" stroke={gold} strokeWidth="1.5" />
            <line x1="35" y1="60" x2="85" y2="60" stroke={gold} strokeWidth="1.5" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="store-section">
      <div className="container">
        {/* Title */}
        <div className="store-header">
          <h2 className="section-title">
            {lang === 'fa' ? 'فروشگاه تخصصی تجهیزات سیستم ارتینگ' : 'Industrial Earthing Store'}
          </h2>
          <p className="store-intro">
            <AlertCircle size={16} className="alert-icon-copper" />
            <span>{currentT.priceFluctuation}</span>
          </p>
        </div>

        {/* Catalog Control Layout */}
        <div className="store-layout">
          {/* Categories Sidebar */}
          <aside className="store-sidebar">
            <h3 className="sidebar-title">
              <SlidersHorizontal size={16} />
              <span>{lang === 'fa' ? 'دسته‌بندی محصولات' : 'Categories'}</span>
            </h3>
            <ul className="category-list">
              {CATEGORIES.map((cat) => (
                <li
                  key={cat.id}
                  className={selectedCat === cat.id ? 'active' : ''}
                  onClick={() => setSelectedCat(cat.id)}
                >
                  {lang === 'fa' ? cat.name : cat.enName}
                </li>
              ))}
            </ul>
          </aside>

          {/* Catalog Grid Area */}
          <div className="store-catalog">
            {/* Search and Sort controls */}
            <div className="catalog-toolbar">
              <div className="search-wrapper">
                <Search size={18} className="search-icon-inside" />
                <input
                  type="text"
                  placeholder={currentT.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input-catalog"
                />
              </div>

              <div className="sort-wrapper">
                <label className="sort-lbl">{currentT.sortLabel}</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="popular">{currentT.sortPopular}</option>
                  <option value="low-high">{currentT.sortLowHigh}</option>
                  <option value="high-low">{currentT.sortHighLow}</option>
                </select>
              </div>
            </div>

            {/* Dynamic Grid */}
            <AnimatePresence mode="popLayout">
              {sortedProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="products-grid"
                >
                  {sortedProducts.map((p) => {
                    const isAdded = addedItemFeedback === p.id;
                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={p.id}
                        className="product-card glass-card"
                      >
                        {/* SVG Drawing */}
                        <div className="product-illustration-box">
                          {renderProductSVG(p.svgType)}
                        </div>

                        {/* Details */}
                        <div className="product-info">
                          <span className="product-cat-tag">
                            {CATEGORIES.find(c => c.id === p.category)?.name}
                          </span>
                          <h4 className="product-title">
                            {lang === 'fa' ? p.name : p.enName}
                          </h4>

                          {/* Tech Specs */}
                          <div className="product-specs-list">
                            <h5>{currentT.specTitle}</h5>
                            <ul>
                              {(lang === 'fa' ? p.specs : p.enSpecs).map((spec, idx) => (
                                <li key={idx}>{spec}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Action footer */}
                        <div className="product-footer">
                          <div className="product-price">
                            <span className="price-val">
                              {p.price.toLocaleString()}
                            </span>
                            <span className="price-unit">
                              {lang === 'fa' ? `تومان / ${p.unit}` : `IRT / ${p.enUnit}`}
                            </span>
                          </div>

                          <button
                            onClick={() => handleAddToCartClick(p)}
                            className={`btn btn-add-cart ${isAdded ? 'added btn-primary' : 'btn-secondary'}`}
                            disabled={isAdded}
                          >
                            {isAdded ? <Check size={16} /> : <Plus size={16} />}
                            <span>{isAdded ? currentT.added : currentT.addToCart}</span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="no-results-panel glass-panel"
                >
                  <p>{currentT.noResults}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <style>{`
        .store-section {
          padding: 40px 0 80px;
        }

        .store-header {
          margin-bottom: 40px;
          text-align: right;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 12px;
          position: relative;
          padding-bottom: 12px;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          right: 0;
          width: 60px;
          height: 4px;
          background: var(--accent-copper);
          border-radius: 2px;
        }

        .store-intro {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          color: var(--text-secondary);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 8px 16px;
          border-radius: 8px;
        }

        .alert-icon-copper {
          color: var(--accent-copper);
          flex-shrink: 0;
        }

        .store-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 32px;
          align-items: start;
        }

        /* Sidebar Categories */
        .store-sidebar {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 24px;
          position: sticky;
          top: 100px;
        }

        .sidebar-title {
          font-size: 1.1rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-primary);
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border-color);
        }

        .category-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .category-list li {
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 0.95rem;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .category-list li:hover {
          color: var(--text-primary);
          background: var(--bg-tertiary);
          padding-right: 18px;
        }

        .category-list li.active {
          color: #ffffff;
          background: var(--accent-copper);
          font-weight: 500;
        }

        /* Toolbar */
        .catalog-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          gap: 20px;
        }

        .search-wrapper {
          position: relative;
          flex: 1;
          max-width: 450px;
        }

        .search-icon-inside {
          position: absolute;
          top: 50%;
          right: 16px;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .search-input-catalog {
          width: 100%;
          padding: 12px 46px 12px 16px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          color: var(--text-primary);
          font-size: 0.95rem;
          transition: border-color var(--transition-fast);
        }

        .search-input-catalog:focus {
          border-color: var(--accent-copper);
          box-shadow: 0 0 0 3px var(--accent-copper-glow);
        }

        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sort-lbl {
          font-size: 0.9rem;
          color: var(--text-secondary);
          white-space: nowrap;
        }

        .sort-select {
          padding: 10px 16px;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 10px;
          color: var(--text-primary);
          font-size: 0.9rem;
          cursor: pointer;
        }

        /* Product Cards Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .product-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
        }

        .product-illustration-box {
          height: 180px;
          background: radial-gradient(circle at center, var(--bg-tertiary) 0%, var(--bg-secondary) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border-bottom: 1px solid var(--border-color);
        }

        .product-illustration-box svg {
          width: 100%;
          height: 100%;
          max-height: 120px;
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.1));
        }

        .product-info {
          padding: 20px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }

        .product-cat-tag {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-copper);
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .product-title {
          font-size: 1.05rem;
          font-weight: 700;
          line-height: 1.45;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .product-specs-list {
          margin-top: auto;
          background: var(--bg-tertiary);
          padding: 12px;
          border-radius: 8px;
          border: 1px solid var(--border-color);
        }

        .product-specs-list h5 {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .product-specs-list ul {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .product-specs-list li {
          font-size: 0.75rem;
          color: var(--text-muted);
          list-style-type: disc;
          margin-right: 14px;
        }

        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px 20px;
          border-top: 1px solid var(--border-color);
          background: rgba(255,255,255,0.01);
        }

        .product-price {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .price-val {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--accent-copper);
          font-family: var(--font-en);
        }

        .price-unit {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: -2px;
        }

        .btn-add-cart {
          padding: 10px 16px;
          font-size: 0.85rem;
        }

        .btn-add-cart.added {
          cursor: not-allowed;
        }

        .no-results-panel {
          padding: 48px;
          text-align: center;
          color: var(--text-secondary);
        }

        /* Direction specific settings */
        [dir="ltr"] .store-header {
          text-align: left;
        }

        [dir="ltr"] .section-title::after {
          left: 0;
          right: auto;
        }

        [dir="ltr"] .search-icon-inside {
          left: 16px;
          right: auto;
        }

        [dir="ltr"] .search-input-catalog {
          padding: 12px 16px 12px 46px;
        }

        [dir="ltr"] .category-list li:hover {
          padding-left: 18px;
          padding-right: 14px;
        }

        [dir="ltr"] .product-price {
          align-items: flex-start;
        }

        [dir="ltr"] .product-specs-list li {
          margin-left: 14px;
          margin-right: 0;
        }

        @media (max-width: 992px) {
          .store-layout {
            grid-template-columns: 1fr;
          }

          .store-sidebar {
            position: relative;
            top: 0;
            margin-bottom: 24px;
          }

          .category-list {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 8px;
          }

          .category-list li {
            padding: 8px 12px;
          }
          
          .category-list li:hover {
            padding-right: 12px;
          }
        }

        @media (max-width: 600px) {
          .catalog-toolbar {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-wrapper {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}

export default Store;
