// Ruta: src/app/[locale]/(public)/checkout/components/CartDrawer.tsx
"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  useRouter,
  useParams,
  useSearchParams,
  usePathname,
} from "next/navigation";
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
import Link from "next/link";

export function CartDrawer() {
  const t = useTranslations("Cart");
  const { user } = useAuth();
  const pathname = usePathname();
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalItems,
    isHydrated,
  } = useCart();

  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const isCheckoutPage = pathname?.includes("/checkout");
  const locale = ((params?.locale as string) || "es") as SupportedLocale;
  const currencyParam = searchParams
    ?.get("currency")
    ?.toUpperCase() as SupportedCurrency;
  const activeCurrency = currencyParam || getDefaultCurrency(locale);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isCheckoutPage && isOpen) closeCart();
  }, [isCheckoutPage, isOpen, closeCart]);

  if (!isHydrated) return null;

  const subtotal = items.reduce((sum, item) => {
    const itemPrice = item.product.prices[activeCurrency] || 0;
    return sum + itemPrice * item.quantity;
  }, 0);

  const handleProceedToPayment = () => {
    if (!user) {
      closeCart();
      router.push(`/${locale}/login?redirect=/cart`);
      return;
    }

    if (items.length === 0) return;

    // Redirección inmediata cerrando la vista para evitar estados deshabilitados permanentes
    closeCart();
    router.push(`/${locale}/checkout/details?currency=${activeCurrency}`);
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />

      <div
        className={`fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface-light shadow-2xl transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-primary-600/30 px-5 py-3.5 bg-primary text-white shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-gold" />
            <h2 className="font-heading text-lg font-bold tracking-wide text-white">
              {t("title")}
            </h2>
            <span className="rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 text-xs font-bold text-gold">
              {totalItems}
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label={t("closeCart")}
            className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Lista de Productos */}
        <div className="flex-1 overflow-y-auto px-5 divide-y divide-forest-600/10 scrollbar-thin">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-surface-light border border-forest-600/20 text-forest-600/50">
                <ShoppingCart className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-bold text-forest-600">
                {t("emptyTitle")}
              </h3>
              <p className="mt-1 text-xs text-primary-500">
                {t("emptySubtitle")}
              </p>
              <Link
                onClick={closeCart}
                href="/store"
                className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-primary-600 cursor-pointer"
              >
                {t("exploreProducts")}
              </Link>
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
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-light border border-forest-600/20">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[10px] text-primary-500 font-sans">
                        {t("noImage")}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="line-clamp-2 text-xs font-bold text-forest-600 leading-snug">
                        {title}
                      </h4>
                      <button
                        onClick={() =>
                          removeItem(item.productId, item.variantId)
                        }
                        className="text-primary-500/60 hover:text-red-600 p-0.5 cursor-pointer"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-bold text-gold">
                        {formatPrice(price, activeCurrency, locale)}
                      </span>
                      <div className="flex items-center rounded-lg border border-forest-600/30 bg-surface-light">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.quantity - 1,
                              item.variantId,
                            )
                          }
                          className="p-1 text-primary-500 hover:bg-forest-600/10 cursor-pointer"
                        >
                          <MinusIcon className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-forest-600">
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
                          className="p-1 text-primary-500 hover:bg-forest-600/10 cursor-pointer"
                        >
                          <PlusIcon className="h-3 w-3" />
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
          <div className="border-t border-primary-600/30 bg-primary px-5 py-3.5 space-y-3 text-white shrink-0">
            <div className="flex justify-between items-center text-sm font-bold">
              <span className="text-white/90">{t("subtotal")}</span>
              <span className="text-gold text-base">
                {formatPrice(subtotal, activeCurrency, locale)}
              </span>
            </div>

            <button
              onClick={handleProceedToPayment}
              className="w-full flex items-center justify-center py-2.5 bg-forest-600 text-white font-bold text-xs uppercase tracking-wider rounded-md hover:bg-forest-600/90 active:scale-[0.99] transition-all shadow-sm cursor-pointer"
            >
              {!user ? "Iniciar Sesión para Pagar" : t("proceedToPayment")}
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
