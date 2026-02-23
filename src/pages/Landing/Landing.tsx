import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeroWithOrb } from '../../components/landing/HeroWithOrb';
import { SocialProofCounters } from '../../components/landing/SocialProofCounters';
import { TrustedBy } from '../../components/landing/TrustedBy';
import { CategoriesStrip } from '../../components/landing/CategoriesStrip';
import { CourseCardPremium } from '../../components/landing/CourseCardPremium';
import { CourseCarousel } from '../../components/landing/CourseCarousel';
import { PathCard } from '../../components/landing/PathCard';
import { HowItWorks } from '../../components/landing/HowItWorks';
import { WhyLearnXCard } from '../../components/landing/WhyLearnXCard';
import { TestimonialCarousel } from '../../components/landing/TestimonialCarousel';
import { CtaSection } from '../../components/landing/CtaSection';
import { featuredCourses, allCourses } from '../../data/courses';
import { getCoursesWithStorage } from '../../data/useCourseWithStorage';
import { learningPaths } from '../../data/paths';

const whyItems = [
  {
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80',
    title: 'Learn by doing',
    description: 'Every course includes real projects you can ship. No theory-only fluff.',
  },
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
    title: 'Paths that map to jobs',
    description: 'Structured paths from zero to hire: NoSQL, Web, System Design.',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    title: 'Premium experience',
    description: 'Clean UI, 3D touches, and quizzes that feel like a game—without the clutter.',
  },
];

export function Landing() {
  return (
    <>
      <HeroWithOrb />
      <SocialProofCounters />
      <TrustedBy />
      <CategoriesStrip />
      <motion.section
        className="py-24"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <h2 className="font-display text-display-lg font-bold text-white">
            Featured courses
          </h2>
          <p className="mt-3 text-text-secondary">
            Start with our most popular NoSQL and backend courses.
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {getCoursesWithStorage(featuredCourses).map((course, i) => (
              <CourseCardPremium key={course.id} course={course} index={i} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/explore"
              className="focus-ring text-sm font-semibold text-accent-cyan hover:underline"
            >
              View all courses
            </Link>
          </div>
        </div>
      </motion.section>
      <CourseCarousel
        title="Popular this week"
        subtitle="Trending courses learners are taking right now."
        courses={allCourses}
        showCount={3}
      />
      <motion.section
        className="py-24"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <h2 className="font-display text-display-lg font-bold text-white">
            Test your skills
          </h2>
          <p className="mt-3 text-text-secondary">
            Timed quizzes with instant feedback, XP, streaks, and review for wrong answers.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/quiz"
              className="focus-ring inline-flex items-center rounded-xl border border-accent-cyan/40 bg-accent-cyan/10 px-6 py-4 font-semibold text-accent-cyan transition-all hover:bg-accent-cyan/20 hover:border-accent-cyan/60"
            >
              Browse quizzes
            </Link>
            <Link
              to="/quiz/nosql-basics"
              className="focus-ring inline-flex items-center rounded-xl border border-glass-border bg-elevated/80 px-6 py-4 font-semibold text-white transition-all hover:border-accent-cyan/30"
            >
              NoSQL Fundamentals
            </Link>
          </div>
        </div>
      </motion.section>
      <motion.section
        className="border-y border-glass-border bg-surface/30 py-24"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <h2 className="font-display text-display-lg font-bold text-white">
            Learning paths
          </h2>
          <p className="mt-3 text-text-secondary">
            Follow a path from start to finish and build a portfolio.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {learningPaths.map((path, i) => (
              <PathCard key={path.id} path={path} index={i} />
            ))}
          </div>
        </div>
      </motion.section>
      <HowItWorks />
      <motion.section
        className="py-24"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <h2 className="font-display text-display-lg font-bold text-white">
            Why LearnX Pro
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {whyItems.map((item, i) => (
              <WhyLearnXCard
                key={item.title}
                image={item.image}
                title={item.title}
                description={item.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </motion.section>
      <TestimonialCarousel />
      <CtaSection />
    </>
  );
}
