"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { UserIcon, BagIcon, ChevronDown, LogOutIcon } from "@/icons/icons";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/app/[locale]/(public)/checkout/hooks/useCart";
import { CartDrawer } from "@/app/[locale]/(public)/checkout/components/CartDrawer";

export function HeaderActions() {
  const { user, logout, loading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const locale = (params?.locale as string) || "es";
  const { totalItems, toggleCart } = useCart();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name?: string | null, email?: string | null) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return email ? email[0].toUpperCase() : "U";
  };

  return (
    <div className="flex items-center justify-end gap-3 lg:gap-4">
      <div className="flex items-center gap-1 lg:gap-1">
        {/* Menú de Usuario Desktop */}
        <div
          ref={menuRef}
          className="relative hidden lg:block"
          onMouseEnter={() => setIsMenuOpen(true)}
          onMouseLeave={() => setIsMenuOpen(false)}
        >
          {loading ? (
            <div className="w-9 h-9 rounded-full bg-surface-dark animate-pulse border border-border" />
          ) : user ? (
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex items-center gap-2 p-1.5 rounded-full hover:bg-surface-hover transition-colors focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label="Menú de usuario"
            >
              <div className="w-8 h-8 rounded-full bg-gold text-surface-dark font-bold text-xs flex items-center justify-center shadow-xs">
                {getInitials(user.displayName, user.email)}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-foreground-muted" />
            </button>
          ) : (
            <Link
              href={`/${locale}/login`}
              className="flex items-center gap-2 p-2 text-foreground-muted hover:text-gold hover:bg-surface-hover rounded-full transition-colors"
              aria-label="Iniciar Sesión"
            >
              <UserIcon className="w-5 h-5" />
            </Link>
          )}

          {/* Dropdown del Perfil */}
          {user && (
            <div
              className={`absolute right-0 top-full pt-2 w-64 transition-all duration-200 z-50 ${
                isMenuOpen
                  ? "opacity-100 visible translate-y-0"
                  : "opacity-0 invisible -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-surface border border-border shadow-2xl rounded-xl p-4 overflow-hidden">
                <div className="pb-3 mb-3 border-b border-border-subtle">
                  <p className="text-xs text-foreground-muted font-medium font-sans">
                    Sesión iniciada como
                  </p>
                  <p className="text-sm font-bold text-foreground truncate font-sans">
                    {user.displayName || "Usuario"}
                  </p>
                  <p className="text-xs text-foreground-muted truncate font-sans">
                    {user.email}
                  </p>
                </div>

                <div className="space-y-1 mb-3">
                  <Link
                    href={`/${locale}/dashboard`}
                    className="block px-3 py-2 text-xs font-semibold text-foreground hover:bg-surface-hover hover:text-gold rounded-lg transition-colors font-sans"
                  >
                    Mi Cuenta / Pedidos
                  </Link>
                </div>

                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-950/40 rounded-lg transition-colors font-sans"
                >
                  <LogOutIcon className="w-4 h-4" />
                  Cerrar Sesión
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Carrito */}
        <button
          onClick={toggleCart}
          className="relative p-2 text-foreground-muted hover:text-gold hover:bg-surface-hover rounded-full transition-colors"
          aria-label="Ver Carrito"
        >
          <BagIcon className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-surface-dark shadow-xs">
              {totalItems}
            </span>
          )}
        </button>

        <CartDrawer />
      </div>
    </div>
  );
}
