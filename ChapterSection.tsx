"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Chapter } from "@/lib/journey";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const alignClass: Record<Chapter["align"], string> = {
  center: "items-center text-center",
  start: "items-end text-right md:pl-24",
  end: "items-start text-right md:pr-24",
};

export default function ChapterSection({
  chapter,
  children,
  minHeight = "220vh",
}: {
  chapter: Chapter;
  children?: ReactNode;
  minHeight?: string;
}) {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "top 30%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, textRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={chapter.id}
      style={{ minHeight }}
      className="relative flex w-full scroll-mt-24 flex-col justify-center px-6 md:px-16"
      aria-label={chapter.title}
    >
      <div className={`flex w-full flex-col gap-5 ${alignClass[chapter.align]}`}>
        <div ref={textRef} className="max-w-2xl font-vazir">
          <span className="mb-3 block text-xs tracking-cinematic text-gold/70">{chapter.eyebrow}</span>
          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            {chapter.title}
          </h2>
          <div className="flex flex-col gap-4">
            {chapter.lines.map((line, i) => (
              <p key={i} className="text-base leading-8 text-white/75 sm:text-lg">
                {line}
              </p>
            ))}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
