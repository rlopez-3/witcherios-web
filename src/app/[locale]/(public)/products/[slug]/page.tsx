import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  getProductBySlug,
  getProductsBySubcategoryLabel,
  getProductsByCategoryLabel,
} from "../data/products";
import { Product, SupportedLocale } from "../data/product";
import { ProductDetailsClient } from "./ProductDetailsClient";
import ProductCarouselLight from "../components/ProductCarouselLight";

type ProductPageProps = {
  params: Promise<{
    locale: SupportedLocale;
    slug: string;
  }>;
};

async function getRelatedProducts(
  product: Product,
  locale: SupportedLocale,
): Promise<Product[]> {
  const relatedMap = new Map<string, Product>();

  const subcategoryQuery =
    product.subcategory ||
    (typeof product.subcategoryLabel === "string"
      ? product.subcategoryLabel
      : product.subcategoryLabel?.[locale] || product.subcategoryLabel?.es);

  if (subcategoryQuery) {
    try {
      const subcatProducts = await getProductsBySubcategoryLabel(
        subcategoryQuery,
        locale,
      );
      for (const item of subcatProducts) {
        if (item.id !== product.id) {
          relatedMap.set(item.id, item);
          if (relatedMap.size >= 6) break;
        }
      }
    } catch {
      // Continuar si falla
    }
  }

  if (relatedMap.size < 6) {
    const categoryQuery =
      product.category ||
      (typeof product.categoryLabel === "string"
        ? product.categoryLabel
        : product.categoryLabel?.[locale] || product.categoryLabel?.es);

    if (categoryQuery) {
      try {
        const catProducts = await getProductsByCategoryLabel(
          categoryQuery,
          locale,
        );
        for (const item of catProducts) {
          if (item.id !== product.id && !relatedMap.has(item.id)) {
            relatedMap.set(item.id, item);
            if (relatedMap.size >= 6) break;
          }
        }
      } catch {
        // Continuar si falla
      }
    }
  }

  return Array.from(relatedMap.values()).slice(0, 6);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations("Product");

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product, locale);

  return (
    <div className="space-y-4 pb-8 bg-surface-light min-h-screen">
      <ProductDetailsClient product={product} locale={locale} />

      {relatedProducts.length > 0 && (
        <div className="border-t border-forest-600/20 pt-4 mx-4">
          <ProductCarouselLight
            title={t("relatedProducts")}
            products={relatedProducts}
          />
        </div>
      )}
    </div>
  );
}
