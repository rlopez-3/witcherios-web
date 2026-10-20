"use client";

import { useState } from "react";
import { sendResetPasswordLink } from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const params = useParams();
  const locale = (params?.locale as string) || "es";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      await sendResetPasswordLink(email);
      setMessage(
        "Te hemos enviado un correo con las instrucciones para restablecer tu contraseña.",
      );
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
        <div className="flex flex-col text-center mb-6">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/60 hover:text-primary-900 mb-4 transition-colors"
          >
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Volver al inicio de sesión
          </Link>

          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-primary-900 tracking-tight">
            ¿Olvidaste tu contraseña?
          </h1>
          <p className="text-xs sm:text-sm text-foreground/60 mt-1.5">
            Ingresa tu correo registrado y te enviaremos un enlace de
            recuperación.
          </p>
        </div>

        {/* Mensaje de Éxito */}
        {message && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5">
            <svg
              className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{message}</span>
          </div>
        )}

        {/* Mensaje de Error */}
        {error && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-red-700 bg-red-50/80 border border-red-200/80 rounded-xl flex items-start gap-2.5">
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

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 bg-primary-600 hover:bg-primary-700 active:scale-[0.99] text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-primary-600/20 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Enviando enlace...</span>
              </>
            ) : (
              <span>Enviar Enlace</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
