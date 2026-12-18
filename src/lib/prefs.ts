// Preferencias de interfaz: tema (papel / noche) y escala de letra (A− / A+).
// Viven en localStorage con claves propias para no mezclarlas con el progreso.
import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const THEME_KEY = "soma.theme";
const SCALE_KEY = "soma.scale";

function readTheme(): Theme {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") return t;
  } catch {
    /* almacenamiento no disponible */
  }
  return "light";
}

function readScale(): number {
  try {
    const s = Number(localStorage.getItem(SCALE_KEY));
    if (Number.isInteger(s) && s >= 0 && s <= 3) return s;
  } catch {
    /* almacenamiento no disponible */
  }
  return 0;
}

export interface Prefs {
  theme: Theme;
  scale: number;
  toggleTheme: () => void;
  incScale: () => void;
  decScale: () => void;
}

export function usePrefs(): Prefs {
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [scale, setScale] = useState<number>(readScale);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* almacenamiento no disponible */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-scale", String(scale));
    try {
      localStorage.setItem(SCALE_KEY, String(scale));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [scale]);

  return {
    theme,
    scale,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    incScale: () => setScale((s) => Math.min(3, s + 1)),
    decScale: () => setScale((s) => Math.max(0, s - 1)),
  };
}
