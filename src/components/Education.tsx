"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "@/lib/data";
import { GraduationCap, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-28 px-6 bg-[var(--surface)]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-[var(--accent)] text-sm tracking-widest uppercase font-medium">
            04 — Education
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Academic Background</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="p-7 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--accent)] transition-all group"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="p-3 rounded-xl bg-[var(--accent-glow)] shrink-0 group-hover:bg-[var(--accent)] transition-colors">
                  <GraduationCap size={20} className="text-[var(--accent)] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <span className="text-xs text-[var(--text-muted)]">{edu.period}</span>
                  <h3 className="font-semibold text-base mt-0.5">{edu.school}</h3>
                </div>
              </div>

              <p className="text-[var(--accent)] font-medium text-sm">{edu.degree}</p>
              {edu.major && (
                <p className="text-[var(--text-secondary)] text-sm">{edu.major}</p>
              )}

              {edu.thesis && (
                <div className="mt-5 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen size={13} className="text-[var(--accent)]" />
                    <span className="text-xs text-[var(--accent)] font-medium uppercase tracking-wider">
                      Thesis
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {edu.thesis}
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
