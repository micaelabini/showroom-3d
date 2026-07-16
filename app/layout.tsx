import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // ─── PROYECTO: Cambiar título y descripción del proyecto ───
  title: "Torre Central | Showroom 3D",
  description: "Explora nuestro edificio interactivo en 3D",
  // ─── PROYECTO: Cambiar favicon por el del proyecto ───
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="h-dvh w-dvw overflow-hidden">{children}</body>
    </html>
  );
}
