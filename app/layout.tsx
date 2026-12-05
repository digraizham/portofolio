import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digra Murtaza Izham — Data Analyst & Web Developer",
  description:
    "Portfolio profesional Digra Murtaza Izham (S.Kom, Ilmu Komputer UNJ) — Data Analyst & Web Developer berpengalaman dalam pengolahan data, visualisasi interaktif, otomasi dokumen, dan pengembangan web.",
  keywords: [
    "Digra Murtaza Izham",
    "Data Analyst",
    "Web Developer",
    "Data Visualization",
    "Portfolio",
    "UNJ",
    "Python",
    "SQL",
    "PostgreSQL",
    "BigQuery",
    "Pandas",
    "NumPy",
    "Looker Studio",
    "Google Sheets",
    "Microsoft Excel",
    "Laravel",
    "Next.js",
  ],
  authors: [{ name: "Digra Murtaza Izham" }],
  openGraph: {
    title: "Digra Murtaza Izham — Data Analyst & Web Developer",
    description:
      "Data Analyst & Web Developer — menggabungkan analisis data, visualisasi interaktif, dan rekayasa aplikasi modern.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
