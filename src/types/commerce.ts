export type CategoryType = 'all' | 'live' | 'eggs';

export type BuyerSegment = 'household' | 'restaurant' | 'hotel' | 'retail' | 'wholesale' | 'caterer';

export interface Product {
  id: string;
  name: string;
  nameMr: string;
  category: CategoryType;
  price: number; // in INR
  originalPrice?: number;
  weight: string; // e.g. "1.2 kg - 1.5 kg"
  description: string;
  descriptionMr: string;
  image: string;
  badge?: string;
  stockStatus: 'in_stock' | 'low_stock' | 'pre_order';
  rating: number;
  reviewsCount: number;
  qualityInfo: string;
  deliveryTime: string;
  nutrition: {
    protein: string;
    fat: string;
    calories: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedWeight?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'COD';
  status: 'Processing' | 'In Transit' | 'Delivered';
  trackingNumber: string;
  buyerType: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  frequency: 'Weekly' | 'Bi-Weekly' | 'Monthly';
  discountPercent: number;
  description: string;
}
