"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MenuIcon } from "@/icons/icons";
import { useHeaderScroll } from "./hooks/useHeaderScroll";
import { useLocaleSwitch } from "./hooks/useLocaleSwitch";
import { HeaderLogo } from "./components/HeaderLogo";
import { DesktopNav } from "./components/DesktopNav";
import { LanguageSelector } from "./components/LanguageSelector";
import { HeaderActions } from "./components/HeaderActions";
import { MobileMenuDrawer } from "./components/MobileMenuDrawer";

export default function Header() {
  const t = useTranslations("Layout");
  const isScrolled = useHeaderScroll(20);
  const { currentLang, isPending, switchLanguage } = useLocaleSwitch();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 bg-surface-dark text-foreground ${
          isScrolled || searchOpen
            ? "border-b border-border shadow-xl bg-surface-dark/95 backdrop-blur-md"
            : "border-b border-border-subtle"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Menú Mobile Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 -ml-2 text-foreground hover:bg-surface-hover hover:text-gold rounded-full transition-colors"
                aria-label="Abrir menú"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>

            <HeaderLogo altText={t("logo")} />
            <DesktopNav t={t} />

            <div className="flex items-center justify-end gap-3 lg:gap-4 lg:w-1/4">
              <LanguageSelector
                currentLang={currentLang}
                isPending={isPending}
                onSwitchLanguage={switchLanguage}
              />
              <HeaderActions />
            </div>
          </div>
        </div>
      </header>

      {/* Drawer Móvil */}
      <MobileMenuDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentLang={currentLang}
        onSwitchLanguage={switchLanguage}
        t={t}
      />
    </>
  );
}
