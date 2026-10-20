export type EventCategory =
  | "taller"
  | "lectura"
  | "ritual"
  | "charla"
  | "comunidad";

export type EventLocationType = "presencial" | "virtual" | "hibrido";

export type EventStatus =
  | "draft"
  | "published"
  | "sold_out"
  | "cancelled"
  | "completed";

export interface EventLocation {
  type: EventLocationType;
  address?: string; // Dirección física para eventos presenciales
  meetingUrl?: string; // Enlace de Zoom/Meet para eventos virtuales (protegido post-reserva)
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  category: EventCategory;
  status: EventStatus;
  startDate: string;
  endDate: string;
  location: EventLocation;

  price: number;
  currency: "CRC" | "USD";
  capacity: number;
  registeredCount: number;

  // Metadatos
  isFeatured?: boolean;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export type CreateEventInput = Omit<
  Event,
  "id" | "registeredCount" | "createdAt" | "updatedAt"
>;
export type UpdateEventInput = Partial<CreateEventInput>;

export type EventSummary = Pick<
  Event,
  | "id"
  | "slug"
  | "title"
  | "shortDescription"
  | "imageUrl"
  | "category"
  | "startDate"
  | "price"
  | "currency"
  | "capacity"
  | "registeredCount"
  | "status"
  | "location"
>;
