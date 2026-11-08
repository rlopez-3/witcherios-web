import { getTranslations } from "next-intl/server";
import { EventCarousel } from "./components/EventCarousel";
import { EventViewHorizontal } from "./components/EventViewHorizontal";
import { MOCK_EVENTS } from "./data/events.mock";

type EventsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function EventsPage({ params }: EventsPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Events" });

  return (
    <div className="w-full bg-surface-light min-h-screen py-8">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Sección de Carrusel Destacado */}
        <EventCarousel
          title={t("featuredTitle")}
          events={MOCK_EVENTS}
          locale={locale}
        />

        {/* Lista Principal / Vista Horizontal con EventCardCarouselItem */}
        <EventViewHorizontal
          title={t("allEventsTitle")}
          subtitle={t("allEventsSubtitle")}
          events={MOCK_EVENTS}
          locale={locale}
        />
      </div>
    </div>
  );
}
