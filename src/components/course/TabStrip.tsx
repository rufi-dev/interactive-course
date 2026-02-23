import { motion } from 'framer-motion';

const TABS = ['Overview', 'Syllabus', 'Projects', 'Reviews', 'Q&A'] as const;

export type TabId = (typeof TABS)[number];

interface TabStripProps {
  active: TabId;
  onSelect: (tab: TabId) => void;
}

export function TabStrip({ active, onSelect }: TabStripProps) {
  return (
    <div className="flex gap-1 border-b border-glass-border">
      {TABS.map((tab) => (
        <button
          key={tab}
          onClick={() => onSelect(tab)}
          className="focus-ring relative px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:text-white"
        >
          {tab}
          {active === tab && (
            <motion.span
              layoutId="tab-underline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-cyan"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
