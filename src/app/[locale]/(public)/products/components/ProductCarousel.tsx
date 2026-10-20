"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import ProductCard from "./ProductCard";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { ChevronLeft, ChevronRight } from "@/icons/icons";

type CarouselProps = {
  title: string;
  subtitle?: string;
  products: Product[];
  currency?: SupportedCurrency;
};

export default function ProductCarousel({
  title,
  subtitle,
  products,
  currency,
}: CarouselProps) {
  const t = useTranslations("Product");
  const locale = useLocale() as SupportedLocale;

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
  }, [products]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    if (!card) return;

    const computedGap = parseFloat(getComputedStyle(el).gap) || 16;
    const step = card.offsetWidth + computedGap;

    const scrollAmount = Math.max(step, el.clientWidth - step);

    el.scrollBy({ left: dir * scrollAmount, behavior: "smooth" });
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="w-full bg-background font-sans">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-3 md:mb-4">
          <div className="flex max-w-2xl flex-col gap-1">
            <h2 className="font-heading text-xl font-bold tracking-wider text-foreground sm:text-2xl md:text-3xl">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm font-sans text-foreground-muted md:text-base">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="relative w-full">
          <button
            type="button"
            aria-label={t("prev")}
            disabled={!canLeft}
            onClick={() => scroll(-1)}
            className="absolute -left-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-xs transition-all duration-200 hover:scale-105 hover:border-primary-500 hover:bg-surface-hover hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-0 md:flex lg:-left-4 lg:h-10 lg:w-10"
          >
            <ChevronLeft className="h-4 w-4 transition-transform hover:-translate-x-0.5" />
          </button>

          <div
            ref={trackRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 pt-1 md:gap-4"
          >
            {products.map((product) => (
              <div
                key={product.id}
                data-card
                className="h-full w-[65vw] shrink-0 snap-start sm:w-56 md:w-60 lg:w-64"
              >
                <ProductCard
                  product={product}
                  locale={locale}
                  currency={currency}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label={t("next")}
            disabled={!canRight}
            onClick={() => scroll(1)}
            className="absolute -right-3 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-xs transition-all duration-200 hover:scale-105 hover:border-primary-500 hover:bg-surface-hover hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-0 md:flex lg:-right-4 lg:h-10 lg:w-10"
          >
            <ChevronRight className="h-4 w-4 transition-transform hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
