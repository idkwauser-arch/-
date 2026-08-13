"use client";

import { useMemo, useRef, MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { coreVertexShader, coreFragmentShader } from "@/lib/shaders";
import { journeyState } from "@/lib/sharedState";

// chapter indices (see lib/journey.ts): human=6, growth=7, death=8, return=9
const CORE_VISIBLE_START = 6;
const CORE_VISIBLE_END = 9.6;

export default function CoreOrb({
  scrollProgress,
  chapterCount,
}: {
  scrollProgress: MutableRefObject<number>;
  chapterCount: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreVertexShader,
        fragmentShader: coreFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uColor: { value: new THREE.Color("#fff3d6") },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const raw = scrollProgress.current * (chapterCount - 1);

    material.uniforms.uTime.value += delta;

    const visible = raw >= CORE_VISIBLE_START - 0.4 && raw <= CORE_VISIBLE_END;
    meshRef.current.visible = visible;
    if (!visible) return;

    const fadeIn = THREE.MathUtils.smoothstep(raw, CORE_VISIBLE_START - 0.4, CORE_VISIBLE_START + 0.3);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(raw, CORE_VISIBLE_END - 0.6, CORE_VISIBLE_END);
    const growth = 0.5 + journeyState.coreGrowth * 0.9;
    const scale = (0.55 + fadeIn * 0.35) * growth * fadeOut + 0.001;

    meshRef.current.scale.setScalar(scale);
    (material as THREE.ShaderMaterial).uniforms.uColor.value.set(
      raw > 8 ? "#c9b8ff" : "#fff3d6"
    );
  });

  return (
    <mesh ref={meshRef} material={material}>
      <sphereGeometry args={[1, 32, 32]} />
    </mesh>
  );
}
