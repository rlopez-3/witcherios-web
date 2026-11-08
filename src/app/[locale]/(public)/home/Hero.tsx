import {
  SparkleIcon,
  ShoppingBag,
  Flame,
  GalleryHorizontalEnd,
  Layers,
  MoonStar,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  bookButtonText?: string;
  shopButtonText?: string;
  ritualButtonText?: string;
  leftPngSrc?: string;
  rightPngSrc?: string;
}

export default function Hero({
  title = "Witcherios",
  subtitle = "",
  description = "",
  bookButtonText = "Agendar lectura o ritual",
  shopButtonText = "Ver productos",
  ritualButtonText = "Explorar rituales",
  leftPngSrc = "/png-left.png",
  rightPngSrc = "/png-right.png",
}: HeroProps) {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-surface-dark text-foreground select-none">
      <Image
        src="/HERO8.jpg"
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

      {leftPngSrc && (
        <div
          aria-hidden="true"
          className="absolute left-2 sm:left-6 md:left-10 lg:left-16 top-[28%] sm:top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-50 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
        >
          <Image
            src={leftPngSrc}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
            draggable={false}
            className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
          />
        </div>
      )}

      {rightPngSrc && (
        <div
          aria-hidden="true"
          className="absolute right-2 sm:right-6 md:right-10 lg:right-16 top-[28%] sm:top-1/2 -translate-y-1/2 w-20 sm:w-32 md:w-48 lg:w-64 aspect-square pointer-events-none select-none opacity-50 sm:opacity-75 lg:opacity-90 transition-all duration-300 z-0"
        >
          <Image
            src={rightPngSrc}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 640px) 80px, (max-width: 1024px) 192px, 256px"
            draggable={false}
            className="object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] pointer-events-none select-none"
          />
        </div>
      )}

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center flex flex-col items-center justify-center gap-6 md:gap-8">
        <div className="space-y-3">
          <h1 className="text-foreground text-6xl sm:text-6xl md:text-7xl lg:text-8xl font-brand drop-shadow-md">
            {title}
          </h1>
          {subtitle && (
            <p className="flex place-items-baseline justify-center gap-2.5 sm:gap-3 text-base lg:text-lg font-sans tracking-wide text-primary-900 max-w-md mx-auto drop-shadow-sm">
              <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
              <span>{subtitle}</span>

              <SparkleIcon className="w-3.5 h-3.5 text-white fill-white shrink-0" />
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4">
          <Link
            href="/store"
            className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-500 text-foreground px-8 py-3.5 rounded-md font-sans tracking-wide shadow-lg shadow-surface-dark/60 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm md:text-base border border-gold/40 hover:border-gold"
          >
            <ShoppingBag className="w-4 h-4 text-gold transition-transform duration-300 group-hover:scale-110" />
            <span>{shopButtonText}</span>
          </Link>
          <Link
            href="/services/tarot"
            className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 bg-surface/80 hover:bg-surface-hover backdrop-blur-md px-7 py-3.5 rounded-md text-foreground border border-border hover:border-gold/60 font-sans tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm md:text-base"
          >
            <Layers className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:rotate-12" />
            <span>{bookButtonText}</span>
          </Link>
          <Link
            href="/services/rituals"
            className="group relative w-full sm:w-auto flex items-center justify-center gap-2.5 bg-surface/80 hover:bg-surface-hover backdrop-blur-md px-7 py-3.5 rounded-md text-foreground border border-border hover:border-gold/60 font-sans tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 text-sm md:text-base"
          >
            <MoonStar className="w-4 h-4 text-lavender transition-transform duration-300 group-hover:scale-110" />
            <span>{ritualButtonText}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
