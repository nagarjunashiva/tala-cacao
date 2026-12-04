import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ChocolateBarProduct } from '../data/products';
import { ChocolateBarMesh } from './ChocolateBarMesh';
import { StudioLighting } from './StudioLighting';

interface InteractiveBarRigProps {
  product: ChocolateBarProduct;
  hovered?: boolean;
  showBack?: boolean;
  spinTrigger?: number;
  tiltAngle?: number;
  scale?: number;
  barRotationRef?: React.MutableRefObject<{ x: number; y: number }>;
}

const InteractiveBarRig: React.FC<InteractiveBarRigProps> = ({
  product,
  hovered = false,
  showBack = false,
  spinTrigger = 0,
  tiltAngle = -0.05,
  scale = 1,
  barRotationRef,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const lastTrigger = useRef(spinTrigger);
  const extraSpin = useRef(0);

  useEffect(() => {
    if (spinTrigger !== lastTrigger.current) {
      lastTrigger.current = spinTrigger;
      extraSpin.current += Math.PI * 2;
    }
  }, [spinTrigger]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    const dt = Math.min(delta, 0.05);

    const targetY =
      (barRotationRef ? barRotationRef.current.y : 0) +
      (showBack ? Math.PI : hovered ? Math.PI * 0.96 : 0.16) +
      extraSpin.current;
    const targetX =
      (barRotationRef ? barRotationRef.current.x : 0) +
      (hovered ? -0.1 : 0.04);
    const targetZ = hovered ? -0.14 : tiltAngle;

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetY, dt * 6.5);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, dt * 6.5);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, targetZ, dt * 6.5);

    const floatY = Math.sin(state.clock.elapsedTime * 1.8) * 0.045;
    g.position.y = floatY;

    const targetScale = hovered ? scale * 1.07 : scale;
    const curS = g.scale.x;
    const nextS = THREE.MathUtils.lerp(curS, targetScale, dt * 7);
    g.scale.setScalar(nextS);
  });

  return (
    <group ref={groupRef} scale={scale}>
      <ChocolateBarMesh product={product} />
    </group>
  );
};

interface InteractiveBarCanvasProps {
  product: ChocolateBarProduct;
  hovered?: boolean;
  showBack?: boolean;
  dragEnabled?: boolean;
  spinTrigger?: number;
  tiltAngle?: number;
  scale?: number;
  className?: string;
}

/**
 * Reusable interactive 3D Chocolate Bar Canvas supporting:
 * - Hover flip-spin to inspect back nutrition facts (FlavourGrid & /shop)
 * - Arrow spin trigger transitions (TastingFlightSwitcher)
 * - 360deg drag-to-rotate inspection (/product/:slug PDP)
 */
export const InteractiveBarCanvas: React.FC<InteractiveBarCanvasProps> = ({
  product,
  hovered = false,
  showBack = false,
  dragEnabled = false,
  spinTrigger = 0,
  tiltAngle = -0.05,
  scale = 1,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const isDraggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const dragRotRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '150px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (dragEnabled) {
      dragRotRef.current.y = 0;
      dragRotRef.current.x = 0;
    }
  }, [showBack, product.id, dragEnabled]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragEnabled) return;
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragEnabled || !isDraggingRef.current) return;
    const dx = e.clientX - prevPointerRef.current.x;
    const dy = e.clientY - prevPointerRef.current.y;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    dragRotRef.current.y += dx * 0.012;
    dragRotRef.current.x = THREE.MathUtils.clamp(
      dragRotRef.current.x + dy * 0.008,
      -0.45,
      0.45
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragEnabled) return;
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  return (
    <div
      ref={hostRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative h-full w-full ${
        dragEnabled
          ? 'cursor-grab active:cursor-grabbing touch-none'
          : 'pointer-events-none'
      } ${className}`}
    >
      <Canvas
        frameloop={inView ? 'always' : 'demand'}
        dpr={[1, 1.65]}
        camera={{ position: [0, 0, 4.4], fov: 36 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.92} color="#FFF4E6" />
        <directionalLight
          position={[3.5, 5, 5]}
          intensity={1.85}
          color="#FFF8EE"
        />
        <directionalLight
          position={[-3.5, -2, 3]}
          intensity={0.7}
          color="#E5C470"
        />
        <StudioLighting intensity={0.45} />
        <InteractiveBarRig
          product={product}
          hovered={hovered}
          showBack={showBack}
          spinTrigger={spinTrigger}
          tiltAngle={tiltAngle}
          scale={scale}
          barRotationRef={dragEnabled ? dragRotRef : undefined}
        />
      </Canvas>
    </div>
  );
};
