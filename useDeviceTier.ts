"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "low" | "medium" | "high";

interface TierConfig {
  tier: DeviceTier;
  particleCount: number;
  dpr: number;
  webglSupported: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function useDeviceTier(): TierConfig {
  const [config, setConfig] = useState<TierConfig>({
    tier: "medium",
    particleCount: 9000,
    dpr: 1.5,
    webglSupported: true,
  });

  useEffect(() => {
    const webglSupported = detectWebGL();
    const memory = (navigator as any).deviceMemory ?? 4;
    const cores = navigator.hardwareConcurrency ?? 4;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const width = window.innerWidth;

    let tier: DeviceTier = "high";
    if (isMobile || memory <= 4 || cores <= 4 || width < 768) tier = "low";
    else if (memory <= 8 || cores <= 8) tier = "medium";

    const particleCount = tier === "low" ? 3500 : tier === "medium" ? 9000 : 18000;
    const dpr = tier === "low" ? 1 : tier === "medium" ? 1.5 : Math.min(window.devicePixelRatio, 2);

    setConfig({ tier, particleCount, dpr, webglSupported });
  }, []);

  return config;
}
