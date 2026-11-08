import { getTranslations } from "next-intl/server";
import { getProducts } from "@/app/[locale]/(public)/products/data/products";
import StoreCatalog from "@/app/[locale]/(public)/store/components/StoreCatalog";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

type StorePageProps = {
  params: Promise<{
    locale: SupportedLocale;
  }>;
};

export default async function StorePage({ params }: StorePageProps) {
  const { locale } = await params;
  const tStore = await getTranslations("Store");

  const products = await getProducts(locale);

  return (
    <div className="container mx-auto max-w-full px-4 py-8 bg-surface-light min-h-screen">
      <StoreCatalog
        products={products}
        locale={locale}
        title={tStore("title")}
      />
    </div>
  );
}
