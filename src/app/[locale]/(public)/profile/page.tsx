"use client";

import {
  useState,
  useEffect,
  useCallback,
  ChangeEvent,
  FormEvent,
} from "react";
import { clientAuth } from "@/lib/firebase/client";

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  role: "customer" | "admin";
  shippingAddress?: ShippingAddress;
  language: string;
  currency: string;
}

type TabType = "personal" | "shipping" | "preferences";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<TabType>("personal");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Obtener el ID Token actualizado de Firebase Auth
  const getAuthToken = async (): Promise<string | null> => {
    const user = clientAuth.currentUser;
    if (user) {
      return await user.getIdToken(true);
    }
    // Fallback - token en localStorage
    return localStorage.getItem("token");
  };

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("No se pudo obtener el perfil.");
      const data: UserProfile = await res.json();
      setProfile(data);
    } catch {
      setFeedback({
        type: "error",
        text: "No se logró cargar tu información. Intenta recargar la página.",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Escuchar el estado de autenticación de Firebase
    const unsubscribe = clientAuth.onAuthStateChanged((user) => {
      if (user) {
        fetchProfile();
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [fetchProfile]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    if (!profile) return;

    if (name.startsWith("address.")) {
      const field = name.split(".")[1];
      setProfile({
        ...profile,
        shippingAddress: {
          ...(profile.shippingAddress || {
            street: "",
            city: "",
            state: "",
            zipCode: "",
            country: "",
          }),
          [field]: value,
        },
      });
    } else {
      setProfile({ ...profile, [name]: value });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setSaving(true);
    setFeedback(null);

    try {
      const token = await getAuthToken();
      const res = await fetch("/api/users/me", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profile),
      });

      if (!res.ok) throw new Error("Error al actualizar el perfil.");

      const updatedData: UserProfile = await res.json();
      setProfile(updatedData);
      setFeedback({ type: "success", text: "¡Perfil actualizado con éxito!" });
    } catch {
      setFeedback({
        type: "error",
        text: "Ocurrió un error al guardar los cambios. Intenta de nuevo.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Iniciales para fallback del Avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  if (loading) return <ProfileSkeleton />;

  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Banner / Header de Perfil */}
        <section className="bg-surface border border-primary-100 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            {profile?.photoURL ? (
              <img
                src={profile.photoURL}
                alt={profile.displayName}
                className="w-24 h-24 rounded-full object-cover ring-4 ring-primary-100"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-2xl font-bold ring-4 ring-primary-50">
                {profile?.displayName ? getInitials(profile.displayName) : "US"}
              </div>
            )}
          </div>

          <div className="text-center sm:text-left space-y-1 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-heading text-primary-900 font-bold">
                {profile?.displayName || "Usuario"}
              </h1>
              <span className="inline-self-center sm:inline-self-auto px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-100 text-primary-700 uppercase tracking-wider w-max">
                {profile?.role === "admin" ? "Administrador" : "Cliente VIP"}
              </span>
            </div>
            <p className="text-sm text-foreground/70">{profile?.email}</p>
          </div>
        </section>

        {/* Notificaciones de Feedback */}
        {feedback && (
          <div
            className={`p-4 rounded-xl text-sm font-medium transition-all flex items-center gap-3 ${
              feedback.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            <span>{feedback.type === "success" ? "✓" : "⚠"}</span>
            {feedback.text}
          </div>
        )}

        {/* Pestañas de Navegación (Tabs) */}
        <div className="flex border-b border-primary-100 gap-2 sm:gap-6 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab("personal")}
            className={`pb-3 px-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "personal"
                ? "border-primary-600 text-primary-700 font-semibold"
                : "border-transparent text-foreground/60 hover:text-primary-600"
            }`}
          >
            Información Personal
          </button>
          <button
            onClick={() => setActiveTab("shipping")}
            className={`pb-3 px-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "shipping"
                ? "border-primary-600 text-primary-700 font-semibold"
                : "border-transparent text-foreground/60 hover:text-primary-600"
            }`}
          >
            Dirección de Envío
          </button>
          <button
            onClick={() => setActiveTab("preferences")}
            className={`pb-3 px-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "preferences"
                ? "border-primary-600 text-primary-700 font-semibold"
                : "border-transparent text-foreground/60 hover:text-primary-600"
            }`}
          >
            Preferencias de Tienda
          </button>
        </div>

        {/* Formulario Principal */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* TAB 1: INFORMACIÓN PERSONAL */}
          {activeTab === "personal" && (
            <div className="bg-surface border border-primary-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-xl font-heading text-primary-900 border-b border-primary-50 pb-3">
                Datos Personales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    name="displayName"
                    value={profile?.displayName || ""}
                    onChange={handleChange}
                    required
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Correo Electrónico
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      value={profile?.email || ""}
                      disabled
                      className="w-full bg-primary-50/50 border border-primary-100 text-foreground/50 rounded-xl px-4 py-2.5 text-sm cursor-not-allowed"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-primary-700/40">
                      🔒 Leído
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile?.phone || ""}
                    onChange={handleChange}
                    placeholder="+506 8888 8888"
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    URL de Foto de Perfil
                  </label>
                  <input
                    type="url"
                    name="photoURL"
                    value={profile?.photoURL || ""}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DIRECCIÓN DE ENVÍO */}
          {activeTab === "shipping" && (
            <div className="bg-surface border border-primary-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-xl font-heading text-primary-900 border-b border-primary-50 pb-3">
                Dirección Principal de Entrega
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Dirección Exacta
                  </label>
                  <input
                    type="text"
                    name="address.street"
                    value={profile?.shippingAddress?.street || ""}
                    onChange={handleChange}
                    placeholder="Calle, avenida, número de casa o referencias"
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Ciudad / Distrito
                  </label>
                  <input
                    type="text"
                    name="address.city"
                    value={profile?.shippingAddress?.city || ""}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Provincia / Estado
                  </label>
                  <input
                    type="text"
                    name="address.state"
                    value={profile?.shippingAddress?.state || ""}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Código Postal
                  </label>
                  <input
                    type="text"
                    name="address.zipCode"
                    value={profile?.shippingAddress?.zipCode || ""}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    País
                  </label>
                  <input
                    type="text"
                    name="address.country"
                    value={profile?.shippingAddress?.country || ""}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PREFERENCIAS */}
          {activeTab === "preferences" && (
            <div className="bg-surface border border-primary-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-xl font-heading text-primary-900 border-b border-primary-50 pb-3">
                Ajustes de la Tienda
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Idioma Preferido
                  </label>
                  <select
                    name="language"
                    value={profile?.language || "es"}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  >
                    <option value="es">Español (ES)</option>
                    <option value="en">English (EN)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-primary-900/70 mb-2">
                    Moneda Principal
                  </label>
                  <select
                    name="currency"
                    value={profile?.currency || "CRC"}
                    onChange={handleChange}
                    className="w-full bg-background border border-primary-200 rounded-xl px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-600 transition-all"
                  >
                    <option value="CRC">Colón Costarricense (₡ CRC)</option>
                    <option value="USD">Dólar Estadounidense ($ USD)</option>
                    <option value="EUR">Euro (€ EUR)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Botón de Acción */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-primary-600 hover:bg-primary-700 active:bg-primary-900 text-white font-medium px-8 py-3 rounded-xl text-sm transition-all shadow-md shadow-primary-500/20 disabled:opacity-50 flex items-center gap-2"
            >
              {saving ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Guardando...
                </>
              ) : (
                "Guardar Cambios"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Componente Skeleton para estado de carga elegante
function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-background py-10 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="bg-surface border border-primary-100 rounded-2xl p-8 flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-primary-100/60" />
          <div className="space-y-3 flex-1">
            <div className="h-6 bg-primary-100/60 rounded w-1/3" />
            <div className="h-4 bg-primary-100/40 rounded w-1/4" />
          </div>
        </div>

        <div className="flex gap-4 border-b border-primary-100 pb-3">
          <div className="h-5 bg-primary-100/60 rounded w-28" />
          <div className="h-5 bg-primary-100/40 rounded w-28" />
          <div className="h-5 bg-primary-100/40 rounded w-28" />
        </div>

        <div className="bg-surface border border-primary-100 rounded-2xl p-8 space-y-6">
          <div className="h-6 bg-primary-100/60 rounded w-1/4 mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-10 bg-primary-50 rounded-xl" />
            <div className="h-10 bg-primary-50 rounded-xl" />
            <div className="h-10 bg-primary-50 rounded-xl" />
            <div className="h-10 bg-primary-50 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
