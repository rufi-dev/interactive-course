import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Databases',
    href: '/explore?path=nosql',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80',
  },
  {
    name: 'Web',
    href: '/explore?category=Web',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80',
  },
  {
    name: 'AI & ML',
    href: '/explore?category=AI',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80',
  },
  {
    name: 'DevOps',
    href: '/explore?category=DevOps',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80',
  },
];

export function CategoriesStrip() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.p
          className="text-center text-sm font-medium uppercase tracking-wider text-text-muted"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Explore by category
        </motion.p>
        <div className="mt-10 flex flex-wrap justify-center gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <Link
                to={cat.href}
                className="focus-ring group flex flex-col items-center"
              >
                <span className="relative flex h-24 w-24 overflow-hidden rounded-full border-2 border-glass-border shadow-lg transition-all duration-small group-hover:scale-105 group-hover:border-accent-cyan/40 group-hover:shadow-glow-sm">
                  <img
                    src={cat.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-elevated/80 to-transparent opacity-60" />
                </span>
                <span className="mt-3 text-center font-semibold text-white group-hover:text-accent-cyan/90">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
