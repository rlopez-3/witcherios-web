"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { useState } from "react";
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
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="hidden lg:flex h-full items-center justify-center gap-8 flex-1 relative">
      <ul className="flex h-full gap-8">
        {CATEGORIES.map((category, categoryIndex) => {
          const categoryKey =
            category.key || (category as { slug?: string }).slug || "";
          const hasSubcategories = Boolean(
            category.items && category.items.length > 0,
          );

          const categoryHref = buildUrl(locale, categoryKey);
          const columnCount = category.items?.length || 1;

          const gridColsMap: Record<number, string> = {
            1: "grid-cols-1",
            2: "grid-cols-2",
            3: "grid-cols-3",
            4: "grid-cols-4",
            5: "grid-cols-5",
          };
          const gridColsClass = gridColsMap[columnCount] || "grid-cols-5";
          const isOpen = activeDropdown === categoryKey;

          return (
            <li
              key={categoryKey || `category-${categoryIndex}`}
              className="relative h-full flex items-center"
              onMouseEnter={() =>
                hasSubcategories && setActiveDropdown(categoryKey)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={categoryHref}
                onClick={() => setActiveDropdown(null)}
                className="text-xs font-semibold tracking-wider uppercase text-foreground-muted px-2 py-2 relative overflow-hidden hover:text-gold transition-colors font-sans"
              >
                {t(`nav.${categoryKey}`)}
                <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gold -translate-x-1/2 transition-all duration-300 ease-out hover:w-full" />
              </Link>

              {/* Mega menú en tema claro con cierre automático al hacer clic */}
              {hasSubcategories && isOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 animate-in fade-in-50 zoom-in-95 duration-150">
                  <div className="bg-surface-light border border-forest-600/30 shadow-xl rounded-2xl overflow-hidden p-6 w-max max-w-[94vw] lg:max-w-[1100px]">
                    {/* Grid adaptativo con espaciado óptimo */}
                    <div
                      className={`grid ${gridColsClass} gap-x-6 gap-y-6 items-start`}
                    >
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
                          <div key={subKey} className="space-y-2 min-w-[160px]">
                            {/* Título de la subcategoría en forest-600 */}
                            <Link
                              href={subHref}
                              onClick={() => setActiveDropdown(null)}
                              className="text-xs font-bold tracking-wide uppercase text-forest-600 border-b border-forest-600/20 pb-1.5 block hover:text-gold transition-colors font-sans"
                            >
                              {t(`${categoryKey}.${subKey}.title`)}
                            </Link>

                            {/* Lista de elementos en primary-500 */}
                            {subItems.length > 0 && (
                              <ul className="space-y-1.5">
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
                                        onClick={() => setActiveDropdown(null)}
                                        className="text-xs text-primary-500 hover:text-gold hover:translate-x-1 inline-block transition-all font-sans font-medium leading-snug"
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
