import { motion } from 'framer-motion';

const steps = [
  {
    step: '01',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
    title: 'Choose your path',
    description: 'Pick a learning path—NoSQL, Web, AI, or DevOps—or browse individual courses. Everything is structured so you know exactly what to do next.',
  },
  {
    step: '02',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80',
    title: 'Learn by doing',
    description: 'Watch concise lessons, complete hands-on projects, and take quizzes. Your progress is saved so you can pick up where you left off.',
  },
  {
    step: '03',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    title: 'Ship real skills',
    description: 'Build a portfolio with real projects. Use the quiz system to validate your knowledge and earn XP. Get job-ready, not just certified.',
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-display-lg font-bold text-white">
            How it works
          </h2>
          <p className="mt-4 text-text-secondary">
            Three steps from signup to shipping. No overwhelm—just a clear path forward.
          </p>
        </motion.div>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              className="relative overflow-hidden rounded-2xl border border-glass-border bg-elevated/50 backdrop-blur-sm transition-all duration-small hover:border-accent-cyan/20 hover:bg-elevated/80"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <img src={item.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-elevated to-transparent/60" />
                <span className="absolute left-4 top-4 font-mono text-sm font-medium text-accent-cyan/90">{item.step}</span>
              </div>
              <div className="p-8">
                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-text-secondary">{item.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="absolute -right-6 top-1/2 hidden -translate-y-1/2 text-text-muted/30 md:block" aria-hidden>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
