import { useTranslations } from "next-intl";
import Header from "./layout/header/Header";
import { Suspense } from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("Layout");

  return (
    <div className="flex flex-col min-h-screen bg-[#f7fafc]">
      <main className="grow pt-16 lg:pt-24 pb-4 md:pb-6">{children}</main>
      <footer className="bg-white border-t border-gray-200 py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          © 2026 {t("logo")}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
