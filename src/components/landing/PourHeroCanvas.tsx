import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Toggle to `true` once studio WebP frames
 * (`/frames/pour-001.webp` .. `/frames/pour-120.webp`) are placed in `public/frames/`.
 */
export const USE_IMAGE_SEQUENCE = false;
export const FRAME_COUNT = 120;

export function getFrameUrl(index: number): string {
  const num = String(Math.min(FRAME_COUNT, Math.max(1, index + 1))).padStart(
    3,
    '0'
  );
  return `/frames/pour-${num}.webp`;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothRange(val: number, start: number, end: number): number {
  const t = clamp01((val - start) / (end - start));
  return t * t * (3 - 2 * t);
}

function easeOutBounceSoft(t: number): number {
  if (t >= 1) return 1;
  if (t < 0.78) {
    const k = t / 0.78;
    return k * k;
  }
  const rem = (t - 0.78) / 0.22;
  return 1 - Math.sin(rem * Math.PI) * 0.06;
}

interface ToppingSpec {
  kind: 'hazelnut' | 'pistachio' | 'salt';
  relX: number;
  relY: number;
  rot: number;
  size: number;
  startP: number;
  duration: number;
}

const TOPPINGS: ToppingSpec[] = [
  { kind: 'hazelnut', relX: -0.28, relY: -0.18, rot: 0.4, size: 13.5, startP: 0.78, duration: 0.11 },
  { kind: 'hazelnut', relX: 0.18, relY: -0.22, rot: -0.5, size: 12.5, startP: 0.79, duration: 0.11 },
  { kind: 'hazelnut', relX: -0.05, relY: 0.08, rot: 0.9, size: 14.5, startP: 0.8, duration: 0.11 },
  { kind: 'hazelnut', relX: 0.3, relY: 0.16, rot: -0.2, size: 12.5, startP: 0.81, duration: 0.11 },
  { kind: 'hazelnut', relX: -0.34, relY: 0.2, rot: 1.2, size: 11.5, startP: 0.82, duration: 0.1 },
  { kind: 'hazelnut', relX: 0.08, relY: -0.34, rot: 0.2, size: 12.5, startP: 0.83, duration: 0.1 },
  { kind: 'pistachio', relX: -0.16, relY: -0.3, rot: 0.7, size: 9.5, startP: 0.79, duration: 0.1 },
  { kind: 'pistachio', relX: 0.25, relY: -0.06, rot: -0.8, size: 10.5, startP: 0.8, duration: 0.1 },
  { kind: 'pistachio', relX: -0.22, relY: 0.05, rot: 0.3, size: 9.5, startP: 0.81, duration: 0.1 },
  { kind: 'pistachio', relX: 0.11, relY: 0.25, rot: 1.1, size: 10.5, startP: 0.82, duration: 0.1 },
  { kind: 'pistachio', relX: -0.1, relY: 0.31, rot: -0.4, size: 9, startP: 0.83, duration: 0.1 },
  { kind: 'pistachio', relX: 0.34, relY: -0.18, rot: 0.5, size: 8.5, startP: 0.84, duration: 0.09 },
  { kind: 'pistachio', relX: -0.36, relY: -0.05, rot: -1.1, size: 9, startP: 0.85, duration: 0.09 },
  { kind: 'salt', relX: -0.12, relY: -0.1, rot: 0.2, size: 6.2, startP: 0.82, duration: 0.09 },
  { kind: 'salt', relX: 0.02, relY: 0.19, rot: 0.8, size: 5.8, startP: 0.83, duration: 0.09 },
  { kind: 'salt', relX: 0.22, relY: 0.08, rot: -0.3, size: 6.2, startP: 0.84, duration: 0.09 },
  { kind: 'salt', relX: -0.26, relY: 0.26, rot: 0.5, size: 5.8, startP: 0.85, duration: 0.09 },
  { kind: 'salt', relX: 0.06, relY: -0.17, rot: -0.7, size: 5.4, startP: 0.86, duration: 0.08 },
];

// Ambient roasted cocoa nibs & caramel gold motes gently suspended in space
const AMBIENT_NIBS = [
  { rx: -0.44, ry: -0.34, size: 4.5, speed: 0.9, gold: false },
  { rx: 0.42, ry: -0.28, size: 3.5, speed: 1.2, gold: true },
  { rx: -0.38, ry: 0.28, size: 3.2, speed: 0.75, gold: true },
  { rx: 0.46, ry: 0.22, size: 5, speed: 1.05, gold: false },
  { rx: 0.18, ry: -0.42, size: 3.8, speed: 0.85, gold: false },
  { rx: -0.2, ry: -0.38, size: 3.0, speed: 1.35, gold: true },
];

interface PourHeroCanvasProps {
  progressRef: React.MutableRefObject<number>;
}

export const PourHeroCanvas: React.FC<PourHeroCanvasProps> = ({
  progressRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });
  const smoothProgressRef = useRef(0);
  const framesCacheRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    if (!USE_IMAGE_SEQUENCE) return;
    const loaded: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      loaded.push(img);
    }
    framesCacheRef.current = loaded;
  }, []);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(300, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const drawIsometricQuad = (
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number]
    ) => {
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p3[0], p3[1]);
      ctx.closePath();
    };

    const tick = (time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs / 1000, 0.05);
      const dampAmt = 1 - Math.exp(-10 * dt);

      smoothProgressRef.current +=
        (progressRef.current - smoothProgressRef.current) * dampAmt;
      const p = smoothProgressRef.current;

      const ptr = pointerRef.current;
      ptr.x += (ptr.targetX - ptr.x) * (1 - Math.exp(-6 * dt));
      ptr.y += (ptr.targetY - ptr.y) * (1 - Math.exp(-6 * dt));

      const w = host.clientWidth;
      const h = host.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (USE_IMAGE_SEQUENCE && framesCacheRef.current.length > 0) {
        const idx = Math.min(FRAME_COUNT - 1, Math.floor(p * (FRAME_COUNT - 1)));
        const img = framesCacheRef.current[idx];
        if (img && img.complete && img.naturalWidth > 0) {
          const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
        }
        return;
      }

      const compact = w < 460;
      const scaleFactor = compact
        ? Math.min(w / 420, 0.86)
        : Math.min(w / 600, 1.12);
      const cx = w * 0.5 + ptr.x * 12;
      const hoverFloat =
        Math.sin(time * 1.9) * (1 - smoothRange(p, 0.82, 0.94)) * 5;
      const settleIntoBox = smoothRange(p, 0.84, 0.98) * 18;
      const cy = h * 0.56 + ptr.y * 7 + hoverFloat + settleIntoBox;

      const halfW = 152 * scaleFactor;
      const halfD = 84 * scaleFactor;
      const slabThickness = 34 * scaleFactor;

      // Warm Cocoa & Caramel Ambient Halo Glow behind Slab
      const haloGrad = ctx.createRadialGradient(
        cx,
        cy - 10 * scaleFactor,
        20 * scaleFactor,
        cx,
        cy,
        250 * scaleFactor
      );
      haloGrad.addColorStop(0, 'rgba(216, 146, 67, 0.28)');
      haloGrad.addColorStop(0.5, 'rgba(116, 56, 30, 0.16)');
      haloGrad.addColorStop(1, 'rgba(116, 56, 30, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 250 * scaleFactor, 0, Math.PI * 2);
      ctx.fill();

      // Suspended Roasted Cocoa Nib & Gold Dust Motes
      for (let i = 0; i < AMBIENT_NIBS.length; i++) {
        const nib = AMBIENT_NIBS[i];
        const nx = cx + nib.rx * w * 0.68 + ptr.x * (8 + i * 2);
        const ny =
          cy +
          nib.ry * h * 0.56 +
          Math.sin(time * nib.speed + i) * 7 +
          ptr.y * (5 + i);
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(time * 0.35 * (i % 2 === 0 ? 1 : -1) + i);
        ctx.fillStyle = nib.gold
          ? 'rgba(229, 180, 92, 0.55)'
          : 'rgba(68, 32, 19, 0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 0, nib.size, nib.size * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const T: [number, number] = [cx, cy - halfD];
      const R: [number, number] = [cx + halfW, cy];
      const B: [number, number] = [cx, cy + halfD];
      const L: [number, number] = [cx - halfW, cy];

      const Lb: [number, number] = [L[0], L[1] + slabThickness];
      const Bb: [number, number] = [B[0], B[1] + slabThickness];
      const Rb: [number, number] = [R[0], R[1] + slabThickness];

      const isoPoint = (u: number, v: number, liftY = 0): [number, number] => [
        cx + (u - v) * halfW,
        cy + (u + v) * halfD - liftY,
      ];

      // ---------------- STAGE 4 BACK: LUXURY GIFT BOX & PARCHMENT LINING ----------------
      const boxProgress = smoothRange(p, 0.77, 0.93);
      const boxOffsetY = (1 - boxProgress) * 280;
      const boxScale = scaleFactor * 1.18;

      if (boxProgress > 0.01) {
        ctx.save();
        ctx.globalAlpha = smoothRange(p, 0.77, 0.84);
        const bx = cx;
        const by = cy + 28 * scaleFactor + boxOffsetY;
        const bw = 188 * boxScale;
        const bd = 106 * boxScale;
        const bDepth = 58 * boxScale;

        const bT: [number, number] = [bx, by - bd];
        const bR: [number, number] = [bx + bw, by];
        const bB: [number, number] = [bx, by + bd];
        const bL: [number, number] = [bx - bw, by];

        const boxShadow = ctx.createRadialGradient(
          bx,
          by + bDepth + 30,
          20,
          bx,
          by + bDepth + 30,
          bw * 1.15
        );
        boxShadow.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
        boxShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = boxShadow;
        ctx.beginPath();
        ctx.ellipse(
          bx,
          by + bDepth + 30,
          bw * 1.12,
          bd * 0.78,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();

        drawIsometricQuad(
          bT,
          bR,
          [bR[0], bR[1] - 18 * boxScale],
          [bT[0], bT[1] - 18 * boxScale]
        );
        ctx.fillStyle = '#2A1710';
        ctx.fill();

        drawIsometricQuad(
          bL,
          bT,
          [bT[0], bT[1] - 18 * boxScale],
          [bL[0], bL[1] - 18 * boxScale]
        );
        ctx.fillStyle = '#20100B';
        ctx.fill();

        drawIsometricQuad(
          [bT[0], bT[1] + 6],
          [bR[0] - 12, bR[1]],
          [bB[0], bB[1] - 6],
          [bL[0] + 12, bL[1]]
        );
        const parchGrad = ctx.createLinearGradient(
          bL[0],
          bT[1],
          bR[0],
          bB[1]
        );
        parchGrad.addColorStop(0, '#F5E7D9');
        parchGrad.addColorStop(0.5, '#E8D2BC');
        parchGrad.addColorStop(1, '#DCBE9F');
        ctx.fillStyle = parchGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(130, 88, 52, 0.25)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bL[0] + 18, bL[1]);
        ctx.lineTo(bT[0] + 24, bT[1] + 22);
        ctx.moveTo(bR[0] - 18, bR[1]);
        ctx.lineTo(bT[0] - 24, bT[1] + 28);
        ctx.stroke();

        ctx.restore();
      }

      // ---------------- GROUND CONTACT SHADOW ----------------
      const shadowAlpha = 0.34 * (1 - boxProgress * 0.75);
      if (shadowAlpha > 0.01) {
        const shGrad = ctx.createRadialGradient(
          cx,
          cy + slabThickness + 34,
          15,
          cx,
          cy + slabThickness + 34,
          halfW * 1.18
        );
        shGrad.addColorStop(0, `rgba(28, 12, 6, ${shadowAlpha})`);
        shGrad.addColorStop(1, 'rgba(28, 12, 6, 0)');
        ctx.fillStyle = shGrad;
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy + slabThickness + 34,
          halfW * 1.12,
          halfD * 0.86,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // ---------------- STAGE 1: BARE ARTISANAL CHOCOLATE SLAB ----------------
      drawIsometricQuad(L, B, Bb, Lb);
      const leftSideGrad = ctx.createLinearGradient(
        L[0],
        L[1],
        B[0],
        Bb[1]
      );
      leftSideGrad.addColorStop(0, '#24110A');
      leftSideGrad.addColorStop(1, '#3B1C12');
      ctx.fillStyle = leftSideGrad;
      ctx.fill();

      drawIsometricQuad(B, R, Rb, Bb);
      const rightSideGrad = ctx.createLinearGradient(
        B[0],
        B[1],
        R[0],
        Rb[1]
      );
      rightSideGrad.addColorStop(0, '#4E2618');
      rightSideGrad.addColorStop(1, '#2D140C');
      ctx.fillStyle = rightSideGrad;
      ctx.fill();

      drawIsometricQuad(T, R, B, L);
      const topGrad = ctx.createLinearGradient(L[0], T[1], R[0], B[1]);
      topGrad.addColorStop(0, '#592C1C');
      topGrad.addColorStop(0.5, '#422014');
      topGrad.addColorStop(1, '#2D140B');
      ctx.fillStyle = topGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(229, 180, 92, 0.25)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Embossed 2x4 Artisanal Chocolate Squares with inner bevel & diamond stamp
      const cols = 4;
      const rows = 2;
      const pad = 0.05;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const u0 = -0.45 + (c / cols) * 0.9 + pad * 0.35;
          const u1 = -0.45 + ((c + 1) / cols) * 0.9 - pad * 0.35;
          const v0 = -0.45 + (r / rows) * 0.9 + pad * 0.45;
          const v1 = -0.45 + ((r + 1) / rows) * 0.9 - pad * 0.45;

          drawIsometricQuad(
            isoPoint(u0, v0, 3.5),
            isoPoint(u1, v0, 3.5),
            isoPoint(u1, v1, 3.5),
            isoPoint(u0, v1, 3.5)
          );
          ctx.fillStyle = '#5F3120';
          ctx.fill();
          ctx.strokeStyle = 'rgba(22, 9, 5, 0.72)';
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Subtle cacao-pod diamond stamp inside each square
          const uc = (u0 + u1) * 0.5;
          const vc = (v0 + v1) * 0.5;
          drawIsometricQuad(
            isoPoint(uc - 0.03, vc - 0.05, 4),
            isoPoint(uc + 0.03, vc - 0.05, 4),
            isoPoint(uc + 0.03, vc + 0.05, 4),
            isoPoint(uc - 0.03, vc + 0.05, 4)
          );
          ctx.strokeStyle = 'rgba(229, 180, 92, 0.22)';
          ctx.lineWidth = 0.9;
          ctx.stroke();

          ctx.beginPath();
          const s0 = isoPoint(u0, v1, 3.5);
          const s1 = isoPoint(u0, v0, 3.5);
          const s2 = isoPoint(u1, v0, 3.5);
          ctx.moveTo(s0[0], s0[1]);
          ctx.lineTo(s1[0], s1[1]);
          ctx.lineTo(s2[0], s2[1]);
          ctx.strokeStyle = 'rgba(242, 212, 178, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // ---------------- STAGE 2: MOLTEN GANACHE COAT & DRIPS ----------------
      const poolSpread = smoothRange(p, 0.28, 0.54);
      if (poolSpread > 0.01) {
        ctx.save();
        const poolRadX = halfW * (0.3 + poolSpread * 0.72);
        const poolRadY = halfD * (0.3 + poolSpread * 0.74);
        const poolCenterY = cy - 4 * scaleFactor;

        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.12) {
          const wobble =
            1 +
            0.065 * Math.sin(a * 5 + poolSpread * 3.2) +
            0.045 * Math.cos(a * 3);
          const px = cx + Math.cos(a) * poolRadX * wobble;
          const py = poolCenterY + Math.sin(a) * poolRadY * wobble;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        const ganGrad = ctx.createRadialGradient(
          cx - 24 * scaleFactor,
          poolCenterY - 12 * scaleFactor,
          10,
          cx,
          poolCenterY,
          poolRadX * 1.05
        );
        ganGrad.addColorStop(0, '#85452D');
        ganGrad.addColorStop(0.5, '#592818');
        ganGrad.addColorStop(1, '#31140B');
        ctx.fillStyle = ganGrad;
        ctx.fill();

        const dripAmt = smoothRange(poolSpread, 0.55, 1);
        if (dripAmt > 0.02) {
          const dripPositions = [-0.52, -0.22, 0.08, 0.34, 0.58];
          for (let i = 0; i < dripPositions.length; i++) {
            const dx = cx + dripPositions[i] * halfW * 0.66;
            const dy = cy + halfD * 0.58;
            const dropH = (13 + (i % 2) * 12) * dripAmt * scaleFactor;
            ctx.fillStyle = '#431D11';
            ctx.beginPath();
            ctx.moveTo(dx - 8.5 * scaleFactor, dy);
            ctx.quadraticCurveTo(
              dx - 9.5 * scaleFactor,
              dy + dropH,
              dx,
              dy + dropH
            );
            ctx.quadraticCurveTo(
              dx + 9.5 * scaleFactor,
              dy + dropH,
              dx + 8.5 * scaleFactor,
              dy
            );
            ctx.closePath();
            ctx.fill();
          }
        }

        // Mirror-gloss ganache crescent highlight
        ctx.beginPath();
        ctx.ellipse(
          cx - 32 * scaleFactor,
          poolCenterY - 16 * scaleFactor,
          poolRadX * 0.44,
          poolRadY * 0.2,
          -0.25,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255, 240, 224, ${0.22 * poolSpread})`;
        ctx.fill();
        ctx.restore();
      }

      // Glossy Molten Chocolate Ribbon Pouring Vertically from Top Edge (0.24 -> 0.55)
      const ganStreamEnter = smoothRange(p, 0.24, 0.34);
      const ganStreamExit = smoothRange(p, 0.47, 0.56);
      if (ganStreamEnter > 0.01 && ganStreamExit < 0.99) {
        const streamTopY = ganStreamExit * (cy - 10);
        const streamBottomY = ganStreamEnter * (cy - 6);
        const streamWidth =
          (25 + Math.sin(p * 18) * 3.5) *
          (1 - ganStreamExit * 0.85) *
          scaleFactor;

        if (streamBottomY > streamTopY + 4 && streamWidth > 0.8) {
          ctx.save();
          const streamGrad = ctx.createLinearGradient(
            cx - streamWidth,
            0,
            cx + streamWidth,
            0
          );
          streamGrad.addColorStop(0, '#2F140C');
          streamGrad.addColorStop(0.38, '#87462E');
          streamGrad.addColorStop(0.66, '#5A2818');
          streamGrad.addColorStop(1, '#291009');
          ctx.fillStyle = streamGrad;

          ctx.beginPath();
          ctx.moveTo(cx - streamWidth * 0.85, streamTopY);
          const steps = 16;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const y = streamTopY + (streamBottomY - streamTopY) * t;
            const pinch = 1 - t * 0.14;
            const wave = Math.sin(t * 9 - time * 3.5) * 2.8 * scaleFactor;
            ctx.lineTo(cx + streamWidth * pinch + wave, y);
          }
          for (let i = steps; i >= 0; i--) {
            const t = i / steps;
            const y = streamTopY + (streamBottomY - streamTopY) * t;
            const pinch = 1 - t * 0.14;
            const wave = Math.sin(t * 9 - time * 3.5) * 2.8 * scaleFactor;
            ctx.lineTo(cx - streamWidth * pinch + wave, y);
          }
          ctx.closePath();
          ctx.fill();

          // Specular milk-chocolate ribbon core
          ctx.strokeStyle = 'rgba(255, 240, 224, 0.42)';
          ctx.lineWidth = Math.max(1.8, streamWidth * 0.22);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - streamWidth * 0.25, streamTopY + 6);
          ctx.lineTo(cx - streamWidth * 0.18, streamBottomY - 8);
          ctx.stroke();
          ctx.restore();
        }
      }

      // ---------------- STAGE 3: SALTED CARAMEL PRALINE DRIZZLE ----------------
      const drizzleProgress = smoothRange(p, 0.56, 0.78);
      if (drizzleProgress > 0.01) {
        ctx.save();
        const zigCount = 9;
        const points: Array<[number, number]> = [];
        const totalSegs = 60;
        const maxSeg = Math.floor(totalSegs * drizzleProgress);
        for (let i = 0; i <= maxSeg; i++) {
          const t = i / totalSegs;
          const u = -0.36 + t * 0.72;
          const v = Math.sin(t * Math.PI * zigCount) * 0.32;
          points.push(isoPoint(u, v, 6 * scaleFactor));
        }

        if (points.length > 1) {
          ctx.beginPath();
          ctx.moveTo(points[0][0], points[0][1]);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i][0], points[i][1]);
          }
          ctx.strokeStyle = '#BF6B1F';
          ctx.lineWidth = 6.8 * scaleFactor;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          ctx.strokeStyle = '#E8A54B';
          ctx.lineWidth = 4 * scaleFactor;
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255, 246, 214, 0.68)';
          ctx.lineWidth = 1.3 * scaleFactor;
          ctx.stroke();
        }
        ctx.restore();
      }

      const carStreamEnter = smoothRange(p, 0.54, 0.62);
      const carStreamRetract = smoothRange(p, 0.77, 0.84);
      if (carStreamEnter > 0.01 && carStreamRetract < 0.99) {
        const lastPtsU = -0.36 + drizzleProgress * 0.72;
        const lastPtsV = Math.sin(drizzleProgress * Math.PI * 9) * 0.32;
        const tipPt = isoPoint(lastPtsU, lastPtsV, 6 * scaleFactor);
        const startY = 0;
        const endY =
          carStreamRetract > 0
            ? tipPt[1] * (1 - carStreamRetract)
            : startY + (tipPt[1] - startY) * carStreamEnter;

        if (endY > 6) {
          ctx.save();
          const sw = 5.8 * (1 - carStreamRetract * 0.7) * scaleFactor;
          const topX = cx + (tipPt[0] - cx) * 0.25;
          ctx.beginPath();
          ctx.moveTo(topX, 0);
          ctx.bezierCurveTo(
            topX,
            endY * 0.45,
            tipPt[0],
            endY * 0.7,
            tipPt[0],
            endY
          );
          ctx.strokeStyle = '#C97220';
          ctx.lineWidth = sw;
          ctx.lineCap = 'round';
          ctx.stroke();

          ctx.strokeStyle = '#F5BA5C';
          ctx.lineWidth = sw * 0.55;
          ctx.stroke();
          ctx.restore();
        }
      }

      // ---------------- STAGE 4: TOPPINGS DROP ----------------
      if (p > 0.77) {
        for (const top of TOPPINGS) {
          const dropRaw = clamp01((p - top.startP) / top.duration);
          if (dropRaw <= 0.005) continue;
          const eased = easeOutBounceSoft(dropRaw);
          const landPt = isoPoint(top.relX, top.relY, 9 * scaleFactor);
          const startDropY = -40;
          const curY = startDropY + (landPt[1] - startDropY) * eased;
          const curX = landPt[0];
          const curRot = top.rot + (1 - dropRaw) * 2.2;
          const s = top.size * scaleFactor;

          ctx.save();
          ctx.translate(curX, curY);
          ctx.rotate(curRot);
          ctx.globalAlpha = clamp01(dropRaw * 3);

          if (top.kind === 'hazelnut') {
            ctx.fillStyle = '#562B16';
            ctx.beginPath();
            ctx.ellipse(0, 0, s, s * 0.8, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#EAD7BC';
            ctx.beginPath();
            ctx.ellipse(0, -s * 0.08, s * 0.74, s * 0.56, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#C9A87E';
            ctx.beginPath();
            ctx.arc(0, -s * 0.08, s * 0.16, 0, Math.PI * 2);
            ctx.fill();
          } else if (top.kind === 'pistachio') {
            ctx.fillStyle = '#6A834D';
            ctx.beginPath();
            ctx.moveTo(-s, 0);
            ctx.lineTo(-s * 0.2, -s * 0.65);
            ctx.lineTo(s * 0.9, -s * 0.25);
            ctx.lineTo(s * 0.45, s * 0.62);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = '#97B074';
            ctx.beginPath();
            ctx.moveTo(-s * 0.4, -s * 0.1);
            ctx.lineTo(s * 0.35, -s * 0.35);
            ctx.lineTo(s * 0.2, s * 0.25);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255, 252, 248, 0.92)';
            ctx.strokeStyle = 'rgba(220, 210, 200, 0.6)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.lineTo(s * 0.85, 0);
            ctx.lineTo(0, s * 0.85);
            ctx.lineTo(-s * 0.85, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          ctx.restore();
        }
      }

      // ---------------- STAGE 4 FRONT: LUXURY GIFT BOX CRADLE ----------------
      if (boxProgress > 0.01) {
        ctx.save();
        ctx.globalAlpha = smoothRange(p, 0.77, 0.84);
        const bx = cx;
        const by = cy + 28 * scaleFactor + boxOffsetY;
        const bw = 188 * boxScale;
        const bd = 106 * boxScale;
        const bDepth = 58 * boxScale;

        const bR: [number, number] = [bx + bw, by];
        const bB: [number, number] = [bx, by + bd];
        const bL: [number, number] = [bx - bw, by];

        const bLb: [number, number] = [bL[0], bL[1] + bDepth];
        const bBb: [number, number] = [bB[0], bB[1] + bDepth];
        const bRb: [number, number] = [bR[0], bR[1] + bDepth];

        drawIsometricQuad(
          [bL[0] + 10, bL[1] + 2],
          [bB[0], bB[1] - 4],
          [bB[0], bB[1] + 5],
          [bL[0] + 10, bL[1] + 10]
        );
        ctx.fillStyle = '#E5D0B8';
        ctx.fill();

        drawIsometricQuad(bL, bB, bBb, bLb);
        const frontLeftGrad = ctx.createLinearGradient(
          bL[0],
          bL[1],
          bB[0],
          bBb[1]
        );
        frontLeftGrad.addColorStop(0, '#24130D');
        frontLeftGrad.addColorStop(1, '#120805');
        ctx.fillStyle = frontLeftGrad;
        ctx.fill();

        drawIsometricQuad(bB, bR, bRb, bBb);
        const frontRightGrad = ctx.createLinearGradient(
          bB[0],
          bB[1],
          bR[0],
          bRb[1]
        );
        frontRightGrad.addColorStop(0, '#361E15');
        frontRightGrad.addColorStop(1, '#1A0D09');
        ctx.fillStyle = frontRightGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(229, 180, 92, 0.5)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(bL[0], bL[1]);
        ctx.lineTo(bB[0], bB[1]);
        ctx.lineTo(bR[0], bR[1]);
        ctx.stroke();

        ctx.save();
        ctx.translate(bx + bw * 0.48, by + bd * 0.5 + bDepth * 0.48);
        ctx.transform(1, -bd / bw, 0, 1, 0, 0);
        ctx.fillStyle = 'rgba(229, 180, 92, 0.8)';
        ctx.textAlign = 'center';
        ctx.font = `700 ${Math.round(10 * boxScale)}px "JetBrains Mono", monospace`;
        ctx.fillText('TĀLA CACAO', 0, 0);
        ctx.restore();

        ctx.restore();
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
    };
  }, [progressRef]);

  return (
    <div ref={hostRef} className="relative h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};
