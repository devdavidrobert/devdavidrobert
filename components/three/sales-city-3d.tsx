"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { useTheme } from "@/context/theme-context";
import { monthOrder, regions, syntheticSalesData, type Region } from "@/lib/sales-sample";
import {
  applyRoomEnvironment,
  createContactShadowTexture,
  createFenceScheduler,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
} from "./three-utils";

type SkylineMetric = "actual" | "variance" | "conversion" | "outlets";

interface CellData {
  month: string;
  monthIndex: number;
  region: Region;
  regionIndex: number;
  actual: number;
  target: number;
  variance: number;
  attainment: number;
  conversion: number;
  outlets: number;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _teal = new THREE.Color("#5ec4b2");
const _amber = new THREE.Color("#f0a352");
const _deepTeal = new THREE.Color("#145e58");
const _copper = new THREE.Color("#c96b22");
const _bright = new THREE.Color("#ffe0ae");

export default function SalesCity3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [metric, setMetric] = useState<SkylineMetric>("actual");
  const [hovered, setHovered] = useState<CellData | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const { theme } = useTheme();

  const metricRef = useRef<SkylineMetric>(metric);
  const themeRef = useRef(theme);
  useEffect(() => {
    metricRef.current = metric;
  }, [metric]);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const cells = useMemo<CellData[]>(() => {
    const out: CellData[] = [];
    monthOrder.forEach((month, monthIndex) => {
      regions.forEach((region, regionIndex) => {
        const rows = syntheticSalesData.filter(
          (r) => r.month === month && r.region === region
        );
        const actual = rows.reduce((s, r) => s + r.actualKesK, 0);
        const target = rows.reduce((s, r) => s + r.targetKesK, 0);
        const orders = rows.reduce((s, r) => s + r.orders, 0);
        const converted = rows.reduce((s, r) => s + r.convertedOrders, 0);
        const outlets = rows.reduce((s, r) => s + r.activeOutlets, 0);
        out.push({
          month,
          monthIndex,
          region,
          regionIndex,
          actual,
          target,
          variance: actual - target,
          attainment: target > 0 ? (actual / target) * 100 : 0,
          conversion: orders > 0 ? (converted / orders) * 100 : 0,
          outlets,
        });
      });
    });
    return out;
  }, []);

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
    const bgHex = themeRef.current === "dark" ? "#071115" : "#efeae0";
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.036);

    applyRoomEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 960) / (container.clientHeight || 520),
      0.1,
      100
    );
    camera.position.set(10.5, 8.2, 11.4);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(0, 1.3, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6.5;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.update();

    // Lighting
    const hemi = new THREE.HemisphereLight("#9cdad8", "#2d2016", 1.0);
    scene.add(hemi);

    const key = new THREE.DirectionalLight("#ffdcb2", 2.4);
    key.position.set(9, 14, 8);
    key.castShadow = !isSoftwareGl;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 9;
    key.shadow.camera.bottom = -9;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.025;
    scene.add(key);

    const rim = new THREE.DirectionalLight("#5ec4b2", 1.2);
    rim.position.set(-10, 7, -8);
    scene.add(rim);

    // Architectural baseplate with engraved grid
    const plateCanvas = document.createElement("canvas");
    plateCanvas.width = 1024;
    plateCanvas.height = 512;
    const ctx = plateCanvas.getContext("2d")!;
    ctx.fillStyle = themeRef.current === "dark" ? "#0d1b20" : "#e5dfd3";
    ctx.fillRect(0, 0, 1024, 512);
    ctx.strokeStyle = themeRef.current === "dark" ? "rgba(240,163,82,0.22)" : "rgba(18,88,82,0.22)";
    ctx.lineWidth = 2;
    for (let x = 64; x < 1024; x += 78) {
      ctx.beginPath();
      ctx.moveTo(x, 36);
      ctx.lineTo(x, 476);
      ctx.stroke();
    }
    for (let y = 72; y < 512; y += 110) {
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(992, y);
      ctx.stroke();
    }
    ctx.fillStyle = themeRef.current === "dark" ? "rgba(238,243,239,0.68)" : "rgba(15,31,34,0.72)";
    ctx.font = "600 22px monospace";
    ctx.textAlign = "center";
    monthOrder.forEach((m, i) => {
      const px = 78 + i * 78.8;
      ctx.fillText(m, px, 494);
    });
    const plateTex = new THREE.CanvasTexture(plateCanvas);
    plateTex.colorSpace = THREE.SRGBColorSpace;
    plateTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const plinthMat = new THREE.MeshStandardMaterial({
      color: "#111f24",
      roughness: 0.48,
      metalness: 0.35,
    });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.36, 5.4), plinthMat);
    plinth.position.y = -0.18;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const gridTop = new THREE.Mesh(
      new THREE.PlaneGeometry(11.9, 5.1),
      new THREE.MeshStandardMaterial({
        map: plateTex,
        roughness: 0.55,
        metalness: 0.22,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    gridTop.rotation.x = -Math.PI / 2;
    gridTop.position.y = 0.01;
    gridTop.receiveShadow = true;
    scene.add(gridTop);

    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 9),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.48, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.37;
    scene.add(shadowPlane);

    // Subtle brass trim border
    const brassTrimMat = new THREE.MeshStandardMaterial({
      color: "#c99652",
      metalness: 0.88,
      roughness: 0.26,
    });
    const trim = new THREE.Mesh(new THREE.BoxGeometry(12.34, 0.06, 5.54), brassTrimMat);
    trim.position.y = -0.02;
    scene.add(trim);

    // 48 Instanced beveled data towers (12 months × 4 regions)
    const count = cells.length;
    const barGeom = new THREE.BoxGeometry(0.62, 1, 0.68);
    barGeom.translate(0, 0.5, 0);
    const barMat = new THREE.MeshStandardMaterial({
      color: "#e6f2ef",
      roughness: 0.28,
      metalness: 0.48,
    });
    const bars = new THREE.InstancedMesh(barGeom, barMat, count);
    bars.castShadow = !isSoftwareGl;
    bars.receiveShadow = true;
    bars.frustumCulled = false;

    const capGeom = new THREE.BoxGeometry(0.64, 0.06, 0.7);
    const capMat = new THREE.MeshStandardMaterial({
      color: "#f0a352",
      emissive: "#d97b25",
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.82,
    });
    const caps = new THREE.InstancedMesh(capGeom, capMat, count);
    caps.frustumCulled = false;

    const heights = new Float32Array(count);
    for (let i = 0; i < count; i++) heights[i] = 0.4;

    scene.add(bars, caps);

    // Raycasting for live hover inspection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(99, 99);
    let hoveredIndex = -1;
    let lastCastTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastCastTime < 40) return;
      lastCastTime = now;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(bars);
      const nextIdx = hits.length > 0 && hits[0].instanceId !== undefined ? hits[0].instanceId : -1;
      if (nextIdx !== hoveredIndex) {
        hoveredIndex = nextIdx;
        setHovered(nextIdx >= 0 ? cells[nextIdx] : null);
      }
    };
    const onPointerLeave = () => {
      hoveredIndex = -1;
      setHovered(null);
    };
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const maxActual = Math.max(1, ...cells.map((c) => c.actual));
    const maxAbsVar = Math.max(1, ...cells.map((c) => Math.abs(c.variance)));
    const maxOutlets = Math.max(1, ...cells.map((c) => c.outlets));

    const scheduler = createFenceScheduler(renderer, isSoftwareGl);
    let lastT = performance.now();

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;

      const isLight = themeRef.current !== "dark";
      const bgTarget = isLight ? "#efeae0" : "#071115";
      (scene.background as THREE.Color).lerp(_color.set(bgTarget), 1 - Math.exp(-4 * dt));
      if (scene.fog instanceof THREE.FogExp2) scene.fog.color.copy(scene.background as THREE.Color);

      const m = metricRef.current;

      for (let i = 0; i < count; i++) {
        const c = cells[i];
        let targetH = 0.5;
        let isPositive = true;

        if (m === "actual") {
          targetH = 0.3 + (c.actual / maxActual) * 4.4;
          isPositive = c.actual >= c.target;
        } else if (m === "variance") {
          targetH = 0.35 + (Math.abs(c.variance) / maxAbsVar) * 4.1;
          isPositive = c.variance >= 0;
        } else if (m === "conversion") {
          targetH = 0.3 + THREE.MathUtils.clamp((c.conversion - 55) / 40, 0.05, 1) * 4.2;
          isPositive = c.conversion >= 78;
        } else {
          targetH = 0.3 + (c.outlets / maxOutlets) * 4.0;
          isPositive = c.outlets >= maxOutlets * 0.55;
        }

        const isHover = i === hoveredIndex;
        heights[i] = THREE.MathUtils.damp(heights[i], targetH * (isHover ? 1.07 : 1), 6.5, dt);

        const x = -5.0 + c.monthIndex * 0.91;
        const z = -1.65 + c.regionIndex * 1.1;

        _dummy.position.set(x, 0.02, z);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.set(isHover ? 1.1 : 1, heights[i], isHover ? 1.1 : 1);
        _dummy.updateMatrix();
        bars.setMatrixAt(i, _dummy.matrix);

        _dummy.position.set(x, 0.02 + heights[i] + 0.03, z);
        _dummy.scale.set(isHover ? 1.1 : 1, 1, isHover ? 1.1 : 1);
        _dummy.updateMatrix();
        caps.setMatrixAt(i, _dummy.matrix);

        if (isHover) {
          _color.copy(_bright);
        } else if (isPositive) {
          _color.lerpColors(isLight ? _deepTeal : _teal, _teal, c.attainment / 120);
        } else {
          _color.lerpColors(isLight ? _copper : _amber, _amber, 0.45);
        }
        bars.setColorAt(i, _color);
      }

      bars.instanceMatrix.needsUpdate = true;
      caps.instanceMatrix.needsUpdate = true;
      if (bars.instanceColor) bars.instanceColor.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);
      scheduler.scheduleNext(tick);
    };

    scheduler.scheduleNext(tick);

    return () => {
      scheduler.cancel();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      controls.dispose();
      plateTex.dispose();
      shadowTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
      if (canvas.parentElement === container) container.removeChild(canvas);
    };
  }, [cells]);

  if (contextLost) {
    return (
      <div className="dashboard-note">
        WebGL is unavailable in this browser environment. Switch to the Mini SQL Lab or Sales Dashboard tabs to inspect the full dataset.
      </div>
    );
  }

  return (
    <div className="skyline-stage" aria-label="Interactive 3D Regional Sales Skyline">
      <div ref={mountRef} className="skyline-canvas-mount" />

      <div className="skyline-hud-top">
        4 Regions × 12 Months · Drag to orbit · Hover any tower
      </div>

      {hovered && (
        <div className="skyline-tooltip" role="status">
          <div style={{ fontWeight: 600, color: "var(--warm)", marginBottom: "0.2rem" }}>
            {hovered.region} · {hovered.month}
          </div>
          <div>Actual: KES {(hovered.actual / 1000).toFixed(2)}M</div>
          <div>Target: KES {(hovered.target / 1000).toFixed(2)}M</div>
          <div>Attainment: {hovered.attainment.toFixed(1)}%</div>
          <div>Conversion: {hovered.conversion.toFixed(1)}%</div>
          <div>Outlets: {hovered.outlets}</div>
        </div>
      )}

      <div className="skyline-dock" role="toolbar" aria-label="3D Skyline metric selector">
        <div className="dock-group">
          {(
            [
              ["actual", "Actual vs Target"],
              ["variance", "Variance Magnitude"],
              ["conversion", "Conversion %"],
              ["outlets", "Active Outlets"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMetric(id)}
              className={`dock-btn${metric === id ? " is-active" : ""}`}
              aria-pressed={metric === id}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
