import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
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
        src="/HERO.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        draggable={false}
        className="object-cover object-center z-0 pointer-events-none select-none blur-xs"
      />
      <div
        className="absolute inset-0 bg-linear-to-b from-surface-dark/80 via-surface-dark/60 to-surface-dark/95 -z-10 pointer-events-none select-none"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="absolute left-2 sm:left-6 md:left-10 lg:left-16 top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-40 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
      >
        <Image
          src="/png-left.png"
          alt=""
          fill
          sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
          draggable={false}
          className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute right-2 sm:right-6 md:right-10 lg:right-16 top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-40 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
      >
        <Image
          src="/png-right.png"
          alt=""
          fill
          sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
          draggable={false}
          className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center flex flex-col items-center justify-center gap-6 md:gap-8">
        <div className="space-y-3">
          <h1 className="text-foreground text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-brand drop-shadow-md">
            {t("hero.title")}
          </h1>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg font-sans tracking-wide text-foreground-muted max-w-md mx-auto drop-shadow-sm">
            {t("hero.subtitle")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4">
          <Link
            href={`/${locale}/services/readings`}
            className="w-full sm:w-auto bg-surface/60 hover:bg-surface-hover px-7 py-3.5 rounded-md text-foreground border border-border font-heading tracking-wide transition-all duration-300 hover:border-primary-500 hover:-translate-y-0.5 text-center text-sm md:text-base"
          >
            {t("hero.bookReading")}
          </Link>
          <Link
            href={`/${locale}/services/rituals`}
            className="w-full sm:w-auto bg-surface/60 hover:bg-surface-hover px-7 py-3.5 rounded-md text-foreground border border-border font-heading tracking-wide transition-all duration-300 hover:border-primary-500 hover:-translate-y-0.5 text-center text-sm md:text-base"
          >
            {t("hero.exploreRituals")}
          </Link>
        </div>
      </div>
    </section>
  );
}
