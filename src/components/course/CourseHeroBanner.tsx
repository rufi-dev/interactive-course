import { Link } from 'react-router-dom';
import type { Course } from '../../data/courses';

interface CourseHeroBannerProps {
  course: Course;
  onPreview: () => void;
  onEnroll: () => void;
}

export function CourseHeroBanner({ course, onPreview, onEnroll }: CourseHeroBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-glass-border bg-surface/60 py-12 pl-6 pr-6 lg:py-16 lg:pl-12">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(139,92,246,0.06) 100%)`,
        }}
      />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="font-display text-display-md font-bold text-white">
            {course.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-text-secondary">
            <div className="flex items-center gap-2">
              <img
                src={course.instructor.avatar}
                alt=""
                className="h-8 w-8 rounded-full border border-glass-border object-cover"
              />
              <span>{course.instructor.name}</span>
            </div>
            <span>★ {course.rating} ({course.reviewCount.toLocaleString()} reviews)</span>
            <span>{course.duration}</span>
            <span className="rounded-md bg-elevated px-2 py-0.5 text-sm text-text-muted">
              {course.difficulty}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={onPreview}
              className="focus-ring rounded-md border border-glass-border bg-glass-fill px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent-cyan/30"
            >
              Preview
            </button>
            <button
              onClick={onEnroll}
              className="focus-ring inline-flex rounded-md bg-accent-cyan px-5 py-2.5 text-sm font-semibold text-canvas transition-all hover:shadow-glow-sm"
            >
              Enroll
            </button>
            <Link
              to="/quiz/nosql-basics"
              className="focus-ring inline-flex rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-5 py-2.5 text-sm font-semibold text-accent-cyan transition-colors hover:bg-accent-cyan/20"
            >
              Take quiz
            </Link>
          </div>
        </div>
        <div className="hidden lg:block">
          <img
            src={course.image}
            alt=""
            className="h-32 w-48 rounded-xl object-cover shadow-soft"
          />
        </div>
      </div>
    </div>
  );
}
