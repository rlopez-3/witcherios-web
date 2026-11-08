"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { sendResetPasswordLink } from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Mail, ArrowLeft } from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default function ForgotPasswordPage() {
  const t = useTranslations("Auth.forgotPassword");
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
      setMessage(t("successMessage"));
    } catch (err: unknown) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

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
        <div className="flex flex-col text-center mb-6">
          <Link
            href={`/${locale}/login`}
            className="inline-flex items-center gap-1.5 text-xs font-heading text-foreground-muted hover:text-gold mb-6 transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-sans">{t("backToLogin")}</span>
          </Link>

          <h1 className="text-3xl font-heading font-bold text-foreground tracking-wider">
            {t("title")}
          </h1>
          <p className="text-xs sm:text-sm text-foreground-muted mt-2">
            {t("subtitle")}
          </p>
        </div>

        {message && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-emerald-200 bg-emerald-950/60 border border-emerald-800/60 rounded-xl flex items-start gap-2.5">
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="p-3.5 mb-6 text-xs sm:text-sm text-rose-200 bg-rose-950/60 border border-rose-800/60 rounded-xl flex items-start gap-2.5">
            <span>{error}</span>
          </div>
        )}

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

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 px-4 bg-primary hover:bg-primary-500 text-foreground font-sans tracking-wide rounded-xl text-sm transition-all shadow-lg border border-gold/40 hover:border-gold disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
                <span>{t("submitting")}</span>
              </>
            ) : (
              <span>{t("submit")}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
