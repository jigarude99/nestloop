// Clave donde cada teléfono guarda su tema elegido.
export const THEME_STORAGE_KEY = "nestloop-theme";

/** Se ejecuta en <head> antes de pintar, para que no parpadee el tema claro. */
export const themeBootScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="cyber"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();`;
