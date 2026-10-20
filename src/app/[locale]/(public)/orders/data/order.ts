export type OrderStatus =
  | "pending_payment" // Orden creada, cliente en pantalla de pago
  | "payment_failed" // Pago rechazado por la pasarela/banco
  | "processing" // Pago exitoso, orden en almacén lista para empaque
  | "shipped" // Paquete entregado al courier (En camino)
  | "delivered" // Paquete entregado al cliente final
  | "cancelled" // Orden cancelada
  | "refunded"; // Dinero devuelto al cliente

export interface ShippingDetails {
  carrier?: string; // Ej: "Correos de Costa Rica", "Moovin", "Mensajería Privada"
  trackingNumber?: string; // Ej: "CR987654321"
  trackingUrl?: string; // Link directo de rastreo
  shippedAt?: Date | string; // Fecha de despacho
  deliveredAt?: Date | string; // Fecha de entrega
  estimatedDelivery?: string; // Ej: "12 - 14 de Septiembre, 2026"
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number; // En la moneda especificada (entero / centavos)
  quantity: number;
}

export interface OrderDocument {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  currency: "CRC" | "USD";
  status: OrderStatus;
  onvoPaymentIntentId: string;
  shippingDetails?: ShippingDetails;
  createdAt: Date;
  updatedAt: Date;
}
