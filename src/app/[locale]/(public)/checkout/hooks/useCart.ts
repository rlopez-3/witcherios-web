import { useSyncExternalStore } from "react";
import { useCartStore } from "./useCartStore";

export function useCart() {
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const store = useCartStore();

  const totalItems = isHydrated
    ? store.items.reduce((acc, item) => acc + item.quantity, 0)
    : 0;

  return {
    ...store,
    items: isHydrated ? store.items : [],
    totalItems,
    isHydrated,
  };
}
