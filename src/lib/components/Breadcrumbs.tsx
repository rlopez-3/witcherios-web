"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  LocalizedString,
  SupportedLocale,
} from "@/app/[locale]/(public)/products/data/product";

type BreadcrumbProductInfo = {
  category: string;
  categoryLabel?: LocalizedString | string;
  subcategory?: string;
  subcategoryLabel?: LocalizedString | string;
  name: LocalizedString | string;
};

type BreadcrumbsProps = {
  product?: BreadcrumbProductInfo;
  locale?: SupportedLocale;
  className?: string;
};

function resolveLocalizedText(
  value: LocalizedString | string | undefined,
  locale: SupportedLocale = "es",
): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.es || "";
}

export function Breadcrumbs({
  product,
  locale = "es",
  className = "",
}: BreadcrumbsProps) {
  const tLayout = useTranslations("Layout");
  const tHome = useTranslations("Home");
  const pathname = usePathname();

  const breadcrumbs: { label: string; href?: string }[] = [
    {
      label: tHome("hero.title") || "Inicio",
      href: "/",
    },
  ];

  // CASO 1: Página de detalle de producto
  if (product) {
    // 1. Añadimos siempre "Tienda" después de Inicio
    breadcrumbs.push({
      label: tLayout("nav.store") || "Tienda",
      href: "/store",
    });

    // 2. Nivel Categoría
    const categoryLabel =
      resolveLocalizedText(product.categoryLabel, locale) ||
      tLayout(`store.${product.category}.title`) ||
      product.category;

    breadcrumbs.push({
      label: categoryLabel,
      href: `/store/category/${product.category}`,
    });

    // 3. Nivel Subcategoría (si existe)
    if (product.subcategory) {
      const subcategoryLabel =
        resolveLocalizedText(product.subcategoryLabel, locale) ||
        tLayout(`store.${product.category}.${product.subcategory}`) ||
        product.subcategory;

      breadcrumbs.push({
        label: subcategoryLabel,
        href: `/store/category/${product.category}/${product.subcategory}`,
      });
    }

    // 4. Nombre de Producto
    const productName = resolveLocalizedText(product.name, locale);
    if (productName) {
      breadcrumbs.push({
        label: productName,
      });
    }
  }
  // CASO 2: Inferir de la URL cuando no hay producto explicito
  else {
    const rawSegments = pathname.split("/").filter(Boolean);
    const isLocalePrefix = rawSegments[0]?.length === 2;
    const segments = isLocalePrefix ? rawSegments.slice(1) : rawSegments;

    if (segments.length > 0) {
      const rootSection = segments[0];

      breadcrumbs.push({
        label: tLayout(`nav.${rootSection}`) || rootSection,
        href: `/${rootSection}`,
      });

      if (segments[1] === "category" && segments[2]) {
        const categoryKey = segments[2];
        breadcrumbs.push({
          label: tLayout(`store.${categoryKey}.title`) || categoryKey,
          href: `/${rootSection}/category/${categoryKey}`,
        });

        if (segments[3]) {
          const subCategoryKey = segments[3];
          breadcrumbs.push({
            label:
              tLayout(`store.${categoryKey}.${subCategoryKey}`) ||
              subCategoryKey,
            href: `/${rootSection}/category/${categoryKey}/${subCategoryKey}`,
          });
        }
      }
    }
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center py-4 text-xs font-medium text-gray-500 ${className}`}
    >
      <ol className="inline-flex items-center space-x-1 md:space-x-2 flex-wrap">
        {breadcrumbs.map((item, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <li
              key={`${item.href || item.label}-${index}`}
              className="inline-flex items-center capitalize"
            >
              {index > 0 && (
                <ChevronRight className="w-3.5 h-3.5 mx-1 text-gray-400 shrink-0" />
              )}

              {isLast || !item.href ? (
                <span className="text-primary-900 font-semibold truncate max-w-50 sm:max-w-xs">
                  {index === 0 ? (
                    <span className="flex items-center gap-1 normal-case">
                      <Home className="w-3.5 h-3.5" />
                      <span>{item.label}</span>
                    </span>
                  ) : (
                    item.label
                  )}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-primary-600 transition-colors flex items-center gap-1"
                >
                  {index === 0 && <Home className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
