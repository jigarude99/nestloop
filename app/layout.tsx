import type { Metadata, Viewport } from "next";
import { Figtree, Orbitron } from "next/font/google";
import { themeBootScript } from "../lib/theme-boot";
import "./globals.css";
import "./kiosk.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Letra del tema cyberpunk: solo se descarga si alguien elige ese tema.
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-cyber", display: "swap", preload: false });

export const metadata: Metadata = {
  title: "NestLoop",
  description: "El hogar organizado: gastos compartidos, turnos, tareas y comprobantes de pago.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NestLoop"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.png", sizes: "1024x1024", type: "image/png" }
    ],
    apple: [{ url: "/icon-180.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f3ee"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${figtree.variable} ${orbitron.variable}`} lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
