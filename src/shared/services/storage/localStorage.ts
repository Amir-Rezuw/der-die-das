import { parseJson } from "@/shared/utils/safeJson.util";
import type { StorageService } from "./storage.types";

export class LocalStorageService implements StorageService {
  getItem<T>(key: string): T | null {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem(key);
    return raw ? parseJson<T>(raw) : null;
  }

  setItem<T>(key: string, value: T): void {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  removeItem(key: string): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(key);
  }
}
