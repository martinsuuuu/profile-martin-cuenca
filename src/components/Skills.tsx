"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "@/lib/data";
import { Code2, Server, Wrench, Bot, Users } from "lucide-react";

const categories = [
  { key: "languages", label: "Languages", icon: Code2, items: skills.languages },
  { key: "backend", label: "Backend & APIs", icon: Server, items: skills.backend },
  { key: "tools", label: "Tools & Practices", icon: Wrench, items: skills.tools },
  { key: "ai", label: "AI & Automation", icon: Bot, items: skills.ai },
  { key: "soft", label: "Soft Skills", icon: Users, items: skills.soft },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-[var(--accent)] text-sm tracking-widest uppercase font-medium">
            03 — Skills
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Technical Toolkit</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(({ key, label, icon: Icon, items }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-all group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-lg bg-[var(--accent-glow)] group-hover:bg-[var(--accent)] transition-colors">
                  <Icon size={16} className="text-[var(--accent)] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-sm">{label}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface-2)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
