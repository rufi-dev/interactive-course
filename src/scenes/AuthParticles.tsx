/**
 * Softer flowing particles for auth pages (Antigravity-style, reduced density).
 */
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 280;
const SPEED = 0.08;

const warm = new THREE.Color(0xee5a6f);
const cool = new THREE.Color(0x00d4ff);
const mid = new THREE.Color(0x8b5cf6);

export function AuthParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const phasesRef = useRef<Float32Array>(new Float32Array(COUNT));
  const startsRef = useRef<{ x: number; y: number; z: number; side: number }[]>([]);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const starts: { x: number; y: number; z: number; side: number }[] = [];
    for (let i = 0; i < COUNT; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const startX = side * (3 + Math.random() * 2);
      const startY = -2.5 - Math.random() * 1;
      const z = (Math.random() - 0.5) * 0.4;
      starts.push({ x: startX, y: startY, z, side });
      pos[i * 3] = startX;
      pos[i * 3 + 1] = startY;
      pos[i * 3 + 2] = z;
      phasesRef.current[i] = Math.random();
      warm.clone().lerp(mid, 0.4).toArray(col, i * 3);
    }
    startsRef.current = starts;
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime * 0.25;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const col = pointsRef.current.geometry.attributes.color.array as Float32Array;
    const phases = phasesRef.current;
    const starts = startsRef.current;
    for (let i = 0; i < COUNT; i++) {
      phases[i] += SPEED + (i % 4) * 0.006;
      if (phases[i] > 1) phases[i] = 0;
      const p = phases[i];
      const s = starts[i];
      const endX = s.side * 0.5;
      const endY = 2.5;
      const curve = p * (2 - p);
      pos[i * 3] = s.x + (endX - s.x) * curve + Math.sin(p * Math.PI * 2) * 0.4;
      pos[i * 3 + 1] = s.y + (endY - s.y) * p;
      pos[i * 3 + 2] = s.z + Math.sin(t + i * 0.08) * 0.05;
      const color = warm.clone().lerp(mid, p * 0.5).lerp(cool, p);
      color.toArray(col, i * 3);
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.geometry.attributes.color.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.65}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
