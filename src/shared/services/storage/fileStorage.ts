import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parseJson } from "@/shared/utils/safeJson.util";
import type { StorageService } from "./storage.types";

const DATA_FILE = join(process.cwd(), "data", "app-data.json");

export class FileStorageService implements StorageService {
  getItem<T>(): T | null {
    try {
      const raw = readFileSync(DATA_FILE, "utf8");
      return raw.trim() ? parseJson<T>(raw) : null;
    } catch {
      return null;
    }
  }

  setItem<T>(_key: string, value: T): void {
    mkdirSync(dirname(DATA_FILE), { recursive: true });
    writeFileSync(DATA_FILE, JSON.stringify(value, null, 2));
  }

  removeItem(): void {
    try {
      rmSync(DATA_FILE);
    } catch {
      return;
    }
  }
}
