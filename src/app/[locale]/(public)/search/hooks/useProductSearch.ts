import { useState, useEffect, useMemo } from "react";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { getProductsAction } from "@/app/[locale]/(public)/products/data/products.actions";

export function useProductSearch(
  initialProducts: Product[] = [],
  locale: SupportedLocale = "es",
) {
  const [queryText, setQueryText] = useState("");
  const [fetchedCatalog, setFetchedCatalog] = useState<Product[] | null>(null);

  const hasInitialData = initialProducts.length > 0;
  const catalog = useMemo(
    () => (hasInitialData ? initialProducts : (fetchedCatalog ?? [])),
    [hasInitialData, initialProducts, fetchedCatalog],
  );

  const isLoading = !hasInitialData && fetchedCatalog === null;

  useEffect(() => {
    if (hasInitialData) return;

    let isMounted = true;

    const loadCatalogFromNextCache = async () => {
      try {
        const data = await getProductsAction();
        if (isMounted) setFetchedCatalog(data);
      } catch {
        if (isMounted) setFetchedCatalog([]);
      }
    };

    loadCatalogFromNextCache();

    return () => {
      isMounted = false;
    };
  }, [hasInitialData]);

  const filteredResults = useMemo(() => {
    const cleanQuery = queryText.trim().toLowerCase();
    if (!cleanQuery || catalog.length === 0) return [];

    return catalog
      .filter((product) => {
        if (!product.active) return false;
        const name = product.name?.[locale]?.toLowerCase() || "";
        const category = product.categoryLabel?.[locale]?.toLowerCase() || "";
        const subcategory =
          product.subcategoryLabel?.[locale]?.toLowerCase() || "";
        const tags = product.tags?.join(" ").toLowerCase() || "";

        return (
          name.includes(cleanQuery) ||
          category.includes(cleanQuery) ||
          subcategory.includes(cleanQuery) ||
          tags.includes(cleanQuery)
        );
      })
      .slice(0, 6);
  }, [queryText, catalog, locale]);

  const clearSearch = () => setQueryText("");

  return {
    queryText,
    setQueryText,
    results: filteredResults,
    isLoading,
    clearSearch,
  };
}
