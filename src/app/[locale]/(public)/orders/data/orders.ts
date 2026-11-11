"use client";

import { OrderDocument } from "./order";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://witcherios-backend-production.up.railway.app/api/v1";

export async function getUserOrders(
  userId: string,
  idToken: string,
): Promise<OrderDocument[]> {
  if (!userId || !idToken) return [];

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${API_URL}/orders/user/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn("Error al obtener el historial de órdenes:", res.status);
      return [];
    }

    return await res.json();
  } catch (error: unknown) {
    clearTimeout(timeoutId);
    console.error("Error de red en getUserOrders:", error);
    return []; // Retorna vacío para que la UI de órdenes muestre "Sin órdenes" en lugar de crashear
  }
}
