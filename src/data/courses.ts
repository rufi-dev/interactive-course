export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type Category = 'Databases' | 'Web' | 'AI' | 'DevOps';

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  instructor: { name: string; avatar: string };
  rating: number;
  reviewCount: number;
  studentCount: string;
  duration: string;
  difficulty: Difficulty;
  category: Category;
  image: string;
  /** YouTube video ID for preview / lesson player */
  videoId?: string;
  enrolled?: boolean;
  progress?: number;
  lessons?: { id: string; title: string; duration: string; videoId?: string }[];
  learnings?: string[];
  prerequisites?: string[];
  projects?: { id: string; title: string; description: string; icon: string }[];
}

export const nosqlCourses: Course[] = [
  {
    id: '1',
    slug: 'mongodb-complete-bootcamp',
    title: 'MongoDB Complete Bootcamp',
    description: 'From fundamentals to production: schema design, aggregation, indexing, and scaling.',
    instructor: { name: 'Alex Rivera', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
    rating: 4.9,
    reviewCount: 2840,
    studentCount: '52k',
    duration: '12h 40m',
    difficulty: 'Intermediate',
    category: 'Databases',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    videoId: 'wT1Qjk3RYrY',
    learnings: ['Document modeling', 'Aggregation pipeline', 'Index strategies', 'Replica sets & sharding'],
    prerequisites: ['Basic JavaScript or Python', 'Command line'],
    projects: [
      { id: 'p1', title: 'Build a NoSQL-backed API', description: 'REST API with MongoDB and Express', icon: 'api' },
      { id: 'p2', title: 'Caching layer with Redis', description: 'Add Redis for session and query cache', icon: 'cache' },
      { id: 'p3', title: 'Realtime chat with Firestore', description: 'Real-time chat using Firestore', icon: 'chat' },
    ],
    lessons: [
      { id: 'l1', title: 'Introduction to NoSQL', duration: '8:20' },
      { id: 'l2', title: 'Installing MongoDB', duration: '12:00' },
      { id: 'l3', title: 'CRUD operations', duration: '18:40' },
      { id: 'l4', title: 'Schema design patterns', duration: '22:15' },
      { id: 'l5', title: 'Aggregation pipeline', duration: '25:00' },
    ],
  },
  {
    id: '2',
    slug: 'firestore-firebase-production',
    title: 'Firestore & Firebase in Production',
    description: 'Ship real-time apps with Firestore: security rules, offline support, and scaling.',
    instructor: { name: 'Jordan Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan' },
    rating: 4.8,
    reviewCount: 1920,
    studentCount: '38k',
    duration: '10h 20m',
    difficulty: 'Intermediate',
    category: 'Databases',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    videoId: 'l2KJtC2jV-s',
    learnings: ['Security rules', 'Offline persistence', 'Real-time listeners', 'Data modeling for scale'],
    prerequisites: ['JavaScript basics'],
    projects: [
      { id: 'p1', title: 'Realtime chat with Firestore', description: 'Multi-room chat with presence', icon: 'chat' },
    ],
    lessons: [
      { id: 'l1', title: 'Firestore fundamentals', duration: '10:00' },
      { id: 'l2', title: 'Security rules', duration: '15:00' },
    ],
  },
  {
    id: '3',
    slug: 'redis-performance-mastery',
    title: 'Redis Performance Mastery',
    description: 'Caching, sessions, pub/sub, and Lua scripting for high-performance systems.',
    instructor: { name: 'Sam Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam' },
    rating: 4.9,
    reviewCount: 1560,
    studentCount: '28k',
    duration: '8h 50m',
    difficulty: 'Advanced',
    category: 'Databases',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    videoId: 'jgpVdJB2sKQ',
    learnings: ['Cache invalidation strategies', 'Data structures', 'Pub/Sub', 'Lua scripting'],
    prerequisites: ['Basic backend knowledge'],
    projects: [
      { id: 'p1', title: 'Caching layer with Redis', description: 'Implement cache-aside and TTL', icon: 'cache' },
    ],
    lessons: [
      { id: 'l1', title: 'Redis basics', duration: '12:00' },
      { id: 'l2', title: 'Cache invalidation', duration: '18:00' },
    ],
  },
  {
    id: '4',
    slug: 'cassandra-at-scale',
    title: 'Cassandra at Scale',
    description: 'Distributed writes, partition keys, and operational best practices.',
    instructor: { name: 'Morgan Taylor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=morgan' },
    rating: 4.7,
    reviewCount: 890,
    studentCount: '18k',
    duration: '14h 10m',
    difficulty: 'Advanced',
    category: 'Databases',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    learnings: ['Partition key design', 'Tunable consistency', 'Multi-DC replication', 'CQL'],
    prerequisites: ['Database fundamentals'],
    lessons: [],
    projects: [],
  },
  {
    id: '5',
    slug: 'nosql-vs-sql-architecture',
    title: 'NoSQL vs SQL: Architecture & Tradeoffs',
    description: 'When to choose which: CAP, consistency models, and migration strategies.',
    instructor: { name: 'Alex Rivera', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex2' },
    rating: 4.8,
    reviewCount: 2100,
    studentCount: '41k',
    duration: '6h 30m',
    difficulty: 'Beginner',
    category: 'Databases',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    learnings: ['CAP theorem', 'Consistency vs availability', 'Schema design tradeoffs'],
    prerequisites: [],
    lessons: [],
    projects: [],
  },
];

export const featuredCourses: Course[] = [nosqlCourses[0], nosqlCourses[1], nosqlCourses[2]];
export const allCourses: Course[] = nosqlCourses;

export function getCourseBySlug(slug: string): Course | undefined {
  return allCourses.find((c) => c.slug === slug);
}
