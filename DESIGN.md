---
version: "DESIGN.md Pro"
name: "Digra-Portfolio-Suno"
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/suno"
license: "getdesign.md License — https://getdesign.md/license"
# Adapted from Suno Analysis (awesome-design-md/design-md/suno/DESIGN.md) for Digra Murtaza Izham's personal portfolio.
description: "Suno-inspired dark listening-room design system adapted for Digra Murtaza Izham's personal portfolio (Data Analyst & Web Developer). Warm ivory pill buttons ({colors.primary}) and light Instrument Serif headlines sit on near-black obsidian ({colors.canvas}), while subtle grainy gold, crimson-orange, and magenta auras glow behind the hero and featured training band, letting project media and data credentials supply chromatic focus."

colors:
  primary: "#f7f4ef"
  on-primary: "#101012"
  accent-pink: "#fd429c"
  aura-pink: "#e64468"
  aura-orange: "#e66121"
  premier-pink: "#fd9fcb"
  platinum-ice: "#eaf5f5"
  canvas: "#101012"
  surface-black: "#000000"
  surface: "#252529"
  surface-plan: "#19191b"
  surface-plan-premier: "#171116"
  surface-control: "#1c1c1f"
  surface-row-group: "#1c1b1d"
  surface-raised: "#313032"
  surface-white: "#ffffff"
  tag-green: "#183526"
  tag-pink: "#421e32"
  hairline: "#303032"
  hairline-soft: "#28282a"
  hairline-strong: "#333335"
  ink: "#f7f4ef"
  ink-bright: "#fcfbf9"
  ink-soft: "#c2c2c1"
  ink-muted: "#a3a3a3"
  accent-green: "#02d95c"

typography:
  display-serif:
    fontFamily: "Instrument Serif (Editorial New Light substitute)"
    fontSize: 76px
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: -0.025em
  heading-serif:
    fontFamily: "Instrument Serif (Editorial New Light substitute)"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.02em
  stat-serif:
    fontFamily: "Instrument Serif (Editorial New Light substitute)"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -0.01em
  card-title-lg:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: -0.01em
  card-title:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.30
    letterSpacing: -0.01em
  lead:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.50
  body:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.60
  body-sm:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  button-lg:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
  button:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.35
  mono:
    fontFamily: "JetBrains Mono (Input Sans substitute)"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.75
  badge:
    fontFamily: "Inter Tight (Neue Montreal substitute)"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.1

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 12px
  lg: 16px
  xl: 20px
  xxl: 24px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 32px
  section: 104px

components:
  promo-strip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderBottom: "1px solid {colors.hairline-soft}"
    height: 44px
  top-nav:
    backgroundColor: "rgba(16, 16, 18, 0.88)"
    textColor: "{colors.ink}"
    borderBottom: "1px solid {colors.hairline-soft}"
    height: 76px
  nav-link:
    textColor: "{colors.ink-soft}"
    activeBackgroundColor: "{colors.surface}"
    activeTextColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "10px 22px"
    typography: "{typography.button}"
  button-primary-lg:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    typography: "{typography.button-lg}"
  button-create:
    backgroundGradient: "linear-gradient(90deg, #e64468, #e66121)"
    textColor: "{colors.surface-white}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
    typography: "{typography.button}"
  button-ghost:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "{colors.ink-bright}"
    border: "1px solid {colors.hairline-soft}"
    rounded: "{rounded.full}"
    padding: "10px 22px"
    typography: "{typography.button}"
  button-carousel:
    backgroundColor: "{colors.surface-control}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.full}"
    size: 40px
  button-social:
    backgroundColor: "transparent"
    textColor: "{colors.ink-bright}"
    border: "1px solid {colors.hairline-strong}"
    rounded: "{rounded.full}"
    size: 40px
  prompt-box:
    backgroundColor: "rgba(255, 255, 255, 0.05)"
    border: "1px solid rgba(255, 255, 255, 0.14)"
    rounded: "{rounded.xl}"
    backdropBlur: "16px"
  plan-card:
    backgroundColor: "{colors.surface-plan}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.xxl}"
    padding: 24px
  plan-card-premier:
    backgroundColor: "{colors.surface-plan-premier}"
    border: "1px solid rgba(253, 159, 203, 0.25)"
    rounded: "{rounded.xxl}"
    padding: 24px
  product-card:
    backgroundColor: "{colors.surface-plan}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.xxl}"
  stat-card:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.xxl}"
    padding: 24px
  saving-tag:
    backgroundColor: "{colors.tag-green}"
    textColor: "{colors.accent-green}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  offer-tag:
    backgroundColor: "{colors.tag-pink}"
    textColor: "{colors.accent-pink}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-best-value:
    backgroundGradient: "linear-gradient(90deg, #fcfbf9, #fd9fcb)"
    textColor: "{colors.surface-black}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  modal-dialog:
    backgroundColor: "{colors.surface-plan}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.xxl}"
---

# Design System: Digra Murtaza Izham Portfolio (Suno-Inspired)

Adaptasi dari `awesome-design-md/design-md/suno/DESIGN.md` khusus untuk portofolio profesional **Digra Murtaza Izham** (*Data Analyst & Web Developer*, S.Kom Ilmu Komputer UNJ).

## 1. Overview & Atmosphere

Portofolio ini membawa suasana **dark listening room** khas Suno: hampir seluruh halaman duduk di atas kanvas near-black hangat **`#101012`**, teks memakai **warm ivory (`#f7f4ef`)** alih-alih putih dingin, dan setiap tombol aksi berbentuk **pill (`rounded-full`)** dengan warna utama ivory + teks gelap `#101012`.

Warna hadir sebagai atmosfer, bukan cat penuh pada kartu:
- **Grainy Warm Aura** (perpaduan lembut `#e66121` gold-orange, `#e64468` crimson-pink, dan `#fd429c` magenta dengan tekstur grain halus) berpendar di belakang hero dan sorotan bootcamp, lalu memudar mulus ke `#101012`.
- **Two-Voice Typography**: `Instrument Serif` (padanan gratis *Editorial New Light*) yang besar dan ketat dipakai untuk headline emosional, judul section, dan angka statistik (`3.62`), sedangkan `Inter Tight` (padanan *Neue Montreal*) menangani seluruh UI, label tombol, dan paragraf isi. `JetBrains Mono` dipakai untuk `profile.ts`, periode, dan ID kredensial.

## 2. Color Palette & Roles

### Brand & Action
- **Ivory (`#f7f4ef`)** — Warna tombol aksi utama (`button-primary`, pill aktif) dan teks utama.
- **Night Label (`#101012`)** — Warna teks di atas tombol ivory & badge terang.
- **Aura Pink (`#e64468`) → Aura Orange (`#e66121`)** — Gradien eksklusif hanya untuk satu aksi unggulan `button-create` di hero composer bar.
- **Offer Pink (`#fd429c`) / Premier Pink (`#fd9fcb`)** — Aksen halus untuk badge penghargaan, label confidential, dan bingkai posisi/pelatihan unggulan.
- **Saving Green (`#02d95c`)** — Indikator *Available for Work*, *Sedang Berlangsung*, dan skor/IPK.

### Surfaces & Hairlines
- **Canvas (`#101012`)** — Latar utama seluruh halaman, navbar, dan footer.
- **Plan Fill (`#19191b`)** — Permukaan kartu utama (pengalaman, proyek, sertifikat, pendidikan, modal).
- **Premier Tint (`#171116`)** — Permukaan kartu sorotan dengan sentuhan pink sangat halus (pengalaman aktif Dit. P3K3 Kemnaker RI & banner MySkill Bootcamp).
- **Card Graphite (`#252529`)** — Tile tech stack, blok kode/callout, dan kotak visual media.
- **Control Graphite (`#1c1c1f`)** — Tombol panah carousel bulat `40px`.
- **Raised Glass (`#313032`)** — Tombol sekunder terangkat.
- **Hairline (`#303032`) / Soft (`#28282a`) / Strong (`#333335`)** — Garis batas tipis pengganti drop shadow.

### Text Ink Scale
- **Ivory Ink (`#f7f4ef`)** — Headline, judul kartu, label aktif.
- **Bright Ivory (`#fcfbf9`)** — Angka penting, teks tombol ghost.
- **Silver (`#c2c2c1`)** — Paragraf pengantar dan tautan footer.
- **Muted Grey (`#a3a3a3`)** — Deskripsi kartu dan metadata sekunder.

### Tiny Semantic Tags
- **Saving Tag**: `#183526` fill + `#02d95c` text (`rounded-[6px]`).
- **Offer / Highlight Tag**: `#421e32` fill + `#fd429c` text (`rounded-[6px]`).

## 3. Typography Rules

- **Display / Section Serif (`Instrument Serif`)**: Bobot `400` (jangan pernah di-bold, jangan di bawah `24px`), tracking rapat (`-0.025em` sampai `-0.015em`). Tidak pernah dipakai pada tombol.
- **UI & Copy (`Inter Tight`)**: Bobot `500` untuk tombol, tautan navigasi, dan judul kartu; `400` untuk isi paragraf dalam `#c2c2c1` / `#a3a3a3`.
- **Monospace (`JetBrains Mono`)**: Blok kode `profile.ts`, tahun, `tabular-nums`, dan nomor sertifikat.
- **No Gradient Text**: Semua headline tetap solid warm ivory `#f7f4ef`.

## 4. Layout, Elevation & Shapes

- **Container**: `max-w-6xl` (`1152px`) / `max-w-[1240px]` dengan padding horizontal `24px` dan ruang kosong antar-section yang lapang (`py-24`).
- **Elevation**: Tidak ada drop shadow berat pada kartu; kedalaman berasal dari pendaran aura di belakang konten, lapisan permukaan (`#101012` → `#19191b` → `#252529`), dan garis tipis translucent (`#303032`).
- **Border Radius**:
  - `rounded-full` (`9999px`): **semua tombol aksi**, tautan navigasi, panah carousel, lingkaran sosial, dan badge status.
  - `rounded-[24px]`: kartu pengalaman, proyek, sertifikat, pendidikan, pelatihan, dan modal.
  - `rounded-[20px]`: hero composer `prompt-box` dan tile tech stack.
  - `rounded-[6px]`: tag mikro (`tag-green`, `tag-pink`, tag stack).

## 5. Section-by-Section Portfolio Mapping

| Halaman / Section | Pola Suno | Detail Visual |
| :--- | :--- | :--- |
| Promo Strip | `promo-strip` | `#101012` + hairline `#28282a`, status `#02d95c` + link `#fd429c` |
| Navbar | `top-nav` | Sticky `76px` `#101012/90`, `Logo_nav.PNG` putih tampil tajam di gelap, pill links, CTA ivory `Lihat Proyek` |
| `#about` (Hero) | Grainy Aura + Serif + Dual Pill CTA | Aura hangat gold-orange-magenta di belakang headline `Instrument Serif` `#f7f4ef`, deskripsi singkat, dan dua tombol pill (`Hubungi Saya` ghost + `Lihat Proyek` gradien pink-oranye) |
| `#tech-stack` | Borderless Logo Belt | Jalur logo tunggal tanpa border/kotak ala press strip Suno dengan fade-out/fade-in lebar di tepi kiri & kanan, grayscale muted yang menyala warna asli saat di-hover |
| `#experience` | `plan-card-premier` + `plan-card` | Posisi aktif (`Dit. P3K3 Kemnaker RI`) memakai `#171116` + border pink halus; KIP DKI Jakarta di `#19191b`; modal gelap elegan |
| `#projects` | `product-card` Carousel | Kartu `#19191b` `rounded-[24px]`, panah carousel bulat `40px` `#1c1c1f`, tombol pill ke `/proyek#<id>` |
| `#certificates` | Dark Credential Carousel | Kartu `#19191b`, logo penerbit pada wadah `#f7f4ef`, tombol pill ivory/raised |
| `#credentials` | `stat-card` + Editorial Split | IPK `3.62` dalam `Instrument Serif` besar + `#183526`/`#02d95c` tag, callout skripsi `#252529`, tombol pill ivory *Lihat Ijazah* |
| `#training` | Aura Band + Premier Highlight | Aura magenta-oranye halus di belakang kartu `#171116` + badge gradient `badge-best-value` (`Distinction · 91`) + 4 kartu kredensial `#19191b` |
| `#contact` & Footer | Ivory CTA + Social Circles | Headline serif *Mari Terhubung*, tombol pill ivory *Email*, lingkaran sosial `40px` berborder `#333335` |
| `/proyek` | Pill Tabs + Dark Showcase | Tab proyek `rounded-full` (aktif ivory `#f7f4ef`/`#101012`), kartu showcase `#19191b` dengan visual panel gelap bernuansa aura halus |
| `/pelatihan` | Aura Header + Dark PDF Modal | Header aura hangat + summary `#19191b`, 3 kartu kredensial, carousel Final Project & Minitask, modal PDF gelap `#19191b` |
| `not-found.tsx` | Listening-Room 404 | Angka `404` dalam `Instrument Serif` besar di atas `#101012` dengan pendaran aura halus dan pill ivory |

## 6. Do's and Don'ts

### Do
- Pertahankan seluruh halaman di kanvas `#101012` dengan teks warm ivory `#f7f4ef`.
- Buat semua tombol berbentuk pill (`rounded-full`) dengan ivory `#f7f4ef` sebagai aksi utama.
- Gunakan `Instrument Serif` hanya pada ukuran besar (`>= 24px`) dan bobot normal (`400`).
- Letakkan logo gelap (`MySkill-logo.png`, HackerRank, LIA) di dalam wadah `#f7f4ef` agar tetap jelas di latar gelap.

### Don't
- Jangan memberi gradien pada teks headline.
- Jangan memakai warna jenuh penuh sebagai latar belakang kartu.
- Jangan membuat tombol kotak bersudut tajam (semua tombol Suno adalah pill).
- Jangan menggunakan gradien `#e64468 → #e66121` di luar satu tombol `button-create` unggulan.
