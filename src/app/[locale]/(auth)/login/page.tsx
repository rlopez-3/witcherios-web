"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  loginWithEmail,
  loginWithGoogle,
  loginWithApple,
} from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [appleLoading, setAppleLoading] = useState(false);

  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "es";

  const isAnyLoading = loading || googleLoading || appleLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await loginWithEmail(email, password);
      router.push(`/${locale}`);
    } catch (err: unknown) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setError(null);
      setGoogleLoading(true);
      await loginWithGoogle();
      router.push(`/${locale}`);
    } catch (err: unknown) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    try {
      setError(null);
      setAppleLoading(true);
      await loginWithApple();
      router.push(`/${locale}`);
    } catch (err: unknown) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setAppleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-4 sm:py-6 bg-linear-to-b from-primary-50/40 via-background to-background">
      <div className="w-full max-w-md bg-surface p-6 sm:px-10 rounded-2xl border border-primary-100 shadow-xl shadow-primary-900/5 transition-all">
        {/* Encabezado con Logo y Marca */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link href={`/${locale}`} className="inline-block group">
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
            Bienvenido de nuevo
          </h1>
          <p className="text-xs sm:text-sm text-foreground/60 mt-1.5">
            Ingresa a tu cuenta para continuar con tus compras
          </p>
        </div>

        {/* Notificación de Error */}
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

        {/* Botones de Autenticación Social */}
        <div className="space-y-3">
          {/* Botón Google */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isAnyLoading}
            className="w-full py-3 px-4 border border-primary-200 bg-surface hover:bg-surface-hover active:scale-[0.99] text-foreground font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-all shadow-xs hover:shadow-md disabled:opacity-50 disabled:pointer-events-none"
          >
            {googleLoading ? (
              <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>Continuar con Google</span>
          </button>

          {/* Botón Apple */}
          <button
            type="button"
            onClick={handleAppleLogin}
            disabled={isAnyLoading}
            className="w-full py-3 px-4 border border-primary-200 bg-surface hover:bg-surface-hover active:scale-[0.99] text-foreground font-semibold rounded-xl text-sm flex items-center justify-center gap-3 transition-all shadow-xs hover:shadow-md disabled:opacity-50 disabled:pointer-events-none"
          >
            {appleLoading ? (
              <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg
                className="w-5 h-5 shrink-0 fill-current"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.09c.66-.8 1.11-1.92.99-3.04-.96.04-2.13.64-2.82 1.44-.61.71-1.14 1.86-1 2.97 1.08.08 2.17-.57 2.83-1.37z" />
              </svg>
            )}
            <span>Continuar con Apple</span>
          </button>
        </div>

        {/* Separador Visual */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-primary-100" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-wider">
            <span className="bg-surface px-3 text-foreground/40 font-medium">
              o con correo
            </span>
          </div>
        </div>

        {/* Formulario Tradicional */}
        <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-primary-900/70">
                Contraseña
              </label>
              <Link
                href={`/${locale}/forgot-password`}
                className="text-xs font-medium text-primary-700 hover:text-primary-900 transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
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
            disabled={isAnyLoading}
            className="w-full py-3.5 px-4 bg-primary-600 hover:bg-primary-700 active:scale-[0.99] text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-primary-600/20 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Iniciando sesión...</span>
              </>
            ) : (
              <span>Iniciar Sesión</span>
            )}
          </button>
        </form>

        {/* Cambio a Registro */}
        <p className="mt-6 text-center text-xs sm:text-sm text-foreground/70">
          ¿Aún no tienes cuenta?{" "}
          <Link
            href={`/${locale}/register`}
            className="font-semibold text-primary-700 hover:text-primary-900 hover:underline transition-colors"
          >
            Regístrate aquí
          </Link>
        </p>

        {/* Botón de Salida a la Tienda */}
        <div className="mt-6 pt-5 border-t border-primary-100/60 text-center">
          <Link
            href={`/${locale}`}
            className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-semibold text-foreground/70 hover:text-primary-900 bg-primary-50/50 hover:bg-primary-100/60 rounded-xl transition-all border border-primary-200/50"
          >
            Continuar sin iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  );
}
