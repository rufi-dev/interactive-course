import { useState } from 'react';
import { motion } from 'framer-motion';
import type { MatchPairsQuestion as MQType } from '../../../quiz/types';

interface MatchPairsQuestionProps {
  question: MQType;
  showResult: boolean;
  correct: boolean | null;
  onSelect: (matched: Record<string, string>) => void;
}

export function MatchPairsQuestion({
  question,
  showResult,
  correct,
  onSelect,
}: MatchPairsQuestionProps) {
  const lefts = question.pairs.map((p) => p.left);
  const [shuffledRights] = useState(() =>
    [...question.pairs.map((p) => p.right)].sort(() => Math.random() - 0.5)
  );
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [draggedLeft, setDraggedLeft] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const handleDragStart = (left: string) => {
    if (matched[left]) return;
    setDraggedLeft(left);
  };

  const handleDragEnd = () => {
    setDraggedLeft(null);
    setDropTarget(null);
  };

  const handleDragOver = (e: React.DragEvent, right: string) => {
    e.preventDefault();
    if (Object.values(matched).includes(right)) return;
    setDropTarget(right);
  };

  const handleDragLeave = () => setDropTarget(null);

  const handleDrop = (e: React.DragEvent, right: string) => {
    e.preventDefault();
    setDropTarget(null);
    if (!draggedLeft || Object.values(matched).includes(right)) return;
    const next = { ...matched, [draggedLeft]: right };
    setMatched(next);
    setDraggedLeft(null);
    onSelect(next);
  };

  const pairedRights = new Set(Object.values(matched));

  if (showResult) {
    return (
      <div className="space-y-3">
        {question.pairs.map((p) => (
          <motion.div
            key={p.left}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3 ${
              matched[p.left] === p.right
                ? 'border-emerald-500/40 bg-emerald-500/5'
                : 'border-red-500/40 bg-red-500/5'
            }`}
          >
            <span className="font-medium text-white">{p.left}</span>
            <span className="text-text-muted">→</span>
            <span className={matched[p.left] === p.right ? 'text-emerald-400' : 'text-red-400'}>
              {matched[p.left] ?? '—'}
            </span>
            {matched[p.left] !== p.right && (
              <span className="text-sm text-text-muted">Correct: {p.right}</span>
            )}
          </motion.div>
        ))}
        {question.explanation && (
          <p className="mt-4 text-sm text-text-secondary">{question.explanation}</p>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-text-muted">
          Drag to match
        </p>
        <div className="space-y-2">
          {lefts.map((left) => (
            <div
              key={left}
              draggable={!matched[left]}
              onDragStart={() => handleDragStart(left)}
              onDragEnd={handleDragEnd}
              className={`cursor-grab rounded-xl border px-4 py-3 transition-all active:cursor-grabbing ${
                matched[left]
                  ? 'border-glass-border bg-surface/30 opacity-60'
                  : draggedLeft === left
                    ? 'border-accent-cyan/60 bg-accent-cyan/10 opacity-90'
                    : 'border-glass-border bg-elevated/80 hover:border-accent-cyan/30'
              }`}
            >
              <span className="text-sm font-medium text-white">{left}</span>
              {matched[left] && (
                <span className="ml-2 text-xs text-text-muted">→ {matched[left]}</span>
              )}
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-text-muted">
          Drop here
        </p>
        <div className="space-y-2">
          {shuffledRights.map((right) => {
            const used = pairedRights.has(right);
            const isTarget = dropTarget === right;
            return (
              <div
                key={right}
                onDragOver={(e) => handleDragOver(e, right)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, right)}
                className={`rounded-xl border px-4 py-3 transition-all ${
                  used
                    ? 'border-glass-border bg-surface/30'
                    : isTarget
                      ? 'border-accent-cyan bg-accent-cyan/15'
                      : 'border-dashed border-glass-border bg-surface/20 hover:border-accent-cyan/40'
                }`}
              >
                <span className="text-sm text-text-secondary">{right}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
