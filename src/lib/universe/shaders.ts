export const BACKDROP_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

export const BACKDROP_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform float uProgress;
  uniform float uPulse;
  uniform float uAspect;
  uniform vec2 uPointer;

  // Compact simplex-style hash & value noise for smooth volumetric nebula layers
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    p -= uPointer * 0.04;
    float r = length(p);
    float t = uProgress;
    float tm = uTime * 0.06;

    // Base cosmic palette
    vec3 absBlack     = vec3(0.008, 0.012, 0.031); // #020308
    vec3 deepSpace    = vec3(0.027, 0.043, 0.086); // #070B16
    vec3 cosmicNavy   = vec3(0.063, 0.102, 0.196); // #101A32
    vec3 nebulaBlue   = vec3(0.137, 0.247, 0.471); // #233F78
    vec3 stellarVio   = vec3(0.408, 0.318, 0.651); // #6851A6
    vec3 plasmaCyan   = vec3(0.388, 0.851, 0.910); // #63D9E8
    vec3 supernovaWht = vec3(0.957, 0.965, 1.000); // #F4F6FF
    vec3 stellarGold  = vec3(0.898, 0.725, 0.427); // #E5B96D

    // Era weights (smoothly overlapping so transitions never cut)
    float wSing = 1.0 - smoothstep(0.06, 0.14, t);
    float wBang = smoothstep(0.055, 0.105, t) * (1.0 - smoothstep(0.14, 0.25, t));
    float wAtom = smoothstep(0.17, 0.27, t) * (1.0 - smoothstep(0.35, 0.45, t));
    float wStar = smoothstep(0.35, 0.46, t) * (1.0 - smoothstep(0.56, 0.67, t));
    float wWorld = smoothstep(0.55, 0.63, t) * (1.0 - smoothstep(0.66, 0.75, t));
    float wLife = smoothstep(0.65, 0.72, t) * (1.0 - smoothstep(0.75, 0.83, t));
    float wIntel = smoothstep(0.73, 0.80, t) * (1.0 - smoothstep(0.82, 0.90, t));
    float wDigi = smoothstep(0.81, 0.88, t) * (1.0 - smoothstep(0.91, 0.97, t));
    float wInf = smoothstep(0.89, 0.96, t);

    // Base deep sky gradient
    vec3 col = mix(absBlack, deepSpace, smoothstep(0.05, 0.22, t) * (1.0 - wSing * 0.85));

    // Domain-warped nebula field
    vec2 q = vec2(fbm(p * 1.45 + vec2(tm, -tm * 0.7)), fbm(p * 1.45 + vec2(4.2, -tm)));
    float neb = fbm(p * 2.1 + q * 1.15 - vec2(tm * 0.5, tm * 0.3));
    float nebSoft = smoothstep(0.28, 0.82, neb);

    // Scene 01: faint spacetime distortion rings near singularity
    if (wSing > 0.001) {
      vec2 sp = p - vec2(0.0, 0.18);
      float sr = length(sp);
      float wave = sin(sr * 34.0 - uTime * 1.2) * 0.5 + 0.5;
      float ring = exp(-abs(sr - (0.14 + uPulse * 0.025)) * 18.0);
      float subtleField = exp(-sr * 3.8) * 0.08;
      col += mix(nebulaBlue, plasmaCyan, 0.45) * (ring * 0.08 * wave + subtleField) * wSing;
    }

    // Scene 02: metric expansion wave shell (Big Bang) — rich yet dark enough for crisp text
    if (wBang > 0.001) {
      float expandR = mix(0.05, 1.05, smoothstep(0.07, 0.20, t));
      float shell = exp(-abs(r - expandR) * 8.0);
      float innerWash = exp(-r * 2.4) * (1.0 - smoothstep(0.10, 0.20, t));
      vec3 bangHue = mix(plasmaCyan, stellarVio, smoothstep(0.0, 0.7, r + neb * 0.3));
      col += bangHue * nebSoft * 0.22 * wBang;
      col += mix(supernovaWht, plasmaCyan, 0.5) * shell * 0.18 * wBang;
      col += plasmaCyan * innerWash * 0.10 * wBang;
    }

    // Scene 03-04: quantum probability haze
    if (wAtom > 0.001) {
      float haze = exp(-r * 1.55) * (0.45 + 0.55 * nebSoft);
      col += mix(cosmicNavy, nebulaBlue, nebSoft) * 0.46 * wAtom;
      col += plasmaCyan * haze * 0.11 * wAtom;
    }

    // Scene 05-06: rich stellar nursery & supernova nebulae
    if (wStar > 0.001) {
      float ridge = smoothstep(0.35, 0.78, fbm(p * 2.6 + q * 1.5 + vec2(0.0, tm)));
      vec3 warmNeb = mix(stellarVio * 0.55, stellarGold * 0.42, smoothstep(0.35, 0.85, q.x));
      col += mix(nebulaBlue * 0.45, warmNeb, ridge) * nebSoft * 0.58 * wStar;
      col += stellarGold * exp(-length(p - vec2(-0.18, 0.08)) * 2.6) * 0.12 * wStar;
    }

    // Scene 07: accretion atmosphere
    if (wWorld > 0.001) {
      float band = exp(-abs(p.y + p.x * 0.16) * 3.8);
      col += mix(cosmicNavy, stellarVio, 0.55) * (0.28 + 0.35 * nebSoft) * wWorld;
      col += stellarGold * band * nebSoft * 0.14 * wWorld;
    }

    // Scene 08: organic bioluminescent ocean veil
    if (wLife > 0.001) {
      float cell = abs(sin((p.x + q.x * 0.4) * 7.5 + tm * 2.0) * cos((p.y + q.y * 0.4) * 7.5 - tm * 1.6));
      float membrane = exp(-cell * 8.0) * exp(-r * 1.15);
      col += mix(cosmicNavy, plasmaCyan, 0.35) * membrane * 0.22 * wLife;
      col += nebulaBlue * nebSoft * 0.30 * wLife;
    }

    // Scene 09: neural horizon violet-cyan wash
    if (wIntel > 0.001) {
      col += mix(stellarVio, nebulaBlue, nebSoft) * 0.24 * exp(-r * 0.95) * wIntel;
      col += plasmaCyan * exp(-r * 2.3) * 0.08 * wIntel;
    }

    // Scene 10: surgical digital grid horizon (pure GLSL ES 1.00 — zero fwidth dependency!)
    if (wDigi > 0.001) {
      vec2 gridUv = fract(p * 8.5) - 0.5;
      float gx = 1.0 - smoothstep(0.006, 0.032, abs(gridUv.x));
      float gy = 1.0 - smoothstep(0.006, 0.032, abs(gridUv.y));
      float line = max(gx, gy);
      float vignette = smoothstep(0.95, 0.12, r);
      col += plasmaCyan * line * vignette * 0.065 * wDigi;
      col += nebulaBlue * exp(-r * 1.9) * 0.20 * wDigi;
    }

    // Scene 11: Infinity harmonic synthesis converging to the origin
    if (wInf > 0.001) {
      vec3 synth = mix(nebulaBlue * 0.45, stellarVio * 0.42, q.x);
      synth = mix(synth, stellarGold * 0.28, smoothstep(0.55, 0.9, neb));
      col += synth * (0.32 + 0.4 * nebSoft) * exp(-r * 0.85) * wInf;
      col += plasmaCyan * exp(-r * 3.0) * 0.14 * wInf;
    }

    // Soft outer cinematic vignette so typography always pops crisply
    float vig = 1.0 - smoothstep(0.45, 1.38, r);
    col *= mix(0.48, 1.0, vig);

    // Subtle film dither prevents 8-bit gradient banding
    col += (hash(gl_FragCoord.xy + uTime) - 0.5) * 0.006;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const CORE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const CORE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uPulse;
  uniform float uTintGold;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);

    // Tiny white-hot singularity point + restrained halo
    float core = exp(-r * r * 180.0);
    float innerHalo = exp(-r * 10.5) * 0.52;
    float outerHalo = exp(-r * 3.6) * 0.16;

    // Einstein lensing ring around the singularity
    float ringR = 0.24 + sin(uTime * 1.1) * 0.008 + uPulse * 0.06;
    float lensRing = exp(-abs(r - ringR) * 34.0) * 0.28;

    // Delicate anamorphic diffraction cross
    float spikeX = exp(-abs(p.y) * 90.0) * exp(-abs(p.x) * 3.6) * 0.24;
    float spikeY = exp(-abs(p.x) * 110.0) * exp(-abs(p.y) * 6.0) * 0.11;

    vec3 wht = vec3(0.957, 0.965, 1.0);
    vec3 cyan = vec3(0.388, 0.851, 0.910);
    vec3 gold = vec3(0.898, 0.725, 0.427);
    vec3 vio = vec3(0.408, 0.318, 0.651);

    vec3 haloColor = mix(mix(cyan, vio, smoothstep(0.08, 0.6, r)), gold, uTintGold * 0.55);
    vec3 col = wht * (core * 1.6 + spikeX + spikeY) + haloColor * (innerHalo + outerHalo + lensRing);
    float alpha = clamp((core * 1.5 + innerHalo + outerHalo + lensRing + spikeX + spikeY) * uIntensity, 0.0, 1.0);

    gl_FragColor = vec4(col * uIntensity, alpha);
  }
`;

export const PARTICLE_VERT = /* glsl */ `
  precision highp float;

  attribute vec3 aPosBang;
  attribute vec3 aPosAtom;
  attribute vec3 aPosStar;
  attribute vec3 aPosLife;
  attribute vec3 aPosNeural;
  attribute vec3 aPosDigital;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;
  uniform float uPulse;
  uniform float uMotion;
  uniform vec2 uPointer;

  varying float vSeed;
  varying float vAlpha;
  varying vec3 vColor;

  float sstep(float a, float b, float x) {
    return smoothstep(a, b, x);
  }

  void main() {
    float t = uProgress;
    vSeed = aSeed;
    float tm = uTime * uMotion;

    // Singularity compressed state (tight point with quantum shimmer)
    float sAng = aSeed * 6.2831853 + tm * 0.8;
    float sRad = pow(aSeed, 2.2) * (0.16 + uPulse * 0.14);
    vec3 posSing = vec3(
      cos(sAng) * sin(aSeed * 19.3) * sRad,
      sin(sAng) * sin(aSeed * 13.7) * sRad,
      cos(aSeed * 17.1) * sRad
    );

    // Subtle organic breathing drift per stage
    float drift = 0.08 * uMotion;
    vec3 bangP = aPosBang * (0.72 + 0.58 * sstep(0.08, 0.22, t));
    bangP += vec3(sin(tm * 0.35 + aSeed * 25.0), cos(tm * 0.28 + aSeed * 19.0), sin(tm * 0.22 + aSeed * 31.0)) * drift;

    // Gentle orbital motion inside electron probability clouds
    float orbAngle = tm * (0.28 + aSeed * 0.35);
    vec3 atomP = aPosAtom;
    atomP.xz = mat2(cos(orbAngle), -sin(orbAngle), sin(orbAngle), cos(orbAngle)) * atomP.xz;

    // Slow galactic differential rotation in stellar phase
    float starR = length(aPosStar.xz);
    float galRot = tm * (0.09 / (0.6 + starR * 0.35));
    vec3 starP = aPosStar;
    starP.xz = mat2(cos(galRot), -sin(galRot), sin(galRot), cos(galRot)) * starP.xz;

    // Organic cellular undulation
    vec3 lifeP = aPosLife + vec3(
      sin(tm * 0.55 + aPosLife.y * 1.4 + aSeed * 12.0),
      cos(tm * 0.45 + aPosLife.x * 1.4 + aSeed * 9.0),
      sin(tm * 0.38 + aSeed * 22.0)
    ) * 0.14 * uMotion;

    vec3 neuralP = aPosNeural + vec3(
      sin(tm * 0.4 + aSeed * 18.0),
      cos(tm * 0.35 + aSeed * 23.0),
      sin(tm * 0.3 + aSeed * 14.0)
    ) * 0.06 * uMotion;

    // Digital lattice stays crisp and architectural
    vec3 digitalP = aPosDigital;
    digitalP.y += sin(tm * 0.6 + aPosDigital.x * 0.5 + aPosDigital.z * 0.5) * 0.05 * uMotion;

    // Continuous causal chain: Singularity -> Big Bang -> Atom -> Star -> Life -> Neural -> Digital -> Infinity
    vec3 pos = mix(posSing, bangP, sstep(0.065, 0.135, t));
    pos = mix(pos, atomP, sstep(0.18, 0.30, t));
    pos = mix(pos, starP, sstep(0.36, 0.49, t));
    pos = mix(pos, lifeP, sstep(0.62, 0.70, t));
    pos = mix(pos, neuralP, sstep(0.73, 0.80, t));
    pos = mix(pos, digitalP, sstep(0.82, 0.89, t));

    // Infinity synthesis: blend starfield expansion back around the returning center
    vec3 infP = mix(starP * 1.25, digitalP * 0.92, step(0.68, aSeed));
    pos = mix(pos, infP, sstep(0.91, 0.975, t));

    // Subtle pointer influence for tactile responsiveness
    float ptrFall = exp(-length(pos.xy - uPointer * 4.5) * 0.35);
    pos.xy += uPointer * ptrFall * 0.28 * uMotion * sstep(0.08, 0.2, t);

    // Palette evolution matching cosmic chronology
    vec3 cWhite  = vec3(0.957, 0.965, 1.000); // #F4F6FF
    vec3 cCyan   = vec3(0.388, 0.851, 0.910); // #63D9E8
    vec3 cViolet = vec3(0.408, 0.318, 0.651); // #6851A6
    vec3 cSilver = vec3(0.722, 0.761, 0.831); // #B8C2D4
    vec3 cGold   = vec3(0.898, 0.725, 0.427); // #E5B96D
    vec3 cNavy   = vec3(0.280, 0.450, 0.780);

    vec3 colBang = mix(cWhite, mix(cCyan, cViolet, aSeed), sstep(0.08, 0.20, t));
    vec3 colAtom = mix(cSilver, cCyan, sstep(0.25, 0.85, aSeed));
    vec3 colStar = mix(mix(cGold, cWhite, smoothstep(0.65, 0.98, aSeed)), cViolet, smoothstep(0.0, 0.35, aSeed));
    vec3 colLife = mix(cCyan, mix(cSilver, cGold, 0.28), aSeed);
    vec3 colNeur = mix(cViolet, cCyan, smoothstep(0.2, 0.9, aSeed));
    vec3 colDigi = mix(cNavy, cCyan, smoothstep(0.4, 0.95, aSeed));

    vec3 col = mix(cWhite, colBang, sstep(0.06, 0.14, t));
    col = mix(col, colAtom, sstep(0.19, 0.30, t));
    col = mix(col, colStar, sstep(0.37, 0.50, t));
    col = mix(col, colLife, sstep(0.62, 0.70, t));
    col = mix(col, colNeur, sstep(0.73, 0.80, t));
    col = mix(col, colDigi, sstep(0.82, 0.89, t));
    col = mix(col, mix(colStar, colDigi, step(0.55, aSeed)), sstep(0.91, 0.98, t));
    vColor = col;

    // Gentle visibility modulation kept restrained so foreground typography stays razor sharp
    float singFade = sstep(0.025, 0.095, t);
    vAlpha = mix(0.14, 0.62, singFade);
    vAlpha *= 0.68 + 0.32 * sin(tm * 1.4 + aSeed * 40.0);

    // Calm particle density across middle chapters where editorial content lives
    float centerBoost = mix(1.0, 0.55, sstep(0.12, 0.22, t) * (1.0 - sstep(0.89, 0.96, t)));
    vAlpha *= centerBoost;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.2, -mvPos.z);
    gl_PointSize = clamp((aSize * uPixelRatio * 26.0) / dist, 1.2, 22.0);
  }
`;

export const PARTICLE_FRAG = /* glsl */ `
  precision highp float;
  varying float vSeed;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp luminous star core with subtle soft falloff (never muddy blobs)
    float core = exp(-d * d * 26.0);
    float halo = smoothstep(0.5, 0.06, d) * 0.42;
    float alpha = (core + halo) * vAlpha;

    gl_FragColor = vec4(vColor * (0.9 + core * 0.45), alpha);
  }
`;

export const FILAMENT_VERT = /* glsl */ `
  precision highp float;

  attribute vec3 aPosAtom;
  attribute vec3 aPosStar;
  attribute vec3 aPosNeural;
  attribute vec3 aPosDigital;
  attribute float aEdgeT;
  attribute float aSeed;

  uniform float uTime;
  uniform float uProgress;
  uniform float uMotion;

  varying float vAlpha;
  varying vec3 vColor;

  float sstep(float a, float b, float x) {
    return smoothstep(a, b, x);
  }

  void main() {
    float t = uProgress;
    float tm = uTime * uMotion;

    float orb = tm * 0.14;
    vec3 atomP = aPosAtom;
    atomP.xz = mat2(cos(orb), -sin(orb), sin(orb), cos(orb)) * atomP.xz;

    float starRot = tm * 0.05;
    vec3 starP = aPosStar;
    starP.xz = mat2(cos(starRot), -sin(starRot), sin(starRot), cos(starRot)) * starP.xz;

    vec3 pos = mix(atomP, starP, sstep(0.36, 0.49, t));
    pos = mix(pos, aPosNeural, sstep(0.67, 0.77, t));
    pos = mix(pos, aPosDigital, sstep(0.81, 0.89, t));
    pos = mix(pos, mix(starP * 1.15, aPosDigital, 0.45), sstep(0.91, 0.98, t));

    // Animated signal pulse gliding down synaptic / data filaments
    float pulseWave = sin(aEdgeT * 10.0 - tm * 2.6 + aSeed * 18.0);
    float signal = smoothstep(0.65, 1.0, pulseWave);

    vec3 cCyan = vec3(0.388, 0.851, 0.910);
    vec3 cSilver = vec3(0.722, 0.761, 0.831);
    vec3 cGold = vec3(0.898, 0.725, 0.427);
    vec3 cViolet = vec3(0.45, 0.36, 0.72);

    vec3 col = mix(cSilver, cCyan, sstep(0.24, 0.34, t));
    col = mix(col, cGold, sstep(0.39, 0.50, t) * (1.0 - sstep(0.56, 0.66, t)));
    col = mix(col, mix(cViolet, cCyan, signal), sstep(0.70, 0.82, t));
    col = mix(col, cCyan, sstep(0.82, 0.92, t) * 0.8);
    vColor = col + vec3(0.25) * signal * sstep(0.70, 0.92, t);

    // Visibility per act: hidden in Singularity & Big Bang, glowing in Atom, Star, Neural, Digital, Infinity
    float visAtom = sstep(0.19, 0.28, t) * (1.0 - sstep(0.55, 0.62, t));
    float visNeural = sstep(0.69, 0.76, t);
    float baseAlpha = max(visAtom * 0.28, visNeural * (0.18 + signal * 0.34));
    baseAlpha *= 1.0 - sstep(0.95, 1.0, t) * 0.55;
    vAlpha = baseAlpha;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const FILAMENT_FRAG = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    gl_FragColor = vec4(vColor, vAlpha);
  }
`;

export const WORLD_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = normalize(position);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const WORLD_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  uniform vec3 uCoreColor;
  uniform vec3 uAtmoColor;
  uniform float uOpacity;
  uniform float uTime;

  void main() {
    vec3 lightDir = normalize(vec3(0.65, 0.45, 0.8));
    float diff = max(dot(vNormal, lightDir), 0.0);
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.0);

    // Subtle atmospheric latitude bands
    float band = sin(vLocalPos.y * 10.0 + sin(vLocalPos.x * 4.0 + uTime * 0.25) * 0.7) * 0.5 + 0.5;
    vec3 surface = mix(uCoreColor * 0.45, uCoreColor * 1.15, band * 0.55 + 0.45);
    vec3 lit = surface * (0.25 + 0.95 * diff) + uAtmoColor * fresnel * 1.15;

    gl_FragColor = vec4(lit, uOpacity * (0.85 + fresnel * 0.15));
  }
`;
