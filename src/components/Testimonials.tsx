"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Milo fixed in 2 hours what I'd been stuck on for weeks. Diagnosed it immediately, documented everything, and left the system better than before.",
    name: "Early Client",
    role: "Freelance Creative",
  },
  {
    quote:
      "The system he built basically runs itself now. We haven't touched it in three months and it just works.",
    name: "Workflow Client",
    role: "Founder",
  },
  {
    quote:
      "Nobody else could figure out what was wrong. He diagnosed it immediately and explained every step so I actually understood what was happening.",
    name: "Tech Audit Client",
    role: "Small Business Owner",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F5F5F5] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-[#6366F1] font-mono text-sm tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mt-3 tracking-tight">
            What clients say.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-[#0A0A0A]/5 hover:shadow-md transition-shadow"
            >
              <p className="text-[#333] leading-relaxed mb-6 text-[15px]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#6366F1]/20 flex items-center justify-center text-[#6366F1] font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-[#0A0A0A] text-sm">{t.name}</p>
                  <p className="text-[#888] text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
