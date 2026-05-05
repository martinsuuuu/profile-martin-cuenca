"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-28 px-6 bg-[var(--surface)]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-[var(--accent)] text-sm tracking-widest uppercase font-medium">
            02 — Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Career Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border)] -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative md:grid md:grid-cols-2 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:[direction:rtl]"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full z-10 items-center justify-center"
                  style={{ background: exp.current ? "var(--accent)" : "var(--border)" }}
                />

                <div className={i % 2 === 0 ? "md:pr-10" : "md:pl-10 md:[direction:ltr]"}>
                  <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)] transition-all group">
                    <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                      <div>
                        <h3 className="font-semibold text-lg group-hover:text-[var(--accent)] transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-[var(--accent)] text-sm font-medium">{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs text-[var(--text-muted)] whitespace-nowrap">
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full text-xs bg-[var(--accent-glow)] text-[var(--accent)] border border-[var(--accent)]/30">
                            Current
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                          <CheckCircle2 size={14} className="text-[var(--accent)] mt-0.5 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty column for alternating layout */}
                <div />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
