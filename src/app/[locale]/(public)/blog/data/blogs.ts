import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import type { BlogPost } from "./blog";

const BLOGS_DIR = path.join(process.cwd(), "public/blogs");

export function getAllBlogs(): BlogPost[] {
  if (!fs.existsSync(BLOGS_DIR)) {
    return [];
  }

  const folders = fs.readdirSync(BLOGS_DIR);

  const posts: BlogPost[] = folders
    .map((folderId) => {
      const folderPath = path.join(BLOGS_DIR, folderId);

      if (!fs.statSync(folderPath).isDirectory()) return null;

      const files = fs.readdirSync(folderPath);

      const mdFile = files.find((file) => file.toLowerCase() === "blog.md");

      if (!mdFile) return null;

      const mdPath = path.join(folderPath, mdFile);
      const fileContent = fs.readFileSync(mdPath, "utf8");
      const { data, content } = matter(fileContent);

      // Convertir markdown a HTML
      const htmlContent = marked.parse(content) as string;

      // Filtrar y ordenar las imágenes numéricamente
      const imageFiles = files
        .filter((file) => /\.(jpg|jpeg|png|webp|gif)$/i.test(file))
        .sort((a, b) => {
          const numA = parseInt(a.replace(/\D/g, ""), 10) || 0;
          const numB = parseInt(b.replace(/\D/g, ""), 10) || 0;
          return numA - numB;
        });

      const images = imageFiles.map((img) => `/blogs/${folderId}/${img}`);

      const coverImage = data.coverImage
        ? `/blogs/${folderId}/${data.coverImage}`
        : images[0] || undefined;

      return {
        id: folderId,
        slug: data.slug || folderId,
        title: data.title || `Blog ${folderId}`,
        excerpt:
          data.excerpt || content.replace(/<[^>]*>/g, "").slice(0, 150) + "...",
        content: htmlContent,
        publishedAt: data.publishedAt || "2026-01-01",
        author: data.author || "Witcherios",
        category: data.category || "General",
        status: data.status || "published",
        images: images,
        links: data.links || [],
        coverImage: coverImage,
        cover: data.cover ?? false,
      };
    })
    .filter(Boolean) as BlogPost[];

  return posts.sort((a, b) => Number(b.id) - Number(a.id));
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getAllBlogs();
  return posts.find((p) => p.slug === slug || p.id === slug) || null;
}
