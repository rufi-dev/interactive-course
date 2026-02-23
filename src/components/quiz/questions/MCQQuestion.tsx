import type { MCQuestion } from '../../../quiz/types';
import { AnswerButton } from '../AnswerButton';

interface MCQQuestionProps {
  question: MCQuestion;
  selectedIds: string[];
  showResult: boolean;
  correct: boolean | null;
  onSelect: (ids: string[]) => void;
}

export function MCQQuestion({
  question,
  selectedIds,
  showResult,
  correct,
  onSelect,
}: MCQQuestionProps) {
  const multi = question.type === 'multiple_choice_multi';

  const toggle = (id: string) => {
    if (multi) {
      if (selectedIds.includes(id)) {
        onSelect(selectedIds.filter((x) => x !== id));
      } else {
        onSelect([...selectedIds, id]);
      }
    } else {
      onSelect([id]);
    }
  };

  return (
    <div className="space-y-3">
      {question.options.map((opt) => (
        <AnswerButton
          key={opt.id}
          id={opt.id}
          text={opt.text}
          selected={selectedIds.includes(opt.id)}
          correct={showResult ? opt.correct : null}
          showResult={showResult}
          multi={multi}
          onSelect={() => toggle(opt.id)}
        />
      ))}
    </div>
  );
}
