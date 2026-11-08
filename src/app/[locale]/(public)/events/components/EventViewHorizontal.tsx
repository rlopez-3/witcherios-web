"use client";

import { useTranslations } from "next-intl";
import { Event } from "../data/event";
import { EventCardCarouselItem } from "./EventCardCarouselItem";

type EventViewHorizontalProps = {
  events: Event[];
  title?: string;
  subtitle?: string;
  locale?: string;
};

export function EventViewHorizontal({
  events,
  title,
  subtitle,
  locale = "es",
}: EventViewHorizontalProps) {
  const t = useTranslations("Events");
  const displayTitle = title || t("upcomingTitle");

  if (!events || events.length === 0) return null;

  return (
    <section className="w-full bg-surface-light font-sans">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-6 flex flex-col gap-1 md:gap-1.5 border-b border-forest-600/20 pb-4">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-forest-600 tracking-wide">
            {displayTitle}
          </h2>
          {subtitle && (
            <p className="font-semibold font-sans text-forest-600/80 md:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {/* Pasamos className="w-full" para que abarque todo el ancho de la columna del grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 pb-4 pt-1 items-stretch">
          {events.map((event) => (
            <EventCardCarouselItem
              key={event.id}
              event={event}
              locale={locale}
              className="w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
