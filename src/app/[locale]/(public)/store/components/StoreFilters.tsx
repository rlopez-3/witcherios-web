"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  SubcategoryOption,
  SupportedCurrency,
  SupportedLocale,
} from "../../products/data/product";

export type FilterState = {
  search: string;
  categories: string[];
  onlyInStock: boolean;
  onlyOnSale: boolean;
  badge: string;
  sortBy: "default" | "price-asc" | "price-desc" | "name-asc" | "name-desc";
};

export const INITIAL_FILTERS: FilterState = {
  search: "",
  categories: [],
  onlyInStock: false,
  onlyOnSale: false,
  badge: "",
  sortBy: "default",
};

type StoreFiltersProps = {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  currency: SupportedCurrency;
  locale: SupportedLocale;
  subcategories: SubcategoryOption[];
};

export default function StoreFilters({
  filters,
  onChange,
  locale,
  subcategories,
}: StoreFiltersProps) {
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const tLayout = useTranslations("Layout");
  const tProduct = useTranslations("Product");
  const tStore = useTranslations("Store");

  const handleCategoryToggle = (categoryKey: string) => {
    const updated = filters.categories.includes(categoryKey)
      ? filters.categories.filter((c) => c !== categoryKey)
      : [...filters.categories, categoryKey];

    onChange({ ...filters, categories: updated });
  };

  const handleReset = () => {
    onChange(INITIAL_FILTERS);
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.categories.length > 0 ||
    filters.onlyInStock ||
    filters.onlyOnSale ||
    filters.badge !== "" ||
    filters.sortBy !== "default";

  return (
    <aside className="w-full lg:w-64 shrink-0 font-sans">
      {/* Botón Móvil */}
      <div className="lg:hidden mb-4">
        <button
          type="button"
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          className="w-full py-3 px-4 bg-primary-500 text-white font-semibold rounded-md flex items-center justify-between shadow-xs"
        >
          <span>{tStore("filterAndSort")}</span>
          <span className="text-xs">
            {isOpenMobile ? `▲ ${tStore("hide")}` : `▼ ${tStore("show")}`}
          </span>
        </button>
      </div>

      {/* Panel de Filtros */}
      <div
        className={`${
          isOpenMobile ? "block" : "hidden"
        } lg:block bg-surface border border-border rounded-xl p-6 shadow-sm space-y-6`}
      >
        {/* Encabezado */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <h3 className="font-heading font-bold text-base text-foreground uppercase tracking-wide">
            {tLayout("filters")}
          </h3>
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="text-xs text-gold hover:underline font-medium transition-colors"
            >
              {tStore("clearAll")}
            </button>
          )}
        </div>

        {/* Búsqueda por Nombre */}
        <div>
          <label className="block text-xs font-semibold uppercase text-foreground-muted mb-2">
            {tStore("search")}
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder={tLayout("searchPlaceholder")}
            className="w-full text-xs px-3 py-2 bg-surface-dark border border-border text-foreground rounded-md focus:outline-none focus:border-primary-500 placeholder:text-foreground-muted/50"
          />
        </div>

        {/* Ordenamiento */}
        <div>
          <label className="block text-xs font-semibold uppercase text-foreground-muted mb-2">
            {tStore("sortBy")}
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              onChange({
                ...filters,
                sortBy: e.target.value as FilterState["sortBy"],
              })
            }
            className="w-full text-xs px-3 py-2 bg-surface-dark border border-border text-foreground rounded-md focus:outline-none focus:border-primary-500"
          >
            <option value="default">{tStore("sortOptions.default")}</option>
            <option value="price-asc">{tStore("sortOptions.priceAsc")}</option>
            <option value="price-desc">
              {tStore("sortOptions.priceDesc")}
            </option>
            <option value="name-asc">{tStore("sortOptions.nameAsc")}</option>
            <option value="name-desc">{tStore("sortOptions.nameDesc")}</option>
          </select>
        </div>

        {/* Subcategorías dinámicas con indicador visual de scroll */}
        {subcategories.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-xs font-semibold uppercase text-foreground-muted">
                {tStore("subcategories")}
              </label>
            </div>

            <div className="relative">
              {/* Contenedor scrolleable con estilo visual de scroll */}
              <div className="space-y-2 max-h-52 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-forest-600/30 scrollbar-track-transparent border-y border-border-subtle py-2">
                {subcategories.map((subcat) => {
                  const isChecked = filters.categories.includes(subcat.key);
                  const displayLabel =
                    subcat.label[locale] || subcat.label.es || subcat.key;

                  return (
                    <label
                      key={subcat.key}
                      className="flex items-center gap-3 text-xs text-foreground-muted cursor-pointer hover:text-foreground transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleCategoryToggle(subcat.key)}
                        className="w-4 h-4 rounded border-border bg-surface-dark accent-primary-500 shrink-0"
                      />
                      <span className="truncate">{displayLabel}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Etiquetas / Badges */}
        <div>
          <label className="block text-xs font-semibold uppercase text-foreground-muted mb-2">
            {tStore("highlights")}
          </label>
          <select
            value={filters.badge}
            onChange={(e) => onChange({ ...filters, badge: e.target.value })}
            className="w-full text-xs px-3 py-2 bg-surface-dark border border-border text-foreground rounded-md focus:outline-none focus:border-primary-500"
          >
            <option value="">{tStore("allBadges")}</option>
            <option value="new">{tProduct("new")}</option>
            <option value="sale">{tProduct("sale")}</option>
            <option value="featured">{tStore("featured")}</option>
          </select>
        </div>

        {/* Filtros Rápido */}
        <div className="border-t border-border-subtle pt-4 space-y-2">
          <label className="flex items-center gap-3 text-xs text-foreground-muted cursor-pointer hover:text-foreground transition-colors">
            <input
              type="checkbox"
              checked={filters.onlyInStock}
              onChange={(e) =>
                onChange({ ...filters, onlyInStock: e.target.checked })
              }
              className="w-4 h-4 rounded border-border bg-surface-dark accent-primary-500"
            />
            <span>{tStore("onlyInStock")}</span>
          </label>

          <label className="flex items-center gap-3 text-xs text-foreground-muted cursor-pointer hover:text-foreground transition-colors">
            <input
              type="checkbox"
              checked={filters.onlyOnSale}
              onChange={(e) =>
                onChange({ ...filters, onlyOnSale: e.target.checked })
              }
              className="w-4 h-4 rounded border-border bg-surface-dark accent-primary-500"
            />
            <span>{tStore("onlyOnSale")}</span>
          </label>
        </div>
      </div>
    </aside>
  );
}
