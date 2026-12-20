import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Probes WebGL2 renderer string to detect software rasterizers (SwiftShader, llvmpipe, WARP)
 * so rendering cost (pixel ratio, AA, shadows, transmission, frame pacing) scales gracefully
 * without altering scene geometry, layout, or UI.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createStudioRenderer(
  container: HTMLElement,
  isSoftwareGl: boolean,
  alpha = false
): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth || 800, container.clientHeight || 500);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  return renderer;
}

export function applyRoomEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();
  return envTex;
}

/**
 * Software-WebGL frame pacer: waits for the GPU fence to signal completion
 * and pauses 80 ms before scheduling the next tick so software rasterization
 * never starves the main thread.
 */
export function createFenceScheduler(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean
) {
  let frameId = 0;
  let timerId = 0;
  let disposed = false;

  function cancel() {
    disposed = true;
    if (frameId) cancelAnimationFrame(frameId);
    if (timerId) window.clearTimeout(timerId);
    frameId = 0;
    timerId = 0;
  }

  function scheduleNext(cb: () => void) {
    if (disposed) return;
    if (!isSoftwareGl) {
      frameId = requestAnimationFrame(cb);
      return;
    }
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== "function") {
      timerId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (status === gl.UNSIGNALED) {
        timerId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        timerId = window.setTimeout(cb, 80);
      }
    };
    timerId = window.setTimeout(poll, 5);
  }

  return { scheduleNext, cancel };
}

/**
 * Soft radial contact shadow canvas texture so hero objects sit flush and grounded.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.06,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  grad.addColorStop(0.5, "rgba(0, 0, 0, 0.28)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Engraved concentric brass compass / harmonic dial texture for the architectural plinth.
 */
export function createPlinthDialTexture(
  renderer: THREE.WebGLRenderer,
  darkMode: boolean
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = darkMode ? "#0a161a" : "#e7e1d6";
  ctx.fillRect(0, 0, size, size);

  // Subtle radial brushed gradient
  const rg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  if (darkMode) {
    rg.addColorStop(0, "rgba(240, 163, 82, 0.14)");
    rg.addColorStop(0.45, "rgba(22, 54, 58, 0.25)");
    rg.addColorStop(1, "rgba(6, 14, 17, 0.95)");
  } else {
    rg.addColorStop(0, "rgba(181, 90, 25, 0.11)");
    rg.addColorStop(0.5, "rgba(245, 240, 232, 0.7)");
    rg.addColorStop(1, "rgba(210, 203, 190, 0.95)");
  }
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, size, size);

  const lineColor = darkMode ? "rgba(240, 163, 82, 0.34)" : "rgba(18, 88, 82, 0.32)";
  const fineColor = darkMode ? "rgba(99, 199, 180, 0.20)" : "rgba(15, 31, 34, 0.16)";

  // Concentric harmonic circles
  const radii = [120, 210, 295, 382, 435, 472];
  radii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? lineColor : fineColor;
    ctx.lineWidth = idx === 4 ? 2.5 : 1.3;
    ctx.stroke();
  });

  // 72 compass ticks
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const r0 = isMajor ? 412 : 424;
    const r1 = 438;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0);
    ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.strokeStyle = isMajor ? lineColor : fineColor;
    ctx.lineWidth = isMajor ? 2.4 : 1.1;
    ctx.stroke();
  }

  // Cardinal crosshair hairlines
  ctx.strokeStyle = fineColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 460, cy);
  ctx.lineTo(cx + 460, cy);
  ctx.moveTo(cx, cy - 460);
  ctx.lineTo(cx, cy + 460);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

/**
 * High-resolution procedural vinyl record micro-groove texture with anisotropic sheen.
 */
export function createVinylGroovesTexture(
  renderer: THREE.WebGLRenderer
): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = "#0e1012";
  ctx.fillRect(0, 0, size, size);

  // Specular bow-tie sheen across grooves
  for (let i = 0; i < 4; i++) {
    const baseAngle = i * (Math.PI / 2) + 0.35;
    const grad = ctx.createLinearGradient(
      cx + Math.cos(baseAngle) * 180,
      cy + Math.sin(baseAngle) * 180,
      cx - Math.cos(baseAngle) * 180,
      cy - Math.sin(baseAngle) * 180
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 0)");
    grad.addColorStop(0.5, i % 2 === 0 ? "rgba(240, 180, 110, 0.08)" : "rgba(120, 210, 195, 0.06)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // Concentric fine grooves
  for (let r = 178; r < 498; r += 2.6) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    const alpha = 0.06 + (Math.sin(r * 0.45) * 0.5 + 0.5) * 0.1;
    ctx.strokeStyle = `rgba(210, 222, 226, ${alpha.toFixed(3)})`;
    ctx.lineWidth = r % 24 < 3 ? 1.4 : 0.7;
    ctx.stroke();
  }

  // Track gap bands (5 tracks per side)
  [240, 305, 370, 435].forEach((gapR) => {
    ctx.beginPath();
    ctx.arc(cx, cy, gapR, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(4, 6, 8, 0.85)";
    ctx.lineWidth = 4;
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

let sharedAudioCtx: AudioContext | null = null;

/**
 * Procedural soft electric-piano harmonic chord chime (zero external audio files).
 */
export function playHarmonicChime(rootFreq = 261.63) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    const now = sharedAudioCtx.currentTime;
    const ratios = [1, 1.25, 1.5, 1.875]; // Maj7 warm voicing
    ratios.forEach((ratio, idx) => {
      const osc = sharedAudioCtx!.createOscillator();
      const gain = sharedAudioCtx!.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(rootFreq * ratio, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032 / (idx + 1), now + 0.04 + idx * 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
      osc.connect(gain);
      gain.connect(sharedAudioCtx!.destination);
      osc.start(now + idx * 0.02);
      osc.stop(now + 1.45);
    });
  } catch {
    // AudioContext blocked or unavailable — silently continue
  }
}

export function disposeSceneResources(scene: THREE.Scene) {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh || obj instanceof THREE.Line) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        for (const value of Object.values(m)) {
          if (value instanceof THREE.Texture) value.dispose();
        }
        m.dispose();
      });
    }
  });
  if (scene.environment instanceof THREE.Texture) {
    scene.environment.dispose();
  }
}
