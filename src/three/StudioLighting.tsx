import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * 100% procedural studio lighting environment tuned for warm Dark Ganache,
 * Caramel Copper, and Roasted Cacao reflections.
 */
export const StudioLighting: React.FC<{ intensity?: number }> = ({
  intensity = 0.62,
}) => (
  <Environment resolution={128} frames={1} environmentIntensity={intensity}>
    <Lightformer
      form="rect"
      intensity={2.6}
      color="#F6EFE8"
      scale={[8, 5, 1]}
      position={[0, 4, 4]}
      rotation={[Math.PI / 4, 0, 0]}
    />
    <Lightformer
      form="rect"
      intensity={1.65}
      color="#D89243"
      scale={[6, 6, 1]}
      position={[-5, 1, 2]}
      rotation={[0, Math.PI / 2, 0]}
    />
    <Lightformer
      form="circle"
      intensity={1.7}
      color="#E6AE5C"
      scale={[4, 4, 1]}
      position={[5, -1, 3]}
      rotation={[0, -Math.PI / 2, 0]}
    />
    <Lightformer
      form="rect"
      intensity={0.95}
      color="#4A2619"
      scale={[10, 4, 1]}
      position={[0, -5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    />
  </Environment>
);
