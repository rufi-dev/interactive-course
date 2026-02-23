/**
 * Simple 3D avatar for auth: stylized head + body, soft gradient, gentle float.
 */
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function AuthAvatar() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.04;
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 0, -0.8]} scale={0.9}>
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#00D4FF"
          emissiveIntensity={0.12}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <capsuleGeometry args={[0.18, 0.32, 8, 16]} />
        <meshStandardMaterial
          color="#1a1a2e"
          emissive="#8B5CF6"
          emissiveIntensity={0.08}
          roughness={0.45}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
