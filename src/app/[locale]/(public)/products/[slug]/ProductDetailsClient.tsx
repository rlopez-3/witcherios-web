"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  Product,
  ProductVariant,
  ProductDetailItem,
  LocalizedString,
  SupportedLocale,
  formatPrice,
  getDefaultCurrency,
} from "../data/product";
import { Breadcrumbs } from "@/lib/components/Breadcrumbs";
import { useCartStore } from "../../checkout/hooks/useCartStore";

type Props = {
  product: Product;
  locale: SupportedLocale;
};

function getLocalizedText(
  value: LocalizedString | string | undefined,
  locale: SupportedLocale,
): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.es || "";
}

export function ProductDetailsClient({ product, locale }: Props) {
  const t = useTranslations("Product");
  const addItem = useCartStore((state) => state.addItem);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.variants && product.variants.length > 0
      ? product.variants[0]
      : null,
  );

  const effectiveStock =
    selectedVariant?.stock !== undefined
      ? selectedVariant.stock
      : (product.stock ?? 0);

  const [quantity, setQuantity] = useState(effectiveStock > 0 ? 1 : 0);

  const currentImage = selectedVariant?.image || product.image;
  const currency = getDefaultCurrency(locale);
  const currentPrice =
    selectedVariant?.prices?.[currency] ?? product.prices[currency];
  const originalPrice =
    selectedVariant?.originalPrices?.[currency] ??
    product.originalPrices?.[currency];

  const name = getLocalizedText(product.name, locale);
  const description = getLocalizedText(product.description, locale);
  const categoryLabel =
    getLocalizedText(product.categoryLabel, locale) || product.category;
  const subcategoryLabel =
    getLocalizedText(product.subcategoryLabel, locale) || product.subcategory;

  const discount =
    originalPrice && originalPrice > currentPrice
      ? Math.round((1 - currentPrice / originalPrice) * 100)
      : null;

  const isOutOfStock = effectiveStock === 0;

  const handleVariantSelect = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    const newStock =
      variant.stock !== undefined ? variant.stock : (product.stock ?? 0);
    if (newStock === 0) {
      setQuantity(0);
    } else if (quantity > newStock || quantity === 0) {
      setQuantity(1);
    }
  };

  const handleAddToCart = () => {
    if (isOutOfStock || quantity <= 0) return;
    addItem(product, quantity, selectedVariant?.id);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-4 md:px-6 md:py-8 bg-background text-foreground font-sans min-h-screen">
      <Breadcrumbs product={product} locale={locale} className="mb-2 md:mb-4" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 lg:gap-12 items-start">
        {/* Columna de Imagen */}
        <div className="md:col-span-6 lg:col-span-7 flex justify-center">
          <div className="sticky top-24 w-full flex justify-center">
            <div className="relative h-80 aspect-square w-full max-w-md mx-auto overflow-hidden rounded-xl border border-border bg-surface-dark">
              <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                {product.badge === "sale" && (
                  <span className="rounded-full bg-primary-500 px-2.5 py-1 text-[11px] font-bold uppercase text-white shadow-xs">
                    {t("sale")}
                  </span>
                )}
                {product.badge === "new" && (
                  <span className="rounded-full bg-surface-dark/90 border border-border px-2.5 py-1 text-[11px] font-bold uppercase text-gold shadow-xs backdrop-blur-xs">
                    {t("new")}
                  </span>
                )}
                {discount && (
                  <span className="rounded-full bg-forest-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                    -{discount}%
                  </span>
                )}
              </div>

              {currentImage ? (
                <Image
                  src={currentImage}
                  alt={name}
                  fill
                  className="object-cover object-center transition-transform duration-300 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  priority
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-foreground-muted">
                  {t("noImage")}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Columna de Información */}
        <div className="flex flex-col md:col-span-6 lg:col-span-5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold font-sans">
              {categoryLabel} {subcategoryLabel && `• ${subcategoryLabel}`}
            </span>
          </div>

          <h1 className="mb-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {name}
          </h1>

          <div className="mb-4 flex items-baseline gap-3 border-b border-border-subtle pb-4">
            <span className="text-2xl font-extrabold tracking-tight text-gold sm:text-3xl font-sans">
              {formatPrice(currentPrice, currency, locale)}
            </span>
            {originalPrice && originalPrice > currentPrice && (
              <span className="text-base font-medium text-foreground-muted/60 line-through font-sans">
                {formatPrice(originalPrice, currency, locale)}
              </span>
            )}
            {discount && (
              <span className="ml-auto rounded-full bg-forest-500/20 border border-forest-500/40 px-2.5 py-0.5 text-xs font-semibold text-forest-600">
                {t("saveDiscount", { discount })}
              </span>
            )}
          </div>

          {description && (
            <p className="mb-5 text-sm leading-relaxed text-foreground-muted transition-all">
              {description}
            </p>
          )}

          {/* Variantes */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-5">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-foreground">
                {t("variants")}
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map(
                  (variant: ProductVariant, idx: number) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const variantDisplayName =
                      getLocalizedText(variant.name, locale) ||
                      getLocalizedText(variant.label, locale) ||
                      `Opción ${idx + 1}`;

                    return (
                      <button
                        key={variant.id || idx}
                        type="button"
                        onClick={() => handleVariantSelect(variant)}
                        className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all ${
                          isSelected
                            ? "border-primary-500 bg-primary-500 text-white shadow-xs"
                            : "border-border bg-surface-dark text-foreground hover:border-border/80"
                        }`}
                      >
                        {variant.image && (
                          <div className="relative h-5 w-5 overflow-hidden rounded">
                            <Image
                              src={variant.image}
                              alt={variantDisplayName}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <span>{variantDisplayName}</span>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          )}

          {/* Detalles del producto */}
          {product.details && (
            <div className="mb-5 border-t border-border-subtle pt-3">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-foreground">
                {t("productDetails")}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-border-subtle">
                    {Array.isArray(product.details)
                      ? product.details.map(
                          (detail: ProductDetailItem, index: number) => (
                            <tr key={index}>
                              <td className="py-2 pr-4 font-medium text-foreground-muted">
                                {getLocalizedText(detail.label, locale)}
                              </td>
                              <td className="py-2 font-semibold text-foreground">
                                {getLocalizedText(detail.value, locale)}
                              </td>
                            </tr>
                          ),
                        )
                      : Object.entries(product.details).map(([key, value]) => (
                          <tr key={key}>
                            <td className="py-2 pr-4 font-medium text-foreground-muted capitalize">
                              {key}
                            </td>
                            <td className="py-2 font-semibold text-foreground">
                              {getLocalizedText(value, locale)}
                            </td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-1.5">
              {product.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-surface-dark px-2.5 py-1 text-[11px] font-medium text-gold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Estado de Stock */}
          {effectiveStock !== undefined && (
            <div className="mb-4 flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isOutOfStock
                    ? "bg-red-500"
                    : effectiveStock <= 5
                      ? "bg-amber-500 animate-pulse"
                      : "bg-forest-500"
                }`}
              />
              <span
                className={`text-xs font-medium ${
                  isOutOfStock
                    ? "text-red-400"
                    : effectiveStock <= 5
                      ? "text-amber-400 font-semibold"
                      : "text-forest-600"
                }`}
              >
                {isOutOfStock
                  ? t("outOfStock")
                  : effectiveStock <= 5
                    ? t("lowStock", { count: effectiveStock })
                    : t("inStock")}
              </span>
            </div>
          )}

          {/* Acciones de compra */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between rounded-md border border-border bg-surface-dark p-1 w-full sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="flex h-8 w-8 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-surface-hover disabled:opacity-30"
                >
                  -
                </button>
                <span className="text-sm font-semibold text-foreground px-2">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(effectiveStock, prev + 1))
                  }
                  disabled={quantity >= effectiveStock || isOutOfStock}
                  className="flex h-8 w-8 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-surface-hover disabled:opacity-30"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 flex items-center justify-center gap-2 rounded-md bg-primary-500 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-primary-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-surface-dark disabled:border disabled:border-border disabled:text-foreground-muted"
              >
                {isOutOfStock
                  ? t("noStockBtn")
                  : t("addQuantityToCart", {
                      quantity,
                      unit: quantity === 1 ? t("unit") : t("units"),
                    })}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
