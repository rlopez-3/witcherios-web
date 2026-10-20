"use client";

import Link from "next/link";
import { Send } from "lucide-react";
import { FOOTER_DATA } from "./data/footer.data";

type FooterProps = {
  locale?: string;
};

export function Footer({ locale = "es" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Lógica para suscribir usuario
  };

  return (
    <footer className="w-full border-t border-primary-100 bg-surface text-foreground/80">
      {/* Sección Principal */}
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          {/* Columna 1: Marca & Descripción (ocupa 2 cols en desktop) */}
          <div className="space-y-4 lg:col-span-2">
            <Link
              href={`/${locale}`}
              className="font-heading text-2xl font-bold tracking-tight text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-sm"
            >
              {FOOTER_DATA.brand.name}
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-foreground/60">
              {FOOTER_DATA.brand.tagline}
            </p>

            {/* Información de Contacto Directa */}
            <ul className="space-y-2.5 pt-2 text-xs sm:text-sm">
              {FOOTER_DATA.contact.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={index}
                    className="flex items-center gap-2.5 text-foreground/70"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary-600" />
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary-900 transition-colors"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Columnas de Navegación Dinámica */}
          {FOOTER_DATA.sections.map((section, idx) => (
            <div key={idx} className="space-y-3.5">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-900">
                {section.title}
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link
                      href={`/${locale}${link.href}`}
                      className="text-foreground/70 hover:text-primary-900 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Columna 4: Suscripción a Newsletter */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-900">
              Boletín Holístico
            </h3>
            <p className="text-xs text-foreground/60 leading-relaxed">
              Recibe eventos exclusivos, fases lunares y descuentos en tu
              correo.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="w-full rounded-full border border-primary-200 bg-background px-4 py-2 text-xs text-primary-900 placeholder:text-foreground/40 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  aria-label="Suscribirse al boletín"
                  className="absolute right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary-900 text-surface transition-colors hover:bg-primary-800"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {/* Redes Sociales */}
            <div className="pt-2">
              <div className="flex items-center gap-2">
                {FOOTER_DATA.socials.map((social, sIdx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={sIdx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-primary-200 text-primary-900 transition-all hover:border-primary-400 hover:bg-primary-50"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Footer: Copyright y Políticas Legales */}
      <div className="border-t border-primary-100 bg-primary-50/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-foreground/60 sm:flex-row md:px-6">
          <p>
            © {currentYear} {FOOTER_DATA.brand.name}. Todos los derechos
            reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {FOOTER_DATA.legal.map((item, index) => (
              <Link
                key={index}
                href={`/${locale}${item.href}`}
                className="hover:text-primary-900 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
