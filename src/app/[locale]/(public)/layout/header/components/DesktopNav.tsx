"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { CATEGORIES } from "../types/categories";

type DesktopNavProps = {
  t: (key: string) => string;
};

function buildUrl(
  locale: string,
  ...segments: (string | undefined | null)[]
): string {
  const cleanSegments = segments
    .map((s) => s?.trim())
    .filter((s): s is string => Boolean(s) && s !== "undefined");
  return `/${locale}/${cleanSegments.join("/")}`;
}

export function DesktopNav({ t }: DesktopNavProps) {
  const locale = useLocale();

  return (
    <nav className="hidden lg:flex h-full items-center justify-center gap-8 flex-1">
      <ul className="flex h-full gap-8">
        {CATEGORIES.map((category, categoryIndex) => {
          const categoryKey =
            category.key || (category as { slug?: string }).slug || "";
          const hasSubcategories = Boolean(
            category.items && category.items.length > 0,
          );

          const categoryHref = buildUrl(locale, categoryKey);

          return (
            <li
              key={categoryKey || `category-${categoryIndex}`}
              className="group relative h-full flex items-center"
            >
              <Link
                href={categoryHref}
                className="text-xs font-semibold tracking-wider uppercase text-foreground-muted px-2 py-2 relative overflow-hidden group-hover:text-gold transition-colors font-sans"
              >
                {t(`nav.${categoryKey}`)}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gold -translate-x-1/2 transition-all duration-300 ease-out group-hover:w-full" />
              </Link>

              {/* Mega menú desplegable con puente de hover de 850px */}
              {hasSubcategories && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-212.5 max-w-[90vw] pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ease-in-out z-50">
                  <div className="bg-surface border border-border shadow-2xl rounded-b-xl overflow-hidden p-8 flex gap-8">
                    {/* Columnas organizadas */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-6">
                      {category.items?.map((subCategory) => {
                        const subKey =
                          typeof subCategory === "string"
                            ? subCategory
                            : subCategory.key ||
                              (subCategory as { slug?: string }).slug ||
                              "";

                        const subKeyLower = subKey.toLowerCase();
                        const isReadingSub =
                          subKeyLower === "readings" ||
                          subKeyLower === "lecturas" ||
                          subKeyLower === "tarot";

                        let subHref: string;
                        if (isReadingSub) {
                          subHref = buildUrl(locale, "services", "readings");
                        } else if (categoryKey === "store") {
                          subHref = buildUrl(
                            locale,
                            "store",
                            "category",
                            subKey,
                          );
                        } else if (categoryKey === "services") {
                          subHref = buildUrl(locale, "services", subKey);
                        } else {
                          subHref = buildUrl(locale, categoryKey, subKey);
                        }

                        const subItems =
                          typeof subCategory === "object" && subCategory.items
                            ? subCategory.items
                            : [];

                        return (
                          <div key={subKey} className="space-y-3">
                            <Link
                              href={subHref}
                              className="text-xs font-bold tracking-wider uppercase text-foreground border-b border-border-subtle pb-2 block hover:text-gold transition-colors font-sans"
                            >
                              {t(`${categoryKey}.${subKey}.title`)}
                            </Link>

                            {subItems.length > 0 && (
                              <ul className="space-y-2">
                                {subItems.map((itemSlug) => {
                                  const itemKey =
                                    typeof itemSlug === "string"
                                      ? itemSlug
                                      : (
                                          itemSlug as {
                                            key?: string;
                                            slug?: string;
                                          }
                                        ).key ||
                                        (itemSlug as { slug?: string }).slug ||
                                        "";

                                  const itemKeyLower = itemKey.toLowerCase();
                                  const isReadingItem =
                                    isReadingSub ||
                                    itemKeyLower === "readings" ||
                                    itemKeyLower === "lecturas" ||
                                    itemKeyLower === "tarot";

                                  let itemHref: string;
                                  if (isReadingItem) {
                                    itemHref = buildUrl(
                                      locale,
                                      "services",
                                      "readings",
                                    );
                                  } else if (categoryKey === "store") {
                                    itemHref = buildUrl(
                                      locale,
                                      "store",
                                      "category",
                                      subKey,
                                      itemKey,
                                    );
                                  } else if (categoryKey === "services") {
                                    itemHref = buildUrl(
                                      locale,
                                      "services",
                                      subKey,
                                      itemKey,
                                    );
                                  } else {
                                    itemHref = buildUrl(
                                      locale,
                                      categoryKey,
                                      subKey,
                                      itemKey,
                                    );
                                  }

                                  return (
                                    <li key={itemKey}>
                                      <Link
                                        href={itemHref}
                                        className="text-xs text-foreground-muted hover:text-gold hover:translate-x-1 inline-block transition-all font-sans"
                                      >
                                        {t(
                                          `${categoryKey}.${subKey}.${itemKey}`,
                                        )}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Banner lateral destacado */}
                    <div className="w-48 bg-surface-dark border border-border/60 rounded-lg p-6 flex flex-col justify-end shrink-0">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-gold mb-2 font-sans">
                        Destacado
                      </span>
                      <span className="text-base font-heading font-semibold text-foreground">
                        {t(`nav.${categoryKey}`)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
