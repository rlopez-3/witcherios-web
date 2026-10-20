"use client";

import { useTranslations } from "next-intl";
import { Event } from "../data/event";
import { EventCardHorizontal } from "./EventCardHorizontal";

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
    <section className="w-full bg-background">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        <div className="mb-4 flex flex-col gap-1 md:mb-6 md:gap-1.5">
          <h2 className="font-heading font-bold text-foreground sm:text-2xl md:text-3xl">
            {displayTitle}
          </h2>
          {subtitle && (
            <p className="text-sm font-sans text-foreground-muted md:text-base">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 pb-4 pt-1 sm:gap-4 lg:gap-6">
          {events.map((event) => (
            <EventCardHorizontal key={event.id} event={event} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
