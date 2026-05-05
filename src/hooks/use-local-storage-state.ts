"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import { readJsonStorage, writeJsonStorage } from "@/lib/storage/safe-storage";

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState(() => readJsonStorage(key, initialValue));

  useEffect(() => {
    writeJsonStorage(key, value);
  }, [key, value]);

  return [value, setValue as Dispatch<SetStateAction<T>>] as const;
}
