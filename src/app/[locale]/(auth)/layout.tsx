import { useTranslations } from "next-intl";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("Layout");

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <main className="grow">{children}</main>
      <footer className="bg-surface border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-foreground-muted text-sm font-sans">
          © 2026 {t("logo")}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
