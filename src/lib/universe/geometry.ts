import * as THREE from "three";

/**
 * Deterministic PRNG so the universe layout is 100% consistent across reloads and devices.
 */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface UniverseBuffers {
  particles: THREE.BufferGeometry;
  filaments: THREE.BufferGeometry;
}

export function buildUniverseGeometry(isMobile: boolean): UniverseBuffers {
  const rand = mulberry32(28111998);
  const count = isMobile ? 3400 : 11500;

  const basePos = new Float32Array(count * 3);
  const posBang = new Float32Array(count * 3);
  const posAtom = new Float32Array(count * 3);
  const posStar = new Float32Array(count * 3);
  const posLife = new Float32Array(count * 3);
  const posNeural = new Float32Array(count * 3);
  const posDigital = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);

  // Define 5 atomic nuclei centers for electron-cloud probability shells
  const nuclei: THREE.Vector3[] = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-2.8, 1.0, -1.1),
    new THREE.Vector3(2.9, -0.7, -0.9),
    new THREE.Vector3(-1.8, -1.7, 1.4),
    new THREE.Vector3(2.1, 1.5, 1.1),
  ];

  // Define 3 organic cellular centers for Scene 08
  const cells: THREE.Vector3[] = [
    new THREE.Vector3(-1.9, 0.35, 0.2),
    new THREE.Vector3(1.6, -0.25, -0.4),
    new THREE.Vector3(0.0, 0.9, 0.8),
  ];

  // Define 18 neural cortical hubs for Scene 09
  const neuralHubs: THREE.Vector3[] = [];
  for (let i = 0; i < 18; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / 18);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const rad = 1.6 + rand() * 2.8;
    neuralHubs.push(
      new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * rad * 1.35,
        Math.cos(phi) * rad * 0.72,
        Math.sin(phi) * Math.sin(theta) * rad * 0.95
      )
    );
  }

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const s = rand();
    seeds[i] = s;
    sizes[i] = 0.55 + Math.pow(rand(), 2.6) * 2.1;

    // 1. BIG BANG — metric expanding sphere + radial filaments
    const u = rand();
    const v = rand();
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const bangR = 0.9 + Math.pow(rand(), 0.58) * 9.5;
    posBang[i3] = Math.sin(phi) * Math.cos(theta) * bangR;
    posBang[i3 + 1] = Math.cos(phi) * bangR * 0.78;
    posBang[i3 + 2] = Math.sin(phi) * Math.sin(theta) * bangR;

    // 2. ATOMIC AGE — electron-cloud probability density (1s, 2p, 3d inspired, NOT Bohr rings)
    const nuc = nuclei[i % nuclei.length];
    const mode = rand();
    if (mode < 0.22) {
      // Dense nucleus triad cluster
      const nr = Math.pow(rand(), 1.8) * 0.28;
      const nt = rand() * Math.PI * 2;
      const np = Math.acos(2 * rand() - 1);
      posAtom[i3] = nuc.x + Math.sin(np) * Math.cos(nt) * nr;
      posAtom[i3 + 1] = nuc.y + Math.cos(np) * nr;
      posAtom[i3 + 2] = nuc.z + Math.sin(np) * Math.sin(nt) * nr;
    } else if (mode < 0.65) {
      // Spherical harmonic dumbbell p-orbital probability lobes
      const lobe = rand() > 0.5 ? 1 : -1;
      const ax = i % 3;
      const spread = Math.pow(rand(), 0.7) * 1.45;
      const jitter = () => (rand() - 0.5) * 0.72 * Math.sin((spread / 1.45) * Math.PI);
      const off = new THREE.Vector3(jitter(), jitter(), jitter());
      if (ax === 0) off.x = lobe * (0.35 + spread);
      else if (ax === 1) off.y = lobe * (0.35 + spread);
      else off.z = lobe * (0.35 + spread);
      posAtom[i3] = nuc.x + off.x;
      posAtom[i3 + 1] = nuc.y + off.y;
      posAtom[i3 + 2] = nuc.z + off.z;
    } else {
      // Outer fuzzy s-shell electron cloud halo
      const sr = 1.1 + Math.abs(rand() + rand() - 1) * 1.3;
      const st = rand() * Math.PI * 2;
      const sp = Math.acos(2 * rand() - 1);
      posAtom[i3] = nuc.x + Math.sin(sp) * Math.cos(st) * sr;
      posAtom[i3 + 1] = nuc.y + Math.cos(sp) * sr;
      posAtom[i3 + 2] = nuc.z + Math.sin(sp) * Math.sin(st) * sr;
    }

    // 3. FIRST STARS & GALAXIES — logarithmic spiral arms + enriched dust disk
    const arm = i % 4;
    const gRad = Math.pow(rand(), 0.8) * 7.8;
    const armOffset = (arm * Math.PI) / 2;
    const swirl = gRad * 0.78;
    const spreadG = (rand() - 0.5) * (0.45 + gRad * 0.16);
    const gx = Math.cos(armOffset + swirl) * gRad + spreadG;
    const gz = Math.sin(armOffset + swirl) * gRad + (rand() - 0.5) * (0.45 + gRad * 0.16);
    const gy = (rand() - 0.5) * (1.25 * Math.exp(-gRad * 0.28) + 0.35);
    posStar[i3] = gx;
    posStar[i3 + 1] = gy;
    posStar[i3 + 2] = gz;

    // 4. EMERGENCE OF LIFE — mitotic cellular spheres & delicate membrane spirals
    const cell = cells[i % cells.length];
    const cTheta = rand() * Math.PI * 2;
    const cPhi = Math.acos(2 * rand() - 1);
    const isMembrane = rand() > 0.32;
    const cRad = isMembrane ? 1.15 + (rand() - 0.5) * 0.18 : Math.pow(rand(), 1.1) * 0.9;
    posLife[i3] = cell.x + Math.sin(cPhi) * Math.cos(cTheta) * cRad;
    posLife[i3 + 1] = cell.y + Math.cos(cPhi) * cRad * 0.92;
    posLife[i3 + 2] = cell.z + Math.sin(cPhi) * Math.sin(cTheta) * cRad;

    // 5. AGE OF INTELLIGENCE — cortical hubs with clustered dendritic halos
    const hub = neuralHubs[i % neuralHubs.length];
    const nRad = Math.pow(rand(), 1.35) * 1.15;
    const nT = rand() * Math.PI * 2;
    const nP = Math.acos(2 * rand() - 1);
    posNeural[i3] = hub.x + Math.sin(nP) * Math.cos(nT) * nRad;
    posNeural[i3 + 1] = hub.y + Math.cos(nP) * nRad * 0.8;
    posNeural[i3 + 2] = hub.z + Math.sin(nP) * Math.sin(nT) * nRad;

    // 6. DIGITAL UNIVERSE — surgical isometric architectural lattice & interface planes
    const plane = i % 3;
    const cols = isMobile ? 22 : 34;
    const idx = i % (cols * cols);
    const gxD = ((idx % cols) / (cols - 1) - 0.5) * 11.2;
    const gzD = (Math.floor(idx / cols) / (cols - 1) - 0.5) * 8.4;
    const gyD = plane === 0 ? -1.85 : plane === 1 ? 1.65 : ((rand() > 0.5 ? 1 : -1) * 0.18);
    if (plane === 2) {
      // Floating modular UI frame pillars
      const colSlot = Math.floor(rand() * 4);
      const px = (colSlot - 1.5) * 2.5 + (rand() - 0.5) * 1.65;
      const py = (rand() - 0.5) * 2.6;
      const pz = -1.6 + colSlot * 0.65;
      posDigital[i3] = px;
      posDigital[i3 + 1] = py;
      posDigital[i3 + 2] = pz;
    } else {
      posDigital[i3] = gxD;
      posDigital[i3 + 1] = gyD;
      posDigital[i3 + 2] = gzD;
    }
  }

  const particles = new THREE.BufferGeometry();
  particles.setAttribute("position", new THREE.BufferAttribute(basePos, 3));
  particles.setAttribute("aPosBang", new THREE.BufferAttribute(posBang, 3));
  particles.setAttribute("aPosAtom", new THREE.BufferAttribute(posAtom, 3));
  particles.setAttribute("aPosStar", new THREE.BufferAttribute(posStar, 3));
  particles.setAttribute("aPosLife", new THREE.BufferAttribute(posLife, 3));
  particles.setAttribute("aPosNeural", new THREE.BufferAttribute(posNeural, 3));
  particles.setAttribute("aPosDigital", new THREE.BufferAttribute(posDigital, 3));
  particles.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  particles.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

  // Build morphing filament network (LineSegments): atomic bonds -> cosmic web -> neural synapses -> data grid
  const edgeCount = isMobile ? 160 : 340;
  const fBase = new Float32Array(edgeCount * 2 * 3);
  const fAtom = new Float32Array(edgeCount * 2 * 3);
  const fStar = new Float32Array(edgeCount * 2 * 3);
  const fNeural = new Float32Array(edgeCount * 2 * 3);
  const fDigital = new Float32Array(edgeCount * 2 * 3);
  const fEdgeT = new Float32Array(edgeCount * 2);
  const fSeed = new Float32Array(edgeCount * 2);

  // Build star filament anchor nodes
  const starAnchors: THREE.Vector3[] = [];
  for (let i = 0; i < 24; i++) {
    const r = 1.1 + rand() * 5.2;
    const ang = (i / 24) * Math.PI * 2 + rand() * 0.4;
    starAnchors.push(new THREE.Vector3(Math.cos(ang) * r, (rand() - 0.5) * 2.2, Math.sin(ang) * r));
  }

  for (let e = 0; e < edgeCount; e++) {
    const v0 = e * 2;
    const v1 = v0 + 1;
    const es = rand();

    // Atomic bonds between nuclei & surrounding probability points
    const nA = nuclei[e % nuclei.length];
    const nB = nuclei[(e + 1 + Math.floor(rand() * 2)) % nuclei.length];
    const jitA = new THREE.Vector3((rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1);
    const jitB = new THREE.Vector3((rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1, (rand() - 0.5) * 1.1);
    fAtom[v0 * 3] = nA.x + jitA.x;
    fAtom[v0 * 3 + 1] = nA.y + jitA.y;
    fAtom[v0 * 3 + 2] = nA.z + jitA.z;
    fAtom[v1 * 3] = nB.x + jitB.x;
    fAtom[v1 * 3 + 1] = nB.y + jitB.y;
    fAtom[v1 * 3 + 2] = nB.z + jitB.z;

    // Cosmic gravitational web connecting star clusters
    const sA = starAnchors[e % starAnchors.length];
    const sB = starAnchors[(e + 2 + Math.floor(rand() * 4)) % starAnchors.length];
    fStar[v0 * 3] = sA.x;
    fStar[v0 * 3 + 1] = sA.y;
    fStar[v0 * 3 + 2] = sA.z;
    fStar[v1 * 3] = sB.x;
    fStar[v1 * 3 + 1] = sB.y;
    fStar[v1 * 3 + 2] = sB.z;

    // Neural synaptic pathways between cortical hubs
    const hA = neuralHubs[e % neuralHubs.length];
    const hB = neuralHubs[(e + 1 + Math.floor(rand() * 5)) % neuralHubs.length];
    fNeural[v0 * 3] = hA.x;
    fNeural[v0 * 3 + 1] = hA.y;
    fNeural[v0 * 3 + 2] = hA.z;
    fNeural[v1 * 3] = hB.x;
    fNeural[v1 * 3 + 1] = hB.y;
    fNeural[v1 * 3 + 2] = hB.z;

    // Digital wireframe data grid (orthogonal architectural vectors)
    const lane = e % 2 === 0;
    const snapX = (Math.floor(rand() * 9) - 4) * 1.25;
    const snapY = (Math.floor(rand() * 5) - 2) * 0.95;
    const snapZ = (Math.floor(rand() * 7) - 3) * 1.1;
    if (lane) {
      fDigital[v0 * 3] = snapX;
      fDigital[v0 * 3 + 1] = snapY;
      fDigital[v0 * 3 + 2] = snapZ;
      fDigital[v1 * 3] = snapX + 1.25;
      fDigital[v1 * 3 + 1] = snapY;
      fDigital[v1 * 3 + 2] = snapZ;
    } else {
      fDigital[v0 * 3] = snapX;
      fDigital[v0 * 3 + 1] = snapY;
      fDigital[v0 * 3 + 2] = snapZ;
      fDigital[v1 * 3] = snapX;
      fDigital[v1 * 3 + 1] = snapY;
      fDigital[v1 * 3 + 2] = snapZ + 1.1;
    }

    fEdgeT[v0] = 0.0;
    fEdgeT[v1] = 1.0;
    fSeed[v0] = es;
    fSeed[v1] = es;
  }

  const filaments = new THREE.BufferGeometry();
  filaments.setAttribute("position", new THREE.BufferAttribute(fBase, 3));
  filaments.setAttribute("aPosAtom", new THREE.BufferAttribute(fAtom, 3));
  filaments.setAttribute("aPosStar", new THREE.BufferAttribute(fStar, 3));
  filaments.setAttribute("aPosNeural", new THREE.BufferAttribute(fNeural, 3));
  filaments.setAttribute("aPosDigital", new THREE.BufferAttribute(fDigital, 3));
  filaments.setAttribute("aEdgeT", new THREE.BufferAttribute(fEdgeT, 1));
  filaments.setAttribute("aSeed", new THREE.BufferAttribute(fSeed, 1));

  return { particles, filaments };
}
