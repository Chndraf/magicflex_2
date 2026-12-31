import type { Language } from "./types";

export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Play remains available when browser storage is blocked.
  }
}

export function browserLanguage(useHash = false): Language {
  const hash = useHash ? window.location.hash.slice(1) : "";
  if (hash === "en" || hash === "id") return hash;
  return readStorage("language") === "en" ? "en" : "id";
}
