import { useState, useEffect } from 'react';
import type { DragDropQuestion } from '../../../quiz/types';

interface DragDropQuestionProps {
  question: DragDropQuestion;
  showResult: boolean;
  correct: boolean | null;
  onSelectOrder: (order: string[]) => void;
}

export function DragDropQuestion({
  question,
  showResult,
  correct,
  onSelectOrder,
}: DragDropQuestionProps) {
  const [order, setOrder] = useState<string[]>(
    () => [...question.items].sort(() => Math.random() - 0.5)
  );
  const [dragged, setDragged] = useState<string | null>(null);

  useEffect(() => {
    onSelectOrder(order);
  }, [order]);

  const move = (from: number, to: number) => {
    const next = [...order];
    const [removed] = next.splice(from, 1);
    next.splice(to, 0, removed);
    setOrder(next);
    onSelectOrder(next);
  };

  const isCorrectOrder =
    order.length === question.correctOrder.length &&
    order.every((v, i) => v === question.correctOrder[i]);

  if (showResult) {
    return (
      <div className="space-y-2">
        {order.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className={`rounded-xl border px-4 py-3 ${
              item === question.correctOrder[i]
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-red-500/40 bg-red-500/10'
            }`}
          >
            <span className="text-sm font-medium text-white">{item}</span>
          </div>
        ))}
        {correct != null && (
          <p className="mt-4 text-sm text-text-muted">{question.explanation}</p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-text-muted">Drag to reorder (first → last)</p>
      {order.map((item, i) => (
        <div
          key={item}
          draggable
          onDragStart={() => setDragged(item)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => {
            if (dragged == null) return;
            const from = order.indexOf(dragged);
            if (from !== -1) move(from, i);
            setDragged(null);
          }}
          className={`cursor-grab rounded-xl border border-glass-border bg-surface/50 px-4 py-3 active:cursor-grabbing ${
            dragged === item ? 'opacity-50' : ''
          }`}
        >
          <span className="text-sm text-white">{item}</span>
        </div>
      ))}
    </div>
  );
}
