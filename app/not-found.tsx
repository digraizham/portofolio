import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-[#101012] text-[#f7f4ef] font-sans flex flex-col items-center justify-center px-6 py-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 suno-aura-band pointer-events-none opacity-65"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 suno-grain pointer-events-none opacity-80"
      />

      <div className="relative z-10 w-full max-w-md rounded-[24px] bg-[#19191b]/90 backdrop-blur-md border border-[#303032] p-8 sm:p-10 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#421e32] text-[11px] font-semibold text-[#fd429c] uppercase tracking-[0.06em]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#fd429c]" aria-hidden="true" />
          Error 404
        </div>

        <h1 className="font-serif font-normal text-[72px] sm:text-[84px] tracking-[-0.02em] leading-none text-[#f7f4ef] tabular-nums">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="text-[20px] sm:text-[22px] font-medium text-[#fcfbf9]">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-[14px] text-[#a3a3a3] leading-[1.6]">
            Maaf, halaman yang kamu tuju tidak tersedia atau sudah dipindahkan.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[14px] font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
