import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { TimeProvider } from "@/context/TimeContext";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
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
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-[#101012] text-[#f7f4ef]"
        suppressHydrationWarning
      >
        <TimeProvider>{children}</TimeProvider>
      </body>
    </html>
  );
}
