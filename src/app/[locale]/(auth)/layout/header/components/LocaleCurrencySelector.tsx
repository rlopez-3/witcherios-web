// components/LocaleCurrencySelector.tsx
import { ChevronDown } from "@/icons/icons";

type Props = {
  currentLang: string;
  currentCurrency: string;
  isPending?: boolean;
  onSwitchLanguage: (lang: string) => void;
  onSwitchCurrency: (curr: string) => void;
};

export function LocaleCurrencySelector({
  currentLang,
  isPending = false,
  onSwitchLanguage,
}: Props) {
  return (
    <div
      className={`hidden lg:flex items-center gap-2 border-r border-primary-100 pr-3 transition-opacity duration-200 ${
        isPending ? "opacity-50 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Selector de Idioma */}
      <div className="relative group py-2">
        <button
          type="button"
          disabled={isPending}
          className="flex items-center gap-1 text-[11px] font-bold text-gray-600 uppercase tracking-widest hover:text-primary-900 transition-colors"
        >
          {currentLang} <ChevronDown className="w-3 h-3" />
        </button>
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-16 bg-surface border border-primary-100 shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex flex-col overflow-hidden">
          {["es", "en"].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onSwitchLanguage(lang)}
              className={`py-2 text-[11px] font-bold transition-colors ${
                currentLang === lang.toUpperCase()
                  ? "bg-purple-100/60 text-purple-900 font-extrabold"
                  : "text-gray-600 hover:bg-purple-50"
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
