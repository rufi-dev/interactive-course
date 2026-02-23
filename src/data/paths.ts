export interface LearningPath {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  courseCount: number;
  href: string;
}

export const learningPaths: LearningPath[] = [
  {
    id: 'nosql',
    title: 'NoSQL Path',
    description: 'Master document, key-value, and wide-column stores from basics to scale.',
    icon: 'database',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80',
    courseCount: 5,
    href: '/explore?category=Databases',
  },
  {
    id: 'web',
    title: 'Web Foundations',
    description: 'HTML, CSS, JavaScript, and modern frameworks.',
    icon: 'globe',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80',
    courseCount: 8,
    href: '/explore?category=Web',
  },
  {
    id: 'system-design',
    title: 'System Design',
    description: 'Scalable architecture, APIs, and distributed systems.',
    icon: 'layers',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
    courseCount: 6,
    href: '/explore?category=DevOps',
  },
];
