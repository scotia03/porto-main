"use client";

import { motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/content";

type ContactForm = {
  name: string;
  email: string;
  message: string;
  company: string;
};

const defaultForm: ContactForm = {
  name: "",
  email: "",
  message: "",
  company: "",
};

export function Contact() {
  const [form, setForm] = useState<ContactForm>(defaultForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [feedback, setFeedback] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "loading") {
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message ?? "Gagal mengirim pesan.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ?? "Pesan berhasil terkirim. Saya akan membalas secepatnya.",
      );
      setForm(defaultForm);
    } catch {
      setStatus("error");
      setFeedback("Koneksi bermasalah. Coba lagi beberapa saat.");
    }
  };

  return (
    <section id="contact" className="px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto grid max-w-6xl gap-10 rounded-3xl border border-border bg-surface p-7 sm:p-10 lg:grid-cols-[1fr_1.1fr]"
      >
        <div>
          <SectionHeading
            kicker="Contact"
            title="Punya ide project? Mari diskusi."
            description="Saya terbuka untuk kolaborasi freelance, pembuatan landing page, atau pengembangan front-end produk web skala kecil sampai menengah."
          />
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-border bg-background px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              {profile.email}
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-background px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-background px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Nama
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={form.name}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, name: event.target.value }))
                }
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                placeholder="Nama lengkap kamu"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={120}
                value={form.email}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, email: event.target.value }))
                }
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                placeholder="email@domain.com"
              />
            </div>
          </div>

          <div className="hidden">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, company: event.target.value }))
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm font-medium">
              Pesan
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={2000}
              value={form.message}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, message: event.target.value }))
              }
              className="min-h-36 rounded-xl border border-border bg-background px-4 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-accent"
              placeholder="Tulis kebutuhan project kamu di sini..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65"
            >
              {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
            </button>
            {feedback ? (
              <p
                className={`text-sm ${
                  status === "success" ? "text-accent" : "text-red-700"
                }`}
              >
                {feedback}
              </p>
            ) : null}
          </div>
        </form>
      </motion.div>
    </section>
  );
}
