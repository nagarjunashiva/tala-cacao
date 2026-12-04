import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BRAND_CONFIG } from '../../config/brand';
import { useSmoothScroll } from '../../context/SmoothScrollContext';

interface Crumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  gold: boolean;
}

/**
 * Custom full-screen chocolate preloader:
 * - Full-viewport HD canvas renders glossy dark chocolate, hazelnut praline,
 *   and caramel gold fluid ribbons converging behind a sculpted chocolate square
 * - At peak temper, the chocolate square physically SNAPS diagonally into two halves
 *   with cocoa & gold shards, and the dark screen parts down the middle to reveal the hero
 */
export const ChocolatePreloader: React.FC = () => {
  const [done, setDone] = useState(false);
  const { acquireScrollLock, releaseScrollLock } = useSmoothScroll();

  const rootRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    acquireScrollLock('preloader');

    if (prefersReduced) {
      const timer = window.setTimeout(() => {
        setDone(true);
        releaseScrollLock('preloader');
      }, 220);
      return () => {
        window.clearTimeout(timer);
        releaseScrollLock('preloader');
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const state = {
      swirl: 0, // 0 -> 1 ribbon convergence
      crack: 0, // 0 -> 1 crisp diagonal chocolate break + crumbs
      fadeCanvas: 1,
      time: 0,
    };

    // Pre-seeded cocoa + gold foil shards released at the snap instant
    const crumbs: Crumb[] = Array.from({ length: 26 }, (_, i) => {
      const angle = (i / 26) * Math.PI * 2 + (i % 3) * 0.14;
      const speed = 130 + ((i * 37) % 190);
      return {
        x: 0,
        y: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 35,
        rot: i * 0.7,
        vRot: ((i % 2 === 0 ? 1 : -1) * (2.5 + (i % 5))) * 0.8,
        size: 3 + (i % 5) * 1.4,
        gold: i % 3 === 0,
      };
    });

    const drawRibbon = (
      cx: number,
      cy: number,
      radiusStart: number,
      angleOffset: number,
      colorMain: string,
      colorHighlight: string,
      thickness: number,
      progress: number
    ) => {
      const pts: Array<[number, number]> = [];
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.min(1, progress * 1.15);
        const radius = radiusStart * (1 - t * 0.86);
        const theta = angleOffset + t * Math.PI * 2.15 + state.time * 0.7;
        pts.push([cx + Math.cos(theta) * radius, cy + Math.sin(theta) * radius * 0.62]);
      }
      if (pts.length < 2) return;

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.strokeStyle = colorMain;
      ctx.lineWidth = thickness * (0.4 + 0.6 * Math.sin(progress * Math.PI * 0.5));
      ctx.stroke();

      // Mirror-gloss cream/gold specular streak along top of chocolate ribbon
      ctx.strokeStyle = colorHighlight;
      ctx.lineWidth = Math.max(1.8, thickness * 0.2);
      ctx.stroke();
      ctx.restore();
    };

    const drawChocolateHalf = (
      cx: number,
      cy: number,
      half: -1 | 1,
      size: number,
      splitSep: number,
      tilt: number
    ) => {
      ctx.save();
      ctx.translate(cx + half * splitSep, cy - splitSep * 0.15);
      ctx.rotate(tilt * half);

      const s = size * 0.5;
      // Clip left or right diagonal fracture seam
      ctx.beginPath();
      if (half === -1) {
        ctx.moveTo(-s, -s);
        ctx.lineTo(6, -s);
        ctx.lineTo(-4, -s * 0.25);
        ctx.lineTo(5, s * 0.3);
        ctx.lineTo(-5, s);
        ctx.lineTo(-s, s);
      } else {
        ctx.moveTo(6, -s);
        ctx.lineTo(s, -s);
        ctx.lineTo(s, s);
        ctx.lineTo(-5, s);
        ctx.lineTo(5, s * 0.3);
        ctx.lineTo(-4, -s * 0.25);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(-s, -s, s, s);
      grad.addColorStop(0, '#5B2B1C');
      grad.addColorStop(0.5, '#3A190F');
      grad.addColorStop(1, '#210D07');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(229, 180, 92, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Inner embossed square groove
      const inset = s * 0.68;
      ctx.strokeStyle = 'rgba(245, 224, 200, 0.18)';
      ctx.lineWidth = 1.4;
      if (half === -1) {
        ctx.strokeRect(-inset, -inset, inset * 0.72, inset * 2);
      } else {
        ctx.strokeRect(inset * 0.28, -inset, inset * 0.72, inset * 2);
      }

      ctx.restore();
    };

    const renderFrame = (_time: number, deltaMs: number) => {
      state.time += Math.min(deltaMs / 1000, 0.05);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.48;

      ctx.clearRect(0, 0, w, h);
      if (state.fadeCanvas <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = state.fadeCanvas;

      // Ambient warm chocolate glow at center
      const rad = Math.min(w, h) * 0.45;
      const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, rad);
      glow.addColorStop(0, 'rgba(133, 69, 45, 0.36)');
      glow.addColorStop(0.55, 'rgba(56, 24, 14, 0.22)');
      glow.addColorStop(1, 'rgba(26, 13, 9, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();

      // 3 Swirling Confectionery Ribbons (72% Dark, Milk Praline, Caramel Gold)
      const spread = Math.max(w, h) * 0.44;
      drawRibbon(
        cx,
        cy,
        spread,
        0.2,
        '#4A2115',
        'rgba(245, 224, 200, 0.28)',
        w < 640 ? 22 : 34,
        state.swirl
      );
      drawRibbon(
        cx,
        cy,
        spread * 0.88,
        2.3,
        '#8A4B30',
        'rgba(255, 240, 224, 0.34)',
        w < 640 ? 15 : 22,
        state.swirl
      );
      drawRibbon(
        cx,
        cy,
        spread * 0.76,
        4.4,
        '#D89243',
        'rgba(255, 246, 214, 0.55)',
        w < 640 ? 6 : 9,
        state.swirl
      );

      // Sculpted Center Chocolate Square that cracks & snaps open
      const sqSize = w < 640 ? 78 : 98;
      const introScale = Math.min(1, state.swirl * 1.45);
      const splitSep = state.crack * (w < 640 ? 26 : 36);
      const tilt = state.crack * 0.22;

      if (introScale > 0.05) {
        drawChocolateHalf(cx, cy, -1, sqSize * introScale, splitSep, tilt);
        drawChocolateHalf(cx, cy, 1, sqSize * introScale, splitSep, tilt);
      }

      // Snap flash ring & flying cocoa/gold crumbs
      if (state.crack > 0.01) {
        const ringAlpha = Math.max(0, 1 - state.crack * 1.5);
        if (ringAlpha > 0) {
          ctx.beginPath();
          ctx.arc(cx, cy, 42 + state.crack * 130, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(229, 180, 92, ${ringAlpha * 0.7})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        const dtSnap = state.crack * 0.45;
        for (const c of crumbs) {
          const px = cx + c.vx * dtSnap;
          const py = cy + c.vy * dtSnap + 240 * dtSnap * dtSnap;
          const alpha = Math.max(0, 1 - state.crack * 0.9);
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(c.rot + c.vRot * dtSnap);
          ctx.globalAlpha = alpha * state.fadeCanvas;
          ctx.fillStyle = c.gold ? '#E5B45C' : '#6D3724';
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.8);
          ctx.restore();
        }
      }

      ctx.restore();
    };

    gsap.ticker.add(renderFrame);

    const ctxGsap = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          releaseScrollLock('preloader');
        },
      });

      // 1. Liquid ribbons swirl smoothly while luxury serif brand wordmark settles
      tl.to(state, {
        swirl: 1,
        duration: 1.05,
        ease: 'power2.inOut',
      })
        .fromTo(
          titleRef.current,
          { opacity: 0, letterSpacing: '0.4em', y: 12 },
          {
            opacity: 1,
            letterSpacing: '0.14em',
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
          },
          0.1
        )
        .fromTo(
          subRef.current,
          { opacity: 0 },
          { opacity: 0.75, duration: 0.5, ease: 'power2.out' },
          0.45
        )
        // 2. Crisp kinetic SNAP across the center chocolate square!
        .to(state, {
          crack: 1,
          duration: 0.42,
          ease: 'power3.out',
        })
        // 3. Split doors part cleanly left & right along the crack to unveil the Hero
        .to(
          [titleRef.current, subRef.current],
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.25,
            ease: 'power2.in',
          },
          '-=0.1'
        )
        .to(
          state,
          {
            fadeCanvas: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          '<'
        )
        .to(
          leftDoorRef.current,
          {
            xPercent: -102,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '-=0.14'
        )
        .to(
          rightDoorRef.current,
          {
            xPercent: 102,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<'
        );
    }, rootRef);

    return () => {
      window.removeEventListener('resize', resize);
      gsap.ticker.remove(renderFrame);
      ctxGsap.revert();
      releaseScrollLock('preloader');
    };
  }, [acquireScrollLock, releaseScrollLock]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Tala Cacao"
      className="fixed inset-0 z-[150] overflow-hidden select-none"
    >
      {/* Left Split Door */}
      <div
        ref={leftDoorRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#E5B45C]/20 bg-[#1A0D09]"
      />
      {/* Right Split Door */}
      <div
        ref={rightDoorRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#E5B45C]/20 bg-[#1A0D09]"
      />

      {/* Full-Viewport Chocolate Swirl & Snap Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Centered Editorial Wordmark Framing the Chocolate Snap */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-end pb-[16vh] sm:pb-[18vh] text-center">
        <h2
          ref={titleRef}
          style={{ opacity: 0 }}
          className="font-luxury-serif text-3xl sm:text-5xl font-semibold uppercase text-[#F5E7D9]"
        >
          {BRAND_CONFIG.name}
        </h2>
        <p
          ref={subRef}
          style={{ opacity: 0 }}
          className="mt-2 font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#E5B45C]"
        >
          SINGLE-ESTATE BEAN TO BAR
        </p>
      </div>
    </div>
  );
};
