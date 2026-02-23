import { motion } from 'framer-motion';

interface Project {
  id: string;
  title: string;
  description: string;
  icon: string;
  image?: string;
}

const projectImages: Record<string, string> = {
  api: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80',
  cache: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&q=80',
  chat: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80',
};

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const image = project.image ?? projectImages[project.icon] ?? 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80';

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="overflow-hidden rounded-2xl border border-glass-border bg-elevated/80 transition-all duration-small hover:-translate-y-1 hover:border-accent-cyan/20 hover:shadow-glow-sm"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <img src={image} alt="" className="h-full w-full object-cover transition-transform duration-medium hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-elevated/90 to-transparent/50" />
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-2 text-sm text-text-secondary">{project.description}</p>
        <button className="mt-4 text-sm font-semibold text-accent-cyan hover:underline">
          View project →
        </button>
      </div>
    </motion.article>
  );
}
