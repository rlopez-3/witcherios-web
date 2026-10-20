"use client";

import { OrderDocument, OrderStatus } from "../data/order";

const STEPS: Array<{ id: OrderStatus; label: string }> = [
  { id: "processing", label: "1. Pago Confirmado / En Preparación" },
  { id: "shipped", label: "2. En Camino (Enviado)" },
  { id: "delivered", label: "3. Entregado" },
];

export default function OrderStatusTracker({
  order,
}: {
  order: OrderDocument;
}) {
  const getStepStatus = (stepId: OrderStatus) => {
    const orderIndex = STEPS.findIndex((s) => s.id === order.status);
    const stepIndex = STEPS.findIndex((s) => s.id === stepId);

    if (order.status === "cancelled" || order.status === "payment_failed") {
      return "error";
    }
    if (stepIndex < orderIndex || order.status === stepId) {
      return "completed";
    }
    return "pending";
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow border max-w-xl mx-auto my-6">
      <h2 className="text-lg font-bold mb-2">
        Estado de tu Pedido #{order.id}
      </h2>

      {/* Indicador visual de estado */}
      <div className="my-6 space-y-4">
        {STEPS.map((step) => {
          const status = getStepStatus(step.id);
          return (
            <div key={step.id} className="flex items-center space-x-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  status === "completed"
                    ? "bg-green-600 text-white"
                    : status === "error"
                      ? "bg-red-500 text-white"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {status === "completed" ? "✓" : "•"}
              </div>
              <span
                className={`text-sm font-medium ${
                  status === "completed"
                    ? "text-gray-900 font-semibold"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Información de Envío si fue despachado */}
      {order.shippingDetails?.trackingNumber && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border text-sm space-y-1">
          <p className="font-semibold text-gray-700">Detalles de Transporte:</p>
          <p>
            <strong>Empresa:</strong> {order.shippingDetails.carrier}
          </p>
          <p>
            <strong>Número de Guía:</strong>{" "}
            {order.shippingDetails.trackingNumber}
          </p>
          {order.shippingDetails.trackingUrl && (
            <a
              href={order.shippingDetails.trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-blue-600 underline font-medium hover:text-blue-800"
            >
              Rastrear envío en tiempo real →
            </a>
          )}
        </div>
      )}
    </div>
  );
}
