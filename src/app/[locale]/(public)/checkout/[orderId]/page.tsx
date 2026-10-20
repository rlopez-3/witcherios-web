"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { doc, onSnapshot } from "firebase/firestore";
import { firestore } from "@/lib/firebase/client";

declare global {
  interface Window {
    Onvo?: (publicKey?: string) => {
      elements: (options: { paymentIntentId: string }) => {
        mount: (selector: string) => void;
      };
    };
  }
}

export default function CheckoutPage() {
  const t = useTranslations("Checkout");
  const { orderId } = useParams() as { orderId: string };
  const [loading, setLoading] = useState(true);
  const [sdkReady, setSdkReady] = useState(
    () => typeof window !== "undefined" && Boolean(window.Onvo || window.onvo),
  );
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!orderId) return;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/checkout-session/${orderId}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || t("notFoundError"));

        if (!data.paymentIntentId) {
          throw new Error(t("invalidSessionError"));
        }

        setPaymentIntentId(data.paymentIntentId);
      })
      .catch((err: unknown) => {
        setErrorMsg(err instanceof Error ? err.message : t("notFoundError"));
        setLoading(false);
      });
  }, [orderId, t]);

  useEffect(() => {
    if (!sdkReady || !paymentIntentId) return;

    try {
      const container = document.getElementById(
        "onvo-payment-element-container",
      );
      if (container) {
        container.innerHTML = "";
      }

      const publicKey = process.env.NEXT_PUBLIC_ONVO_PUBLISHABLE_KEY;
      if (!publicKey) {
        throw new Error("La clave pública de ONVO Pay no está configurada.");
      }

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
          })
          .render("#onvo-payment-element-container");
      } else {
        throw new Error("El objeto global de ONVO Pay no se encontró.");
      }

      requestAnimationFrame(() => setLoading(false));
    } catch (err: unknown) {
      console.error("[ONVO Mount Error]:", err);
      window.setTimeout(() => {
        setErrorMsg(t("initError"));
        setLoading(false);
      }, 0);
    }
  }, [sdkReady, paymentIntentId, t]);

  useEffect(() => {
    if (!orderId) return;

    const unsub = onSnapshot(doc(firestore, "orders", orderId), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.status === "processing" || data.status === "completed") {
          router.push(`/orders/${orderId}/success`);
        } else if (data.status === "payment_failed") {
          setErrorMsg(t("paymentFailed"));
          setLoading(false);
        }
      }
    });

    return () => unsub();
  }, [orderId, router, t]);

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

      <div className="max-w-3xl mx-auto px-4 py-12 bg-background min-h-screen text-foreground">
        <h1 className="text-3xl font-heading font-bold mb-6 text-foreground">
          {t("title")}
        </h1>

        {errorMsg && (
          <div className="p-4 mb-6 text-sm text-red-300 bg-red-950/50 border border-red-800/60 rounded-xl">
            {errorMsg}
          </div>
        )}

        <div className="relative min-h-80 bg-surface p-6 rounded-2xl border border-border shadow-md">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface/90 z-10 rounded-2xl animate-pulse text-foreground-muted font-sans text-sm">
              {t("loadingGateway")}
            </div>
          )}

          <div
            id="onvo-payment-element-container"
            className="w-full min-h-75"
          />
        </div>
      </div>
    </>
  );
}
