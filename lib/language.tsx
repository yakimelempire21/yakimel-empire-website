"use client";

import { useSyncExternalStore } from "react";

export type Lang = "en" | "ht" | "fr";

export const LANG_LABELS: Record<Lang, string> = {
  en: "English",
  ht: "Kreyòl",
  fr: "Français",
};

const STORAGE_KEY = "yakimel-lang";
let currentLang: Lang = "en";
let initialized = false;
const listeners = new Set<() => void>();

function readInitial(): Lang {
  if (initialized || typeof window === "undefined") return currentLang;
  initialized = true;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ht" || saved === "fr") {
      currentLang = saved;
    }
  } catch {
    // Ignore storage access restrictions.
  }
  return currentLang;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): Lang {
  return readInitial();
}

function getServerSnapshot(): Lang {
  return "en";
}

export function setLanguage(next: Lang) {
  currentLang = next;
  initialized = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors.
  }
  listeners.forEach((fn) => fn());
}

export function useLanguage(): [Lang, (next: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return [lang, setLanguage];
}

export function LanguageSwitch({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const [lang, setLang] = useLanguage();
  const base =
    tone === "dark"
      ? "border-white/20 bg-white/10"
      : "border-ink/15 bg-white/75 backdrop-blur-sm";

  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex items-center gap-0.5 rounded-lg border p-0.5 ${base} ${className}`}
    >
      {(["en", "ht", "fr"] as const).map((code) => {
        const active = lang === code;
        const activeCls =
          tone === "dark"
            ? "bg-white text-ink shadow-xs"
            : "bg-brand text-white shadow-xs";
        const idleCls =
          tone === "dark"
            ? "text-white/80 hover:text-white"
            : "text-ink/75 hover:text-ink";
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              active ? activeCls : idleCls
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
