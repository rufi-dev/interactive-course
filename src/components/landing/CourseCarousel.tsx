import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Course } from '../../data/courses';
import { CourseCardPremium } from './CourseCardPremium';
import { getCoursesWithStorage } from '../../data/useCourseWithStorage';

interface CourseCarouselProps {
  title: string;
  subtitle?: string;
  courses: Course[];
  /** Number of cards visible at once (by breakpoint we handle with CSS) */
  showCount?: number;
}

export function CourseCarousel({ title, subtitle, courses, showCount = 3 }: CourseCarouselProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const maxIndex = Math.max(0, Math.ceil(courses.length / showCount) - 1);
  const withStorage = getCoursesWithStorage(courses);

  const go = (next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex(Math.max(0, Math.min(next, maxIndex)));
  };

  return (
    <section className="py-24 border-y border-glass-border bg-surface/20">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="font-display text-display-lg font-bold text-white">{title}</h2>
            {subtitle && <p className="mt-2 text-text-secondary">{subtitle}</p>}
          </div>
          {maxIndex > 0 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(index - 1)}
                disabled={index === 0}
                className="focus-ring rounded-lg border border-glass-border bg-elevated/80 p-2.5 text-white transition-all hover:border-accent-cyan/30 disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Previous slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                disabled={index >= maxIndex}
                className="focus-ring rounded-lg border border-glass-border bg-elevated/80 p-2.5 text-white transition-all hover:border-accent-cyan/30 disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Next slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>
        <div className="mt-10 overflow-hidden">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -80 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {withStorage.slice(index * showCount, index * showCount + showCount).map((course, i) => (
                <CourseCardPremium key={course.id} course={course} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        {maxIndex > 0 && (
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === index ? 'w-8 bg-accent-cyan' : 'w-2 bg-text-muted/50 hover:bg-text-muted'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
