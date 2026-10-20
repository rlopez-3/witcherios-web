import Header from "../(public)/layout/header/Header";
import { Suspense } from "react";
import { Footer } from "./layout/footer/Footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense>
        <Header />
      </Suspense>
      <main className="grow pt-16 lg:pt-20 pb-4 md:pb-6">{children}</main>
      <Footer />
    </div>
  );
}
