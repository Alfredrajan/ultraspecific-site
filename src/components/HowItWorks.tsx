"use client";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Book a Strategy Call",
    description:
      "30 minutes. You explain the problem. We ask the right questions. No deck required, no jargon needed.",
  },
  {
    number: "02",
    title: "Spec & Scope",
    description:
      "We map out exactly what needs to be built, integrated, or fixed. Full written scope. No surprises.",
  },
  {
    number: "03",
    title: "Build & Deliver",
    description:
      "We execute. Fast, precise, documented. You get a working system, not a Figma mock.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    description:
      "Optional retainer to maintain, iterate, and expand. We grow with your operation.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0A0A0A] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-[#6366F1] font-mono text-sm tracking-widest uppercase">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 tracking-tight">
            How it works.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#6366F1]/40 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center px-6 relative"
            >
              <div className="w-16 h-16 rounded-full border-2 border-[#6366F1]/50 bg-[#6366F1]/10 flex items-center justify-center mx-auto mb-6 relative z-10">
                <span className="text-[#6366F1] font-mono font-bold text-lg">
                  {step.number}
                </span>
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
              <p className="text-[#888] text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
