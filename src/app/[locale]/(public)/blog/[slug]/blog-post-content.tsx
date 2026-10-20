"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations, useFormatter } from "next-intl";
import type { Blog } from "../data/blog";

interface BlogPostContentProps {
  post: Blog;
}

function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const t = useTranslations("Blog");
  const format = useFormatter();

  const categories = Array.isArray(post.category)
    ? post.category
    : post.category
      ? [post.category]
      : [];

  const readingTime = calculateReadingTime(post.content);

  return (
    <article className="py-12 md:py-20 bg-background min-h-screen text-foreground">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="container mx-auto px-4 max-w-3xl"
      >
        {/* Botón de retorno */}
        <Link
          href="/blog"
          className="group mb-8 md:mb-12 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md py-1 px-2 -ml-2"
        >
          <span className="text-base transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          <span>{t("backToBlog")}</span>
        </Link>

        {/* Header del Artículo */}
        <header className="mb-10 text-center">
          {/* Categorías */}
          {categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {categories.map((cat, i) => (
                <span
                  key={i}
                  className="bg-surface text-gold border border-border px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  {t.has(`categories.${cat}`) ? t(`categories.${cat}`) : cat}
                </span>
              ))}
            </div>
          )}

          {/* Título Principal */}
          <h1 className="mt-3 font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">
            {post.title}
          </h1>

          {/* Metadata: Fecha y Tiempo de Lectura */}
          <div className="mt-6 flex items-center justify-center gap-3 text-xs md:text-sm text-foreground-muted font-sans">
            <time dateTime={post.createdAt}>
              {format.dateTime(new Date(post.createdAt), {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            <span>•</span>
            <span>{t("readingTime", { minutes: readingTime })}</span>
          </div>
        </header>

        {/* Imagen de Portada */}
        {post.coverImage && (
          <div className="relative w-full h-64 sm:h-80 md:h-105 overflow-hidden rounded-2xl md:rounded-3xl shadow-md mb-10 md:mb-14 bg-surface-dark border border-border/50">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        {/* Contenido HTML Generado por TipTap (Prose Typography para fondo oscuro) */}
        <div
          className="prose max-w-none font-sans text-foreground-muted leading-relaxed
            prose-headings:font-heading prose-headings:text-foreground prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:md:text-2xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:mb-5 prose-p:text-base prose-p:md:text-lg
            prose-a:text-gold prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground prose-strong:font-semibold
            prose-ul:my-6 prose-ul:list-disc prose-ul:pl-6
            prose-ol:my-6 prose-ol:list-decimal prose-ol:pl-6
            prose-li:mb-2
            prose-blockquote:border-l-4 prose-blockquote:border-primary-500 prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-foreground
            prose-img:rounded-2xl prose-img:shadow-sm"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </motion.div>
    </article>
  );
}
