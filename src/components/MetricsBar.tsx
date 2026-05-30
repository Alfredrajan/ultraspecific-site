"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * to));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-bold text-[#0A0A0A]">
      {count}
      {suffix}
    </span>
  );
}

const metrics = [
  { value: 5, suffix: "+", label: "Systems Built" },
  { value: 3, suffix: "", label: "Domains of Deep Expertise" },
  { value: 100, suffix: "%", label: "Zero Fluff, All Output" },
];

export default function MetricsBar() {
  return (
    <section className="bg-[#F5F5F5] py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x divide-[#0A0A0A]/10">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center px-8"
            >
              <Counter to={m.value} suffix={m.suffix} />
              <p className="text-[#888] text-sm font-medium mt-2 uppercase tracking-widest">
                {m.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
