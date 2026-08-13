// Deterministic pseudo-random generator so shapes are stable across renders (no hydration drift)
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(1337);

function fibonacciSphere(count: number, radius: number, jitter = 0): Float32Array {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    const jr = radius + (jitter ? (rand() - 0.5) * jitter : 0);
    positions[i * 3] = x * jr;
    positions[i * 3 + 1] = y * jr;
    positions[i * 3 + 2] = z * jr;
  }
  return positions;
}

/** A near-collapsed point of near-nothing: pre-existence, the silent void */
export function shapeVoidTiny(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // most points hover extremely close to the centre; a few drift as faint outliers
    const isOutlier = rand() > 0.92;
    const radius = isOutlier ? rand() * 6 : rand() * 0.35;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
}

/** The great luminous field of pure awareness */
export function shapeAwarenessSphere(count: number): Float32Array {
  return fibonacciSphere(count, 8, 0.6);
}

/** Countless sparks separating from the whole */
export function shapeFragments(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const base = fibonacciSphere(count, 8, 0);
  for (let i = 0; i < count; i++) {
    const spread = 1 + rand() * 1.6;
    positions[i * 3] = base[i * 3] * spread;
    positions[i * 3 + 1] = base[i * 3 + 1] * spread;
    positions[i * 3 + 2] = base[i * 3 + 2] * spread;
  }
  return positions;
}

/** Cosmic web: spiral filaments and galaxy arms expanding outward */
export function shapeCosmicExplosion(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const arms = 5;
  for (let i = 0; i < count; i++) {
    const arm = i % arms;
    const t = rand();
    const radius = t * 42 + rand() * 3;
    const armAngle = (arm / arms) * Math.PI * 2;
    const spin = radius * 0.22;
    const angle = armAngle + spin + (rand() - 0.5) * 0.6;
    const height = (rand() - 0.5) * (6 - t * 4);
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = height;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  return positions;
}

/** A stylised living planet: a tight sphere with banded, cluster-like biosphere */
export function shapeEarthSphere(count: number): Float32Array {
  const base = fibonacciSphere(count, 6, 0);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = base[i * 3];
    const y = base[i * 3 + 1];
    const z = base[i * 3 + 2];
    // gentle banding wobble to suggest continents/atmosphere without being literal
    const wobble = 1 + Math.sin(y * 6 + x * 2) * 0.02;
    positions[i * 3] = x * wobble;
    positions[i * 3 + 1] = y * wobble;
    positions[i * 3 + 2] = z * wobble;
  }
  return positions;
}

/** Double helix — the abstract signature of life assembling itself */
export function shapeLifeHelix(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const turns = 6;
  const height = 16;
  for (let i = 0; i < count; i++) {
    const strand = i % 2;
    const t = i / count;
    const angle = t * Math.PI * 2 * turns + strand * Math.PI;
    const radius = 3.4 + Math.sin(t * Math.PI * 3) * 0.4;
    const y = (t - 0.5) * height;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  return positions;
}

/** A humanoid silhouette built from stacked cross-section rings */
export function shapeHumanSilhouette(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  // profile(y) -> [radiusX, radiusZ, centerX] describing the body outline from feet(-1) to head-top(+1)
  const profile = (t: number) => {
    // t: 0 feet -> 1 head top
    if (t < 0.05) return { rx: 0.9, rz: 0.5, cx: 0 }; // feet
    if (t < 0.45) {
      // legs, slightly separated
      const legT = (t - 0.05) / 0.4;
      const sep = 0.55 * (1 - legT * 0.3);
      return { rx: 0.55, rz: 0.4, cx: 0, legs: sep };
    }
    if (t < 0.5) return { rx: 1.1, rz: 0.6, cx: 0 }; // hips
    if (t < 0.78) {
      const armT = (t - 0.5) / 0.28;
      const shoulderFlare = Math.sin(armT * Math.PI) * 0.9;
      return { rx: 0.95 + shoulderFlare * 0.35, rz: 0.55, cx: 0 }; // torso + arms
    }
    if (t < 0.85) return { rx: 0.55, rz: 0.5, cx: 0 }; // neck
    const headT = (t - 0.85) / 0.15;
    return { rx: 0.62 * Math.sin(Math.min(headT, 1) * Math.PI * 0.9 + 0.15), rz: 0.6 * Math.sin(Math.min(headT, 1) * Math.PI * 0.9 + 0.15), cx: 0 }; // head
  };

  for (let i = 0; i < count; i++) {
    const t = rand();
    const p: any = profile(t);
    const theta = rand() * Math.PI * 2;
    let x = Math.cos(theta) * p.rx;
    const z = Math.sin(theta) * p.rz;

    if (p.legs !== undefined && rand() > 0.5) {
      x += p.legs; // right leg
    } else if (p.legs !== undefined) {
      x -= p.legs; // left leg
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = (t - 0.5) * 9.5;
    positions[i * 3 + 2] = z;
  }
  return positions;
}

/** Body dissolving back to scattered light, a dense core remaining */
export function shapeDissolveScatter(count: number): Float32Array {
  const human = shapeHumanSilhouette(count);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const keepCore = i % 7 === 0; // ~14% stay as the dense inner core
    if (keepCore) {
      const radius = rand() * 1.2;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) + 1;
      positions[i * 3 + 2] = radius * Math.cos(phi);
    } else {
      const scatter = 2 + rand() * 10;
      positions[i * 3] = human[i * 3] + (rand() - 0.5) * scatter;
      positions[i * 3 + 1] = human[i * 3 + 1] + (rand() - 0.5) * scatter * 0.6 + scatter * 0.3;
      positions[i * 3 + 2] = human[i * 3 + 2] + (rand() - 0.5) * scatter;
    }
  }
  return positions;
}

/** Many small conscious worlds scattered across a wide field, each its own node */
export function shapeCosmicWeb(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const clusterCount = 14;
  const clusters: { x: number; y: number; z: number }[] = [];
  for (let c = 0; c < clusterCount; c++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const radius = 20 + rand() * 20;
    clusters.push({
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.sin(phi) * Math.sin(theta),
      z: radius * Math.cos(phi),
    });
  }
  for (let i = 0; i < count; i++) {
    const cluster = clusters[i % clusterCount];
    const r = rand() * 2.2;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = cluster.x + r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = cluster.y + r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = cluster.z + r * Math.cos(phi);
  }
  return positions;
}

/** The final unified field: layered rings and a dense luminous core, mandala-like */
export function shapeUnityMandala(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const rings = 9;
  for (let i = 0; i < count; i++) {
    const ring = i % rings;
    const ringT = ring / rings;
    const radius = 2 + ringT * 13;
    const density = 60 + ring * 14;
    const idxInRing = Math.floor(i / rings);
    const angle = (idxInRing / density) * Math.PI * 2 + ring * 0.35;
    const wave = Math.sin(angle * (3 + ring)) * 0.6;
    const y = Math.cos(angle * 2 + ring) * (1.2 - ringT * 0.6);
    positions[i * 3] = Math.cos(angle) * (radius + wave);
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * (radius + wave);
  }
  return positions;
}

export const shapeGenerators: Record<string, (count: number) => Float32Array> = {
  voidTiny: shapeVoidTiny,
  awarenessSphere: shapeAwarenessSphere,
  fragments: shapeFragments,
  cosmicExplosion: shapeCosmicExplosion,
  earthSphere: shapeEarthSphere,
  lifeHelix: shapeLifeHelix,
  humanSilhouette: shapeHumanSilhouette,
  dissolveScatter: shapeDissolveScatter,
  cosmicWeb: shapeCosmicWeb,
  unityMandala: shapeUnityMandala,
};
