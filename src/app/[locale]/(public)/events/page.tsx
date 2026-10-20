import { getTranslations } from "next-intl/server";
import { EventCardHorizontal } from "./components/EventCardHorizontal";
import { EventCarousel } from "./components/EventCarousel";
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
    <div className="container mx-auto max-w-6xl px-4 py-8 bg-background">
      {/* Secciones de Carrusel */}
      <EventCarousel
        title={t("featuredTitle")}
        events={MOCK_EVENTS}
        locale={locale}
      />

      {/* Lista Principal Vertical */}
      <section className="space-y-6 px-4 py-4 md:px-6 md:py-8">
        <div className="border-b border-border pb-3">
          <h2 className="text-xl sm:text-2xl font-heading tracking-wide font-semibold text-foreground">
            {t("allEventsTitle")}
          </h2>
          <p className="text-sm font-sans text-foreground-muted md:text-base">
            {t("allEventsSubtitle")}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {MOCK_EVENTS.map((event) => (
            <EventCardHorizontal key={event.id} event={event} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
