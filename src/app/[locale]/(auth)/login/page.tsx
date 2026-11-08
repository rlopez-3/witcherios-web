"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { loginWithEmail, loginWithGoogle } from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import Link from "next/link";
import Image from "next/image";
import { SparkleIcon, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function LoginPage() {
  const t = useTranslations("Auth.login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as string) || "es";

  const isAnyLoading = loading || googleLoading;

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

  /** const handleGoogleLogin = async () => {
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
  }; */

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 bg-surface-dark overflow-hidden select-none">
      <div className="absolute top-6 right-6 z-20">
        <LanguageSwitcher />
      </div>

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

      <div
        className="absolute inset-0 bg-linear-to-b from-surface-dark/80 via-surface-dark/60 to-surface-dark/95 z-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md bg-surface/90 backdrop-blur-xl p-8 sm:p-10 rounded-2xl border border-border shadow-2xl shadow-surface-dark/90 transition-all">
        <div className="flex flex-col items-center text-center mb-8">
          <Link href={`/${locale}`} className="inline-block group mb-2">
            <Image
              src="/LOGO_SOMBRERO_SIN_FONDO.png"
              width={110}
              height={110}
              alt="Witcherios Logo"
              className="h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
              priority
            />
          </Link>
          <h1 className="text-3xl font-heading font-bold text-foreground tracking-wider">
            {t("title")}
          </h1>
          <p className="flex items-center justify-center gap-2 text-xs sm:text-sm text-foreground-muted mt-2">
            <SparkleIcon className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>{t("subtitle")}</span>
            <SparkleIcon className="w-3.5 h-3.5 text-gold shrink-0" />
          </p>
        </div>

        {error && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-rose-200 bg-rose-950/60 border border-rose-800/60 rounded-xl flex items-start gap-2.5">
            <span>{error}</span>
          </div>
        )}

        {/* <div className="space-y-3 mb-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isAnyLoading}
            className="w-full py-3 px-4 border border-border bg-surface-dark/40 hover:bg-surface-hover active:scale-[0.99] text-foreground font-heading tracking-wide rounded-xl text-sm flex items-center justify-center gap-3 transition-all shadow-md hover:border-gold/50 disabled:opacity-50 disabled:pointer-events-none"
          >
            {googleLoading ? (
              <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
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
            <span className="font-sans">{t("google")}</span>
          </button>
        </div> 

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest">
            <span className="bg-surface px-3 text-foreground-muted font-sans">
              {t("orEmail")}
            </span>
          </div>
        </div> */}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-sans uppercase tracking-wider text-gold">
              {t("email")}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                className="w-full pl-10 pr-4 py-3 bg-surface-dark/60 border border-border rounded-xl text-sm text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all shadow-inner"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-sans uppercase tracking-wider text-gold">
                {t("password")}
              </label>
              <Link
                href={`/${locale}/forgot-password`}
                className="text-xs font-sans text-foreground-muted hover:text-gold transition-colors"
              >
                {t("forgotPassword")}
              </Link>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-11 py-3 bg-surface-dark/60 border border-border rounded-xl text-sm text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors p-1"
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isAnyLoading}
            className="w-full mt-2 py-3.5 px-4 bg-primary hover:bg-primary-500 text-foreground font-sans tracking-wide rounded-xl text-sm transition-all shadow-lg border border-gold/40 hover:border-gold disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 group"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
                <span>{t("submitting")}</span>
              </>
            ) : (
              <>
                <span>{t("submit")}</span>
                <ArrowRight className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs sm:text-sm text-foreground-muted">
          {t("noAccount")}{" "}
          <Link
            href={`/${locale}/register`}
            className="font-sans text-gold hover:underline transition-colors"
          >
            {t("registerLink")}
          </Link>
        </p>

        <div className="mt-6 pt-5 border-t border-border text-center">
          <Link
            href={`/${locale}`}
            className="w-full inline-flex items-center justify-center py-2.5 px-4 text-xs font-sans text-foreground-muted hover:text-foreground bg-surface-dark/40 hover:bg-surface-hover rounded-xl transition-all border border-border/60"
          >
            {t("continueWithoutSession")}
          </Link>
        </div>
      </div>
    </div>
  );
}
