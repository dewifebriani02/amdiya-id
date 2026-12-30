import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://amdiya.id"),
  title: {
    default:
      "AMDIYA — Islamic Accounting Systems & Applied AI (PT Amdiya Digital Indonesia)",
    template: "%s | AMDIYA (PT Amdiya Digital Indonesia)",
  },
  description:
    "PT Amdiya Digital Indonesia (AMDIYA) mempertemukan kedalaman Ilmu Akuntansi Syariah dengan rekayasa Sistem Informasi Akuntansi (SIA) & Kecerdasan Buatan (AI) melalui BerkahFin F&B, Proyeksi-ERP (Simple ERP Properti), konsultasi tata kelola, dan edukasi digital.",
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://amdiya.id",
    siteName: "AMDIYA — PT Amdiya Digital Indonesia",
    title: "AMDIYA — Islamic Accounting Systems & Applied AI",
    description:
      "Ekosistem SaaS Bisnis Kuliner (BerkahFin F&B), Simple ERP Perusahaan Properti (Proyeksi-ERP), Konsultasi SIA Syariah & ISAK 335, serta Edukasi AI Terapan.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AMDIYA — Islamic Accounting Systems & Applied AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMDIYA — Islamic Accounting Systems & Applied AI",
    description:
      "Islamic Accounting Systems & Applied AI • BerkahFin F&B, Proyeksi-ERP (Simple ERP Properti), SIA Advisory & Academy.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased selection:bg-emerald-900 selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
