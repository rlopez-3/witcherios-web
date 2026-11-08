"From client";
"use client";

import { useState } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useAuth, Address } from "@/context/AuthContext";
import { useCart } from "../hooks/useCart";
import {
  getDefaultCurrency,
  SupportedCurrency,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import {
  User,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

export default function CheckoutDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const locale = ((params?.locale as string) || "es") as SupportedLocale;

  const { user, profile, loading } = useAuth();
  const { items } = useCart();

  const currencyParam = searchParams
    ?.get("currency")
    ?.toUpperCase() as SupportedCurrency;
  const activeCurrency = currencyParam || getDefaultCurrency(locale);

  // Obtener dirección por defecto si existe en el perfil del usuario
  const defaultAddress =
    profile?.addresses?.find((a: Address) => a.isDefault) ||
    profile?.addresses?.[0];

  // Lógica de Autocompletado robusta usando profile y user
  const [formData, setFormData] = useState({
    fullName: profile?.displayName || user?.displayName || "",
    email: profile?.email || user?.email || "",
    phone: profile?.phone || "",
    street: defaultAddress?.street || "",
    city: defaultAddress?.city || "",
    state: defaultAddress?.state || "",
    country: defaultAddress?.country || "Costa Rica",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (loading) return null;

  if (!user) {
    router.push(`/${locale}/login?redirect=/checkout/details`);
    return null;
  }

  // Permitir cambiar los datos rápidamente si el usuario tiene múltiples direcciones guardadas
  const handleSelectSavedAddress = (addressId: string) => {
    const selected = profile?.addresses?.find(
      (a: Address) => a.id === addressId,
    );
    if (selected) {
      setFormData((prev) => ({
        ...prev,
        street: selected.street,
        city: selected.city,
        state: selected.state,
        country: selected.country || "Costa Rica",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMsg(null);

    // Feedback básico común si falta algún dato obligatorio
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.street ||
      !formData.city ||
      !formData.state
    ) {
      setErrorMsg(
        "Nombre, correo, teléfono y dirección completa son obligatorios para continuar.",
      );
      return;
    }

    if (items.length === 0) {
      setErrorMsg("Tu carrito está vacío.");
      return;
    }

    setIsSubmitting(true);

    try {
      const token = await user.getIdToken();
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currency: activeCurrency,
            locale,
            customerEmail: formData.email,
            customerName: formData.fullName,
            customerPhone: formData.phone,
            shippingAddress: {
              province: formData.state,
              canton: formData.city,
              district: formData.street,
              exactAddress: formData.street,
              country: formData.country,
              phone: formData.phone,
            },
            items: items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              quantity: item.quantity,
            })),
          }),
        },
      );

      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "Error al crear la sesión de pago.");

      // Redirigir al checkout con el ID de la orden creada
      router.push(`/${locale}/checkout/${data.orderId}`);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Ocurrió un error inesperado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] py-12 px-4 text-primary-500 font-sans">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-forest-600/20 shadow-xs space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-forest-600 font-heading">
            Detalles de Facturación y Envío
          </h1>
          <p className="text-xs text-primary-500 mt-1">
            Verifica y confirma tu información para procesar tu orden de forma
            segura.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs font-medium rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold uppercase text-forest-600 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-gold" /> Nombre Completo *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase text-forest-600 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-gold" /> Correo Electrónico *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold uppercase text-forest-600 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-gold" /> Teléfono de Contacto *
            </label>
            <input
              type="tel"
              required
              placeholder="+506 8888 8888"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
            />
          </div>

          <div className="border-t border-forest-600/10 pt-4 space-y-4">
            <h3 className="font-bold font-sans text-xs uppercase text-forest-600 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-gold" /> Dirección de Envío
            </h3>

            {/* Selector rápido de direcciones guardadas si el usuario tiene varias */}
            {profile?.addresses && profile.addresses.length > 0 && (
              <div className="p-4 bg-surface-light rounded-xl border border-forest-600/20 space-y-2">
                <label className="text-[11px] font-bold uppercase text-forest-600 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold" /> Seleccionar de
                  tus direcciones guardadas
                </label>
                <select
                  onChange={(e) => handleSelectSavedAddress(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-forest-600/30 rounded-lg text-primary-500 font-medium"
                >
                  <option value="">-- Elige una dirección registrada --</option>
                  {profile.addresses.map((addr: Address) => (
                    <option key={addr.id} value={addr.id}>
                      {addr.label}: {addr.street}, {addr.city}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold uppercase text-forest-600">
                Dirección Exacta (Calle, casa, referencias) *
              </label>
              <input
                type="text"
                required
                value={formData.street}
                onChange={(e) =>
                  setFormData({ ...formData, street: e.target.value })
                }
                className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold uppercase text-forest-600">
                  Cantón / Ciudad *
                </label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-forest-600">
                  Provincia / Estado *
                </label>
                <input
                  type="text"
                  required
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  className="w-full mt-1 p-2.5 bg-surface-light border border-forest-600/30 rounded-lg text-xs font-medium text-primary-500"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 py-3 bg-primary-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-primary-500/90 flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Procesando datos...</span>
            ) : (
              <>
                <span>Continuar al Pago</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </>
            )}
          </button>
        </form>

        <div className="flex items-center justify-center gap-2 text-[11px] text-primary-500/70 pt-2 border-t border-forest-600/10">
          <ShieldCheck className="w-4 h-4 text-forest-600" />
          <span>
            Tus datos de envío y contacto quedarán registrados de forma segura
            en la orden.
          </span>
        </div>
      </div>
    </div>
  );
}
