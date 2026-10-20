"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Product,
  SupportedCurrency,
  SupportedLocale,
  formatPrice,
} from "@/app/[locale]/(public)/products/data/product";

type SearchResultsDropdownProps = {
  results: Product[];
  isLoading: boolean;
  queryText: string;
  locale: SupportedLocale;
  currency: SupportedCurrency;
  onSelectResult: () => void;
};

export default function SearchResultsDropdown({
  results,
  isLoading,
  queryText,
  locale,
  currency,
  onSelectResult,
}: SearchResultsDropdownProps) {
  if (!queryText.trim()) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-primary-100 rounded-2xl shadow-xl overflow-hidden z-50 transition-all max-h-128 overflow-y-auto scrollbar-hide">
      {isLoading ? (
        <div className="p-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-12 h-12 bg-primary-100/60 rounded-lg shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-primary-100/60 rounded w-3/4" />
                <div className="h-3 bg-primary-100/40 rounded w-1/4" />
              </div>
            </div>
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="py-2">
          <div className="px-4 py-2 text-[11px] font-bold uppercase text-gray-400 tracking-wider">
            Sugerencias
          </div>
          <ul>
            {results.map((product) => {
              const price = product.prices?.[currency] ?? 0;
              const formattedPrice = formatPrice(price, currency, locale);
              const productName = product.name[locale] || product.name.es;
              const categoryName =
                product.categoryLabel[locale] || product.categoryLabel.es;

              return (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={onSelectResult}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-primary-50/60 transition-colors group"
                  >
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={productName}
                        width={48}
                        height={48}
                        className="w-12 h-12 object-cover rounded-lg border border-primary-100 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-primary-50 rounded-lg border border-primary-100 shrink-0 flex items-center justify-center text-xs text-primary-600 font-bold">
                        N/A
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm font-semibold text-primary-900 truncate group-hover:text-primary-600 transition-colors">
                        {productName}
                      </h5>
                      <p className="text-xs text-gray-500 truncate">
                        {categoryName}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-primary-900">
                        {formattedPrice}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="p-3 bg-primary-50/40 border-t border-primary-100 text-center">
            <Link
              href={`/search?q=${encodeURIComponent(queryText.trim())}`}
              onClick={onSelectResult}
              className="text-xs font-bold text-primary-900 hover:text-primary-600 transition-colors block py-1"
            >
              Ver todos los resultados para &ldquo;{queryText}&rdquo; →
            </Link>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center">
          <p className="text-sm font-semibold text-primary-900 mb-1">
            Sin resultados para &ldquo;{queryText}&rdquo;
          </p>
          <p className="text-xs text-gray-500">
            Intenta buscando con otros términos o categorías.
          </p>
        </div>
      )}
    </div>
  );
}
