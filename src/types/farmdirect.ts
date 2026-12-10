export type Language = 'en' | 'te';

export type ActiveTab = 'marketplace' | 'mandi' | 'sell' | 'orders' | 'account';

export type UserRole = 'buyer' | 'farmer';

export type ProduceCategory = 'vegetables' | 'fruits' | 'grains' | 'spices';

export type QualityGrade = 'Grade A' | 'Organic' | 'Export Quality';

export interface LocalizedText {
  en: string;
  te: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  phone?: string;
  district?: string;
  village?: string;
  preferredLang: Language;
}

export interface ProduceItem {
  id: string;
  ownerId?: string;
  name: LocalizedText;
  variety: LocalizedText;
  category: ProduceCategory;
  pricePerKg: number;
  mandiRetailPricePerKg: number;
  unitLabel: LocalizedText;
  minOrderKg: number;
  availableKg: number;
  farmerName: LocalizedText;
  farmerPhone: string;
  district: LocalizedText;
  village: LocalizedText;
  harvestedLabel: LocalizedText;
  grade: QualityGrade;
  description: LocalizedText;
  imageUrl: string;
  isUserListing?: boolean;
}

export interface MandiRate {
  id: string;
  crop: LocalizedText;
  variety: LocalizedText;
  category: ProduceCategory;
  marketYard: LocalizedText;
  district: LocalizedText;
  modalPriceQuintal: number;
  minPriceQuintal: number;
  maxPriceQuintal: number;
  farmDirectAvgKg: number;
  changePct24h: number;
  arrivalsTonnes: number;
  updatedAt: string;
  history7d: number[];
}

export interface CartItem {
  produceId: string;
  quantityKg: number;
}

export type OrderStatus = 'placed' | 'packed' | 'transit' | 'delivered';

export interface OrderLineItem {
  produceId: string;
  name: LocalizedText;
  farmerName: LocalizedText;
  pricePerKg: number;
  quantityKg: number;
  lineTotal: number;
}

export interface OrderRecord {
  id: string;
  buyerId?: string;
  createdAt: string;
  buyerName: string;
  buyerPhone: string;
  deliveryAddress: string;
  paymentMethod: 'upi' | 'cod';
  fulfillmentMode: 'delivery' | 'hub';
  items: OrderLineItem[];
  subtotal: number;
  logisticsFee: number;
  total: number;
  status: OrderStatus;
}

export interface PriceAlert {
  mandiRateId: string;
  targetPriceQuintal: number;
}
