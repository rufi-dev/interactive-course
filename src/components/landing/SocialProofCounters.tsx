import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const counters = [
  { value: 2000000, suffix: '+', label: 'Learners' },
  { value: 50, suffix: 'M+', label: 'Hours of learning' },
  { value: 4.9, suffix: '', label: 'Rating', decimals: 1 },
];

function AnimatedCounter({ target, suffix, decimals = 0 }: { target: number; suffix: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(start + (target - start) * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  const display = decimals ? count.toFixed(1) : Math.floor(count).toLocaleString();
  return (
    <span ref={ref}>
      {display}{suffix}
    </span>
  );
}

export function SocialProofCounters() {
  return (
    <section className="border-y border-glass-border bg-surface/30 py-16">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {counters.map(({ value, suffix, label, decimals }) => (
            <motion.div
              key={label}
              className="text-center"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4 }}
            >
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                <AnimatedCounter target={value} suffix={suffix} decimals={decimals} />
              </div>
              <div className="mt-1 text-sm text-text-muted">{label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
