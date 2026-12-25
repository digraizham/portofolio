"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Award, BarChart3, ChevronLeft, ChevronRight, GraduationCap, Lock, Mail, Menu, Target, X } from "lucide-react";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectIcon } from "../components/ProjectIcon";
import { useTime } from "@/context/TimeContext";
import { formatDayMonthYearId, getScheduleStatus, isDateExpired } from "@/lib/time";
import { showcaseProjects, workExperiences, type AccentColor } from "../data/experience";
import { techStackCategories } from "../data/techStack";

/* ===== BRAND SOCIAL ICONS ===== */
const LinkedinIcon = ({ className }: { className?: string }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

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

const InstagramIcon = ({ className }: { className?: string }) => (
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
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

/* ===== SUNO COVER-ART CARD THEME ===== */
const projectCardTheme: Record<
  AccentColor,
  {
    coverBg: string;
    iconText: string;
    roleText: string;
  }
> = {
  blue: {
    coverBg: "bg-[radial-gradient(ellipse_at_top_right,rgba(234,245,245,0.18),rgba(37,37,41,0.92)_68%)]",
    iconText: "text-[#eaf5f5]",
    roleText: "text-[#eaf5f5]",
  },
  cyan: {
    coverBg: "bg-[radial-gradient(ellipse_at_top_right,rgba(234,245,245,0.18),rgba(37,37,41,0.92)_68%)]",
    iconText: "text-[#eaf5f5]",
    roleText: "text-[#eaf5f5]",
  },
  purple: {
    coverBg: "bg-[radial-gradient(ellipse_at_top_right,rgba(230,68,104,0.28),rgba(23,17,22,0.95)_68%)]",
    iconText: "text-[#fd9fcb]",
    roleText: "text-[#fd9fcb]",
  },
  emerald: {
    coverBg: "bg-[radial-gradient(ellipse_at_top_right,rgba(2,217,92,0.22),rgba(24,53,38,0.45)_68%)]",
    iconText: "text-[#02d95c]",
    roleText: "text-[#02d95c]",
  },
  amber: {
    coverBg: "bg-[radial-gradient(ellipse_at_top_right,rgba(230,97,33,0.30),rgba(42,27,20,0.85)_68%)]",
    iconText: "text-[#f7b277]",
    roleText: "text-[#f7b277]",
  },
};

/* ===== ANIMATION VARIANTS ===== */
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.06 } },
};

/* ===== SECTION WRAPPER ===== */
function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section ref={ref} id={id} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={stagger} className={className}>
      {children}
    </motion.section>
  );
}

/* ===== SUNO EDITORIAL SERIF SECTION HEADER ===== */
function SectionHeader({ title, accent, subtitle }: { title: string; accent?: string; subtitle?: string }) {
  return (
    <motion.div variants={fadeUp} custom={0} className="mb-12">
      <h2 className="font-serif font-normal text-[40px] sm:text-[48px] md:text-[56px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06] mb-3">
        {title}
        {accent && <span className="text-[#a3a3a3] italic ml-2.5">{accent}</span>}
      </h2>
      {subtitle && <p className="text-[16px] text-[#a3a3a3] max-w-2xl leading-[1.6]">{subtitle}</p>}
    </motion.div>
  );
}

/* ===== MAIN PAGE ===== */
export default function SunoPortfolioHome() {
  const { todayIso, currentYear } = useTime();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const carouselRef = useRef<HTMLDivElement>(null);
  const certCarouselRef = useRef<HTMLDivElement>(null);

  const activeExperience = workExperiences.find(
    (exp) => getScheduleStatus(todayIso, exp.startDate, exp.endDate) === "ongoing"
  );

  /* Scroll progress bar, transparent nav state & bottom contact highlight */
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
      setIsScrolled(window.scrollY > 24);
      if (total > 0 && window.scrollY >= total - 80) {
        setActiveSection("contact");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Active section detection */
  useEffect(() => {
    const sections = ["about", "tech-stack", "experience", "projects", "certificates", "credentials", "training", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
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

  const certificates: {
    title: string;
    issuer: string;
    date: string;
    expiresAt?: string;
    id: string;
    link: string;
    logo: string;
    tags: string[];
    tagStyle: string;
  }[] = [
    {
      title: "SQL (Advanced)",
      issuer: "HackerRank",
      date: "8 Mei 2026",
      id: "260B6A6A3F2F",
      link: "https://www.hackerrank.com/certificates/260B6A6A3F2F",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      tags: ["Advanced Queries", "Window Functions", "Query Optimization"],
      tagStyle: "bg-[#252529] text-[#eaf5f5] border-[#333335]",
    },
    {
      title: "SQL (Intermediate)",
      issuer: "HackerRank",
      date: "7 Mei 2026",
      id: "e2a00482e0b2",
      link: "https://www.hackerrank.com/certificates/e2a00482e0b2",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      tags: ["Complex Joins", "Subqueries", "Optimization"],
      tagStyle: "bg-[#183526] text-[#02d95c] border-[#02d95c]/25",
    },
    {
      title: "SQL (Basic)",
      issuer: "HackerRank",
      date: "7 Mei 2026",
      id: "f9a853e5f239",
      link: "https://www.hackerrank.com/certificates/f9a853e5f239",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png",
      tags: ["Queries", "Aggregation", "Data Types"],
      tagStyle: "bg-[#252529] text-[#c2c2c1] border-[#333335]",
    },
    {
      title: "LOT EPT (TOEFL Prediction)",
      issuer: "Lembaga Bahasa LIA",
      date: "20 Desember 2025",
      expiresAt: "2026-06-20",
      id: "00063/LOT EPT-10/12/2025/BGR",
      link: "https://drive.google.com/file/d/137EJPf7UzluLo0IK_S3VM_ObSAM3tOCw/view",
      logo: "https://i0.wp.com/liayogyakarta.com/wp-content/uploads/2019/12/logo-lia.webp",
      tags: ["Score: 520", "English Proficiency"],
      tagStyle: "bg-[#421e32] text-[#fd9fcb] border-[#fd429c]/25",
    },
  ];

  const trainingCredentials = [
    {
      icon: Award,
      iconWrap: "bg-[#421e32] text-[#fd429c]",
      label: "Award",
      labelColor: "text-[#fd429c]",
      title: "Best Final Project",
      detail: "ID: 321050/DTA/LM/6/2026",
    },
    {
      icon: Target,
      iconWrap: "bg-[#183526] text-[#02d95c]",
      label: "Score: 91",
      labelColor: "text-[#02d95c]",
      title: "Distinction",
      detail: "Penguasaan materi sangat baik",
    },
    {
      icon: GraduationCap,
      iconWrap: "bg-[#252529] text-[#eaf5f5]",
      label: "Official",
      labelColor: "text-[#eaf5f5]",
      title: "Completion",
      detail: "ID: MS-4/6/2026-09x...",
    },
    {
      icon: BarChart3,
      iconWrap: "bg-[#3a2216] text-[#f7b277]",
      label: "Academic",
      labelColor: "text-[#f7b277]",
      title: "Mastery (Rapor)",
      detail: "ID: 320952/DTA/LM/6/2026",
    },
  ];

  return (
    <main className="min-h-screen bg-[#101012] text-[#f7f4ef] font-sans w-full max-w-[100vw] overflow-x-hidden flex flex-col">
      {/* ===== FIXED TRANSPARENT -> FROSTED NAVIGATION ===== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-300 ${
          isScrolled || isMenuOpen ? "bg-[#101012]/85 backdrop-blur-md border-b border-[#28282a]" : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-[#f7f4ef] z-50 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <div className="max-w-[1240px] mx-auto px-6 h-[76px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 p-1.5 flex items-center justify-center shrink-0">
              <Image src="/Logo_nav.PNG" alt="Logo Digra" width={28} height={28} priority className="w-full h-full object-contain" />
            </span>
            <span className="text-[16px] font-semibold text-[#fcfbf9] tracking-[0.02em]">DIGRA</span>
          </Link>

          {/* Desktop Pill Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                  activeSection === item.href.slice(1) ? "bg-white/[0.12] text-[#fcfbf9]" : "text-[#f7f4ef]/80 hover:text-[#fcfbf9] hover:bg-white/[0.07]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Pills + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Link
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-4 h-10 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.12] text-[#fcfbf9] text-[14px] font-medium transition-colors"
            >
              Kontak
            </Link>
            <Link
              href="/proyek"
              className="hidden sm:inline-flex items-center justify-center px-5 h-10 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[14px] font-medium transition-colors"
            >
              Lihat Proyek
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden bg-[#101012]/95 backdrop-blur-md border-t border-[#28282a]"
            >
              <div className="flex flex-col px-6 py-4 space-y-1.5">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-2.5 rounded-full text-[14px] font-medium transition-colors ${
                      activeSection === item.href.slice(1) ? "bg-[#f7f4ef] text-[#101012]" : "text-[#c2c2c1] hover:text-[#fcfbf9] hover:bg-[#19191b]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/proyek"
                  onClick={() => setIsMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center px-5 h-11 rounded-full bg-[#f7f4ef] text-[#101012] text-[14px] font-medium sm:hidden"
                >
                  Lihat Proyek
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ===== SHARED ATMOSPHERIC WRAPPER: NAVBAR + HERO + TECH STACK ===== */}
      <div className="relative w-full overflow-hidden">
        {/* Grainy Gold / Crimson-Orange / Magenta Atmospheric Aura */}
        <div aria-hidden="true" className="absolute inset-0 suno-aura-hero pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-0 suno-grain pointer-events-none opacity-80" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-[#101012] pointer-events-none" />

        {/* ===== HERO SECTION ===== */}
        <section id="about" className="relative z-10 w-full min-h-[78dvh] flex items-center justify-center pt-32 md:pt-40 pb-16 md:pb-20 px-6">
          <div className="max-w-[1240px] mx-auto flex flex-col items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl mx-auto text-center flex flex-col items-center space-y-6">
              {/* Status Tag */}
              <motion.div
                variants={fadeUp}
                custom={0}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[12px] font-medium text-[#f7f4ef]"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      activeExperience ? "bg-[#fd429c]" : "bg-[#02d95c]"
                    }`}
                  />
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${
                      activeExperience ? "bg-[#fd429c]" : "bg-[#02d95c]"
                    }`}
                  />
                </span>
                <span>
                  {activeExperience
                    ? `${activeExperience.role} (${activeExperience.program ?? activeExperience.status}) · Open to Opportunities`
                    : "Available for Work · Data Analyst & Web Developer"}
                </span>
              </motion.div>

              {/* Editorial Serif Display Headline (Solid Warm Ivory, No Text Gradient) */}
              <motion.h1
                variants={fadeUp}
                custom={1}
                className="font-serif font-normal text-[48px] sm:text-[64px] md:text-[76px] lg:text-[84px] text-[#f7f4ef] tracking-[-0.025em] leading-[1.03]"
              >
                Hi, I&apos;m Digra Murtaza Izham
              </motion.h1>

              {/* Subtitle */}
              <motion.p variants={fadeUp} custom={2} className="text-[16px] sm:text-[18px] text-[#c2c2c1] max-w-2xl leading-[1.6]">
                Bekerja dengan SQL, Python, dan Laravel untuk merapikan data skala besar, merancang dashboard interaktif, dan mengotomatisasi alur kerja lewat
                aplikasi web.
              </motion.p>

              {/* Hero CTA Pills */}
              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-[#fcfbf9] text-[15px] font-medium transition-colors"
                >
                  Hubungi Saya
                </Link>
                <Link
                  href="/proyek"
                  className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full suno-btn-create text-white text-[15px] font-medium transition-all"
                >
                  <span>Lihat Proyek</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ===== TECH STACK (BORDERLESS LOGO BELT WITH ALPHA EDGE FADE) ===== */}
        <Section id="tech-stack" className="relative z-10 w-full max-w-[1240px] mx-auto px-6 pt-4 pb-20">
          <motion.div variants={fadeUp} custom={0} className="relative">
            <div className="suno-marquee py-4">
              <div
                className="suno-marquee-track suno-marquee-left"
                style={
                  {
                    "--marquee-duration": "44s",
                  } as React.CSSProperties
                }
              >
                {[0, 1].map((halfIdx) => (
                  <div key={halfIdx} aria-hidden={halfIdx === 1} className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16 flex-shrink-0">
                    {techStackCategories
                      .flatMap((category) => category.items)
                      .map((tool) => (
                        <div
                          key={`${halfIdx}-${tool.name}`}
                          className="group flex items-center gap-3 flex-shrink-0 opacity-65 hover:opacity-100 transition-opacity duration-300 select-none"
                        >
                          <div className="w-7 h-7 flex items-center justify-center flex-shrink-0 grayscale group-hover:grayscale-0 transition-all duration-300">
                            <Image src={tool.url} alt={tool.name} width={28} height={28} className="w-full h-full object-contain" />
                          </div>
                          <span className="text-[17px] sm:text-[18px] font-medium tracking-[-0.01em] text-[#f7f4ef]/80 group-hover:text-[#fcfbf9] transition-colors whitespace-nowrap">
                            {tool.name}
                          </span>
                        </div>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </Section>
      </div>

      {/* ===== EXPERIENCE ===== */}
      <Section id="experience" className="w-full max-w-[1240px] mx-auto px-6 py-24 border-t border-[#28282a]">
        <SectionHeader
          title="Pengalaman"
          accent="Profesional"
          subtitle="Kontribusi magang dan proyek internal di instansi pemerintahan pada bidang analitik data K3 serta pengembangan sistem web."
        />
        <ExperienceSection />
      </Section>

      {/* ===== FEATURED PROJECTS CAROUSEL ===== */}
      <Section id="projects" className="w-full max-w-[1240px] mx-auto px-6 py-24 border-t border-[#28282a]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div variants={fadeUp} custom={0}>
            <h2 className="font-serif font-normal text-[40px] sm:text-[48px] md:text-[56px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06] mb-3">
              Featured <span className="text-[#a3a3a3] italic">Projects</span>
            </h2>
            <p className="text-[16px] text-[#a3a3a3]">Koleksi studi kasus publik dan ringkasan metodologi proyek analitik internal.</p>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-2.5 self-end sm:self-auto">
            <Link
              href="/proyek"
              className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[14px] font-medium transition-colors"
            >
              <span>Semua ({showcaseProjects.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir, carouselRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
              >
                {dir === "left" ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 hide-scrollbar"
        >
          {showcaseProjects.map((project) => {
            const theme = projectCardTheme[project.accentColor];
            return (
              <article
                key={project.id}
                className="w-full sm:w-[370px] flex-shrink-0 snap-start group rounded-[24px] border border-[#303032] bg-[#19191b] overflow-hidden suno-card-hover flex flex-col"
              >
                {/* Cover-Art Atmospheric Top Panel */}
                <div className={`px-6 py-6 border-b border-[#28282a] flex items-start justify-between gap-3 ${theme.coverBg}`}>
                  {project.logo ? (
                    <div className="w-14 h-14 rounded-[14px] bg-[#f7f4ef] border border-white/15 flex items-center justify-center p-2.5 overflow-hidden">
                      <Image src={project.logo} alt={project.title} width={44} height={44} className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <div className={`w-14 h-14 rounded-[14px] bg-[#19191b]/85 border border-white/10 flex items-center justify-center ${theme.iconText}`}>
                      <ProjectIcon icon={project.icon} className="w-6 h-6" />
                    </div>
                  )}

                  {project.isConfidential && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[6px] bg-[#421e32] text-[#fd429c] text-[11px] font-semibold">
                      <Lock className="w-3 h-3" />
                      Confidential
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className={`text-[11px] font-mono uppercase tracking-[0.05em] mb-1.5 tabular-nums ${theme.roleText}`}>
                      {project.role} · {project.year}
                    </p>
                    <h3 className="text-[20px] font-medium text-[#fcfbf9] mb-2 tracking-[-0.01em] leading-snug">{project.title}</h3>
                    <p className="text-[#a3a3a3] text-[14px] leading-[1.6] mb-5 line-clamp-3">{project.desc}</p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span key={tech} className="px-2.5 py-0.5 rounded-[6px] bg-[#252529] border border-[#303032] text-[11px] font-mono text-[#c2c2c1]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#28282a] mt-auto">
                    <Link
                      href={`/proyek#${project.id}`}
                      aria-label={`Detail ${project.title}`}
                      className="inline-flex w-full items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#313032] hover:bg-[#f7f4ef] text-[#f7f4ef] hover:text-[#101012] text-[13.5px] font-medium transition-colors"
                    >
                      <span>{project.isConfidential ? "Lihat Metodologi" : "Explore Case Study"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </Section>

      {/* ===== SERTIFIKAT ===== */}
      <Section id="certificates" className="w-full max-w-[1240px] mx-auto px-6 py-24 border-t border-[#28282a]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div variants={fadeUp} custom={0}>
            <h2 className="font-serif font-normal text-[40px] sm:text-[48px] md:text-[56px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06] mb-3">
              Sertifikasi <span className="text-[#a3a3a3] italic">Profesi</span>
            </h2>
            <p className="text-[16px] text-[#a3a3a3]">Validasi kemampuan teknis SQL dan kemahiran bahasa Inggris yang terverifikasi.</p>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="flex items-center gap-2 self-end sm:self-auto">
            {(["left", "right"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollCarousel(dir, certCarouselRef)}
                aria-label={`Geser ke ${dir === "left" ? "kiri" : "kanan"}`}
                className="w-10 h-10 rounded-full bg-[#1c1c1f] hover:bg-[#313032] border border-[#303032] text-[#f7f4ef] flex items-center justify-center transition-colors cursor-pointer"
              >
                {dir === "left" ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="md:hidden flex justify-end mb-3">
          <span className="text-[12px] text-[#a3a3a3]">Geser untuk melihat semua →</span>
        </div>

        <motion.div
          variants={fadeUp}
          custom={2}
          ref={certCarouselRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-4 scroll-smooth hide-scrollbar"
        >
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="min-w-[85vw] sm:min-w-[325px] flex-shrink-0 snap-center p-6 rounded-[24px] bg-[#19191b] border border-[#303032] suno-card-hover flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-12 h-12 rounded-[12px] bg-[#f7f4ef] flex items-center justify-center mb-5 p-2 overflow-hidden">
                  <Image src={cert.logo} alt={cert.issuer} width={36} height={36} className="object-contain" />
                </div>
                <h3 className="text-[19px] font-medium text-[#fcfbf9] mb-1 leading-snug">{cert.title}</h3>
                <p className="text-[#fd9fcb] font-medium text-[13.5px] mb-4">{cert.issuer}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cert.tags.map((tag) => (
                    <span key={tag} className={`text-[11px] font-medium px-2 py-0.5 rounded-[6px] border ${cert.tagStyle}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-[#a3a3a3] text-[12px] leading-relaxed space-y-1">
                  <p>
                    ID: <span className="font-mono text-[#f7f4ef] tabular-nums">{cert.id}</span>
                  </p>
                  <p>
                    Diterbitkan: <span className="text-[#c2c2c1]">{cert.date}</span>
                  </p>
                  {cert.expiresAt && (
                    <p>
                      {isDateExpired(todayIso, cert.expiresAt) ? (
                        <>
                          Kedaluwarsa:{" "}
                          <span className="text-[#f7b277]">
                            {formatDayMonthYearId(cert.expiresAt)}
                          </span>
                        </>
                      ) : (
                        <>
                          Berlaku hingga:{" "}
                          <span className="text-[#02d95c]">
                            {formatDayMonthYearId(cert.expiresAt)}
                          </span>
                        </>
                      )}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#28282a]">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full justify-center items-center gap-1.5 h-10 text-[13.5px] font-medium px-4 rounded-full bg-[#313032] hover:bg-[#f7f4ef] text-[#f7f4ef] hover:text-[#101012] transition-colors"
                >
                  <span>Validasi Sertifikat</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </motion.div>
      </Section>

      {/* ===== PENDIDIKAN ===== */}
      <Section id="credentials" className="w-full max-w-[1240px] mx-auto px-6 py-24 border-t border-[#28282a]">
        <SectionHeader title="Latar Belakang" accent="Pendidikan" />

        <motion.div variants={fadeUp} custom={1}>
          <div className="rounded-[24px] border border-[#303032] bg-[#19191b] overflow-hidden flex flex-col lg:flex-row">
            {/* Left — Campus & Serif Stat */}
            <div className="flex-shrink-0 w-full lg:w-[36%] bg-[#141416] p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#28282a] flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-[16px] bg-[#252529] border border-[#303032] flex items-center justify-center mb-6 text-[#f7f4ef]">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <h3 className="text-[24px] font-medium text-[#fcfbf9] mb-1 leading-snug">Universitas Negeri Jakarta</h3>
                <p className="text-[#fd9fcb] font-medium text-[15px] mb-6">Sarjana Ilmu Komputer</p>

                {/* Suno Stat Display for IPK */}
                <div className="p-5 rounded-[20px] bg-[#252529] border border-[#303032] mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif font-normal text-[54px] leading-none text-[#f7f4ef] tabular-nums">3.62</span>
                    <span className="text-[14px] font-mono text-[#a3a3a3] tabular-nums">/ 4.00</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[12px]">
                    <span className="text-[#a3a3a3]">Indeks Prestasi Kumulatif</span>
                    <span className="px-2 py-0.5 rounded-[6px] bg-[#183526] text-[#02d95c] font-semibold">Lulus Apr 2026</span>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href="https://drive.google.com/file/d/1W-0BVraDHoE7V_6-7okawvTRIzLwduEi/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 text-[14px] font-medium text-[#101012] px-6 bg-[#f7f4ef] hover:bg-[#fcfbf9] rounded-full transition-colors"
                >
                  <span>Lihat Ijazah</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right — Academic Focus */}
            <div className="flex-1 p-8 md:p-10 space-y-8">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#fd9fcb] mb-4">Fokus Akademik &amp; Penelitian</p>

                <h4 className="text-[18px] font-medium text-[#fcfbf9] mb-3">Skripsi / Tugas Akhir</h4>
                <div className="p-5 rounded-[16px] bg-[#252529] border border-[#303032] space-y-2.5">
                  <p className="text-[#f7f4ef] text-[15.5px] font-medium leading-[1.6]">
                    &ldquo;Rancang Bangun Modul Manajemen Rekam Medis Elektronik untuk Neonatus dalam Sistem Informasi Telehealth Berbasis Website&rdquo;
                  </p>
                  <p className="text-[#a3a3a3] text-[14px] leading-[1.6]">
                    Fokus pada pengembangan sistem manajemen data medis yang aman dan efisien menggunakan Laravel, bertujuan mendigitalisasi pemantauan
                    kesehatan bayi baru lahir secara real-time.
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-[18px] font-medium text-[#fcfbf9] mb-3">Kompetensi Relevan Selama Kuliah</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Fullstack Development (Laravel)",
                    "Database Design (MySQL)",
                    "Python for Data Analysis",
                    "Mobile Framework (Flutter)",
                    "Systems Analysis",
                    "UI/UX Design",
                  ].map((skill) => (
                    <span key={skill} className="px-3.5 py-1.5 rounded-full text-[#c2c2c1] text-[13px] font-medium bg-[#252529] border border-[#303032]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* ===== PELATIHAN (SUNO AURA BAND + PREMIER HIGHLIGHT) ===== */}
      <div className="relative w-full overflow-hidden border-t border-[#28282a]">
        <div aria-hidden="true" className="absolute inset-0 suno-aura-band pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-0 suno-grain pointer-events-none opacity-75" />

        <Section id="training" className="relative z-10 max-w-[1240px] mx-auto px-6 py-24">
          <SectionHeader title="Pelatihan" accent="& Sertifikasi" />

          <motion.div variants={fadeUp} custom={1} className="p-7 sm:p-9 md:p-10 rounded-[24px] bg-[#171116]/90 backdrop-blur-md border border-[#fd9fcb]/25">
            {/* Header */}
            <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between mb-6">
              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 rounded-[14px] bg-[#f7f4ef] flex items-center justify-center p-2 flex-shrink-0">
                  <Image src="/MySkill-logo.png" alt="MySkill Logo" width={40} height={40} className="object-contain" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full suno-badge-premier text-[#000000] text-[11px] font-semibold">
                      Distinction · Score 91
                    </span>
                    <span className="px-2.5 py-0.5 rounded-[6px] bg-[#252529] border border-[#303032] text-[11px] font-mono text-[#c2c2c1] uppercase">
                      Batch 27
                    </span>
                    <span className="px-2.5 py-0.5 rounded-[6px] bg-[#252529] border border-[#303032] text-[11px] font-mono text-[#c2c2c1] tabular-nums">
                      Apr — Mei 2026
                    </span>
                  </div>
                  <h3 className="text-[24px] md:text-[28px] font-medium text-[#fcfbf9] tracking-[-0.015em] leading-snug">Data Analysis: Fullstack Intensive</h3>
                </div>
              </div>

              <div className="hidden md:block shrink-0">
                <Link
                  href="/pelatihan"
                  className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[14px] font-medium transition-colors"
                >
                  <span>Detail &amp; Portofolio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#c2c2c1] text-[15px] leading-[1.65] mb-8 max-w-3xl">
              Program intensif yang mengasah kompetensi analitik secara <em className="not-italic text-[#f7f4ef] font-medium">end-to-end</em>. Berfokus pada
              perumusan <span className="text-[#f7f4ef] font-medium">business problem solving</span>, pengolahan statistik, hingga manipulasi data berskala
              besar menggunakan <span className="text-[#eaf5f5] font-medium">SQL</span> dan <span className="text-[#02d95c] font-medium">Python</span>, serta
              perancangan visualisasi interaktif.
            </p>

            {/* 4 Credential Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {trainingCredentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div key={cred.title} className="p-5 rounded-[20px] bg-[#19191b] border border-[#303032] flex flex-col justify-between">
                    <div className="flex items-center gap-2.5 mb-3.5">
                      <span className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 ${cred.iconWrap}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className={`text-[11px] font-mono font-semibold uppercase tracking-[0.04em] ${cred.labelColor}`}>{cred.label}</span>
                    </div>
                    <div>
                      <p className="text-[15px] font-medium text-[#fcfbf9]">{cred.title}</p>
                      <p className="text-[11px] text-[#a3a3a3] mt-1 font-mono tabular-nums">{cred.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile CTA */}
            <div className="mt-6 md:hidden">
              <Link
                href="/pelatihan"
                className="flex items-center justify-center gap-2 w-full h-11 px-6 rounded-full bg-[#f7f4ef] text-[#101012] text-[14px] font-medium"
              >
                <span>Detail &amp; Portofolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </Section>
      </div>

      {/* ===== KONTAK & FOOTER ===== */}
      <footer id="contact" className="w-full max-w-[1240px] mx-auto px-6 pt-24 pb-12 mt-auto border-t border-[#28282a]">
        <div className="text-center max-w-2xl mx-auto pb-16">
          <h2 className="font-serif font-normal text-[44px] sm:text-[56px] text-[#f7f4ef] tracking-[-0.02em] leading-[1.06] mb-4">Mari Terhubung</h2>
          <p className="text-[#a3a3a3] text-[16px] mb-9 leading-[1.6]">Saya terbuka untuk peluang baru dan kolaborasi. Jangan ragu untuk menghubungi saya.</p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:digraizham18@gmail.com"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-[#f7f4ef] hover:bg-[#fcfbf9] text-[#101012] text-[15px] font-medium transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email Saya</span>
            </a>

            <a
              href="https://www.linkedin.com/in/digra-murtaza-izham/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-[#333335] bg-white/[0.03] hover:bg-white/[0.08] text-[#fcfbf9] text-[14px] font-medium transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href="https://github.com/digraizham"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-[#333335] bg-white/[0.03] hover:bg-white/[0.08] text-[#fcfbf9] text-[14px] font-medium transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.instagram.com/digraizham/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-[#333335] bg-white/[0.03] hover:bg-white/[0.08] text-[#fcfbf9] text-[14px] font-medium transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Footer Rule & Bottom Row */}
        <div className="border-t border-[#333335] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#c2c2c1]">
          <p className="text-[#a3a3a3]">&copy; {currentYear} Digra Murtaza Izham</p>
          <div className="flex items-center gap-5">
            <Link href="/proyek" className="hover:text-[#fcfbf9] transition-colors">
              Proyek
            </Link>
            <Link href="/pelatihan" className="hover:text-[#fcfbf9] transition-colors">
              Pelatihan
            </Link>
            <a href="https://github.com/digraizham" target="_blank" rel="noopener noreferrer" className="hover:text-[#fcfbf9] transition-colors">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/digra-murtaza-izham/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#fcfbf9] transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <p className="font-mono text-[12px] text-[#a3a3a3]">Built with Next.js &amp; Framer Motion</p>
        </div>
      </footer>
    </main>
  );
}
