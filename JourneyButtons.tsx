"use client";

import { journeyState } from "@/lib/sharedState";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function ReplayJourneyButton() {
  const replay = () => {
    journeyState.coreGrowth = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <button
      onClick={replay}
      className="font-vazir rounded-full border border-gold/40 bg-gold/10 px-7 py-3 text-sm text-gold transition hover:bg-gold/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
    >
      بازگشت به آغاز سفر
    </button>
  );
}

export function ReadTheoryButton() {
  return (
    <button
      onClick={() => scrollToId("about-theory")}
      className="font-vazir rounded-full border border-white/20 bg-white/5 px-7 py-3 text-sm text-white/80 transition hover:border-white/40 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
    >
      خواندن متن نظریه
    </button>
  );
}
