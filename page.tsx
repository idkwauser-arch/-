"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Scene from "@/components/canvas/Scene";
import FloatingJourneyNav from "@/components/FloatingJourneyNav";
import AmbientAudioToggle from "@/components/AmbientAudioToggle";
import ChapterSection from "@/components/sections/ChapterSection";
import ExperienceCards from "@/components/sections/ExperienceCards";
import TheorySection from "@/components/sections/TheorySection";
import { ReplayJourneyButton, ReadTheoryButton } from "@/components/ui/JourneyButtons";
import { chapters } from "@/lib/journey";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const scrollProgress = useScrollProgress();

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />

      {loaded && (
        <>
          <Scene scrollProgress={scrollProgress} />
          <FloatingJourneyNav />
          <AmbientAudioToggle />

          <main className="relative z-10">
            {chapters.map((chapter) => (
              <ChapterSection key={chapter.id} chapter={chapter}>
                {chapter.id === "growth" && <ExperienceCards />}
              </ChapterSection>
            ))}

            <div className="relative z-10 flex w-full flex-col items-center gap-6 px-6 py-20">
              <ReplayJourneyButton />
              <ReadTheoryButton />
            </div>

            <TheorySection />

            <footer className="relative z-10 border-t border-white/5 px-6 py-10 text-center font-vazir text-xs text-white/30">
              نظریه آگاهی واحد و تکامل‌یابنده — یک چارچوب فلسفی، نه یک ادعای علمی.
            </footer>
          </main>
        </>
      )}
    </>
  );
}
