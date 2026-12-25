"use client";

import React, { useRef, useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Eye,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Notebook,
  Presentation,
  X,
} from "lucide-react";
import { finalProjects, minitasks } from "@/data/pelatihan";
import { useTime } from "@/context/TimeContext";

const emptySubscribe = () => () => {};

/* Animation variants */
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.06 } },
};

/* Scroll-reveal wrapper */
function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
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

function FinalProjectIcon({ iconKey }: { iconKey: "database" | "code" | "chart" }) {
  switch (iconKey) {
    case "database":
      return <Database className="w-5 h-5" />;
    case "code":
      return <Code2 className="w-5 h-5" />;
    case "chart":
      return <BarChart3 className="w-5 h-5" />;
  }
}

function MinitaskIcon({
  iconKey,
}: {
  iconKey: "presentation" | "sheet" | "notebook";
}) {
  switch (iconKey) {
    case "presentation":
      return <Presentation className="w-5 h-5 text-[#fd9fcb]" />;
    case "sheet":
      return <FileSpreadsheet className="w-5 h-5 text-[#02d95c]" />;
    case "notebook":
      return <Notebook className="w-5 h-5 text-[#eaf5f5]" />;
  }
}

export default function DetailPelatihan() {
  const { currentYear } = useTime();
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

  const scrollCarousel = (
    direction: "left" | "right",
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const credentialCards = [
    {
      icon: Award,
      badge: "Best Project",
      badgeClass: "bg-[#421e32] text-[#fd429c]",
      title: "Best Final Project Team",
      desc: "Penghargaan tim terbaik atas penyusunan solusi bisnis strategis berbasis data.",
      number: "No: 321050/DTA/LM/6/2026",
      buttonLabel: "Lihat Sertifikat",
      pdf: "/sertifikat-best-team.pdf",
      iconWrap: "bg-[#421e32] text-[#fd9fcb]",
      cardBg: "bg-[#171116] border-[#fd9fcb]/25",
    },
    {
      icon: GraduationCap,
      badge: "Official",
      badgeClass: "bg-[#252529] text-[#eaf5f5]",
      title: "Certificate of Completion",
      desc: "Sertifikat kelulusan kurikulum penuh Fullstack Intensive Bootcamp Data Analysis.",
      number: "ID: MS-4/6/2026-09xC...",
      buttonLabel: "Lihat Sertifikat",
      pdf: "/sertifikat-completion.pdf",
      iconWrap: "bg-[#252529] text-[#eaf5f5]",
      cardBg: "bg-[#19191b] border-[#303032]",
    },
    {
      icon: BarChart3,
      badge: "Academic",
      badgeClass: "bg-[#183526] text-[#02d95c]",
      title: "Certificate of Mastery",
      desc: "Rapor evaluasi dan penilaian komprehensif seluruh rangkaian pengerjaan proyek.",
      number: "No: 320952/DTA/LM/6/2026",
      buttonLabel: "Lihat Dokumen",
      pdf: "/sertifikat-rapor.pdf",
      iconWrap: "bg-[#183526] text-[#02d95c]",
      cardBg: "bg-[#19191b] border-[#303032]",
    },
  ];

  return (
    <main className="min-h-screen bg-[#101012] text-[#f7f4ef] font-sans overflow-x-hidden flex flex-col">
      {/* Sticky Dark Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-[#101012]/90 backdrop-blur-md border-b border-[#28282a]">
        <div className="max-w-[1240px] mx-auto px-6 h-[76px] flex items-center justify-between">
          <Link
            href="/#training"
            className="group flex items-center gap-2 text-[#c2c2c1] hover:text-[#fcfbf9] transition-colors text-[14px] font-medium"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="text-[12px] font-mono text-[#a3a3a3] tabular-nums">
            MySkill · Batch 27
          </span>
        </div>
      </nav>

      {/* Hero Band with Grainy Aura */}
      <section className="relative w-full overflow-hidden pt-16 pb-16 px-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 suno-aura-hero pointer-events-none opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 suno-grain pointer-events-none opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#101012] pointer-events-none"
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#183526] text-[#02d95c] text-[11px] font-semibold mb-5 uppercase tracking-[0.06em]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#02d95c]" aria-hidden="true" />
            Completed Bootcamp
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="font-serif font-normal text-[44px] sm:text-[56px] md:text-[68px] tracking-[-0.025em] leading-[1.04] text-[#f7f4ef] mb-8"
          >
            Data Analysis: <span className="italic text-[#c2c2c1]">Fullstack Intensive</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="bg-[#19191b]/90 backdrop-blur-md rounded-[20px] border border-[#303032] p-6 sm:p-7"
          >
            <p className="text-[#c2c2c1] text-[15px] leading-[1.7]">
              Program{" "}
              <span className="text-[#f7f4ef] font-medium">
                Bootcamp Data Analysis: Fullstack Intensive
              </span>{" "}
              di MySkill membekali saya dengan kompetensi analitik{" "}
              <em className="not-italic text-[#f7f4ef] font-medium">end-to-end</em>. Mulai dari{" "}
              <span className="text-[#eaf5f5] font-medium">business problem solving</span>,
              pengolahan statistik, hingga manipulasi data skala besar menggunakan{" "}
              <span className="text-[#fd9fcb] font-medium">SQL tingkat lanjut</span>. Melalui
              berbagai studi kasus dan tiga proyek akhir, saya mengasah kemampuan pengolahan data
              dengan <span className="text-[#02d95c] font-medium">Python (Pandas)</span> serta
              perancangan visualisasi interaktif yang bermuara pada{" "}
              <span className="text-[#f7b277] font-medium">business storytelling</span> untuk
              merumuskan rekomendasi strategis berbasis data.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Verified Credentials */}
      <Section className="max-w-5xl w-full mx-auto px-6 py-16">
        <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3 mb-8">
          <CheckCircle2 className="w-5 h-5 text-[#02d95c]" />
          <h2 className="font-serif font-normal text-[34px] md:text-[42px] text-[#f7f4ef] tracking-[-0.02em] leading-none">
            Verified Credentials &amp; Awards
          </h2>
        </motion.div>

        <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {credentialCards.map((cred, idx) => {
            const Icon = cred.icon;
            return (
              <motion.article
                key={cred.title}
                variants={fadeUp}
                custom={idx + 1}
                className={`rounded-[24px] border p-6 suno-card-hover flex flex-col justify-between ${cred.cardBg}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <div
                      className={`w-11 h-11 rounded-[12px] flex items-center justify-center ${cred.iconWrap}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-[6px] ${cred.badgeClass}`}
                    >
                      {cred.badge}
                    </span>
                  </div>
                  <h3 className="text-[18px] font-medium text-[#fcfbf9] mb-1.5">
                    {cred.title}
                  </h3>
                  <p className="text-[13.5px] text-[#a3a3a3] mb-5 leading-[1.6]">
                    {cred.desc}
                  </p>
                </div>

                <div className="border-t border-[#28282a] pt-4 mt-2">
                  <p className="text-[11px] text-[#a3a3a3] font-mono tabular-nums mb-3.5 truncate">
                    {cred.number}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPdf(cred.pdf)}
                    className="w-full h-10 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[13.5px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{cred.buttonLabel}</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Section>

      {/* Final Projects Carousel */}
      <Section className="max-w-[1240px] mx-auto w-full px-6 py-20 border-t border-[#28282a]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div variants={fadeUp} custom={0}>
            <h2 className="font-serif font-normal text-[38px] md:text-[48px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06]">
              Final Project <span className="text-[#a3a3a3] italic">Bootcamp</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="flex items-center gap-2 self-end sm:self-auto"
          >
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir, finalProjectRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
              >
                {dir === "left" ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={finalProjectRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 hide-scrollbar"
        >
          {finalProjects.map((project, index) => (
            <article
              key={index}
              className="w-full sm:w-[375px] flex-shrink-0 snap-start group rounded-[24px] bg-[#19191b] border border-[#303032] overflow-hidden suno-card-hover flex flex-col justify-between"
            >
              <div
                className={`px-6 py-6 border-b border-[#28282a] flex items-center justify-between ${project.coverAura}`}
              >
                <div
                  className={`w-11 h-11 rounded-[12px] bg-[#19191b]/85 border border-white/10 flex items-center justify-center ${project.accentText}`}
                >
                  <FinalProjectIcon iconKey={project.iconKey} />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-[6px] border text-[11px] font-mono font-semibold uppercase ${project.tagClass}`}
                >
                  {project.kategori}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="mb-6">
                  <p
                    className={`text-[11px] font-mono uppercase tracking-[0.05em] mb-2 ${project.accentText}`}
                  >
                    {project.format}
                  </p>
                  <h3 className="text-[20px] font-medium text-[#fcfbf9] mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-[#a3a3a3] text-[14px] leading-[1.6] line-clamp-4">
                    {project.desc}
                  </p>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full h-10 px-5 rounded-full bg-[#313032] hover:bg-[#f7f4ef] text-[#f7f4ef] hover:text-[#101012] text-[13.5px] font-medium transition-colors"
                >
                  <span>Lihat Project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </Section>

      {/* Minitask Carousel */}
      <Section className="max-w-[1240px] mx-auto w-full px-6 py-20 border-t border-[#28282a]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div variants={fadeUp} custom={0}>
            <h2 className="font-serif font-normal text-[38px] md:text-[48px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06]">
              Minitask <span className="text-[#a3a3a3] italic">Bootcamp</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="flex items-center gap-2 self-end sm:self-auto"
          >
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir, minitaskRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
              >
                {dir === "left" ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={minitaskRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 hide-scrollbar"
        >
          {minitasks.map((task) => (
            <article
              key={task.sesi}
              className="w-[85vw] sm:w-[330px] flex-shrink-0 snap-start p-6 rounded-[24px] bg-[#19191b] border border-[#303032] suno-card-hover flex flex-col justify-between min-h-[330px]"
            >
              <div className="mb-6">
                <div className="flex justify-between items-start mb-5">
                  <div className="w-10 h-10 rounded-[12px] bg-[#252529] border border-[#303032] flex items-center justify-center">
                    <MinitaskIcon iconKey={task.iconKey} />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-[6px] bg-[#252529] border border-[#303032] text-[11px] font-mono text-[#c2c2c1] uppercase">
                    {task.sesi}
                  </span>
                </div>

                <h3 className="text-[17px] font-medium text-[#fcfbf9] mb-2 leading-snug">
                  {task.title}
                </h3>
                <span
                  className={`inline-block text-[11px] font-medium mb-3 px-2 py-0.5 rounded-[6px] border ${task.color}`}
                >
                  {task.format}
                </span>
                <p className="text-[#a3a3a3] text-[13.5px] leading-[1.6] line-clamp-4">
                  {task.desc}
                </p>
              </div>

              <div className="mt-auto border-t border-[#28282a] pt-4">
                <a
                  href={task.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full text-[13.5px] font-medium text-[#f7f4ef] hover:text-[#fd9fcb] transition-colors"
                >
                  <span>Lihat Pekerjaan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#28282a] py-8 text-center bg-[#101012]">
        <p className="text-[#a3a3a3] text-[12px] font-mono">
          &copy; {currentYear} Digra Murtaza Izham · Built with Next.js &amp; Framer Motion
        </p>
      </footer>

      {/* Dark Suno PDF Viewer Modal (Portaled to body) */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedPdf && (
              <motion.div
                key="pdf-viewer-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={() => setSelectedPdf(null)}
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
                role="dialog"
                aria-modal="true"
                aria-label="Pratinjau Dokumen Kredensial"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl h-[85vh] bg-[#19191b] border border-[#303032] rounded-[24px] overflow-hidden flex flex-col"
                >
                  {/* Modal Header */}
                  <div className="flex items-center justify-between px-6 py-4 border-b border-[#28282a] bg-[#141416]">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#fd9fcb]" />
                      <h3 className="text-[14px] font-medium text-[#fcfbf9]">
                        Pratinjau Dokumen Kredensial
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <a
                        href={selectedPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-medium text-[#fd9fcb] hover:text-[#f7f4ef] transition-colors hidden sm:inline-flex items-center gap-1"
                      >
                        <span>Buka di Tab Baru</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedPdf(null)}
                        className="px-4 py-1.5 rounded-full border border-[#303032] bg-[#1c1c1f] hover:bg-[#313032] text-[#f7f4ef] transition-colors flex items-center gap-1.5 text-[13px] font-medium cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Tutup</span>
                      </button>
                    </div>
                  </div>

                  {/* PDF iframe */}
                  <div className="flex-1 w-full h-full bg-[#101012] relative">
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
