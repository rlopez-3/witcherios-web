import { ChevronDown } from "@/icons/icons";

type Props = {
  currentLang: string;
  isPending?: boolean;
  onSwitchLanguage: (lang: string) => void;
};

export function LanguageSelector({
  currentLang,
  isPending = false,
  onSwitchLanguage,
}: Props) {
  return (
    <div
      className={`hidden lg:flex items-center gap-2 border-r border-border/50 pr-3 transition-opacity duration-200 ${
        isPending ? "opacity-50 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative group py-2">
        <button
          type="button"
          disabled={isPending}
          className="flex items-center gap-1 text-xs font-bold text-foreground-muted uppercase tracking-widest hover:text-gold transition-colors focus:outline-none"
        >
          <span>{currentLang}</span>
          <ChevronDown className="w-3 h-3 text-foreground-muted group-hover:text-gold transition-colors" />
        </button>

        {/* Dropdown de Idiomas */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-16 bg-surface border border-border shadow-xl rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 flex flex-col overflow-hidden">
          {["es", "en"].map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => onSwitchLanguage(lang)}
              className={`py-2 text-xs font-bold transition-colors ${
                currentLang === lang.toUpperCase()
                  ? "bg-surface-dark text-gold font-extrabold"
                  : "text-foreground-muted hover:bg-surface-hover hover:text-foreground"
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
