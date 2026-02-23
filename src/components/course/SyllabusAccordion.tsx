import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Lesson {
  id: string;
  title: string;
  duration: string;
}

interface Section {
  title: string;
  lessons: Lesson[];
}

interface SyllabusAccordionProps {
  sections: Section[];
}

export function SyllabusAccordion({ sections }: SyllabusAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  const defaultSections: Section[] =
    sections.length > 0
      ? sections
      : [
          {
            title: 'Module 1: Foundations',
            lessons: [
              { id: '1', title: 'Introduction to NoSQL', duration: '8:20' },
              { id: '2', title: 'Installing MongoDB', duration: '12:00' },
              { id: '3', title: 'CRUD operations', duration: '18:40' },
            ],
          },
          {
            title: 'Module 2: Schema & Queries',
            lessons: [
              { id: '4', title: 'Schema design patterns', duration: '22:15' },
              { id: '5', title: 'Aggregation pipeline', duration: '25:00' },
            ],
          },
        ];

  return (
    <div className="space-y-2">
      {defaultSections.map((section, i) => (
        <div
          key={section.title}
          className="overflow-hidden rounded-xl border border-glass-border bg-surface/50"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="focus-ring flex w-full items-center justify-between px-5 py-4 text-left font-medium text-white"
          >
            {section.title}
            <motion.span
              animate={{ rotate: open === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              ▼
            </motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="border-t border-glass-border"
              >
                <ul className="divide-y divide-glass-border">
                  {section.lessons.map((lesson) => (
                    <li key={lesson.id}>
                      <div className="flex items-center justify-between px-5 py-3 text-text-secondary">
                        <span>{lesson.title}</span>
                        <span className="text-sm text-text-muted">{lesson.duration}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
