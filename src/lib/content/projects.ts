import type { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    title: "Personal Portfolio",
    description:
      "Website portfolio personal dengan design modern, smooth scrolling, animasi interaktif, dan contact form berbasis API.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    year: "2026",
    category: "Portfolio Website",
    impact: "Menyediakan profil profesional yang bisa diakses publik 24/7.",
    liveUrl: "https://porto-main.vercel.app",
    repoUrl: "https://github.com/scotia03/porto-main",
  },
  {
    title: "Studio Profile",
    description:
      "Website profil perusahaan kreatif dengan layout editorial dan transisi antar section yang lembut.",
    stack: ["Next.js", "Tailwind", "Lenis", "Motion"],
    year: "2025",
    category: "Company Profile",
    impact: "Waktu baca halaman utama naik 34%.",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "TaskFlow Dashboard",
    description:
      "Dashboard manajemen task yang fokus pada keterbacaan data, komponen reusable, dan interaksi cepat.",
    stack: ["React", "TypeScript", "Chart UI", "REST API"],
    year: "2024",
    category: "Web App Dashboard",
    impact: "Reducing task input flow dari 6 ke 3 langkah.",
    liveUrl: "#",
    repoUrl: "#",
  },
];
