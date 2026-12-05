export interface TechStackItem {
  name: string;
  url: string;
}

export interface TechStackCategory {
  id: string;
  label: string;
  dotClass: string;
  badgeClass: string;
  items: TechStackItem[];
}

export const techStackCategories: TechStackCategory[] = [
  {
    id: "data-analytics",
    label: "Data & Analytics",
    dotClass: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]",
    badgeClass: "text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
    items: [
      { name: "Python", url: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "SQL (MySQL)", url: "https://cdn.simpleicons.org/mysql/4169E1" },
      { name: "PostgreSQL", url: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "BigQuery", url: "https://cdn.simpleicons.org/googlebigquery/669DF6" },
      { name: "Pandas", url: "https://cdn.simpleicons.org/pandas/ffffff" },
      { name: "NumPy", url: "https://cdn.simpleicons.org/numpy/4DABCF" },
    ],
  },
  {
    id: "web-app",
    label: "Web & App",
    dotClass: "bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.6)]",
    badgeClass: "text-blue-300 bg-blue-500/10 border-blue-500/20",
    items: [
      { name: "Laravel", url: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "PHP", url: "https://cdn.simpleicons.org/php/white" },
      { name: "JavaScript", url: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "HTML", url: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "Tailwind CSS", url: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "Flutter", url: "https://cdn.simpleicons.org/flutter/02569B" },
    ],
  },
  {
    id: "bi-tools",
    label: "BI, Spreadsheet & Tools",
    dotClass: "bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]",
    badgeClass: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
    items: [
      { name: "Looker Studio", url: "https://cdn.simpleicons.org/looker/4285F4" },
      { name: "Google Sheets", url: "https://cdn.simpleicons.org/googlesheets/34A853" },
      {
        name: "Microsoft Excel",
        url: "https://api.iconify.design/mdi/microsoft-excel.svg?color=%23217346",
      },
      { name: "Android Studio", url: "https://cdn.simpleicons.org/androidstudio/34A853" },
      { name: "Jira", url: "https://cdn.simpleicons.org/jira/0052CC" },
    ],
  },
];
