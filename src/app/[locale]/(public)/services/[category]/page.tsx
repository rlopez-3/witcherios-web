import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getReadings } from "../readings/data/readings";
import { getRitualsByCategoryLabel, getRituals } from "../rituals/data/rituals";
import ServiceViewHorizontal from "../components/ServiceViewHorizontal";
import { Breadcrumbs } from "@/lib/components/Breadcrumbs";
import type {
  SupportedLocale,
  Product,
} from "@/app/[locale]/(public)/products/data/product";

type CategoryPageProps = {
  params: Promise<{
    locale: SupportedLocale;
    category: string;
  }>;
};

function formatSlugToLabel(slug: string): string {
  const decoded = decodeURIComponent(slug);
  return decoded.charAt(0).toUpperCase() + decoded.slice(1);
}

export default async function ServiceCategoryPage({
  params,
}: CategoryPageProps) {
  const { locale, category } = await params;
  const tLayout = await getTranslations("Layout");

  const categorySlug = category.toLowerCase();
  const isReading =
    categorySlug === "readings" ||
    categorySlug === "lecturas" ||
    categorySlug === "tarot";
  const isRitual = categorySlug === "rituals" || categorySlug === "rituales";

  let services: Product[] = [];
  let serviceType: "reading" | "ritual" = "reading";

  if (isReading) {
    services = await getReadings(locale);
    serviceType = "reading";
  } else if (isRitual) {
    const categoryLabelValue = formatSlugToLabel(category);
    services = await getRitualsByCategoryLabel(categoryLabelValue, locale);

    if (services.length === 0) {
      services = await getRituals(locale);
    }
    serviceType = "ritual";
  } else {
    notFound();
  }

  if (services.length === 0) {
    notFound();
  }

  const categoryLabelValue = formatSlugToLabel(category);
  const translatedTitle = tLayout.has(`services.${category}.title`)
    ? tLayout(`services.${category}.title`)
    : tLayout.has(`services.${category}`)
      ? tLayout(`services.${category}`)
      : categoryLabelValue;

  return (
    <div className="w-full bg-surface-light min-h-screen py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <Breadcrumbs />
        <div className="mt-4">
          <ServiceViewHorizontal
            title={translatedTitle}
            services={services}
            serviceType={serviceType}
          />
        </div>
      </div>
    </div>
  );
}
