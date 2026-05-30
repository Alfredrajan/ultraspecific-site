"use client";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="bg-[#0A0A0A] py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] bg-[#6366F1]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Got a specific problem?
            <br />
            <span className="text-[#6366F1]">We&apos;ve got a specific answer.</span>
          </h2>
          <p className="text-[#888] text-lg mb-10 max-w-xl mx-auto">
            Book a free 30-minute strategy call. No pitch, no deck. Just an
            honest conversation about what you need built.
          </p>
          <motion.a
            href="https://calendly.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block bg-[#6366F1] hover:bg-[#4F46E5] text-white font-bold text-lg px-10 py-5 rounded-xl transition-colors duration-200 shadow-2xl shadow-[#6366F1]/30"
          >
            Book a Strategy Call →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
