"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/site";
import { UI } from "@/lib/site";

export function ThemeToggle({ locale }: { locale: Locale }) {
  const [dark, setDark] = useState(false);
  const ui = UI[locale];

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      window.localStorage.setItem("ewc-theme", next ? "dark" : "light");
    } catch {
      /* storage may be unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ui.theme}
      aria-pressed={dark}
      className="flex h-9 w-9 items-center justify-center border border-transparent text-ink-2 transition hover:border-line hover:text-ink"
      title={`${ui.theme} · ${dark ? ui.light : ui.dark}`}
    >
      {dark ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
    </button>
  );
}
