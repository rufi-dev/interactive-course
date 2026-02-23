import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseBySlug } from '../../data/courses';
import { motion } from 'framer-motion';
import { getNotes, setNotes, type NoteItem } from '../../store/localStorage';
import { setCourseProgress, getProgress } from '../../store/localStorage';

const TABS = ['Notes', 'Resources', 'Transcript', 'Discussion'] as const;

export function Player() {
  const { courseSlug } = useParams<{ courseSlug: string }>();
  const course = courseSlug ? getCourseBySlug(courseSlug) : undefined;
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Notes');
  const [focusMode, setFocusMode] = useState(false);
  const [searchLessons, setSearchLessons] = useState('');
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [noteInput, setNoteInput] = useState('');

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-text-muted">Course not found.</p>
        <Link to="/explore" className="ml-4 text-accent-cyan">Explore</Link>
      </div>
    );
  }

  const lessons = course.lessons ?? [
    { id: '1', title: 'Introduction to NoSQL', duration: '8:20' },
    { id: '2', title: 'Installing MongoDB', duration: '12:00' },
    { id: '3', title: 'CRUD operations', duration: '18:40' },
  ];
  const filteredLessons = searchLessons
    ? lessons.filter((l) => l.title.toLowerCase().includes(searchLessons.toLowerCase()))
    : lessons;
  const currentLesson = lessons[currentLessonIndex];
  const videoId = currentLesson?.videoId ?? (currentLessonIndex === 0 ? course.videoId : undefined) ?? 'wT1Qjk3RYrY';
  const lessonKey = `${course.id}-${currentLesson?.id ?? '0'}`;
  const savedNotes = getNotes(lessonKey);

  useEffect(() => {
    const progress = getProgress();
    const p = progress[course.id];
    const idx = lessons.findIndex((l) => l.id === p?.lastLessonId);
    if (idx >= 0) setCurrentLessonIndex(idx);
  }, [course.id, lessons]);

  const handleLessonSelect = (index: number) => {
    setCurrentLessonIndex(index);
    const progress = Math.round(((index + 1) / lessons.length) * 100);
    setCourseProgress(course.id, { progress, lastLessonId: lessons[index].id });
  };

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    const newNote: NoteItem = { id: Date.now().toString(), time: 0, text: noteInput.trim() };
    setNotes(lessonKey, [...savedNotes, newNote]);
    setNoteInput('');
  };

  return (
    <div
      className={`flex h-screen flex-col pt-16 ${focusMode ? 'bg-canvas' : ''}`}
      id="main-content"
    >
      <div className="flex flex-1 overflow-hidden">
        <div
          className={`flex flex-col transition-all duration-medium ${
            focusMode ? 'w-full' : 'w-full lg:w-[65%]'
          }`}
        >
          <div className="relative aspect-video bg-black">
            <iframe
              title="Lesson video"
              src={`https://www.youtube.com/embed/${videoId}?rel=0`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
            <div className="absolute bottom-4 left-4 right-4 flex gap-2">
              {[0.2, 0.5, 0.8].map((p) => (
                <button
                  key={p}
                  className="h-1 flex-1 rounded bg-white/30 hover:bg-white/50"
                  title={`Checkpoint at ${Math.round(p * 100)}%`}
                />
              ))}
            </div>
            <button
              onClick={() => setFocusMode(!focusMode)}
              className="absolute right-4 top-4 rounded-md bg-elevated/90 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm hover:bg-elevated"
            >
              {focusMode ? 'Exit focus' : 'Focus mode'}
            </button>
          </div>
          <div className="flex border-b border-glass-border bg-surface/50">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`focus-ring px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab ? 'text-accent-cyan border-b-2 border-accent-cyan' : 'text-text-muted hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-auto p-6">
            {activeTab === 'Notes' && (
              <div>
                <p className="text-text-muted">Notes for this lesson (saved in browser).</p>
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                    placeholder="Add a note..."
                    className="flex-1 rounded-lg border border-glass-border bg-surface px-3 py-2 text-sm text-white placeholder:text-text-muted"
                  />
                  <button
                    type="button"
                    onClick={handleAddNote}
                    className="rounded-md bg-accent-cyan px-4 py-2 text-sm font-medium text-canvas"
                  >
                    Add
                  </button>
                </div>
                <ul className="mt-4 space-y-2">
                  {savedNotes.map((n) => (
                    <li key={n.id} className="rounded-lg border border-glass-border bg-surface/50 px-3 py-2 text-sm text-text-secondary">
                      {n.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'Resources' && (
              <p className="text-text-muted">Resources and downloads.</p>
            )}
            {activeTab === 'Transcript' && (
              <p className="text-text-muted">Transcript will appear here.</p>
            )}
            {activeTab === 'Discussion' && (
              <p className="text-text-muted">Discussion thread.</p>
            )}
          </div>
        </div>
        {!focusMode && (
          <motion.aside
            initial={false}
            animate={{ width: '35%' }}
            className="hidden flex-col border-l border-glass-border bg-surface/30 lg:flex"
          >
            <div className="border-b border-glass-border p-4">
              <h2 className="font-display text-lg font-semibold text-white">{course.title}</h2>
              <input
                type="search"
                placeholder="Search lessons..."
                value={searchLessons}
                onChange={(e) => setSearchLessons(e.target.value)}
                className="mt-3 w-full rounded-lg border border-glass-border bg-elevated px-3 py-2 text-sm text-white placeholder:text-text-muted"
              />
            </div>
            <ul className="flex-1 overflow-auto p-2">
              {filteredLessons.map((lesson, i) => {
                const idx = lessons.indexOf(lesson);
                const isActive = idx === currentLessonIndex;
                return (
                  <li key={lesson.id}>
                    <button
                      onClick={() => handleLessonSelect(idx)}
                      className={`focus-ring w-full rounded-lg px-3 py-2.5 text-left text-sm ${isActive ? 'bg-accent-cyan/15 text-accent-cyan' : 'text-text-secondary hover:bg-elevated hover:text-white'}`}
                    >
                      <span className="font-medium">{lesson.title}</span>
                      <span className="ml-2 text-text-muted">{lesson.duration}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-glass-border p-2">
              <div className="rounded-lg border border-glass-border bg-elevated/50 p-3 text-xs text-text-muted">
                AI helper — ask a question
              </div>
            </div>
          </motion.aside>
        )}
      </div>
    </div>
  );
}
