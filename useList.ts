import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
export function useList<T>() {
  const [rows, set] = useState<T[]>([]),
    [loaded, ready] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem("records").then((value) => {
      if (value) set(JSON.parse(value));
      ready(true);
    });
  }, []);
  useEffect(() => {
    if (loaded) AsyncStorage.setItem("records", JSON.stringify(rows));
  }, [rows, loaded]);
  return [rows, set] as const;
}
