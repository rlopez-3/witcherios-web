import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getProductsBySubcategoryLabel } from "@/app/[locale]/(public)/products/data/products";
import StoreCatalog from "@/app/[locale]/(public)/store/components/StoreCatalog";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

type SubcategoryPageProps = {
  params: Promise<{
    locale: SupportedLocale;
    category: string;
    subcategory: string;
  }>;
};

function formatSlugToLabel(slug: string): string {
  const decoded = decodeURIComponent(slug);
  return decoded.charAt(0).toUpperCase() + decoded.slice(1);
}

export default async function SubcategoryPage({
  params,
}: SubcategoryPageProps) {
  const { locale, category, subcategory } = await params;
  const tLayout = await getTranslations("Layout");

  const subcategoryLabelValue = formatSlugToLabel(subcategory);
  const subcategoryProducts = await getProductsBySubcategoryLabel(
    subcategoryLabelValue,
    locale,
  );

  if (subcategoryProducts.length === 0) {
    notFound();
  }

  const translatedTitle = tLayout.has(`store.${category}.${subcategory}`)
    ? tLayout(`store.${category}.${subcategory}`)
    : subcategoryLabelValue;

  return (
    <div className="container mx-auto max-w-full px-4 py-8 bg-surface-light min-h-screen">
      <StoreCatalog
        products={subcategoryProducts}
        locale={locale}
        title={translatedTitle}
      />
    </div>
  );
}
