"use client";

import { useTransition } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useRouter, usePathname } from "@/navigation";
import { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

export function useLocaleSwitch() {
  const [isPending, startTransition] = useTransition();
  const params = useParams();
  const searchParams = useSearchParams();

  const router = useRouter();
  const pathname = usePathname();

  // Leemos el idioma activo del segmento [locale]
  const currentLocale = (
    (params?.locale as string) || "es"
  ).toLowerCase() as SupportedLocale;

  const currentLang = currentLocale.toUpperCase();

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

  return {
    currentLang,
    isPending,
    switchLanguage,
  };
}
