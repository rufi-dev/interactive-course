import type { ScenarioQuestion } from '../../../quiz/types';
import { AnswerButton } from '../AnswerButton';

interface ScenarioQuestionProps {
  question: ScenarioQuestion;
  selectedIds: string[];
  showResult: boolean;
  correct: boolean | null;
  onSelect: (id: string) => void;
}

export function ScenarioQuestion({
  question,
  selectedIds,
  showResult,
  correct,
  onSelect,
}: ScenarioQuestionProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-glass-border bg-surface/50 p-4 text-sm text-text-secondary">
        {question.scenario}
      </div>
      <div className="space-y-3">
        {question.options.map((opt) => (
          <AnswerButton
            key={opt.id}
            id={opt.id}
            text={opt.text}
            selected={selectedIds.includes(opt.id)}
            correct={showResult ? opt.correct : null}
            showResult={showResult}
            onSelect={() => onSelect(opt.id)}
          />
        ))}
      </div>
    </div>
  );
}
