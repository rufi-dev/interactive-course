import { Link } from 'react-router-dom';

const links = [
  { label: 'Product', href: '/explore' },
  { label: 'Company', href: '#' },
  { label: 'Resources', href: '#' },
  { label: 'Legal', href: '#' },
];

export function FooterMinimal() {
  return (
    <footer className="border-t border-glass-border bg-surface/50 py-12">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-6 px-6 lg:flex-row lg:px-8">
        <Link to="/" className="font-display text-lg font-semibold text-white">
          <span className="text-accent-cyan">LearnX</span> Pro
        </Link>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="focus-ring text-sm text-text-muted transition-colors hover:text-text-secondary"
            >
              {label}
            </a>
          ))}
        </div>
        <p className="text-sm text-text-muted">© {new Date().getFullYear()} LearnX Pro</p>
      </div>
    </footer>
  );
}
