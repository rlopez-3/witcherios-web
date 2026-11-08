"use client";

import { useEffect, useRef, useState } from "react";
import BlogCard from "./BlogCard";
import { ChevronLeft, ChevronRight, SparkleIcon } from "lucide-react";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage?: string;
  category: string;
  publishedAt: string;
  readingTime?: string;
};

type BlogCarouselProps = {
  title: string;
  subtitle?: string;
  posts: BlogPost[];
  locale?: string;
};

export default function BlogCarousel({
  title,
  subtitle,
  posts,
  locale = "es",
}: BlogCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth - 2);
  };

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [posts]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    if (!card) return;

    const computedGap = parseFloat(getComputedStyle(el).gap) || 20;
    const step = card.offsetWidth + computedGap;
    const scrollAmount = Math.max(step, el.clientWidth - step);

    el.scrollBy({ left: dir * scrollAmount, behavior: "smooth" });
  };

  if (!posts || posts.length === 0) return null;

  return (
    <section className="w-full bg-surface-light font-sans py-8">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Cabecera */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-1">
            <div className="flex max-w-2xl flex-row items-center gap-2">
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
              <h2 className="font-heading text-3xl font-bold tracking-wider text-forest-600 sm:text-3xl md:text-4xl">
                {title}
              </h2>
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
            </div>
            {subtitle && (
              <p className="text-sm font-sans text-forest-600/80 md:text-base">
                {subtitle}
              </p>
            )}
          </div>

          {/* Flechas de navegación con tonos verdes */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              aria-label="Anterior"
              disabled={!canLeft}
              onClick={() => scroll(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Siguiente"
              disabled={!canRight}
              onClick={() => scroll(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Track del carrusel */}
        <div className="relative w-full">
          <div
            ref={trackRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 pt-1 md:gap-5"
          >
            {posts.map((post, idx) => (
              <div
                key={post.id}
                data-card
                className="h-full w-[75vw] sm:w-64 md:w-72 shrink-0 snap-start"
              >
                <BlogCard post={post} index={idx} locale={locale} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
