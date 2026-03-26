// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // 🔥 mueve esto arriba

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TEDEX - Construcción",
  description: "Transformamos espacios antiguos en arquitectura moderna",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navbar />  {/* ✅ Navbar global */}
        {children}
      </body>
    </html>
  );
}