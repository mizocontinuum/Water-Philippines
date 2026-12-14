import bmp1000Img from '../assets/images/waters_bmp_1000_cutout.png';
import bmp2000Img from '../assets/images/waters_bmp_2000_cutout.png';
import compactImg from '../assets/images/waters_compact_cutout.png';
import dispenserImg from '../assets/images/waters_dispenser_cutout.png';
import bmp1100aImg from '../assets/images/waters_bmp_1100a_cutout.png';
import portableJugImg from '../assets/images/shop_portable_jug_1797231429390.jpg';
import replacementFilterImg from '../assets/images/shop_replacement_filter_1797231429816.jpg';
import replacementPartImg from '../assets/images/shop_replacement_part_1797231431564.jpg';
import cleaningToolImg from '../assets/images/shop_cleaning_tool_1797231432282.jpg';
import detoxMachineImg from '../assets/images/shop_detox_machine_1797231433369.jpg';
import comboSetImg from '../assets/images/shop_combo_set_1797231433343.jpg';

export type ShopCategory =
  | 'All Products'
  | 'Table Top'
  | 'Portable Jugs'
  | 'Dispensers'
  | 'Replacement Filters'
  | 'Replacement Parts'
  | 'Cleaning Tools'
  | 'Detox'
  | 'Combo Products';

export const SHOP_CATEGORIES: ShopCategory[] = [
  'All Products',
  'Table Top',
  'Portable Jugs',
  'Dispensers',
  'Replacement Filters',
  'Replacement Parts',
  'Cleaning Tools',
  'Detox',
  'Combo Products',
];

export interface ProductHotspot {
  id: string;
  label: string;
  detail: string;
  top: string;
  left: string;
}

export interface ProductSlide {
  id: string;
  sub: string;
  title: string;
  planLabel: string;
  shortRail: string;
  backdropWord: string;
  spec: string;
  description: string;
  pricePhp: number;
  priceLabel: string;
  monthly: string;
  downpayment: string;
  deliveryNote: string;
  image: string;
  framed?: boolean;
  accentHex: string;
  secondaryHex: string;
  auraSoft: string;
  auraEdge: string;
  hotspots: ProductHotspot[];
}

export const WATERS_PRODUCTS: ProductSlide[] = [
  {
    id: 'bmp-1000',
    sub: 'Flagship Noah+',
    title: 'BMP 1000 NOAH+',
    planLabel: 'BMP 1000 Noah+ (₱25,800)',
    shortRail: 'BMP 1000',
    backdropWord: 'NOAH+ 1000',
    spec: 'Non-electric · Ceramic + mineral stone',
    description:
      'Waters Bio Mineral Pot 1000 Noah+ is an affordable alkaline water purifier designed for Filipino households. Enjoy safe, mineralized, and purified drinking water at home.',
    pricePhp: 25800,
    priceLabel: '25,800.00 Php',
    monthly: '₱1,250/mo',
    downpayment: '₱1,888 downpayment',
    deliveryNote: 'In Stock · 1-Yr Warranty',
    image: bmp1000Img,
    accentHex: '#0F5DBB',
    secondaryHex: '#2563EB',
    auraSoft: 'rgba(15, 93, 187, 0.22)',
    auraEdge: 'rgba(59, 130, 246, 0.15)',
    hotspots: [
      {
        id: 'n1-dome',
        label: 'Micro-Ceramic Dome',
        detail: 'Fine-pore ceramic blocks rust & sediment with zero power.',
        top: '21%',
        left: '50%',
      },
      {
        id: 'n1-tank',
        label: 'Mineral & Alkaline Tank',
        detail: 'Mineral stones enrich drinking water to ~pH 7.5–8.5.',
        top: '55%',
        left: '52%',
      },
      {
        id: 'n1-tap',
        label: 'Magnetic Chrome Faucet',
        detail: 'Food-grade precision faucet with replaceable seal.',
        top: '68%',
        left: '61%',
      },
    ],
  },
  {
    id: 'bmp-1100',
    sub: 'Countertop Noah',
    title: 'BMP 1100 NOAH',
    planLabel: 'BMP 1100 Noah (₱28,800)',
    shortRail: 'BMP 1100',
    backdropWord: 'NOAH 1100',
    spec: 'Multi-stage filtration · pH 7.5–8.5',
    description:
      'Waters Bio Mineral Pot 1100 Noah is a sleek countertop alkaline water purifier crafted for modern Filipino kitchens. Enjoy clean, mineral-rich, and refreshing drinking water every day.',
    pricePhp: 28800,
    priceLabel: '28,800.00 Php',
    monthly: '₱1,420/mo',
    downpayment: '₱2,100 downpayment',
    deliveryNote: 'In Stock · Free Delivery',
    image: compactImg,
    accentHex: '#0284C7',
    secondaryHex: '#38BDF8',
    auraSoft: 'rgba(56, 189, 248, 0.24)',
    auraEdge: 'rgba(14, 165, 233, 0.14)',
    hotspots: [
      {
        id: 'c-top',
        label: 'Upper Filter Reservoir',
        detail: 'Multi-stage sediment & activated carbon pre-filtration.',
        top: '23%',
        left: '50%',
      },
      {
        id: 'c-core',
        label: 'Bio-Mineral Core',
        detail: 'Natural trace minerals supporting alkaline pH 7.5–8.5.',
        top: '45%',
        left: '52%',
      },
      {
        id: 'c-tap',
        label: 'Recessed Chrome Tap',
        detail: 'One-touch drip-free spout with removable catch tray.',
        top: '68%',
        left: '51%',
      },
    ],
  },
  {
    id: 'bmp-2000',
    sub: 'Family Capacity',
    title: 'BMP 2000 NOAH+',
    planLabel: 'BMP 2000 Noah+ (₱46,800)',
    shortRail: 'BMP 2000',
    backdropWord: 'NOAH+ 2000',
    spec: 'Deep mineral tank · Long-life filter',
    description:
      'Waters Bio Mineral Pot 2000 Noah+ is a high-capacity alkaline water purifier built for larger Filipino households and shared spaces. Enjoy abundant, mineralized, and purified drinking water every day.',
    pricePhp: 46800,
    priceLabel: '46,800.00 Php',
    monthly: '₱2,300/mo',
    downpayment: '₱3,500 downpayment',
    deliveryNote: 'In Stock · Family Size',
    image: bmp2000Img,
    accentHex: '#1E2A78',
    secondaryHex: '#0F5DBB',
    auraSoft: 'rgba(30, 42, 120, 0.20)',
    auraEdge: 'rgba(15, 93, 187, 0.16)',
    hotspots: [
      {
        id: 'n2-dome',
        label: 'High-Capacity Dome',
        detail: 'Larger reservoir engineered for 5–8 person households.',
        top: '20%',
        left: '50%',
      },
      {
        id: 'n2-core',
        label: 'Deep Bio-Mineral Cartridge',
        detail: 'Extended-life mineral media for crisp daily hydration.',
        top: '60%',
        left: '50%',
      },
      {
        id: 'n2-tap',
        label: 'High-Flow Chrome Spout',
        detail: 'Smooth lever valve designed for frequent family refills.',
        top: '74%',
        left: '50%',
      },
    ],
  },
  {
    id: 'bmp-1100s',
    sub: 'Hot & Cold Noah Series',
    title: 'BMP 1100S H/C NOAH SERIES',
    planLabel: 'BMP 1100S H/C Noah Series (₱51,800)',
    shortRail: 'BMP 1100S',
    backdropWord: 'NOAH 1100S',
    spec: 'Bio-mineral top + hot & cold taps',
    description:
      'Waters Bio Mineral Pot 1100S H/C Noah Series combines multi-stage alkaline mineral filtration with instant hot and cold dispensing—ideal for modern Filipino homes and offices without heavy bottle deliveries.',
    pricePhp: 51800,
    priceLabel: '51,800.00 Php',
    monthly: '₱2,550/mo',
    downpayment: '₱3,900 downpayment',
    deliveryNote: 'In Stock · Setup Included',
    image: dispenserImg,
    accentHex: '#0D9488',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(13, 148, 136, 0.21)',
    auraEdge: 'rgba(2, 132, 199, 0.15)',
    hotspots: [
      {
        id: 'st-top',
        label: 'Bio-Mineral Purifier Top',
        detail: 'Purifies tap water directly—no 5-gallon bottle deliveries.',
        top: '15%',
        left: '50%',
      },
      {
        id: 'st-taps',
        label: 'Hot & Cold Dual Faucets',
        detail: 'Instant chilled drinking water plus hot water on demand.',
        top: '48%',
        left: '50%',
      },
      {
        id: 'st-tray',
        label: 'Removable Drip Basin',
        detail: 'Easy-clean catch tray sized for mugs and tall tumblers.',
        top: '62%',
        left: '50%',
      },
    ],
  },
  {
    id: 'bmp-1100a',
    sub: 'Standing Alkaline H/C',
    title: 'BMP 1100A H/C NOAH SERIES',
    planLabel: 'BMP 1100A H/C Noah Series (₱60,800)',
    shortRail: 'BMP 1100A',
    backdropWord: 'NOAH 1100A',
    spec: 'Automatic alkaline H/C · Standing tower',
    description:
      'Waters Bio Mineral Pot 1100A H/C Noah Series is our flagship floor-standing alkaline water system with automatic hot and cold dispensing—delivering continuous, mineral-rich hydration for busy Filipino homes, clinics, and executive offices.',
    pricePhp: 60800,
    priceLabel: '60,800.00 Php',
    monthly: '₱2,990/mo',
    downpayment: '₱4,500 downpayment',
    deliveryNote: 'In Stock · Setup Included',
    image: bmp1100aImg,
    accentHex: '#1D4ED8',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(29, 78, 216, 0.22)',
    auraEdge: 'rgba(2, 132, 199, 0.16)',
    hotspots: [
      {
        id: '1100a-top',
        label: 'Bio-Mineral Top Purifier',
        detail: 'High-volume alkaline mineral chamber feeding both temperature tanks.',
        top: '18%',
        left: '58%',
      },
      {
        id: '1100a-taps',
        label: 'Dual Hot & Cold Spouts',
        detail: 'Instant steaming hot and crisp chilled alkaline water with child-safe hot valve.',
        top: '49%',
        left: '61%',
      },
      {
        id: '1100a-tray',
        label: 'Contoured Drip Basin',
        detail: 'Front-access catch basin and sleek octagonal standing tower.',
        top: '65%',
        left: '60%',
      },
    ],
  },
  {
    id: 'nicc-a-plus',
    sub: 'Ionic Detox Machine',
    title: 'NICC A+',
    planLabel: 'NICC A+ (₱33,800)',
    shortRail: 'NICC A+',
    backdropWord: 'NICC A+',
    spec: 'Digital ionic console · Dual hydro arrays',
    description:
      'Waters NICC A+ is a digital ionic cellular cleansing system designed for restorative 30-minute detox sessions at home—featuring an illuminated display, + / - precision controls, and dual array ports.',
    pricePhp: 33800,
    priceLabel: '33,800.00 Php',
    monthly: '₱1,650/mo',
    downpayment: '₱2,450 downpayment',
    deliveryNote: 'In Stock · Home Demo Eligible',
    image: '/assets/aistudio/image_05c54b0d.png',
    framed: true,
    accentHex: '#06B6D4',
    secondaryHex: '#0B4DA2',
    auraSoft: 'rgba(6, 182, 212, 0.24)',
    auraEdge: 'rgba(11, 77, 162, 0.16)',
    hotspots: [
      {
        id: 'nicc-screen',
        label: 'Digital LCD Readout',
        detail: 'Live session timer, mode readout, and ionic balance indicator.',
        top: '32%',
        left: '37%',
      },
      {
        id: 'nicc-controls',
        label: 'Precision + / - Keypad',
        detail: 'One-touch mode switching and intensity level controls.',
        top: '34%',
        left: '58%',
      },
      {
        id: 'nicc-ports',
        label: 'Dual Hydro-Array Ports',
        detail: 'Side terminal jacks built for reliable ionic cleansing sessions.',
        top: '68%',
        left: '81%',
      },
    ],
  },
];

export interface ShopProduct extends ProductSlide {
  category: Exclude<ShopCategory, 'All Products'>;
  featured: boolean;
  imageFit?: 'contain' | 'cover';
}

export const SHOP_PRICE_MAX = 102000;

export const SHOP_CATALOG: ShopProduct[] = [
  {
    ...WATERS_PRODUCTS[0],
    category: 'Table Top',
    featured: true,
    imageFit: 'contain',
  },
  {
    ...WATERS_PRODUCTS[1],
    category: 'Table Top',
    featured: true,
    imageFit: 'contain',
  },
  {
    ...WATERS_PRODUCTS[2],
    category: 'Table Top',
    featured: true,
    imageFit: 'contain',
  },
  {
    ...WATERS_PRODUCTS[3],
    category: 'Dispensers',
    featured: true,
    imageFit: 'contain',
  },
  {
    ...WATERS_PRODUCTS[4],
    category: 'Dispensers',
    featured: true,
    imageFit: 'contain',
  },
  {
    id: 'portable-jug-35',
    sub: 'Travel & Everyday',
    title: 'WATERS ALKALINE PITCHER 3.5L',
    planLabel: 'Alkaline Pitcher 3.5L (₱4,850)',
    shortRail: 'Alkaline Jug',
    backdropWord: 'PITCHER 3.5L',
    spec: '3.5L BPA-free · Multi-mineral core',
    description:
      'Lightweight and travel-ready alkaline mineral pitcher that transforms ordinary tap water into clean, mineral-balanced hydration at home, in dorms, or on trips.',
    pricePhp: 4850,
    priceLabel: '4,850.00 Php',
    monthly: '₱450/mo',
    downpayment: 'Cash or 6-mo plan',
    deliveryNote: 'In Stock · Nationwide Ship',
    image: portableJugImg,
    accentHex: '#0284C7',
    secondaryHex: '#38BDF8',
    auraSoft: 'rgba(2, 132, 199, 0.18)',
    auraEdge: 'rgba(56, 189, 248, 0.12)',
    hotspots: [],
    category: 'Portable Jugs',
    featured: false,
    imageFit: 'cover',
  },
  {
    id: 'filter-refill-12',
    sub: 'Annual Cartridge Kit',
    title: 'COMPLETE 12-STAGE FILTER SET',
    planLabel: '12-Stage Filter Refill (₱6,400)',
    shortRail: 'Filter Kit',
    backdropWord: '12-STAGE KIT',
    spec: 'Micro-ceramic + Alkalite + mineral media',
    description:
      'Genuine Waters replacement filter pack engineered to keep your Bio-Mineral Pot purifying cleanly with balanced alkaline minerals year-round.',
    pricePhp: 6400,
    priceLabel: '6,400.00 Php',
    monthly: '₱580/mo',
    downpayment: 'Full set · Ready to install',
    deliveryNote: 'In Stock · Genuine OEM',
    image: replacementFilterImg,
    accentHex: '#0B4DA2',
    secondaryHex: '#38BDF8',
    auraSoft: 'rgba(11, 77, 162, 0.18)',
    auraEdge: 'rgba(56, 189, 248, 0.12)',
    hotspots: [],
    category: 'Replacement Filters',
    featured: true,
    imageFit: 'cover',
  },
  {
    id: 'ceramic-dome-pack',
    sub: 'Stage 1 Pre-Filter',
    title: 'MICRO-CERAMIC DOME & MINERAL PACK',
    planLabel: 'Ceramic & Mineral Pack (₱3,900)',
    shortRail: 'Ceramic Dome',
    backdropWord: 'CERAMIC CORE',
    spec: '0.2-micron ceramic · Silver-infused',
    description:
      'Easy-to-install nano-silver ceramic dome paired with natural mineral replenishment media to restore crystal-clear taste and flow.',
    pricePhp: 3900,
    priceLabel: '3,900.00 Php',
    monthly: 'Cash on delivery',
    downpayment: 'Ready for self-install',
    deliveryNote: 'In Stock · Genuine OEM',
    image: replacementFilterImg,
    accentHex: '#0F5DBB',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(15, 93, 187, 0.18)',
    auraEdge: 'rgba(2, 132, 199, 0.12)',
    hotspots: [],
    category: 'Replacement Filters',
    featured: false,
    imageFit: 'cover',
  },
  {
    id: 'magnetic-faucet-kit',
    sub: 'OEM Hardware',
    title: 'MAGNETIC CHROME FAUCET & SEAL KIT',
    planLabel: 'Chrome Faucet Kit (₱1,450)',
    shortRail: 'Faucet Kit',
    backdropWord: 'CHROME VALVE',
    spec: 'Food-grade valve + 3 silicone gaskets',
    description:
      'Genuine Waters replacement magnetic tap assembly with precision food-grade seals to maintain drip-free daily performance across Noah purifiers.',
    pricePhp: 1450,
    priceLabel: '1,450.00 Php',
    monthly: 'Cash on delivery',
    downpayment: 'Fits BMP 1000 / 1100 / 2000',
    deliveryNote: 'In Stock · Genuine Part',
    image: replacementPartImg,
    accentHex: '#1D4ED8',
    secondaryHex: '#0284C7',
    auraSoft: 'rgba(29, 78, 216, 0.16)',
    auraEdge: 'rgba(2, 132, 199, 0.12)',
    hotspots: [],
    category: 'Replacement Parts',
    featured: false,
    imageFit: 'cover',
  },
  {
    id: 'steampro-sanitizer',
    sub: 'Chemical-Free Home Care',
    title: 'WATERS STEAMPRO SANITIZER',
    planLabel: 'SteamPro Sanitizer (₱18,500)',
    shortRail: 'SteamPro',
    backdropWord: 'STEAMPRO',
    spec: 'Pressurized dry steam · Zero chemicals',
    description:
      'Deep-clean kitchens, floors, tiles, and upholstery using high-temperature pressurized steam—sanitizing every corner of your home with pure water vapor.',
    pricePhp: 18500,
    priceLabel: '18,500.00 Php',
    monthly: '₱950/mo',
    downpayment: '₱1,500 downpayment',
    deliveryNote: 'In Stock · 1-Yr Warranty',
    image: cleaningToolImg,
    accentHex: '#0284C7',
    secondaryHex: '#0D9488',
    auraSoft: 'rgba(2, 132, 199, 0.18)',
    auraEdge: 'rgba(13, 148, 136, 0.12)',
    hotspots: [],
    category: 'Cleaning Tools',
    featured: false,
    imageFit: 'cover',
  },
  {
    ...WATERS_PRODUCTS[5],
    category: 'Detox',
    featured: true,
    imageFit: 'cover',
  },
  {
    id: 'noah-ionic-detox',
    sub: 'Ionic Hydro-Cleansing',
    title: 'NOAH IONIC DETOX MACHINE',
    planLabel: 'Noah Detox Machine (₱42,000)',
    shortRail: 'Noah Detox',
    backdropWord: 'IONIC DETOX',
    spec: 'Digital ion console + dual arrays',
    description:
      'Flush out impurities naturally with the Waters Noah Ionic Detox Machine—designed for restorative 30-minute home wellness sessions and Home Detox Parties.',
    pricePhp: 42000,
    priceLabel: '42,000.00 Php',
    monthly: '₱2,050/mo',
    downpayment: '₱3,000 downpayment',
    deliveryNote: 'In Stock · Home Demo Eligible',
    image: detoxMachineImg,
    accentHex: '#0B4DA2',
    secondaryHex: '#38BDF8',
    auraSoft: 'rgba(11, 77, 162, 0.2)',
    auraEdge: 'rgba(56, 189, 248, 0.14)',
    hotspots: [],
    category: 'Detox',
    featured: true,
    imageFit: 'cover',
  },
  {
    id: 'combo-noah-detox',
    sub: 'Total Home Wellness Bundle',
    title: 'BMP 2000 + NOAH DETOX WELLNESS COMBO',
    planLabel: 'Total Wellness Combo (₱102,000)',
    shortRail: 'Wellness Combo',
    backdropWord: 'TOTAL COMBO',
    spec: 'BMP 2000 Noah+ + Ionic Detox + Care Kit',
    description:
      'Complete family hydration and cellular wellness package pairing our high-capacity BMP 2000 Noah+ alkaline system with the Noah Ionic Detox Machine and spare care accessories.',
    pricePhp: 102000,
    priceLabel: '102,000.00 Php',
    monthly: '₱4,850/mo',
    downpayment: '₱7,500 downpayment',
    deliveryNote: 'In Stock · Priority Setup',
    image: comboSetImg,
    accentHex: '#1E2A78',
    secondaryHex: '#0F5DBB',
    auraSoft: 'rgba(30, 42, 120, 0.22)',
    auraEdge: 'rgba(15, 93, 187, 0.16)',
    hotspots: [],
    category: 'Combo Products',
    featured: true,
    imageFit: 'cover',
  },
];

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
