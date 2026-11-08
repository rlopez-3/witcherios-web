"use client";

import { useRef, useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import ServiceCardHorizontal from "./ServiceCardHorizontal";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { SparkleIcon, ChevronLeft, ChevronRight } from "lucide-react";

type ServiceViewHorizontalProps = {
  title: string;
  subtitle?: string;
  services: Product[];
  currency?: SupportedCurrency;
  itemsPerPage?: number;
  serviceType?: "reading" | "ritual";
  emptyMessage?: string;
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

export default function ServiceViewHorizontal({
  title,
  subtitle,
  services,
  currency,
  itemsPerPage = 6,
  serviceType = "reading",
  emptyMessage,
}: ServiceViewHorizontalProps) {
  const tProduct = useTranslations("Product");
  const tServices = useTranslations("Services");
  const locale = useLocale() as SupportedLocale;
  const sectionRef = useRef<HTMLDivElement>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil((services?.length || 0) / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentServices =
    services?.slice(startIndex, startIndex + itemsPerPage) || [];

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

  const displayEmptyMessage = emptyMessage || tServices("emptyMessage");

  if (!services || services.length === 0) {
    return (
      <section className="w-full bg-surface-light font-sans py-12">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col items-center justify-center gap-4 text-center">
          <p className="text-sm font-medium text-forest-600/70 md:text-base">
            {displayEmptyMessage}
          </p>
        </div>
      </section>
    );
  }

  const renderPagination = (className: string = "") => {
    if (totalPages <= 1) return null;

    return (
      <div className={`flex items-center gap-1 md:gap-2 ${className}`}>
        <button
          type="button"
          aria-label={tProduct("prev")}
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1 sm:gap-1.5">
          {paginationRange.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="flex h-9 w-5 items-center justify-center text-xs font-medium text-forest-600/40 md:h-10 md:w-6"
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
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 md:h-10 md:w-10 ${
                  isActive
                    ? "bg-forest-600 text-white shadow-xs"
                    : "border border-transparent bg-transparent text-forest-600/70 hover:border-forest-600/30 hover:bg-forest-50 hover:text-forest-600"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={tProduct("next")}
          disabled={currentPage === totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30 md:h-10 md:w-10"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="w-full bg-surface-light font-sans">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1 md:gap-1.5">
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

          {renderPagination("justify-start md:justify-end shrink-0")}
        </div>

        {/* Doble columna en pantallas grandes (lg:grid-cols-2) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {currentServices.map((service) => (
            <ServiceCardHorizontal
              key={service.id}
              service={service}
              locale={locale}
              currency={currency}
              serviceType={serviceType}
            />
          ))}
        </div>

        {renderPagination("mt-8 justify-center md:mt-10")}
      </div>
    </section>
  );
}
