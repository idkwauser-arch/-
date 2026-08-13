"use client";

import { useRef, MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { chapters } from "@/lib/journey";

const DISTANCE_BY_SHAPE: Record<string, number> = {
  voidTiny: 7,
  awarenessSphere: 21,
  fragments: 24,
  cosmicExplosion: 58,
  earthSphere: 17,
  lifeHelix: 19,
  humanSilhouette: 15,
  dissolveScatter: 21,
  cosmicWeb: 62,
  unityMandala: 27,
};

export default function CameraRig({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: MutableRefObject<number>;
  reducedMotion: boolean;
}) {
  const { camera } = useThree();
  const smoothedDistance = useRef(DISTANCE_BY_SHAPE[chapters[0].shape]);
  const angle = useRef(0);

  useFrame((state, delta) => {
    const n = chapters.length;
    const raw = scrollProgress.current * (n - 1);
    const idx = Math.min(n - 2, Math.floor(raw));
    const localT = raw - idx;

    const distA = DISTANCE_BY_SHAPE[chapters[idx].shape];
    const distB = DISTANCE_BY_SHAPE[chapters[idx + 1].shape];
    const targetDistance = THREE.MathUtils.lerp(distA, distB, localT);

    smoothedDistance.current = THREE.MathUtils.damp(
      smoothedDistance.current,
      targetDistance,
      2.2,
      delta
    );

    if (!reducedMotion) {
      angle.current += delta * 0.035;
    }

    const height = Math.sin(scrollProgress.current * Math.PI * 2) * 2.2;
    const x = Math.sin(angle.current) * smoothedDistance.current;
    const z = Math.cos(angle.current) * smoothedDistance.current;

    camera.position.set(x, height, z);
    camera.lookAt(0, height * 0.3, 0);
  });

  return null;
}
