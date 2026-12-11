import { useEffect, useState } from "react";
export interface Store {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}
export function createUseList(storage: Store) {
  return function useList<T>() {
    const [rows, set] = useState<T[]>([]);
    const [loaded, ready] = useState(false);
    useEffect(() => {
      let active = true;
      storage
        .getItem("records")
        .then((raw) => {
          if (!active) return;
          const saved = JSON.parse(raw ?? "[]");
          if (!Array.isArray(saved)) throw Error("Invalid saved list");
          set((current) => [...saved, ...current]);
          ready(true);
        })
        .catch(() => console.warn("Unable to load records"));
      return () => {
        active = false;
      };
    }, []);
    useEffect(() => {
      if (loaded)
        storage
          .setItem("records", JSON.stringify(rows))
          .catch(() => console.warn("Cannot persist changes"));
    }, [rows, loaded]);
    return [rows, set] as const;
  };
}
