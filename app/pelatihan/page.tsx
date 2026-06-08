"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { finalProjects, minitasks } from "@/data/pelatihan"; 

export default function DetailPelatihan() {
  const finalProjectRef = useRef<HTMLDivElement>(null);
  const minitaskRef = useRef<HTMLDivElement>(null);

  // State untuk mengontrol Modal PDF Viewer
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const scrollCarousel = (direction: "left" | "right", ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -360 : 360;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden relative flex flex-col">
      {/* Background Decorative Animated Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-[8000ms]"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none animate-pulse duration-[12000ms]"></div>
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none animate-pulse duration-[10000ms]"></div>

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-900 transition-all duration-300">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center">
          <Link href="/#training" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium">
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">←</span> Kembali ke Beranda
          </Link>
        </div>
      </nav>

      {/* Header Halaman */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center md:text-left relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500/10 to-purple-500/10 border border-green-500/20 text-green-400 text-xs font-bold mb-6 uppercase tracking-widest shadow-[0_0_15px_rgba(59,130,246,0.1)] animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping"></span>
          Completed Bootcamp
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
          Data Analysis: Fullstack Intensive
        </h1>
        <div className="max-w-3xl relative mt-6 p-5 md:p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md overflow-hidden group hover:bg-slate-900/60 hover:border-slate-700/50 transition-all duration-300 shadow-lg shadow-black/20">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 opacity-80 group-hover:opacity-100 transition-opacity"></div>

          <p className="text-slate-400 text-sm leading-relaxed text-justify md:text-left">
            Program <span className="text-slate-200 font-semibold">Bootcamp Data Analysis: Fullstack Intensive</span> di MySkill membekali saya dengan
            kompetensi analitik <i className="text-slate-300">end-to-end</i>. Mulai dari{" "}
            <span className="text-blue-400 font-medium">business problem solving</span>, pengolahan statistik, hingga manipulasi data skala besar menggunakan{" "}
            <span className="text-blue-400 font-medium">SQL tingkat lanjut</span>.
            <br />
            <br />
            Melalui berbagai studi kasus dan tiga proyek akhir, saya mengasah kemampuan pengolahan data dengan{" "}
            <span className="text-emerald-400 font-medium">Python (Pandas)</span> serta perancangan visualisasi interaktif. Keseluruhan proses ini bermuara pada
            keahlian <span className="text-purple-400 font-medium">business storytelling</span> untuk merumuskan rekomendasi strategis berbasis data{" "}
            <i className="text-slate-500 text-xs">(data-driven)</i>, seperti taktik percepatan akuisisi pelanggan, promosi akhir pekan, hingga evaluasi
            profitabilitas operasional.
          </p>
        </div>
      </section>

      {/* --- ADDED SECTION: VERIFIED BOOTCAMP CREDENTIALS --- */}
      <section className="max-w-4xl mx-auto px-6 pb-16 relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span className="text-blue-500">✓</span> Verified Credentials & Awards
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-slate-800 via-slate-900 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* 1. Best Final Project Award */}
          <div className="group relative p-5 rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 backdrop-blur-sm flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-lg hover:shadow-amber-900/20">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">🏆</span>
                <span className="text-[9px] font-mono bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded">Best Project</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Best Final Project Team</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Penghargaan tim terbaik atas penyusunan solusi bisnis strategis berbasis data.</p>
            </div>
            <div className="border-t border-slate-900/50 pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1">No: 321050/DTA/LM/6/2026</p>
              <button 
                onClick={() => setSelectedPdf("/sertifikat-best-team.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Sertifikat
              </button>
            </div>
          </div>

          {/* 2. Certificate of Completion */}
          <div className="group p-5 rounded-2xl bg-slate-900/30 border border-slate-900 backdrop-blur-sm flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">🎓</span>
                <span className="text-[9px] font-mono bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded">Official</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Certificate of Completion</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Sertifikat kelulusan kurikulum penuh Fullstack Intensive Bootcamp Data Analysis.</p>
            </div>
            <div className="border-t border-slate-900/50 pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1 truncate">ID: MS-4/6/2026-09xC...</p>
              <button 
                onClick={() => setSelectedPdf("/sertifikat-completion.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Sertifikat
              </button>
            </div>
          </div>

          {/* 3. Certificate of Mastery (Rapor) */}
          <div className="group p-5 rounded-2xl bg-slate-900/30 border border-slate-900 backdrop-blur-sm flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-lg hover:shadow-emerald-900/20">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">📊</span>
                <span className="text-[9px] font-mono bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded">Academic</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Certificate of Mastery</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Rapor evaluasi dan penilaian komprehensif seluruh rangkaian pengerjaan proyek.</p>
            </div>
            <div className="border-t border-slate-900/50 pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1">No: 320952/DTA/LM/6/2026</p>
              <button 
                onClick={() => setSelectedPdf("/sertifikat-rapor.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Dokumen
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Section 1: Final Project Bootcamp (CAROUSEL) */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-16 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight bg-clip-text bg-gradient-to-r from-white to-slate-400">
              Final Project Bootcamp
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-800 via-slate-900 to-transparent hidden sm:block"></div>
          </div>
          
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              onClick={() => scrollCarousel("left", finalProjectRef)}
              aria-label="Geser ke kiri"
              className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button
              onClick={() => scrollCarousel("right", finalProjectRef)}
              aria-label="Geser ke kanan"
              className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>

        <div
          ref={finalProjectRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {finalProjects.map((project, index) => (
            <div
              key={index}
              className={`w-full sm:w-[400px] flex-shrink-0 snap-start group p-6 md:p-8 rounded-3xl bg-slate-900/20 border border-slate-900 ${project.borderColor} transition-all duration-500 ease-out flex flex-col justify-between relative overflow-hidden backdrop-blur-sm hover:-translate-y-1.5`}
              style={{
                boxShadow: `hover: 0 20px 40px -15px ${project.glow}`,
              }}
            >
              <div
                className={`absolute top-0 right-0 w-56 h-56 rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-all duration-700 pointer-events-none -z-10 bg-gradient-to-br ${project.color}`}
              />

              <div className="flex-1 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110">
                    {project.icon}
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-950 text-[10px] font-mono text-slate-400 tracking-wider uppercase border border-slate-800">
                      {project.kategori}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                  {project.title}
                </h3>
                <p className={`text-[10px] font-bold mb-4 bg-gradient-to-r ${project.color} text-transparent bg-clip-text uppercase tracking-widest font-mono`}>
                  {project.format}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed transition-colors duration-300 group-hover:text-slate-300 line-clamp-4">
                  {project.desc}
                </p>
              </div>

              <div className="w-full mt-auto">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-2xl bg-slate-950 hover:bg-white text-slate-300 hover:text-slate-950 text-sm font-semibold transition-all duration-300 border border-slate-800 hover:border-white shadow-xl group/btn"
                >
                  Lihat Project
                  <span className="group-hover/btn:translate-x-1.5 transition-transform duration-300 text-base">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Minitask Bootcamp (CAROUSEL) */}
      <section className="max-w-6xl mx-auto w-full px-6 pb-24 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight bg-clip-text bg-gradient-to-r from-white to-slate-400">
              Minitask Bootcamp
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-slate-800 via-slate-900 to-transparent hidden sm:block"></div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              onClick={() => scrollCarousel("left", minitaskRef)}
              aria-label="Geser ke kiri"
              className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button
              onClick={() => scrollCarousel("right", minitaskRef)}
              aria-label="Geser ke kanan"
              className="w-10 h-10 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all active:scale-95 shadow-lg"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </div>
        </div>

        <div
          ref={minitaskRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        >
          {minitasks.map((task, index) => (
            <div
              key={index}
              className="w-[85vw] sm:w-[340px] flex-shrink-0 snap-start group p-6 md:p-8 rounded-3xl bg-slate-900/10 border border-slate-900 hover:border-slate-800/80 hover:bg-slate-900/30 hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between relative overflow-hidden backdrop-blur-sm hover:shadow-[0_15px_30px_-15px_rgba(59,130,246,0.08)] min-h-[350px]"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/0 group-hover:bg-blue-500/[0.03] rounded-full blur-2xl transition-all duration-500 pointer-events-none"></div>

              <div className="mb-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-center text-2xl shadow-inner transition-transform duration-300 group-hover:scale-105">
                    {task.icon}
                  </div>
                  <span className="px-3 py-1 rounded-md bg-slate-950 text-xs font-mono text-slate-500 group-hover:text-slate-400 tracking-wider uppercase border border-slate-900 transition-colors">
                    {task.sesi}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">{task.title}</h3>
                <span className={`inline-block text-[10px] font-mono font-bold mb-4 px-2.5 py-0.5 rounded border ${task.color} uppercase tracking-widest`}>
                  {task.format}
                </span>
                <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors duration-300 line-clamp-4">
                  {task.desc}
                </p>
              </div>

              <div className="mt-auto w-full border-t border-slate-900/60 pt-5">
                <a
                  href={task.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-slate-950 hover:bg-blue-600/10 border border-slate-900 hover:border-blue-500/30 text-slate-400 hover:text-blue-400 text-sm font-semibold transition-all duration-300 group/btn"
                >
                  Lihat Pekerjaan
                  <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PDF VIEWER MODAL --- */}
      {selectedPdf && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-5xl h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
              <div className="flex items-center gap-3">
                <span className="text-lg">📄</span>
                <h3 className="text-sm font-bold text-slate-200">Pratinjau Dokumen Kredensial</h3>
              </div>
              <div className="flex items-center gap-4">
                {/* Fallback link jika browser di HP bermasalah merender iframe PDF */}
                <a 
                  href={selectedPdf} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors hidden sm:block"
                >
                  Buka di Tab Baru ↗
                </a>
                <button 
                  onClick={() => setSelectedPdf(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-colors flex items-center gap-2 text-xs font-bold"
                >
                  Tutup ✕
                </button>
              </div>
            </div>

            {/* Modal Content (PDF iframe) */}
            <div className="flex-1 w-full h-full bg-slate-950 relative">
              <iframe 
                src={`${selectedPdf}#view=FitH`} 
                className="absolute inset-0 w-full h-full border-none"
                title="Sertifikat Viewer"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}