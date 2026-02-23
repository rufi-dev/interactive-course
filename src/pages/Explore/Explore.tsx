import { useState } from 'react';
import { CourseGalaxy3D } from '../../scenes/CourseGalaxy3D';
import { CourseCardPremium } from '../../components/landing/CourseCardPremium';
import { allCourses } from '../../data/courses';
import { getCoursesWithStorage } from '../../data/useCourseWithStorage';
import type { Category } from '../../data/courses';

export function Explore() {
  const [category, setCategory] = useState<Category | null>(null);
  const [search, setSearch] = useState('');
  const coursesWithStorage = getCoursesWithStorage(allCourses);
  const filtered = coursesWithStorage.filter((c) => {
    const matchCat = !category || c.category === category;
    const matchSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <h1 className="font-display text-display-lg font-bold text-white">Explore</h1>
        <p className="mt-2 text-text-secondary">
          Choose a category or browse all courses.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <input
            type="search"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="focus-ring rounded-xl border border-glass-border bg-surface px-4 py-2.5 text-white placeholder:text-text-muted"
          />
          {(['Databases', 'Web', 'AI', 'DevOps'] as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(category === cat ? null : cat)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-accent-cyan text-canvas'
                  : 'border border-glass-border bg-surface text-text-secondary hover:border-accent-cyan/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mx-auto mt-12 h-[320px] max-w-content px-6 lg:px-8">
        <CourseGalaxy3D onSelectCategory={setCategory} selectedCategory={category} />
      </div>
      <section className="mx-auto mt-16 max-w-content px-6 lg:px-8">
        <h2 className="font-display text-display-md font-bold text-white">Courses</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course, i) => (
            <CourseCardPremium key={course.id} course={course} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
