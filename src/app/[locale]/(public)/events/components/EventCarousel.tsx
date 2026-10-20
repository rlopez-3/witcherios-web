"use client";

import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Event } from "../data/event";
import { EventCardCarouselItem } from "./EventCardCarouselItem";

type EventCarouselProps = {
  events: Event[];
  title?: string;
  subtitle?: string;
  locale?: string;
};

export function EventCarousel({
  events,
  title,
  subtitle,
  locale = "es",
}: EventCarouselProps) {
  const t = useTranslations("Events");
  const displayTitle = title || t("upcomingTitle");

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
  }, [events]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === "left" ? -340 : 340;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  if (!events || events.length === 0) return null;

  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8">
        {/* Header */}
        <div className="mb-4 flex flex-col gap-4 md:mb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1 md:gap-1.5">
            <h2 className="font-heading text-xl font-semibold tracking-wide text-foreground sm:text-2xl md:text-3xl">
              {displayTitle}
            </h2>
            {subtitle && (
              <p className="text-sm font-sans text-foreground-muted md:text-base">
                {subtitle}
              </p>
            )}
          </div>

          {/* Botones de navegación */}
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

        {/* Track deslizable */}
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-4 pt-1 scrollbar-hide md:gap-4 touch-pan-x"
          >
            {events.map((event) => (
              <EventCardCarouselItem
                key={event.id}
                event={event}
                locale={locale}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
