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
import { useTime } from "@/context/TimeContext";
import { formatDateRangeId, getScheduleStatus } from "@/lib/time";
import { ProjectIcon } from "./ProjectIcon";

const accentStyles: Record<
  AccentColor,
  {
    iconBg: string;
    iconText: string;
    badge: string;
    numBadge: string;
    aura: string;
  }
> = {
  blue: {
    iconBg: "bg-[#252529] border-[#333335]",
    iconText: "text-[#eaf5f5]",
    badge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    numBadge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    aura: "from-[#eaf5f5]/10 via-transparent to-transparent",
  },
  cyan: {
    iconBg: "bg-[#252529] border-[#333335]",
    iconText: "text-[#eaf5f5]",
    badge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    numBadge: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    aura: "from-[#eaf5f5]/10 via-transparent to-transparent",
  },
  purple: {
    iconBg: "bg-[#421e32] border-[#fd429c]/25",
    iconText: "text-[#fd9fcb]",
    badge: "bg-[#421e32] text-[#fd9fcb] border-[#fd429c]/25",
    numBadge: "bg-[#421e32] text-[#fd9fcb] border-[#fd429c]/25",
    aura: "from-[#e64468]/15 via-transparent to-transparent",
  },
  emerald: {
    iconBg: "bg-[#183526] border-[#02d95c]/25",
    iconText: "text-[#02d95c]",
    badge: "bg-[#183526] text-[#02d95c] border-[#02d95c]/25",
    numBadge: "bg-[#183526] text-[#02d95c] border-[#02d95c]/25",
    aura: "from-[#02d95c]/12 via-transparent to-transparent",
  },
  amber: {
    iconBg: "bg-[#3a2216] border-[#e66121]/30",
    iconText: "text-[#f7b277]",
    badge: "bg-[#3a2216] text-[#f7b277] border-[#e66121]/30",
    numBadge: "bg-[#3a2216] text-[#f7b277] border-[#e66121]/30",
    aura: "from-[#e66121]/16 via-transparent to-transparent",
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const emptySubscribe = () => () => {};

export function ExperienceSection() {
  const { todayIso } = useTime();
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
          className="hidden md:block absolute left-[21px] top-6 bottom-6 w-px bg-[#28282a]"
        />

        <div className="space-y-8">
          {workExperiences.map((exp, idx) => {
            const scheduleStatus = getScheduleStatus(
              todayIso,
              exp.startDate,
              exp.endDate
            );
            const isCurrent = scheduleStatus === "ongoing";
            const periodLabel = formatDateRangeId(
              exp.startDate,
              exp.endDate,
              scheduleStatus
            );

            return (
              <motion.div
                key={exp.id}
                variants={cardVariants}
                custom={idx + 1}
                className="relative md:pl-16"
              >
                {/* Timeline Node (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-0 top-7 w-[44px] h-[44px] rounded-full border items-center justify-center z-10 ${
                    isCurrent
                      ? "bg-[#421e32] border-[#fd9fcb]/35 text-[#fd9fcb]"
                      : "bg-[#19191b] border-[#303032] text-[#a3a3a3]"
                  }`}
                >
                  {isCurrent ? (
                    <Briefcase className="w-4 h-4" />
                  ) : (
                    <Building2 className="w-4 h-4" />
                  )}
                </div>

                {/* Experience Card (Suno Plan / Premier Plan Card) */}
                <div
                  className={
                    isCurrent
                      ? "relative rounded-[24px] bg-[#171116] border border-[#fd9fcb]/25 p-6 sm:p-8 overflow-hidden"
                      : "relative rounded-[24px] bg-[#19191b] border border-[#303032] p-6 sm:p-8 overflow-hidden"
                  }
                >
                  {/* Top Row: Role, Organization & Period Metadata */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 mb-6 border-b border-[#28282a]">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[6px] bg-[#183526] text-[#02d95c] text-[11px] font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#02d95c]" />
                            Sedang Berlangsung
                          </span>
                        )}
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-[6px] bg-[#252529] border border-[#303032] text-[#c2c2c1] text-[11px] font-medium">
                          {exp.status}
                        </span>
                        {exp.program && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-[6px] bg-[#421e32] text-[#fd429c] text-[11px] font-semibold">
                            {exp.program}
                          </span>
                        )}
                      </div>

                      <h3 className="text-[24px] sm:text-[28px] font-medium text-[#fcfbf9] tracking-[-0.015em] leading-snug">
                        {exp.role}
                      </h3>

                      <div className="space-y-1">
                        <p className="text-[#f7f4ef] font-medium text-sm sm:text-[15px] flex items-center gap-2">
                          <Building2 className="w-4 h-4 flex-shrink-0 text-[#fd9fcb]" />
                          <span>{exp.organization}</span>
                        </p>
                        {exp.subOrganization && (
                          <p className="text-[13px] text-[#a3a3a3] pl-6">
                            {exp.subOrganization}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Meta Pills */}
                    <div className="flex flex-row flex-wrap lg:flex-col lg:items-end gap-2 text-xs">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#252529] border border-[#303032] text-[#f7f4ef] font-mono tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-[#a3a3a3]" />
                        <span>{periodLabel}</span>
                      </div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[#a3a3a3]">
                      <MapPin className="w-3.5 h-3.5 text-[#a3a3a3]" />
                      <span>{exp.location}</span>
                    </div>
                    {exp.documentLink && (
                      <a
                        href={exp.documentLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#303032] bg-white/[0.04] hover:bg-white/[0.09] text-[#fcfbf9] font-medium transition-colors"
                      >
                        <span>{exp.documentLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Overview */}
                <p className="text-[#c2c2c1] text-sm sm:text-[15px] leading-[1.65] mb-6 max-w-3xl">
                  {exp.overview}
                </p>

                {/* Interactive Project Cards Grid */}
                {exp.projects && exp.projects.length > 0 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-[#a3a3a3]">
                        <Layers className="w-3.5 h-3.5 text-[#fd9fcb]" />
                        <span>Proyek Utama ({exp.projects.length})</span>
                      </div>
                      {exp.confidentialBanner && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#fd429c] bg-[#421e32] px-2.5 py-0.5 rounded-[6px] font-medium">
                          <Lock className="w-3 h-3" />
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
                            className="group/card text-left p-5 rounded-[20px] bg-[#19191b] hover:bg-[#222226] border border-[#303032] hover:border-white/20 transition-all duration-200 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f4ef] cursor-pointer"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3 mb-3.5">
                                <div
                                  className={`w-10 h-10 rounded-[12px] border flex items-center justify-center flex-shrink-0 ${style.iconBg} ${style.iconText}`}
                                >
                                  <ProjectIcon
                                    icon={project.icon}
                                    className="w-5 h-5"
                                  />
                                </div>
                                {project.isConfidential && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-[#421e32] text-[#fd9fcb] text-[11px] font-medium">
                                    <Lock className="w-2.5 h-2.5 text-[#fd429c]" />
                                    Internal
                                  </span>
                                )}
                              </div>

                              <p className="text-[11px] font-mono uppercase tracking-[0.04em] text-[#a3a3a3] mb-1">
                                {project.category}
                              </p>
                              <h4 className="text-[17px] font-medium text-[#f7f4ef] mb-2 leading-snug">
                                {project.shortTitle}
                              </h4>
                              <p className="text-[#a3a3a3] text-[13.5px] leading-[1.55] line-clamp-2 mb-4">
                                {project.summary}
                              </p>
                            </div>

                            <div className="pt-3.5 border-t border-[#28282a] flex items-center justify-between text-[13px] font-medium text-[#f7f4ef]">
                              <span>Lihat Ringkasan</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#c2c2c1] group-hover/card:translate-x-1 group-hover/card:text-[#f7f4ef] transition-all" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Structured Task Cards (KIP DKI Jakarta) */}
                {exp.tasks && exp.tasks.length > 0 && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {exp.tasks.map((task) => (
                      <div
                        key={task.title}
                        className="p-5 rounded-[20px] bg-[#252529]/70 border border-[#303032] flex flex-col justify-between gap-4"
                      >
                        <div>
                          <h4 className="text-[12px] font-medium text-[#f7f4ef] uppercase tracking-[0.06em] mb-2 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#fd9fcb]" />
                            {task.title}
                          </h4>
                          <p className="text-[#c2c2c1] text-[14px] leading-[1.6]">
                            {task.desc}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#303032]">
                          {task.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-[6px] bg-[#19191b] border border-[#303032] text-[11px] font-mono text-[#c2c2c1]"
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
            </motion.div>
            );
          })}
        </div>
      </div>

      {/* ===== SUNO DARK PROJECT MODAL (PORTALED TO BODY) ===== */}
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
                  transition={{ duration: 0.16 }}
                  onClick={() => setSelectedProject(null)}
                  className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="modal-project-title"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97, y: 8 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-[24px] bg-[#19191b] border border-[#303032] overflow-x-hidden"
                  >
                    {/* Header with Subtle Aura */}
                    <div
                      className={`relative px-6 pt-6 pb-5 sm:px-7 sm:pt-7 sm:pb-6 border-b border-[#28282a] bg-gradient-to-br ${style.aura}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-12 h-12 rounded-[14px] border flex items-center justify-center flex-shrink-0 ${style.iconBg} ${style.iconText}`}
                          >
                            <ProjectIcon
                              icon={selectedProject.icon}
                              className="w-6 h-6"
                            />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-[6px] border ${style.badge}`}
                              >
                                {selectedProject.category}
                              </span>
                              {selectedProject.isConfidential && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-[#421e32] text-[#fd429c] text-[11px] font-semibold">
                                  <Lock className="w-2.5 h-2.5" />
                                  Internal
                                </span>
                              )}
                            </div>
                            <p className="text-[12px] text-[#a3a3a3]">
                              Dit. P3K3 · Kementerian Ketenagakerjaan RI
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          aria-label="Tutup"
                          className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] flex items-center justify-center text-[#f7f4ef] transition-colors cursor-pointer flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <h3
                        id="modal-project-title"
                        className="text-[22px] sm:text-[24px] font-medium text-[#fcfbf9] tracking-[-0.015em] leading-snug mt-4"
                      >
                        {selectedProject.title}
                      </h3>
                      <p className="text-[14px] text-[#c2c2c1] leading-[1.6] mt-2">
                        {selectedProject.summary}
                      </p>
                    </div>

                    {/* Modal Body */}
                    <div className="px-6 py-5 sm:px-7 sm:py-6 space-y-5 bg-[#19191b]">
                      <div className="space-y-2.5">
                        <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#a3a3a3]">
                          Poin Utama
                        </p>
                        {selectedProject.methodology.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 p-3.5 rounded-[14px] bg-[#252529]/70 border border-[#303032]"
                          >
                            <span
                              className={`w-6 h-6 rounded-[6px] border text-[11px] font-mono font-semibold flex items-center justify-center flex-shrink-0 mt-0.5 tabular-nums ${style.numBadge}`}
                            >
                              {i + 1}
                            </span>
                            <p className="text-[13.5px] text-[#f7f4ef] leading-[1.6]">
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
                            className="px-2.5 py-1 rounded-[6px] bg-[#252529] border border-[#303032] text-[12px] font-mono text-[#c2c2c1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 sm:px-7 bg-[#141416] border-t border-[#28282a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-[12px] text-[#a3a3a3]">
                        <ShieldCheck className="w-4 h-4 text-[#fd429c] flex-shrink-0" />
                        <span>Data asli &amp; kode sumber bersifat rahasia</span>
                      </div>

                      <div className="flex items-center gap-2.5 self-end sm:self-auto">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(null)}
                          className="px-4 py-2 rounded-full border border-[#303032] bg-white/[0.04] hover:bg-white/[0.09] text-[13px] font-medium text-[#fcfbf9] transition-colors cursor-pointer"
                        >
                          Tutup
                        </button>
                        {selectedProject.showcaseId && (
                          <Link
                            href={`/proyek#${selectedProject.showcaseId}`}
                            onClick={() => setSelectedProject(null)}
                            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[13px] font-medium transition-colors"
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
