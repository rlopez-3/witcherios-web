"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations, useFormatter } from "next-intl";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { marked } from "marked";
import type { BlogPost } from "../data/blog";

interface BlogPostContentProps {
  post: BlogPost;
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const t = useTranslations("Blog");
  const format = useFormatter();

  const [currentSlide, setCurrentSlide] = useState(0);

  const rawImages =
    post.images && post.images.length > 0
      ? post.images
      : post.coverImage
        ? [post.coverImage]
        : [];

  const images = rawImages.map((img) => {
    const cleaned = img.replace(/^\/+/, "");
    return `/${cleaned}`;
  });

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const htmlContent = post.content ? marked.parse(post.content) : "";

  return (
    <article className="py-10 md:py-16 bg-surface-light min-h-screen text-primary font-sans">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="container mx-auto px-4 max-w-3xl"
      >
        {/* Botón de retorno */}
        <Link
          href="/blog"
          className="group mb-4 inline-flex items-center gap-2 text-sm font-semibold text-forest-600 hover:text-forest-700 transition-colors focus:outline-none rounded-md py-1 px-2 -ml-2"
        >
          <span className="text-base transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          <span>{t("backToBlog")}</span>
        </Link>

        {/* Encabezado del Artículo */}
        <header className="mb-6 text-center max-w-2xl mx-auto">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-forest-600 leading-tight tracking-wide mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap font-bold items-center justify-center gap-3 text-xs md:text-sm text-primary-500 font-sans">
            {post.author && (
              <>
                <span className="font-semibold text-primary-500">
                  {post.author}
                </span>
                <span>•</span>
              </>
            )}
            {post.publishedAt && (
              <time dateTime={post.publishedAt}>
                {format.dateTime(new Date(post.publishedAt), {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            )}
          </div>
        </header>

        {/* SECCIÓN 1: Carrusel de Imágenes Estilo Instagram */}
        {images.length > 0 && (
          <section className="mb-16 max-w-md md:max-w-lg mx-auto">
            <div className="relative w-full aspect-4/5 max-h-[65vh] shadow-none flex items-center justify-center group">
              {/* Indicador Numérico */}
              <div className="absolute top-3 right-3 z-30 px-3 py-1 rounded-full bg-surface-light/90 backdrop-blur-md border border-forest-600/30 text-[11px] font-heading font-bold tracking-widest text-forest-600 shadow-sm">
                {currentSlide + 1} / {images.length}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <Image
                    src={images[currentSlide]}
                    alt={`${post.title} - Diapositiva ${currentSlide + 1}`}
                    fill
                    priority
                    className="object-contain rounded-2xl"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Botones de Navegación Lateral */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Anterior diapositiva"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-surface-light/90 text-primary backdrop-blur-md border border-forest-600/30 shadow-md transition-all hover:bg-forest-600 hover:text-white hover:scale-105 z-30"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Siguiente diapositiva"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-surface-light/90 text-primary backdrop-blur-md border border-forest-600/30 shadow-md transition-all hover:bg-forest-600 hover:text-white hover:scale-105 z-30"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Puntos Indicadores (Dots) */}
            {images.length > 1 && (
              <div className="flex justify-center items-center gap-1.5 mt-4">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Ir a la imagen ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentSlide === idx
                        ? "w-6 bg-forest-600"
                        : "w-2 bg-border/60 hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECCIÓN 2: Contenido del Blog */}
        {post.content && (
          <section className="pt-8 border-t border-forest-600/20">
            <div className="flex items-center gap-2 mb-10 text-xs font-semibold uppercase tracking-widest text-forest-600">
              <BookOpen className="w-4 h-4" />
              <span>Lectura del Artículo</span>
            </div>

            <div
              className="blog-content font-sans text-primary-500 text-base md:text-lg leading-relaxed space-y-6
                [&>h1]:font-heading [&>h1]:text-2xl md:[&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-forest-600 [&>h1]:mb-6
                [&>h2]:font-sans [&>h2]:text-xl md:[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-forest-600 [&>h2]:mt-10 [&>h2]:mb-4
                [&>h3]:font-sans [&>h3]:text-lg md:[&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-primary-500 [&>h3]:mt-6 [&>h3]:mb-2
                [&>p]:mb-4 [&>p]:font-medium [&>p]:leading-relaxed
                [&>ul]:my-6 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-3 [&>ul]:font-medium
                [&>ol]:my-6 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-3 [&>ol]:font-medium
                [&>li]:text-primary-500 [&>li]:leading-relaxed 
                [&>hr]:my-10 [&>hr]:border-forest-600/20
                [&>blockquote]:border-l-2 [&>blockquote]:border-forest-600 [&>blockquote]:bg-background/10 [&>blockquote]:py-3 [&>blockquote]:px-5 [&>blockquote]:rounded-r-lg [&>blockquote]:italic [&>blockquote]:text-forest [&>blockquote]:my-6"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </section>
        )}

        {/* Enlaces asociados */}
        {post.links && post.links.length > 0 && (
          <div className="mt-12 pt-6 border-t border-forest-600/20">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-forest-600 mb-3">
              Enlaces Relacionados
            </h3>
            <ul className="space-y-2">
              {post.links.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-forest-600 hover:underline text-sm break-all flex items-center gap-2"
                  >
                    <span>→</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    </article>
  );
}
