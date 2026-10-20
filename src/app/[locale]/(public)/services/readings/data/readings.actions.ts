"use server";

import { revalidateTag } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";
import { getReadings } from "./readings";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getReadingsAction(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  try {
    return await getReadings(locale);
  } catch (error: unknown) {
    console.error("Error en getReadingsAction:", error);
    return [];
  }
}

export async function updateReadingAction(
  readingId: string,
  readingData: Partial<Product>,
  idToken: string,
) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const res = await fetch(`${API_URL}/readings/${readingId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(readingData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al actualizar la lectura en el servidor",
    );
  }

  const updatedReading = await res.json();
  revalidateTag("readings", "max");

  return { success: true, data: updatedReading };
}

export async function invalidateReadingsCacheAction(idToken: string) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const res = await fetch(`${API_URL}/readings/cache/invalidate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al invalidar la caché de lecturas",
    );
  }

  revalidateTag("readings", "max");
  return { success: true };
}
