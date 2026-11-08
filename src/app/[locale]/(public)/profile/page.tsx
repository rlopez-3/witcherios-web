"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { OrderDocument } from "../orders/data/order";
import { authenticatedFetch } from "@/lib/api/fetchClient";
import {
  Package,
  MapPin,
  User as UserIcon,
  LogOut,
  Clock,
  CheckCircle2,
  Truck,
  Plus,
  Trash2,
  AlertCircle,
  Phone,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export default function ProfilePage() {
  const t = useTranslations("Profile");
  const params = useParams();
  const router = useRouter();
  const locale = (params?.locale as string) || "es";
  const { user, profile, logout, syncUserProfile } = useAuth();

  const [activeTab, setActiveTab] = useState<
    "orders" | "addresses" | "account"
  >("orders");

  const [orders, setOrders] = useState<OrderDocument[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  // Estados para Modal de Dirección
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addressForm, setAddressForm] = useState({
    label: "Casa",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "Costa Rica",
    isDefault: false,
  });

  useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      try {
        setLoadingOrders(true);
        setOrdersError(null);

        const token = await user.getIdToken();
        const res = await fetch(`${API_URL}/orders/user/${user.uid}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Error al obtener el historial de órdenes.");
        }

        const data = await res.json();
        setOrders(data);
      } catch (err: unknown) {
        setOrdersError(
          err instanceof Error ? err.message : "Error al cargar las órdenes.",
        );
      } finally {
        setLoadingOrders(false);
      }
    }

    if (activeTab === "orders" && user) {
      fetchOrders();
    }
  }, [activeTab, user]);

  const handleLogout = async () => {
    try {
      await logout();
      router.push(`/${locale}/login`);
    } catch (error) {
      console.error("Error al cerrar sesión", error);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending_payment":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-amber-50 text-amber-800 border border-amber-300">
            <Clock className="w-3.5 h-3.5" /> Pendiente de Pago
          </span>
        );
      case "in_preparation":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-blue-50 text-blue-800 border border-blue-300">
            <Clock className="w-3.5 h-3.5" /> En Preparación
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-sky-50 text-sky-800 border border-sky-300">
            <Truck className="w-3.5 h-3.5" /> Enviado
          </span>
        );
      case "completed":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" /> Completado
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-red-50 text-red-800 border border-red-300">
            <AlertCircle className="w-3.5 h-3.5" /> Cancelado
          </span>
        );
      case "refunded":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-purple-50 text-purple-800 border border-purple-300">
            <AlertCircle className="w-3.5 h-3.5" /> Reembolsado
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold bg-surface-light text-primary-500 border border-forest-600/30">
            {status}
          </span>
        );
    }
  };

  const handleSaveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;

    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("fullName") as string;
    const phone = formData.get("phone") as string;

    try {
      await authenticatedFetch("/users/me", {
        method: "PATCH",
        body: JSON.stringify({ displayName: fullName, phone }),
      });

      if (syncUserProfile) {
        await syncUserProfile();
      }

      alert("Perfil actualizado exitosamente.");
    } catch (error) {
      console.error("Error al actualizar:", error);
      alert("Hubo un error al guardar los cambios.");
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authenticatedFetch("/users/me/addresses", {
        method: "POST",
        body: JSON.stringify(addressForm),
      });

      if (syncUserProfile) await syncUserProfile();
      setShowAddressModal(false);
      setAddressForm({
        label: "Casa",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "Costa Rica",
        isDefault: false,
      });
      alert("Dirección agregada correctamente.");
    } catch (err) {
      console.error("Error al agregar dirección:", err);
      alert("No se pudo agregar la dirección.");
    }
  };

  const handleDeleteAddress = async (
    rawAddressId: string | string[] | undefined,
  ) => {
    if (!rawAddressId) return;

    const addressId = Array.isArray(rawAddressId)
      ? rawAddressId[0]
      : rawAddressId;

    if (!confirm("¿Estás seguro de eliminar esta dirección?")) return;

    try {
      await authenticatedFetch(`/users/me/addresses/${addressId}`, {
        method: "DELETE",
      });
      if (syncUserProfile) await syncUserProfile();
    } catch (err) {
      console.error("Error al eliminar dirección:", err);
      alert("No se pudo eliminar la dirección.");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-surface-light select-none py-8 sm:py-12 text-primary-500 font-sans">
      <main className="container mx-auto px-4 max-w-5xl grow flex flex-col gap-8">
        {/* Cabecera de Perfil */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-forest-600/20 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center sm:text-left flex-col sm:flex-row">
            <div className="relative w-20 h-20 rounded-xl bg-surface-light border-2 border-forest-600/30 overflow-hidden shadow-xs flex items-center justify-center p-2">
              <Image
                src={
                  profile?.photoURL ||
                  user?.photoURL ||
                  "/LOGO_SOMBRERO_SIN_FONDO.png"
                }
                alt="Avatar"
                fill
                className="object-contain p-2"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-forest-600">
                {profile?.displayName || user?.displayName || "Witcherios User"}
              </h1>
              <p className="text-sm font-medium text-primary-500 mt-1">
                {profile?.email || user?.email}
              </p>
              {profile?.phone && (
                <p className="text-xs font-semibold text-gold mt-0.5 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {profile.phone}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-semibold tracking-wider transition-all shadow-xs group cursor-pointer"
          >
            <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>{t("logout")}</span>
          </button>
        </div>

        {/* Layout de Pestañas y Contenido */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 flex flex-row lg:flex-col gap-2 bg-white p-2 rounded-xl border border-forest-600/20 shadow-xs">
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 lg:flex-none flex items-center gap-3 px-4 py-3 rounded-lg text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === "orders"
                  ? "bg-primary text-white font-bold shadow-xs"
                  : "text-primary-500 hover:text-forest-600 hover:bg-surface-light"
              }`}
            >
              <Package
                className={`w-4 h-4 shrink-0 ${activeTab === "orders" ? "text-gold" : "text-forest-600"}`}
              />
              <span className="hidden sm:inline">{t("ordersTab")}</span>
              <span className="sm:hidden">{t("mobileOrders")}</span>
            </button>

            <button
              onClick={() => setActiveTab("addresses")}
              className={`flex-1 lg:flex-none flex items-center gap-3 px-4 py-3 rounded-lg text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === "addresses"
                  ? "bg-primary text-white font-bold shadow-xs"
                  : "text-primary-500 hover:text-forest-600 hover:bg-surface-light"
              }`}
            >
              <MapPin
                className={`w-4 h-4 shrink-0 ${activeTab === "addresses" ? "text-gold" : "text-forest-600"}`}
              />
              <span className="hidden sm:inline">{t("addressTab")}</span>
              <span className="sm:hidden">{t("mobileAddress")}</span>
            </button>

            <button
              onClick={() => setActiveTab("account")}
              className={`flex-1 lg:flex-none flex items-center gap-3 px-4 py-3 rounded-lg text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer ${
                activeTab === "account"
                  ? "bg-primary text-white font-bold shadow-xs"
                  : "text-primary-500 hover:text-forest-600 hover:bg-surface-light"
              }`}
            >
              <UserIcon
                className={`w-4 h-4 shrink-0 ${activeTab === "account" ? "text-gold" : "text-forest-600"}`}
              />
              <span className="hidden sm:inline">{t("accountTab")}</span>
              <span className="sm:hidden">{t("mobileAccount")}</span>
            </button>
          </div>
          <div className="lg:col-span-3 bg-white p-6 sm:p-8 rounded-xl border border-forest-600/20 shadow-xs">
            {/* SECCIÓN 1: ÓRDENES */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="border-b border-forest-600/20 pb-4">
                  <h2 className="text-xl font-bold text-forest-600">
                    {t("orders.title")}
                  </h2>
                  <p className="text-xs font-medium text-primary-500/80 mt-0.5">
                    {t("orders.subtitle")}
                  </p>
                </div>

                {loadingOrders ? (
                  <div className="text-center py-12 text-primary-500 flex flex-col items-center justify-center gap-3">
                    <div className="w-6 h-6 border-2 border-forest-600 border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs font-medium">
                      Consultando tus pedidos...
                    </p>
                  </div>
                ) : ordersError ? (
                  <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{ordersError}</span>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12 text-primary-500/70 font-medium">
                    <Package className="w-12 h-12 mx-auto mb-3 opacity-50 text-forest-600" />
                    <p>{t("orders.empty")}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => {
                      const parseOrderDate = (dateVal: unknown) => {
                        if (!dateVal) return null;

                        if (dateVal instanceof Date) {
                          return !isNaN(dateVal.getTime()) ? dateVal : null;
                        }

                        if (
                          typeof dateVal === "string" ||
                          typeof dateVal === "number"
                        ) {
                          const d = new Date(dateVal);
                          if (!isNaN(d.getTime())) return d;
                        }

                        if (typeof dateVal === "object") {
                          const timestamp = dateVal as {
                            seconds?: number;
                            _seconds?: number;
                          };
                          const seconds =
                            timestamp.seconds ?? timestamp._seconds;
                          if (typeof seconds === "number") {
                            return new Date(seconds * 1000);
                          }
                        }

                        return null;
                      };

                      const parsedDate = parseOrderDate(order.createdAt);
                      const formattedDate = parsedDate
                        ? parsedDate.toLocaleDateString(
                            locale === "en" ? "en-US" : "es-ES",
                            { day: "numeric", month: "short", year: "numeric" },
                          )
                        : "";

                      return (
                        <div
                          key={order.id}
                          className="p-5 rounded-lg bg-surface-light border border-forest-600/20 hover:border-forest-600/40 transition-all space-y-4 shadow-2xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-600/10 pb-3">
                            <div>
                              <span className="text-[11px] font-bold text-primary-500 uppercase tracking-wider">
                                {t("orders.orderLabel")}
                              </span>
                              <h3 className="font-sans font-bold text-forest-600 mt-0.5">
                                #{order.id.slice(-6).toUpperCase()}
                              </h3>
                            </div>
                            <div className="flex items-center gap-3">
                              {getStatusBadge(order.status)}
                              <span className="text-xs font-medium text-primary-500">
                                {formattedDate}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <p className="text-[11px] font-bold uppercase text-forest-600 tracking-wider">
                              {t("orders.itemsLabel")}
                            </p>
                            <ul className="text-xs font-medium text-primary-500 space-y-1 list-disc list-inside">
                              {order.items.map((item, idx) => (
                                <li key={idx}>
                                  {item.quantity}x {item.title}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center justify-between pt-2 border-t border-forest-600/10 text-xs font-medium">
                            <span className="text-primary-500">
                              {order.shippingDetails?.carrier
                                ? `Carrier: ${order.shippingDetails.carrier}`
                                : ""}
                            </span>
                            <span className="font-bold text-sm text-gold">
                              {order.total.toLocaleString()} {order.currency}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* SECCIÓN 2: LIBRETA DE DIRECCIONES */}
            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-forest-600/20 pb-4">
                  <div>
                    <h2 className="text-xl font-bold text-forest-600">
                      {t("addresses.title")}
                    </h2>
                    <p className="text-xs text-primary-500/80 mt-0.5">
                      Gestiona tus direcciones de envío de forma segura.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowAddressModal(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-600 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-gold" />
                    <span>{t("addresses.newAddressBtn")}</span>
                  </button>
                </div>

                {profile?.addresses && profile.addresses.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {profile.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-4 rounded-xl border border-forest-600/20 bg-surface-light relative space-y-2"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-xs uppercase text-forest-600 bg-gold/10 px-2 py-0.5 rounded">
                            {addr.label}
                          </span>
                          <button
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-primary-500 font-medium">
                          {addr.street}, {addr.city}, {addr.state}
                        </p>
                        <p className="text-xs text-primary-500/70">
                          {addr.country} (CP: {addr.zipCode})
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-primary-500 font-medium bg-surface-light rounded-lg border border-forest-600/20">
                    <MapPin className="w-8 h-8 mx-auto mb-2 text-gold" />
                    <p className="text-sm">No tienes direcciones guardadas.</p>
                  </div>
                )}

                {/* Modal Agregar Dirección */}
                {showAddressModal && (
                  <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                    <form
                      onSubmit={handleAddAddress}
                      className="bg-white p-6 rounded-2xl max-w-md w-full space-y-4 border border-forest-600/20 shadow-2xl"
                    >
                      <h3 className="text-lg font-bold text-forest-600">
                        Nueva Dirección de Envío
                      </h3>
                      <div>
                        <label className="text-xs font-bold text-forest-600 uppercase">
                          Etiqueta (Ej. Casa, Oficina)
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.label}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              label: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-forest-600 uppercase">
                          Calle / Dirección Exacta
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.street}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              street: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border rounded-lg text-xs"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-bold text-forest-600 uppercase">
                            Ciudad
                          </label>
                          <input
                            type="text"
                            required
                            value={addressForm.city}
                            onChange={(e) =>
                              setAddressForm({
                                ...addressForm,
                                city: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-forest-600 uppercase">
                            Estado / Provincia
                          </label>
                          <input
                            type="text"
                            required
                            value={addressForm.state}
                            onChange={(e) =>
                              setAddressForm({
                                ...addressForm,
                                state: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-bold text-forest-600 uppercase">
                            Código Postal
                          </label>
                          <input
                            type="text"
                            required
                            value={addressForm.zipCode}
                            onChange={(e) =>
                              setAddressForm({
                                ...addressForm,
                                zipCode: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-forest-600 uppercase">
                            País
                          </label>
                          <input
                            type="text"
                            required
                            value={addressForm.country}
                            onChange={(e) =>
                              setAddressForm({
                                ...addressForm,
                                country: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 border rounded-lg text-xs"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddressModal(false)}
                          className="px-4 py-2 bg-gray-200 text-xs rounded-lg font-bold"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-primary text-white text-xs rounded-lg font-bold"
                        >
                          Guardar Dirección
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* SECCIÓN 3: CUENTA Y TELÉFONO */}
            {activeTab === "account" && (
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="border-b border-forest-600/20 pb-4">
                  <h2 className="text-xl font-bold text-forest-600">
                    {t("account.title")}
                  </h2>
                  <p className="text-xs font-medium text-primary-500/80 mt-0.5">
                    {t("account.subtitle")}
                  </p>
                </div>

                <div className="space-y-4 max-w-lg">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-600">
                      {t("account.fullNameLabel")}
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      defaultValue={
                        profile?.displayName || user?.displayName || ""
                      }
                      className="w-full px-4 py-2.5 bg-surface-light border border-forest-600/20 rounded-lg text-sm font-medium text-primary-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-600">
                      Teléfono de Contacto
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      defaultValue={profile?.phone || ""}
                      placeholder="+50688888888"
                      className="w-full px-4 py-2.5 bg-surface-light border border-forest-600/20 rounded-lg text-sm font-medium text-primary-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-forest-600">
                      {t("account.emailLabel")}
                    </label>
                    <input
                      type="email"
                      defaultValue={profile?.email || user?.email || ""}
                      disabled
                      className="w-full px-4 py-2.5 bg-surface-light border border-forest-600/20 rounded-lg text-sm font-medium text-primary-500/80 cursor-not-allowed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-lg shadow-xs cursor-pointer"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
