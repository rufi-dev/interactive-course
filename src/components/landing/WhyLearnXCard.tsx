import { motion } from 'framer-motion';

interface WhyLearnXCardProps {
  image: string;
  title: string;
  description: string;
  index: number;
}

export function WhyLearnXCard({ image, title, description, index }: WhyLearnXCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="overflow-hidden rounded-2xl border border-glass-border bg-surface/50 transition-all duration-small hover:border-accent-cyan/20 hover:shadow-glow-sm"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent/40 to-transparent" />
      </div>
      <div className="p-8">
        <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 text-text-secondary">{description}</p>
      </div>
    </motion.div>
  );
}
