"use client";

import { motion } from "framer-motion";
import { heroMetrics, profile } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-14 sm:pt-28 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.24),transparent_46%),radial-gradient(circle_at_bottom_left,rgba(173,139,85,0.24),transparent_44%)]" />
      <div className="pointer-events-none absolute top-16 -left-20 -z-10 h-60 w-60 rounded-full bg-accent/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#ad8b55]/20 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="w-fit rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted">
            {profile.location}
          </p>
          <h1 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="text-lg font-medium text-accent">{profile.role}</p>
          <p className="max-w-2xl text-base leading-relaxed text-foreground/85 sm:text-lg">
            {profile.headline}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              Lihat Project
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Hubungi Saya
            </a>
          </div>
          <div className="flex flex-wrap gap-3 pt-2 text-sm text-muted">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-surface px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-border bg-surface px-4 py-2 transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="rounded-3xl border border-border bg-surface/90 p-6 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:p-8"
        >
          <p className="text-sm text-muted">Ringkasan</p>
          <p className="mt-4 text-lg leading-relaxed text-foreground/90">
            {profile.shortBio}
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 text-center text-sm sm:grid-cols-3">
            {heroMetrics.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-background px-3 py-4"
              >
                <p className="text-xl font-semibold">{item.value}</p>
                <p className="mt-1 text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
