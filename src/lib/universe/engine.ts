import * as THREE from "three";
import { EXPERIENCE } from "@/data/portfolio";
import { buildUniverseGeometry } from "./geometry";
import {
  BACKDROP_FRAG,
  BACKDROP_VERT,
  CORE_FRAG,
  CORE_VERT,
  FILAMENT_FRAG,
  FILAMENT_VERT,
  PARTICLE_FRAG,
  PARTICLE_VERT,
  WORLD_FRAG,
  WORLD_VERT,
} from "./shaders";

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export interface UniverseController {
  setProgress: (progress: number) => void;
  setMotionEnabled: (enabled: boolean) => void;
  triggerPulse: (amount?: number) => void;
  setFocusOffset: (x: number, y: number, z: number) => void;
  dispose: () => void;
}

export function createUniverseEngine(
  canvas: HTMLCanvasElement,
  options: { motionEnabled: boolean; onWebGLUnavailable?: () => void }
): UniverseController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    });
  } catch {
    options.onWebGLUnavailable?.();
    return null;
  }

  const isMobile = window.innerWidth < 768;
  const maxDpr = isMobile ? 1.5 : 2.0;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x020308, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    isMobile ? 54 : 46,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 8.2);

  // 1. Volumetric full-screen backdrop plane (always behind everything)
  const backdropGeo = new THREE.PlaneGeometry(2, 2);
  const backdropMat = new THREE.ShaderMaterial({
    vertexShader: BACKDROP_VERT,
    fragmentShader: BACKDROP_FRAG,
    depthWrite: false,
    depthTest: false,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPulse: { value: 0 },
      uAspect: { value: window.innerWidth / window.innerHeight },
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
  });
  const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
  backdropMesh.frustumCulled = false;
  backdropMesh.renderOrder = -10;
  const backdropScene = new THREE.Scene();
  const backdropCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  backdropScene.add(backdropMesh);

  // 2. Singularity luminous core (reappears at Infinity!)
  const coreGeo = new THREE.PlaneGeometry(4.4, 4.4);
  const coreMat = new THREE.ShaderMaterial({
    vertexShader: CORE_VERT,
    fragmentShader: CORE_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 1 },
      uPulse: { value: 0 },
      uTintGold: { value: 0 },
    },
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(0, 0, 0);
  scene.add(coreMesh);

  // 3. Single continuous morphing universe particles + filament web
  const { particles: particleGeo, filaments: filamentGeo } = buildUniverseGeometry(isMobile);

  const particleMat = new THREE.ShaderMaterial({
    vertexShader: PARTICLE_VERT,
    fragmentShader: PARTICLE_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, maxDpr) },
      uPulse: { value: 0 },
      uMotion: { value: options.motionEnabled ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
  });
  const particlePoints = new THREE.Points(particleGeo, particleMat);
  particlePoints.frustumCulled = false;
  scene.add(particlePoints);

  const filamentMat = new THREE.ShaderMaterial({
    vertexShader: FILAMENT_VERT,
    fragmentShader: FILAMENT_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uMotion: { value: options.motionEnabled ? 1 : 0 },
    },
  });
  const filamentLines = new THREE.LineSegments(filamentGeo, filamentMat);
  filamentLines.frustumCulled = false;
  scene.add(filamentLines);

  // 4. Four evolving worlds (Fresnel spheres + delicate accretion rings) for Scene 07
  const worldGroup = new THREE.Group();
  const worldMeshes: THREE.Mesh[] = [];
  const worldMaterials: THREE.ShaderMaterial[] = [];
  const ringMaterials: THREE.MeshBasicMaterial[] = [];
  const worldSphereGeo = new THREE.SphereGeometry(1, isMobile ? 24 : 36, isMobile ? 24 : 36);
  const ringGeo = new THREE.RingGeometry(1.32, 1.56, 64);

  EXPERIENCE.forEach((exp, i) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: WORLD_VERT,
      fragmentShader: WORLD_FRAG,
      transparent: true,
      uniforms: {
        uCoreColor: { value: new THREE.Color(exp.worldPalette.core) },
        uAtmoColor: { value: new THREE.Color(exp.worldPalette.atmosphere) },
        uOpacity: { value: 0 },
        uTime: { value: 0 },
      },
    });
    const sphere = new THREE.Mesh(worldSphereGeo, mat);
    const scale = exp.worldPalette.radius * (isMobile ? 0.56 : 0.72);
    sphere.scale.setScalar(scale);

    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(exp.worldPalette.ring),
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.43;
    ring.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.25;
    sphere.add(ring);

    worldGroup.add(sphere);
    worldMeshes.push(sphere);
    worldMaterials.push(mat);
    ringMaterials.push(ringMat);
  });
  scene.add(worldGroup);

  // State
  let targetProgress = 0;
  let currentProgress = 0;
  let motionEnabled = options.motionEnabled;
  let pulse = 0;
  const targetPointer = new THREE.Vector2(0, 0);
  const currentPointer = new THREE.Vector2(0, 0);
  const targetFocus = new THREE.Vector3(0, 0, 0);
  const currentFocus = new THREE.Vector3(0, 0, 0);
  let rafId = 0;
  let disposed = false;
  let elapsed = 0;
  let lastTs = performance.now();

  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 2.0);
    camera.aspect = w / h;
    camera.fov = w < 768 ? 54 : 46;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    backdropMat.uniforms.uAspect.value = w / h;
    particleMat.uniforms.uPixelRatio.value = pr;
  };

  const handlePointerMove = (e: PointerEvent) => {
    targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };

  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("pointermove", handlePointerMove, { passive: true });

  // Continuous deterministic camera choreography across [0, 1]
  const updateCamera = (t: number) => {
    // Base orbit & dolly distance
    let x = 0;
    let y = 0;
    let z = 8.4;

    // Singularity -> close approach (8.4 -> 4.3)
    const approach = smoothstep(0.0, 0.085, t);
    z = 8.4 - approach * 3.9;

    // Big Bang -> sweeping pullback as space expands (4.5 -> 9.8)
    const bangOut = smoothstep(0.085, 0.19, t);
    z += bangOut * 5.2;

    // Matter & Atomic Age -> macro zoom-in & gentle arc
    const atomIn = smoothstep(0.19, 0.31, t);
    z -= atomIn * 3.6;
    x += Math.sin(t * Math.PI * 2) * 1.15 * smoothstep(0.18, 0.35, t);
    y += Math.sin(t * 7.5) * 0.45 * smoothstep(0.20, 0.40, t);

    // First Stars -> dramatic scale pullback revealing galactic plane!
    const starOut = smoothstep(0.37, 0.50, t);
    z += starOut * 4.9;
    y += starOut * 2.15;

    // Elements & Worlds -> sweeping equatorial drift
    const worldBlend = smoothstep(0.57, 0.67, t) * (1 - smoothstep(0.67, 0.76, t));
    y -= worldBlend * 1.8;
    z -= worldBlend * 2.4;

    // Life -> close organic immersion
    const lifeIn = smoothstep(0.66, 0.74, t) * (1 - smoothstep(0.75, 0.83, t));
    z -= lifeIn * 2.6;

    // Digital Universe -> crisp isometric elevation
    const digiBlend = smoothstep(0.81, 0.90, t);
    y += digiBlend * 1.4;
    z -= digiBlend * 0.6;

    // Infinity -> grand pull-back returning gaze onto the luminous origin
    const infBlend = smoothstep(0.92, 1.0, t);
    x *= 1 - infBlend;
    y = y * (1 - infBlend) + 0.15 * infBlend;
    z = z * (1 - infBlend) + 9.2 * infBlend;

    const motionFactor = motionEnabled ? 1 : 0;
    camera.position.set(
      x + currentPointer.x * 0.42 * motionFactor + currentFocus.x,
      y + currentPointer.y * 0.28 * motionFactor + currentFocus.y,
      z + currentFocus.z
    );
    camera.lookAt(currentFocus.x * 0.45, currentFocus.y * 0.45, 0);
  };

  renderer.autoClear = false;

  const tick = (now: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(tick);

    const dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (motionEnabled) {
      elapsed += dt;
    }

    // Smooth deterministic damping for scroll & pointer
    const ease = 1 - Math.exp(-dt * (motionEnabled ? 7.5 : 16));
    currentProgress += (targetProgress - currentProgress) * ease;
    currentPointer.lerp(targetPointer, 1 - Math.exp(-dt * 4.5));
    currentFocus.lerp(targetFocus, 1 - Math.exp(-dt * 4.0));
    pulse *= Math.exp(-dt * 2.4);

    const t = currentProgress;

    // Update backdrop shader
    backdropMat.uniforms.uTime.value = elapsed;
    backdropMat.uniforms.uProgress.value = t;
    backdropMat.uniforms.uPulse.value = pulse;
    backdropMat.uniforms.uPointer.value.copy(currentPointer);

    // Update central singularity core — positioned cleanly above opening copy in Scene 01,
    // softly blooms at Big Bang transition (never washing out white headline!), returns in Scene 11
    const singVis = 1 - smoothstep(0.085, 0.16, t);
    const bangFlash = Math.exp(-Math.pow((t - 0.095) / 0.02, 2)) * 0.85;
    const infReturn = smoothstep(0.91, 0.985, t) * 0.78;
    const pulseWave = motionEnabled ? Math.sin(elapsed * 2.1) * 0.08 : 0;
    const coreIntensity = Math.max(0, singVis * (0.92 + pulseWave) + bangFlash + infReturn);
    const coreScale = 0.42 + singVis * 0.28 + bangFlash * 1.25 + infReturn * 0.32;
    coreMesh.scale.setScalar(coreScale);
    coreMesh.position.y = singVis * (isMobile ? 1.55 : 1.32);
    coreMesh.visible = coreIntensity > 0.01;
    coreMesh.lookAt(camera.position);
    coreMat.uniforms.uTime.value = elapsed;
    coreMat.uniforms.uIntensity.value = coreIntensity;
    coreMat.uniforms.uPulse.value = pulse;
    coreMat.uniforms.uTintGold.value = smoothstep(0.4, 0.95, t);

    // Update particles & morphing filament web
    particleMat.uniforms.uTime.value = elapsed;
    particleMat.uniforms.uProgress.value = t;
    particleMat.uniforms.uPulse.value = pulse;
    particleMat.uniforms.uMotion.value = motionEnabled ? 1 : 0;
    particleMat.uniforms.uPointer.value.copy(currentPointer);

    filamentMat.uniforms.uTime.value = elapsed;
    filamentMat.uniforms.uProgress.value = t;
    filamentMat.uniforms.uMotion.value = motionEnabled ? 1 : 0;

    // Update evolving worlds in Scene 07 (fade in 0.56-0.61, fade out 0.68-0.73)
    const worldVis = smoothstep(0.56, 0.615, t) * (1 - smoothstep(0.67, 0.725, t));
    worldGroup.visible = worldVis > 0.01;
    if (worldGroup.visible) {
      worldMeshes.forEach((mesh, idx) => {
        const ang = (idx / worldMeshes.length) * Math.PI * 2 + elapsed * 0.09 + t * 2.4;
        const radX = isMobile ? 2.25 : 4.25;
        const radZ = isMobile ? 1.45 : 2.15;
        mesh.position.set(
          Math.cos(ang) * radX,
          Math.sin(ang * 1.3 + idx) * (isMobile ? 0.55 : 0.72),
          Math.sin(ang) * radZ - 1.0
        );
        mesh.rotation.y = elapsed * 0.18 + idx;
        worldMaterials[idx].uniforms.uOpacity.value = worldVis * 0.92;
        worldMaterials[idx].uniforms.uTime.value = elapsed;
        ringMaterials[idx].opacity = worldVis * 0.28;
      });
    }

    updateCamera(t);

    renderer.clear();
    renderer.render(backdropScene, backdropCam);
    renderer.render(scene, camera);
  };

  rafId = requestAnimationFrame(tick);

  return {
    setProgress(p: number) {
      targetProgress = Math.max(0, Math.min(1, p));
    },
    setMotionEnabled(enabled: boolean) {
      motionEnabled = enabled;
    },
    triggerPulse(amount = 1) {
      pulse = Math.max(pulse, amount);
    },
    setFocusOffset(x: number, y: number, z: number) {
      targetFocus.set(x, y, z);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      backdropGeo.dispose();
      backdropMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      filamentGeo.dispose();
      filamentMat.dispose();
      worldSphereGeo.dispose();
      ringGeo.dispose();
      worldMaterials.forEach((m) => m.dispose());
      ringMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
