import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#030014] text-slate-300 font-sans relative flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 gradient-mesh" />
      <div className="orb w-[450px] h-[450px] bg-blue-600/[0.07] top-[15%] left-[20%]" />
      <div className="orb w-[380px] h-[380px] bg-purple-600/[0.05] bottom-[15%] right-[20%]" />

      <div className="relative z-10 max-w-md space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-[11px] font-mono text-cyan-400 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Error 404
        </div>

        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-white">
          <span className="gradient-text">404</span>
        </h1>

        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Maaf, halaman yang kamu tuju tidak tersedia atau sudah dipindahkan.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
