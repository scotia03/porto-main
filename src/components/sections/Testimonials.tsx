"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Testimonials"
          title="Kesan dari rekan kolaborasi"
          description="Social proof ini penting untuk menunjukkan gaya kerja dan kualitas hasil di project nyata."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="rounded-2xl border border-border bg-surface p-6 shadow-[0_14px_38px_-34px_rgba(0,0,0,0.7)]"
            >
              <p className="text-base leading-relaxed text-foreground/90">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
