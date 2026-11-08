"use client";

import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, SparkleIcon } from "lucide-react";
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
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(
      Math.ceil(el.scrollLeft + el.clientWidth) < el.scrollWidth - 2,
    );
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
    <section className="w-full bg-surface-light font-sans pt-6 pb-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Cabecera */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex max-w-2xl flex-col gap-1">
            <div className="flex max-w-2xl flex-row items-center gap-2">
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
              <h2 className="font-heading text-3xl font-bold tracking-wider text-forest-600 sm:text-3xl md:text-4xl">
                {displayTitle}
              </h2>
              <SparkleIcon className="w-3.5 h-3.5 text-forest-600 fill-forest-600 shrink-0" />
            </div>
            {subtitle && (
              <p className=" font-sans font-semibold text-forest-600/80 ">
                {subtitle}
              </p>
            )}
          </div>

          {/* Flechas de navegación con tonos verdes (idéntico al blog) */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              aria-label={t("prev")}
              disabled={!canScrollLeft}
              onClick={() => scroll("left")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={t("next")}
              disabled={!canScrollRight}
              onClick={() => scroll("right")}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-600/40 bg-surface-light text-forest-600 shadow-xs transition-all duration-200 hover:bg-forest-600 hover:text-white hover:border-forest-600 disabled:pointer-events-none disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Track del carrusel */}
        <div className="relative w-full">
          <div
            ref={scrollContainerRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 pt-1 md:gap-5"
          >
            {events.map((event) => (
              <div key={event.id} className="shrink-0 snap-start">
                <EventCardCarouselItem event={event} locale={locale} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
