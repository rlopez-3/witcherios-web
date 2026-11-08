import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { SparkleIcon, Layers, MoonStar } from "lucide-react";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

type ServicesPageProps = {
  params: Promise<{
    locale: SupportedLocale;
  }>;
};

export default async function ServicesHero({ params }: ServicesPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-surface-dark text-foreground select-none">
      <Image
        src="/FONDO2.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        draggable={false}
        className="blur-xs object-cover object-center z-0 pointer-events-none select-none"
      />

      {/* Overlay con gradiente estandarizado */}
      <div
        className="absolute inset-0 bg-linear-to-b from-surface-dark/80 via-surface-dark/60 to-surface-dark/95 -z-10 pointer-events-none select-none"
        aria-hidden="true"
      />

      {/* PNG Izquierdo: Alineado a la altura del título en móvil y escritorio */}
      <div
        aria-hidden="true"
        className="absolute left-2 sm:left-6 md:left-10 lg:left-16 top-[38%] sm:top-1/2 -translate-y-1/2 w-32 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-60 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
      >
        <Image
          src="/tarot.png"
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
          draggable={false}
          className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
        />
      </div>

      {/* PNG Derecho: Alineado a la altura del título en móvil y escritorio */}
      <div
        aria-hidden="true"
        className="absolute right-2 sm:right-6 md:right-10 lg:right-16 top-[38%] sm:top-1/2 -translate-y-1/2 w-32 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-60 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
      >
        <Image
          src="/ritual.png"
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
          draggable={false}
          className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
        />
      </div>

      {/* Contenido Central */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center flex flex-col items-center justify-center gap-6 md:gap-8 w-full">
        <div className="space-y-3">
          <h1 className="text-foreground text-6xl sm:text-6xl md:text-7xl lg:text-8xl font-brand drop-shadow-md">
            {t("hero.title")}
          </h1>
          <p className="flex place-items-baseline justify-center gap-2.5 sm:gap-3 text-base lg:text-lg font-sans tracking-wide text-primary-900 max-w-md mx-auto drop-shadow-sm">
            <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
            <span>{t("hero.subtitle")}</span>
            <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
          </p>
        </div>

        {/* Botones: Mismas dimensiones y estructura responsive que en Hero */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4 max-w-xs sm:max-w-none mx-auto">
          <Link
            href={`/${locale}/services/readings`}
            className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 bg-surface/80 hover:bg-surface-hover backdrop-blur-md px-7 py-3.5 rounded-md text-foreground border border-border hover:border-gold/60 font-sans tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm md:text-base"
          >
            <Layers className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:rotate-12" />
            <span>{t("hero.bookReading")}</span>
          </Link>
          <Link
            href={`/${locale}/services/rituals`}
            className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 bg-surface/80 hover:bg-surface-hover backdrop-blur-md px-7 py-3.5 rounded-md text-foreground border border-border hover:border-gold/60 font-sans tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm md:text-base"
          >
            <MoonStar className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:scale-110" />
            <span>{t("hero.exploreRituals")}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
