import Image from "next/image";
import { SparkleIcon } from "lucide-react";
import type { SupportedLocale } from "@/app/[locale]/(public)/products/data/product";

type GardenPageProps = {
  params: Promise<{
    locale: SupportedLocale;
  }>;
};

export default async function GardenPage({ params }: GardenPageProps) {
  const { locale } = await params;
  const title = "Witcherios Garden";
  const subtitle = "Próximamente...";

  return (
    <div className="relative w-full min-h-screen bg-[#FDFBF7] flex flex-col overflow-hidden select-none">
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-12 relative z-10 max-w-4xl mx-auto gap-4">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-forest-600 fill-forest-600 shrink-0" />
          <h1 className="text-6xl sm:text-6xl md:text-7xl lg:text-8xl font-brand drop-shadow-md text-forest-600">
            {title}
          </h1>
          <SparkleIcon className="w-4 h-4 sm:w-5 sm:h-5 text-forest-600 fill-forest-600 shrink-0" />
        </div>
        <p className="font-sans text-xs sm:text-sm font-semibold tracking-[0.3em] text-forest-600/70 uppercase pt-2 transition-opacity duration-1000 animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
