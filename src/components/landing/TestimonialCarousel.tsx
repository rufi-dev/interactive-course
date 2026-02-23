import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    quote: 'The NoSQL path took me from zero to shipping a production API in weeks. Best investment in my career.',
    name: 'Riley Chen',
    role: 'Backend Engineer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=riley',
  },
  {
    quote: 'Clean, focused content. No filler. LearnX Pro feels like a premium product—because it is.',
    name: 'Jordan Kim',
    role: 'Tech Lead',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
  },
  {
    quote: 'Quizzes and projects are actually useful. The 3D quiz experience is surprisingly satisfying.',
    name: 'Sam Taylor',
    role: 'Full-stack Developer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.h2
          className="font-display text-display-md font-bold text-white"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What learners say
        </motion.h2>
        <div className="mt-12 flex flex-col items-center">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-glass-border bg-elevated/60 p-8 backdrop-blur-glass">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <p className="text-lg italic text-text-primary">&ldquo;{current.quote}&rdquo;</p>
                <div className="mt-6 flex items-center justify-center gap-4">
                  <img
                    src={current.avatar}
                    alt=""
                    className="h-12 w-12 rounded-full border-2 border-glass-border object-cover"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-white">{current.name}</div>
                    <div className="text-sm text-text-muted">{current.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-micro ${
                  i === index ? 'w-8 bg-accent-cyan' : 'w-2 bg-text-muted/50 hover:bg-text-muted'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
