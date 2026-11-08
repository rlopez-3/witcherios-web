"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Calendar, MapPin, Info, MessageCircle, Sparkles } from "lucide-react";
import { Event } from "../data/event";
import { cn } from "@/lib/utils/utils"; // O asegúrate de tener tu función de clases si la usas

type EventCardCarouselItemProps = {
  event: Event;
  locale?: string;
  whatsappNumber?: string;
  className?: string; // <- Añadido para flexibilidad
};

export function EventCardCarouselItem({
  event,
  locale = "es",
  whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "50600000000",
  className,
}: EventCardCarouselItemProps) {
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
    <article
      className={cn(
        "group flex shrink-0 gap-3 p-3 rounded-2xl border border-forest-600/30 bg-white hover:border-gold/60 hover:shadow-xl hover:shadow-gold/10 transition-all duration-300",
        // Si no se pasa un ancho por props, usa el ancho de carrusel por defecto
        className || "w-75 sm:w-85 snap-start",
      )}
    >
      {/* Miniatura Imagen */}
      <div className="relative w-28 sm:w-32 h-32 sm:h-36 shrink-0 rounded-xl overflow-hidden bg-surface-light/60 border border-forest-600/20">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 112px, 128px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {event.isPromoted && (
          <span className="absolute top-1.5 left-1.5 z-10 flex items-center justify-center p-1 rounded-full bg-surface-light/90 text-gold border border-forest-600/30 shadow-sm backdrop-blur-md">
            <Sparkles className="w-3 h-3" />
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
        <div className="space-y-1.5">
          <h3 className="text-base font-heading tracking-wider font-semibold text-primary group-hover:text-gold transition-colors line-clamp-2 leading-snug">
            {event.title}
          </h3>

          <div className="space-y-1 text-[11px] font-semibold text-primary-500">
            <div className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="line-clamp-1">{event.dateString}</span>
            </div>

            <div className="flex items-center gap-1.5 font-semibold text-primary-500">
              <MapPin className="w-3.5 h-3.5 text-gold/80 shrink-0" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>
        </div>

        {/* Footer Tarjeta */}
        <div className="mt-2 pt-2 border-t border-forest-600/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-primary-500">
              {t("value")}
            </span>
            <span className="text-xs font-bold text-gold">{event.price}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <a
              href={generateInfoWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("info")}
              className="flex items-center justify-center h-8 w-8 rounded-full border border-forest-600/30 text-primary hover:bg-forest-600 hover:text-white hover:border-forest-600 transition-all shrink-0"
            >
              <Info className="h-3.5 w-3.5" />
            </a>

            <a
              href={generateBookingWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1 h-8 rounded-md bg-primary px-3 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs hover:bg-primary-600 transition-all"
            >
              <MessageCircle className="h-3 w-3 fill-current" />
              <span>{t("book")}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
