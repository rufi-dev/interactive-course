import { motion } from 'framer-motion';

interface AnswerButtonProps {
  id: string;
  text: string;
  selected: boolean;
  correct: boolean | null;
  showResult: boolean;
  multi?: boolean;
  onSelect: () => void;
}

export function AnswerButton({
  id,
  text,
  selected,
  correct,
  showResult,
  multi,
  onSelect,
}: AnswerButtonProps) {
  const isCorrectOption = correct !== null;
  const isWrong = showResult && selected && !correct;
  const isRight = showResult && (correct || (selected && correct));

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={showResult}
      whileTap={!showResult ? { scale: 0.98 } : {}}
      className={`focus-ring w-full rounded-xl border px-5 py-4 text-left text-sm font-medium transition-all duration-small ${
        isWrong
          ? 'border-red-500/50 bg-red-500/10 text-red-400'
          : showResult && selected && correct
            ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
            : selected
              ? 'border-accent-cyan/50 bg-accent-cyan/10 text-white'
              : 'border-glass-border bg-surface/50 text-text-secondary hover:border-accent-cyan/30 hover:bg-elevated hover:text-white'
      }`}
    >
      <span className="flex items-center gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
            selected ? 'border-accent-cyan bg-accent-cyan/20' : 'border-glass-border'
          }`}
        >
          {multi ? (selected ? '☑' : '☐') : selected ? '●' : '○'}
        </span>
        {text}
      </span>
    </motion.button>
  );
}
