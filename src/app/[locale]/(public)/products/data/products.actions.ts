"use server";

import { revalidateTag } from "next/cache";
import { Product, SupportedLocale } from "./product";
import { getProducts } from "./products";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getProductsAction(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  try {
    return await getProducts(locale);
  } catch (error: unknown) {
    if (
      (error instanceof Error &&
        (error.name === "AbortError" || error.message.includes("aborted"))) ||
      (typeof error === "object" &&
        error !== null &&
        "code" in error &&
        "code" in (error as Record<string, unknown>) &&
        (error as Record<string, unknown>).code === "ECONNRESET")
    ) {
      return [];
    }

    console.error("Error en getProductsAction:", error);
    return [];
  }
}

/**
 * Server Action para actualizar un producto desde el Dashboard.
 * Invalida Express (Redis) y Next.js ("use cache") en una sola ejecución.
 */
export async function updateProductAction(
  productId: string,
  productData: Partial<Product>,
  idToken: string,
) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  // 1. Petición a Express para actualizar Firestore y purgar Redis
  const res = await fetch(`${API_URL}/products/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify(productData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al actualizar el producto en el servidor",
    );
  }

  const updatedProduct = await res.json();
  revalidateTag("products", "max");

  return { success: true, data: updatedProduct };
}

/**
 * Server Action para invalidación manual (por ejemplo, si editas datos directamente en la consola de Firebase)
 */
export async function invalidateProductsCacheAction(idToken: string) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const res = await fetch(`${API_URL}/products/cache/invalidate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${idToken}`,
    },
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.message || "Error al invalidar la caché en el servidor Express",
    );
  }

  // Limpia el caché interno de Next.js
  revalidateTag("products", "max");
  return { success: true };
}
