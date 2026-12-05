"use client";

import React, { useRef, useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { finalProjects, minitasks } from "@/data/pelatihan";

const emptySubscribe = () => () => {};

/* Animation variants */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* Scroll-reveal wrapper */
function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function DetailPelatihan() {
  const finalProjectRef = useRef<HTMLDivElement>(null);
  const minitaskRef = useRef<HTMLDivElement>(null);
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!selectedPdf) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPdf(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPdf]);

  const scrollCarousel = (direction: "left" | "right", ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#030014] text-slate-300 font-sans overflow-x-hidden relative flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0 gradient-mesh" />
      <div className="orb w-[500px] h-[500px] bg-blue-600/[0.06] top-[0%] left-[20%]" style={{ animationDelay: "0s" }} />
      <div className="orb w-[400px] h-[400px] bg-purple-600/[0.04] top-[30%] right-[10%]" style={{ animationDelay: "-8s" }} />
      <div className="orb w-[350px] h-[350px] bg-emerald-600/[0.04] bottom-[15%] left-[5%]" style={{ animationDelay: "-15s" }} />

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-[#030014]/60 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <Link href="/#training" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium">
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Kembali ke Beranda
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center md:text-left relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-emerald-400 text-xs font-bold mb-6 uppercase tracking-widest"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          Completed Bootcamp
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
        >
          <span className="gradient-text">Data Analysis:</span>
          <br />
          <span className="text-white">Fullstack Intensive</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl relative mt-6 p-6 rounded-2xl glass-card overflow-hidden group hover:border-white/10 transition-all duration-300"
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 opacity-80" />
          <p className="text-slate-400 text-sm leading-relaxed text-justify md:text-left pl-4">
            Program <span className="text-white/90 font-semibold">Bootcamp Data Analysis: Fullstack Intensive</span> di MySkill membekali saya dengan
            kompetensi analitik <i className="text-slate-300">end-to-end</i>. Mulai dari{" "}
            <span className="text-blue-400 font-medium">business problem solving</span>, pengolahan statistik, hingga manipulasi data skala besar menggunakan{" "}
            <span className="text-blue-400 font-medium">SQL tingkat lanjut</span>.
            <br /><br />
            Melalui berbagai studi kasus dan tiga proyek akhir, saya mengasah kemampuan pengolahan data dengan{" "}
            <span className="text-emerald-400 font-medium">Python (Pandas)</span> serta perancangan visualisasi interaktif. Keseluruhan proses ini bermuara pada
            keahlian <span className="text-purple-400 font-medium">business storytelling</span> untuk merumuskan rekomendasi strategis berbasis data{" "}
            <i className="text-slate-500 text-xs">(data-driven)</i>.
          </p>
        </motion.div>
      </section>

      {/* Verified Credentials */}
      <Section className="max-w-5xl mx-auto px-6 pb-16 relative z-10">
        <motion.div variants={fadeUp} custom={0} className="flex items-center gap-4 mb-8">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span className="text-blue-400">✓</span> Verified Credentials & Awards
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </motion.div>

        <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Best Final Project */}
          <motion.div variants={fadeUp} custom={1}
            className="group relative p-6 rounded-2xl glass-card hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">🏆</span>
                <span className="text-[9px] font-mono bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded">Best Project</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Best Final Project Team</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Penghargaan tim terbaik atas penyusunan solusi bisnis strategis berbasis data.</p>
            </div>
            <div className="border-t border-white/[0.06] pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1">No: 321050/DTA/LM/6/2026</p>
              <button
                onClick={() => setSelectedPdf("/sertifikat-best-team.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Sertifikat
              </button>
            </div>
          </motion.div>

          {/* Completion */}
          <motion.div variants={fadeUp} custom={2}
            className="group p-6 rounded-2xl glass-card hover:border-blue-500/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">🎓</span>
                <span className="text-[9px] font-mono bg-white/[0.05] text-slate-400 font-bold px-2 py-0.5 rounded">Official</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Certificate of Completion</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Sertifikat kelulusan kurikulum penuh Fullstack Intensive Bootcamp Data Analysis.</p>
            </div>
            <div className="border-t border-white/[0.06] pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1 truncate">ID: MS-4/6/2026-09xC...</p>
              <button
                onClick={() => setSelectedPdf("/sertifikat-completion.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Sertifikat
              </button>
            </div>
          </motion.div>

          {/* Mastery */}
          <motion.div variants={fadeUp} custom={3}
            className="group p-6 rounded-2xl glass-card hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-2xl">📊</span>
                <span className="text-[9px] font-mono bg-white/[0.05] text-slate-400 font-bold px-2 py-0.5 rounded">Academic</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">Certificate of Mastery</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Rapor evaluasi dan penilaian komprehensif seluruh rangkaian pengerjaan proyek.</p>
            </div>
            <div className="border-t border-white/[0.06] pt-4 mt-2">
              <p className="text-[10px] text-slate-500 font-mono mb-1">No: 320952/DTA/LM/6/2026</p>
              <button
                onClick={() => setSelectedPdf("/sertifikat-rapor.pdf")}
                className="mt-3 w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                Lihat Dokumen
              </button>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Final Projects Carousel */}
      <Section className="max-w-6xl mx-auto w-full px-6 pb-16 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <motion.div variants={fadeUp} custom={0} className="flex items-center gap-5 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Final Project <span className="text-slate-500 font-normal">Bootcamp</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-3 self-end sm:self-auto">
            {["left", "right"].map((dir) => (
              <button key={dir}
                onClick={() => scrollCarousel(dir as "left" | "right", finalProjectRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
                </svg>
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp} custom={2}
          ref={finalProjectRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 hide-scrollbar"
        >
          {finalProjects.map((project, index) => (
            <div
              key={index}
              className={`w-full sm:w-[400px] flex-shrink-0 snap-start group relative p-7 rounded-2xl glass-card ${project.borderColor} transition-all duration-500 flex flex-col justify-between overflow-hidden hover:-translate-y-1`}
            >
              {/* Background glow */}
              <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-all duration-700 pointer-events-none -z-10 bg-gradient-to-br ${project.color}`} />

              <div className="flex-1 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.03] text-[10px] font-mono text-slate-400 tracking-wider uppercase border border-white/[0.06]">
                    {project.kategori}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className={`text-[10px] font-bold mb-4 bg-gradient-to-r ${project.color} text-transparent bg-clip-text uppercase tracking-widest font-mono`}>
                  {project.format}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-4">{project.desc}</p>
              </div>

              <div className="w-full mt-auto">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl glass-card hover:bg-white hover:text-[#030014] text-slate-300 text-sm font-semibold transition-all duration-300 border-white/[0.06] hover:border-white"
                >
                  Lihat Project
                  <span className="group-hover/btn:translate-x-1.5 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* Minitask Carousel */}
      <Section className="max-w-6xl mx-auto w-full px-6 pb-24 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <motion.div variants={fadeUp} custom={0} className="flex items-center gap-5 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Minitask <span className="text-slate-500 font-normal">Bootcamp</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-3 self-end sm:self-auto">
            {["left", "right"].map((dir) => (
              <button key={dir}
                onClick={() => scrollCarousel(dir as "left" | "right", minitaskRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
                </svg>
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp} custom={2}
          ref={minitaskRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 hide-scrollbar"
        >
          {minitasks.map((task) => (
            <div
              key={task.sesi}
              className="relative w-[85vw] sm:w-[340px] flex-shrink-0 snap-start group p-7 rounded-2xl glass-card hover:border-white/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[350px] overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/0 group-hover:bg-blue-500/[0.03] rounded-full blur-2xl transition-all duration-500 pointer-events-none" />

              <div className="mb-6 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-2xl group-hover:scale-105 transition-transform duration-300">
                    {task.icon}
                  </div>
                  <span className="px-3 py-1 rounded-md bg-white/[0.03] text-xs font-mono text-slate-500 group-hover:text-slate-400 tracking-wider uppercase border border-white/[0.06] transition-colors">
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

              <div className="mt-auto w-full border-t border-white/[0.06] pt-5 relative z-10">
                <a
                  href={task.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl glass-card hover:bg-blue-500/10 hover:border-blue-500/20 text-slate-400 hover:text-blue-400 text-sm font-semibold transition-all duration-300"
                >
                  Lihat Pekerjaan
                  <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* PDF Viewer Modal (Portaled to body) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedPdf && (
              <motion.div
                key="pdf-viewer-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedPdf(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-[#030014]/85 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label="Pratinjau Dokumen Kredensial"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl h-[85vh] bg-[#0a0a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
                >
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] bg-[#030014]/80">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">📄</span>
                      <h3 className="text-sm font-bold text-slate-200">Pratinjau Dokumen Kredensial</h3>
                    </div>
                    <div className="flex items-center gap-4">
                      <a
                        href={selectedPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors hidden sm:block"
                      >
                        Buka di Tab Baru ↗
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedPdf(null)}
                        className="px-3 py-1.5 rounded-lg glass-card hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-colors flex items-center gap-2 text-xs font-bold cursor-pointer"
                      >
                        Tutup ✕
                      </button>
                    </div>
                  </div>

                  {/* PDF iframe */}
                  <div className="flex-1 w-full h-full bg-[#030014] relative">
                    <iframe
                      src={`${selectedPdf}#view=FitH`}
                      className="absolute inset-0 w-full h-full border-none"
                      title="Sertifikat Viewer"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}