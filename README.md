# Portofolio — Digra Murtaza Izham

Website portofolio resmi **Digra Murtaza Izham** (*Data Analyst & Web Developer*), dibangun dengan **Next.js 16 (App Router, Static Export)**, **React 19**, **Tailwind CSS v4**, dan **Framer Motion**.

## Struktur Direktori Utama

```text
portofolio/
├── app/
│   ├── page.tsx               # Beranda utama (Hero, Tech Stack, Pengalaman, Proyek, Sertifikat, Pendidikan, Pelatihan, Kontak)
│   ├── proyek/page.tsx        # Halaman showcase proyek interaktif (mendukung deep-link #id & navigasi keyboard)
│   ├── pelatihan/page.tsx     # Halaman detail Bootcamp Data Analysis, kredensial PDF, & daftar minitask
│   ├── not-found.tsx          # Halaman 404 kustom bertema dark glassmorphism
│   ├── layout.tsx             # Konfigurasi font (Inter & JetBrains Mono) dan metadata SEO
│   ├── template.tsx           # Animasi transisi antarhalaman
│   └── globals.css            # Tema warna, utilitas glassmorphism, dan animasi CSS
├── components/
│   ├── ExperienceSection.tsx  # Timeline pengalaman kerja & modal ringkasan proyek interaktif
│   └── ProjectIcon.tsx        # Komponen ikon proyek terpusat
├── data/
│   ├── experience.ts          # Sumber data terpusat pengalaman profesional & daftar proyek
│   └── pelatihan.ts           # Sumber data proyek akhir & minitask bootcamp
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
