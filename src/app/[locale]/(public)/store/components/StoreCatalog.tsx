"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import ProductViewGrid from "../../products/components/ProductViewGrid";
import StoreFilters, { FilterState, INITIAL_FILTERS } from "./StoreFilters";
import {
  Product,
  SupportedCurrency,
  SupportedLocale,
  getDefaultCurrency,
  extractUniqueSubcategories,
} from "../../products/data/product";
import { Breadcrumbs } from "@/lib/components/Breadcrumbs";

type StoreCatalogProps = {
  products: Product[];
  locale: SupportedLocale;
  title: string;
  subtitle?: string;
  initialCategory?: string;
};

export default function StoreCatalog({
  products,
  locale,
  title,
  subtitle,
  initialCategory,
}: StoreCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tStore = useTranslations("Store");
  const currency: SupportedCurrency = getDefaultCurrency(locale);

  const availableSubcategories = useMemo(
    () => extractUniqueSubcategories(products),
    [products],
  );

  const [filters, setFilters] = useState<FilterState>(() => {
    const categoriesFromUrl =
      searchParams.get("categories")?.split(",").filter(Boolean) || [];
    if (initialCategory && !categoriesFromUrl.includes(initialCategory)) {
      categoriesFromUrl.push(initialCategory);
    }

    return {
      search: searchParams.get("search") || "",
      categories: categoriesFromUrl,
      onlyInStock: searchParams.get("inStock") === "true",
      onlyOnSale: searchParams.get("onSale") === "true",
      badge: searchParams.get("badge") || "",
      sortBy:
        (searchParams.get("sortBy") as FilterState["sortBy"]) || "default",
    };
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);

    const params = new URLSearchParams();
    if (newFilters.search) params.set("search", newFilters.search);
    if (newFilters.categories.length > 0)
      params.set("categories", newFilters.categories.join(","));
    if (newFilters.onlyInStock) params.set("inStock", "true");
    if (newFilters.onlyOnSale) params.set("onSale", "true");
    if (newFilters.badge) params.set("badge", newFilters.badge);
    if (newFilters.sortBy !== "default")
      params.set("sortBy", newFilters.sortBy);

    // RESTABLECER LA PAGINACIÓN A LA PÁGINA 1 AL CAMBIAR FILTROS
    params.set("page", "1");

    const queryString = params.toString();
    const newUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(newUrl, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // 1. Búsqueda por texto
        if (filters.search.trim() !== "") {
          const searchLower = filters.search.toLowerCase();
          const nameLocalized =
            typeof product.name === "object"
              ? product.name[locale] || product.name.es || ""
              : String(product.name);

          if (!nameLocalized.toLowerCase().includes(searchLower)) return false;
        }

        // 2. Filtro por subcategoría exacta
        if (filters.categories.length > 0) {
          if (!filters.categories.includes(product.subcategory)) {
            return false;
          }
        }

        // 3. Stock
        if (
          filters.onlyInStock &&
          product.stock !== undefined &&
          product.stock <= 0
        ) {
          return false;
        }

        // 4. Oferta
        if (filters.onlyOnSale) {
          const hasOriginalPrice =
            product.originalPrices &&
            product.originalPrices[currency] > (product.prices[currency] ?? 0);
          if (!hasOriginalPrice && product.badge !== "sale") return false;
        }

        // 5. Badge
        if (filters.badge !== "" && product.badge !== filters.badge) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = a.prices?.[currency] ?? 0;
        const priceB = b.prices?.[currency] ?? 0;
        const nameA =
          typeof a.name === "object"
            ? a.name[locale] || a.name.es
            : String(a.name);
        const nameB =
          typeof b.name === "object"
            ? b.name[locale] || b.name.es
            : String(b.name);

        switch (filters.sortBy) {
          case "price-asc":
            return priceA - priceB;
          case "price-desc":
            return priceB - priceA;
          case "name-asc":
            return nameA.localeCompare(nameB);
          case "name-desc":
            return nameB.localeCompare(nameA);
          default:
            return 0;
        }
      });
  }, [products, filters, currency, locale]);

  return (
    <div className="flex flex-col bg-surface-light lg:flex-row gap-8 items-start">
      <StoreFilters
        filters={filters}
        onChange={handleFilterChange}
        currency={currency}
        locale={locale}
        subcategories={availableSubcategories}
      />

      <main className="bg-surface-light flex-1 w-full min-w-0">
        <Breadcrumbs />
        {filteredProducts.length === 0 ? (
          <div className="bg-surface border border-border rounded-xl p-12 text-center mt-4">
            <p className="text-foreground-muted text-sm mb-4 font-sans">
              {tStore("noProductsFound")}
            </p>
            <button
              onClick={() => handleFilterChange(INITIAL_FILTERS)}
              className="px-4 py-2 bg-primary-500 text-white rounded-md text-xs font-bold uppercase tracking-wider hover:bg-primary-600 transition-colors shadow-xs"
            >
              {tStore("resetFilters")}
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <ProductViewGrid
              key={`${filters.search}-${filters.categories.join(",")}-${filters.sortBy}-${filters.onlyInStock}-${filters.onlyOnSale}-${filters.badge}`}
              title={title}
              subtitle={subtitle}
              products={filteredProducts}
              itemsPerPage={12}
            />
          </div>
        )}
      </main>
    </div>
  );
}
