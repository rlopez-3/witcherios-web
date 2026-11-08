export type SupportedLocale = "es" | "en";
export type SupportedCurrency = "CRC" | "USD";

export type LocalizedString = {
  es: string;
  en: string;
};

export type ProductBadge = "new" | "sale" | "featured";

export type ProductDetailItem = {
  label: LocalizedString | string;
  value: LocalizedString | string;
};

export type ProductDetail =
  | ProductDetailItem[]
  | Record<string, string | LocalizedString>;

export type ProductVariant = {
  id: string;
  name: LocalizedString | string;
  label?: LocalizedString | string;
  image?: string;
  stock?: number;
  prices?: Record<SupportedCurrency, number>;
  originalPrices?: Record<SupportedCurrency, number>;
};

export type Product = {
  id: string;
  slug: string;
  name: LocalizedString;
  category: string;
  categoryLabel: LocalizedString;
  parentSubcategory?: string;
  parentSubcategoryLabel?: LocalizedString;
  subcategory: string;
  subcategoryLabel: LocalizedString;
  prices: Record<SupportedCurrency, number>;
  originalPrices?: Record<SupportedCurrency, number>;
  priceRange?: {
    min: Record<SupportedCurrency, number>;
    max: Record<SupportedCurrency, number>;
  };
  image?: string;
  badge?: ProductBadge;
  description?: LocalizedString;
  details?: ProductDetail;
  variants?: ProductVariant[];
  stock?: number;
  tags?: string[];
  active: boolean;
  isWitcherios?: boolean;
  cover?: boolean;
};

export function getDefaultCurrency(locale: SupportedLocale): SupportedCurrency {
  return locale === "en" ? "USD" : "CRC";
}

const LOCALE_MAP: Record<SupportedLocale, string> = {
  es: "es-CR",
  en: "en-US",
};

export function formatPrice(
  value: number,
  currency: SupportedCurrency,
  locale: SupportedLocale = "es",
): string {
  const targetLocale = LOCALE_MAP[locale] || "es-CR";

  try {
    return new Intl.NumberFormat(targetLocale, {
      style: "currency",
      currency,
      minimumFractionDigits: currency === "CRC" ? 0 : 2,
      maximumFractionDigits: currency === "CRC" ? 0 : 2,
    }).format(value);
  } catch {
    return `${value.toLocaleString(targetLocale)} ${currency}`;
  }
}

export type SubcategoryOption = {
  key: string;
  label: LocalizedString;
};

/**
 * Extrae subcategorías únicas manteniendo la etiqueta localizada.
 * Complejidad O(N) utilizando Map para evitar duplicados.
 */
export function extractUniqueSubcategories(
  products: Product[],
): SubcategoryOption[] {
  const map = new Map<string, LocalizedString>();

  for (const product of products) {
    if (
      product.active &&
      product.subcategory &&
      !map.has(product.subcategory)
    ) {
      map.set(product.subcategory, product.subcategoryLabel);
    }
  }

  return Array.from(map.entries()).map(([key, label]) => ({
    key,
    label,
  }));
}
