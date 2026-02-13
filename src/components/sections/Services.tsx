"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Services"
          title="Fitur layanan yang paling sering diminta client"
          description="Paket kerja dibuat modular, jadi kamu bisa ambil layanan sesuai kebutuhan project."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-border bg-surface p-6 shadow-[0_14px_45px_-34px_rgba(0,0,0,0.65)]"
            >
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/85">
                {service.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {service.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
