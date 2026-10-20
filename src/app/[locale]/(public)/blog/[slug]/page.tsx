// src/app/[locale]/(public)/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogPostContent } from "./blog-post-content";
import type { Blog } from "../data/blog";
import { mockBlogs } from "../data/blog.mock";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

async function getPost(slug: string): Promise<Blog | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/posts/${slug}`, {
      next: { revalidate: 60 },
    });

    if (res.ok) {
      return res.json();
    }
  } catch (err) {
    console.warn("API no disponible, usando fallback local de mockBlogs:", err);
  }

  // Fallback para desarrollo usando mockBlogs si la API falla o no existe
  const localPost = mockBlogs.find((p) => p.slug === slug);
  return localPost || null;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Artículo no encontrado" };
  }

  const cleanDescription =
    post.excerpt || post.content.replace(/<[^>]*>/g, "").slice(0, 160);

  return {
    title: `${post.title} | Blog`,
    description: cleanDescription,
    openGraph: {
      title: post.title,
      description: cleanDescription,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostContent post={post} />;
}
