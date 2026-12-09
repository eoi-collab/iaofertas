import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IA Ofertas Chile | Cupones y descuentos",
  description: "Descubre las últimas ofertas, cupones y descuentos de IA Ofertas Chile.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "IA Ofertas Chile",
    description: "Ofertas y descuentos compartidos por IA Ofertas.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
