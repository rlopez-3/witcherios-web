"use client";

import { OrderDocument } from "./order";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

/**
 * Obtiene el historial de órdenes de un usuario consumiendo la API de Express.
 * Requiere el token ID de Firebase del usuario para pasar el middleware authenticateToken.
 */
export async function getUserOrders(
  userId: string,
  idToken: string,
): Promise<OrderDocument[]> {
  if (!userId || !idToken) return [];

  try {
    const res = await fetch(`${API_URL}/orders/user/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(
        errorData.error || "Error al obtener el historial de órdenes",
      );
    }

    return await res.json();
  } catch (error: unknown) {
    console.error("Error en getUserOrders:", error);
    throw error;
  }
}
