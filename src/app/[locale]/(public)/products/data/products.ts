"use cache";

import { cacheTag, cacheLife } from "next/cache";
import { Product, SupportedLocale } from "./product";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function getProducts(
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `products-catalog-${locale}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/products?locale=${locale}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) throw new Error("Error al obtener catálogo");
  return res.json();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  "use cache";
  cacheTag("products", `product-${slug}`);
  cacheLife("hours");

  const res = await fetch(`${API_URL}/products/${slug}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Error al obtener producto");
  return res.json();
}

export async function getProductsByCategoryLabel(
  labelValue: string,
  locale: SupportedLocale,
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `category-${labelValue}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/products/category/${encodeURIComponent(labelValue)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener categoría");
  return res.json();
}

export async function getProductsBySubcategoryLabel(
  labelValue: string,
  locale: SupportedLocale = "es",
): Promise<Product[]> {
  "use cache";
  cacheTag("products", `subcategory-${labelValue}-${locale}`);
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/products/subcategory/${encodeURIComponent(labelValue)}?locale=${locale}`,
    { headers: { "Content-Type": "application/json" } },
  );

  if (!res.ok) throw new Error("Error al obtener productos por subcategoría");
  return res.json();
}
