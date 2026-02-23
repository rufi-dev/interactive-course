import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Course } from '../../data/courses';
import { addEnrolledCourseId } from '../../store/localStorage';

interface CourseCardPremiumProps {
  course: Course;
  index?: number;
}

export function CourseCardPremium({ course, index = 0 }: CourseCardPremiumProps) {
  const navigate = useNavigate();

  const handleEnroll = (e: React.MouseEvent) => {
    e.preventDefault();
    addEnrolledCourseId(course.id);
    navigate(`/learn/${course.slug}`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-glass-border bg-elevated/80 transition-all duration-small ease-smooth hover:border-accent-cyan/20 hover:shadow-card-hover"
    >
      <Link to={`/course/${course.slug}`} className="focus-ring block outline-none">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={course.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-medium group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-elevated/90 via-transparent to-transparent opacity-60" />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-md bg-canvas/80 px-2 py-1 text-xs font-medium text-text-primary backdrop-blur-sm">
              {course.difficulty}
            </span>
            {course.enrolled && course.progress != null && (
              <span className="rounded-md bg-accent-cyan/20 px-2 py-1 text-xs font-medium text-accent-cyan">
                {Math.round(course.progress)}%
              </span>
            )}
          </div>
          {course.enrolled && (
            <div className="absolute bottom-3 right-3 h-10 w-10">
              <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#00D4FF"
                  strokeWidth="2"
                  strokeDasharray={`${(course.progress ?? 0) / 100 * 100}, 100`}
                  transition="stroke-dasharray 0.5s ease"
                />
              </svg>
            </div>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-white group-hover:text-accent-cyan/90">
            {course.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-text-muted">
            <span className="flex items-center gap-1">
              ★ {course.rating}
            </span>
            <span>{course.studentCount} students</span>
            <span>{course.duration}</span>
          </div>
          <div className="mt-4 flex gap-3" onClick={(e) => e.preventDefault()}>
            <Link
              to={`/course/${course.slug}`}
              className="rounded-md border border-glass-border px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:border-accent-cyan/30 hover:text-white"
            >
              Preview
            </Link>
            <button
              type="button"
              onClick={handleEnroll}
              className="rounded-md bg-accent-cyan/15 px-3 py-1.5 text-sm font-semibold text-accent-cyan hover:bg-accent-cyan/25"
            >
              Enroll
            </button>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
