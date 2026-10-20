"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MenuIcon } from "@/icons/icons";
import { useHeaderScroll } from "./hooks/useHeaderScroll";
import { useLocaleSwitch } from "./hooks/useLocaleSwitch";
import { HeaderLogo } from "./components/HeaderLogo";
import { LocaleCurrencySelector } from "./components/LocaleCurrencySelector";

export default function Header() {
  const t = useTranslations("Layout");
  const isScrolled = useHeaderScroll(20);
  const {
    currentLang,
    currentCurrency,
    isPending,
    switchLanguage,
    switchCurrency,
  } = useLocaleSwitch();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 bg-surface ${
          isScrolled || searchOpen
            ? "border-b border-primary-100 shadow-xs"
            : "border-b border-transparent"
        }`}
      >
        <div className="max-w-360 mx-auto px-4 md:px-8 relative bg-surface z-20">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Menú Mobile Button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 -ml-2 text-primary-900 hover:bg-primary-50 rounded-full transition-colors"
                aria-label="Open menu"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>

            <HeaderLogo altText={t("logo")} />

            <div className="flex items-center justify-end gap-3 lg:gap-4 lg:w-1/4">
              <LocaleCurrencySelector
                currentLang={currentLang}
                currentCurrency={currentCurrency}
                isPending={isPending}
                onSwitchLanguage={switchLanguage}
                onSwitchCurrency={switchCurrency}
              />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
