import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function CtaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-accent-cyan/20 bg-gradient-to-br from-accent-cyan/10 via-elevated/80 to-accent-purple/10 p-12 text-center md:p-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-display-md font-bold text-white">
            Ready to level up?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            Join thousands of developers building real skills. Start a path or explore courses—no credit card required.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/explore"
              className="focus-ring inline-flex items-center rounded-md bg-accent-cyan px-6 py-3.5 font-semibold text-canvas shadow-glow-sm transition-all hover:shadow-glow hover:brightness-110"
            >
              Explore courses
            </Link>
            <Link
              to="/pricing"
              className="focus-ring inline-flex items-center rounded-md border border-glass-border bg-glass-fill px-6 py-3.5 font-semibold text-white backdrop-blur-glass hover:border-accent-cyan/30 hover:bg-elevated"
            >
              View pricing
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
