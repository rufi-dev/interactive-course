import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AuthParticles } from '../../scenes/AuthParticles';

export function AuthScene() {
  return (
    <div className="absolute inset-0 -z-10 bg-canvas" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true }}
        onCreated={({ gl }) => gl.setClearColor(0x0d0d0f, 0)}
      >
        <color attach="background" args={['transparent']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[2, 2, 3]} intensity={1} color="#00D4FF" />
        <pointLight position={[-1, -0.5, 2]} intensity={0.4} color="#8B5CF6" />
        <Suspense fallback={null}>
          <AuthParticles />
        </Suspense>
      </Canvas>
    </div>
  );
}
