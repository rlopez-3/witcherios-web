"use client";

import Link from "next/link";
import { FOOTER_DATA } from "./data/footer.data";
import Image from "next/image";

type FooterProps = {
  locale?: string;
};

export function Footer({ locale = "es" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface text-foreground/80">
      {/* Sección Principal */}
      <div className="mx-auto max-w-6xl px-4 md:px-6 pb-12 pt-6 md:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          {/* Columna 1 y 2: Logo e Info de Contacto */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative w-44 h-12 flex items-center">
              <Image
                src="/LOGO_VACIADO_SIN_FONDO.png"
                fill
                alt="Witcherios Logo"
                className="object-contain object-left"
              />
            </div>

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
                        className="hover:text-gold transition-colors"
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

          {/* Columna 2: Redes Sociales (Enlaces) */}
          <div className="space-y-3.5">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary-900">
              {FOOTER_DATA.socials.title}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {FOOTER_DATA.socials.links.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li
                    key={index}
                    className="flex items-center gap-2.5 text-foreground/70"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-primary-600" />
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold transition-colors truncate"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Columna 3: Navegación Dinámica (Explorar) */}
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
                      className="text-foreground/70 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-Footer: Copyright y Políticas Legales */}
      <div className="border-t border-border-subtle bg-surface-dark">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-foreground/60 sm:flex-row md:px-6">
          <p>
            © {currentYear} {FOOTER_DATA.brand.name}. Todos los derechos
            reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <p>
              Diseño y Desarrollo por{" "}
              <span className="font-semibold">@rlopezdev</span>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
