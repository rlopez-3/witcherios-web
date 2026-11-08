import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getProductsByCategoryLabel } from "@/app/[locale]/(public)/products/data/products";
import StoreCatalog from "@/app/[locale]/(public)/store/components/StoreCatalog";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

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

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { locale, category } = await params;
  const tLayout = await getTranslations("Layout");

  const categoryLabelValue = formatSlugToLabel(category);
  const categoryProducts = await getProductsByCategoryLabel(
    categoryLabelValue,
    locale,
  );

  if (categoryProducts.length === 0) {
    notFound();
  }

  const translatedTitle = tLayout.has(`store.${category}.title`)
    ? tLayout(`store.${category}.title`)
    : tLayout.has(`store.${category}`)
      ? tLayout(`store.${category}`)
      : categoryLabelValue;

  return (
    <div className="container  mx-auto max-w-full px-4 py-8 bg-surface-light min-h-screen">
      <StoreCatalog
        products={categoryProducts}
        locale={locale}
        title={translatedTitle}
      />
    </div>
  );
}
