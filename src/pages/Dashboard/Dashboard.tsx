import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { featuredCourses } from '../../data/courses';
import { getCourseWithStorage, getCoursesWithStorage } from '../../data/useCourseWithStorage';
import { getStreak } from '../../store/localStorage';

const weeklyData = [4, 2, 6, 3, 5, 7, 4];
const achievements = [
  { id: '1', name: 'NoSQL Ninja', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=120&q=80' },
  { id: '2', name: 'Indexing Master', image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=120&q=80' },
  { id: '3', name: 'First Steps', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=120&q=80' },
];

export function Dashboard() {
  const continueCourse = getCourseWithStorage(featuredCourses[0]);
  const progress = continueCourse.progress ?? 35;
  const streakData = getStreak();
  const recommended = getCoursesWithStorage(featuredCourses);

  return (
    <div className="pt-24 pb-16" id="main-content">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <h1 className="font-display text-display-md font-bold text-white">Dashboard</h1>
        <p className="mt-2 text-text-secondary">Welcome back. Here's your progress.</p>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-10"
        >
          <h2 className="font-display text-xl font-semibold text-white">Continue learning</h2>
          <Link
            to={`/learn/${continueCourse.slug}`}
            className="mt-4 flex flex-col overflow-hidden rounded-2xl border border-glass-border bg-elevated/80 transition-all duration-small hover:-translate-y-1 hover:border-accent-cyan/20 hover:shadow-glow-sm sm:flex-row"
          >
            <div className="h-40 w-full shrink-0 sm:w-64">
              <img
                src={continueCourse.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-center p-6">
              <h3 className="font-display text-lg font-semibold text-white">{continueCourse.title}</h3>
              <div className="mt-2 flex items-center gap-4">
                <div className="h-2 flex-1 max-w-[120px] overflow-hidden rounded-full bg-surface">
                  <motion.div
                    className="h-full bg-accent-cyan"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-sm text-text-muted">{progress}%</span>
              </div>
              <span className="mt-4 inline-block text-sm font-semibold text-accent-cyan">
                Resume
              </span>
            </div>
          </Link>
        </motion.section>

        <section className="mt-12 grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-glass-border bg-surface/50 p-6"
          >
            <h3 className="font-display text-lg font-semibold text-white">Weekly activity</h3>
            <div className="mt-4 flex items-end justify-between gap-2 h-24">
              {weeklyData.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${(h / 7) * 100}%` }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.05 }}
                  className="flex-1 rounded-t bg-accent-cyan/30 min-h-[8px]"
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-text-muted">Hours learned per day</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-col gap-4 rounded-2xl border border-glass-border bg-surface/50 p-6"
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full border border-glass-border">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=80&q=80" alt="" className="h-full w-full object-cover" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">Streak</h3>
                <p className="text-2xl font-bold text-accent-cyan">{streakData.count || 0} days</p>
              </div>
            </div>
            <div className="flex gap-2">
              {achievements.map((a) => (
                <span
                  key={a.id}
                  title={a.name}
                  className="flex h-12 w-12 overflow-hidden rounded-full border border-glass-border"
                >
                  <img src={a.image} alt={a.name} className="h-full w-full object-cover" />
                </span>
              ))}
            </div>
            <p className="text-xs text-text-muted">Achievements</p>
            <Link
              to="/quiz"
              className="mt-4 rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-4 py-2 text-sm font-semibold text-accent-cyan hover:bg-accent-cyan/20"
            >
              Browse quizzes
            </Link>
          </motion.div>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-white">Recommended for you</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.map((course) => (
              <Link
                key={course.id}
                to={`/course/${course.slug}`}
                className="focus-ring group rounded-2xl border border-glass-border bg-elevated/60 p-4 transition-all duration-small hover:-translate-y-1 hover:border-accent-cyan/20"
              >
                <img
                  src={course.image}
                  alt=""
                  className="aspect-video w-full rounded-lg object-cover"
                />
                <h3 className="mt-3 font-medium text-white group-hover:text-accent-cyan">{course.title}</h3>
                <p className="mt-1 text-sm text-text-muted">{course.duration}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
