"use server";

import { revalidateTag } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { getRituals } from "./rituals";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getRitualsAction(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  try {
    return await getRituals(locale);
  } catch (error: unknown) {
    console.error("Error en getRitualsAction:", error);
    return [];
  }
}

export async function updateRitualAction(
  ritualId: string,
  ritualData: Partial<Product>,
  idToken: string,
) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const res = await fetch(`${API_URL}/rituals/${ritualId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(ritualData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al actualizar el ritual en el servidor",
    );
  }

  const updatedRitual = await res.json();
  revalidateTag("rituals", "max");

  return { success: true, data: updatedRitual };
}

export async function invalidateRitualsCacheAction(idToken: string) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const res = await fetch(`${API_URL}/rituals/cache/invalidate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al invalidar la caché de rituales",
    );
  }

  revalidateTag("rituals", "max");
  return { success: true };
}
