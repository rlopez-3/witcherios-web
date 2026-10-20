import { getTranslations } from "next-intl/server";
// import HeroBanners from "./home/HeroBanners";
import ProductCarousel from "./products/components/ProductCarousel";
import { getProducts } from "./products/data/products";
import { SupportedLocale } from "./products/data/product";
import Hero from "./home/Hero";
import { EventCarousel } from "./events/components/EventCarousel";
import { MOCK_EVENTS } from "./events/data/events.mock";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const currentLocale = locale as SupportedLocale;

  const [t, products] = await Promise.all([
    getTranslations({ locale: currentLocale, namespace: "Home" }),
    getProducts(currentLocale),
  ]);

  return (
    <div className="w-full">
      <Hero
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        bookButtonText={t("hero.book")}
        shopButtonText={t("hero.shop")}
        ritualButtonText={t("hero.ritual")}
        leftPngSrc="/HADA.png"
        rightPngSrc="/LUNA.png"
      />

      <div className="container mx-auto py-8 px-6 max-w-350 space-y-4 md:space-y-6">
        <ProductCarousel
          title={t("recommendedTitle")}
          subtitle={t("recommendedSubtitle")}
          products={products}
        />

        <EventCarousel
          title={t("eventsTitle")}
          subtitle={t("eventsSubtitle")}
          events={MOCK_EVENTS}
        />

        {/* posts */}
        {/* redes */}
      </div>
    </div>
  );
}
