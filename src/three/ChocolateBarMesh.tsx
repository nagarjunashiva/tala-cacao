import React, { useMemo } from 'react';
import { ChocolateBarProduct } from '../data/products';
import { getBarTextures } from './proceduralTextures';

interface ChocolateBarMeshProps {
  product: ChocolateBarProduct;
  scale?: number;
}

/**
 * Procedural 3D wrapped artisanal chocolate bar:
 * - High-res canvas front wrapper art (+Z)
 * - High-res canvas back nutrition facts & batch stamp (-Z)
 * - Exposed metallic Tempered Gold foil inner wrap peeking top/bottom
 * - Subtle dark chocolate tablet core peeking beneath crimped foil
 */
export const ChocolateBarMesh: React.FC<ChocolateBarMeshProps> = ({
  product,
  scale = 1,
}) => {
  const textures = useMemo(() => getBarTextures(product), [product]);

  // Box dimensions tailored to classic vertical artisanal tablet silhouette
  const width = 1.54;
  const height = 2.48;
  const depth = 0.24;

  return (
    <group scale={scale} name="chocolate-bar-root">
      {/* Main Printed Artisanal Paper Sleeve */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        {/* Three.js box material order: +X, -X, +Y, -Y, +Z (front), -Z (back) */}
        <meshStandardMaterial
          attach="material-0"
          map={textures.sideMap}
          roughness={0.55}
          metalness={0.06}
        />
        <meshStandardMaterial
          attach="material-1"
          map={textures.sideMap}
          roughness={0.55}
          metalness={0.06}
        />
        <meshStandardMaterial
          attach="material-2"
          color={product.colors.wrapperSecondary}
          roughness={0.62}
        />
        <meshStandardMaterial
          attach="material-3"
          color={product.colors.wrapperSecondary}
          roughness={0.62}
        />
        <meshStandardMaterial
          attach="material-4"
          map={textures.frontMap}
          roughness={0.44}
          metalness={0.08}
        />
        <meshStandardMaterial
          attach="material-5"
          map={textures.backMap}
          roughness={0.48}
          metalness={0.05}
        />
      </mesh>

      {/* Protruding Metallic Tempered Gold Foil Inner Wrapper (Top & Bottom) */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[width * 0.96, height + 0.14, depth * 0.84]} />
        <meshStandardMaterial
          map={textures.foilMap}
          color={product.colors.foilAccent}
          roughness={0.28}
          metalness={0.78}
        />
      </mesh>

      {/* Tactile Crimp Tabs Top & Bottom */}
      <mesh position={[0, height / 2 + 0.08, 0]}>
        <boxGeometry args={[width * 0.9, 0.035, depth * 0.45]} />
        <meshStandardMaterial
          color={product.colors.foilAccent}
          roughness={0.24}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, -height / 2 - 0.08, 0]}>
        <boxGeometry args={[width * 0.9, 0.035, depth * 0.45]} />
        <meshStandardMaterial
          color={product.colors.foilAccent}
          roughness={0.24}
          metalness={0.82}
        />
      </mesh>

      {/* Exposed Dark Chocolate Corner Emboss Accent at bottom edge */}
      <mesh position={[0, -height / 2 + 0.04, 0]}>
        <boxGeometry args={[width * 0.9, 0.05, depth * 0.72]} />
        <meshStandardMaterial
          color={product.colors.chocolateHex}
          roughness={0.34}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
};
