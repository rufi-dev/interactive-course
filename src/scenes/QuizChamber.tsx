import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface QuizChamberProps {
  progress: number;
  correctJustNow: boolean | null;
}

export function QuizChamber({ progress, correctJustNow }: QuizChamberProps) {
  const floorRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (lightRef.current) {
      const base = 0.8 + progress * 0.4;
      const pulse = correctJustNow ? 1.5 : 1;
      lightRef.current.intensity = base * pulse;
    }
  });

  return (
    <>
      <color attach="background" args={['#0a0a0c']} />
      <ambientLight intensity={0.25} />
      <pointLight
        ref={lightRef}
        position={[0, 2, 2]}
        intensity={1}
        color="#00D4FF"
        distance={10}
      />
      <pointLight position={[-2, 1, -1]} intensity={0.3} color="#8B5CF6" />
      <mesh ref={floorRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0D0D0F" />
      </mesh>
      <mesh position={[0, 0, -4]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#0a0a0c" />
      </mesh>
    </>
  );
}
