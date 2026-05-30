"use client";

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F5] py-12 border-t border-[#0A0A0A]/10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-[#0A0A0A] font-bold text-lg font-mono">
          Ultra<span className="text-[#6366F1]">specific</span>
        </span>

        <div className="flex items-center gap-8">
          {["Services", "How It Works", "About"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="text-[#888] hover:text-[#0A0A0A] text-sm transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <p className="text-[#888] text-sm">
          © 2026 Ultraspecific. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
