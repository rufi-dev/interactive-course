export function HeroOrbFallback() {
  return (
    <div
      className="absolute inset-0 rounded-full opacity-40"
      style={{
        background: 'radial-gradient(circle at 30% 30%, rgba(0,212,255,0.25) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)',
        filter: 'blur(40px)',
      }}
      aria-hidden
    />
  );
}
