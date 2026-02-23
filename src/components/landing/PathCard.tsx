import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { LearningPath } from '../../data/paths';

interface PathCardProps {
  path: LearningPath;
  index?: number;
}

export function PathCard({ path, index = 0 }: PathCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Link
        to={path.href}
        className="focus-ring group flex flex-col overflow-hidden rounded-2xl border border-glass-border bg-elevated/60 transition-all duration-small ease-smooth hover:-translate-y-1 hover:border-accent-cyan/20 hover:shadow-glow-sm"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src={path.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-medium group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-elevated via-transparent/50 to-transparent" />
        </div>
        <div className="flex flex-col p-6">
          <h3 className="font-display text-xl font-semibold text-white">
            {path.title}
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            {path.description}
          </p>
          <span className="mt-4 text-sm font-medium text-accent-cyan group-hover:underline">
            View path →
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
