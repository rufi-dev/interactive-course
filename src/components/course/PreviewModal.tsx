import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Course } from '../../data/courses';

interface PreviewModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

export function PreviewModal({ course, isOpen, onClose }: PreviewModalProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const lessons = course.lessons ?? [
    { id: '1', title: 'Introduction', duration: '8:20' },
    { id: '2', title: 'Core concepts', duration: '12:00' },
  ];
  const videoId = course.videoId ?? 'wT1Qjk3RYrY';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.dialog
            open={isOpen}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-glass-border bg-elevated shadow-soft focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-glass-border px-6 py-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Preview: {course.title}
              </h2>
              <button
                onClick={onClose}
                className="focus-ring rounded p-2 text-text-muted hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="aspect-video overflow-hidden rounded-xl bg-black">
                <iframe
                  title="Course preview"
                  src={`https://www.youtube.com/embed/${videoId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
              <h3 className="mt-4 font-medium text-white">Key lessons</h3>
              <ul className="mt-2 space-y-2">
                {lessons.slice(0, 5).map((l) => (
                  <li key={l.id} className="flex justify-between text-sm text-text-secondary">
                    <span>{l.title}</span>
                    <span>{l.duration}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.dialog>
        </>
      )}
    </AnimatePresence>
  );
}
