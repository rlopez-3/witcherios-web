"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type {
  Product,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import {
  formatPrice,
  getDefaultCurrency,
} from "@/app/[locale]/(public)/products/data/product";
import { BagIcon, HeartIcon } from "@/icons/icons";
import { useCartStore } from "../../checkout/hooks/useCartStore";

type ProductCardHorizontalProps = {
  product: Product;
  locale: SupportedLocale;
  currency?: SupportedCurrency;
};

export default function ProductCardHorizontal({
  product,
  locale,
  currency,
}: ProductCardHorizontalProps) {
  const t = useTranslations("Product");

  const activeCurrency = currency || getDefaultCurrency(locale);
  const currentPrice = product.prices[activeCurrency];
  const originalPrice = product.originalPrices?.[activeCurrency];

  const name = product.name[locale] || product.name.es;
  const description = product.description?.[locale] || product.description?.es;
  const categoryLabel =
    product.categoryLabel?.[locale] ||
    product.categoryLabel?.es ||
    product.category;

  const discount =
    originalPrice && originalPrice > currentPrice
      ? Math.round((1 - currentPrice / originalPrice) * 100)
      : null;

  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="group relative flex flex-row gap-4 overflow-hidden rounded-xl border border-border bg-surface p-3 transition-all duration-300 hover:border-primary-500 hover:shadow-md sm:gap-5 sm:p-4 font-sans">
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg bg-surface-dark border border-border/50 sm:w-36 md:w-44">
        <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
          {product.badge === "sale" && (
            <span className="rounded-full bg-primary-500 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white shadow-xs">
              {t("sale")}
            </span>
          )}
          {product.badge === "new" && (
            <span className="rounded-full bg-surface-dark/90 border border-border/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-gold shadow-xs backdrop-blur-xs">
              {t("new")}
            </span>
          )}
          {discount && (
            <span className="rounded-full bg-forest-500 px-2 py-0.5 text-[9px] font-bold text-white shadow-xs">
              -{discount}%
            </span>
          )}
        </div>

        {product.image ? (
          <Image
            src={product.image}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 176px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium text-foreground-muted">
            {t("noImage")}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[10px] font-heading font-bold uppercase tracking-widest text-gold">
              {categoryLabel}
            </span>
            <h3 className="mt-1 font-sans text-base font-semibold leading-snug text-foreground">
              <Link
                href={`/${locale}/products/${product.slug}`}
                className="after:absolute after:inset-0 line-clamp-2 transition-colors hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xs"
              >
                {name}
              </Link>
            </h3>
          </div>

          <button
            type="button"
            aria-label={t("wishlist")}
            className="relative z-10 hidden shrink-0 items-center justify-center rounded-full p-1.5 text-foreground-muted transition-colors hover:bg-surface-hover hover:text-gold sm:flex"
          >
            <HeartIcon className="h-4.5 w-4.5" />
          </button>
        </div>

        {description && (
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-foreground-muted">
            {description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-subtle">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-gold">
              {formatPrice(currentPrice, activeCurrency, locale)}
            </span>
            {originalPrice && (
              <span className="text-xs font-medium text-foreground-muted/60 line-through">
                {formatPrice(originalPrice, activeCurrency, locale)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addItem(product, 1)}
            className="relative z-10 flex items-center gap-2 rounded-md bg-primary-500 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white shadow-xs transition-colors hover:bg-primary-600"
          >
            <BagIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{t("addToCart")}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
