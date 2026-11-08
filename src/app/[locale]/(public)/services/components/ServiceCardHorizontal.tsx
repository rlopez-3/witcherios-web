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
import { CalendarIcon, InfoIcon } from "lucide-react";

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
    <article className="group relative flex flex-row gap-4 overflow-hidden rounded-2xl border border-forest-600/30 bg-white p-3 transition-all duration-300 hover:border-gold/60 hover:shadow-xl hover:shadow-gold/10 sm:gap-5 sm:p-4 font-sans">
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-xl bg-surface-light/60 border border-forest-600/20 sm:w-36 md:w-44">
        <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
          {service.badge === "sale" && (
            <span className="rounded-full bg-forest-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white shadow-xs">
              {tProduct("sale")}
            </span>
          )}
          {service.badge === "new" && (
            <span className="rounded-full bg-surface-light/90 border border-forest-600/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-gold shadow-xs backdrop-blur-xs">
              {tProduct("new")}
            </span>
          )}
          {discount && (
            <span className="rounded-full bg-forest-600 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs">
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
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-forest-600/50">
            {tServices("noImage")}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5 justify-between">
        <div className="space-y-1.5">
          {/* Título en forest-600 por defecto */}
          <h3 className="font-heading text-base tracking-wide font-semibold leading-snug text-forest-600 group-hover:text-gold transition-colors">
            {name}
          </h3>

          {/* Descripción en primary-500 con buena legibilidad */}
          {description && (
            <p className="line-clamp-2 text-xs md:text-sm font-medium leading-relaxed text-primary-500">
              {description}
            </p>
          )}
        </div>

        {/* Fila única inferior garantizando que precio y botones convivan sin saltos */}
        <div className="mt-3 pt-3 border-t border-forest-600/20 flex items-center justify-between gap-2">
          {/* Precio con prioridad de espacio */}
          <div className="flex items-baseline gap-1.5 shrink-0">
            <span className="text-sm sm:text-base font-bold tracking-tight text-gold">
              {formatPrice(currentPrice, activeCurrency, locale)}
            </span>
            {originalPrice && (
              <span className="text-[11px] font-medium text-primary/40 line-through">
                {formatPrice(originalPrice, activeCurrency, locale)}
              </span>
            )}
          </div>

          {/* Botones adaptativos en la misma línea */}
          <div className="relative z-10 flex items-center gap-1.5 shrink min-w-0">
            {/* Botón de Información con hover en primary-700 */}
            <a
              href={generateInfoWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-full border border-forest-600/40 bg-transparent px-2 sm:px-2.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-primary transition-all hover:bg-forest-600 hover:text-white hover:border-forest-600 shrink truncate"
            >
              <InfoIcon className="h-3 w-3 shrink-0" />
              <span className="truncate">{tServices("info")}</span>
            </a>

            {/* Botón de Agendar */}
            <a
              href={generateBookingWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 rounded-md bg-primary px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-white shadow-xs transition-all hover:bg-primary-600 shrink-0"
            >
              <CalendarIcon className="h-3 w-3 shrink-0" />
              <span>{tServices("book")}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
