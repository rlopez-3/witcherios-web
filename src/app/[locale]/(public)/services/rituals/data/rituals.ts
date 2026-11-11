"use cache";

import { cacheTag, cacheLife } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://witcherios-backend-production.up.railway.app/api/v1";

export async function getRituals(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-catalog-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(`${API_URL}/rituals?locale=${locale}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      console.warn(
        `[Cache Warning] Error al obtener rituales (${res.status}), usando respaldo vacío.`,
      );
      return [];
    }
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(
      "[Cache Warning] Timeout o fallo de conexión en getRituals:",
      error,
    );
    return [];
  }
}

export async function getRitualBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("rituals", `ritual-${slug}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(`${API_URL}/rituals/${slug}`, {
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.status === 404) return null;
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`[Cache Warning] Error en getRitualBySlug (${slug}):`, error);
    return null;
  }
}

export async function getRitualsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-category-${labelValue}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(
      `${API_URL}/rituals/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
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

export async function getRitualsBySubcategory(
  subcategorySlug: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-subcategory-${subcategorySlug}-${locale}`);
  cacheLife("hours");

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(
      `${API_URL}/rituals/subcategory/${encodeURIComponent(subcategorySlug)}?locale=${locale}`,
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
