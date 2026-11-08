import { SupportedCurrency } from "../../products/data/product";

export type OrderStatus =
  | "pending_payment"
  | "in_preparation"
  | "shipped"
  | "completed"
  | "cancelled"
  | "refunded";

export interface ShippingDetails {
  carrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  shippedAt?: Date | string;
  completedAt?: Date | string;
  estimatedDelivery?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  currency: SupportedCurrency;
  quantity: number;
}

export interface OrderDocument {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  currency: SupportedCurrency;
  status: OrderStatus;
  onvoPaymentIntentId: string;
  shippingDetails?: ShippingDetails;
  createdAt: Date;
  updatedAt: Date;
}
