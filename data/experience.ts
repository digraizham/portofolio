export type AccentColor = "blue" | "cyan" | "emerald" | "purple" | "amber";

export type ProjectIconKey =
  | "file-cog"
  | "map-pin"
  | "activity"
  | "clipboard-check";

export interface ExperienceDeliverable {
  id: string;
  showcaseId?: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  methodology: string[];
  stack: string[];
  accent: AccentColor;
  icon: ProjectIconKey;
  isConfidential?: boolean;
  confidentialityNote?: string;
}

export interface SimpleTask {
  title: string;
  desc: string;
  tags: string[];
}

export interface WorkExperience {
  id: string;
  role: string;
  organization: string;
  subOrganization?: string;
  startDate: string;
  endDate?: string;
  status: string;
  program?: string;
  location: string;
  overview: string;
  accent: AccentColor;
  documentLink?: {
    label: string;
    href: string;
  };
  confidentialBanner?: string;
  projects?: ExperienceDeliverable[];
  tasks?: SimpleTask[];
}

export interface ShowcaseProject {
  id: string;
  title: string;
  role: string;
  year: string;
  category: string;
  desc: string;
  points: string[];
  stack: string[];
  logo?: string;
  icon?: ProjectIconKey;
  accentColor: AccentColor;
  githubUrl: string | null;
  presentationUrl: string | null;
  isConfidential?: boolean;
  confidentialityNote?: string;
  organization?: string;
}

export const p3k3Projects: ExperienceDeliverable[] = [
  {
    id: "docxform-rekom-skema",
    showcaseId: "docxform-rekom-skema",
    title: "DocxForm — Aplikasi Otomasi Rekomendasi Skema K3",
    shortTitle: "DocxForm Rekomendasi Skema",
    category: "Otomasi Dokumen",
    summary:
      "Aplikasi desktop untuk mempercepat proses evaluasi dan pembuatan surat rekomendasi lisensi Lembaga Sertifikasi Profesi (LSP) K3 secara otomatis dan seragam.",
    methodology: [
      "Mengubah pembuatan surat evaluasi yang sebelumnya manual menjadi otomatis cukup dengan mengisi formulir terstruktur.",
      "Menyediakan pilihan bidang K3, daftar kompetensi standar, dan ceklist kelengkapan berkas agar dokumen rapi dan minim kesalahan ketik.",
      "Berjalan penuh secara offline di komputer internal dilengkapi pencatatan riwayat file untuk menjaga keamanan dokumen dinas.",
    ],
    stack: ["Python", "Flet", "Word Automation", "Excel"],
    accent: "blue",
    icon: "file-cog",
    isConfidential: true,
    confidentialityNote:
      "Aplikasi dan format dokumen bersifat internal, sehingga file contoh dan kode sumber tidak dipublikasikan.",
  },
  {
    id: "web-visualisasi-k3",
    showcaseId: "web-visualisasi-k3",
    title: "Web Visualisasi Peta Data K3 Nasional (BPJS TK 2025)",
    shortTitle: "Web Visualisasi Data K3 (2025)",
    category: "Visualisasi Data & Peta",
    summary:
      "Dashboard web interaktif berbasis peta Indonesia untuk memantau sebaran kasus Kecelakaan Kerja (KK) dan Penyakit Akibat Kerja (PAK) BPJS TK tahun 2025 lintas provinsi.",
    methodology: [
      "Menampilkan peta interaktif per provinsi untuk memantau jumlah kasus, tingkat kekerapan, dan tingkat keparahan kecelakaan kerja.",
      "Dilengkapi filter dinamis berdasarkan jenis klaim dan lokasi kejadian, serta fitur perbandingan antar beberapa provinsi sekaligus.",
      "Menyajikan ringkasan faktor penyebab, profil pekerja, dan sektor usaha dalam tampilan visual yang mudah dipahami pengambil keputusan.",
    ],
    stack: ["JavaScript", "Leaflet.js", "HTML & CSS", "Data Visualization"],
    accent: "purple",
    icon: "map-pin",
    isConfidential: true,
    confidentialityNote:
      "Data klaim aktual bersifat rahasia instansi, sehingga angka asli dan tautan internal tidak dipublikasikan.",
  },
  {
    id: "analisa-skrining-tb",
    showcaseId: "analisa-skrining-tb",
    title: "Analisa Data Skrining Dini TB di Tempat Kerja",
    shortTitle: "Analisa Skrining TB",
    category: "Analisa Data Kesehatan",
    summary:
      "Pengolahan dan pemetaan data skrining dini Tuberkulosis (TB) pekerja untuk membantu evaluasi program kesehatan kerja secara nasional.",
    methodology: [
      "Membersihkan puluhan ribu data respons formulir mentah, menghapus entri ganda, dan merapikan penamaan perusahaan.",
      "Mengelompokkan profil risiko dan gejala pekerja berdasarkan gender, sektor usaha, serta indikator kesehatan dasar.",
      "Menyusun ringkasan laporan per wilayah agar tren temuan lebih mudah dibaca oleh tim program kesehatan kerja.",
    ],
    stack: ["Google Sheets", "Data Cleaning", "Data Analysis"],
    accent: "emerald",
    icon: "activity",
    isConfidential: true,
    confidentialityNote:
      "Identitas dan data medis peserta bersifat rahasia, sehingga data asli tidak ditampilkan.",
  },
  {
    id: "analisa-pengujian-kesja",
    showcaseId: "analisa-pengujian-kesja",
    title: "Analisa Data Pengujian Kesehatan Kerja (Kesja)",
    shortTitle: "Analisa Pengujian Kesja",
    category: "Standardisasi Data",
    summary:
      "Perapian dan penyeragaman data hasil pengujian kesehatan kerja dari berbagai instansi penguji agar siap dijadikan laporan dan dashboard.",
    methodology: [
      "Menyeragamkan berbagai istilah jenis pemeriksaan kesehatan kerja yang beragam ke dalam kategori baku yang konsisten.",
      "Merapikan data nama perusahaan, wilayah domisili, dan sektor usaha untuk mencegah pencatatan ganda.",
      "Menyiapkan struktur data bersih yang siap langsung dihubungkan ke dashboard pelaporan di Looker Studio.",
    ],
    stack: ["Google Sheets", "Data Standardization", "Looker Studio"],
    accent: "amber",
    icon: "clipboard-check",
    isConfidential: true,
    confidentialityNote:
      "Data perusahaan dan hasil pengujian bersifat internal, sehingga angka dan dataset asli tidak dipublikasikan.",
  },
];

export const workExperiences: WorkExperience[] = [
  {
    id: "kemnaker-p3k3",
    role: "Data Analyst Intern",
    organization: "Direktorat Pengujian Promosi dan Pengendalian K3 (Dit. P3K3)",
    subOrganization: "Kementerian Ketenagakerjaan Republik Indonesia",
    startDate: "2026-08-01",
    endDate: "2027-02-09",
    status: "Magang",
    program: "MagangHub",
    location: "Jakarta Selatan, Indonesia",
    overview:
      "Mengolah, merapikan, dan memvisualisasikan data Keselamatan dan Kesehatan Kerja (K3) serta membantu membangun perangkat digital untuk mempercepat pekerjaan pelaporan dan evaluasi internal.",
    accent: "cyan",
    confidentialBanner:
      "Proyek bersifat internal instansi — hanya gambaran umum yang ditampilkan tanpa data asli.",
    projects: p3k3Projects,
  },
  {
    id: "kip-dki-jakarta",
    role: "IT Support Intern",
    organization: "Komisi Informasi Provinsi DKI Jakarta",
    subOrganization: "Bidang Pengelolaan Informasi & Infrastruktur IT",
    startDate: "2024-09-01",
    endDate: "2024-12-31",
    status: "Magang",
    location: "DKI Jakarta, Indonesia",
    overview:
      "Membantu optimasi portal berita publik instansi, pembuatan prototipe website cadangan berbasis Laravel, serta dukungan operasional IT harian.",
    accent: "blue",
    documentLink: {
      label: "Dokumen Magang",
      href: "https://drive.google.com/drive/folders/175FgvCmMN4krAftxhpk-3HUgdqq6fBlm?usp=sharing",
    },
    tasks: [
      {
        title: "SEO Optimization",
        desc: "Melakukan audit dan optimasi skor SEO pada portal berita instansi agar informasi publik lebih mudah ditemukan di mesin pencari.",
        tags: ["Yoast SEO", "Content Audit", "Web Analytics"],
      },
      {
        title: "System Development",
        desc: "Membangun prototipe website cadangan instansi menggunakan Laravel 6 secara bertahap dengan pendekatan Agile.",
        tags: ["Laravel 6", "PHP", "MySQL", "Agile"],
      },
    ],
  },
];

export const showcaseProjects: ShowcaseProject[] = [
  ...p3k3Projects.map((project) => ({
    id: project.id,
    title: project.title,
    role: "Data Analyst Intern",
    year: "2026",
    category: project.category,
    desc: project.summary,
    points: project.methodology,
    stack: project.stack,
    icon: project.icon,
    accentColor: project.accent,
    githubUrl: null,
    presentationUrl: null,
    isConfidential: true,
    confidentialityNote: project.confidentialityNote,
    organization:
      "Direktorat Pengujian Promosi dan Pengendalian K3 (Dit. P3K3) — Kemnaker RI",
  })),
  {
    id: "telehealth-unj",
    title: "Sistem Telehealth UNJ",
    role: "Fullstack Web Developer",
    year: "2025",
    category: "Healthcare Web System",
    desc: "Modul Manajemen Rekam Medis Elektronik untuk Neonatus (NICU). Mengotomatisasi pencatatan data identitas, observasi medis, dan histori perawatan pasien secara real-time.",
    points: [
      "Merancang arsitektur basis data MySQL untuk data medis sensitif.",
      "Membangun modul manajemen identitas menggunakan Laravel Security.",
      "Implementasi pelaporan observasi dokter dengan sinkronisasi real-time.",
      "Kolaborasi aktif dalam pengujian fungsionalitas sistem (Black Box & UAT).",
    ],
    stack: ["Laravel", "MySQL", "PHP", "Bootstrap"],
    logo: "/Logo 1_1.svg",
    accentColor: "blue",
    githubUrl: "https://github.com/digraizham/web-neonatus",
    presentationUrl: null,
  },
  {
    id: "collagen-app",
    title: "Collagen App",
    role: "Frontend / UI Developer",
    year: "2022 - 2023",
    category: "Mobile Application",
    desc: "Aplikasi mobile hibrida berbasis Android yang menggabungkan interaksi media sosial dengan fungsionalitas e-commerce dalam satu platform.",
    points: [
      "Melakukan riset & perancangan UI berorientasi kemudahan navigasi (User-Centric).",
      "Implementasi komponen UI kompleks ke dalam kode pemrograman Flutter/Dart.",
      "Melakukan optimasi performa responsif di berbagai spesifikasi perangkat Android.",
    ],
    stack: ["Flutter", "Dart", "Android", "Figma"],
    logo: "/image_3ed274.png",
    accentColor: "emerald",
    githubUrl: "https://github.com/rolandroman/Team-Final-Project-Collagen",
    presentationUrl: null,
  },
  {
    id: "kingdesign",
    title: "KingDesign",
    role: "Web Developer & Planner",
    year: "2023",
    category: "Web & Business Platform",
    desc: "Platform profil bisnis dan jasa desain grafis dengan modul transaksi. Berhasil mencapai Top 100 Program Mahasiswa Wirausaha (PMW) Nasional.",
    points: [
      "Membangun logika pemrosesan transaksi pemesanan desain menggunakan PHP Native.",
      "Menyusun dokumentasi teknis menyeluruh & proposal bisnis strategis.",
      "Mempresentasikan teknis solusi di hadapan panel penguji PMW Nasional.",
    ],
    stack: ["PHP Native", "MySQL", "CSS", "Business"],
    logo: "/image_3e6920.png",
    accentColor: "amber",
    githubUrl: "https://github.com/danandak/rpl-kingdesign",
    presentationUrl:
      "https://www.canva.com/design/DAFgK85ec_g/7fIbAU6RQD_tWT7Ki6Wh_w/view?utm_content=DAFgK85ec_g&utm_campaign=designshare&utm_medium=link&utm_source=viewer",
  },
];
