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
    "Portfolio profesional Digra Murtaza Izham. Fresh Graduate S1 Ilmu Komputer UNJ — menggabungkan keahlian Data Analysis dan Web Development untuk solusi digital berbasis data.",
  keywords: [
    "Digra Murtaza Izham",
    "Data Analyst",
    "Web Developer",
    "Portfolio",
    "UNJ",
    "Laravel",
    "Python",
    "SQL",
  ],
  authors: [{ name: "Digra Murtaza Izham" }],
  openGraph: {
    title: "Digra Murtaza Izham — Data Analyst & Web Developer",
    description:
      "Fresh Graduate S1 Ilmu Komputer UNJ. Data Analysis & Web Development.",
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
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
