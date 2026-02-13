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
    title: "Casir Main",
    description:
      "Aplikasi kasir sederhana untuk UMKM dengan alur transaksi cepat dan tampilan antarmuka yang mudah dipahami.",
    stack: ["Next.js", "React", "Tailwind", "Local Storage"],
    year: "2026",
    category: "Kasir Web App",
    impact: "Membantu pencatatan transaksi harian lebih rapi dan terstruktur.",
    liveUrl: "https://casir-main.vercel.app",
    repoUrl: "https://github.com/scotia03/casir-main",
  },
  {
    title: "Admin UI Dashboard",
    description:
      "Template dashboard admin dengan komponen UI reusable untuk kebutuhan monitoring data dan manajemen konten.",
    stack: ["Next.js", "React", "Tailwind", "Dashboard UI"],
    year: "2024",
    category: "Admin Dashboard",
    impact: "Mempercepat pembuatan antarmuka admin melalui pola komponen yang konsisten.",
    liveUrl: "https://admin-ui-black-pi.vercel.app",
    repoUrl: "https://github.com/scotia03/admin-ui",
  },
];
