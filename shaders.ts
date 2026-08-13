export const particleVertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  attribute vec3 positionA;
  attribute vec3 positionB;
  attribute float aRandom;

  varying vec3 vColor;
  varying float vRandom;

  // simple 3d noise-ish breathing based on sine stacking (kept cheap for performance)
  float breathe(vec3 p, float t) {
    return sin(p.x * 0.6 + t) * sin(p.y * 0.6 + t * 0.8) * sin(p.z * 0.6 + t * 1.2);
  }

  void main() {
    vRandom = aRandom;
    vec3 morphed = mix(positionA, positionB, uProgress);

    float b = breathe(morphed, uTime * 0.35 + aRandom * 6.2831);
    morphed += normalize(morphed + 0.0001) * b * 0.15;

    vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);

    float pulse = 0.85 + 0.15 * sin(uTime * 1.4 + aRandom * 12.0);
    gl_PointSize = uSize * uPixelRatio * pulse * (28.0 / -mvPosition.z);

    vColor = mix(uColorA, uColorB, clamp(aRandom * 1.4 - 0.2, 0.0, 1.0));

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha;
    vec3 glow = vColor + (1.0 - d) * 0.25;
    gl_FragColor = vec4(glow, alpha * (0.55 + vRandom * 0.35));
  }
`;

export const coreVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 p = position * (1.0 + 0.03 * sin(uTime * 1.6));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const coreFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  void main() {
    float rim = pow(1.0 - abs(vNormal.z), 2.2);
    vec3 color = uColor + rim * 0.6;
    gl_FragColor = vec4(color, 0.85);
  }
`;
