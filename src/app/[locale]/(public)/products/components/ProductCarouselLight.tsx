"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import ProductCardLight from "./ProductCardLight";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { ChevronLeft, ChevronRight, SparkleIcon } from "lucide-react";

type CarouselProps = {
  title: string;
  subtitle?: string;
  products: Product[];
  currency?: SupportedCurrency;
};

export default function ProductCarouselLight({
  title,
  subtitle,
  products,
  currency,
}: CarouselProps) {
  const t = useTranslations("Product");
  const locale = useLocale() as SupportedLocale;

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
  };

  useEffect(() => {
    checkScrollability();
    const el = scrollContainerRef.current;
    if (!el) return;

    el.addEventListener("scroll", checkScrollability, { passive: true });
    window.addEventListener("resize", checkScrollability);

    return () => {
      el.removeEventListener("scroll", checkScrollability);
      window.removeEventListener("resize", checkScrollability);
    };
  }, [products]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === "left" ? -340 : 340;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="w-full bg-surface-light py-8 font-sans">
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
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label={t("prev")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label={t("next")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Track del carrusel */}
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 pt-1 scrollbar-hide md:gap-5 touch-pan-x"
          >
            {products.map((product) => (
              <div
                key={product.id}
                data-card
                className="h-full w-[75vw] shrink-0 snap-start sm:w-64 md:w-72"
              >
                <ProductCardLight
                  product={product}
                  locale={locale}
                  currency={currency}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
