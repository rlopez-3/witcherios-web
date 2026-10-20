"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { registerWithEmail } from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "es";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await registerWithEmail(email, password, name);
      router.push(`/${locale}`);
    } catch (err: unknown) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8 sm:py-12 bg-linear-to-b from-primary-50/40 via-background to-background">
      <div className="w-full max-w-md bg-surface p-6 sm:p-10 rounded-2xl border border-primary-100 shadow-xl shadow-primary-900/5 transition-all">
        {/* Encabezado con Logo y Marca */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link href={`/${locale}`} className="mb-4 inline-block group">
            <Image
              src="/LOGO_SOMBRERO_SIN_FONDO.png"
              width={128}
              height={128}
              alt="Logo"
              className="h-48 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-primary-900 tracking-tight">
            Crea tu cuenta
          </h1>
          <p className="text-xs sm:text-sm text-foreground/60 mt-1.5">
            Únete para gestionar tus compras y reservas en Witcherios
          </p>
        </div>

        {error && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-red-700 bg-red-50/80 border border-red-200/80 rounded-xl flex items-start gap-2.5 animate-fadeIn">
            <svg
              className="w-4 h-4 text-red-500 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-primary-900/70">
              Nombre Completo
            </label>
            <input
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Juan Pérez"
              className="w-full px-4 py-3 bg-surface border border-primary-200 rounded-xl text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all shadow-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-primary-900/70">
              Correo Electrónico
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="w-full px-4 py-3 bg-surface border border-primary-200 rounded-xl text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all shadow-xs"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-primary-900/70">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 6 caracteres"
                className="w-full px-4 py-3 pr-11 bg-surface border border-primary-200 rounded-xl text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all shadow-xs"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70 transition-colors p-1"
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showPassword ? (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.018 10.018 0 013.68-.763c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-4.692-4.692a3 3 0 00-4.243-4.243"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3l18 18"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-primary-600 hover:bg-primary-700 active:scale-[0.99] text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-primary-600/20 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Creando cuenta...</span>
              </>
            ) : (
              <span>Registrarme</span>
            )}
          </button>
        </form>

        {/* Cambio a Login */}
        <p className="mt-6 text-center text-xs sm:text-sm text-foreground/70">
          ¿Ya tienes una cuenta?{" "}
          <Link
            href={`/${locale}/login`}
            className="font-semibold text-primary-700 hover:text-primary-900 hover:underline transition-colors"
          >
            Inicia sesión
          </Link>
        </p>

        {/* Botón de Salida a la Tienda */}
        <div className="mt-6 pt-5 border-t border-primary-100/60 text-center">
          <Link
            href={`/${locale}`}
            className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-semibold text-foreground/70 hover:text-primary-900 bg-primary-50/50 hover:bg-primary-100/60 rounded-xl transition-all border border-primary-200/50"
          >
            Continuar sin registrarse
          </Link>
        </div>
      </div>
    </div>
  );
}
