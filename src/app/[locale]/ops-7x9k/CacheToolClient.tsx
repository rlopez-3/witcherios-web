"use client";

import { useState } from "react";
import { revalidateProductsUseCache } from "@/app/actions/revalidateCache";

export default function CacheToolClient() {
  const [secret, setSecret] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus("Invalidando...");

    try {
      const res = await revalidateProductsUseCache(secret);
      setStatus(`Caché invalidada: ${res.revalidatedAt}`);
      setSecret("");
    } catch {
      setStatus("Clave inválida o no configurada.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-sm">
      <input
        type="password"
        value={secret}
        onChange={(e) => setSecret(e.target.value)}
        placeholder="Clave secreta"
        autoComplete="off"
        required
        className="border px-3 py-2 rounded text-sm"
      />
      <button
        type="submit"
        disabled={loading}
        className="border px-3 py-2 rounded text-sm font-medium disabled:opacity-50"
      >
        {loading ? "Procesando..." : "Invalidar caché de productos"}
      </button>
      {status && <p className="text-xs">{status}</p>}
    </form>
  );
}
