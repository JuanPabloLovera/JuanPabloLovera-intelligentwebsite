import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Taller Mecánico con IA",
  description: "Taller mecánico en Chile con asesoría asistida por IA.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
