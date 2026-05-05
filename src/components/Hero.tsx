"use client";

import { motion } from "framer-motion";
import { ArrowDown, Globe, Mail } from "lucide-react";
import { profile } from "@/lib/data";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 bg-[var(--accent)] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-10 bg-[var(--accent-2)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div {...fadeUp(0.1)}>
          <span className="inline-block px-3 py-1 rounded-full border border-[var(--accent)] text-[var(--accent)] text-xs tracking-widest uppercase mb-6">
            Available for projects
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
        >
          {profile.name.split(" ").slice(0, 2).join(" ")}
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--accent), var(--accent-2))",
            }}
          >
            {profile.name.split(" ").slice(2).join(" ")}
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-xl md:text-2xl text-[var(--text-secondary)] mb-3 font-medium"
        >
          {profile.title}
        </motion.p>

        <motion.p
          {...fadeUp(0.4)}
          className="text-[var(--text-muted)] text-base max-w-xl mx-auto mb-10"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          {...fadeUp(0.5)}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl font-medium text-sm text-white transition-all hover:opacity-90 hover:scale-105"
            style={{
              background:
                "linear-gradient(135deg, var(--accent), var(--accent-2))",
            }}
          >
            Get in touch
          </a>
          <a
            href="#experience"
            className="px-6 py-3 rounded-xl font-medium text-sm border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-all"
          >
            See my work
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.6)}
          className="flex items-center justify-center gap-5 mt-10"
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            aria-label="LinkedIn"
          >
            <Globe size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
