"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Lock } from "lucide-react";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectIcon } from "../components/ProjectIcon";
import { showcaseProjects, type AccentColor } from "../data/experience";
import { techStackCategories } from "../data/techStack";

const projectCardTheme: Record<
  AccentColor,
  {
    gradient: string;
    accentColor: string;
    borderHover: string;
    glowColor: string;
    iconBg: string;
  }
> = {
  blue: {
    gradient: "from-blue-500/20 to-cyan-500/20",
    accentColor: "text-blue-400",
    borderHover: "hover:border-blue-500/30",
    glowColor: "hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.25)]",
    iconBg: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  },
  cyan: {
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
    borderHover: "hover:border-cyan-500/30",
    glowColor: "hover:shadow-[0_0_40px_-10px_rgba(34,211,238,0.25)]",
    iconBg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  },
  purple: {
    gradient: "from-purple-500/20 to-fuchsia-500/20",
    accentColor: "text-purple-400",
    borderHover: "hover:border-purple-500/30",
    glowColor: "hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.25)]",
    iconBg: "bg-purple-500/10 border-purple-500/20 text-purple-400",
  },
  emerald: {
    gradient: "from-emerald-500/20 to-teal-500/20",
    accentColor: "text-emerald-400",
    borderHover: "hover:border-emerald-500/30",
    glowColor: "hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.25)]",
    iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  },
  amber: {
    gradient: "from-amber-500/20 to-orange-500/20",
    accentColor: "text-amber-400",
    borderHover: "hover:border-amber-500/30",
    glowColor: "hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.25)]",
    iconBg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  },
};

/* ===== ANIMATION VARIANTS ===== */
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

/* ===== SECTION WRAPPER (scroll-reveal) ===== */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={stagger}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ===== SECTION HEADER ===== */
function SectionHeader({ title, accent }: { title: string; accent?: string }) {
  return (
    <motion.div variants={fadeUp} custom={0} className="flex items-center gap-5 mb-12">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          {title}
          {accent && <span className="text-slate-500 font-normal ml-2">{accent}</span>}
        </h2>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden md:block" />
    </motion.div>
  );
}

/* ===== MAIN PAGE ===== */
export default function DarkPortfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const carouselRef = useRef<HTMLDivElement>(null);
  const certCarouselRef = useRef<HTMLDivElement>(null);

  /* Scroll progress bar & bottom contact highlight */
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
      if (total > 0 && window.scrollY >= total - 80) {
        setActiveSection("contact");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Active section detection */
  useEffect(() => {
    const sections = ["about", "experience", "projects", "certificates", "credentials", "training", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollCarousel = (direction: "left" | "right", ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const navItems = [
    { href: "#about", label: "Tentang" },
    { href: "#experience", label: "Pengalaman" },
    { href: "#projects", label: "Proyek" },
    { href: "#certificates", label: "Sertifikat" },
    { href: "#credentials", label: "Kredensial" },
    { href: "#training", label: "Pelatihan" },
    { href: "#contact", label: "Kontak" },
  ];

  return (
    <main className="min-h-screen bg-[#030014] text-slate-300 font-sans w-full max-w-[100vw] overflow-x-hidden relative flex flex-col">
      {/* ===== AMBIENT BACKGROUND ===== */}
      <div className="fixed inset-0 pointer-events-none z-0 gradient-mesh" />
      <div className="orb w-[600px] h-[600px] bg-blue-600/[0.07] top-[-10%] left-[-5%]" style={{ animationDelay: "0s" }} />
      <div className="orb w-[500px] h-[500px] bg-purple-600/[0.05] top-[30%] right-[-10%]" style={{ animationDelay: "-7s" }} />
      <div className="orb w-[400px] h-[400px] bg-emerald-600/[0.04] bottom-[10%] left-[20%]" style={{ animationDelay: "-14s" }} />

      {/* ===== NAVIGATION ===== */}
      <nav className="sticky top-0 z-50 w-full">
        {/* Scroll Progress Bar */}
        <div className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 z-50 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
        <div className="bg-[#030014]/60 backdrop-blur-xl border-b border-white/[0.04]">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <Image src="/Logo_nav.PNG" alt="Logo Digra" width={36} height={36} priority
                className="rounded-lg ring-1 ring-white/10 group-hover:ring-blue-500/30 transition-all" />
              <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors hidden sm:block">
                Digra<span className="text-blue-400">.</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-1 text-[13px] font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg transition-all duration-300 ${
                    activeSection === item.href.slice(1)
                      ? "text-blue-400 bg-blue-500/10"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden bg-[#030014]/90 backdrop-blur-xl border-b border-white/[0.04]"
            >
              <div className="flex flex-col px-6 py-3 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeSection === item.href.slice(1)
                        ? "text-blue-400 bg-blue-500/10"
                        : "text-slate-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section id="about" className="relative w-full max-w-6xl mx-auto px-6 min-h-[100dvh] flex flex-col-reverse md:flex-row items-center justify-center md:justify-between gap-12 z-10 pt-24 md:pt-0 pb-20">
        {/* Text */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left space-y-6"
        >
          {/* Status Badge */}
          <motion.div variants={fadeUp} custom={0}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card text-xs font-mono tracking-wider text-slate-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
            </span>
            Available for Work
          </motion.div>

          {/* Main Headline */}
          <motion.h1 variants={fadeUp} custom={1}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Hi, I&apos;m <br className="hidden md:block" />
            <span className="gradient-text">Digra Murtaza Izham</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p variants={fadeUp} custom={2}
            className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed"
          >
            Fresh Graduate S1 Ilmu Komputer dari Universitas Negeri Jakarta. Menggabungkan keahlian{" "}
            <strong className="text-white/90 font-semibold">Data Analysis</strong> dan{" "}
            <strong className="text-white/90 font-semibold">Web Development</strong>{" "}
            untuk menciptakan solusi digital yang efisien dan berbasis data.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/proyek"
              className="group relative px-8 py-3.5 rounded-xl text-white text-sm font-semibold overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 shadow-[0_4px_24px_rgba(59,130,246,0.3)] group-hover:shadow-[0_8px_32px_rgba(59,130,246,0.45)] transition-shadow rounded-xl" />
              <span className="relative flex items-center gap-2">
                Lihat Proyek
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3.5 rounded-xl text-slate-300 hover:text-white text-sm font-semibold glass-card hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-0.5"
            >
              Hubungi Saya
            </Link>
          </motion.div>
        </motion.div>

        {/* Interactive Visual — Bento Info Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex-1 w-full max-w-md relative group"
        >
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none" />

          {/* Code Window */}
          <div className="relative z-10 p-6 rounded-2xl glass-card shadow-2xl shadow-black/20 transform transition-all duration-500 hover:scale-[1.02] md:rotate-1 hover:rotate-0">
            {/* Window Header */}
            <div className="flex items-center gap-2 mb-5 pb-3 border-b border-white/[0.06]">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-[11px] font-mono text-slate-600">profile.ts</span>
            </div>

            {/* Code Content */}
            <pre className="text-xs sm:text-sm font-mono text-slate-400 leading-[1.8] overflow-x-auto">
              <code>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">developer</span> = {"{"}
                {"\n"}
                {"  "}name: <span className="text-emerald-400">&apos;Digra Murtaza&apos;</span>,{"\n"}
                {"  "}role: <span className="text-emerald-400">&apos;Data Analyst & Web Dev&apos;</span>,{"\n"}
                {"  "}degree: <span className="text-emerald-400">&apos;S1 Ilmu Komputer, UNJ&apos;</span>,{"\n"}
                {"  "}stack: [{"\n"}
                {"    "}<span className="text-cyan-400">&apos;Python&apos;</span>,{" "}
                <span className="text-cyan-400">&apos;SQL&apos;</span>,{" "}
                <span className="text-cyan-400">&apos;Pandas&apos;</span>,{"\n"}
                {"    "}<span className="text-cyan-400">&apos;Looker Studio&apos;</span>,{" "}
                <span className="text-cyan-400">&apos;Laravel&apos;</span>,{"\n"}
                {"  "}],{"\n"}
                {"  "}location: <span className="text-emerald-400">&apos;Bogor, ID&apos;</span>,{"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </motion.div>
      </section>

      {/* ===== TECH STACK ===== */}
      <Section id="tech-stack" className="relative w-full max-w-6xl mx-auto px-6 py-20 z-10">
        <SectionHeader title="Tech Stack" accent="& Tools" />

        <div className="space-y-10">
          {techStackCategories.map((category) => (
            <div key={category.id} className="space-y-4">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${category.dotClass}`} />
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-300">
                  {category.label}
                </h3>
                <div className="h-px flex-1 bg-white/[0.06]" />
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono ${category.badgeClass}`}
                >
                  {category.items.length}
                </span>
              </div>

              <motion.div
                variants={stagger}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
              >
                {category.items.map((tool, index) => (
                  <motion.div
                    key={tool.name}
                    variants={fadeUp}
                    custom={index}
                    className="group relative p-5 rounded-2xl glass-card hover-glow transition-all duration-300 flex flex-col items-center justify-center gap-3 hover:-translate-y-1"
                  >
                    <div className="w-11 h-11 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <Image
                        src={tool.url}
                        alt={tool.name}
                        width={44}
                        height={44}
                        className="w-full h-full object-contain drop-shadow-md"
                      />
                    </div>
                    <span className="text-xs font-mono text-slate-400 group-hover:text-slate-200 transition-colors text-center">
                      {tool.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== EXPERIENCE ===== */}
      <Section id="experience" className="max-w-6xl mx-auto px-6 py-20 z-10">
        <SectionHeader title="Pengalaman" accent="Profesional" />
        <ExperienceSection />
      </Section>

      {/* ===== PROJECTS CAROUSEL ===== */}
      <Section id="projects" className="relative w-full max-w-6xl mx-auto px-6 py-20 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <motion.div variants={fadeUp} custom={0} className="flex items-center gap-5 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Featured <span className="text-slate-500 font-normal">Projects</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-3 self-end sm:self-auto">
            <Link
              href="/proyek"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-card text-xs font-medium text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all"
            >
              Semua ({showcaseProjects.length}) →
            </Link>
            {["left", "right"].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir as "left" | "right", carouselRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all active:scale-95 cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
                </svg>
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 hide-scrollbar"
        >
          {showcaseProjects.map((project) => {
            const theme = projectCardTheme[project.accentColor];
            return (
              <div
                key={project.id}
                className={`w-full sm:w-[380px] flex-shrink-0 snap-start group relative p-7 rounded-2xl glass-card ${theme.borderHover} ${theme.glowColor} transition-all duration-500 flex flex-col justify-between hover:-translate-y-1`}
              >
                {/* Background glow */}
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${theme.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                <div className="relative z-10">
                  {/* Top Row: Logo / Icon + Confidential Badge */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    {project.logo ? (
                      <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center p-2.5 group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                        <Image src={project.logo} alt={project.title} width={48} height={48} className="w-full h-full object-contain" />
                      </div>
                    ) : (
                      <div className={`w-14 h-14 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ${theme.iconBg}`}>
                        <ProjectIcon icon={project.icon} className="w-7 h-7" />
                      </div>
                    )}

                    {project.isConfidential && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-mono uppercase tracking-wider">
                        <Lock className="w-3 h-3" />
                        Confidential
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 tracking-tight leading-snug">{project.title}</h3>
                  <p className={`text-[11px] font-mono ${theme.accentColor} mb-4 uppercase tracking-wider`}>
                    {project.role} · {project.year}
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">{project.desc}</p>

                  {/* Top Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="relative z-10 flex items-center justify-between border-t border-white/[0.06] pt-5 mt-auto">
                  <span className="text-xs font-medium text-slate-500 group-hover:text-slate-400 transition-colors">
                    {project.isConfidential ? "Lihat Metodologi" : "Explore Case Study"}
                  </span>
                  <Link
                    href={`/proyek#${project.id}`}
                    aria-label={`Detail ${project.title}`}
                    className="w-9 h-9 rounded-lg glass-card hover:bg-white/[0.08] text-slate-400 hover:text-white flex items-center justify-center transition-all group-hover:translate-x-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </motion.div>
      </Section>

      {/* ===== SERTIFIKAT ===== */}
      <Section id="certificates" className="max-w-6xl mx-auto px-6 py-20 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
          <motion.div variants={fadeUp} custom={0} className="flex items-center gap-5 flex-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Sertifikasi <span className="text-slate-500 font-normal">Profesi</span>
              </h2>
            </div>
            <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-3 self-end sm:self-auto">
            {["left", "right"].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir as "left" | "right", certCarouselRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all active:scale-95 cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
                </svg>
              </button>
            ))}
          </motion.div>
        </div>

        {/* Mobile swipe hint */}
        <div className="md:hidden flex justify-end mb-4">
          <span className="text-xs text-slate-600 italic">Geser untuk melihat semua →</span>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={certCarouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scroll-smooth hide-scrollbar"
        >
          {[
            {
              title: "SQL (Advanced)",
              issuer: "HackerRank",
              date: "8 Mei 2026",
              id: "260B6A6A3F2F",
              link: "https://www.hackerrank.com/certificates/260B6A6A3F2F",
              logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
              tags: ["Advanced Queries", "Window Functions", "Query Optimization"],
            },
            {
              title: "SQL (Intermediate)",
              issuer: "HackerRank",
              date: "7 Mei 2026",
              id: "e2a00482e0b2",
              link: "https://www.hackerrank.com/certificates/e2a00482e0b2",
              logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
              tags: ["Complex Joins", "Subqueries", "Optimization"],
            },
            {
              title: "SQL (Basic)",
              issuer: "HackerRank",
              date: "7 Mei 2026",
              id: "f9a853e5f239",
              link: "https://www.hackerrank.com/certificates/f9a853e5f239",
              logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
              tags: ["Queries", "Aggregation", "Data Types"],
            },
            {
              title: "LOT EPT (TOEFL Prediction)",
              issuer: "Lembaga Bahasa LIA",
              date: "20 Desember 2025",
              id: "00063/LOT EPT-10/12/2025/BGR",
              link: "https://drive.google.com/file/d/137EJPf7UzluLo0IK_S3VM_ObSAM3tOCw/view",
              logo: "https://i0.wp.com/liayogyakarta.com/wp-content/uploads/2019/12/logo-lia.webp",
              tags: ["Score: 520", "English Proficiency"],
            },
          ].map((cert) => (
            <div
              key={cert.id}
              className="min-w-[85vw] sm:min-w-[340px] flex-shrink-0 snap-center group"
            >
              {/* Holographic border wrapper */}
              <div className="relative p-px rounded-2xl holo-border opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                <div className="p-7 rounded-2xl bg-[#030014] flex flex-col justify-between min-h-[380px]">
                  <div>
                    {/* Logo */}
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-5 border border-white/10 p-2 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                      <Image src={cert.logo} alt={cert.issuer} width={40} height={40} className="object-contain" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
                    <p className="text-blue-400 font-medium text-sm mb-4">{cert.issuer}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {cert.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2.5 py-1 bg-white/[0.03] rounded-md text-slate-400 border border-white/[0.06]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Meta */}
                    <div className="text-slate-500 text-xs leading-relaxed space-y-1">
                      <p>ID: <span className="font-mono text-slate-400">{cert.id}</span></p>
                      <p>Diterbitkan: <span className="text-slate-400">{cert.date}</span></p>
                    </div>
                  </div>

                  {/* Action */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full justify-center items-center gap-2 text-sm font-semibold px-4 py-3 bg-white/[0.03] hover:bg-blue-600 text-slate-300 hover:text-white border border-white/[0.06] hover:border-blue-500 rounded-xl transition-all duration-300"
                    >
                      Validasi Sertifikat
                      <span className="text-[10px]">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* ===== PENDIDIKAN ===== */}
      <Section id="credentials" className="max-w-6xl mx-auto px-6 py-20 z-10">
        <SectionHeader title="Latar Belakang" accent="Pendidikan" />

        <motion.div variants={fadeUp} custom={1}>
          <div className="relative p-px rounded-2xl holo-border">
            <div className="relative p-8 md:p-12 rounded-2xl bg-[#030014] flex flex-col lg:flex-row gap-12 items-start">
              {/* Left — Campus Branding */}
              <div className="flex-shrink-0 w-full lg:w-1/3">
                <div className="w-20 h-20 rounded-2xl bg-blue-500/10 flex items-center justify-center text-4xl mb-6 border border-blue-500/20 shadow-[0_0_24px_rgba(59,130,246,0.12)]">
                  🏛️
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Universitas Negeri Jakarta</h3>
                <p className="text-blue-400 font-semibold text-lg mb-6 tracking-wide">Sarjana Ilmu Komputer</p>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Lulus:</span>
                    <span className="text-sm text-slate-300 font-medium">April 2026</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">IPK:</span>
                    <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg shadow-[0_0_12px_rgba(16,185,129,0.1)]">
                      <span className="text-emerald-400 font-bold">3.62 / 4.00</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="https://drive.google.com/file/d/1W-0BVraDHoE7V_6-7okawvTRIzLwduEi/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 text-sm font-bold text-white px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                  >
                    Lihat Ijazah
                    <span className="text-xs group-hover/btn:translate-x-1 transition-transform">↗</span>
                  </a>
                </div>
              </div>

              {/* Right — Academic Focus */}
              <div className="flex-grow w-full border-t lg:border-t-0 lg:border-l border-white/[0.06] lg:pl-12 pt-8 lg:pt-0">
                <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] mb-6">Fokus Akademik & Penelitian</h4>

                <div className="space-y-8">
                  {/* Thesis */}
                  <div>
                    <h5 className="text-white font-bold mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
                      Skripsi / Tugas Akhir
                    </h5>
                    <div className="p-5 rounded-xl glass-card italic leading-relaxed">
                      <p className="text-slate-300 text-sm md:text-base mb-2">
                        &ldquo;Rancang Bangun Modul Manajemen Rekam Medis Elektronik untuk Neonatus dalam Sistem Informasi Telehealth Berbasis Website&rdquo;
                      </p>
                      <p className="text-slate-500 text-xs not-italic">
                        Fokus pada pengembangan sistem manajemen data medis yang aman dan efisien menggunakan Laravel, bertujuan mendigitalisasi pemantauan kesehatan bayi baru lahir secara real-time.
                      </p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h5 className="text-white font-bold mb-3 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
                      Kompetensi Relevan Selama Kuliah
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Fullstack Development (Laravel)",
                        "Database Design (MySQL)",
                        "Python for Data Analysis",
                        "Mobile Framework (Flutter)",
                        "Systems Analysis",
                        "UI/UX Design",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg text-slate-400 text-xs glass-card hover:text-blue-400 hover:border-blue-500/20 transition-all duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* ===== PELATIHAN ===== */}
      <Section id="training" className="max-w-6xl mx-auto px-6 py-20 z-10">
        <SectionHeader title="Pelatihan" accent="& Sertifikasi" />

        <motion.div variants={fadeUp} custom={1}
          className="relative group p-8 md:p-10 rounded-2xl glass-card hover:border-white/10 transition-all duration-500 overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

          {/* Header */}
          <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between mb-8 relative z-10">
            <div className="flex gap-5 items-start">
              <div className="w-14 h-14 rounded-xl bg-white border border-white/10 flex items-center justify-center p-2 flex-shrink-0 shadow-sm">
                <Image src="/MySkill-logo.png" alt="MySkill Logo" width={40} height={40} className="object-contain" />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-3">
                  Data Analysis: Fullstack Intensive
                </h3>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-500">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] uppercase tracking-wider">Batch 27</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] uppercase tracking-wider">Apr — Mei 2026</span>
                </div>
              </div>
            </div>

            {/* CTA Desktop */}
            <div className="hidden md:block">
              <Link href="/pelatihan"
                className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:bg-blue-500/10 text-slate-300 hover:text-blue-400 hover:border-blue-500/20 text-sm font-semibold transition-all"
              >
                Detail & Portofolio
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-400 text-sm leading-relaxed mb-10 max-w-3xl relative z-10">
            Program intensif yang mengasah kompetensi analitik secara <i className="text-slate-300">end-to-end</i>. Berfokus pada perumusan{" "}
            <span className="text-white/80 font-medium">business problem solving</span>, pengolahan statistik, hingga manipulasi data berskala besar menggunakan{" "}
            <span className="text-blue-400 font-medium">SQL</span> dan <span className="text-emerald-400 font-medium">Python</span>, serta perancangan visualisasi interaktif.
          </p>

          {/* Credential Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            {[
              {
                emoji: "🏆",
                label: "Award",
                title: "Best Final Project",
                detail: "ID: 321050/DTA/LM/6/2026",
                borderHover: "hover:border-amber-500/30",
                labelColor: "text-amber-400",
              },
              {
                emoji: "🎯",
                label: "Score: 91",
                title: "Distinction",
                detail: "Penguasaan materi sangat baik",
                borderHover: "hover:border-emerald-500/30",
                labelColor: "text-emerald-400",
              },
              {
                emoji: "🎓",
                label: "Official",
                title: "Completion",
                detail: "ID: MS-4/6/2026-09x...",
                borderHover: "hover:border-blue-500/30",
                labelColor: "text-blue-400",
              },
              {
                emoji: "📊",
                label: "Academic",
                title: "Mastery (Rapor)",
                detail: "ID: 320952/DTA/LM/6/2026",
                borderHover: "hover:border-purple-500/30",
                labelColor: "text-purple-400",
              },
            ].map((cred) => (
              <div
                key={cred.title}
                className={`p-4 rounded-xl glass-card ${cred.borderHover} transition-all duration-300 flex flex-col justify-between`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">{cred.emoji}</span>
                  <span className={`text-[10px] font-bold ${cred.labelColor} uppercase tracking-widest font-mono`}>{cred.label}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-200">{cred.title}</p>
                  <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase">{cred.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Mobile */}
          <div className="mt-8 md:hidden relative z-10">
            <Link href="/pelatihan"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl glass-card text-slate-300 text-sm font-semibold transition-all group/btn"
            >
              Detail & Portofolio
              <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </motion.div>
      </Section>

      {/* ===== FOOTER ===== */}
      <footer id="contact" className="relative max-w-6xl mx-auto px-6 py-24 z-10">
        {/* Divider */}
        <div className="section-divider mb-16" />

        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Mari Terhubung
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-sm mb-12 max-w-md mx-auto"
          >
            Saya terbuka untuk peluang baru dan kolaborasi. Jangan ragu untuk menghubungi saya.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {[
              { label: "Email", href: "mailto:digraizham18@gmail.com", icon: "✉️" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/digra-murtaza-izham/", icon: "💼" },
              { label: "GitHub", href: "https://github.com/digraizham", icon: "🐙" },
              { label: "Instagram", href: "https://www.instagram.com/digraizham/", icon: "📸" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 px-5 py-3 rounded-xl glass-card hover:bg-white/[0.06] hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="text-base group-hover:scale-110 transition-transform">{link.icon}</span>
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors font-medium">{link.label}</span>
              </a>
            ))}
          </motion.div>

          {/* Bottom */}
          <div className="flex flex-col items-center gap-3">
            <p className="text-[10px] text-slate-600 uppercase tracking-[0.4em]">
              &copy; 2026 Digra Murtaza Izham
            </p>
            <p className="text-[10px] text-slate-700">
              Built with Next.js & Framer Motion ✨
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
