"use client";

import { motion } from "framer-motion";
import { theoryPoints, relatedIdeas } from "@/lib/journey";

export default function TheorySection() {
  return (
    <section
      id="about-theory"
      className="relative z-10 mx-auto flex w-full max-w-3xl scroll-mt-24 flex-col gap-10 px-6 py-32 font-vazir md:px-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="mb-3 block text-xs tracking-cinematic text-gold/70">فصل سیزدهم</span>
        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">درباره نظریه</h2>
        <p className="mb-8 rounded-xl border border-gold/20 bg-gold/[0.06] px-5 py-4 text-sm leading-7 text-gold/90">
          این یک مدل فلسفی است، نه یک ادعای علمی اثبات‌شده. آنچه خواندید و دیدید، تلاشی است برای تصویر کردنِ
          پرسشی کهن با زبانی تازه.
        </p>

        <h3 className="mb-4 text-xl font-semibold text-white">این نظریه چه می‌گوید؟</h3>
        <ul className="flex flex-col gap-4">
          {theoryPoints.map((point, i) => (
            <li key={i} className="flex items-start gap-3 text-white/75">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
              <span className="leading-8">{point}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <h3 className="mb-2 text-xl font-semibold text-white">این نظریه به چه چیزهایی نزدیک است؟</h3>
        <p className="mb-6 text-sm leading-7 text-white/50">
          در ادامه چند سنت فکری آمده که با این مدل هم‌پوشانی دارند، بی‌آنکه با هیچ‌کدام یکسان باشد.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {relatedIdeas.map((idea) => (
            <div
              key={idea.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-white/20"
            >
              <p className="font-semibold text-white/85">{idea.title}</p>
              {idea.englishTitle && (
                <p className="mt-1 text-xs text-white/40" dir="ltr">
                  {idea.englishTitle}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
