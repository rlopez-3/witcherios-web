"use server";

import { revalidateTag } from "next/cache";
import { Product, SupportedLocale } from "./product";
import { getProducts } from "./products";

// 1. Apuntar SIEMPRE a producción como respaldo
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://witcherios-backend-production.up.railway.app/api/v1";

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

export async function updateProductAction(
  productId: string,
  productData: Partial<Product>,
  idToken: string,
) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${API_URL}/products/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify(productData),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(
        errorData.message || "Error al actualizar el producto en el servidor",
      );
    }

    const updatedProduct = await res.json();

    // Invalida la etiqueta de Next.js
    revalidateTag("products", "max");

    return { success: true, data: updatedProduct };
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

export async function invalidateProductsCacheAction(idToken: string) {
  if (!idToken) {
    throw new Error("No autorizado: Se requiere un token de sesión");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${API_URL}/products/cache/invalidate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${idToken}`,
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(
        errorData.message ||
          "Error al invalidar la caché en el servidor Express",
      );
    }

    // Limpia la caché interna de Next.js
    revalidateTag("products", "max");
    return { success: true };
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}
