"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/content";

function getHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          kicker="Projects"
          title="Beberapa project yang menunjukkan style dan cara kerja saya"
          description="Project di bawah ini sudah live di production. Klik Live Demo untuk melihat hasil deploy langsung."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: "easeOut",
              }}
              className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-[0_16px_40px_-32px_rgba(0,0,0,0.7)]"
            >
              <div className="flex items-center justify-between text-sm text-muted">
                <p>{project.year}</p>
                <p>{project.category}</p>
              </div>
              <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-foreground/85">
                {project.description}
              </p>
              <p className="mt-4 rounded-xl border border-border/80 bg-background px-3 py-2 text-sm text-muted">
                {project.impact}
              </p>
              <p className="mt-3 w-fit rounded-full border border-border bg-background px-3 py-1 text-xs text-muted">
                Live: {getHost(project.liveUrl)}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-4 text-sm font-medium">
                <a
                  href={project.liveUrl}
                  className="text-accent transition-transform group-hover:translate-x-0.5 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo (Vercel)
                </a>
                <a
                  href={project.repoUrl}
                  className="text-foreground/80 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
