/**
 * Hero particles: round dots spread in a circular/spherical region.
 * Round sprite texture + gentle drift so they stay in that round section.
 */
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 1100;
const RADIUS = 3.4;

const warm = new THREE.Color(0xff6b6b);
const cool = new THREE.Color(0x00d4ff);
const mid = new THREE.Color(0x8b5cf6);

function createRoundSpriteTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255,255,255,0.9)');
  gradient.addColorStop(0.3, 'rgba(255,255,255,0.5)');
  gradient.addColorStop(0.6, 'rgba(255,255,255,0.15)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function FlowingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const driftRef = useRef<Float32Array>(new Float32Array(COUNT * 3));

  const roundTexture = useMemo(() => createRoundSpriteTexture(), []);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const r = RADIUS * Math.cbrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const mix = (r / RADIUS + 0.5) / 1.5;
      const color = warm.clone().lerp(mid, mix * 0.5).lerp(cool, mix);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
      driftRef.current[i * 3] = (Math.random() - 0.5) * 0.02;
      driftRef.current[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      driftRef.current[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const drift = driftRef.current;
    const pointerX = state.pointer.x * 2.8;
    const pointerY = state.pointer.y * 2.8;
    const hoverStrength = 0.078;
    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      let x = pos[ix];
      let y = pos[ix + 1];
      let z = pos[ix + 2];
      const dx = x - pointerX;
      const dy = y - pointerY;
      const dist = Math.sqrt(dx * dx + dy * dy) + 0.01;
      const influence = Math.max(0, 1 - dist / 1.6) * hoverStrength;
      x += (dx / dist) * influence;
      y += (dy / dist) * influence;
      x += drift[ix] + Math.sin(t + i * 0.02) * 0.008;
      y += drift[ix + 1] + Math.cos(t * 0.7 + i * 0.03) * 0.008;
      z += drift[ix + 2];
      const len = Math.sqrt(x * x + y * y + z * z);
      if (len > RADIUS) {
        const s = RADIUS / len;
        x *= s;
        y *= s;
        z *= s;
      }
      pos[ix] = x;
      pos[ix + 1] = y;
      pos[ix + 2] = z;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        map={roundTexture}
      />
    </points>
  );
}
