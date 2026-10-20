"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Calendar, MapPin, Info, Sparkles, MessageCircle } from "lucide-react";
import { Event } from "../data/event";

type EventCardHorizontalProps = {
  event: Event;
  locale?: string;
  whatsappNumber?: string;
};

export function EventCardHorizontal({
  event,
  locale = "es",
  whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50600000000",
}: EventCardHorizontalProps) {
  const t = useTranslations("Events");

  const generateInfoWhatsappUrl = () => {
    const message = t("waInfoMsg", { title: event.title });
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const generateBookingWhatsappUrl = () => {
    const message = t("waBookMsg", { title: event.title });
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <article className="group relative flex flex-col sm:flex-row gap-4 sm:gap-6 p-3.5 sm:p-4 rounded-2xl border border-border bg-surface hover:border-primary-500 hover:shadow-lg transition-all duration-300">
      {/* Contenedor de Imagen */}
      <div className="relative w-full sm:w-60 h-48 sm:h-40 shrink-0 rounded-xl overflow-hidden bg-surface-dark border border-border/50">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 100vw, 240px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {event.isPromoted && (
          <span className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-surface-dark/90 border border-border/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold shadow-md backdrop-blur-md">
            <Sparkles className="w-3 h-3 text-gold" />
            <span>{t("promoted")}</span>
          </span>
        )}
      </div>

      {/* Detalle de Información */}
      <div className="flex-1 flex flex-col justify-between py-0.5">
        <div className="space-y-2">
          <h3 className="text-base sm:text-lg font-heading font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-2 leading-snug">
            {event.title}
          </h3>

          <div className="space-y-1.5 text-xs sm:text-sm text-foreground-muted">
            <div className="flex items-center gap-2 font-medium">
              <Calendar className="w-4 h-4 text-gold shrink-0" />
              <span>{event.dateString}</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold/70 shrink-0" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-0 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-subtle sm:border-t-0 sm:pt-0">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-foreground-muted font-medium">
              {t("priceLabel")}
            </span>
            <span className="text-base sm:text-lg font-bold text-gold">
              {event.price}
            </span>
          </div>

          <div className="relative z-10 flex items-center gap-2 w-full sm:w-auto">
            {/* Botón de Información */}
            <a
              href={generateInfoWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 rounded-md border border-border bg-transparent px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-surface-hover hover:text-gold focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <Info className="h-3.5 w-3.5" />
              <span>{t("info")}</span>
            </a>

            {/* Botón de Agendar */}
            <a
              href={generateBookingWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 rounded-md bg-primary-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-primary-600 focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <MessageCircle className="h-3.5 w-3.5 fill-current" />
              <span>{t("book")}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
