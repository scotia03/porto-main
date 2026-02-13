"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-6xl rounded-3xl border border-border bg-surface p-7 sm:p-10"
      >
        <SectionHeading
          kicker="About Me"
          title={profile.aboutHeadline}
          description={profile.aboutBody}
        />
        <div className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
          <span className="rounded-2xl border border-border bg-background px-4 py-3 text-muted">
            Based in {profile.location}
          </span>
          <span className="rounded-2xl border border-border bg-background px-4 py-3 text-muted">
            Open for freelance
          </span>
          <span className="rounded-2xl border border-border bg-background px-4 py-3 text-muted">
            Available for remote
          </span>
        </div>
      </motion.div>
    </section>
  );
}
