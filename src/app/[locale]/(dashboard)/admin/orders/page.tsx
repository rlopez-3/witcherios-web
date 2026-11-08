"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  OrderDocument,
  OrderStatus,
} from "../../../(public)/orders/data/order";
import { Package, Save } from "lucide-react";

export default function AdminOrdersPage() {
  const { user, isAdmin } = useAuth();
  const [orders, setOrders] = useState<OrderDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<OrderDocument | null>(
    null,
  );

  const [updateForm, setUpdateForm] = useState({
    status: "processing" as OrderStatus,
    carrier: "",
    trackingNumber: "",
    trackingUrl: "",
  });

  useEffect(() => {
    async function loadOrders() {
      if (!user || !isAdmin) return;
      try {
        const token = await user.getIdToken();
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/orders/admin/all`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error("Error al cargar órdenes:", err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
  }, [user, isAdmin]);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !user) return;

    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/orders/${selectedOrder.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updateForm),
        },
      );

      if (!res.ok) throw new Error("No se pudo actualizar el estado.");

      alert(`Orden #${selectedOrder.id} actualizada correctamente.`);
      setSelectedOrder(null);
      // Recargar lista
      window.location.reload();
    } catch {
      alert("Error al actualizar estado.");
    }
  };

  if (!isAdmin)
    return (
      <div className="p-8 text-center text-red-600 font-bold">
        Acceso Denegado (Requiere Administrador)
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-[#FDFBF7] min-h-screen font-sans text-primary-500">
      <h1 className="text-2xl font-bold text-forest-600 mb-6 flex items-center gap-2 border-b border-forest-600/20 pb-3">
        <Package className="w-6 h-6 text-gold" /> Gestión Global de Órdenes
        (Admin)
      </h1>

      {loading ? (
        <div className="text-center py-12">Cargando órdenes del sistema...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tabla / Lista de Órdenes */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-forest-600/20 p-4 shadow-xs">
            <h2 className="font-bold text-forest-600 mb-4 text-sm">
              Órdenes Recientes
            </h2>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  onClick={() => {
                    setSelectedOrder(ord);
                    setUpdateForm({
                      status: ord.status,
                      carrier: ord.shippingDetails?.carrier || "",
                      trackingNumber: ord.shippingDetails?.trackingNumber || "",
                      trackingUrl: ord.shippingDetails?.trackingUrl || "",
                    });
                  }}
                  className={`p-4 rounded-lg border text-xs cursor-pointer transition-all ${
                    selectedOrder?.id === ord.id
                      ? "border-forest-600 bg-surface-light font-bold"
                      : "border-forest-600/10 hover:border-forest-600/30"
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-forest-600 font-bold">
                      #{ord.id.slice(-6).toUpperCase()}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-gold/10 text-forest-600 font-bold">
                      {ord.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-primary-500">
                    <span>{ord.items.length} ítems</span>
                    <span className="font-bold text-gold">
                      {ord.total} {ord.currency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario de Modificación de Estado */}
          <div className="lg:col-span-5">
            {selectedOrder ? (
              <form
                onSubmit={handleUpdateStatus}
                className="bg-white p-5 rounded-xl border border-forest-600/20 space-y-4 shadow-xs"
              >
                <h3 className="font-bold text-forest-600 text-sm">
                  Actualizar Orden #{selectedOrder.id.slice(-6)}
                </h3>

                <div>
                  <label className="text-[11px] font-bold text-forest-600 uppercase">
                    Estado
                  </label>
                  <select
                    value={updateForm.status}
                    onChange={(e) =>
                      setUpdateForm({
                        ...updateForm,
                        status: e.target.value as OrderStatus,
                      })
                    }
                    className="w-full text-xs p-2.5 bg-surface-light border border-forest-600/20 rounded-lg mt-1"
                  >
                    <option value="processing">
                      processing (En Preparación)
                    </option>
                    <option value="shipped">
                      shipped (Despachado / En camino)
                    </option>
                    <option value="delivered">delivered (Entregado)</option>
                    <option value="cancelled">cancelled (Cancelado)</option>
                  </select>
                </div>

                {updateForm.status === "shipped" && (
                  <div className="space-y-3 pt-2 border-t border-forest-600/10">
                    <div>
                      <label className="text-[11px] font-bold text-forest-600 uppercase">
                        Empresa de Envío
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. Correos de Costa Rica"
                        value={updateForm.carrier}
                        onChange={(e) =>
                          setUpdateForm({
                            ...updateForm,
                            carrier: e.target.value,
                          })
                        }
                        className="w-full text-xs p-2 bg-surface-light border border-forest-600/20 rounded-lg mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-forest-600 uppercase">
                        Número de Guía / Tracking
                      </label>
                      <input
                        type="text"
                        value={updateForm.trackingNumber}
                        onChange={(e) =>
                          setUpdateForm({
                            ...updateForm,
                            trackingNumber: e.target.value,
                          })
                        }
                        className="w-full text-xs p-2 bg-surface-light border border-forest-600/20 rounded-lg mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-forest-600 uppercase">
                        URL de Rastreo
                      </label>
                      <input
                        type="url"
                        value={updateForm.trackingUrl}
                        onChange={(e) =>
                          setUpdateForm({
                            ...updateForm,
                            trackingUrl: e.target.value,
                          })
                        }
                        className="w-full text-xs p-2 bg-surface-light border border-forest-600/20 rounded-lg mt-1"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-forest-600 text-white font-bold text-xs uppercase rounded-lg shadow-xs hover:bg-forest-600/90 flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4 text-gold" /> Guardar Cambios
                </button>
              </form>
            ) : (
              <div className="bg-surface-light p-6 rounded-xl border border-forest-600/20 text-center text-xs text-primary-500">
                Selecciona una orden de la lista para actualizar su estado y
                rastreo.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
