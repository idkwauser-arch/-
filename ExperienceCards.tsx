"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { experienceCards } from "@/lib/journey";
import { journeyState } from "@/lib/sharedState";

export default function ExperienceCards() {
  const [merged, setMerged] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setMerged((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const count = Object.values(next).filter(Boolean).length;
      journeyState.coreGrowth = Math.min(count / experienceCards.length, 1);
      return next;
    });
  };

  return (
    <div className="mt-8 grid w-full max-w-3xl grid-cols-2 gap-3 font-vazir sm:grid-cols-3">
      {experienceCards.map((card) => {
        const isMerged = !!merged[card.id];
        return (
          <motion.button
            key={card.id}
            onClick={() => toggle(card.id)}
            whileTap={{ scale: 0.96 }}
            aria-pressed={isMerged}
            className={`group relative flex flex-col gap-2 rounded-xl border p-4 text-right transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
              isMerged
                ? "border-gold/50 bg-gold/10"
                : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
            }`}
          >
            <span className={`text-sm font-semibold ${isMerged ? "text-gold" : "text-white/85"}`}>
              {card.label}
            </span>
            <span
              className={`text-xs leading-6 transition-all duration-500 ${
                isMerged ? "max-h-24 opacity-90 text-white/70" : "max-h-0 overflow-hidden opacity-0 group-hover:max-h-24 group-hover:opacity-80 group-hover:text-white/60"
              }`}
            >
              {card.text}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
