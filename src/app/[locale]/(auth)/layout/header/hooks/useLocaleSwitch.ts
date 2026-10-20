"use client";

import { useTransition } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useRouter, usePathname } from "@/navigation";
import {
  SupportedLocale,
  SupportedCurrency,
} from "@/app/[locale]/(public)/products/data/product";

export function useLocaleSwitch() {
  const [isPending, startTransition] = useTransition();
  const params = useParams();
  const searchParams = useSearchParams();

  const router = useRouter();
  const pathname = usePathname();

  const currentLocale = (
    (params?.locale as string) || "en"
  ).toLowerCase() as SupportedLocale;

  const currentLang = currentLocale.toUpperCase();
  const currentCurrency = (searchParams?.get("currency")?.toUpperCase() ||
    "CRC") as SupportedCurrency;

  const switchLanguage = (newLocale: string) => {
    const nextLocale = newLocale.toLowerCase() as SupportedLocale;

    if (nextLocale === currentLocale) return;

    const currentQueryParams = Object.fromEntries(
      searchParams?.entries() ?? [],
    );

    startTransition(() => {
      router.replace(
        { pathname, query: currentQueryParams },
        { locale: nextLocale },
      );
    });
  };

  const switchCurrency = (newCurrency: string) => {
    if (newCurrency === currentCurrency) return;
    const newParams = new URLSearchParams(searchParams?.toString());
    newParams.set("currency", newCurrency);
    startTransition(() => {
      router.replace(`${pathname}?${newParams.toString()}`);
    });
  };

  return {
    currentLang,
    currentCurrency,
    isPending,
    switchLanguage,
    switchCurrency,
  };
}
