"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Globe, Phone, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Globe,
    label: "LinkedIn",
    value: "linkedin.com/in/cuencamartin",
    href: profile.linkedin,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-28 px-6" ref={ref}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4"
        >
          <span className="text-[var(--accent)] text-sm tracking-widest uppercase font-medium">
            05 — Contact
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Let&apos;s work together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[var(--text-secondary)] text-lg mb-12 max-w-xl mx-auto"
        >
          Have a project in mind or want to collaborate? I&apos;m open to new opportunities — let&apos;s connect.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid gap-4"
        >
          {contacts.map(({ icon: Icon, label, value, href }, i) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--surface-2)] transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-[var(--accent-glow)] group-hover:bg-[var(--accent)] transition-colors">
                  <Icon size={16} className="text-[var(--accent)] group-hover:text-white transition-colors" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-[var(--text-muted)] mb-0.5">{label}</p>
                  <p className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    {value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors"
              />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
