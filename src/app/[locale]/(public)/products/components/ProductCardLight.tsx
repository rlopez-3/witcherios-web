"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import {
  Product,
  SupportedCurrency,
  SupportedLocale,
  formatPrice,
  getDefaultCurrency,
} from "@/app/[locale]/(public)/products/data/product";
import { useCartStore } from "../../checkout/hooks/useCartStore";
import { useTranslations } from "next-intl";

type ProductCardProps = {
  product: Product;
  locale: SupportedLocale;
  currency?: SupportedCurrency;
};

export default function ProductCard({
  product,
  locale,
  currency,
}: ProductCardProps) {
  const t = useTranslations("Product");
  const [isAdded, setIsAdded] = useState(false);

  const activeCurrency = currency || getDefaultCurrency(locale);
  const currentPrice = product.prices[activeCurrency];
  const originalPrice = product.originalPrices?.[activeCurrency];

  const name = product.name[locale] || product.name.es;
  const categoryLabel =
    product.categoryLabel?.[locale] || product.categoryLabel?.es;

  const isOnSale = originalPrice && originalPrice > currentPrice;
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="group relative flex w-full flex-col rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 font-sans">
      {/* Contenedor de Imagen (Tema Light) */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white border transition-all duration-300">
        {isOnSale && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {t("sale")}
          </span>
        )}

        <Link
          href={`/${locale}/products/${product.slug}`}
          className="block h-full w-full"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 640px) 70vw, (max-width: 1024px) 250px, 300px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs font-medium text-primary-400 font-sans bg-primary-50/50">
              {t("noImage")}
            </div>
          )}
        </Link>

        {/* Botón Móvil */}
        <button
          type="button"
          onClick={handleAddToCart}
          aria-label={t("addToCart")}
          className={`absolute bottom-0 left-0 z-20 flex h-11 w-11 items-center justify-center rounded-tr-xl shadow-md transition-all active:scale-90 sm:hidden ${
            isAdded
              ? "bg-forest-600 text-white"
              : "bg-primary-600 text-white active:bg-primary-700"
          }`}
        >
          {isAdded ? (
            <Check className="h-5 w-5 stroke-[2.5]" />
          ) : (
            <ShoppingCart className="h-5 w-5" />
          )}
        </button>

        {/* Botón Desktop (Deslizable al Hover) */}
        <div className="absolute inset-x-0 bottom-0 z-20 hidden translate-y-full items-center justify-center p-3 transition-transform duration-300 ease-out group-hover:translate-y-0 sm:flex pt-6">
          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 px-3 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md transition-all active:scale-95 ${
              isAdded
                ? "bg-forest-600 text-white"
                : "bg-primary-600 text-white hover:bg-primary-700"
            }`}
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>{t("added")}</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                <span>{t("addToCart")}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Información del producto (Tema Light) */}
      <div className="mt-3 flex flex-col px-1">
        <h3 className="line-clamp-2 font-medium font-semibold leading-snug transition-colors duration-200 text-primary-500 group-hover:text-primary-600">
          <Link href={`/${locale}/products/${product.slug}`}>{name}</Link>
        </h3>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-sans font-bold text-primary-500 text-base">
            {formatPrice(currentPrice, activeCurrency, locale)}
          </span>
          {originalPrice && originalPrice > currentPrice && (
            <span className="text-xs font-medium text-primary-400 line-through">
              {formatPrice(originalPrice, activeCurrency, locale)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
