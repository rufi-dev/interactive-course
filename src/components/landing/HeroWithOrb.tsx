import { Suspense, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { HeroParticles } from '../../scenes/HeroParticles';
import { HeroOrbFallback } from '../../scenes/HeroOrbFallback';
import { motion } from 'framer-motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function HeroWithOrb() {
  const [use3D, setUse3D] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const reduced = prefersReducedMotion();
    const lowPerf = navigator.hardwareConcurrency != null && navigator.hardwareConcurrency < 4;
    if (reduced || lowPerf) setUse3D(false);
  }, []);

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-20" id="main-content">
      <div className="relative z-10 mx-auto grid max-w-content grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <motion.h1
            className="font-display text-display-xl font-bold tracking-tight text-white"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Learn Faster. Retain More. Build Real Skills.
          </motion.h1>
          <motion.p
            className="mt-6 max-w-lg text-lg text-text-secondary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Premium courses and hands-on paths. No fluff—just skills that ship.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/explore?path=nosql"
              className="focus-ring inline-flex items-center rounded-md bg-accent-cyan px-6 py-3.5 font-semibold text-canvas shadow-glow-sm transition-all duration-small ease-smooth hover:shadow-glow hover:brightness-110"
            >
              Start a Path
            </Link>
            <Link
              to="/explore"
              className="focus-ring inline-flex items-center rounded-md border border-glass-border bg-glass-fill px-6 py-3.5 font-semibold text-white backdrop-blur-glass transition-all duration-small hover:border-accent-cyan/30 hover:bg-elevated"
            >
              Explore Courses
            </Link>
          </motion.div>
        </div>
        <div className="relative hidden h-[520px] w-full max-w-[520px] justify-self-center lg:flex lg:justify-center">
          <div className="h-[480px] w-[480px] shrink-0 overflow-hidden rounded-full">
            {mounted && use3D ? (
              <Suspense fallback={<HeroOrbFallback />}>
                <Canvas
                  camera={{ position: [0, 0, 6], fov: 45 }}
                  dpr={[1, 2]}
                  gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
                  onCreated={({ gl }) => {
                    gl.setClearColor(0x000000, 0);
                  }}
                  className="absolute inset-0 h-full w-full bg-transparent"
                  style={{ background: 'transparent' }}
                >
                  <ambientLight intensity={0.6} />
                  <pointLight position={[3, 2, 4]} intensity={1.2} color="#00D4FF" />
                  <pointLight position={[-2, -1, 3]} intensity={0.4} color="#8B5CF6" />
                  <HeroParticles />
                </Canvas>
              </Suspense>
            ) : (
              <HeroOrbFallback />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
