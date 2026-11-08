import { Suspense } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/navigation";
import { AuthProvider } from "@/context/AuthContext";
import localFont from "next/font/local";
import "@/app/globals.css";

const cardinal = localFont({
  src: "../fonts/Cardinal.ttf",
  variable: "--font-cardinal",
  display: "swap",
});

const ebGaramondItalic = localFont({
  src: [
    {
      path: "../fonts/EBGaramond-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-eb-garamond",
  display: "swap",
});

const ebGaramondMedium = localFont({
  src: [
    {
      path: "../fonts/EBGaramond-Medium.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-eb-garamond-medium",
  display: "swap",
});

const misteriCaps = localFont({
  src: "../fonts/MisteriCaps.ttf",
  variable: "--font-misteri",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

async function MessagesProvider({ children }: { children: React.ReactNode }) {
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${cardinal.variable} ${ebGaramondItalic.variable} ${ebGaramondMedium.variable} ${misteriCaps.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Suspense fallback={<div className="min-h-screen bg-primary" />}>
            <MessagesProvider>{children}</MessagesProvider>
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
