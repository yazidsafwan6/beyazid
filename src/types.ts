export enum ProductStatus {
  READY = "READY",
  PO = "PO",
}

export interface Product {
  id: string;
  name: string;
  category: string;
  country: string;
  originalPrice: number;
  feeJastip: number;
  stock: number;
  status: ProductStatus;
  statusLabel?: string; // e.g. "PO (7 Hari)"
  image: string;
  description: string;
  rating: number;
  soldCount: number;
  colors: string[]; // hex or color names
  sizes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  color: string;
  size: string;
}

export enum OrderStatus {
  PENDING_PAYMENT = "PENDING_PAYMENT",
  PROCESSING = "PROCESSING",
  PURCHASED = "PURCHASED",
  SHIPPING = "SHIPPING",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export interface LogItem {
  title: string;
  time: string;
  author: string;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  items: CartItem[];
  subtotal: number;
  jastipFee: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: string;
  paymentProofUrl?: string;
  trackingId?: string;
  courier?: string;
  date: string;
  updatedAt: string;
  adminNotes: string;
  logHistory: LogItem[];
  feedback?: {
    rating: number;
    comment: string;
    date: string;
  };
}

export interface HubStock {
  name: string;
  capacity: number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: "status_change" | "restock" | "info" | "system";
  orderId?: string;
  productId?: string;
}
