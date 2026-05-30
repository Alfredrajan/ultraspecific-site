"use client";
import { motion } from "framer-motion";

const credentials = [
  "macOS power-user & system internals specialist",
  "Algorithmic trading environment builder (MT5 + TradingView)",
  "3D & video production pipeline architect (Blender, Maxon, Filmora)",
  "Digital privacy & OpSec practitioner",
  "Workflow architecture & tool integration specialist",
];

export default function About() {
  return (
    <section id="about" className="bg-[#0A0A0A] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Founder visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#6366F1]/20 to-[#6366F1]/5 border border-[#6366F1]/20 flex items-center justify-center">
              <span className="text-8xl">👤</span>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#6366F1] text-white text-sm font-mono font-bold px-4 py-2 rounded-xl">
              Founder · Milo
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#6366F1] font-mono text-sm tracking-widest uppercase">
              About
            </span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-6 leading-tight tracking-tight">
              Built by someone who actually uses this stuff.
            </h2>
            <p className="text-[#888] leading-relaxed mb-6">
              Milo isn&apos;t a consultant who delegates. He&apos;s a technical
              generalist who has built algorithmic trading environments, 3D
              production pipelines, and privacy-first digital setups — for
              himself, and for clients.
            </p>
            <p className="text-[#888] leading-relaxed mb-8">
              The gap between what most agencies promise and what they deliver
              is where Ultraspecific lives. We don&apos;t pitch decks. We
              build systems.
            </p>
            <ul className="space-y-3">
              {credentials.map((cred, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-sm text-[#888]"
                >
                  <span className="text-[#6366F1] mt-0.5 shrink-0">▸</span>
                  {cred}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
