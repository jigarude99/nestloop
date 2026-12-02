"use client";

import { useEffect } from "react";
import { syncThemeColor } from "./app/theme";

export function RegisterServiceWorker() {
  useEffect(() => {
    // La barra del sistema toma el color del tema guardado en este teléfono.
    syncThemeColor();
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Installability should never block the app itself.
      });
    }
  }, []);

  return null;
}
