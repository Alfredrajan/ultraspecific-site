"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🔍",
    title: "Systems Audit & Optimisation",
    description:
      "Full diagnostic of your digital setup: apps, workflows, overhead. We find what's slowing you down and rebuild it lean. Faster, cleaner, less exposed.",
    tag: "One-time · Retainer",
  },
  {
    icon: "⚙️",
    title: "Workflow Architecture & Tool Integration",
    description:
      "We design and connect your tools from scratch. Notion, APIs, automations, AI layers — all wired together into a system that actually works.",
    tag: "Consulting · Build",
  },
  {
    icon: "📊",
    title: "Technical Due Diligence & Research",
    description:
      "Deep-dive research reports, tool audits, and comparison decks. Know exactly what to build — and what not to — before you spend a dollar.",
    tag: "Research · Reporting",
  },
  {
    icon: "🧠",
    title: "Digital Operations Consulting",
    description:
      "Ongoing strategic and operational support for founders who need a technical co-thinker, not just an executor. We think with you, then build.",
    tag: "Hourly · Retainer",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#0A0A0A] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#6366F1] font-mono text-sm tracking-widest uppercase">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
            Four ways we work.
          </h2>
          <p className="text-[#888] mt-4 text-lg max-w-xl">
            Every engagement is different. Every solution is specific.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-[#6366F1]/40 transition-all duration-300 hover:shadow-xl hover:shadow-[#6366F1]/5 cursor-default"
            >
              <span className="text-3xl mb-4 block">{service.icon}</span>
              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-[#888] leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="text-xs font-mono text-[#6366F1] bg-[#6366F1]/10 px-3 py-1 rounded-full">
                {service.tag}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
