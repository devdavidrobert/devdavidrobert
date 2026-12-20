"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMusic } from "@/context/music-context";
import {
  applyRoomEnvironment,
  createContactShadowTexture,
  createFenceScheduler,
  createStudioRenderer,
  createVinylGroovesTexture,
  detectSoftwareWebGL,
  disposeSceneResources,
} from "./three-utils";

interface MusicVinyl3DProps {
  coverImage?: string;
  albumTitle?: string;
}

export default function MusicVinyl3D({
  coverImage = "/images/cover-shadows-to-light.jpg",
  albumTitle = "From Shadows to Light",
}: MusicVinyl3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);
  const { state, getFrequencyData } = useMusic();

  const isPlayingRef = useRef(state.isPlaying);
  const freqRef = useRef(getFrequencyData);

  useEffect(() => {
    isPlayingRef.current = state.isPlaying;
    freqRef.current = getFrequencyData;
  }, [state.isPlaying, getFrequencyData]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = createStudioRenderer(container, isSoftwareGl, false);
    } catch {
      queueMicrotask(() => setContextLost(true));
      return;
    }

    const canvas = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => setContextLost(false);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#081114");
    scene.fog = new THREE.FogExp2("#081114", 0.055);
    applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 500) / (container.clientHeight || 340),
      0.1,
      60
    );
    camera.position.set(0.4, 4.9, 5.6);
    camera.lookAt(0.15, 0.2, 0);

    // Warm studio 3-point lighting
    scene.add(new THREE.HemisphereLight("#8cc8c4", "#2a1b10", 0.95));

    const key = new THREE.DirectionalLight("#ffd5a6", 2.75);
    key.position.set(5.5, 9, 5);
    key.castShadow = !isSoftwareGl;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight("#5ec4b2", 1.5);
    rim.position.set(-6, 5, -5);
    scene.add(rim);

    const warmGlow = new THREE.PointLight("#f0a352", 3.6, 10, 1.8);
    warmGlow.position.set(-1.5, 2.2, 2.2);
    scene.add(warmGlow);

    // Ground contact shadow
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 6.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.65, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.26;
    scene.add(shadowPlane);

    const deck = new THREE.Group();
    scene.add(deck);

    // Materials
    const plinthMat = new THREE.MeshStandardMaterial({
      color: "#121f23",
      roughness: 0.42,
      metalness: 0.36,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: "#d49d56",
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.7,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#d7e0e2",
      metalness: 0.95,
      roughness: 0.16,
    });

    // Turntable plinth chassis + 4 brass isolation feet
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.36, 3.85), plinthMat);
    chassis.position.y = -0.04;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    deck.add(chassis);

    const footGeom = new THREE.CylinderGeometry(0.18, 0.22, 0.14, 24);
    [
      [-2.1, -0.25, -1.5],
      [2.1, -0.25, -1.5],
      [-2.1, -0.25, 1.5],
      [2.1, -0.25, 1.5],
    ].forEach(([fx, fy, fz]) => {
      const foot = new THREE.Mesh(footGeom, brassMat);
      foot.position.set(fx, fy, fz);
      deck.add(foot);
    });

    // Subtle brass rim trim around chassis
    const trimFront = new THREE.Mesh(new THREE.BoxGeometry(5.14, 0.035, 3.89), brassMat);
    trimFront.position.y = 0.13;
    deck.add(trimFront);

    // Spinning platter & grooved vinyl record
    const platterGroup = new THREE.Group();
    platterGroup.position.set(-0.42, 0.22, 0);
    deck.add(platterGroup);

    const platter = new THREE.Mesh(new THREE.CylinderGeometry(1.74, 1.78, 0.14, 72), chromeMat);
    platter.receiveShadow = true;
    platterGroup.add(platter);

    const grooveTex = createVinylGroovesTexture(renderer);
    const vinylMat = new THREE.MeshPhysicalMaterial({
      map: grooveTex,
      roughness: 0.28,
      metalness: 0.22,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
    });
    const vinylDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.66, 1.66, 0.045, 72), vinylMat);
    vinylDisc.position.y = 0.095;
    vinylDisc.castShadow = true;
    platterGroup.add(vinylDisc);

    // Center label disc textured with album artwork (graceful gold fallback while loading)
    const labelMat = new THREE.MeshStandardMaterial({
      color: "#f0a352",
      roughness: 0.45,
      metalness: 0.15,
    });
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.052, 48), labelMat);
    label.position.y = 0.098;
    platterGroup.add(label);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    let labelTex: THREE.Texture | null = null;
    const safeCoverUrl =
      coverImage.includes("%") || coverImage.startsWith("data:")
        ? coverImage
        : encodeURI(coverImage);
    loader.load(
      safeCoverUrl,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        labelTex = tex;
        labelMat.map = tex;
        labelMat.color.set("#ffffff");
        labelMat.needsUpdate = true;
      },
      undefined,
      () => {
        // Fallback warm gold label stays clean if image fails
      }
    );

    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.24, 18), brassMat);
    spindle.position.y = 0.18;
    platterGroup.add(spindle);

    // Articulated Tonearm Assembly (pivots smoothly onto vinyl when playing!)
    const armBase = new THREE.Group();
    armBase.position.set(1.88, 0.26, -1.12);
    deck.add(armBase);

    const gimbalCup = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.24, 32), brassMat);
    armBase.add(gimbalCup);

    const armPivot = new THREE.Group();
    armPivot.position.y = 0.22;
    armBase.add(armPivot);

    const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.26, 24), chromeMat);
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.set(0, 0.05, -0.35);
    armPivot.add(counterweight);

    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.05, -0.25),
      new THREE.Vector3(0, 0.06, 0.9),
      new THREE.Vector3(-0.18, 0.04, 1.85),
      new THREE.Vector3(-0.34, 0.0, 2.28),
    ]);
    const armTube = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 32, 0.032, 12, false), chromeMat);
    armPivot.add(armTube);

    const headshell = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.065, 0.34), brassMat);
    headshell.position.set(-0.38, -0.02, 2.38);
    headshell.rotation.y = 0.28;
    armPivot.add(headshell);

    // 3 Acoustic Resonance Rings floating above platter
    const ringMatA = new THREE.MeshStandardMaterial({
      color: "#f0a352",
      emissive: "#d97a26",
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.42,
      roughness: 0.3,
    });
    const ringMatB = new THREE.MeshStandardMaterial({
      color: "#63c7b4",
      emissive: "#3b9d8b",
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0.36,
      roughness: 0.3,
    });
    const rings = [1.92, 2.28, 2.66].map((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 12, 96), i % 2 === 0 ? ringMatA : ringMatB);
      m.rotation.x = Math.PI / 2;
      m.position.set(-0.42, 0.34 + i * 0.22, 0);
      deck.add(m);
      return m;
    });

    const audioBuf = new Uint8Array(64) as Uint8Array<ArrayBuffer>;

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const scheduler = createFenceScheduler(renderer, isSoftwareGl);
    let lastT = performance.now();
    let elapsed = 0;
    let armAngle = 0.05;
    let spinSpeed = 0.25;

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      elapsed += dt;

      const playing = isPlayingRef.current;
      let energy = 0;
      if (playing && freqRef.current && freqRef.current(audioBuf)) {
        let sum = 0;
        for (let i = 0; i < audioBuf.length; i++) sum += Math.abs(audioBuf[i] - 128);
        energy = sum / (audioBuf.length * 128);
      }

      spinSpeed = THREE.MathUtils.damp(spinSpeed, playing ? 1.85 : 0.14, 3.2, dt);
      platterGroup.rotation.y -= spinSpeed * dt;

      // Smooth tonearm sweep onto the vinyl groove when playing
      const targetArmAngle = playing ? -0.46 : 0.02;
      armAngle = THREE.MathUtils.damp(armAngle, targetArmAngle, 4.0, dt);
      armPivot.rotation.y = armAngle;

      // Subtle floating acoustic rings reacting to live audio or calm harmonic idle wave
      rings.forEach((r, idx) => {
        const wave = playing
          ? 1 + energy * (0.22 + idx * 0.08) + Math.sin(elapsed * 2.2 + idx * 1.1) * 0.025
          : 1 + Math.sin(elapsed * 0.9 + idx * 1.3) * 0.015;
        r.scale.setScalar(wave);
        r.position.y = 0.34 + idx * 0.22 + (playing ? Math.sin(elapsed * 1.6 + idx) * 0.06 : 0);
      });

      // Gentle camera breathe
      deck.rotation.y = Math.sin(elapsed * 0.28) * 0.12 - 0.16;
      deck.rotation.x = 0.06 + Math.cos(elapsed * 0.22) * 0.03;

      renderer.render(scene, camera);
      scheduler.scheduleNext(tick);
    };

    scheduler.scheduleNext(tick);

    return () => {
      scheduler.cancel();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      grooveTex.dispose();
      shadowTex.dispose();
      if (labelTex) labelTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (canvas.parentElement === container) container.removeChild(canvas);
    };
  }, [coverImage]);

  if (contextLost) {
    return (
      <div className="vinyl-stage" style={{ display: "grid", placeItems: "center", color: "var(--muted)" }}>
        <span>{albumTitle}</span>
      </div>
    );
  }

  return (
    <div className="vinyl-stage" aria-label={`3D vinyl turntable playing ${albumTitle}`}>
      <div ref={mountRef} className="vinyl-canvas-mount" />
      <div className="vinyl-caption">
        <span>{state.isPlaying && state.currentTrack ? state.currentTrack.title : albumTitle}</span>
        <span>{state.isPlaying ? "33 RPM" : "Standby"}</span>
      </div>
    </div>
  );
}
