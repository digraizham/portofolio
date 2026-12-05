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
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const accentMap: Record<
  AccentColor,
  {
    bg: string;
    glow: string;
    badge: string;
    border: string;
    iconText: string;
    chip: string;
  }
> = {
  blue: {
    bg: "bg-blue-500",
    glow: "from-blue-500/15",
    badge: "bg-blue-500 text-black",
    border: "border-blue-500/25",
    iconText: "text-blue-400",
    chip: "border-blue-500/20 text-blue-300 bg-blue-500/[0.06]",
  },
  cyan: {
    bg: "bg-cyan-500",
    glow: "from-cyan-500/15",
    badge: "bg-cyan-400 text-black",
    border: "border-cyan-500/25",
    iconText: "text-cyan-400",
    chip: "border-cyan-500/20 text-cyan-300 bg-cyan-500/[0.06]",
  },
  purple: {
    bg: "bg-purple-500",
    glow: "from-purple-500/15",
    badge: "bg-purple-400 text-black",
    border: "border-purple-500/25",
    iconText: "text-purple-400",
    chip: "border-purple-500/20 text-purple-300 bg-purple-500/[0.06]",
  },
  emerald: {
    bg: "bg-emerald-500",
    glow: "from-emerald-500/15",
    badge: "bg-emerald-500 text-black",
    border: "border-emerald-500/25",
    iconText: "text-emerald-400",
    chip: "border-emerald-500/20 text-emerald-300 bg-emerald-500/[0.06]",
  },
  amber: {
    bg: "bg-amber-500",
    glow: "from-amber-500/15",
    badge: "bg-amber-500 text-black",
    border: "border-amber-500/25",
    iconText: "text-amber-400",
    chip: "border-amber-500/20 text-amber-300 bg-amber-500/[0.06]",
  },
};

export default function ProyekPage() {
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
      x: dir > 0 ? 400 : -400,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, type: "spring", stiffness: 280, damping: 30 },
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 400 : -400,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3 },
    }),
  };

  const currentProject = showcaseProjects[currentIndex];
  const accent = accentMap[currentProject.accentColor];

  return (
    <main className="min-h-screen bg-[#030014] text-slate-300 font-sans w-full max-w-[100vw] overflow-x-hidden relative flex flex-col">
      {/* Dynamic Background Aura */}
      <div className="fixed inset-0 pointer-events-none z-0 gradient-mesh" />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProject.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className={`fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_40%,_var(--tw-gradient-stops))] ${accent.glow} via-transparent to-transparent`}
        />
      </AnimatePresence>

      {/* Navigation */}
      <nav className="sticky top-0 w-full z-50 bg-[#030014]/60 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="group flex items-center gap-2 text-slate-400 hover:text-white transition-all text-sm font-medium"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />{" "}
            Kembali ke Beranda
          </Link>
          <span className="text-[11px] font-mono text-slate-500">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(showcaseProjects.length).padStart(2, "0")}
          </span>
        </div>
      </nav>

      {/* Header */}
      <section className="max-w-6xl w-full mx-auto px-6 pt-10 pb-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-[10px] font-mono text-white/60 mb-5 uppercase tracking-[0.2em]"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
          Featured Works & Internal Analytics
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6"
        >
          Project <span className="text-slate-500">Showcase</span>
        </motion.h1>

        {/* Quick Project Selector Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto"
        >
          {showcaseProjects.map((proj, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => selectProject(idx)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer border ${
                  active
                    ? "bg-white text-black border-white shadow-lg shadow-white/10 font-semibold"
                    : "bg-white/[0.03] text-slate-400 border-white/[0.07] hover:text-white hover:bg-white/[0.07]"
                }`}
              >
                {proj.isConfidential && (
                  <Lock
                    className={`w-3 h-3 ${
                      active ? "text-amber-600" : "text-amber-400/80"
                    }`}
                  />
                )}
                <span className="truncate max-w-[180px]">{proj.title}</span>
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* Carousel Section */}
      <section className="max-w-6xl w-full mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center flex-1">
        <div className="relative w-full max-w-5xl flex items-center justify-center py-4">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentProject.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              <div className="glass-card rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border-white/[0.06]">
                {/* Visual (Left) */}
                <div className="w-full md:w-[34%] bg-white/[0.02] p-8 md:p-10 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-white/[0.06] flex-shrink-0 min-h-[260px] gap-5">
                  <div className="relative w-28 h-28 md:w-36 md:h-36 group">
                    <div
                      className={`absolute inset-0 blur-2xl opacity-20 group-hover:opacity-40 transition-all duration-500 ${accent.bg}`}
                    />
                    <div
                      className={`relative glass-card p-5 md:p-6 rounded-2xl h-full w-full flex items-center justify-center border ${accent.border}`}
                    >
                      {currentProject.logo ? (
                        <Image
                          src={currentProject.logo}
                          alt={currentProject.title}
                          width={120}
                          height={120}
                          className="object-contain"
                        />
                      ) : (
                        <ProjectIcon
                          icon={currentProject.icon}
                          className={`w-14 h-14 md:w-16 md:h-16 ${accent.iconText}`}
                        />
                      )}
                    </div>
                  </div>

                  {/* Category & Organization Pill */}
                  <div className="text-center space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider text-slate-300">
                      {currentProject.category}
                    </span>
                    {currentProject.organization && (
                      <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 leading-snug max-w-[220px] mx-auto">
                        <Building2 className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
                        <span>{currentProject.organization}</span>
                      </p>
                    )}
                    {currentProject.isConfidential && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                        <Lock className="w-3 h-3" />
                        Internal / Confidential
                      </div>
                    )}
                  </div>
                </div>

                {/* Info (Right) */}
                <div className="w-full md:w-[66%] p-6 md:p-10 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                    >
                      {currentProject.year}
                    </span>
                    <span className="text-slate-400 text-xs font-mono">
                      / {currentProject.role}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">
                    {currentProject.title}
                  </h2>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                    {currentProject.desc}
                  </p>

                  {/* Key Points */}
                  <div className="space-y-2.5 mb-6">
                    {currentProject.points.map((point, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-300"
                      >
                        <div className="mt-2 w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {currentProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons OR Confidential Notice */}
                  <div className="flex flex-wrap gap-3 border-t border-white/[0.06] pt-6 mt-auto">
                    {currentProject.isConfidential ? (
                      <div className="w-full p-4 rounded-2xl bg-amber-500/[0.06] border border-amber-500/20 flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-300 leading-relaxed">
                          <span className="text-amber-300 font-semibold">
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
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:bg-white/[0.08] text-white text-xs font-semibold transition-all group/btn"
                          >
                            <GithubIcon className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-colors" />
                            GitHub Repo
                          </a>
                        )}
                        {currentProject.presentationUrl && (
                          <a
                            href={currentProject.presentationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all shadow-lg shadow-amber-500/10"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Presentasi Bisnis
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-left-6 md:-right-6 z-20 pointer-events-none">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Proyek sebelumnya"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-white hover:bg-white/[0.1] transition-all pointer-events-auto shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Proyek selanjutnya"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass-card flex items-center justify-center text-white hover:bg-white/[0.1] transition-all pointer-events-auto shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>

        {/* Indicators */}
        <div className="flex gap-2.5 mt-6 md:mt-8">
          {showcaseProjects.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              aria-label={`Proyek ${i + 1}: ${proj.title}`}
              onClick={() => selectProject(i)}
              className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${
                i === currentIndex
                  ? "w-12 bg-white"
                  : "w-4 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 text-center relative z-10">
        <p className="text-slate-700 text-[10px] font-mono tracking-widest uppercase">
          Built with Next.js & Framer Motion ✨
        </p>
      </footer>
    </main>
  );
}
