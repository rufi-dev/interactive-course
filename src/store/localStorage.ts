const KEYS = {
  USER: 'learnx_user',
  ENROLLED: 'learnx_enrolled',
  PROGRESS: 'learnx_progress',
  NOTES: 'learnx_notes',
  STREAK: 'learnx_streak',
} as const;

export interface StoredUser {
  email: string;
  name?: string;
  token: string;
}

export function getStoredUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem(KEYS.USER);
    if (!raw) return null;
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: StoredUser): void {
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export function clearStoredUser(): void {
  localStorage.removeItem(KEYS.USER);
}

export function getEnrolledCourseIds(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.ENROLLED);
    if (!raw) return [];
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

export function addEnrolledCourseId(courseId: string): void {
  const ids = getEnrolledCourseIds();
  if (ids.includes(courseId)) return;
  localStorage.setItem(KEYS.ENROLLED, JSON.stringify([...ids, courseId]));
}

export interface CourseProgress {
  progress: number;
  lastLessonId?: string;
}

export function getProgress(): Record<string, CourseProgress> {
  try {
    const raw = localStorage.getItem(KEYS.PROGRESS);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, CourseProgress>;
  } catch {
    return {};
  }
}

export function setCourseProgress(courseId: string, data: CourseProgress): void {
  const all = getProgress();
  all[courseId] = data;
  localStorage.setItem(KEYS.PROGRESS, JSON.stringify(all));
}

export interface NoteItem {
  time: number;
  text: string;
  id: string;
}

export function getNotes(lessonKey: string): NoteItem[] {
  try {
    const raw = localStorage.getItem(KEYS.NOTES);
    if (!raw) return [];
    const obj = JSON.parse(raw) as Record<string, NoteItem[]>;
    return obj[lessonKey] ?? [];
  } catch {
    return [];
  }
}

export function setNotes(lessonKey: string, notes: NoteItem[]): void {
  const raw = localStorage.getItem(KEYS.NOTES);
  const obj = raw ? (JSON.parse(raw) as Record<string, NoteItem[]>) : {};
  obj[lessonKey] = notes;
  localStorage.setItem(KEYS.NOTES, JSON.stringify(obj));
}

export function getStreak(): { count: number; lastDate: string } {
  try {
    const raw = localStorage.getItem(KEYS.STREAK);
    if (!raw) return { count: 0, lastDate: '' };
    return JSON.parse(raw);
  } catch {
    return { count: 0, lastDate: '' };
  }
}

export function updateStreak(): number {
  const today = new Date().toDateString();
  const prev = getStreak();
  if (prev.lastDate === today) return prev.count;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const nextCount = prev.lastDate === yesterday ? prev.count + 1 : 1;
  localStorage.setItem(KEYS.STREAK, JSON.stringify({ count: nextCount, lastDate: today }));
  return nextCount;
}
