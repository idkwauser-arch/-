"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const FREQUENCIES = [55, 82.4, 110, 164.8]; // low drone chord (A1, E2, A2, E3)

export default function AmbientAudioToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ osc: OscillatorNode; gain: GainNode }[]>([]);

  useEffect(() => {
    return () => {
      nodesRef.current.forEach(({ osc }) => osc.stop());
      ctxRef.current?.close();
    };
  }, []);

  const start = () => {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2.5);

    nodesRef.current = FREQUENCIES.map((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.02;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 3;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      const gain = ctx.createGain();
      gain.gain.value = 1 / FREQUENCIES.length;

      osc.connect(gain);
      gain.connect(master);
      osc.start();
      return { osc, gain };
    });
  };

  const stop = () => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    nodesRef.current.forEach(({ osc }) => {
      try {
        osc.stop(ctx.currentTime + 1.2);
      } catch {
        /* noop */
      }
    });
    setTimeout(() => ctx.close(), 1400);
    ctxRef.current = null;
    nodesRef.current = [];
  };

  const toggle = () => {
    if (on) stop();
    else start();
    setOn(!on);
  };

  return (
    <motion.button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "خاموش کردن صدای زمینه" : "روشن کردن صدای زمینه"}
      className="fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-gold backdrop-blur-md transition hover:border-gold/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 1 }}
    >
      {on ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10v4h4l5 5V5L7 10H3z" />
          <path d="M16 8a5 5 0 0 1 0 8" />
          <path d="M19 5a9 9 0 0 1 0 14" opacity="0.5" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10v4h4l5 5V5L7 10H3z" />
          <path d="M17 9l5 6M22 9l-5 6" />
        </svg>
      )}
    </motion.button>
  );
}
