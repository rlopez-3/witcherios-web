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

  /* --- LÓGICA DE STOCK COMENTADA TEMPORALMENTE ---
  const effectiveStock =
    selectedVariant?.stock !== undefined
      ? selectedVariant.stock
      : (product.stock ?? 0);
  ----------------------------------------------- */

  // Simulación temporal de stock ilimitado
  const effectiveStock: number = 999;

  const [quantity, setQuantity] = useState(1);

  const currentImage = selectedVariant?.image || product.image;
  const currency = getDefaultCurrency(locale);
  const currentPrice =
    selectedVariant?.prices?.[currency] ?? product.prices[currency];
  const originalPrice =
    selectedVariant?.originalPrices?.[currency] ??
    product.originalPrices?.[currency];

  const name = getLocalizedText(product.name, locale);
  const description = getLocalizedText(product.description, locale);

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
    <main className="mx-auto max-w-6xl px-4 py-2 md:px-6 md:py-4 bg-surface-light text-primary-500 font-sans">
      <Breadcrumbs product={product} locale={locale} className="mb-2 md:mb-3" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8 lg:gap-12 items-start">
        {/* Columna de Imagen */}
        <div className="md:col-span-6 lg:col-span-7 flex justify-center">
          <div className="sticky top-24 w-full flex justify-center">
            <div className="relative h-80 aspect-square w-full max-w-md mx-auto overflow-hidden rounded-2xl border border-forest-600/30 bg-surface-light/60 shadow-md">
              <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
                {product.badge === "sale" && (
                  <span className="rounded-full bg-forest-600 px-2.5 py-1 text-[11px] font-bold uppercase text-white shadow-xs">
                    {t("sale")}
                  </span>
                )}
                {product.badge === "new" && (
                  <span className="rounded-full bg-surface-light/90 border border-forest-600/30 px-2.5 py-1 text-[11px] font-bold uppercase text-gold shadow-xs backdrop-blur-xs">
                    {t("new")}
                  </span>
                )}
                {discount && (
                  <span className="rounded-full bg-forest-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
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
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-forest-600/50">
                  {t("noImage")}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Columna de Información */}
        <div className="flex flex-col md:col-span-6 lg:col-span-5">
          <h1 className="mb-3 font-medium text-2xl font-bold tracking-tight text-forest-600 sm:text-3xl">
            {name}
          </h1>

          <div className="mb-4 flex items-baseline gap-3 border-b border-forest-600/20 pb-4">
            <span className="text-2xl font-extrabold tracking-tight text-gold sm:text-3xl font-sans">
              {formatPrice(currentPrice, currency, locale)}
            </span>
            {originalPrice && originalPrice > currentPrice && (
              <span className="text-base font-medium text-primary-500/40 line-through font-sans">
                {formatPrice(originalPrice, currency, locale)}
              </span>
            )}
            {discount && (
              <span className="ml-auto rounded-full bg-forest-600/10 border border-forest-600/30 px-2.5 py-0.5 text-xs font-semibold text-forest-600">
                {t("saveDiscount", { discount })}
              </span>
            )}
          </div>

          {description && (
            <p className="mb-5 text-sm leading-relaxed text-primary-500/90 font-medium transition-all">
              {description}
            </p>
          )}

          {/* Variantes */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-5">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-forest-600">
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
                            ? "border-forest-600 bg-forest-600 text-white shadow-xs"
                            : "border-forest-600/30 bg-surface-light text-primary-500 hover:border-gold/60"
                        }`}
                      >
                        {variant.image && (
                          <div className="relative h-5 w-5 overflow-hidden rounded">
                            <Image
                              src={variant.image}
                              alt={variantDisplayName}
                              fill
                              sizes="20px"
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
            <div className="mb-5 border-t border-forest-600/20 pt-3">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-forest-600">
                {t("productDetails")}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-forest-600/10">
                    {Array.isArray(product.details)
                      ? product.details.map(
                          (detail: ProductDetailItem, index: number) => (
                            <tr key={index}>
                              <td className="py-2 pr-4 font-medium text-primary-500/70">
                                {getLocalizedText(detail.label, locale)}
                              </td>
                              <td className="py-2 font-semibold text-primary-500">
                                {getLocalizedText(detail.value, locale)}
                              </td>
                            </tr>
                          ),
                        )
                      : Object.entries(product.details).map(([key, value]) => (
                          <tr key={key}>
                            <td className="py-2 pr-4 font-medium text-primary-500/70 capitalize">
                              {key}
                            </td>
                            <td className="py-2 font-semibold text-primary-500">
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
                  className="rounded-md border border-forest-600/30 bg-surface-light px-2.5 py-1 text-[11px] font-medium text-gold"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Acciones de compra */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center justify-between rounded-md border border-forest-600/30 bg-surface-light p-1 w-full sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="flex h-8 w-8 items-center justify-center rounded-sm text-primary-500 transition-colors hover:bg-forest-600/10 disabled:opacity-30"
                >
                  -
                </button>
                <span className="text-sm font-semibold text-primary-500 px-2">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) => Math.min(effectiveStock, prev + 1))
                  }
                  disabled={quantity >= effectiveStock || isOutOfStock}
                  className="flex h-8 w-8 items-center justify-center rounded-sm text-primary-500 transition-colors hover:bg-forest-600/10 disabled:opacity-30"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-primary-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-surface-light disabled:border disabled:border-forest-600/20 disabled:text-primary-500/40"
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
