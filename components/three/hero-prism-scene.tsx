"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useMusic } from "@/context/music-context";
import { useTheme } from "@/context/theme-context";
import { monthOrder, syntheticSalesData } from "@/lib/sales-sample";
import {
  applyRoomEnvironment,
  createContactShadowTexture,
  createFenceScheduler,
  createPlinthDialTexture,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
  playHarmonicChime,
} from "./three-utils";

export type PrismMode = "sculpture" | "data" | "sound";
export type HorizonMood = "night" | "twilight" | "dawn";

interface HeroPrismSceneProps {
  mode: PrismMode;
  mood: HorizonMood;
  soundChimeEnabled: boolean;
}

const KEY_COUNT = 36;
const MOTE_COUNT = 120;

// Pre-allocated math helpers (zero GC inside animation loop)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _colorNightBg = new THREE.Color("#060e11");
const _colorTwilightBg = new THREE.Color("#11191d");
const _colorDawnBg = new THREE.Color("#1d1611");
const _colorLightPaperBg = new THREE.Color("#f6f3ed");
const _colorLightDawnBg = new THREE.Color("#eee3d2");
const _targetBg = new THREE.Color();
const _accentTeal = new THREE.Color("#5ec4b2");
const _accentDeepTeal = new THREE.Color("#145e58");
const _accentAmber = new THREE.Color("#f0a352");
const _accentCopper = new THREE.Color("#b55a19");

export default function HeroPrismScene({
  mode,
  mood,
  soundChimeEnabled,
}: HeroPrismSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  const { theme } = useTheme();
  const { state: musicState, getFrequencyData } = useMusic();

  // Refs so React state updates never tear down or reset the WebGL scene
  const modeRef = useRef<PrismMode>(mode);
  const moodRef = useRef<HorizonMood>(mood);
  const themeRef = useRef(theme);
  const musicPlayingRef = useRef(musicState.isPlaying);
  const freqDataRef = useRef(getFrequencyData);
  const chimeRef = useRef(soundChimeEnabled);

  useEffect(() => {
    modeRef.current = mode;
    if (chimeRef.current) {
      playHarmonicChime(mode === "sculpture" ? 261.63 : mode === "data" ? 329.63 : 392.0);
    }
  }, [mode]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    musicPlayingRef.current = musicState.isPlaying;
    freqDataRef.current = getFrequencyData;
  }, [musicState.isPlaying, getFrequencyData]);

  useEffect(() => {
    chimeRef.current = soundChimeEnabled;
  }, [soundChimeEnabled]);

  // Normalized 36-bar dataset derived from actual monthly regional sales (12 months * 3 tiers)
  const dataTargets = useMemo(() => {
    const monthlyTotals = monthOrder.map((m) =>
      syntheticSalesData
        .filter((r) => r.month === m)
        .reduce((acc, row) => acc + row.actualKesK, 0)
    );
    const maxTotal = Math.max(1, ...monthlyTotals);
    return Array.from({ length: KEY_COUNT }, (_, i) => {
      const mIdx = Math.floor((i / KEY_COUNT) * monthlyTotals.length);
      const frac = (i / KEY_COUNT) * monthlyTotals.length - mIdx;
      const v0 = monthlyTotals[mIdx] ?? maxTotal * 0.6;
      const v1 = monthlyTotals[Math.min(monthlyTotals.length - 1, mIdx + 1)] ?? v0;
      const interp = THREE.MathUtils.lerp(v0, v1, frac);
      return 0.35 + (interp / maxTotal) * 2.15;
    });
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, isSoftwareGl, false);
    } catch {
      queueMicrotask(() => setContextLost(true));
      return;
    }

    const canvas = renderer.domElement;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    const scene = new THREE.Scene();
    const initialBg = themeRef.current === "dark" ? _colorNightBg.clone() : _colorLightPaperBg.clone();
    scene.background = initialBg;
    scene.fog = new THREE.FogExp2(initialBg.getHex(), 0.042);

    applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 1200) / (container.clientHeight || 680),
      0.1,
      120
    );
    camera.position.set(1.2, 4.1, 10.6);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(-1.35, 1.35, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 6.2;
    controls.maxDistance = 17.5;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.update();

    // 3-Point Warm / Cool Studio Lighting Rig (≤ 3 shadow casters)
    const hemiLight = new THREE.HemisphereLight("#8ed0d6", "#2a1e14", 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffd9ad", 2.45);
    keyLight.position.set(7.5, 11.5, 6.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#63c7b4", 1.35);
    rimLight.position.set(-8, 6, -7);
    scene.add(rimLight);

    const coreLight = new THREE.PointLight("#f2a65a", 4.5, 12, 1.7);
    coreLight.position.set(0, 2.7, 0);
    scene.add(coreLight);

    // Horizon Floor Plane + Soft Contact Shadow Grounding
    const floorMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === "dark" ? "#071115" : "#ebe5da",
      roughness: 0.72,
      metalness: 0.18,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(36, 72), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);

    const shadowTex = createContactShadowTexture();
    const contactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.005;
    scene.add(contactShadow);

    // Shift sculpture right so hero typography sits cleanly in uncluttered left space
    const sculpture = new THREE.Group();
    sculpture.position.set(0.55, 0, 0);
    scene.add(sculpture);

    // ------------------------------------------------------------------------
    // 1. Multi-Part Architectural Plinth (grounded flush at y = 0)
    // ------------------------------------------------------------------------
    const darkBrassMat = new THREE.MeshPhysicalMaterial({
      color: "#c99652",
      metalness: 0.92,
      roughness: 0.24,
      anisotropy: 0.65,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: "#111f24",
      roughness: 0.38,
      metalness: 0.42,
    });

    const baseTier = new THREE.Mesh(new THREE.CylinderGeometry(4.35, 4.65, 0.26, 72), obsidianMat);
    baseTier.position.y = 0.13;
    baseTier.receiveShadow = true;
    baseTier.castShadow = true;
    sculpture.add(baseTier);

    const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(4.36, 0.055, 20, 96), darkBrassMat);
    bezelRing.rotation.x = Math.PI / 2;
    bezelRing.position.y = 0.26;
    sculpture.add(bezelRing);

    const dialTexDark = createPlinthDialTexture(renderer, true);
    const dialTexLight = createPlinthDialTexture(renderer, false);
    const dialMat = new THREE.MeshStandardMaterial({
      map: themeRef.current === "dark" ? dialTexDark : dialTexLight,
      roughness: 0.46,
      metalness: 0.28,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const dialPlate = new THREE.Mesh(new THREE.CylinderGeometry(4.24, 4.24, 0.05, 72), dialMat);
    dialPlate.position.y = 0.285;
    dialPlate.receiveShadow = true;
    sculpture.add(dialPlate);

    const innerStep = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.98, 0.22, 48), obsidianMat);
    innerStep.position.y = 0.41;
    innerStep.receiveShadow = true;
    sculpture.add(innerStep);

    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.032, 16, 64), darkBrassMat);
    innerRim.rotation.x = Math.PI / 2;
    innerRim.position.y = 0.52;
    sculpture.add(innerRim);

    // ------------------------------------------------------------------------
    // 2. 36 Kinetic Piano / Sales / Sound Prism Keys (InstancedMesh)
    // ------------------------------------------------------------------------
    const keyGeom = new THREE.BoxGeometry(0.24, 1, 0.56);
    keyGeom.translate(0, 0.5, 0); // Bottom-center pivot so keys rise cleanly from plinth!
    const keyMat = new THREE.MeshStandardMaterial({
      color: "#d4e8e3",
      roughness: 0.26,
      metalness: 0.52,
    });
    const keyInst = new THREE.InstancedMesh(keyGeom, keyMat, KEY_COUNT);
    keyInst.castShadow = !isSoftwareGl;
    keyInst.receiveShadow = true;
    keyInst.frustumCulled = false;

    const capGeom = new THREE.BoxGeometry(0.255, 0.055, 0.575);
    const capMat = new THREE.MeshStandardMaterial({
      color: "#f0a352",
      emissive: "#d97a26",
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.85,
    });
    const capInst = new THREE.InstancedMesh(capGeom, capMat, KEY_COUNT);
    capInst.frustumCulled = false;

    const keyAngles = new Float32Array(KEY_COUNT);
    const keyRadii = new Float32Array(KEY_COUNT);
    const keyHeights = new Float32Array(KEY_COUNT);
    const keyBaseColors = new Float32Array(KEY_COUNT * 3);

    for (let i = 0; i < KEY_COUNT; i++) {
      const t = i / KEY_COUNT;
      // Graceful open amphitheater spiral arc framing the central prism
      keyAngles[i] = t * Math.PI * 1.88 - Math.PI * 0.44;
      keyRadii[i] = 2.62 + Math.sin(t * Math.PI) * 0.92;
      keyHeights[i] = 0.65 + Math.sin(t * Math.PI * 2) * 0.4;

      const mix = t;
      _color.lerpColors(_accentTeal, _accentAmber, mix);
      keyInst.setColorAt(i, _color);
      keyBaseColors[i * 3] = _color.r;
      keyBaseColors[i * 3 + 1] = _color.g;
      keyBaseColors[i * 3 + 2] = _color.b;
    }
    if (keyInst.instanceColor) keyInst.instanceColor.needsUpdate = true;
    sculpture.add(keyInst);
    sculpture.add(capInst);

    // ------------------------------------------------------------------------
    // 3. Suspended Kinetic Astrolabe & Optical Crystal Core
    // ------------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 2.75, 0);
    sculpture.add(coreGroup);

    // Sculpted brass spire pedestal linking plinth to astrolabe
    const spireMat = new THREE.MeshStandardMaterial({
      color: "#1a3035",
      roughness: 0.34,
      metalness: 0.72,
    });
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.34, 1.38, 24), spireMat);
    spire.position.y = 1.15;
    spire.castShadow = true;
    sculpture.add(spire);

    const spireCollar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.032, 16, 40), darkBrassMat);
    spireCollar.rotation.x = Math.PI / 2;
    spireCollar.position.y = 1.35;
    sculpture.add(spireCollar);

    // 3 Nested gimbal rings
    const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.032, 18, 96), darkBrassMat);
    const ringMid = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.026, 16, 84),
      new THREE.MeshStandardMaterial({
        color: "#5ec4b2",
        roughness: 0.24,
        metalness: 0.82,
      })
    );
    const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.022, 16, 72), darkBrassMat);
    ringOuter.rotation.set(0.55, 0.25, 0);
    ringMid.rotation.set(-0.7, 0.6, 0.3);
    ringInner.rotation.set(0.2, -0.8, 0.9);
    coreGroup.add(ringOuter, ringMid, ringInner);

    // Outer optical crystal prism (transparent fallback on software GL)
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: "#eaf8f5",
      roughness: 0.08,
      metalness: 0.02,
      ior: 1.68,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transmission: isSoftwareGl ? 0 : 0.88,
      thickness: 1.3,
      attenuationColor: new THREE.Color("#63c7b4"),
      attenuationDistance: 2.2,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 1,
      depthWrite: false,
    });
    const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), crystalMat);
    crystal.renderOrder = 2;
    coreGroup.add(crystal);

    // Crisp faceted brass wireframe cage hugging the crystal
    const cageEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.64, 0));
    const cage = new THREE.LineSegments(
      cageEdges,
      new THREE.LineBasicMaterial({ color: "#f0a352", transparent: true, opacity: 0.65 })
    );
    coreGroup.add(cage);

    // Inner glowing Dawn Light filament core
    const filamentMat = new THREE.MeshStandardMaterial({
      color: "#ffd399",
      emissive: "#f0a352",
      emissiveIntensity: 2.1,
      roughness: 0.2,
      metalness: 0.1,
    });
    const filament = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), filamentMat);
    coreGroup.add(filament);

    // 3 Discipline Orbital Beacons (Software, Data, Music)
    const beaconGeom = new THREE.OctahedronGeometry(0.11, 0);
    const beaconMats = [
      new THREE.MeshStandardMaterial({ color: "#63c7b4", emissive: "#3da895", emissiveIntensity: 0.9, roughness: 0.25, metalness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: "#eef3ef", emissive: "#8ec5c9", emissiveIntensity: 0.75, roughness: 0.25, metalness: 0.8 }),
      new THREE.MeshStandardMaterial({ color: "#f0a352", emissive: "#df842c", emissiveIntensity: 1.0, roughness: 0.22, metalness: 0.75 }),
    ];
    const beacons = beaconMats.map((m) => {
      const b = new THREE.Mesh(beaconGeom, m);
      coreGroup.add(b);
      return b;
    });

    // ------------------------------------------------------------------------
    // 4. 120 Rising Golden Dawn Motes (InstancedMesh)
    // ------------------------------------------------------------------------
    const moteGeom = new THREE.OctahedronGeometry(0.032, 0);
    const moteMat = new THREE.MeshStandardMaterial({
      color: "#f6c684",
      emissive: "#f0a352",
      emissiveIntensity: 1.1,
      roughness: 0.3,
      metalness: 0.2,
      transparent: true,
      opacity: 0.72,
    });
    const motesInst = new THREE.InstancedMesh(moteGeom, moteMat, MOTE_COUNT);
    motesInst.frustumCulled = false;

    const moteData = Array.from({ length: MOTE_COUNT }, (_, i) => {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = 1.6 + ((i * 7) % 100) / 14;
      const y = ((i * 19) % 100) / 18;
      const speed = 0.14 + ((i * 13) % 10) * 0.025;
      const scale = 0.5 + ((i * 17) % 10) * 0.12;
      return { angle, radius, y, speed, scale };
    });
    sculpture.add(motesInst);

    // Pre-warm shaders once on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Audio sample buffer reused every frame
    const audioBuf = new Uint8Array(128) as Uint8Array<ArrayBuffer>;

    // Subtle pointer parallax
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // Responsive resize
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const scheduler = createFenceScheduler(renderer, isSoftwareGl);
    let lastTime = performance.now();
    let elapsed = 0;
    let currentLightFlag = themeRef.current !== "dark";

    const updateTick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!reducedMotion) elapsed += dt;

      const isLight = themeRef.current !== "dark";
      const activeMood = moodRef.current;
      const activeMode = modeRef.current;

      // Update engraved plinth dial texture only when theme flips
      if (isLight !== currentLightFlag) {
        currentLightFlag = isLight;
        dialMat.map = isLight ? dialTexLight : dialTexDark;
        dialMat.needsUpdate = true;
      }

      // Smoothly damp scene background, fog & warm/cool lights
      if (isLight) {
        _targetBg.lerpColors(
          _colorLightPaperBg,
          _colorLightDawnBg,
          activeMood === "dawn" ? 0.9 : activeMood === "twilight" ? 0.45 : 0
        );
        floorMat.color.lerp(_colorLightPaperBg, 1 - Math.exp(-3 * dt));
        hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, 1.35, 3, dt);
        keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, activeMood === "dawn" ? 2.9 : 2.35, 3, dt);
        rimLight.intensity = THREE.MathUtils.damp(rimLight.intensity, 0.9, 3, dt);
        contactShadow.material.opacity = THREE.MathUtils.damp(contactShadow.material.opacity, 0.25, 3, dt);
      } else {
        if (activeMood === "night") _targetBg.copy(_colorNightBg);
        else if (activeMood === "twilight") _targetBg.copy(_colorTwilightBg);
        else _targetBg.copy(_colorDawnBg);
        floorMat.color.lerp(
          _color.set(activeMood === "dawn" ? "#16110e" : "#071115"),
          1 - Math.exp(-3 * dt)
        );
        hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, activeMood === "dawn" ? 1.15 : 0.9, 3, dt);
        keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, activeMood === "dawn" ? 3.2 : 2.25, 3, dt);
        keyLight.color.lerp(_color.set(activeMood === "dawn" ? "#ffb874" : "#ffd9ad"), 1 - Math.exp(-3 * dt));
        rimLight.intensity = THREE.MathUtils.damp(rimLight.intensity, activeMood === "night" ? 1.5 : 1.15, 3, dt);
        contactShadow.material.opacity = THREE.MathUtils.damp(contactShadow.material.opacity, 0.58, 3, dt);
      }

      (scene.background as THREE.Color).lerp(_targetBg, 1 - Math.exp(-3 * dt));
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(scene.background as THREE.Color);
      }

      // Live audio data when playback is active
      const hasAudio =
        musicPlayingRef.current && freqDataRef.current && freqDataRef.current(audioBuf);

      // Update the 36 sculptural piano / data / sound prism keys
      for (let i = 0; i < KEY_COUNT; i++) {
        let targetH = 0.55;
        if (activeMode === "sculpture") {
          const waveA = Math.sin(elapsed * 0.95 + i * 0.34) * 0.45;
          const waveB = Math.cos(elapsed * 0.62 - i * 0.19) * 0.25;
          targetH = 0.92 + waveA + waveB + Math.sin((i / KEY_COUNT) * Math.PI) * 0.58;
        } else if (activeMode === "data") {
          targetH = dataTargets[i] + Math.sin(elapsed * 0.7 + i * 0.2) * 0.04;
        } else {
          if (hasAudio) {
            const sample = audioBuf[Math.floor((i / KEY_COUNT) * audioBuf.length)] ?? 128;
            const amp = Math.abs(sample - 128) / 128;
            targetH = 0.42 + amp * 2.55 + Math.sin(elapsed * 2.4 + i * 0.4) * 0.12;
          } else {
            // Serene piano harmonic chord motion when idle
            const harmonic =
              Math.abs(Math.sin(elapsed * 1.45 + i * 0.38)) * 1.05 +
              Math.abs(Math.cos(elapsed * 0.85 - i * 0.22)) * 0.6;
            targetH = 0.42 + harmonic;
          }
        }

        keyHeights[i] = THREE.MathUtils.damp(keyHeights[i], targetH, 6.5, dt);
        const h = keyHeights[i];
        const angle = keyAngles[i];
        const r = keyRadii[i];
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;

        _dummy.position.set(x, 0.305, z);
        _dummy.rotation.set(0, -angle, 0);
        _dummy.scale.set(1, h, 1);
        _dummy.updateMatrix();
        keyInst.setMatrixAt(i, _dummy.matrix);

        // Amber glowing cap riding flush atop each key
        _dummy.position.set(x, 0.305 + h + 0.028, z);
        _dummy.scale.set(1, 1, 1);
        _dummy.updateMatrix();
        capInst.setMatrixAt(i, _dummy.matrix);

        // Subtle dynamic tint shift based on mode
        const ratio = THREE.MathUtils.clamp((h - 0.35) / 2.2, 0, 1);
        if (activeMode === "data") {
          _color.lerpColors(isLight ? _accentDeepTeal : _accentTeal, isLight ? _accentCopper : _accentAmber, ratio);
        } else if (activeMode === "sound") {
          _color.lerpColors(_accentTeal, _accentAmber, Math.min(1, ratio * 1.25));
        } else {
          _color.setRGB(keyBaseColors[i * 3], keyBaseColors[i * 3 + 1], keyBaseColors[i * 3 + 2]);
        }
        keyInst.setColorAt(i, _color);
      }
      keyInst.instanceMatrix.needsUpdate = true;
      capInst.instanceMatrix.needsUpdate = true;
      if (keyInst.instanceColor) keyInst.instanceColor.needsUpdate = true;

      // Kinetic Astrolabe & Optical Crystal Core
      const spinMult = activeMode === "sound" && hasAudio ? 1.55 : 1.0;
      coreGroup.position.y = 2.75 + Math.sin(elapsed * 0.85) * 0.12;
      ringOuter.rotation.x += dt * 0.22 * spinMult;
      ringOuter.rotation.y += dt * 0.16 * spinMult;
      ringMid.rotation.y -= dt * 0.31 * spinMult;
      ringMid.rotation.z += dt * 0.18 * spinMult;
      ringInner.rotation.x -= dt * 0.42 * spinMult;
      ringInner.rotation.z -= dt * 0.24 * spinMult;
      crystal.rotation.y += dt * 0.28 * spinMult;
      crystal.rotation.x += dt * 0.11 * spinMult;
      cage.rotation.copy(crystal.rotation);
      filament.rotation.y -= dt * 0.65;
      filament.rotation.z += dt * 0.35;

      const corePulse = 1 + Math.sin(elapsed * 2.1) * 0.08 + (hasAudio ? 0.14 : 0);
      filament.scale.setScalar(corePulse);
      coreLight.intensity = activeMood === "dawn" ? 5.6 : 4.2 + Math.sin(elapsed * 2.1) * 0.5;

      // Orbiting discipline beacons
      beacons.forEach((b, idx) => {
        const a = elapsed * (0.48 + idx * 0.12) + idx * ((Math.PI * 2) / 3);
        const rad = 1.65 + idx * 0.22;
        b.position.set(
          Math.cos(a) * rad,
          Math.sin(a * 1.6 + idx) * 0.55,
          Math.sin(a) * rad
        );
        b.rotation.y += dt * 1.2;
      });

      // Rising dawn motes
      for (let i = 0; i < MOTE_COUNT; i++) {
        const m = moteData[i];
        if (!reducedMotion) {
          m.y += m.speed * dt;
          if (m.y > 5.8) m.y = 0.35;
          m.angle += dt * 0.06;
        }
        _dummy.position.set(
          Math.cos(m.angle) * m.radius,
          m.y,
          Math.sin(m.angle) * m.radius
        );
        _dummy.rotation.set(elapsed * 0.4 + i, elapsed * 0.3, 0);
        const fade = Math.sin((m.y / 5.8) * Math.PI);
        _dummy.scale.setScalar(m.scale * (0.35 + fade * 0.85));
        _dummy.updateMatrix();
        motesInst.setMatrixAt(i, _dummy.matrix);
      }
      motesInst.instanceMatrix.needsUpdate = true;

      // Subtle mouse parallax on sculpture tilt (never fights OrbitControls)
      sculpture.rotation.y = THREE.MathUtils.damp(
        sculpture.rotation.y,
        pointerX * 0.18 + elapsed * 0.055,
        2.2,
        dt
      );
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, pointerY * 0.045, 2.2, dt);

      controls.update();
      renderer.render(scene, camera);
      scheduler.scheduleNext(updateTick);
    };

    scheduler.scheduleNext(updateTick);

    return () => {
      scheduler.cancel();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      controls.dispose();
      dialTexDark.dispose();
      dialTexLight.dispose();
      shadowTex.dispose();
      cageEdges.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [dataTargets]);

  if (contextLost) {
    return (
      <div
        className="hero-canvas-layer"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 68% 45%, rgba(240,163,82,0.22), transparent 68%), radial-gradient(ellipse 55% 50% at 50% 60%, rgba(99,199,180,0.14), transparent 72%)",
        }}
        aria-label="Ambient dawn gradient backdrop"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className="hero-canvas-layer"
      role="img"
      aria-label="Interactive 3D Harmonic Prism sculpture uniting software architecture, regional sales data, and worship music harmonies"
    />
  );
}
