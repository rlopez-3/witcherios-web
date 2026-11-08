"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { registerWithEmail } from "@/lib/firebase/authServices";
import { formatFirebaseAuthError } from "@/lib/firebase/authErrors";
import { authenticatedFetch } from "@/lib/api/fetchClient";
import Link from "next/link";
import Image from "next/image";
import {
  SparkleIcon,
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";
import LanguageSwitcher from "../components/LanguageSwitcher";

const COUNTRY_CODES = [
  { code: "+506", label: "Costa Rica (+506)" },
  { code: "+1", label: "Estados Unidos (+1)" },
  { code: "+52", label: "México (+52)" },
  { code: "+57", label: "Colombia (+57)" },
  { code: "+34", label: "España (+34)" },
  { code: "+54", label: "Argentina (+54)" },
  { code: "+51", label: "Perú (+51)" },
];

export default function RegisterPage() {
  const t = useTranslations("Auth.register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [countryCode, setCountryCode] = useState("+506");
  const [phoneNumber, setPhoneNumber] = useState("");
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
      // 1. Crear usuario en Firebase Auth
      const userCredential = await registerWithEmail(email, password, name);
      const currentUser = userCredential.user;

      if (currentUser) {
        const fullPhone = `${countryCode}${phoneNumber.trim()}`;
        const token = await currentUser.getIdToken();

        // 2. Sincronizar y guardar teléfono en Firestore mediante endpoint seguro
        await fetch(
          `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/users/me`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ displayName: name, phone: fullPhone }),
          },
        );
      }

      router.push(`/${locale}`);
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-sans uppercase tracking-wider text-gold">
              {t("fullName")}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("namePlaceholder")}
                className="w-full pl-10 pr-4 py-3 bg-surface-dark/60 border border-border rounded-xl text-sm text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all shadow-inner"
              />
            </div>
          </div>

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

          {/* Selector de Código de País y Número de Teléfono */}
          <div className="space-y-1.5">
            <label className="text-xs font-sans uppercase tracking-wider text-gold">
              Teléfono de contacto
            </label>
            <div className="flex gap-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-32 px-3 py-3 bg-surface-dark/60 border border-border rounded-xl text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
              >
                {COUNTRY_CODES.map((c) => (
                  <option
                    key={c.code}
                    value={c.code}
                    className="bg-surface-dark text-foreground"
                  >
                    {c.label}
                  </option>
                ))}
              </select>

              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="8888 8888"
                  className="w-full pl-10 pr-4 py-3 bg-surface-dark/60 border border-border rounded-xl text-sm text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all shadow-inner"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-sans uppercase tracking-wider text-gold">
              {t("password")}
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-muted">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("passwordPlaceholder")}
                className="w-full pl-10 pr-11 py-3 bg-surface-dark/60 border border-border rounded-xl text-sm text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all shadow-inner"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground transition-colors p-1"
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
            disabled={loading}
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
          {t("hasAccount")}{" "}
          <Link
            href={`/${locale}/login`}
            className="font-sans text-gold hover:underline transition-colors"
          >
            {t("loginLink")}
          </Link>
        </p>
      </div>
    </div>
  );
}
