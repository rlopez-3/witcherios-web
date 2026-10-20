"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "../hooks/useCart";
import {
  getDefaultCurrency,
  formatPrice,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import {
  XIcon,
  TrashIcon,
  PlusIcon,
  MinusIcon,
  ShoppingCart,
} from "lucide-react";

export function CartDrawer() {
  const t = useTranslations("Cart");
  const { user } = useAuth();
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalItems,
    isHydrated,
  } = useCart();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const locale = ((params?.locale as string) || "es") as SupportedLocale;
  const currencyParam = searchParams
    ?.get("currency")
    ?.toUpperCase() as SupportedCurrency;
  const activeCurrency = currencyParam || getDefaultCurrency(locale);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isHydrated) return null;

  const subtotal = items.reduce((sum, item) => {
    const itemPrice = item.product.prices[activeCurrency] || 0;
    return sum + itemPrice * item.quantity;
  }, 0);

  const handleProceedToPayment = async () => {
    if (isSubmitting || items.length === 0) return;
    setIsSubmitting(true);

    try {
      const userId = user?.uid || "USER_TEMP_ID";

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/checkout-session`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            currency: activeCurrency,
            locale,
            items: items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              quantity: item.quantity,
            })),
          }),
        },
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Error");

      closeCart();
      router.push(`/${locale}/checkout/${data.orderId}`);
    } catch (error: unknown) {
      alert(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al procesar el carrito.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* 1. Backdrop */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-surface-dark/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 2. Panel Deslizante */}
      <div
        className={`fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface shadow-2xl border-l border-border transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-gold" />
            <h2 className="font-heading text-lg font-bold text-foreground">
              {t("title")}
            </h2>
            <span className="rounded-full bg-surface-dark border border-border px-2.5 py-0.5 text-xs font-bold text-gold">
              {totalItems}
            </span>
          </div>

          <button
            onClick={closeCart}
            aria-label={t("closeCart")}
            className="rounded-full p-2 text-foreground-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Lista de Productos */}
        <div className="flex-1 overflow-y-auto px-6 divide-y divide-border-subtle scrollbar-thin">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-dark border border-border text-foreground-muted">
                <ShoppingCart className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">
                {t("emptyTitle")}
              </h3>
              <p className="mt-1 text-xs text-foreground-muted">
                {t("emptySubtitle")}
              </p>
              <button
                onClick={closeCart}
                className="mt-6 rounded-md bg-primary-500 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all hover:bg-primary-600"
              >
                {t("exploreProducts")}
              </button>
            </div>
          ) : (
            items.map((item) => {
              const product = item.product;
              const title = product.name[locale] || product.name.es;
              const price = product.prices[activeCurrency];

              return (
                <div
                  key={`${item.productId}-${item.variantId || ""}`}
                  className="flex gap-4 py-4"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-surface-dark border border-border/50">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] text-foreground-muted font-sans">
                        {t("noImage")}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="line-clamp-2 text-xs font-bold text-foreground">
                        {title}
                      </h4>
                      <button
                        onClick={() =>
                          removeItem(item.productId, item.variantId)
                        }
                        className="text-foreground-muted transition-colors hover:text-red-400"
                        aria-label={t("removeItem")}
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-bold text-gold">
                        {formatPrice(price, activeCurrency, locale)}
                      </span>

                      {/* Control de Cantidades */}
                      <div className="flex items-center rounded-md border border-border bg-surface-dark">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.variantId,
                            )
                          }
                          className="rounded-l-md p-1 text-foreground transition-colors hover:bg-surface-hover"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity + 1,
                              item.variantId,
                            )
                          }
                          className="rounded-r-md p-1 text-foreground transition-colors hover:bg-surface-hover"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border bg-surface p-6 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-foreground-muted">
                <span>{t("shipping")}</span>
                <span className="font-semibold text-forest-600">
                  {t("calculatedAtCheckout")}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-foreground pt-1 border-t border-border-subtle">
                <span>{t("subtotal")}</span>
                <span className="text-gold">
                  {formatPrice(subtotal, activeCurrency, locale)}
                </span>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center py-3.5 bg-primary-500 text-white font-bold text-xs uppercase tracking-wider rounded-md hover:bg-primary-600 active:scale-[0.99] transition-all disabled:opacity-50 shadow-md"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>{t("processing")}</span>
                </div>
              ) : (
                t("proceedToPayment")
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
