import type { Quiz, QuizQuestion } from '../quiz/types';

export const nosqlQuizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple_choice_single',
    question: 'What is the main tradeoff between sharding and replication?',
    options: [
      { id: 'a', text: 'Sharding scales writes; replication scales reads and provides redundancy.', correct: true },
      { id: 'b', text: 'Replication scales writes; sharding only helps with storage.', correct: false },
      { id: 'c', text: 'They are the same concept with different names.', correct: false },
      { id: 'd', text: 'Sharding reduces latency; replication increases it.', correct: false },
    ],
    explanation: 'Sharding distributes data across nodes for write scalability; replication copies data for read scaling and fault tolerance.',
  },
  {
    id: 'q2',
    type: 'multiple_choice_single',
    question: 'When should you avoid adding an index on a field in MongoDB?',
    options: [
      { id: 'a', text: 'When the field is used in sort operations.', correct: false },
      { id: 'b', text: 'When the field is rarely queried and writes are heavy.', correct: true },
      { id: 'c', text: 'When the collection is small.', correct: false },
      { id: 'd', text: 'When the field is part of a compound key.', correct: false },
    ],
    explanation: 'Indexes speed up reads but slow down writes. For rarely-queried, write-heavy fields, the cost can outweigh the benefit.',
  },
  {
    id: 'q3',
    type: 'scenario',
    question: 'Choose the best architecture for the scenario.',
    scenario: 'You need a database for a real-time collaborative editor. Consistency is critical: all users must see the same state. A brief outage is acceptable during a partition.',
    options: [
      { id: 'a', text: 'AP system (e.g., Cassandra with eventual consistency)', correct: false },
      { id: 'b', text: 'CP system (e.g., MongoDB with majority read concern)', correct: true },
      { id: 'c', text: 'Single-node SQL database', correct: false },
      { id: 'd', text: 'In-memory cache only', correct: false },
    ],
    explanation: 'CAP: For consistency and partition tolerance (CP), choose a system that prioritizes consistency over availability during a partition.',
  },
  {
    id: 'q4',
    type: 'multiple_choice_single',
    question: 'Which Redis cache invalidation strategy is best when data changes infrequently but must be correct when read?',
    options: [
      { id: 'a', text: 'Write-through: update cache and DB together.', correct: true },
      { id: 'b', text: 'Lazy loading only: never invalidate, rely on TTL.', correct: false },
      { id: 'c', text: 'No cache; read from DB always.', correct: false },
      { id: 'd', text: 'Write-behind: update DB first, cache async.', correct: false },
    ],
    explanation: 'Write-through keeps cache and DB in sync on every write, so reads are correct and still benefit from cache.',
  },
  {
    id: 'q5',
    type: 'multiple_choice_single',
    question: 'A common Firestore data modeling pitfall is:',
    options: [
      { id: 'a', text: 'Using too many small documents.', correct: false },
      { id: 'b', text: 'Deeply nesting data that you need to query independently.', correct: true },
      { id: 'c', text: 'Using auto-generated document IDs.', correct: false },
      { id: 'd', text: 'Using security rules.', correct: false },
    ],
    explanation: 'Firestore does not support querying into nested collections like SQL JOINs. Model for flat, denormalized structures you can query directly.',
  },
  {
    id: 'q6',
    type: 'drag_drop',
    question: 'Order the stages of a MongoDB aggregation pipeline (first to last).',
    items: ['$match', '$group', '$sort', '$project'],
    correctOrder: ['$match', '$group', '$sort', '$project'],
    explanation: 'Typical order: filter ($match), group ($group), sort ($sort), shape output ($project).',
  },
  {
    id: 'q7',
    type: 'match_pairs',
    question: 'Match the NoSQL concept to its definition.',
    pairs: [
      { left: 'CAP theorem', right: 'A system can only guarantee 2 of Consistency, Availability, Partition tolerance' },
      { left: 'Sharding', right: 'Horizontal partitioning of data across nodes' },
      { left: 'Replication', right: 'Copying data across nodes for redundancy and read scaling' },
    ],
    explanation: 'CAP, sharding, and replication are core distributed DB concepts.',
  },
];

export const nosqlQuiz: Quiz = {
  id: 'nosql-basics',
  title: 'NoSQL Fundamentals',
  description: 'CAP, sharding, replication, indexing, and data modeling.',
  questions: nosqlQuizQuestions,
  xpPerCorrect: 50,
  timeLimitPerQuestion: 60,
  difficulty: 'Intermediate',
};

const redisQuizQuestions: QuizQuestion[] = [
  {
    id: 'r1',
    type: 'multiple_choice_single',
    question: 'What is the main advantage of cache-aside over write-through?',
    options: [
      { id: 'a', text: 'Cache-aside guarantees stronger consistency.', correct: false },
      { id: 'b', text: 'Cache-aside only loads data on read, reducing write load on the cache.', correct: true },
      { id: 'c', text: 'Write-through is always slower.', correct: false },
      { id: 'd', text: 'Cache-aside eliminates the need for a database.', correct: false },
    ],
    explanation: 'Cache-aside (lazy loading) populates the cache only when data is read, so unused keys never touch the cache.',
  },
  {
    id: 'r2',
    type: 'multiple_choice_single',
    question: 'Which Redis data structure is best for a rate limiter (e.g. 100 requests per minute per user)?',
    options: [
      { id: 'a', text: 'String with INCR and EXPIRE', correct: false },
      { id: 'b', text: 'Sorted set with timestamps as scores', correct: true },
      { id: 'c', text: 'List with LPUSH and LTRIM', correct: false },
      { id: 'd', text: 'Hash with user:id and count', correct: false },
    ],
    explanation: 'A sorted set with timestamps lets you remove old entries and count recent ones in one window.',
  },
  {
    id: 'r3',
    type: 'scenario',
    question: 'Choose the best approach.',
    scenario: 'You have a high-read, low-write product catalog. Data can be stale for up to 5 minutes. Cache size is limited.',
    options: [
      { id: 'a', text: 'Write-through cache with no TTL', correct: false },
      { id: 'b', text: 'Cache-aside with 5-minute TTL and LRU eviction', correct: true },
      { id: 'c', text: 'No cache; scale the database only', correct: false },
      { id: 'd', text: 'Write-behind with 1-hour TTL', correct: false },
    ],
    explanation: 'Cache-aside with TTL matches read-heavy, acceptable staleness; LRU keeps hot keys in a limited cache.',
  },
  {
    id: 'r4',
    type: 'drag_drop',
    question: 'Order the steps in a typical cache-aside read (first to last).',
    items: ['Check cache', 'Return data', 'Load from DB', 'Store in cache'],
    correctOrder: ['Check cache', 'Load from DB', 'Store in cache', 'Return data'],
    explanation: 'Read: check cache → on miss load from DB → store in cache → return.',
  },
  {
    id: 'r5',
    type: 'match_pairs',
    question: 'Match the caching pattern to its description.',
    pairs: [
      { left: 'Cache-aside', right: 'App loads from DB on cache miss and populates cache' },
      { left: 'Write-through', right: 'Every write goes to cache and DB together' },
      { left: 'Write-behind', right: 'Writes go to cache first; DB updated asynchronously' },
    ],
    explanation: 'These are the three common cache write patterns.',
  },
];

export const redisQuiz: Quiz = {
  id: 'redis-caching',
  title: 'Redis & Caching',
  description: 'Cache patterns, invalidation, and data structures for rate limiting.',
  questions: redisQuizQuestions,
  xpPerCorrect: 60,
  timeLimitPerQuestion: 45,
  difficulty: 'Advanced',
};

const firestoreQuizQuestions: QuizQuestion[] = [
  {
    id: 'f1',
    type: 'multiple_choice_single',
    question: 'In Firestore, how do you model a one-to-many relationship for efficient queries?',
    options: [
      { id: 'a', text: 'Store the full list of sub-documents in an array field.', correct: false },
      { id: 'b', text: 'Use a subcollection for the many side and query by parent.', correct: true },
      { id: 'c', text: 'Use a single document with a map of IDs.', correct: false },
      { id: 'd', text: 'Denormalize the many side into the one document.', correct: false },
    ],
    explanation: 'Subcollections scale and allow querying by parent document ID; arrays don’t scale for large lists.',
  },
  {
    id: 'f2',
    type: 'multiple_choice_single',
    question: 'What is the main benefit of Firestore security rules over client-only checks?',
    options: [
      { id: 'a', text: 'They run faster than client code.', correct: false },
      { id: 'b', text: 'They enforce access control on the server; clients cannot bypass them.', correct: true },
      { id: 'c', text: 'They replace the need for authentication.', correct: false },
      { id: 'd', text: 'They allow cross-document transactions.', correct: false },
    ],
    explanation: 'Security rules run on the server and cannot be bypassed by a modified client.',
  },
  {
    id: 'f3',
    type: 'multiple_choice_single',
    question: 'When is it acceptable to duplicate data across documents in Firestore?',
    options: [
      { id: 'a', text: 'Never; duplication is always wrong.', correct: false },
      { id: 'b', text: 'When it avoids extra reads or enables queries you need.', correct: true },
      { id: 'c', text: 'Only for document IDs.', correct: false },
      { id: 'd', text: 'Only in subcollections.', correct: false },
    ],
    explanation: 'Denormalization is common in NoSQL to optimize read patterns and support queries.',
  },
];

export const firestoreQuiz: Quiz = {
  id: 'firestore-basics',
  title: 'Firestore Basics',
  description: 'Data modeling, security rules, and subcollections.',
  questions: firestoreQuizQuestions,
  xpPerCorrect: 55,
  timeLimitPerQuestion: 50,
  difficulty: 'Beginner',
};

const allQuizzes: Quiz[] = [nosqlQuiz, redisQuiz, firestoreQuiz];

export function getQuizById(id: string): Quiz | undefined {
  return allQuizzes.find((q) => q.id === id);
}

export function getAllQuizzes(): Quiz[] {
  return allQuizzes;
}
