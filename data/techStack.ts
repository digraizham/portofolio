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
    dotClass: "bg-[#eaf5f5]",
    badgeClass: "bg-[#252529] text-[#eaf5f5] border-[#303032]",
    items: [
      { name: "Python", url: "https://cdn.simpleicons.org/python/4B8BBE" },
      { name: "SQL (MySQL)", url: "https://cdn.simpleicons.org/mysql/5C9CE6" },
      { name: "PostgreSQL", url: "https://cdn.simpleicons.org/postgresql/699ECA" },
      { name: "BigQuery", url: "https://cdn.simpleicons.org/googlebigquery/669DF6" },
      { name: "Pandas", url: "https://cdn.simpleicons.org/pandas/f7f4ef" },
      { name: "NumPy", url: "https://cdn.simpleicons.org/numpy/4DABCF" },
    ],
  },
  {
    id: "web-app",
    label: "Web & App",
    dotClass: "bg-[#fd429c]",
    badgeClass: "bg-[#421e32] text-[#fd9fcb] border-[#fd429c]/25",
    items: [
      { name: "Laravel", url: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "PHP", url: "https://cdn.simpleicons.org/php/AEB2D5" },
      { name: "JavaScript", url: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "HTML", url: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "Tailwind CSS", url: "https://cdn.simpleicons.org/tailwindcss/38BDF8" },
      { name: "Flutter", url: "https://cdn.simpleicons.org/flutter/54C5F8" },
    ],
  },
  {
    id: "bi-tools",
    label: "BI, Spreadsheet & Tools",
    dotClass: "bg-[#02d95c]",
    badgeClass: "bg-[#183526] text-[#02d95c] border-[#02d95c]/25",
    items: [
      { name: "Looker Studio", url: "https://cdn.simpleicons.org/looker/669DF6" },
      { name: "Google Sheets", url: "https://cdn.simpleicons.org/googlesheets/34A853" },
      {
        name: "Microsoft Excel",
        url: "https://api.iconify.design/mdi/microsoft-excel.svg?color=%2333C481",
      },
      { name: "Android Studio", url: "https://cdn.simpleicons.org/androidstudio/3DDC84" },
      { name: "Jira", url: "https://cdn.simpleicons.org/jira/4C9AFF" },
    ],
  },
];
