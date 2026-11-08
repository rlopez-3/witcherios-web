"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { UserIcon, BagIcon } from "@/icons/icons";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/app/[locale]/(public)/checkout/hooks/useCart";
import { CartDrawer } from "@/app/[locale]/(public)/checkout/components/CartDrawer";

export function HeaderActions() {
  const { user, loading } = useAuth();
  const params = useParams();
  const locale = (params?.locale as string) || "es";
  const { totalItems, toggleCart } = useCart();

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
        <div className="hidden lg:block">
          {loading ? (
            <div className="w-9 h-9 rounded-full bg-surface-dark animate-pulse border border-border" />
          ) : user ? (
            <Link
              href={`/${locale}/profile`}
              className="flex items-center gap-2 p-1.5 rounded-full hover:bg-surface-hover transition-colors"
              aria-label="Mi Perfil"
            >
              <div className="w-8 h-8 rounded-full bg-gold text-surface-dark font-bold text-xs flex items-center justify-center shadow-xs">
                {getInitials(user.displayName, user.email)}
              </div>
            </Link>
          ) : (
            <Link
              href={`/${locale}/login`}
              className="flex items-center gap-2 p-2 text-foreground-muted hover:text-gold hover:bg-surface-hover rounded-full transition-colors"
              aria-label="Iniciar Sesión"
            >
              <UserIcon className="w-5 h-5" />
            </Link>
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
