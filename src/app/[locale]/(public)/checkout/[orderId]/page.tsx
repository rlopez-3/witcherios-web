"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { doc, onSnapshot } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";
import { useAuth } from "@/context/AuthContext";
import { useCartStore } from "../hooks/useCartStore";
import {
  formatPrice,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import {
  ShoppingBag,
  AlertCircle,
  Truck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

declare global {
  interface Window {
    Onvo?: (publicKey?: string) => {
      elements: (options: { paymentIntentId: string }) => {
        mount: (selector: string) => void;
      };
    };
  }
}

interface OrderItem {
  productId: string;
  variantId?: string;
  title: string;
  price: number;
  currency: SupportedCurrency;
  quantity: number;
  image?: string;
}

export default function CheckoutPage() {
  const t = useTranslations("Checkout");
  const params = useParams() as { orderId: string; locale?: string };
  const orderId = params?.orderId;
  const locale = (params?.locale || "es") as SupportedLocale;

  const { user, loading: authLoading } = useAuth();
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [sdkReady, setSdkReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.Onvo || window.onvo),
  );
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Estados para el Modal de Confirmación o Error
  const [modalState, setModalState] = useState<"success" | "error" | null>(
    null,
  );
  const [modalMessage, setModalMessage] = useState<string>("");

  const [items, setItems] = useState<OrderItem[]>([]);
  const [subtotal, setSubtotal] = useState<number>(0);
  const [tax, setTax] = useState<number>(0);
  const [shippingFee, setShippingFee] = useState<number>(3500);
  const [total, setTotal] = useState<number>(0);
  const [currency, setCurrency] = useState<SupportedCurrency>("CRC");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/${locale}/login?redirect=/checkout/${orderId}`);
    }
  }, [user, authLoading, orderId, locale, router]);

  useEffect(() => {
    if (!orderId || !user) return;

    let isMounted = true;
    user.getIdToken().then((token) => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/checkout-session/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || t("notFoundError"));
          if (!data.paymentIntentId) throw new Error(t("invalidSessionError"));

          if (isMounted) {
            setPaymentIntentId(data.paymentIntentId);
            setItems(data.items || []);
            setSubtotal(data.subtotal || 0);
            setTax(data.tax || 0);
            setShippingFee(
              data.shippingFee || (data.currency === "CRC" ? 3500 : 7),
            );
            setTotal(data.total || 0);
            setCurrency(data.currency || "CRC");
          }
        })
        .catch((err: unknown) => {
          if (isMounted) {
            setErrorMsg(
              err instanceof Error ? err.message : t("notFoundError"),
            );
            setLoading(false);
          }
        });
    });

    return () => {
      isMounted = false;
    };
  }, [orderId, user, t]);

  useEffect(() => {
    if (!sdkReady || !paymentIntentId) return;

    let isMounted = true;

    const mountGateway = async () => {
      try {
        const container = document.getElementById(
          "onvo-payment-element-container",
        );
        if (container) container.innerHTML = "";

        const publicKey = process.env.NEXT_PUBLIC_ONVO_PUBLISHABLE_KEY;
        if (!publicKey)
          throw new Error("La clave pública de ONVO Pay no está configurada.");

        if (typeof window.Onvo === "function") {
          const onvo = window.Onvo(publicKey);
          const paymentElement = onvo.elements({ paymentIntentId });
          paymentElement.mount("#onvo-payment-element-container");
        } else if (window.onvo?.pay) {
          window.onvo
            .pay({
              publicKey,
              paymentIntentId,
              paymentType: "one_time",
              onSuccess: (data: unknown) => {
                console.log("[ONVO Payment Success]:", data);
                setModalMessage(
                  "¡Pago procesado con éxito! Confirmando su pedido...",
                );
                setModalState("success");
                clearCart();
              },
              onError: (err: unknown) => {
                console.error("[ONVO Payment Error]:", err);
                setModalMessage(
                  err instanceof Error
                    ? err.message
                    : "Ocurrió un error al procesar la transacción.",
                );
                setModalState("error");
              },
            })
            .render("#onvo-payment-element-container");
        }

        if (isMounted) {
          setLoading(false);
        }
      } catch (err: unknown) {
        console.error("[ONVO Mount Error]:", err);
        if (isMounted) {
          setErrorMsg(t("initError"));
          setLoading(false);
        }
      }
    };

    mountGateway();

    return () => {
      isMounted = false;
    };
  }, [sdkReady, paymentIntentId, t]);

  // Sincronización en tiempo real con Firestore para actualizar el estado del pedido
  useEffect(() => {
    if (!orderId) return;

    const unsub = onSnapshot(doc(firestore, "orders", orderId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        console.log("[Firestore Order Status Status]:", data.status); // Para depurar en consola

        const successStatuses = [
          "in_preparation",
          "completed",
          "shipped",
          "delivered",
          "paid",
          "succeeded",
        ];
        const failedStatuses = ["payment_failed", "cancelled", "failed"];

        if (successStatuses.includes(data.status)) {
          clearCart();
          setModalMessage(
            "¡Pago completado con éxito! Su orden ya se encuentra en preparación.",
          );
          setModalState("success");
        } else if (failedStatuses.includes(data.status)) {
          setModalMessage(
            "El pago no se pudo completar o fue cancelado. Por favor, intente nuevamente.",
          );
          setModalState("error");
          setLoading(false);
        }
      }
    });

    return () => unsub();
  }, [orderId, clearCart]);

  const handleModalClose = () => {
    if (modalState === "success") {
      router.push(`/${locale}/profile`);
    } else {
      setModalState(null);
      window.location.reload(); // Recarga para un nuevo intento de pago limpio
    }
  };

  if (authLoading) return null;

  return (
    <>
      <Script
        src="https://sdk.onvopay.com/sdk.js"
        onLoad={() => setSdkReady(true)}
        onError={() => {
          setErrorMsg(t("gatewayError"));
          setLoading(false);
        }}
      />

      <div className="w-full bg-[#FDFBF7] min-h-screen text-primary-500 font-sans py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h1 className="text-3xl font-heading font-bold text-forest-600 mb-6 border-b border-forest-600/20 pb-3">
            {t("title")}
          </h1>

          {errorMsg && (
            <div className="p-4 mb-6 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-5 rounded-xl border border-forest-600/20 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-forest-600/20">
                  <ShoppingBag className="w-5 h-5 text-gold shrink-0" />
                  <h2 className="font-heading text-lg font-bold text-forest-600">
                    Resumen del Pedido
                  </h2>
                </div>

                <div className="max-h-60 overflow-y-auto divide-y divide-forest-600/10 pr-1 scrollbar-thin">
                  {items.map((item, idx) => (
                    <div key={idx} className="py-3 flex gap-3 items-center">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-light border border-forest-600/20">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[10px] text-primary-500">
                            Sin foto
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="line-clamp-1 text-xs font-bold text-forest-600">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-primary-500">
                          Cant:{" "}
                          <span className="font-semibold text-forest-600">
                            {item.quantity}
                          </span>
                        </p>
                      </div>
                      <span className="font-bold text-xs text-gold shrink-0">
                        {formatPrice(
                          item.price * item.quantity,
                          currency,
                          locale,
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-forest-600/20 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-primary-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-forest-600">
                      {formatPrice(subtotal, currency, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between text-primary-500">
                    <span>IVA (13%)</span>
                    <span className="font-semibold text-forest-600">
                      {formatPrice(tax, currency, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between text-primary-500">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-gold" /> Envío Estándar
                    </span>
                    <span className="font-semibold text-forest-600">
                      {formatPrice(shippingFee, currency, locale)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-forest-600 pt-3 border-t border-forest-600/20">
                    <span>Total a Pagar</span>
                    <span className="text-gold text-base">
                      {formatPrice(total, currency, locale)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative min-h-95 bg-[#FDFBF7] p-4 rounded-xl border border-forest-600/20">
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#FDFBF7]/90 z-10 rounded-xl animate-pulse text-forest-600 font-sans text-sm font-semibold">
                    {t("loadingGateway")}
                  </div>
                )}
                <div
                  id="onvo-payment-element-container"
                  className="w-full min-h-87.5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL DE CONFIRMACIÓN / ERROR */}
      {modalState && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white p-6 sm:p-8 rounded-2xl max-w-md w-full space-y-5 border border-forest-600/20 shadow-2xl text-center">
            <div className="flex justify-center">
              {modalState === "success" ? (
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-16 h-16" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-red-600">
                  <XCircle className="w-16 h-16" />
                </div>
              )}
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-sans font-bold text-forest-600">
                {modalState === "success"
                  ? "¡Pago Exitoso!"
                  : "Error en el Pago"}
              </h3>
              <p className="text-forest-600 font-medium leading-relaxed">
                {modalMessage}
              </p>
            </div>
            <button
              onClick={handleModalClose}
              className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-xs cursor-pointer ${
                modalState === "success"
                  ? "bg-primary-500 hover:bg-primary-600 text-white"
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              {modalState === "success" ? "Ver Mis Órdenes" : "Reintentar Pago"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
