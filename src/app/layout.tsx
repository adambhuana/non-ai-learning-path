import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rekomendasi Jalur Data Science",
  description:
    "Temukan jalur belajar Data Science yang ideal melalui asesmen terpandu kami. Dapatkan rekomendasi kurikulum yang dipersonalisasi berdasarkan tujuan, keahlian, dan minat kamu.",
  keywords: [
    "data science",
    "jalur belajar",
    "AI/ML",
    "data engineering",
    "business intelligence",
    "kurikulum",
    "rekomendasi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable}`}>
      <body
        style={{ fontFamily: "var(--font-inter, Inter, system-ui, sans-serif)" }}
        className="min-h-screen"
      >
        {/* Efek latar belakang */}
        <div className="bg-mesh" />
        <div className="bg-grid" />

        {/* Konten utama */}
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}
