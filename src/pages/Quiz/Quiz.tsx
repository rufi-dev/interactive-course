import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { getQuizById } from '../../data/quizQuestions';
import { updateStreak } from '../../store/localStorage';
import { useQuizStore } from '../../quiz/quizStore';
import { QuizChamber } from '../../scenes/QuizChamber';
import { QuestionCard3D } from '../../components/quiz/QuestionCard3D';
import { XPToast } from '../../components/quiz/XPToast';
import { StreakBadge } from '../../components/quiz/StreakBadge';
import { MCQQuestion } from '../../components/quiz/questions/MCQQuestion';
import { DragDropQuestion } from '../../components/quiz/questions/DragDropQuestion';
import { MatchPairsQuestion } from '../../components/quiz/questions/MatchPairsQuestion';
import { ScenarioQuestion } from '../../components/quiz/questions/ScenarioQuestion';
import type { QuizQuestion, MCQuestion, DragDropQuestion as DQ, MatchPairsQuestion as MQ, ScenarioQuestion as SQ } from '../../quiz/types';
import { motion, AnimatePresence } from 'framer-motion';

function getTypeLabel(t: QuizQuestion['type']): string {
  const map: Record<string, string> = {
    multiple_choice_single: 'Multiple choice',
    multiple_choice_multi: 'Multiple choice (multi)',
    drag_drop: 'Ordering',
    match_pairs: 'Match pairs',
    scenario: 'Scenario',
  };
  return map[t] ?? t;
}

function checkCorrect(question: QuizQuestion, selectedIds: string[], dragOrder?: string[], matchPairs?: Record<string, string>): boolean {
  if (question.type === 'multiple_choice_single' || question.type === 'multiple_choice_multi') {
    const q = question as MCQuestion;
    const correctIds = q.options.filter((o) => o.correct).map((o) => o.id);
    if (question.type === 'multiple_choice_single') {
      return selectedIds.length === 1 && correctIds.length === 1 && correctIds[0] === selectedIds[0];
    }
    return correctIds.length === selectedIds.length && correctIds.every((id) => selectedIds.includes(id));
  }
  if (question.type === 'scenario') {
    const q = question as SQ;
    const correctOpt = q.options.find((o) => o.correct);
    return correctOpt != null && selectedIds.length === 1 && selectedIds[0] === correctOpt.id;
  }
  if (question.type === 'drag_drop') {
    const q = question as DQ;
    const order = dragOrder ?? [];
    return q.correctOrder.length === order.length && q.correctOrder.every((v, i) => v === order[i]);
  }
  if (question.type === 'match_pairs') {
    const q = question as MQ;
    if (!matchPairs) return false;
    return q.pairs.every((p) => matchPairs[p.left] === p.right);
  }
  return false;
}

export function Quiz() {
  const { quizId } = useParams<{ quizId: string }>();
  const quiz = quizId ? getQuizById(quizId) : undefined;
  const {
    state,
    setState,
    currentIndex,
    setCurrentIndex,
    selectedIds,
    setSelectedIds,
    correct,
    setCorrect,
    addXP,
    advanceStreak,
    resetStreak,
    addCorrect,
    totalXP,
    streak,
    correctCount,
    perfectRun,
    setPerfectRun,
    reset,
  } = useQuizStore();

  const [dragOrder, setDragOrder] = useState<string[]>([]);
  const [matchPairs, setMatchPairs] = useState<Record<string, string>>({});
  const [showXP, setShowXP] = useState(false);
  const [correctJustNow, setCorrectJustNow] = useState<boolean | null>(null);
  const [answerHistory, setAnswerHistory] = useState<Array<{ index: number; correct: boolean; question: string; explanation?: string }>>([]);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [showReview, setShowReview] = useState(false);
  const timeLimit = quiz?.timeLimitPerQuestion ?? 60;

  useEffect(() => {
    if (!quiz) return;
    reset();
    setAnswerHistory([]);
    setState('loading');
    const t = setTimeout(() => setState('question'), 400);
    return () => clearTimeout(t);
  }, [quiz?.id]);

  useEffect(() => {
    if (state === 'question' && timeLimit > 0) {
      setTimeLeft(timeLimit);
    } else if (state !== 'question') {
      setTimeLeft(null);
    }
  }, [state, currentIndex, timeLimit]);

  useEffect(() => {
    if (state !== 'question' || timeLeft === null || timeLimit <= 0) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev == null || prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [state, currentIndex, timeLimit]);

  useEffect(() => {
    if (state === 'question' && timeLeft === 0 && timeLimit > 0 && quiz && quiz.questions[currentIndex]) {
      setCorrect(false);
      setState('feedback');
    }
  }, [timeLeft, state, timeLimit, quiz, currentIndex, setCorrect, setState]);

  useEffect(() => {
    if (state === 'feedback') {
      setCorrectJustNow(correct);
      if (correct) {
        addCorrect();
        addXP(quiz?.xpPerCorrect ?? 50);
        advanceStreak();
        setShowXP(true);
        const hide = setTimeout(() => setShowXP(false), 2000);
        return () => clearTimeout(hide);
      } else {
        resetStreak();
      }
    }
  }, [state, correct]);

  if (!quiz) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas text-white">
        <div>
          <p>Quiz not found.</p>
          <Link to="/explore" className="text-accent-cyan">Explore</Link>
        </div>
      </div>
    );
  }

  const questions = quiz.questions;
  const currentQ = questions[currentIndex];
  const progress = questions.length ? (currentIndex + (state === 'feedback' ? (correct ? 1 : 0) : 0)) / questions.length : 0;
  const showResult = state === 'feedback';
  const canSubmit =
    state === 'question' &&
    currentQ &&
    (currentQ.type === 'multiple_choice_single' || currentQ.type === 'multiple_choice_multi' || currentQ.type === 'scenario'
      ? selectedIds.length > 0
      : currentQ.type === 'drag_drop'
        ? dragOrder.length === (currentQ as DQ).items.length
        : currentQ.type === 'match_pairs'
          ? Object.keys(matchPairs).length === (currentQ as MQ).pairs.length
          : false);

  const handleSubmit = () => {
    if (!currentQ || !canSubmit) return;
    const isCorrect = checkCorrect(currentQ, selectedIds, dragOrder, matchPairs);
    setCorrect(isCorrect);
    setState('feedback');
  };

  const handleNext = () => {
    if (currentQ) {
      setAnswerHistory((prev) => [
        ...prev,
        { index: currentIndex, correct: correct ?? false, question: currentQ.question, explanation: currentQ.explanation },
      ]);
    }
    setCorrectJustNow(null);
    setCorrect(null);
    setSelectedIds([]);
    setDragOrder([]);
    setMatchPairs({});
    if (currentIndex >= questions.length - 1) {
      setPerfectRun(correctCount === questions.length);
      setState('result');
    } else {
      setCurrentIndex(currentIndex + 1);
      setState('question');
    }
  };

  if (state === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white"
        >
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-accent-cyan border-t-transparent mx-auto" />
          <p className="mt-4">Loading quiz...</p>
        </motion.div>
      </div>
    );
  }

  if (state === 'result') {
    const totalCorrect = correctCount;
    const totalQ = questions.length;
    const scorePct = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
    if (totalCorrect > 0) updateStreak();
    return (
      <div className="flex min-h-screen flex-col items-center bg-canvas px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl"
        >
          <div className="rounded-2xl border border-glass-border bg-elevated/90 p-8 text-center backdrop-blur-sm">
            <h1 className="font-display text-2xl font-bold text-white">Quiz complete</h1>
            <p className="mt-1 text-text-secondary">{quiz.title}</p>
            {quiz.difficulty && (
              <span className="mt-2 inline-block rounded-full bg-surface px-3 py-0.5 text-xs font-medium text-text-muted">
                {quiz.difficulty}
              </span>
            )}
            <div className="mt-8 flex justify-center">
              <div className="relative h-28 w-28">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="2.5"
                  />
                  <motion.path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={scorePct >= 70 ? '#34d399' : scorePct >= 50 ? '#00D4FF' : '#f87171'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: '0 100' }}
                    animate={{ strokeDasharray: `${scorePct} 100` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-2xl font-bold text-white">{scorePct}%</span>
                  <span className="text-xs text-text-muted">{totalCorrect}/{totalQ}</span>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xl font-semibold text-accent-cyan">+{totalXP} XP</p>
            {perfectRun && (
              <p className="mt-2 text-sm font-medium text-emerald-400">Perfect run</p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to={`/quiz/${quiz.id}`}
                className="rounded-xl bg-accent-cyan px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
              >
                Retry
              </Link>
              <Link
                to="/quiz"
                className="rounded-xl border border-glass-border px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-cyan/40 hover:bg-elevated"
              >
                More quizzes
              </Link>
              <Link
                to="/dashboard"
                className="rounded-xl border border-glass-border px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-cyan/40 hover:bg-elevated"
              >
                Dashboard
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => setShowReview(!showReview)}
              className="flex w-full items-center justify-between rounded-xl border border-glass-border bg-elevated/60 px-5 py-4 text-left transition-colors hover:border-accent-cyan/30 hover:bg-elevated/80"
            >
              <span className="font-semibold text-white">Review your answers</span>
              <span className="text-sm text-text-muted">{answerHistory.length} questions</span>
            </button>
            <AnimatePresence>
              {showReview && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 space-y-3">
                    {answerHistory.map((a, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className={`rounded-xl border px-5 py-4 ${
                          a.correct
                            ? 'border-emerald-500/20 bg-emerald-500/5'
                            : 'border-red-500/20 bg-red-500/5'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                              a.correct ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {a.index + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium leading-snug text-white">{a.question}</p>
                            {a.explanation && (
                              <p className="mt-3 border-t border-white/5 pt-3 text-sm leading-relaxed text-text-secondary">
                                {a.explanation}
                              </p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-canvas" id="main-content">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <QuizChamber progress={progress} correctJustNow={correctJustNow} />
        </Canvas>
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-24">
        <div className="mb-6 flex w-full max-w-2xl items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-4">
            <span className="text-sm text-text-muted">
              Question {currentIndex + 1} of {questions.length}
            </span>
            {timeLeft !== null && timeLimit > 0 && (
              <span className={`text-sm font-mono ${timeLeft <= 10 ? 'text-red-400' : 'text-text-muted'}`}>
                {timeLeft}s
              </span>
            )}
            <StreakBadge streak={streak} />
          </div>
          <div className="h-2 w-32 overflow-hidden rounded-full bg-surface">
            <motion.div
              className="h-full bg-accent-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {currentQ && (
            <div className="w-full max-w-2xl">
              <QuestionCard3D
                question={currentQ.question}
                typeLabel={getTypeLabel(currentQ.type)}
              >
                {(currentQ.type === 'multiple_choice_single' || currentQ.type === 'multiple_choice_multi') && (
                  <MCQQuestion
                    question={currentQ as MCQuestion}
                    selectedIds={selectedIds}
                    showResult={showResult}
                    correct={correct}
                    onSelect={(ids) => setSelectedIds(ids)}
                  />
                )}
                {currentQ.type === 'scenario' && (
                  <ScenarioQuestion
                    question={currentQ as SQ}
                    selectedIds={selectedIds}
                    showResult={showResult}
                    correct={correct}
                    onSelect={(id) => setSelectedIds([id])}
                  />
                )}
                {currentQ.type === 'drag_drop' && (
                  <DragDropQuestion
                    question={currentQ as DQ}
                    showResult={showResult}
                    correct={correct}
                    onSelectOrder={(order) => setDragOrder(order)}
                  />
                )}
                {currentQ.type === 'match_pairs' && (
                  <MatchPairsQuestion
                    question={currentQ as MQ}
                    showResult={showResult}
                    correct={correct}
                    onSelect={(p) => setMatchPairs(p)}
                  />
                )}
              </QuestionCard3D>
            </div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex w-full max-w-2xl justify-end gap-3">
          {state === 'question' && (
            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="rounded-md bg-accent-cyan px-6 py-2.5 font-semibold text-canvas disabled:opacity-50"
            >
              Submit
            </button>
          )}
          {state === 'feedback' && (
            <>
              {currentQ?.explanation && (
                <p className="mr-auto max-w-md text-sm text-text-muted">{currentQ.explanation}</p>
              )}
              <button
                onClick={handleNext}
                className="rounded-md bg-accent-cyan px-6 py-2.5 font-semibold text-canvas"
              >
                {currentIndex >= questions.length - 1 ? 'See results' : 'Next'}
              </button>
            </>
          )}
        </div>
      </div>
      <XPToast xp={quiz.xpPerCorrect} visible={showXP} streak={streak} />
    </div>
  );
}
