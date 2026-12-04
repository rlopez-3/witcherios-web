"use server";

import { revalidateTag } from "next/cache";

export async function revalidateProductsUseCache(secret: string) {
  const expectedSecret = process.env.CACHE_REVALIDATE_SECRET;

  if (
    !expectedSecret ||
    typeof secret !== "string" ||
    secret !== expectedSecret
  ) {
    throw new Error("Operación no autorizada");
  }

  revalidateTag("products", "max");

  return {
    ok: true,
    revalidatedAt: new Date().toISOString(),
  };
}
