"use client";
import { motion } from "framer-motion";

const cases = [
  {
    label: "Case Study 01",
    title: "macOS System Audit & Optimization",
    problem:
      "A power-user Mac setup had accumulated years of LaunchAgents, legacy npm/pip installs, and Application Support overhead — causing slowdowns, security exposure, and wasted resources.",
    result:
      "Reduced system overhead by 60%, removed all legacy agent exposure, and restored peak performance. The system runs cleaner now than day one.",
    tags: ["macOS", "Systems", "Security"],
    metric: "60% overhead reduction",
  },
  {
    label: "Case Study 02",
    title: "Algorithmic Trading Environment Build",
    problem:
      "A retail trader needed MetaTrader 5, TradingView, and a set of custom indicators wired into a single coherent workflow — signal monitoring, charting, and order execution all in one place.",
    result:
      "Built a seamless signal-to-execution environment. Charting, indicators, and MT5 integrated. Zero context-switching, full pipeline visibility.",
    tags: ["Trading", "Integration", "Automation"],
    metric: "0 context switches",
  },
];

export default function CaseStudies() {
  return (
    <section id="how-it-works" className="bg-[#F5F5F5] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[#6366F1] font-mono text-sm tracking-widest uppercase">
            Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A0A0A] mt-3 tracking-tight">
            Specific problems. Specific results.
          </h2>
        </motion.div>

        <div className="space-y-12">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
            >
              {/* Metric card */}
              <div className="w-full md:w-2/5">
                <div className="bg-[#0A0A0A] rounded-2xl p-10 text-center">
                  <div className="text-5xl font-bold text-[#6366F1] mb-2">
                    {c.metric}
                  </div>
                  <p className="text-[#888] text-sm font-mono">{c.label}</p>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5">
                <span className="text-[#6366F1] font-mono text-xs tracking-widest uppercase">
                  {c.label}
                </span>
                <h3 className="text-2xl font-bold text-[#0A0A0A] mt-2 mb-4">
                  {c.title}
                </h3>
                <p className="text-[#555] mb-3 leading-relaxed">
                  <strong className="text-[#0A0A0A]">Problem: </strong>
                  {c.problem}
                </p>
                <p className="text-[#555] leading-relaxed">
                  <strong className="text-[#0A0A0A]">Result: </strong>
                  {c.result}
                </p>
                <div className="flex gap-2 mt-5 flex-wrap">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono bg-[#0A0A0A]/10 text-[#0A0A0A] px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
