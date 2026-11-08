"use client";

import { OrderDocument, OrderStatus } from "../data/order";
import {
  CheckCircle2,
  Clock,
  Truck,
  PackageCheck,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";

const STEPS: Array<{ id: OrderStatus; label: string; icon: LucideIcon }> = [
  {
    id: "in_preparation",
    label: "En Preparación (Pago Confirmado)",
    icon: Clock,
  },
  { id: "shipped", label: "En Camino (Despachado)", icon: Truck },
  { id: "completed", label: "Completado / Entregado", icon: PackageCheck },
];

export default function OrderStatusTracker({
  order,
}: {
  order: OrderDocument;
}) {
  const getStepStatus = (stepId: OrderStatus) => {
    const orderIndex = STEPS.findIndex((s) => s.id === order.status);
    const stepIndex = STEPS.findIndex((s) => s.id === stepId);

    if (
      order.status === "cancelled" ||
      order.status === "refunded" ||
      order.status === "pending_payment"
    ) {
      return "error";
    }
    if (
      orderIndex !== -1 &&
      (stepIndex < orderIndex || order.status === stepId)
    ) {
      return "completed";
    }
    return "pending";
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-xs border border-forest-600/20 max-w-xl mx-auto my-6 text-primary-500">
      <div className="flex items-center justify-between border-b border-forest-600/10 pb-4 mb-4">
        <div>
          <span className="text-[10px] font-bold text-forest-600 uppercase tracking-wider">
            Seguimiento
          </span>
          <h2 className="text-lg font-bold text-forest-600">
            Orden #{order.id.slice(-6).toUpperCase()}
          </h2>
        </div>
        <span className="text-xs font-bold px-3 py-1 bg-surface-light text-forest-600 rounded-full border border-forest-600/20">
          {order.status}
        </span>
      </div>

      {order.status === "cancelled" ||
      order.status === "refunded" ||
      order.status === "pending_payment" ? (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs font-medium flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            {order.status === "pending_payment"
              ? "Esta orden se encuentra pendiente de pago."
              : "Esta orden fue cancelada o reembolsada."}
          </span>
        </div>
      ) : (
        <div className="my-6 space-y-4">
          {STEPS.map((step) => {
            const status = getStepStatus(step.id);
            const Icon = step.icon;

            return (
              <div key={step.id} className="flex items-center space-x-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm transition-all ${
                    status === "completed"
                      ? "bg-forest-600 text-white shadow-xs"
                      : "bg-surface-light border border-forest-600/20 text-primary-500/50"
                  }`}
                >
                  {status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-gold" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>
                <span
                  className={`text-xs font-bold ${status === "completed" ? "text-forest-600" : "text-primary-500/50"}`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Detalles del Transporte */}
      {order.shippingDetails?.trackingNumber && (
        <div className="mt-6 p-4 bg-surface-light rounded-xl border border-forest-600/20 text-xs space-y-2">
          <p className="font-bold text-forest-600 uppercase tracking-wider">
            Información del Envío:
          </p>
          <div className="grid grid-cols-2 gap-2 text-primary-500 font-medium">
            <p>
              <strong>Empresa:</strong>{" "}
              {order.shippingDetails.carrier || "Mensajería Express"}
            </p>
            <p>
              <strong>N° Guía:</strong> {order.shippingDetails.trackingNumber}
            </p>
          </div>
          {order.shippingDetails.trackingUrl && (
            <a
              href={order.shippingDetails.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-forest-600 font-bold underline hover:text-gold transition-colors"
            >
              Rastrear envío en tiempo real →
            </a>
          )}
        </div>
      )}
    </div>
  );
}
