export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function getStorage(type: "local" | "session" = "local"): StorageLike | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return type === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
}

export function readJsonStorage<T>(key: string, fallback: T, type: "local" | "session" = "local") {
  const storage = getStorage(type);
  const raw = storage?.getItem(key);

  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJsonStorage<T>(key: string, value: T, type: "local" | "session" = "local") {
  const storage = getStorage(type);
  storage?.setItem(key, JSON.stringify(value));
}
