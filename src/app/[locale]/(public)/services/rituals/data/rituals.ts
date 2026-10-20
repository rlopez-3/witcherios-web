"use cache";

import { cacheTag, cacheLife } from "next/cache";
import {
  Product,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getRituals(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-catalog-${locale}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/rituals?locale=${locale}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Error al obtener catálogo de rituales");
  return res.json();
}

export async function getRitualBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("rituals", `ritual-${slug}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/rituals/${slug}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al obtener ritual");
  return res.json();
}

export async function getRitualsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-category-${labelValue}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/rituals/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener rituales por categoría");
  return res.json();
}

export async function getRitualsBySubcategory(
  subcategorySlug: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("rituals", `rituals-subcategory-${subcategorySlug}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/rituals/subcategory/${encodeURIComponent(subcategorySlug)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener rituales por subcategoría");
  return res.json();
}
