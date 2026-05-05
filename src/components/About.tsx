"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Mail, Phone, Globe } from "lucide-react";
import { profile } from "@/lib/data";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="text-[var(--accent)] text-sm tracking-widest uppercase font-medium">
            01 — About
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
              {profile.bio}
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              With 5+ years spanning corporate engineering and independent
              consulting, I&apos;ve worked across industries — finance, health
              tech, and AI-integrated software — building everything from
              data pipelines and microservices to prompt-engineered GPT workflows.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            {[
              { icon: MapPin, label: profile.location },
              { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
              { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
              { icon: Globe, label: "linkedin.com/in/cuencamartin", href: profile.linkedin },
            ].map(({ icon: Icon, label, href }) => (
              <div
                key={label}
                className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors group"
              >
                <div className="p-2 rounded-lg bg-[var(--accent-glow)]">
                  <Icon size={16} className="text-[var(--accent)]" />
                </div>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-sm text-[var(--text-secondary)]">{label}</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
