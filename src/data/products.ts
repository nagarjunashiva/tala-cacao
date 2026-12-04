export type ProductCategory = 'DARK 70%+' | 'INCLUSIONS' | 'LIMITED BATCH';

export interface PackOption {
  id: 'single' | 'pack3' | 'pack6';
  label: string;
  quantity: number;
  discountPercent: number;
}

export interface ProductColors {
  cardBg: string;
  cardHoverBg: string;
  switcherBg: string;
  wrapperPrimary: string;
  wrapperSecondary: string;
  wrapperText: string;
  foilAccent: string;
  chocolateHex: string;
  backdropPattern: 'circles' | 'pods' | 'diamonds';
}

export interface ProductNutrition {
  servingSize: string;
  calories: string;
  totalFat: string;
  saturates: string;
  carbs: string;
  sugars: string;
  protein: string;
}

export interface ProductReview {
  id: string;
  handle: string;
  role: string;
  quote: string;
  detail: string;
}

export interface ChocolateBarProduct {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  cacaoPercent: number;
  weightGrams: number;
  skuBarcode: string;
  origin: string;
  region: string;
  elevation: string;
  roastProfile: string;
  concheHours: number;
  price: number;
  isFlagship: boolean;
  categories: ProductCategory[];
  shortNotes: string[];
  tastingHeadline: string;
  description: string;
  ingredients: string;
  nutrition: ProductNutrition;
  batchStamp: string;
  colors: ProductColors;
  tastingMeters: {
    bitterness: number;
    fruitiness: number;
    roast: number;
    creaminess: number;
  };
  ritualSteps: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  reviews: ProductReview[];
  pairings: string[];
}

export const PACK_OPTIONS: PackOption[] = [
  { id: 'single', label: 'Single Bar', quantity: 1, discountPercent: 0 },
  { id: 'pack3', label: 'Pack of 3', quantity: 3, discountPercent: 8 },
  { id: 'pack6', label: 'Pack of 6', quantity: 6, discountPercent: 14 },
];

export const PRODUCTS: ChocolateBarProduct[] = [
  {
    id: 'idukki-72-dark',
    slug: 'idukki-72-dark',
    title: 'Idukki 72% Dark',
    shortTitle: '72% IDUKKI',
    cacaoPercent: 72,
    weightGrams: 75,
    skuBarcode: '8 908014 720114',
    origin: 'IDUKKI ESTATE',
    region: 'Western Ghats, Kerala',
    elevation: '1,150M',
    roastProfile: '48H Stone Ground · Medium-Dark Roast',
    concheHours: 48,
    price: 420,
    isFlagship: true,
    categories: ['DARK 70%+'],
    shortNotes: ['Black Cherry', 'Toasted Hazelnut', 'Warm Spice'],
    tastingHeadline: 'Clean acoustic snap with bright dark-cherry acidity and warm cocoa depth.',
    description:
      'Picked ripe from shaded family plots in Idukki, fermented in banana-leaf lined cedar boxes for six days, and ground slowly on granite stones for 48 hours without soy lecithin.',
    ingredients:
      'Single-Estate Idukki Cacao Beans (72%), Unrefined Cane Sugar (28%), Pure Cacao Butter. Zero soy lecithin.',
    nutrition: {
      servingSize: '25g (1/3 Bar)',
      calories: '146 kcal',
      totalFat: '10.8g',
      saturates: '6.6g',
      carbs: '9.2g',
      sugars: '6.8g',
      protein: '2.5g',
    },
    batchStamp: 'LOT #14 · IDK-072 · TEMPER 31.5°C',
    colors: {
      cardBg: '#E7D1BC',
      cardHoverBg: '#8F2E1E',
      switcherBg: '#24130D',
      wrapperPrimary: '#8F2E1E',
      wrapperSecondary: '#1A0D09',
      wrapperText: '#F5E7D9',
      foilAccent: '#E5B45C',
      chocolateHex: '#23110B',
      backdropPattern: 'circles',
    },
    tastingMeters: {
      bitterness: 68,
      fruitiness: 78,
      roast: 74,
      creaminess: 88,
    },
    ritualSteps: [
      {
        step: '01',
        title: 'LISTEN FOR THE SNAP',
        detail: 'Break off a square near room temperature. Well-tempered Form-V crystals part with a clean, crisp crack.',
      },
      {
        step: '02',
        title: 'LET IT MELT SLOW',
        detail: 'Hold the square against the roof of your mouth for a few seconds before chewing so the cacao butter opens up.',
      },
      {
        step: '03',
        title: 'FOLLOW THE FINISH',
        detail: 'Notice black cherry brightness early on, settling into toasted hazelnut and warm Malabar spice.',
      },
    ],
    reviews: [
      {
        id: 'rev-idk-1',
        handle: 'Arjun Kulkarni',
        role: 'Pastry Chef, Mumbai',
        quote: 'THE SNAP IS UNREAL.',
        detail: 'Zero chalkiness, bright red fruit in the middle, and a really clean melt for a 72% dark bar.',
      },
      {
        id: 'rev-idk-2',
        handle: 'Meera Nair',
        role: 'Coffee Roaster, Bengaluru',
        quote: 'MY 4PM RITUAL NOW.',
        detail: 'One square next to an afternoon pour-over brings out sweet almond and cherry notes in both.',
      },
    ],
    pairings: ['roasted-pistachio-sea-salt', 'wild-raspberry-rose'],
  },
  {
    id: 'roasted-pistachio-sea-salt',
    slug: 'roasted-pistachio-sea-salt',
    title: 'Roasted Pistachio & Sea Salt',
    shortTitle: 'PISTACHIO 64%',
    cacaoPercent: 64,
    weightGrams: 75,
    skuBarcode: '8 908014 640220',
    origin: 'COORG ESTATE & ROASTED NUT',
    region: 'Kodagu Foothills, Karnataka',
    elevation: '980M',
    roastProfile: '44H Stone Ground · Salted Nut Inclusion',
    concheHours: 44,
    price: 460,
    isFlagship: true,
    categories: ['INCLUSIONS'],
    shortNotes: ['Toasted Pistachio', 'Flaky Sea Salt', 'Brown Butter'],
    tastingHeadline: 'Velvety 64% dark cacao studded with blister-roasted pistachios and sea salt.',
    description:
      'Smooth Coorg dark chocolate stone-ground for 44 hours, poured over whole toasted green pistachios and finished on the back with flaky coastal sea salt.',
    ingredients:
      'Single-Origin Coorg Cacao (64%), Unrefined Cane Sugar, Roasted Pistachios (18%), Flaky Sea Salt.',
    nutrition: {
      servingSize: '25g (1/3 Bar)',
      calories: '152 kcal',
      totalFat: '11.4g',
      saturates: '5.9g',
      carbs: '8.9g',
      sugars: '6.9g',
      protein: '3.1g',
    },
    batchStamp: 'LOT #14 · PST-064 · TEMPER 31.2°C',
    colors: {
      cardBg: '#DFDFC7',
      cardHoverBg: '#5A6B46',
      switcherBg: '#5A6B46',
      wrapperPrimary: '#5A6B46',
      wrapperSecondary: '#1A0D09',
      wrapperText: '#F5E7D9',
      foilAccent: '#E5B45C',
      chocolateHex: '#2C1710',
      backdropPattern: 'pods',
    },
    tastingMeters: {
      bitterness: 46,
      fruitiness: 42,
      roast: 82,
      creaminess: 92,
    },
    ritualSteps: [
      {
        step: '01',
        title: 'CHECK THE BACK FIRST',
        detail: 'Flip the bar over before breaking a piece to see whole roasted pistachio halves set into the chocolate.',
      },
      {
        step: '02',
        title: 'SALT THEN CRUNCH',
        detail: 'Flaky coastal salt hits your tongue first, sharpening cocoa warmth right before the nut crunch.',
      },
      {
        step: '03',
        title: 'PAIR WITH ESPRESSO',
        detail: 'Savory pistachio oils sit wonderfully beside a short black coffee after dinner.',
      },
    ],
    reviews: [
      {
        id: 'rev-pst-1',
        handle: 'Kavi Menon',
        role: 'Food Writer, Bengaluru',
        quote: 'TASTES LIKE PURE SILK.',
        detail: 'Toasted pistachio warmth with a gentle hit of sea salt makes it impossible to eat just one square.',
      },
      {
        id: 'rev-pst-2',
        handle: 'Nina Deshmukh',
        role: 'Sommelier, New Delhi',
        quote: 'GONE IN TEN MINUTES.',
        detail: 'Brought two bars out after dinner and nobody touched the pastry platter.',
      },
    ],
    pairings: ['idukki-72-dark', 'smoked-cardamom-jaggery'],
  },
  {
    id: 'wild-raspberry-rose',
    slug: 'wild-raspberry-rose',
    title: 'Wild Raspberry & Rose',
    shortTitle: 'BERRY & ROSE 68%',
    cacaoPercent: 68,
    weightGrams: 75,
    skuBarcode: '8 908014 680336',
    origin: 'WAYANAD & DAMASK PETALS',
    region: 'Wayanad Highlands, Kerala',
    elevation: '1,280M',
    roastProfile: '42H Stone Ground · Botanical Inclusion',
    concheHours: 42,
    price: 450,
    isFlagship: true,
    categories: ['INCLUSIONS', 'LIMITED BATCH'],
    shortNotes: ['Tart Raspberry', 'Damask Rose', 'Cocoa Nibs'],
    tastingHeadline: 'Lively berry tartness paired with sun-dried rose petals over 68% cacao.',
    description:
      'High-altitude Wayanad beans roasted gently to keep floral aromas intact, folded with crisp freeze-dried raspberries and heirloom Damask rose petals.',
    ingredients:
      'Single-Origin Wayanad Cacao (68%), Unrefined Cane Sugar, Freeze-Dried Wild Raspberries (8%), Organic Rose Petals.',
    nutrition: {
      servingSize: '25g (1/3 Bar)',
      calories: '142 kcal',
      totalFat: '9.8g',
      saturates: '6.1g',
      carbs: '10.6g',
      sugars: '7.5g',
      protein: '2.3g',
    },
    batchStamp: 'LOT #14 · WRR-068 · TEMPER 31.4°C',
    colors: {
      cardBg: '#ECD2D6',
      cardHoverBg: '#8F394C',
      switcherBg: '#8F394C',
      wrapperPrimary: '#8F394C',
      wrapperSecondary: '#1A0D09',
      wrapperText: '#F5E7D9',
      foilAccent: '#E5B45C',
      chocolateHex: '#2A1416',
      backdropPattern: 'diamonds',
    },
    tastingMeters: {
      bitterness: 54,
      fruitiness: 95,
      roast: 62,
      creaminess: 84,
    },
    ritualSteps: [
      {
        step: '01',
        title: 'AROMA ON UNWRAP',
        detail: 'Dried rose petal fragrance rises off the surface the moment you open the gold foil.',
      },
      {
        step: '02',
        title: 'BERRY BRIGHTNESS',
        detail: 'Crunchy freeze-dried raspberry shards bring real tart fruit lift against dark cacao.',
      },
      {
        step: '03',
        title: 'OOLONG PAIRING',
        detail: 'Enjoy around 20°C alongside lightly roasted oolong tea or sparkling water.',
      },
    ],
    reviews: [
      {
        id: 'rev-wrr-1',
        handle: 'Sana Kapoor',
        role: 'Ceramicist, Pune',
        quote: 'FLORAL WITHOUT PERFUME.',
        detail: 'Real tart berry crunch with a grounded rose finish, never sweet or artificial.',
      },
    ],
    pairings: ['idukki-72-dark', 'wayanad-85-reserve'],
  },
  {
    id: 'wayanad-85-reserve',
    slug: 'wayanad-85-reserve',
    title: 'Wayanad 85% Reserve',
    shortTitle: '85% RESERVE',
    cacaoPercent: 85,
    weightGrams: 75,
    skuBarcode: '8 908014 850442',
    origin: 'WAYANAD MICRO-LOT #09',
    region: 'Wayanad Highlands, Kerala',
    elevation: '1,340M',
    roastProfile: '56H Extended Conche · Purist Dark',
    concheHours: 56,
    price: 490,
    isFlagship: false,
    categories: ['DARK 70%+', 'LIMITED BATCH'],
    shortNotes: ['Espresso Crema', 'Dried Fig', 'Cacao Nib'],
    tastingHeadline: 'Rich 85% dark cacao rounded smooth by 56 hours on granite stone.',
    description:
      'Pressed from single-harvest Wayanad beans. Two and a half days on granite wheels mellow out sharp edges naturally, leaving dark fig and espresso crema.',
    ingredients:
      'Single-Lot Wayanad Cacao Beans (85%), Organic Unrefined Cane Sugar (15%).',
    nutrition: {
      servingSize: '25g (1/3 Bar)',
      calories: '156 kcal',
      totalFat: '12.9g',
      saturates: '7.9g',
      carbs: '6.1g',
      sugars: '3.6g',
      protein: '2.9g',
    },
    batchStamp: 'LOT #14 · WYN-085 · TEMPER 31.8°C',
    colors: {
      cardBg: '#E7DCD5',
      cardHoverBg: '#2B1812',
      switcherBg: '#1C0F0B',
      wrapperPrimary: '#2B1812',
      wrapperSecondary: '#D89243',
      wrapperText: '#F6EFE8',
      foilAccent: '#E6AE5C',
      chocolateHex: '#150B08',
      backdropPattern: 'circles',
    },
    tastingMeters: {
      bitterness: 88,
      fruitiness: 56,
      roast: 92,
      creaminess: 79,
    },
    ritualSteps: [
      {
        step: '01',
        title: 'START WITH HALF A SQUARE',
        detail: 'At 85% pure stone-ground cacao, a small piece carries concentrated cocoa depth.',
      },
      {
        step: '02',
        title: 'GRANITE REFINING',
        detail: '56 hours on stone lets high-cacao solids melt evenly with zero extra cocoa butter.',
      },
      {
        step: '03',
        title: 'DARK FIG FINISH',
        detail: 'Roasted espresso depth slowly softens into dried black fig aftertaste.',
      },
    ],
    reviews: [
      {
        id: 'rev-wyn-1',
        handle: 'Rohan Varghese',
        role: 'Barista Trainer, Kochi',
        quote: 'ZERO BITTER AFTERTASTE.',
        detail: 'Hard to believe an 85% bar can melt this cleanly without any lecithin.',
      },
    ],
    pairings: ['idukki-72-dark', 'smoked-cardamom-jaggery'],
  },
  {
    id: 'smoked-cardamom-jaggery',
    slug: 'smoked-cardamom-jaggery',
    title: 'Smoked Cardamom & Jaggery',
    shortTitle: 'CARDAMOM 70%',
    cacaoPercent: 70,
    weightGrams: 75,
    skuBarcode: '8 908014 700558',
    origin: 'IDUKKI SPICE GROVE',
    region: 'Cardamom Hills, Kerala',
    elevation: '1,120M',
    roastProfile: '46H Stone Ground · Heritage Palm Jaggery',
    concheHours: 46,
    price: 440,
    isFlagship: false,
    categories: ['DARK 70%+', 'INCLUSIONS', 'LIMITED BATCH'],
    shortNotes: ['Green Cardamom', 'Toasted Jaggery', 'Wood Smoke'],
    tastingHeadline: 'Sweetened with unrefined palm jaggery and crushed smoked Idukki cardamom.',
    description:
      'Cacao harvested beside shade-grown green cardamom vines in Idukki, ground with mineral palm jaggery and freshly cracked spice pods.',
    ingredients:
      'Single-Origin Idukki Cacao (70%), Organic Palm Jaggery (28%), Smoked Green Cardamom (2%).',
    nutrition: {
      servingSize: '25g (1/3 Bar)',
      calories: '144 kcal',
      totalFat: '10.4g',
      saturates: '6.3g',
      carbs: '9.8g',
      sugars: '7.1g',
      protein: '2.4g',
    },
    batchStamp: 'LOT #14 · SCJ-070 · TEMPER 31.4°C',
    colors: {
      cardBg: '#F2E5D6',
      cardHoverBg: '#B86B2B',
      switcherBg: '#8F4F1C',
      wrapperPrimary: '#B86B2B',
      wrapperSecondary: '#1C0F0B',
      wrapperText: '#F6EFE8',
      foilAccent: '#E6AE5C',
      chocolateHex: '#2C1710',
      backdropPattern: 'pods',
    },
    tastingMeters: {
      bitterness: 60,
      fruitiness: 64,
      roast: 84,
      creaminess: 89,
    },
    ritualSteps: [
      {
        step: '01',
        title: 'WARM SPICE LIFT',
        detail: 'Crushed green cardamom oils meet roasted cocoa notes at the very first bite.',
      },
      {
        step: '02',
        title: 'JAGGERY CARAMEL',
        detail: 'Unrefined palm jaggery brings warm molasses richness instead of plain white sugar.',
      },
      {
        step: '03',
        title: 'EVENING PAIR',
        detail: 'Made for cool evenings beside spiced filter coffee, masala chai, or aged rum.',
      },
    ],
    reviews: [
      {
        id: 'rev-scj-1',
        handle: 'Ananya Rao',
        role: 'Pastry Baker, Chennai',
        quote: 'WARM, SPICED, COMFORTING.',
        detail: 'Cardamom and palm jaggery inside a crisp dark bar feels deeply familiar yet special.',
      },
    ],
    pairings: ['idukki-72-dark', 'roasted-pistachio-sea-salt'],
  },
];

export const FLAGSHIP_PRODUCTS = PRODUCTS.filter((p) => p.isFlagship);

export function getProductBySlug(slug: string | undefined): ChocolateBarProduct {
  return PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];
}

export interface EditorialTestimonial {
  id: string;
  quote: string;
  detail: string;
  handle: string;
  role: string;
  barName: string;
  city: string;
}

export const LANDING_TESTIMONIALS: EditorialTestimonial[] = [
  {
    id: 't1',
    quote: 'THE SNAP IS UNREAL.',
    detail: 'Bright stone-fruit notes up front and zero chalky coating on the palate.',
    handle: 'Arjun Kulkarni',
    role: 'Pastry Chef',
    barName: 'Idukki 72% Dark',
    city: 'Mumbai',
  },
  {
    id: 't2',
    quote: 'TASTES LIKE PURE SILK.',
    detail: 'Flaky coastal salt hits first, letting roasted pistachio and dark cocoa shine.',
    handle: 'Kavi Menon',
    role: 'Food Writer',
    barName: 'Roasted Pistachio & Sea Salt',
    city: 'Bengaluru',
  },
  {
    id: 't3',
    quote: 'MY 4PM RITUAL NOW.',
    detail: 'Real freeze-dried raspberry brightness cuts cleanly through 68% single-origin dark.',
    handle: 'Meera Nair',
    role: 'Coffee Roaster',
    barName: 'Wild Raspberry & Rose',
    city: 'New Delhi',
  },
  {
    id: 't4',
    quote: 'ZERO CHALK. ALL SOUL.',
    detail: '56 hours on granite stone completely rounds off 85% cacao intensity.',
    handle: 'Rohan Varghese',
    role: 'Barista Trainer',
    barName: 'Wayanad 85% Reserve',
    city: 'Kochi',
  },
  {
    id: 't5',
    quote: 'BEST GIFT BOX EVER.',
    detail: 'Picked four bars for a dinner host and everyone wanted to order a box.',
    handle: 'Sana Kapoor',
    role: 'Ceramicist',
    barName: 'The Tasting Flight',
    city: 'Pune',
  },
];
