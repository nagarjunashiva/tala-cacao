export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  batchNumber: string;
  batchStatus: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  defaultShippingFee: number;
  promoCodes: Record<string, { discountPercent: number; label: string }>;
  contactEmail: string;
  roasteryLocation: string;
  coordinates: string;
  socials: Array<{ label: string; handle: string; href: string }>;
  palette: {
    cream: string;
    almond: string;
    ganache: string;
    husk: string;
    caramel: string;
    gold: string;
    terracotta: string;
    praline: string;
    ruby: string;
  };
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'TĀLA CACAO',
  shortName: 'TĀLA',
  tagline: 'Fermented wild. Tempered slow.',
  batchNumber: 'LOT #14',
  batchStatus: 'LOT #14 · TEMPERING IN BENGALURU',
  currencySymbol: '₹',
  freeShippingThreshold: 1200,
  defaultShippingFee: 90,
  promoCodes: {
    SNAP10: {
      discountPercent: 10,
      label: 'Small-Batch 10% Tasting Reward',
    },
    TALA10: {
      discountPercent: 10,
      label: 'Welcome 10% Craft Reward',
    },
  },
  contactEmail: 'roastery@talacacao.com',
  roasteryLocation: 'Bengaluru & Western Ghats, India',
  coordinates: '10°05′N · 77°04′E',
  socials: [
    {
      label: 'Instagram',
      handle: '@talacacao',
      href: 'https://instagram.com/talacacao',
    },
    { label: 'Craft Notes', handle: 'Roastery Log', href: '/process' },
    { label: 'Stockists', handle: 'Tasting Rooms', href: '/process#stockists' },
  ],
  palette: {
    cream: '#F2E2D0',
    almond: '#E6D2BE',
    ganache: '#1A0D09',
    husk: '#24130D',
    caramel: '#D89243',
    gold: '#E5B45C',
    terracotta: '#8F2E1E',
    praline: '#6F4E37',
    ruby: '#8F394C',
  },
};
