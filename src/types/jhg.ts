export type PageRoute =
  | 'home'
  | 'about'
  | 'shop'
  | 'conglomerate'
  | 'trustees'
  | 'shares'
  | 'analytics'
  | 'supply-chain'
  | 'news-contact'
  | 'admin';

export interface ProductItem {
  id: string;
  name: string;
  volumeLabel: string;
  packagingType: 'Sachet' | 'Bottle' | 'Cage';
  oldPriceNaira: number;
  currentPriceNaira: number;
  description: string;
  smokePoint: string;
  culinaryNotes: string;
  imageUrl: string;
  inStock: boolean;
  sortOrder: number;
}

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

export interface BatchRecord {
  batchCode: string;
  productVolume: string;
  pressingDate: string;
  farmOrigin: string;
  peroxideValue: string;
  oleicAcidPercent: string;
  nafdacStatus: string;
  verified: boolean;
}

export interface SiteSettings {
  shareAllotmentOpen: boolean;
  shareOpenDateTime: string;
  shareCloseDateTime: string;
  sharePricePerUnit: number;
  minUnits: number;
  paymentGatewayProvider: 'Paystack' | 'Flutterwave' | 'Direct Bank Transfer';
  conglomeratePages: {
    agribusiness: { title: string; subtitle: string; description: string; isOpen: boolean };
    logistics: { title: string; subtitle: string; description: string; isOpen: boolean };
    renewableEnergy: { title: string; subtitle: string; description: string; isOpen: boolean };
  };
}

export interface TrusteeItem {
  id: string;
  fullName: string;
  roleTitle: string;
  committee: string;
  bio: string;
  trackRecord: string;
  portraitUrl: string;
  isVisible: boolean;
  displayOrder: number;
}