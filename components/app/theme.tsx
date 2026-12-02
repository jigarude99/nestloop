"use client";

import { Check } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { THEME_STORAGE_KEY } from "../../lib/theme-boot";

export type ThemeName = "light" | "dark" | "cyber";


// Color de la barra del sistema (arriba en Android) para cada tema.
const BAR_COLOR: Record<ThemeName, string> = {
  light: "#f4f3ee",
  dark: "#0d1210",
  cyber: "#07040f"
};

const THEMES: { id: ThemeName; label: string; hint: string }[] = [
  { id: "light", label: "Claro", hint: "El de siempre" },
  { id: "dark", label: "Oscuro", hint: "Descansa la vista" },
  { id: "cyber", label: "Cyberpunk", hint: "Neón de noche" }
];

function isTheme(value: unknown): value is ThemeName {
  return value === "light" || value === "dark" || value === "cyber";
}

export function currentTheme(): ThemeName {
  if (typeof document === "undefined") return "light";
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : "light";
}

/** Pone en la barra del sistema el color del tema activo. */
export function syncThemeColor(theme: ThemeName = currentTheme()) {
  if (typeof document === "undefined") return;
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", BAR_COLOR[theme]));
}

function writeTheme(theme: ThemeName) {
  const root = document.documentElement;
  if (theme === "light") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* modo privado: el tema dura solo esta visita */
  }
  syncThemeColor(theme);
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void> };
};

/** Cambia el tema con un círculo que se expande desde el dedo (o un fundido si el navegador no puede). */
export function applyTheme(theme: ThemeName, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as ViewTransitionDocument;

  if (reduce) {
    writeTheme(theme);
    return;
  }

  if (doc.startViewTransition && origin) {
    const radius = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    try {
      const transition = doc.startViewTransition(() => writeTheme(theme));
      transition.ready
        .then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${origin.x}px ${origin.y}px)`,
                `circle(${radius}px at ${origin.x}px ${origin.y}px)`
              ]
            },
            { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        })
        .catch(() => undefined);
      return;
    } catch {
      /* si falla, seguimos con el fundido */
    }
  }

  root.classList.add("theme-fade");
  writeTheme(theme);
  window.setTimeout(() => root.classList.remove("theme-fade"), 420);
}

export function ThemePicker() {
  const [theme, setTheme] = useState<ThemeName>("light");

  useEffect(() => {
    setTheme(currentTheme());
  }, []);

  function choose(next: ThemeName, event: MouseEvent<HTMLButtonElement>) {
    if (next === theme) return;
    const box = event.currentTarget.getBoundingClientRect();
    applyTheme(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
    setTheme(next);
  }

  return (
    <div className="theme-block">
      <p className="eyebrow">Apariencia</p>
      <div className="theme-picker" role="radiogroup" aria-label="Tema de la app">
        {THEMES.map((option) => (
          <button
            aria-checked={theme === option.id}
            className={`theme-option${theme === option.id ? " active" : ""}`}
            key={option.id}
            onClick={(event) => choose(option.id, event)}
            role="radio"
            type="button"
          >
            <span className={`theme-swatch is-${option.id}`} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <strong>{option.label}</strong>
            <small>{option.hint}</small>
            {theme === option.id ? (
              <span className="theme-check" aria-hidden="true">
                <Check size={13} strokeWidth={3} />
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}
