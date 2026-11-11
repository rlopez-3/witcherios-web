"use cache";

import { cacheTag, cacheLife } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://witcherios-backend-production.up.railway.app/api/v1";

export async function getReadings(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-catalog-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000); // 20s para cold starts de Railway

  try {
    const res = await fetch(`${API_URL}/readings?locale=${locale}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(
        `[Cache Warning] Error al obtener lecturas (${res.status}), usando respaldo vacío.`,
      );
      return [];
    }
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(
      "[Cache Warning] Timeout o fallo de conexión en getReadings:",
      error,
    );
    return []; // Renderiza la página con un array vacío en lugar de colapsar
  }
}

export async function getReadingBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("readings", `reading-${slug}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(`${API_URL}/readings/${slug}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.status === 404) return null;
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`[Cache Warning] Error en getReadingBySlug (${slug}):`, error);
    return null; // Renderiza la página devolviendo null con seguridad
  }
}

export async function getReadingsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-category-${labelValue}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(
      `${API_URL}/readings/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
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

export async function getReadingsBySubcategoryLabel(
  labelValue: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-subcategory-${labelValue}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(
      `${API_URL}/readings/subcategory/${encodeURIComponent(labelValue)}?locale=${locale}`,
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
