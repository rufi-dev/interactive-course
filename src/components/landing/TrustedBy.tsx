import { motion } from 'framer-motion';

const logos = [
  'TechCorp', 'BuildStack', 'DataFlow', 'CloudNine', 'DevHub',
];

export function TrustedBy() {
  return (
    <section className="border-y border-glass-border bg-surface/30 py-12">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.p
          className="text-center text-sm font-medium uppercase tracking-wider text-text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Trusted by developers at
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {logos.map((name, i) => (
            <span
              key={name}
              className="font-display text-lg font-semibold text-text-muted/70 transition-colors hover:text-text-secondary"
            >
              {name}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
