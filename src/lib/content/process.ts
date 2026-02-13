import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Memahami tujuan project, user persona, dan metrik keberhasilan sebelum coding dimulai.",
  },
  {
    step: "02",
    title: "UI Crafting",
    description:
      "Mendesain struktur section, ritme visual, dan interaction states agar experience terasa solid.",
  },
  {
    step: "03",
    title: "Build & Motion",
    description:
      "Implementasi dengan Next.js + TypeScript dan menambahkan motion ringan yang meaningful.",
  },
  {
    step: "04",
    title: "Polish & Launch",
    description:
      "Audit performa, accessibility, dan quality check lint/build sebelum deployment.",
  },
];
