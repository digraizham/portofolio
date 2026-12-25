"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { showcaseProjects, type AccentColor } from "../../data/experience";
import { ProjectIcon } from "../../components/ProjectIcon";
import { useTime } from "@/context/TimeContext";

/* Custom GitHub Icon */
const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const accentMap: Record<
  AccentColor,
  {
    coverBg: string;
    badge: string;
    iconText: string;
    dot: string;
  }
> = {
  blue: {
    coverBg:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(234,245,245,0.18),rgba(25,25,27,0.96)_68%)]",
    badge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    iconText: "text-[#eaf5f5]",
    dot: "bg-[#eaf5f5]",
  },
  cyan: {
    coverBg:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(234,245,245,0.18),rgba(25,25,27,0.96)_68%)]",
    badge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    iconText: "text-[#eaf5f5]",
    dot: "bg-[#eaf5f5]",
  },
  purple: {
    coverBg:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(230,68,104,0.28),rgba(23,17,22,0.96)_68%)]",
    badge: "bg-[#421e32] text-[#fd9fcb] border-[#fd429c]/25",
    iconText: "text-[#fd9fcb]",
    dot: "bg-[#fd429c]",
  },
  emerald: {
    coverBg:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(2,217,92,0.20),rgba(20,30,24,0.95)_68%)]",
    badge: "bg-[#183526] text-[#02d95c] border-[#02d95c]/25",
    iconText: "text-[#02d95c]",
    dot: "bg-[#02d95c]",
  },
  amber: {
    coverBg:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(230,97,33,0.28),rgba(32,22,18,0.95)_68%)]",
    badge: "bg-[#3a2216] text-[#f7b277] border-[#e66121]/30",
    iconText: "text-[#f7b277]",
    dot: "bg-[#e66121]",
  },
};

export default function ProyekPage() {
  const { currentYear } = useTime();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  /* Sync selected project from URL hash (e.g., /proyek#docxform-rekom-skema) */
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const foundIndex = showcaseProjects.findIndex((p) => p.id === hash);
      if (foundIndex >= 0) {
        setCurrentIndex(foundIndex);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectProject = (index: number) => {
    if (index === currentIndex) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    const target = showcaseProjects[index];
    if (target && typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${target.id}`);
    }
  };

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => {
      const nextIdx = (prev + 1) % showcaseProjects.length;
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${showcaseProjects[nextIdx].id}`);
      }
      return nextIdx;
    });
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => {
      const prevIdx =
        (prev - 1 + showcaseProjects.length) % showcaseProjects.length;
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${showcaseProjects[prevIdx].id}`);
      }
      return prevIdx;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const currentProject = showcaseProjects[currentIndex];
  const accent = accentMap[currentProject.accentColor];

  return (
    <main className="min-h-screen bg-[#101012] text-[#f7f4ef] font-sans w-full max-w-[100vw] overflow-x-hidden flex flex-col">
      {/* Sticky Dark Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-[#101012]/90 backdrop-blur-md border-b border-[#28282a]">
        <div className="max-w-[1240px] mx-auto px-6 h-[76px] flex items-center justify-between">
          <Link
            href="/#projects"
            className="group flex items-center gap-2 text-[#c2c2c1] hover:text-[#fcfbf9] transition-colors text-[14px] font-medium"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Kembali ke Beranda</span>
          </Link>
          <span className="text-[12px] font-mono text-[#c2c2c1] tabular-nums bg-[#19191b] border border-[#303032] px-3 py-1 rounded-full">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(showcaseProjects.length).padStart(2, "0")}
          </span>
        </div>
      </nav>

      {/* Header Band with Subtle Aura */}
      <section className="relative w-full overflow-hidden border-b border-[#28282a] py-12 md:py-16 px-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 suno-aura-band pointer-events-none opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 suno-grain pointer-events-none opacity-75"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[#421e32] text-[11px] font-semibold text-[#fd9fcb] mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#fd429c]" aria-hidden="true" />
            Featured Works &amp; Internal Analytics
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-serif font-normal text-[44px] md:text-[60px] tracking-[-0.025em] leading-[1.06] text-[#f7f4ef] mb-7"
          >
            Project <span className="text-[#a3a3a3] italic">Showcase</span>
          </motion.h1>

          {/* Suno Pill Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto"
          >
            {showcaseProjects.map((proj, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => selectProject(idx)}
                  className={`inline-flex items-center gap-1.5 px-4 h-9 rounded-full text-[13px] font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-[#f7f4ef] text-[#101012] border-[#f7f4ef]"
                      : "bg-[#19191b]/80 text-[#c2c2c1] border-[#303032] hover:bg-[#252529] hover:text-[#fcfbf9]"
                  }`}
                >
                  {proj.isConfidential && (
                    <Lock
                      className={`w-3 h-3 ${
                        active ? "text-[#101012]" : "text-[#fd429c]"
                      }`}
                    />
                  )}
                  <span className="truncate max-w-[180px]">{proj.title}</span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Showcase Card Section */}
      <section className="max-w-[1240px] w-full mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col items-center flex-1">
        <div className="relative w-full max-w-5xl flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentProject.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <div className="bg-[#19191b] rounded-[24px] overflow-hidden border border-[#303032] flex flex-col md:flex-row">
                {/* Visual Left Column */}
                <div
                  className={`w-full md:w-[35%] p-8 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#28282a] flex-shrink-0 min-h-[260px] gap-5 ${accent.coverBg}`}
                >
                  <div
                    className={`w-28 h-28 md:w-32 md:h-32 rounded-[20px] border flex items-center justify-center p-5 ${
                      currentProject.logo
                        ? "bg-[#f7f4ef] border-white/20"
                        : "bg-[#19191b]/85 border-white/10"
                    }`}
                  >
                    {currentProject.logo ? (
                      <Image
                        src={currentProject.logo}
                        alt={currentProject.title}
                        width={110}
                        height={110}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <ProjectIcon
                        icon={currentProject.icon}
                        className={`w-14 h-14 ${accent.iconText}`}
                      />
                    )}
                  </div>

                  {/* Category & Organization */}
                  <div className="text-center space-y-2.5">
                    <span className="inline-block px-3 py-1 rounded-[6px] bg-[#252529]/90 border border-[#333335] text-[11px] font-mono font-medium uppercase tracking-[0.04em] text-[#f7f4ef]">
                      {currentProject.category}
                    </span>
                    {currentProject.organization && (
                      <p className="text-[12px] text-[#c2c2c1] flex items-center justify-center gap-1.5 leading-snug max-w-[230px] mx-auto">
                        <Building2 className="w-3.5 h-3.5 text-[#a3a3a3] flex-shrink-0" />
                        <span>{currentProject.organization}</span>
                      </p>
                    )}
                    {currentProject.isConfidential && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#421e32] text-[#fd429c] text-[11px] font-semibold">
                        <Lock className="w-3 h-3" />
                        Internal / Confidential
                      </div>
                    )}
                  </div>
                </div>

                {/* Info Right Column */}
                <div className="w-full md:w-[65%] p-6 md:p-10 flex flex-col justify-between bg-[#19191b]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-[6px] border text-[11px] font-mono font-semibold tabular-nums ${accent.badge}`}
                      >
                        {currentProject.year}
                      </span>
                      <span className="text-[#a3a3a3] text-[12.5px] font-mono">
                        / {currentProject.role}
                      </span>
                    </div>

                    <h2 className="text-[26px] md:text-[32px] font-medium text-[#fcfbf9] tracking-[-0.015em] mb-3 leading-tight">
                      {currentProject.title}
                    </h2>
                    <p className="text-[#c2c2c1] text-[15px] leading-[1.65] mb-6">
                      {currentProject.desc}
                    </p>

                    {/* Key Points */}
                    <div className="space-y-2.5 mb-6">
                      {currentProject.points.map((point, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 text-[14px] text-[#f7f4ef]"
                        >
                          <span
                            className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${accent.dot}`}
                            aria-hidden="true"
                          />
                          <span className="leading-[1.6]">{point}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-7">
                      {currentProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-[6px] bg-[#252529] border border-[#303032] text-[12px] font-mono text-[#c2c2c1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons OR Confidential Notice */}
                  <div className="flex flex-wrap gap-3 border-t border-[#28282a] pt-6 mt-auto">
                    {currentProject.isConfidential ? (
                      <div className="w-full p-4 rounded-[14px] bg-[#421e32]/55 border border-[#fd429c]/25 flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-[#fd429c] flex-shrink-0 mt-0.5" />
                        <p className="text-[13px] text-[#f7f4ef] leading-[1.6]">
                          <span className="text-[#fd9fcb] font-semibold">
                            Akses Terbatas (Internal / Confidential):
                          </span>{" "}
                          {currentProject.confidentialityNote ??
                            "Data asli, spreadsheet, dan repositori internal tidak dipublikasikan demi menjaga kerahasiaan instansi."}
                        </p>
                      </div>
                    ) : (
                      <>
                        {currentProject.githubUrl && (
                          <a
                            href={currentProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[14px] font-medium transition-colors"
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>GitHub Repo</span>
                          </a>
                        )}
                        {currentProject.presentationUrl && (
                          <a
                            href={currentProject.presentationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#333335] bg-[#252529] hover:bg-[#313032] text-[#fcfbf9] text-[14px] font-medium transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>Presentasi Bisnis</span>
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Desktop Carousel Arrows */}
          <div className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-14 -right-14 justify-between z-20 pointer-events-none">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Proyek sebelumnya"
              className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors pointer-events-auto cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Proyek selanjutnya"
              className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors pointer-events-auto cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Indicators + Mobile Arrows */}
        <div className="flex items-center gap-4 mt-8">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Proyek sebelumnya"
            className="lg:hidden w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex gap-2">
            {showcaseProjects.map((proj, i) => (
              <button
                key={proj.id}
                type="button"
                aria-label={`Proyek ${i + 1}: ${proj.title}`}
                onClick={() => selectProject(i)}
                className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                  i === currentIndex
                    ? "w-10 bg-[#f7f4ef]"
                    : "w-4 bg-[#303032] hover:bg-[#555558]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Proyek selanjutnya"
            className="lg:hidden w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-[#28282a] py-8 text-center bg-[#101012]">
        <p className="text-[#a3a3a3] text-[12px] font-mono">
          &copy; {currentYear} Digra Murtaza Izham · Built with Next.js &amp; Framer Motion
        </p>
      </footer>
    </main>
  );
}
