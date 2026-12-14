import bmp1000Img from '../assets/images/waters_bmp_1000_cutout.png';
import bmp2000Img from '../assets/images/waters_bmp_2000_cutout.png';
import compactImg from '../assets/images/waters_compact_cutout.png';
import dispenserImg from '../assets/images/waters_dispenser_cutout.png';
import bmp1100aImg from '../assets/images/waters_bmp_1100a_cutout.png';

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
];

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
