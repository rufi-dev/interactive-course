/**
 * Explore: floating 3D course cards. Click a card to filter by category.
 * Clearly related to "courses" and "explore".
 */
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import type { Category } from '../data/courses';

const CATEGORIES: Category[] = ['Databases', 'Web', 'AI', 'DevOps'];

const CARD_COLORS: Record<string, string> = {
  Databases: '#00D4FF',
  Web: '#3B82F6',
  AI: '#8B5CF6',
  DevOps: '#10B981',
};

// Cards in a gentle arc: left to right, slight depth
const CARD_POSITIONS: [number, number, number][] = [
  [-1.4, 0.3, 0.2],
  [-0.45, 0.45, -0.1],
  [0.45, 0.45, -0.1],
  [1.4, 0.3, 0.2],
];

const CARD_ROTATIONS: [number, number, number][] = [
  [0, 0.25, 0],
  [0, 0.08, 0],
  [0, -0.08, 0],
  [0, -0.25, 0],
];

function CourseCard3D({
  position,
  rotation,
  label,
  color,
  isSelected,
  isHovered,
  onHover,
  onClick,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  label: string;
  color: string;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (v: boolean) => void;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  useCursor(isHovered, 'pointer');

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const lift = isHovered || isSelected ? 0.15 : 0;
    const bob = Math.sin(t * 0.8) * 0.02;
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, lift + bob, 0.1);
    const scale = isHovered || isSelected ? 1.08 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
  });

  const emissive = isHovered || isSelected ? 0.25 : 0.05;

  return (
    <group position={position} rotation={rotation}>
      <mesh
        ref={meshRef}
        position={[0, 0, 0]}
        onClick={(e) => (e.stopPropagation(), onClick())}
        onPointerOver={(e) => (e.stopPropagation(), onHover(true))}
        onPointerOut={() => onHover(false)}
      >
        <boxGeometry args={[1.1, 0.65, 0.08]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissive}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>
      <Html
        position={[0, 0, 0.06]}
        center
        distanceFactor={2.5}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          font: '600 14px system-ui, sans-serif',
          color: isHovered || isSelected ? '#fff' : 'rgba(255,255,255,0.9)',
          textShadow: '0 1px 4px rgba(0,0,0,0.8)',
        }}
      >
        {label}
      </Html>
      {(isHovered || isSelected) && (
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[1.15, 0.7]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

function ExploreContent({
  onSelectCategory,
  selectedCategory,
}: {
  onSelectCategory: (c: Category | null) => void;
  selectedCategory: Category | null;
}) {
  const [hovered, setHovered] = useState<Category | null>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.04;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 2, 4]} intensity={1.4} color="#fff" />
      <pointLight position={[-2, 1, 3]} intensity={0.5} color="#00D4FF" />
      {CATEGORIES.map((cat, i) => (
        <CourseCard3D
          key={cat}
          position={CARD_POSITIONS[i]}
          rotation={CARD_ROTATIONS[i]}
          label={cat}
          color={CARD_COLORS[cat] ?? '#8B5CF6'}
          isSelected={selectedCategory === cat}
          isHovered={hovered === cat}
          onHover={(v) => setHovered(v ? cat : null)}
          onClick={() => onSelectCategory(selectedCategory === cat ? null : cat)}
        />
      ))}
    </group>
  );
}

export function CourseGalaxy3D({
  onSelectCategory,
  selectedCategory,
}: {
  onSelectCategory: (c: Category | null) => void;
  selectedCategory: Category | null;
}) {
  const [fallback, setFallback] = useState(false);

  if (fallback) {
    return (
      <div className="flex flex-wrap justify-center gap-4 rounded-2xl border border-glass-border bg-surface/50 p-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(selectedCategory === cat ? null : cat)}
            className={`rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${
              selectedCategory === cat ? 'bg-accent-cyan text-canvas' : 'bg-elevated text-text-primary hover:bg-elevated/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-2xl border border-glass-border bg-surface/30 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0.2, 3.5], fov: 42 }}
        gl={{ alpha: true }}
        onCreated={({ gl }) => {
          try {
            if (!gl.getContext().getExtension('OES_vertex_array_object')) setFallback(true);
          } catch {
            setFallback(true);
          }
        }}
        onPointerMissed={() => onSelectCategory(null)}
      >
        <color attach="background" args={['#0d0d0f']} />
        <Suspense fallback={null}>
          <ExploreContent onSelectCategory={onSelectCategory} selectedCategory={selectedCategory} />
        </Suspense>
      </Canvas>
    </div>
  );
}
