import type { Metadata } from "next";
import CacheToolClient from "./CacheToolClient";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function OpsCachePage() {
  return (
    <main className="min-h-screen p-6">
      <CacheToolClient />
    </main>
  );
}
