"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Calendar,
  Layers,
  Lock,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  workExperiences,
  type AccentColor,
  type ExperienceDeliverable,
} from "../data/experience";
import { ProjectIcon } from "./ProjectIcon";

const accentStyles: Record<
  AccentColor,
  {
    iconBg: string;
    iconText: string;
    badge: string;
    borderHover: string;
    glow: string;
    spotlight: string;
    ring: string;
    numBadge: string;
    button: string;
  }
> = {
  blue: {
    iconBg: "bg-blue-500/15 border-blue-400/30",
    iconText: "text-blue-400",
    badge: "bg-blue-500/10 text-blue-300 border-blue-400/25",
    borderHover: "hover:border-blue-400/35",
    glow: "from-blue-500/20 to-cyan-500/10",
    spotlight: "bg-blue-500/20",
    ring: "shadow-[0_24px_80px_-20px_rgba(59,130,246,0.35)]",
    numBadge: "bg-blue-500/15 text-blue-300 border-blue-400/20",
    button:
      "from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-blue-600/25",
  },
  cyan: {
    iconBg: "bg-cyan-500/15 border-cyan-400/30",
    iconText: "text-cyan-400",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-400/25",
    borderHover: "hover:border-cyan-400/35",
    glow: "from-cyan-500/20 to-blue-500/10",
    spotlight: "bg-cyan-500/20",
    ring: "shadow-[0_24px_80px_-20px_rgba(34,211,238,0.35)]",
    numBadge: "bg-cyan-500/15 text-cyan-300 border-cyan-400/20",
    button:
      "from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 shadow-cyan-600/25",
  },
  purple: {
    iconBg: "bg-purple-500/15 border-purple-400/30",
    iconText: "text-purple-400",
    badge: "bg-purple-500/10 text-purple-300 border-purple-400/25",
    borderHover: "hover:border-purple-400/35",
    glow: "from-purple-500/20 to-fuchsia-500/10",
    spotlight: "bg-purple-500/20",
    ring: "shadow-[0_24px_80px_-20px_rgba(168,85,247,0.35)]",
    numBadge: "bg-purple-500/15 text-purple-300 border-purple-400/20",
    button:
      "from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-600/25",
  },
  emerald: {
    iconBg: "bg-emerald-500/15 border-emerald-400/30",
    iconText: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-300 border-emerald-400/25",
    borderHover: "hover:border-emerald-400/35",
    glow: "from-emerald-500/20 to-teal-500/10",
    spotlight: "bg-emerald-500/20",
    ring: "shadow-[0_24px_80px_-20px_rgba(16,185,129,0.35)]",
    numBadge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/20",
    button:
      "from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-600/25",
  },
  amber: {
    iconBg: "bg-amber-500/15 border-amber-400/30",
    iconText: "text-amber-400",
    badge: "bg-amber-500/10 text-amber-300 border-amber-400/25",
    borderHover: "hover:border-amber-400/35",
    glow: "from-amber-500/20 to-orange-500/10",
    spotlight: "bg-amber-500/20",
    ring: "shadow-[0_24px_80px_-20px_rgba(245,158,11,0.3)]",
    numBadge: "bg-amber-500/15 text-amber-300 border-amber-400/20",
    button:
      "from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-amber-500/25",
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

const emptySubscribe = () => () => {};

export function ExperienceSection() {
  const [selectedProject, setSelectedProject] =
    useState<ExperienceDeliverable | null>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <div className="relative">
        {/* Vertical Timeline Rail (Desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[23px] top-6 bottom-6 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/35 to-transparent"
        />

        <div className="space-y-10">
          {workExperiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              variants={cardVariants}
              custom={idx + 1}
              className="relative md:pl-16"
            >
              {/* Timeline Node (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-0 top-7 w-12 h-12 rounded-2xl bg-[#030014] border border-white/10 items-center justify-center z-10 shadow-lg"
              >
                {exp.isCurrent ? (
                  <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-cyan-400 opacity-60" />
                    <Briefcase className="w-4 h-4 text-cyan-300 relative z-10" />
                  </div>
                ) : (
                  <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <Building2 className="w-4 h-4 text-blue-400" />
                  </div>
                )}
              </div>

              {/* Experience Card */}
              <div
                className={
                  exp.isCurrent
                    ? "relative p-px rounded-3xl holo-border shadow-[0_0_50px_-20px_rgba(34,211,238,0.28)]"
                    : "relative rounded-3xl glass-card hover:border-white/15 transition-all duration-500"
                }
              >
                <div
                  className={
                    exp.isCurrent
                      ? "relative p-6 sm:p-8 md:p-10 rounded-[calc(1.5rem-1px)] bg-[#050218]/95 overflow-hidden"
                      : "relative p-6 sm:p-8 md:p-10 rounded-3xl overflow-hidden"
                  }
                >
                  {/* Subtle Corner Aura */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none ${
                      exp.isCurrent ? "bg-cyan-500/[0.08]" : "bg-blue-500/[0.05]"
                    }`}
                  />

                  {/* Top Row: Role, Organization & Period Metadata */}
                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 mb-6 border-b border-white/[0.06]">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {exp.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono font-semibold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Sedang Berlangsung
                          </span>
                        )}
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] font-mono font-semibold uppercase tracking-wider">
                          {exp.status}
                        </span>
                        {exp.program && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-[10px] font-mono font-semibold tracking-wider">
                            {exp.program}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>

                      <div className="space-y-1">
                        <p className="text-cyan-400 font-semibold text-sm sm:text-base flex items-center gap-2">
                          <Building2 className="w-4 h-4 flex-shrink-0 text-cyan-400/80" />
                          <span>{exp.organization}</span>
                        </p>
                        {exp.subOrganization && (
                          <p className="text-xs text-slate-500 pl-6">
                            {exp.subOrganization}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Meta Pills */}
                    <div className="flex flex-row flex-wrap lg:flex-col lg:items-end gap-2.5 text-xs">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-200 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{exp.location}</span>
                      </div>
                      {exp.documentLink && (
                        <a
                          href={exp.documentLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 text-blue-300 hover:text-blue-200 transition-colors font-medium"
                        >
                          <span>{exp.documentLink.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Overview */}
                  <p className="relative z-10 text-slate-400 text-sm sm:text-[15px] leading-relaxed mb-6 max-w-3xl">
                    {exp.overview}
                  </p>

                  {/* Interactive Project Cards Grid */}
                  {exp.projects && exp.projects.length > 0 && (
                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
                          <Layers className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Proyek Utama ({exp.projects.length})</span>
                        </div>
                        {exp.confidentialBanner && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                            <Lock className="w-3 h-3 text-amber-400/80" />
                            <span>Internal · tanpa data asli</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {exp.projects.map((project) => {
                          const style = accentStyles[project.accent];
                          return (
                            <button
                              key={project.id}
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className={`group/card relative text-left p-5 rounded-2xl bg-white/[0.025] hover:bg-white/[0.05] border border-white/[0.07] ${style.borderHover} transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 cursor-pointer`}
                            >
                              <div
                                aria-hidden="true"
                                className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${style.glow} blur-2xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none`}
                              />

                              <div className="relative z-10">
                                <div className="flex items-start justify-between gap-3 mb-3.5">
                                  <div
                                    className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover/card:scale-105 ${style.iconBg} ${style.iconText}`}
                                  >
                                    <ProjectIcon
                                      icon={project.icon}
                                      className="w-5 h-5"
                                    />
                                  </div>
                                  {project.isConfidential && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-slate-400">
                                      <Lock className="w-2.5 h-2.5 text-amber-400/80" />
                                      Internal
                                    </span>
                                  )}
                                </div>

                                <p
                                  className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${style.iconText}`}
                                >
                                  {project.category}
                                </p>
                                <h4 className="text-base font-bold text-white mb-2 leading-snug group-hover/card:text-cyan-100 transition-colors">
                                  {project.shortTitle}
                                </h4>
                                <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed line-clamp-2 mb-4">
                                  {project.summary}
                                </p>
                              </div>

                              <div className="relative z-10 pt-3.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-slate-400 group-hover/card:text-white transition-colors">
                                <span>Lihat Ringkasan</span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover/card:translate-x-1 transition-transform" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Structured Task Cards (KIP DKI Jakarta) */}
                  {exp.tasks && exp.tasks.length > 0 && (
                    <div className="relative z-10 grid md:grid-cols-2 gap-4">
                      {exp.tasks.map((task) => (
                        <div
                          key={task.title}
                          className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-blue-500/25 transition-all duration-300 flex flex-col justify-between gap-4"
                        >
                          <div>
                            <h4 className="text-[11px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-2.5 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                              {task.title}
                            </h4>
                            <p className="text-slate-400 text-sm leading-relaxed">
                              {task.desc}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
                            {task.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-slate-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== REDESIGNED CLEAN PROJECT MODAL (PORTALED TO BODY) ===== */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (() => {
              const style = accentStyles[selectedProject.accent];
              return (
                <motion.div
                  key="experience-project-modal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 z-[9999] bg-[#02010c]/80 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-project-title"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 18 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 30,
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className={`relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-[#0a0720]/95 border border-white/[0.12] ${style.ring} overflow-x-hidden`}
                  >
                    {/* Atmospheric Header Spotlight */}
                    <div className="relative px-6 pt-6 pb-5 sm:px-8 sm:pt-7 sm:pb-6 border-b border-white/[0.07] overflow-hidden">
                      <div
                        aria-hidden="true"
                        className={`absolute -top-20 -left-12 w-60 h-60 rounded-full blur-3xl opacity-45 pointer-events-none ${style.spotlight}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-24 -right-12 w-56 h-56 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
                      />

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-12 h-12 rounded-2xl border flex items-center justify-center flex-shrink-0 shadow-inner ${style.iconBg} ${style.iconText}`}
                          >
                            <ProjectIcon
                              icon={selectedProject.icon}
                              className="w-6 h-6"
                            />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className={`text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.badge}`}
                              >
                                {selectedProject.category}
                              </span>
                              {selectedProject.isConfidential && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-slate-300 text-[10px] font-mono">
                                  <Lock className="w-2.5 h-2.5 text-amber-400" />
                                  Internal
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400">
                              Dit. P3K3 · Kementerian Ketenagakerjaan RI
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          aria-label="Tutup"
                          className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <h3
                        id="modal-project-title"
                        className="relative z-10 text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mt-4"
                      >
                        {selectedProject.title}
                      </h3>
                      <p className="relative z-10 text-sm text-slate-300/90 leading-relaxed mt-2">
                        {selectedProject.summary}
                      </p>
                    </div>

                    {/* Modal Body */}
                    <div className="px-6 py-5 sm:px-8 sm:py-6 space-y-5">
                      {/* 3 Clean Highlight Rows */}
                      <div className="space-y-2.5">
                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500">
                          Poin Utama
                        </p>
                        {selectedProject.methodology.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/[0.025] border border-white/[0.06]"
                          >
                            <span
                              className={`w-6 h-6 rounded-lg border text-[11px] font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5 ${style.numBadge}`}
                            >
                              {i + 1}
                            </span>
                            <p className="text-[13.5px] text-slate-200 leading-relaxed">
                              {item}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Clean Compact Footer */}
                    <div className="px-6 py-4 sm:px-8 bg-white/[0.02] border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-[11.5px] text-slate-400">
                        <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>Data asli & kode sumber bersifat rahasia</span>
                      </div>

                      <div className="flex items-center gap-2.5 self-end sm:self-auto">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
                        >
                          Tutup
                        </button>
                        {selectedProject.showcaseId && (
                          <Link
                            href={`/proyek#${selectedProject.showcaseId}`}
                            onClick={() => setSelectedProject(null)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r text-white text-xs font-semibold transition-all shadow-lg ${style.button}`}
                          >
                            <span>Showcase</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })()}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
