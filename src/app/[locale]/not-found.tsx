"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { SparkleIcon, Home } from "lucide-react";

export default function NotFound() {
  const params = useParams();
  const locale = (params?.locale as string) || "es";

  return (
    <div className="relative w-full min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center text-center px-6 py-16 font-sans text-primary-500">
      <div className="max-w-md mx-auto space-y-6">
        {/* Decoración superior con Sparkles */}
        <div className="flex items-center justify-center gap-2.5">
          <SparkleIcon className="w-4 h-4 text-forest-600 fill-forest-600 shrink-0" />
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-forest-600/70 font-heading">
            Error 404
          </span>
          <SparkleIcon className="w-4 h-4 text-forest-600 fill-forest-600 shrink-0" />
        </div>

        {/* Título Principal */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-forest-600 tracking-wide">
          Página no encontrada
        </h1>

        {/* Mensaje descriptivo amigable */}
        <p className="text-xs sm:text-sm text-primary-500 font-medium leading-relaxed">
          Lo sentimos, la página que buscas no está disponible en este momento.
        </p>

        {/* Botón de Retorno al Inicio */}
        <div className="pt-4">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
          >
            <Home className="w-4 h-4 text-gold" />
            <span>Volver al Inicio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
