# Portofolio — Digra Murtaza Izham

Website portofolio resmi **Digra Murtaza Izham** (*Data Analyst & Web Developer*), dibangun dengan **Next.js 16 (App Router, Static Export)**, **React 19**, **Tailwind CSS v4**, dan **Framer Motion**. Tampilan menggunakan design system terinspirasi **Suno** (lihat [DESIGN.md](./DESIGN.md)): kanvas gelap *listening-room* (`#101012`), tipografi `Instrument Serif` + `Inter Tight`, tombol pill *warm ivory* (`#f7f4ef`), dan aura hangat *grainy* di balik hero serta band pelatihan.

## Struktur Direktori Utama

```text
portofolio/
├── DESIGN.md                  # Dokumentasi design system (adaptasi Suno)
├── app/
│   ├── page.tsx               # Beranda utama (Hero aura hangat, Composer bar, Profile studio, Tech Stack, Pengalaman, Proyek, Sertifikat, Pendidikan, Pelatihan, Kontak)
│   ├── proyek/page.tsx        # Halaman showcase proyek interaktif (pill tabs, deep-link #id, & navigasi keyboard)
│   ├── pelatihan/page.tsx     # Halaman detail Bootcamp Data Analysis, kredensial PDF, & daftar minitask
│   ├── not-found.tsx          # Halaman 404 kustom bertema gelap Suno
│   ├── layout.tsx             # Konfigurasi font (Inter Tight, Instrument Serif & JetBrains Mono) dan metadata SEO
│   ├── template.tsx           # Animasi transisi antarhalaman ringan
│   └── globals.css            # Token warna Suno, aura grainy, utilitas kartu gelap, dan reduced-motion
├── components/
│   ├── ExperienceSection.tsx  # Timeline pengalaman kerja & modal ringkasan proyek interaktif
│   └── ProjectIcon.tsx        # Komponen ikon proyek terpusat
├── data/
│   ├── experience.ts          # Sumber data terpusat pengalaman profesional & daftar proyek
│   ├── pelatihan.ts           # Sumber data proyek akhir & minitask bootcamp
│   └── techStack.ts           # Daftar kategori dan ikon tech stack
└── public/                    # Aset gambar, logo, dan sertifikat publik
```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Pemeriksaan Kualitas & Build Statis

```bash
# Cek tipe TypeScript
npx tsc --noEmit

# Jalankan ESLint
npm run lint

# Build static export ke direktori out/ (siap deploy ke Netlify / GitHub Pages)
npm run build
```
