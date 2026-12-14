import { useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Pt2 {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface FaceQuad {
  pts: [Pt2, Pt2, Pt2, Pt2];
  avgZ: number;
  fill: string;
  stroke: string;
  lineWidth: number;
}

const BOX_FACES: [number, number, number, number][] = [
  [0, 1, 2, 3], // bottom
  [4, 5, 6, 7], // top
  [0, 1, 5, 4], // front
  [2, 3, 7, 6], // back
  [1, 2, 6, 5], // right
  [3, 0, 4, 7], // left
];

function rotatePoint(
  p: Vec3,
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number,
  cosZ: number,
  sinZ: number,
): Vec3 {
  // Yaw (Y)
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;
  const y1 = p.y;

  // Pitch (X)
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;
  const x2 = x1;

  // Roll (Z)
  const x3 = x2 * cosZ - y2 * sinZ;
  const y3 = x2 * sinZ + y2 * cosZ;
  return { x: x3, y: y3, z: z2 };
}

function rotateLocalY(p: Vec3, pivotX: number, pivotZ: number, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const dx = p.x - pivotX;
  const dz = p.z - pivotZ;
  return {
    x: pivotX + dx * c + dz * s,
    y: p.y,
    z: pivotZ - dx * s + dz * c,
  };
}

/**
 * Multi-wave smooth explosion envelope across normalized page scroll [0..1].
 * Alternates cleanly between exploded 3D internal inspection in open spaces
 * and magnetically locked precision docking.
 */
function computeExplodeEnvelope(progress: number): number {
  const wave = 0.5 - 0.5 * Math.cos(progress * Math.PI * 5.5 + 0.65);
  return Math.max(0, Math.min(1, Math.pow(wave, 0.88)));
}

export function ScrollWorkstationRig() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { lang } = useLanguage();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx || typeof ctx.clearRect !== 'function') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    let targetProgress = getScrollProgress();
    let smoothProgress = targetProgress;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onScroll = () => {
      targetProgress = getScrollProgress();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const pal = isDark
      ? {
          neoStroke: 'rgba(0, 229, 153, 0.82)',
          neoBright: '#00ffb2',
          neoFill: 'rgba(0, 229, 153, 0.13)',
          neoGlass: 'rgba(0, 229, 153, 0.20)',
          cyanStroke: 'rgba(34, 211, 238, 0.78)',
          cyanFill: 'rgba(34, 211, 238, 0.12)',
          indigoStroke: 'rgba(129, 140, 248, 0.76)',
          indigoFill: 'rgba(129, 140, 248, 0.13)',
          chassisFill: 'rgba(8, 15, 28, 0.72)',
          chassisStroke: 'rgba(148, 163, 184, 0.44)',
          screenFill: 'rgba(5, 11, 22, 0.84)',
          guideRail: 'rgba(0, 229, 153, 0.36)',
          haloInner: 'rgba(0, 229, 153, 0.16)',
          haloOuter: 'rgba(34, 211, 238, 0.08)',
        }
      : {
          neoStroke: 'rgba(0, 158, 104, 0.76)',
          neoBright: '#008f5d',
          neoFill: 'rgba(0, 163, 108, 0.11)',
          neoGlass: 'rgba(0, 163, 108, 0.17)',
          cyanStroke: 'rgba(2, 132, 199, 0.72)',
          cyanFill: 'rgba(2, 132, 199, 0.10)',
          indigoStroke: 'rgba(79, 70, 229, 0.68)',
          indigoFill: 'rgba(79, 70, 229, 0.10)',
          chassisFill: 'rgba(235, 242, 250, 0.76)',
          chassisStroke: 'rgba(71, 85, 105, 0.40)',
          screenFill: 'rgba(241, 246, 252, 0.86)',
          guideRail: 'rgba(0, 158, 104, 0.32)',
          haloInner: 'rgba(0, 163, 108, 0.12)',
          haloOuter: 'rgba(2, 132, 199, 0.06)',
        };

    const render = (timeMs: number) => {
      const t = timeMs * 0.001;
      smoothProgress += (targetProgress - smoothProgress) * (reducedMotion ? 1 : 0.085);

      ctx.clearRect(0, 0, width, height);

      const explode = reducedMotion ? 0.18 : computeExplodeEnvelope(smoothProgress);

      // Glide gracefully between right & left open margins while passing softly beneath glass cards
      const marginBias = width < 768 ? 0.12 : 0.23;
      const centerX =
        width * 0.5 +
        (reducedMotion
          ? width * 0.18
          : Math.cos(smoothProgress * Math.PI * 2.2) * width * marginBias);
      const centerY =
        height * 0.54 +
        (reducedMotion ? 0 : Math.sin(smoothProgress * Math.PI * 3.0) * height * 0.045);

      const unitScale = Math.min(width, height) < 640 ? 0.72 : width < 1100 ? 0.96 : 1.16;
      const fov = 780;

      // True 3D camera rotation angles driven by scroll + subtle idle breathing
      const rotY = reducedMotion
        ? -0.46
        : -0.52 + Math.sin(smoothProgress * Math.PI * 2.4) * 0.62 + Math.sin(t * 0.35) * 0.05;
      const rotX = reducedMotion
        ? 0.34
        : 0.32 + explode * 0.16 + Math.cos(t * 0.28) * 0.025;
      const rotZ = reducedMotion ? 0 : Math.sin(smoothProgress * Math.PI * 2) * 0.045;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      const project = (raw: Vec3): Pt2 => {
        const p = {
          x: raw.x * unitScale,
          y: raw.y * unitScale,
          z: raw.z * unitScale,
        };
        const r = rotatePoint(p, cosY, sinY, cosX, sinX, cosZ, sinZ);
        const perspective = fov / Math.max(160, fov + r.z);
        return {
          x: centerX + r.x * perspective,
          y: centerY - r.y * perspective,
          z: r.z,
          scale: perspective,
        };
      };

      // Volumetric Neo-Emerald & Cyber-Cyan Atmospheric Backlight Halo
      const haloRadius = (235 + explode * 55) * unitScale;
      const halo = ctx.createRadialGradient(
        centerX,
        centerY - 20 * unitScale,
        12,
        centerX,
        centerY - 20 * unitScale,
        haloRadius,
      );
      halo.addColorStop(0, pal.haloInner);
      halo.addColorStop(0.52, pal.haloOuter);
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(centerX, centerY - 20 * unitScale, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      const faces: FaceQuad[] = [];

      const pushBox = (
        cx: number,
        cy: number,
        cz: number,
        w: number,
        h: number,
        d: number,
        fill: string,
        stroke: string,
        lineWidth = 1.15,
        localYaw = 0,
        pivotX = cx,
        pivotZ = cz,
      ) => {
        const hw = w * 0.5;
        const hh = h * 0.5;
        const hd = d * 0.5;
        const rawCorners: Vec3[] = [
          { x: cx - hw, y: cy - hh, z: cz - hd },
          { x: cx + hw, y: cy - hh, z: cz - hd },
          { x: cx + hw, y: cy - hh, z: cz + hd },
          { x: cx - hw, y: cy - hh, z: cz + hd },
          { x: cx - hw, y: cy + hh, z: cz - hd },
          { x: cx + hw, y: cy + hh, z: cz - hd },
          { x: cx + hw, y: cy + hh, z: cz + hd },
          { x: cx - hw, y: cy + hh, z: cz + hd },
        ];

        const projected = rawCorners.map((pt) =>
          project(localYaw !== 0 ? rotateLocalY(pt, pivotX, pivotZ, localYaw) : pt),
        );

        for (let i = 0; i < BOX_FACES.length; i += 1) {
          const [a, b, c, e] = BOX_FACES[i];
          const p0 = projected[a];
          const p1 = projected[b];
          const p2 = projected[c];
          const p3 = projected[e];
          faces.push({
            pts: [p0, p1, p2, p3],
            avgZ: (p0.z + p1.z + p2.z + p3.z) * 0.25,
            fill,
            stroke,
            lineWidth,
          });
        }
      };

      // =========================================================================
      // 1. OPEN-FRAME CYBER-ARCHITECT BASE UNIBODY & UNDERGLOW RAILS
      // =========================================================================
      const baseDropY = -36 - explode * 58;
      pushBox(0, baseDropY, 18, 250, 14, 155, pal.chassisFill, pal.chassisStroke, 1.3);
      // Left & Right Chamfered Neo-Emerald Light-Pipe Rails on Base
      pushBox(-122, baseDropY + 2, 18, 6, 8, 146, pal.neoGlass, pal.neoStroke, 1.2);
      pushBox(122, baseDropY + 2, 18, 6, 8, 146, pal.neoGlass, pal.neoStroke, 1.2);

      // =========================================================================
      // 2. MULTI-LAYER HIGH-DENSITY MOTHERBOARD PCB
      // =========================================================================
      const pcbY = -20 - explode * 14;
      pushBox(0, pcbY, 16, 218, 5, 130, pal.neoFill, pal.neoStroke, 1.35);

      // =========================================================================
      // 3. QUANTUM-SILICON CPU REACTOR CORE & FINNED CRYO-TOWER
      // =========================================================================
      const cpuY = pcbY + 12 + explode * 44;
      pushBox(-12, cpuY, 8, 44, 10, 44, pal.neoGlass, pal.neoStroke, 1.5);
      pushBox(-12, cpuY + 8 + explode * 14, 8, 26, 6, 26, pal.cyanFill, pal.cyanStroke, 1.3);

      // =========================================================================
      // 4. 4x STAGGERED DDR5 NEO-BLADE RAM STICKS (harmonic wave ejection!)
      // =========================================================================
      for (let i = 0; i < 4; i += 1) {
        const waveLift = explode * (26 + i * 11);
        const rx = 34 + i * 11;
        pushBox(
          rx,
          pcbY + 14 + waveLift,
          6,
          5,
          22,
          56,
          i % 2 === 0 ? pal.neoGlass : pal.cyanFill,
          i % 2 === 0 ? pal.neoStroke : pal.cyanStroke,
          1.15,
        );
      }

      // =========================================================================
      // 5. TRIPLE-FAN TENSOR / COMPUTE GPU ACCELERATOR BRICK
      // =========================================================================
      const gpuX = -46 - explode * 52;
      const gpuY = pcbY + 18 + explode * 24;
      const gpuZ = 44 + explode * 36;
      pushBox(gpuX, gpuY, gpuZ, 108, 18, 44, pal.indigoFill, pal.indigoStroke, 1.4);

      // =========================================================================
      // 6. 3D SCULPTED MECHANICAL KEYBOARD MATRIX (32 keycaps ripple in 3D!)
      // =========================================================================
      const deckY = -6 + explode * 28;
      pushBox(0, deckY, 44, 216, 6, 86, pal.chassisFill, pal.cyanStroke, 1.15);

      const rows = 4;
      const cols = 8;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const kx = -82 + c * 23.5;
          const kz = 14 + r * 16.5;
          const ripple =
            Math.sin(c * 0.75 + r * 0.9 + t * 3.2) * (explode * 9) + explode * 18;
          const isAccent = (r === 0 && c === 0) || (r === 3 && c === 7) || (r === 3 && c === 3);
          pushBox(
            kx,
            deckY + 6 + ripple,
            kz,
            17,
            5,
            11.5,
            isAccent ? pal.neoGlass : pal.cyanFill,
            isAccent ? pal.neoStroke : pal.chassisStroke,
            0.9,
          );
        }
      }

      // =========================================================================
      // 7. TRIPLE-MONITOR PANORAMIC CYBER-ARCHITECT COMMAND ARRAY
      //    Center 21:9 Ultrawide + Left Portrait Code Wing + Right SOC Radar Wing
      // =========================================================================
      const monY = 66 + explode * 48;
      const monZ = -56 - explode * 46;

      // Dual Articulated Hydraulic Monitor Arms
      pushBox(-42, 18 + explode * 14, -48 - explode * 22, 10, 68, 10, pal.chassisFill, pal.chassisStroke, 1.1);
      pushBox(42, 18 + explode * 14, -48 - explode * 22, 10, 68, 10, pal.chassisFill, pal.chassisStroke, 1.1);

      // Center 21:9 Ultrawide Primary Command Monitor
      pushBox(0, monY, monZ, 216, 108, 8, pal.screenFill, pal.neoStroke, 1.6);

      // Floating 3D Holographic AR Projection Layer in front of Center Monitor!
      const holoZ = monZ + 18 + explode * 38;
      pushBox(0, monY, holoZ, 196, 90, 2, pal.neoFill, pal.cyanStroke, 1.25);

      // Left Angled Portrait Code Wing Monitor (+32° inward yaw)
      const wingSpreadX = 156 + explode * 58;
      const wingZ = monZ + 36 + explode * 18;
      const leftYaw = 0.54 + explode * 0.18;
      pushBox(
        -wingSpreadX,
        monY - 2,
        wingZ,
        78,
        122,
        7,
        pal.screenFill,
        pal.cyanStroke,
        1.4,
        leftYaw,
      );

      // Right Angled SOC / Vector Telemetry Wing Monitor (-32° inward yaw)
      const rightYaw = -0.54 - explode * 0.18;
      pushBox(
        wingSpreadX,
        monY - 2,
        wingZ,
        78,
        122,
        7,
        pal.screenFill,
        pal.indigoStroke,
        1.4,
        rightYaw,
      );

      // =========================================================================
      // 8. ORBITING MODULAR DOCKER & QDRANT VECTOR SATELLITE PODS
      // =========================================================================
      const podX = 188 + explode * 64;
      const podY = -4 + explode * 26;
      for (let stackIdx = -1; stackIdx <= 1; stackIdx += 1) {
        const bladeY = podY + stackIdx * (18 + explode * 15);
        pushBox(
          podX,
          bladeY,
          24,
          52,
          10,
          52,
          stackIdx === 0 ? pal.neoGlass : pal.cyanFill,
          stackIdx === 0 ? pal.neoStroke : pal.cyanStroke,
          1.25,
          t * 0.45 * (reducedMotion ? 0 : 1),
        );
      }

      // =========================================================================
      // PAINTER'S DEPTH SORT (back-to-front in 3D camera space)
      // =========================================================================
      faces.sort((a, b) => b.avgZ - a.avgZ);

      for (let i = 0; i < faces.length; i += 1) {
        const f = faces[i];
        ctx.beginPath();
        ctx.moveTo(f.pts[0].x, f.pts[0].y);
        ctx.lineTo(f.pts[1].x, f.pts[1].y);
        ctx.lineTo(f.pts[2].x, f.pts[2].y);
        ctx.lineTo(f.pts[3].x, f.pts[3].y);
        ctx.closePath();
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = f.lineWidth;
        ctx.stroke();
      }

      // =========================================================================
      // 9. VOLUMETRIC OVERLAYS: 3D GYRO RINGS, SPINNING GPU ROTORS, HOLOGRAM UI
      //    & FIBER-OPTIC DATA PHOTONS
      // =========================================================================

      // A) 3D Laser CAD Alignment Rails when exploding
      if (explode > 0.08) {
        ctx.save();
        ctx.strokeStyle = pal.guideRail;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 5]);
        const railPairs: [Vec3, Vec3][] = [
          [{ x: -105, y: baseDropY, z: -42 }, { x: -105, y: deckY, z: -42 }],
          [{ x: 105, y: baseDropY, z: -42 }, { x: 105, y: deckY, z: -42 }],
          [{ x: -105, y: baseDropY, z: 78 }, { x: -105, y: deckY, z: 78 }],
          [{ x: 105, y: baseDropY, z: 78 }, { x: 105, y: deckY, z: 78 }],
          [{ x: -12, y: pcbY, z: 8 }, { x: -12, y: cpuY + 20, z: 8 }],
          [{ x: 0, y: monY, z: monZ }, { x: 0, y: monY, z: holoZ }],
        ];
        for (const [a, b] of railPairs) {
          const pa = project(a);
          const pb = project(b);
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // B) Dual 3D Gyroscopic Energy Rings orbiting the Levitating Quantum CPU Core
      for (let ring = 0; ring < 2; ring += 1) {
        const radius = ring === 0 ? 34 + explode * 12 : 48 + explode * 18;
        const tilt = (ring === 0 ? 1 : -1) * (0.48 + t * (reducedMotion ? 0 : 1.3));
        ctx.beginPath();
        const segs = 28;
        for (let s = 0; s <= segs; s += 1) {
          const ang = (s / segs) * Math.PI * 2;
          const rx = Math.cos(ang) * radius;
          const rz = Math.sin(ang) * radius * Math.cos(tilt);
          const ry = Math.sin(ang) * radius * Math.sin(tilt);
          const pt = project({ x: -12 + rx, y: cpuY + 6 + ry, z: 8 + rz });
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = ring === 0 ? pal.neoStroke : pal.cyanStroke;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // C) 3 Spinning 3D Turbine Fans on the Tensor GPU Brick
      for (let fIdx = -1; fIdx <= 1; fIdx += 1) {
        const fx = gpuX + fIdx * 32;
        const fy = gpuY;
        const fz = gpuZ - 23;
        const hub = project({ x: fx, y: fy, z: fz });
        for (let blade = 0; blade < 4; blade += 1) {
          const ang = (reducedMotion ? 0 : t * 5.5) + (blade * Math.PI) / 2;
          const tip = project({
            x: fx + Math.cos(ang) * 11,
            y: fy + Math.sin(ang) * 11,
            z: fz,
          });
          ctx.beginPath();
          ctx.moveTo(hub.x, hub.y);
          ctx.lineTo(tip.x, tip.y);
          ctx.strokeStyle = pal.cyanStroke;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      // D) Live 3D Holographic Topology & Code Telemetry inside the Center AR Screen
      const holoNodes: Vec3[] = [
        { x: -66, y: monY + 14, z: holoZ + 2 },
        { x: -22, y: monY - 12, z: holoZ + 2 },
        { x: 24, y: monY + 16, z: holoZ + 2 },
        { x: 68, y: monY - 8, z: holoZ + 2 },
      ];
      const pNodes = holoNodes.map(project);
      ctx.beginPath();
      for (let i = 0; i < pNodes.length; i += 1) {
        if (i === 0) ctx.moveTo(pNodes[i].x, pNodes[i].y);
        else ctx.lineTo(pNodes[i].x, pNodes[i].y);
      }
      ctx.strokeStyle = pal.neoStroke;
      ctx.lineWidth = 1.7;
      ctx.stroke();

      for (let i = 0; i < pNodes.length; i += 1) {
        ctx.beginPath();
        ctx.arc(pNodes[i].x, pNodes[i].y, 3.8 * pNodes[i].scale, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? pal.neoBright : pal.cyanStroke;
        ctx.fill();
      }

      // 3D Projected Code Lines on Left Portrait Monitor
      for (let line = 0; line < 7; line += 1) {
        const ly = monY + 38 - line * 13;
        const len = 22 + ((line * 17) % 30);
        const startLocal = rotateLocalY(
          { x: -wingSpreadX - 26, y: ly, z: wingZ + 5 },
          -wingSpreadX,
          wingZ,
          leftYaw,
        );
        const endLocal = rotateLocalY(
          { x: -wingSpreadX - 26 + len, y: ly, z: wingZ + 5 },
          -wingSpreadX,
          wingZ,
          leftYaw,
        );
        const ps = project(startLocal);
        const pe = project(endLocal);
        ctx.beginPath();
        ctx.moveTo(ps.x, ps.y);
        ctx.lineTo(pe.x, pe.y);
        ctx.strokeStyle = line % 2 === 0 ? pal.neoStroke : pal.cyanStroke;
        ctx.lineWidth = 2.1;
        ctx.stroke();
      }

      // 3D Projected Radar Ring & Sweep on Right SOC Wing Monitor
      const radarCenter = rotateLocalY(
        { x: wingSpreadX, y: monY + 6, z: wingZ + 5 },
        wingSpreadX,
        wingZ,
        rightYaw,
      );
      const pRadar = project(radarCenter);
      ctx.beginPath();
      ctx.arc(pRadar.x, pRadar.y, 20 * pRadar.scale, 0, Math.PI * 2);
      ctx.strokeStyle = pal.neoStroke;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      const sweepAng = reducedMotion ? 0.8 : t * 2.6;
      const sweepTip = project(
        rotateLocalY(
          {
            x: wingSpreadX + Math.cos(sweepAng) * 20,
            y: monY + 6 + Math.sin(sweepAng) * 20,
            z: wingZ + 5,
          },
          wingSpreadX,
          wingZ,
          rightYaw,
        ),
      );
      ctx.beginPath();
      ctx.moveTo(pRadar.x, pRadar.y);
      ctx.lineTo(sweepTip.x, sweepTip.y);
      ctx.strokeStyle = pal.neoBright;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // E) 3D Fiber-Optic Spline Conduit & Traveling Neo-Green Photon Packets to Server Pod
      const conduitPts: Pt2[] = [];
      const steps = 18;
      for (let s = 0; s <= steps; s += 1) {
        const u = s / steps;
        const cx = 108 + (podX - 108) * u;
        const cy = pcbY + Math.sin(u * Math.PI) * (28 + explode * 22) + (podY - pcbY) * u;
        const cz = 16 + Math.cos(u * Math.PI) * 14;
        conduitPts.push(project({ x: cx, y: cy, z: cz }));
      }
      ctx.beginPath();
      for (let s = 0; s < conduitPts.length; s += 1) {
        if (s === 0) ctx.moveTo(conduitPts[s].x, conduitPts[s].y);
        else ctx.lineTo(conduitPts[s].x, conduitPts[s].y);
      }
      ctx.strokeStyle = pal.cyanStroke;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (!reducedMotion) {
        const packetIdx = Math.floor(((t * 1.4) % 1) * steps);
        const pkt = conduitPts[packetIdx];
        if (pkt) {
          ctx.beginPath();
          ctx.arc(pkt.x, pkt.y, 4.2 * pkt.scale, 0, Math.PI * 2);
          ctx.fillStyle = pal.neoBright;
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-workstation-rig"
      className={`pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none ${
        theme === 'dark' ? 'opacity-[0.52]' : 'opacity-[0.38]'
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div className="font-mono fixed right-5 bottom-4 hidden items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/65 px-3 py-1 text-[10px] tracking-wider text-[var(--fg-muted)] backdrop-blur-xs lg:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shadow-[0_0_8px_var(--accent-primary)]" />
        <span>
          {lang === 'en'
            ? '3D NEO COMMAND RIG · SCROLL ENGINE'
            : 'ESTACIÓN 3D NEO · MOTOR AL SCROLL'}
        </span>
      </div>
    </div>
  );
}
