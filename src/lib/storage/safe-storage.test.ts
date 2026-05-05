import { describe, expect, it } from "vitest";

import { readJsonStorage, writeJsonStorage, type StorageLike } from "./safe-storage";

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();

  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    }
  };
}

describe("safe-storage", () => {
  it("reads fallback when storage is unavailable", () => {
    expect(readJsonStorage("missing", { ok: true })).toEqual({ ok: true });
  });

  it("can write and read json when localStorage is available", () => {
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        localStorage: createMemoryStorage()
      }
    });

    writeJsonStorage("sample", { count: 1 });

    expect(readJsonStorage("sample", { count: 0 })).toEqual({ count: 1 });
  });
});
