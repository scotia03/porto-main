"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Process"
          title="Alur kerja yang terstruktur dari brief sampai launch"
          description="Model ini membantu project tetap rapi, mengurangi revisi besar, dan menjaga timeline."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {processSteps.map((item, index) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <p className="font-mono text-sm text-accent">{item.step}</p>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/85">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
