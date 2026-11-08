"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import ProductCard from "./ProductCard";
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

export default function ProductCarousel({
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
    <section className="w-full bg-background py-6 font-sans">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-4 flex flex-col gap-4 md:mb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-1">
            <div className="flex max-w-2xl flex-row items-center gap-2">
              <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
              <h2 className="font-heading text-3xl font-bold tracking-wider text-foreground sm:text-2xl md:text-3xl">
                {title}
              </h2>
              <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
            </div>
            {subtitle && (
              <p className="text-sm font-sans text-foreground-muted md:text-base">
                {subtitle}
              </p>
            )}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label={t("prev")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-xs transition-all duration-200 hover:border-primary-500 hover:bg-surface-hover hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label={t("next")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-xs transition-all duration-200 hover:border-primary-500 hover:bg-surface-hover hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 pt-1 scrollbar-hide md:gap-4 touch-pan-x"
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
        </div>
      </div>
    </section>
  );
}
