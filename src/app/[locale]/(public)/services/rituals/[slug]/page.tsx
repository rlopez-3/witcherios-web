import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getRitualsByCategoryLabel } from "../data/rituals";
import ServiceViewHorizontal from "../../components/ServiceViewHorizontal";
import { Breadcrumbs } from "@/lib/components/Breadcrumbs";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

type SubcategoryPageProps = {
  params: Promise<{
    locale: SupportedLocale;
    slug: string;
  }>;
};

export default async function ServiceSubcategoryPage({
  params,
}: SubcategoryPageProps) {
  const { locale, slug } = await params;
  const tLayout = await getTranslations("Layout");

  const label = tLayout.has(`services.rituals.${slug}`)
    ? tLayout(`services.rituals.${slug}`)
    : slug;

  const rituals = await getRitualsByCategoryLabel(label, locale);

  if (!rituals || rituals.length === 0) {
    notFound();
  }

  return (
    <div className="w-full bg-surface-light min-h-screen py-8">
      <div className="container mx-auto max-w-6xl px-4">
        <Breadcrumbs />
        <ServiceViewHorizontal
          title={label}
          services={rituals}
          serviceType="ritual"
        />
      </div>
    </div>
  );
}
