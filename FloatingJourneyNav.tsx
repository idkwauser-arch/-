"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { chapters, JOURNEY_STAGES } from "@/lib/journey";

// Maps each chapter index to one of the seven journey stages
const stageForChapter = (i: number) => {
  if (i === 0) return 0; // خلأ
  if (i === 1 || i === 2) return 1; // نور
  if (i === 3) return 2; // کیهان
  if (i === 4 || i === 5) return 3; // حیات
  if (i === 6 || i === 7) return 4; // خودآگاهی
  if (i === 8 || i === 9) return 5; // بازگشت
  return 6; // وحدت
};

export default function FloatingJourneyNav() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const update = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const raw = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    const idx = Math.min(chapters.length - 1, Math.floor(raw * chapters.length));
    setActive(idx);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [update]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const stage = stageForChapter(active);

  return (
    <>
      {/* stage progress pill, top center */}
      <div className="pointer-events-none fixed inset-x-0 top-5 z-40 flex justify-center">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 font-vazir text-[11px] text-white/60 backdrop-blur-md">
          {JOURNEY_STAGES.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span
                className={`transition-colors duration-500 ${
                  i === stage ? "text-gold" : i < stage ? "text-white/40" : "text-white/25"
                }`}
              >
                {s}
              </span>
              {i < JOURNEY_STAGES.length - 1 && <span className="text-white/15">→</span>}
            </span>
          ))}
        </div>
      </div>

      {/* menu toggle, top right (visually "start" in RTL) */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="فهرست فصل‌ها"
        aria-expanded={open}
        className="fixed left-6 top-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 backdrop-blur-md transition hover:border-gold/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
        </svg>
      </button>

      <motion.nav
        initial={false}
        animate={{ opacity: open ? 1 : 0, x: open ? 0 : 20, pointerEvents: open ? "auto" : "none" }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-6 top-20 z-40 w-56 rounded-2xl border border-white/10 bg-black/50 p-3 font-vazir backdrop-blur-xl"
      >
        <ul className="flex flex-col gap-1">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                onClick={() => goTo(c.id)}
                className={`block w-full rounded-lg px-3 py-2 text-right text-sm transition ${
                  i === active ? "bg-white/10 text-gold" : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                {c.navLabel}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => goTo("about-theory")}
              className="block w-full rounded-lg px-3 py-2 text-right text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
            >
              درباره نظریه
            </button>
          </li>
        </ul>
      </motion.nav>
    </>
  );
}
