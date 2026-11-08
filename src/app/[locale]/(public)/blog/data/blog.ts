export type BlogPost = {
  cover?: boolean;
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string; // Contenido HTML principal
  publishedAt: string; // Fecha de publicación
  author?: string; // Autor del post
  category?: string; // Categoría del blog
  status?: "published" | "draft";
  images?: string[]; // Imágenes ordenadas de la carpeta
  links?: string[]; // Enlaces relacionados
  coverImage?: string; // Imagen de portada principal
};

export type CreatePostInput = Omit<BlogPost, "id" | "publishedAt">;
