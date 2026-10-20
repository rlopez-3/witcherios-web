"use cache";

import { cacheTag, cacheLife } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getReadings(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-catalog-${locale}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/readings?locale=${locale}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Error al obtener catálogo de lecturas");
  return res.json();
}

export async function getReadingBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("readings", `reading-${slug}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/readings/${slug}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al obtener lectura");
  return res.json();
}

export async function getReadingsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-category-${labelValue}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/readings/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener lecturas por categoría");
  return res.json();
}

export async function getReadingsBySubcategoryLabel(
  labelValue: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("readings", `readings-subcategory-${labelValue}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/readings/subcategory/${encodeURIComponent(labelValue)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener lecturas por subcategoría");
  return res.json();
}
