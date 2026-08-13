"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks raw scroll progress (0..1) of the whole document in a ref,
 * updated on scroll/resize without causing React re-renders — the 3D
 * layer reads it directly inside useFrame for smooth 60fps interpolation.
 */
export function useScrollProgress() {
  const progress = useRef(0);

  useEffect(() => {
    const update = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      progress.current = scrollHeight > 0 ? Math.min(Math.max(y / scrollHeight, 0), 1) : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}
