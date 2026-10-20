"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import {
  formatPrice,
  getDefaultCurrency,
} from "@/app/[locale]/(public)/products/data/product";
import { CalendarIcon, InfoIcon, HeartIcon } from "lucide-react";

type ServiceCardHorizontalProps = {
  service: Product;
  locale: SupportedLocale;
  currency?: SupportedCurrency;
  serviceType?: "reading" | "ritual";
  whatsappNumber?: string;
};

export default function ServiceCardHorizontal({
  service,
  locale,
  currency,
  whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50600000000",
}: ServiceCardHorizontalProps) {
  const tProduct = useTranslations("Product");
  const tServices = useTranslations("Services");

  const activeCurrency = currency || getDefaultCurrency(locale);
  const currentPrice = service.prices[activeCurrency];
  const originalPrice = service.originalPrices?.[activeCurrency];

  const name = service.name[locale] || service.name.es;
  const description = service.description?.[locale] || service.description?.es;
  const categoryLabel =
    service.categoryLabel?.[locale] ||
    service.categoryLabel?.es ||
    service.category;

  const discount =
    originalPrice && originalPrice > currentPrice
      ? Math.round((1 - currentPrice / originalPrice) * 100)
      : null;

  const generateInfoWhatsappUrl = () => {
    const message = tServices("waInfoMsg", { name });
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const generateBookingWhatsappUrl = () => {
    const message = tServices("waBookMsg", { name });
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <article className="group relative flex flex-row gap-4 overflow-hidden rounded-xl border border-border bg-surface p-3 transition-all duration-300 hover:border-primary-500 hover:shadow-md sm:gap-5 sm:p-4 font-sans">
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg bg-surface-dark border border-border/50 sm:w-36 md:w-44">
        <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
          {service.badge === "sale" && (
            <span className="rounded-full bg-primary-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white shadow-xs">
              {tProduct("sale")}
            </span>
          )}
          {service.badge === "new" && (
            <span className="rounded-full bg-surface-dark/90 border border-border/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-gold shadow-xs backdrop-blur-xs">
              {tProduct("new")}
            </span>
          )}
          {discount && (
            <span className="rounded-full bg-forest-500 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs">
              -{discount}%
            </span>
          )}
        </div>

        {service.image ? (
          <Image
            src={service.image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-foreground-muted">
            {tServices("noImage")}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-heading font-semibold uppercase tracking-widest text-gold">
              {categoryLabel}
            </span>
            <h3 className="mt-1 font-sans text-base tracking-normal font-semibold leading-snug text-foreground group-hover:text-gold transition-colors">
              {name}
            </h3>
          </div>
        </div>

        {description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-foreground-muted">
            {description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-subtle">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-gold">
              {formatPrice(currentPrice, activeCurrency, locale)}
            </span>
            {originalPrice && (
              <span className="text-xs font-medium text-foreground-muted/60 line-through">
                {formatPrice(originalPrice, activeCurrency, locale)}
              </span>
            )}
          </div>

          <div className="relative z-10 flex items-center gap-2">
            {/* Botón de Información */}
            <a
              href={generateInfoWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-surface-hover hover:text-gold"
            >
              <InfoIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{tServices("info")}</span>
            </a>

            {/* Botón de Agendar */}
            <a
              href={generateBookingWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-md bg-primary-500 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide text-white shadow-xs transition-colors hover:bg-primary-600"
            >
              <CalendarIcon className="h-3.5 w-3.5" />
              <span>{tServices("book")}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
