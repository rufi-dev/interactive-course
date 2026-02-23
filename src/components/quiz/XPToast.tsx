import { motion, AnimatePresence } from 'framer-motion';

interface XPToastProps {
  xp: number;
  visible: boolean;
  streak?: number;
}

export function XPToast({ xp, visible, streak }: XPToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed right-6 top-24 z-50 rounded-xl border border-accent-cyan/30 bg-elevated px-5 py-3 shadow-glow-sm"
        >
          <span className="font-semibold text-accent-cyan">+{xp} XP</span>
          {streak != null && streak > 1 && (
            <span className="ml-2 text-sm text-text-muted">({streak} streak)</span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
