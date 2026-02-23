import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAllQuizzes } from '../../data/quizQuestions';
import type { Quiz } from '../../quiz/types';

function QuizCard({ quiz, index }: { quiz: Quiz; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className="rounded-2xl border border-glass-border bg-elevated/80 p-6 transition-all duration-small hover:border-accent-cyan/20 hover:shadow-glow-sm"
    >
      <Link to={`/quiz/${quiz.id}`} className="focus-ring block">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-white">{quiz.title}</h2>
            {quiz.description && (
              <p className="mt-2 text-sm text-text-secondary">{quiz.description}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="text-text-muted">{quiz.questions.length} questions</span>
              {quiz.difficulty && (
                <span className="rounded-md bg-surface px-2 py-0.5 text-text-secondary">
                  {quiz.difficulty}
                </span>
              )}
              {quiz.timeLimitPerQuestion != null && quiz.timeLimitPerQuestion > 0 && (
                <span className="text-text-muted">{quiz.timeLimitPerQuestion}s per question</span>
              )}
              <span className="text-accent-cyan">{quiz.xpPerCorrect} XP per correct</span>
            </div>
          </div>
          <span className="rounded-md bg-accent-cyan/15 px-4 py-2 text-sm font-semibold text-accent-cyan">
            Start
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function QuizList() {
  const quizzes = getAllQuizzes();

  return (
    <div className="pt-24 pb-16" id="main-content">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.h1
          className="font-display text-display-lg font-bold text-white"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Quizzes
        </motion.h1>
        <motion.p
          className="mt-2 text-text-secondary"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          Test your knowledge. Timed modes, XP, and streaks available.
        </motion.p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quizzes.map((quiz, i) => (
            <QuizCard key={quiz.id} quiz={quiz} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
