"use client";

import { useMemo, useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { chapters } from "@/lib/journey";
import { shapeGenerators } from "@/lib/shapes";
import { particleVertexShader, particleFragmentShader } from "@/lib/shaders";

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// morph holds steady near each chapter's resting shape so the reader can
// absorb the text, then transitions through the middle of the segment
function holdEase(t: number) {
  const start = 0.22;
  const end = 0.78;
  if (t <= start) return 0;
  if (t >= end) return 1;
  return easeInOutCubic((t - start) / (end - start));
}

export default function ParticleField({
  scrollProgress,
  particleCount,
  reducedMotion,
}: {
  scrollProgress: MutableRefObject<number>;
  particleCount: number;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniqueShapes = useMemo(() => {
    const set = new Set(chapters.map((c) => c.shape));
    return Array.from(set);
  }, []);

  const shapeCache = useMemo(() => {
    const cache: Record<string, Float32Array> = {};
    uniqueShapes.forEach((shape) => {
      cache[shape] = shapeGenerators[shape](particleCount);
    });
    return cache;
  }, [uniqueShapes, particleCount]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const initial = shapeCache[chapters[0].shape];
    geo.setAttribute("position", new THREE.BufferAttribute(initial.slice(), 3));
    geo.setAttribute("positionA", new THREE.BufferAttribute(initial.slice(), 3));
    geo.setAttribute("positionB", new THREE.BufferAttribute(initial.slice(), 3));

    const randoms = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) randoms[i] = Math.random();
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    return geo;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [particleCount]);

  const material = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uSize: { value: 3.2 },
        uPixelRatio: { value: typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 2) : 1 },
        uColorA: { value: new THREE.Color(chapters[0].colorA) },
        uColorB: { value: new THREE.Color(chapters[0].colorB) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    materialRef.current = mat;
    return mat;
  }, []);

  const segmentRef = useRef(-1);
  const colorA = useMemo(() => new THREE.Color(), []);
  const colorB = useMemo(() => new THREE.Color(), []);
  const chapAColorA = useMemo(() => new THREE.Color(), []);
  const chapAColorB = useMemo(() => new THREE.Color(), []);
  const chapBColorA = useMemo(() => new THREE.Color(), []);
  const chapBColorB = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    if (!materialRef.current || !pointsRef.current) return;
    const n = chapters.length;
    const raw = scrollProgress.current * (n - 1);
    const idx = Math.min(n - 2, Math.floor(raw));
    const localT = raw - idx;

    if (idx !== segmentRef.current) {
      segmentRef.current = idx;
      const shapeA = chapters[idx].shape;
      const shapeB = chapters[idx + 1].shape;
      const posA = geometry.getAttribute("positionA") as THREE.BufferAttribute;
      const posB = geometry.getAttribute("positionB") as THREE.BufferAttribute;
      posA.set(shapeCache[shapeA]);
      posB.set(shapeCache[shapeB]);
      posA.needsUpdate = true;
      posB.needsUpdate = true;
    }

    const morph = reducedMotion ? Math.round(localT) : holdEase(localT);
    materialRef.current.uniforms.uProgress.value = morph;
    materialRef.current.uniforms.uTime.value += reducedMotion ? 0 : delta;

    chapAColorA.set(chapters[idx].colorA);
    chapAColorB.set(chapters[idx].colorB);
    chapBColorA.set(chapters[idx + 1].colorA);
    chapBColorB.set(chapters[idx + 1].colorB);
    colorA.copy(chapAColorA).lerp(chapBColorA, localT);
    colorB.copy(chapAColorB).lerp(chapBColorB, localT);
    materialRef.current.uniforms.uColorA.value.copy(colorA);
    materialRef.current.uniforms.uColorB.value.copy(colorB);

    if (!reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
  );
}
