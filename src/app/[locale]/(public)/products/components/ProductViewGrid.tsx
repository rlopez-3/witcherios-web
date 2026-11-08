"use client";

import { useRef, useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import ProductCard from "./ProductCardLight";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { SparkleIcon, ChevronLeft, ChevronRight } from "lucide-react";

type ProductViewGridProps = {
  title: string;
  subtitle?: string;
  products: Product[];
  currency?: SupportedCurrency;
  itemsPerPage?: number;
};

const generatePagination = (current: number, total: number) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | string)[] = [];
  pages.push(1);

  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) pages.push("...");

  pages.push(total);
  return pages;
};

export default function ProductViewGrid({
  title,
  subtitle,
  products,
  currency,
  itemsPerPage = 12,
}: ProductViewGridProps) {
  const t = useTranslations("Product");
  const locale = useLocale() as SupportedLocale;
  const sectionRef = useRef<HTMLDivElement>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil((products?.length || 0) / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts =
    products?.slice(startIndex, startIndex + itemsPerPage) || [];

  const paginationRange = useMemo(
    () => generatePagination(currentPage, totalPages),
    [currentPage, totalPages],
  );

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);

    if (sectionRef.current) {
      const offset = 80;
      const top =
        sectionRef.current.getBoundingClientRect().top +
        window.scrollY -
        offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  if (!products || products.length === 0) {
    return (
      <section className="w-full bg-surface-light font-sans">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm font-medium text-primary md:text-base">
            {t("noProductsFound")}
          </p>
        </div>
      </section>
    );
  }

  const renderPagination = (className: string = "") => {
    if (totalPages <= 1) return null;

    return (
      <div className={`flex items-center gap-1 md:gap-2 ${className}`}>
        {/* Botón Anterior */}
        <button
          type="button"
          aria-label={t("prev")}
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-600 bg-white text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Números de página */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {paginationRange.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="flex h-9 w-5 items-center justify-center text-xs font-medium text-forest-600 md:h-10 md:w-6"
                >
                  ...
                </span>
              );
            }

            const isActive = page === currentPage;
            return (
              <button
                key={`page-${page}`}
                onClick={() => handlePageChange(page as number)}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary md:h-10 md:w-10 ${
                  isActive
                    ? "bg-forest-600 text-white shadow-xs"
                    : "text-forest-600 hover:bg-forest-600 hover:text-white hover:border-forest-600"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {page}
              </button>
            );
          })}
        </div>

        {/* Botón Siguiente */}
        <button
          type="button"
          aria-label={t("next")}
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-600 bg-white text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-surface-light font-sans py-8"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1 md:gap-1.5">
            <div className="flex max-w-2xl flex-row items-center gap-2">
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
              <h2 className="font-heading text-2xl font-bold tracking-wider text-forest-600 sm:text-2xl md:text-3xl">
                {title}
              </h2>
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
            </div>
            {subtitle && (
              <p className="text-sm font-sans text-primary/80 md:text-base">
                {subtitle}
              </p>
            )}
          </div>

          {renderPagination("justify-start md:justify-end shrink-0")}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              currency={currency}
            />
          ))}
        </div>

        {renderPagination("mt-8 justify-center md:mt-10")}
      </div>
    </section>
  );
}
