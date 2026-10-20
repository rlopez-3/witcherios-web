"use server";

import { revalidateTag } from "next/cache";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function invalidateProductsCache() {
  await fetch(`${API_URL}/products/cache/invalidate`, {
    method: "POST",
  });
  revalidateTag("products", "max");
}
