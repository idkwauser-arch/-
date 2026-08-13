"use client";

import { Suspense, MutableRefObject } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import ParticleField from "./ParticleField";
import CoreOrb from "./CoreOrb";
import CameraRig from "./CameraRig";
import { chapters } from "@/lib/journey";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDeviceTier } from "@/hooks/useDeviceTier";

export default function Scene({
  scrollProgress,
}: {
  scrollProgress: MutableRefObject<number>;
}) {
  const reducedMotion = useReducedMotion();
  const { particleCount, dpr, webglSupported } = useDeviceTier();

  if (!webglSupported) {
    return (
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, #150f28 0%, #07050f 55%, #04030a 100%)",
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        dpr={dpr}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        camera={{ fov: 55, near: 0.1, far: 200, position: [0, 0, 7] }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(new THREE.Color("#04030a"));
          scene.fog = new THREE.FogExp2("#04030a", 0.009);
        }}
      >
        <Suspense fallback={null}>
          <ParticleField
            scrollProgress={scrollProgress}
            particleCount={particleCount}
            reducedMotion={reducedMotion}
          />
          <CoreOrb scrollProgress={scrollProgress} chapterCount={chapters.length} />
          <CameraRig scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
