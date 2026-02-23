import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ProgressRing3DProps {
  progress: number;
  correctJustNow: boolean | null;
}

export function ProgressRing3D({ progress, correctJustNow }: ProgressRing3DProps) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.6 + progress * 0.4;
      if (correctJustNow) mat.color.setHex(0x00ff88);
      else mat.color.setHex(0x00d4ff);
    }
  });

  return (
    <group position={[0, 0, 0.5]}>
      <mesh ref={ringRef} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[1.8, 0.06, 16, 64]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
