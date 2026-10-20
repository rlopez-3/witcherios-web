import { getProducts } from "@/app/[locale]/(public)/products/data/products";
import ProductViewHorizontal from "@/app/[locale]/(public)/products/components/ProductViewHorizontal";
import type {
  SupportedLocale,
  Product,
} from "@/app/[locale]/(public)/products/data/product";

type SearchPageProps = {
  params: Promise<{
    locale: SupportedLocale;
  }>;
  searchParams: Promise<{
    q?: string;
  }>;
};

function filterProductsByQuery(
  products: Product[],
  query: string,
  locale: SupportedLocale,
): Product[] {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  return products.filter((product) => {
    if (!product.active) return false;

    const name = product.name?.[locale]?.toLowerCase() || "";
    const category = product.categoryLabel?.[locale]?.toLowerCase() || "";
    const subcategory = product.subcategoryLabel?.[locale]?.toLowerCase() || "";
    const tags = product.tags?.join(" ").toLowerCase() || "";

    return (
      name.includes(cleanQuery) ||
      category.includes(cleanQuery) ||
      subcategory.includes(cleanQuery) ||
      tags.includes(cleanQuery)
    );
  });
}

export default async function SearchPage({
  params,
  searchParams,
}: SearchPageProps) {
  const { locale } = await params;
  const { q = "" } = await searchParams;

  const catalog = await getProducts();
  const searchResults = filterProductsByQuery(catalog, q, locale);

  const titleText = q ? `Resultados para "${q}"` : "Búsqueda de Productos";
  const subtitleText = q
    ? `Se encontraron ${searchResults.length} productos coincidentes.`
    : "Ingresa un término en el buscador para ver los productos disponibles.";

  return (
    <div className="container mx-auto max-w-350 px-4 py-8">
      <ProductViewHorizontal
        key={q}
        title={titleText}
        subtitle={subtitleText}
        products={searchResults}
        itemsPerPage={12}
      />
    </div>
  );
}
