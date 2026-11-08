"use client";

import { usePathname, useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = (params?.locale as string) || "es";

  const toggleLanguage = () => {
    const nextLocale = currentLocale === "es" ? "en" : "es";

    const newPathname = pathname.replace(`/${currentLocale}`, `/${nextLocale}`);

    router.push(newPathname);
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface/80 hover:bg-surface-hover backdrop-blur-md border border-border hover:border-gold/60 text-foreground text-xs font-heading tracking-wider transition-all shadow-md group cursor-pointer"
      aria-label="Cambiar idioma"
    >
      <Globe className="w-4 h-4 text-gold transition-transform duration-300 group-hover:rotate-45" />
      <span className="uppercase font-bold">
        {currentLocale === "es" ? "En" : "Es"}
      </span>
    </button>
  );
}
