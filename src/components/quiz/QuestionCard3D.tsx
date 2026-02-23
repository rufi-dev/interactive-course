import { motion } from 'framer-motion';

interface QuestionCard3DProps {
  children: React.ReactNode;
  question: string;
  typeLabel?: string;
}

export function QuestionCard3D({ children, question, typeLabel }: QuestionCard3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="animate-float rounded-2xl border border-glass-border bg-glass-fill p-8 shadow-soft backdrop-blur-glass md:p-10"
    >
      {typeLabel && (
        <span className="mb-4 inline-block rounded-md bg-accent-cyan/15 px-2.5 py-1 text-xs font-medium text-accent-cyan">
          {typeLabel}
        </span>
      )}
      <h2 className="font-display text-xl font-semibold text-white md:text-2xl">{question}</h2>
      <div className="mt-6">{children}</div>
    </motion.div>
  );
}
