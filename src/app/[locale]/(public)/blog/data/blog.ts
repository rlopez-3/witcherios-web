export interface Blog {
  id: string; // Identificador único (CUID o UUID)
  title: string; // Título del artículo
  slug: string; // URL amigable (ej: "beneficios-de-la-terapia")
  content: string; // El HTML generado por el editor (TipTap)
  coverImage: string; // URL de la imagen (Cloudinary, S3, etc.)
  excerpt: string; // Resumen corto para las tarjetas de la lista
  category: "Rituales" | "Herbolaria" | "Esoterismo" | "Tarot"; // Categorías fijas
  status: "draft" | "published"; // Para guardar borradores
  createdAt: string; // Fecha de creación
  updatedAt: string; // Fecha de última edición
}

export type CreatePostInput = Omit<Blog, "id" | "createdAt" | "updatedAt">;
