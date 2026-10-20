export type CacheOptions = {
  ttl?: number; // Tiempo de vida en milisegundos (por defecto 5 min)
  persist?: "none" | "session" | "local"; // Estrategia de almacenamiento opcional
};

type CacheEntry<T> = {
  data: T;
  timestamp: number;
  ttl: number;
};

class AppCache {
  private static instance: AppCache;
  private memoryStore: Map<string, CacheEntry<unknown>> = new Map();

  private constructor() {}

  public static getInstance(): AppCache {
    if (!AppCache.instance) {
      AppCache.instance = new AppCache();
    }
    return AppCache.instance;
  }

  private buildKey(namespace: string, key: string): string {
    return `${namespace}:${key}`;
  }

  /**
   * Guarda un elemento en el caché.
   */
  public set<T>(
    namespace: string,
    key: string,
    data: T,
    options?: CacheOptions,
  ): void {
    const fullKey = this.buildKey(namespace, key);
    const ttl = options?.ttl ?? 5 * 60 * 1000; // 5 minutos por defecto
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl,
    };

    // 1. Guardar en Memoria RAM
    this.memoryStore.set(fullKey, entry);

    // 2. Persistencia opcional en Web Storage
    if (
      typeof window !== "undefined" &&
      options?.persist &&
      options.persist !== "none"
    ) {
      try {
        const storage =
          options.persist === "local" ? localStorage : sessionStorage;
        storage.setItem(fullKey, JSON.stringify(entry));
      } catch (e) {
        console.warn(
          `[Cache] Error guardando en ${options.persist}Storage:`,
          e,
        );
      }
    }
  }

  /**
   * Obtiene un elemento del caché si existe y no ha expirado.
   */
  public get<T>(
    namespace: string,
    key: string,
    options?: CacheOptions,
  ): T | null {
    const fullKey = this.buildKey(namespace, key);
    let entry = this.memoryStore.get(fullKey) as CacheEntry<T> | undefined;

    // Si no está en RAM, intentar recuperar de Storage
    if (
      !entry &&
      typeof window !== "undefined" &&
      options?.persist &&
      options.persist !== "none"
    ) {
      try {
        const storage =
          options.persist === "local" ? localStorage : sessionStorage;
        const raw = storage.getItem(fullKey);
        if (raw) {
          entry = JSON.parse(raw);
          if (entry) this.memoryStore.set(fullKey, entry); // Sincronizar en RAM
        }
      } catch (e) {
        console.warn(
          `[AppCache] Error leyendo de ${options.persist}Storage:`,
          e,
        );
      }
    }

    if (!entry) return null;

    // Comprobar tiempo de vida (TTL)
    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    if (isExpired) {
      this.invalidate(namespace, key, options?.persist);
      return null;
    }

    return entry.data;
  }

  /**
   * PATRÓN GET-OR-FETCH:
   * Devuelve el valor en caché si existe; si no, ejecuta el fetcher,
   * guarda el resultado en caché y lo retorna.
   */
  public async getOrFetch<T>(
    namespace: string,
    key: string,
    fetcher: () => Promise<T>,
    options?: CacheOptions,
  ): Promise<T> {
    const cached = this.get<T>(namespace, key, options);
    if (cached !== null) {
      return cached;
    }

    const freshData = await fetcher();
    this.set(namespace, key, freshData, options);
    return freshData;
  }

  /**
   * Invalida una clave específica.
   */
  public invalidate(
    namespace: string,
    key: string,
    persist?: "none" | "session" | "local",
  ): void {
    const fullKey = this.buildKey(namespace, key);
    this.memoryStore.delete(fullKey);

    if (typeof window !== "undefined") {
      if (persist === "local" || !persist) localStorage.removeItem(fullKey);
      if (persist === "session" || !persist) sessionStorage.removeItem(fullKey);
    }
  }

  /**
   * Invalida todo un Namespace (ej. borrar todo el caché de 'products').
   */
  public invalidateNamespace(namespace: string): void {
    const prefix = `${namespace}:`;

    for (const key of this.memoryStore.keys()) {
      if (key.startsWith(prefix)) {
        this.memoryStore.delete(key);
      }
    }

    if (typeof window !== "undefined") {
      const cleanStorage = (storage: Storage) => {
        Object.keys(storage).forEach((k) => {
          if (k.startsWith(prefix)) storage.removeItem(k);
        });
      };
      cleanStorage(localStorage);
      cleanStorage(sessionStorage);
    }
  }

  /**
   * Limpia todo el caché de la aplicación.
   */
  public clearAll(): void {
    this.memoryStore.clear();
    if (typeof window !== "undefined") {
      localStorage.clear();
      sessionStorage.clear();
    }
  }
}

export const appCache = AppCache.getInstance();
