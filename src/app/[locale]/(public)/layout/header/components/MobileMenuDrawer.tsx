"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { XIcon, ChevronRight, UserIcon, LogOutIcon } from "@/icons/icons";
import { useAuth } from "@/context/AuthContext";
import { CATEGORIES } from "../types/categories";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  currentLang: string;
  onSwitchLanguage: (lang: string) => void;
  t: (key: string) => string;
};

type NavLevel =
  | { type: "root" }
  | {
      type: "category";
      category: (typeof CATEGORIES)[number];
      categoryKey: string;
      categoryHref: string;
    }
  | {
      type: "subcategory";
      categoryKey: string;
      subCategory: unknown;
      subKey: string;
      subHref: string;
      isReadingSub: boolean;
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

function ChevronLeftIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 19l-7-7 7-7"
      />
    </svg>
  );
}

export function MobileMenuDrawer({
  isOpen,
  onClose,
  currentLang,
  onSwitchLanguage,
  t,
}: Props) {
  const { user, logout } = useAuth();
  const params = useParams();
  const locale = (params?.locale as string) || "es";

  const [stack, setStack] = useState<NavLevel[]>([{ type: "root" }]);

  const handleClose = useCallback(() => {
    setStack([{ type: "root" }]);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose, isOpen]);

  const currentLevel = stack[stack.length - 1];

  const currentCategoryLevel = stack.find(
    (s): s is NavLevel & { type: "category" } => s.type === "category",
  );
  const currentSubcategoryLevel = stack.find(
    (s): s is NavLevel & { type: "subcategory" } => s.type === "subcategory",
  );

  const headerTitle =
    currentLevel.type === "category"
      ? t(`nav.${currentLevel.categoryKey}`)
      : currentLevel.type === "subcategory"
        ? t(`${currentLevel.categoryKey}.${currentLevel.subKey}.title`)
        : null;

  return (
    <div
      className={`fixed inset-0 z-50 transition-all duration-300 lg:hidden ${
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 bg-surface-dark/80 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      />

      {/* Panel Deslizante */}
      <div
        className={`fixed inset-y-0 left-0 flex w-full max-w-xs sm:max-w-sm flex-col bg-surface shadow-2xl border-r border-border transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Drawer */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border h-16 shrink-0 bg-surface-dark">
          {stack.length > 1 ? (
            <div className="flex items-center gap-2 overflow-hidden pr-2">
              <button
                onClick={() => setStack((prev) => prev.slice(0, -1))}
                className="p-1.5 -ml-1.5 text-foreground hover:bg-surface-hover rounded-full transition-colors flex items-center justify-center shrink-0"
                aria-label="Regresar"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <span className="font-heading font-bold text-sm text-foreground truncate">
                {headerTitle}
              </span>
            </div>
          ) : (
            <Image
              src="/LOGO_SOMBRERO_SIN_FONDO.png"
              width={120}
              height={120}
              alt={t("logo")}
              className="h-auto w-auto object-contain"
            />
          )}

          <button
            onClick={handleClose}
            className="p-2 -mr-2 text-foreground-muted hover:bg-surface-hover hover:text-foreground rounded-full transition-colors shrink-0"
            aria-label="Cerrar menú"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Cuerpo con Paneles Nivel por Nivel */}
        <div className="relative flex-1 overflow-hidden">
          {/* Nivel 0: Categorías */}
          <div
            className={`absolute inset-0 overflow-y-auto px-4 py-4 scrollbar-hide transition-transform duration-300 ease-in-out ${
              stack.length === 1
                ? "translate-x-0 opacity-100 pointer-events-auto"
                : "-translate-x-full opacity-0 pointer-events-none"
            }`}
          >
            <ul className="space-y-1">
              {CATEGORIES.map((category, index) => {
                const categoryKey =
                  category.key || (category as { slug?: string }).slug || "";
                const hasSubcategories = Boolean(
                  category.items && category.items.length > 0,
                );
                const categoryHref = buildUrl(locale, categoryKey);

                if (hasSubcategories) {
                  return (
                    <li key={categoryKey || `cat-${index}`}>
                      <button
                        onClick={() =>
                          setStack([
                            ...stack,
                            {
                              type: "category",
                              category,
                              categoryKey,
                              categoryHref,
                            },
                          ])
                        }
                        className="w-full flex items-center justify-between px-4 py-3.5 text-xs font-semibold tracking-wider uppercase text-foreground hover:bg-surface-hover hover:text-gold rounded-xl transition-colors text-left"
                      >
                        <span>{t(`nav.${categoryKey}`)}</span>
                        <ChevronRight className="w-4 h-4 text-foreground-muted" />
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={categoryKey || `cat-${index}`}>
                    <Link
                      href={categoryHref}
                      onClick={handleClose}
                      className="block px-4 py-3.5 text-xs font-semibold tracking-wider uppercase text-foreground hover:bg-surface-hover hover:text-gold rounded-xl transition-colors"
                    >
                      {t(`nav.${categoryKey}`)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Nivel 1: Subcategorías */}
          {currentCategoryLevel && (
            <div
              className={`absolute inset-0 overflow-y-auto px-4 py-4 scrollbar-hide transition-transform duration-300 ease-in-out ${
                stack.length === 2
                  ? "translate-x-0 opacity-100 pointer-events-auto"
                  : stack.length > 2
                    ? "-translate-x-full opacity-0 pointer-events-none"
                    : "translate-x-full opacity-0 pointer-events-none"
              }`}
            >
              <Link
                href={currentCategoryLevel.categoryHref}
                onClick={handleClose}
                className="block px-4 py-3 text-xs font-bold tracking-wider uppercase text-gold bg-surface-dark rounded-xl hover:bg-surface-hover transition-colors mb-3 border border-border/60"
              >
                Ver todo en {t(`nav.${currentCategoryLevel.categoryKey}`)}
              </Link>

              <ul className="space-y-1">
                {currentCategoryLevel.category.items?.map(
                  (subCategory, subIdx) => {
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
                    } else if (currentCategoryLevel.categoryKey === "store") {
                      subHref = buildUrl(locale, "store", "category", subKey);
                    } else if (
                      currentCategoryLevel.categoryKey === "services"
                    ) {
                      subHref = buildUrl(locale, "services", subKey);
                    } else {
                      subHref = buildUrl(
                        locale,
                        currentCategoryLevel.categoryKey,
                        subKey,
                      );
                    }

                    const subItems =
                      typeof subCategory === "object" && subCategory.items
                        ? subCategory.items
                        : [];

                    const hasSubItems = subItems.length > 0;

                    if (hasSubItems) {
                      return (
                        <li key={subKey || `sub-${subIdx}`}>
                          <button
                            onClick={() =>
                              setStack([
                                ...stack,
                                {
                                  type: "subcategory",
                                  categoryKey: currentCategoryLevel.categoryKey,
                                  subCategory,
                                  subKey,
                                  subHref,
                                  isReadingSub,
                                },
                              ])
                            }
                            className="w-full flex items-center justify-between px-4 py-3 text-xs font-bold tracking-wider uppercase text-foreground hover:bg-surface-hover hover:text-gold rounded-xl transition-colors text-left"
                          >
                            <span>
                              {t(
                                `${currentCategoryLevel.categoryKey}.${subKey}.title`,
                              )}
                            </span>
                            <ChevronRight className="w-4 h-4 text-foreground-muted" />
                          </button>
                        </li>
                      );
                    }

                    return (
                      <li key={subKey || `sub-${subIdx}`}>
                        <Link
                          href={subHref}
                          onClick={handleClose}
                          className="block px-4 py-3 text-xs font-bold tracking-wider uppercase text-foreground hover:bg-surface-hover hover:text-gold rounded-xl transition-colors"
                        >
                          {t(
                            `${currentCategoryLevel.categoryKey}.${subKey}.title`,
                          )}
                        </Link>
                      </li>
                    );
                  },
                )}
              </ul>
            </div>
          )}

          {/* Nivel 2: Ítems */}
          {currentSubcategoryLevel && (
            <div
              className={`absolute inset-0 overflow-y-auto px-4 py-4 scrollbar-hide transition-transform duration-300 ease-in-out ${
                stack.length === 3
                  ? "translate-x-0 opacity-100 pointer-events-auto"
                  : "translate-x-full opacity-0 pointer-events-none"
              }`}
            >
              <Link
                href={currentSubcategoryLevel.subHref}
                onClick={handleClose}
                className="block px-4 py-3 text-xs font-bold tracking-wider uppercase text-gold bg-surface-dark rounded-xl hover:bg-surface-hover transition-colors mb-3 border border-border/60"
              >
                Ver todo en{" "}
                {t(
                  `${currentSubcategoryLevel.categoryKey}.${currentSubcategoryLevel.subKey}.title`,
                )}
              </Link>

              <ul className="space-y-1">
                {(
                  (
                    currentSubcategoryLevel.subCategory as {
                      items?: unknown[];
                    }
                  ).items || []
                ).map((itemSlug, itemIdx) => {
                  const itemKey =
                    typeof itemSlug === "string"
                      ? itemSlug
                      : (itemSlug as { key?: string; slug?: string }).key ||
                        (itemSlug as { slug?: string }).slug ||
                        "";

                  const itemKeyLower = itemKey.toLowerCase();
                  const isReadingItem =
                    currentSubcategoryLevel.isReadingSub ||
                    itemKeyLower === "readings" ||
                    itemKeyLower === "lecturas" ||
                    itemKeyLower === "tarot";

                  let itemHref: string;
                  if (isReadingItem) {
                    itemHref = buildUrl(locale, "services", "readings");
                  } else if (currentSubcategoryLevel.categoryKey === "store") {
                    itemHref = buildUrl(
                      locale,
                      "store",
                      "category",
                      currentSubcategoryLevel.subKey,
                      itemKey,
                    );
                  } else if (
                    currentSubcategoryLevel.categoryKey === "services"
                  ) {
                    itemHref = buildUrl(
                      locale,
                      "services",
                      currentSubcategoryLevel.subKey,
                      itemKey,
                    );
                  } else {
                    itemHref = buildUrl(
                      locale,
                      currentSubcategoryLevel.categoryKey,
                      currentSubcategoryLevel.subKey,
                      itemKey,
                    );
                  }

                  return (
                    <li key={itemKey || `item-${itemIdx}`}>
                      <Link
                        href={itemHref}
                        onClick={handleClose}
                        className="block px-4 py-2.5 text-xs font-medium text-foreground-muted hover:text-gold hover:bg-surface-hover rounded-lg transition-colors font-sans"
                      >
                        {t(
                          `${currentSubcategoryLevel.categoryKey}.${currentSubcategoryLevel.subKey}.${itemKey}`,
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Footer: Perfil y Selector Único de Idioma */}
        <div className="p-6 bg-surface-dark border-t border-border space-y-4 shrink-0">
          {user ? (
            <div className="bg-surface border border-border/80 rounded-xl p-4 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gold text-surface-dark font-bold text-sm flex items-center justify-center shrink-0">
                  {user.displayName?.[0] || user.email?.[0] || "U"}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-foreground truncate font-sans">
                    {user.displayName || "Usuario"}
                  </p>
                  <p className="text-xs text-foreground-muted truncate font-sans">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border-subtle flex items-center justify-between">
                <Link
                  href={`/${locale}/dashboard`}
                  onClick={handleClose}
                  className="text-xs font-semibold text-gold hover:underline font-sans"
                >
                  Mi Perfil
                </Link>
                <button
                  onClick={() => {
                    logout();
                    handleClose();
                  }}
                  className="text-xs font-semibold text-red-400 flex items-center gap-1 font-sans"
                >
                  <LogOutIcon className="w-3.5 h-3.5" />
                  Salir
                </button>
              </div>
            </div>
          ) : (
            <Link
              href={`/${locale}/login`}
              onClick={handleClose}
              className="w-full flex items-center justify-center gap-2 py-3 bg-primary-500 text-white font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-primary-600 transition-colors shadow-xs"
            >
              <UserIcon className="w-4 h-4" />
              Iniciar Sesión / Registrarse
            </Link>
          )}

          {/* Selector de Idioma Exclusivo */}
          <div className="bg-surface border border-border rounded-md p-1 flex">
            {["es", "en"].map((lang) => (
              <button
                key={lang}
                onClick={() => onSwitchLanguage(lang)}
                className={`flex-1 py-1.5 text-xs font-bold rounded transition-colors ${
                  currentLang.toLowerCase() === lang.toLowerCase()
                    ? "bg-surface-dark text-gold font-extrabold shadow-xs"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
