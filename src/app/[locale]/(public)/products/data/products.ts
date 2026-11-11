"use cache";

import { cacheTag, cacheLife } from "next/cache";
import { Product, SupportedLocale } from "./product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://witcherios-backend-production.up.railway.app/api/v1";

export async function getProducts(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `products-catalog-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(`${API_URL}/products?locale=${locale}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(
        `[Cache Warning] Error al obtener catálogo (${res.status}), usando respaldo vacío.`,
      );
      return [];
    }
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(
      "[Cache Warning] No se pudo conectar al backend para getProducts:",
      error,
    );
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("products", `product-${slug}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(`${API_URL}/products/${slug}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.status === 404) return null;
    if (!res.ok) {
      console.warn(
        `[Cache Warning] Error al obtener producto ${slug} (${res.status})`,
      );
      return null;
    }
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(
      `[Cache Warning] No se pudo conectar al backend para getProductBySlug (${slug}):`,
      error,
    );
    return null;
  }
}

export async function getProductsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `category-${labelValue}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(
      `${API_URL}/products/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
      {
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);

    if (!res.ok) return [];
    return res.json();
  } catch {
    clearTimeout(timeoutId);
    return [];
  }
}

export async function getProductsBySubcategoryLabel(
  labelValue: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `subcategory-${labelValue}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(
      `${API_URL}/products/subcategory/${encodeURIComponent(labelValue)}?locale=${locale}`,
      {
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);

    if (!res.ok) return [];
    return res.json();
  } catch {
    clearTimeout(timeoutId);
    return [];
  }
}
