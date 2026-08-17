import type { CartItem } from "./cart";

export interface CustomerInfo {
  firstName: string;
  company: string;
  streetAddress: string;
  apartment: string;
  townAddress: string;
  state: string;
  phone: string;
  email: string;
  saveInfo: boolean;
}

export type PaymentMethod = "bank" | "cash";

export interface Order {
  id: string;
  customer: CustomerInfo;
  items: CartItem[];
  paymentMethod: PaymentMethod;
  coupon: string;
  subtotal: number;
  shipping: number;
  total: number;
  createdAt: string;
}