import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';

const navLinks = [
  { to: '/explore', label: 'Explore' },
  { to: '/explore?path=nosql', label: 'Paths' },
  { to: '/quiz', label: 'Quizzes' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/quiz/nosql-basics', label: 'Quizzes' },
  { to: '#community', label: 'Community' },
];

export function GlassNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-medium ease-smooth ${
        scrolled
          ? 'bg-glass-fill border-b border-glass-border shadow-soft backdrop-blur-glass'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between gap-8 px-6 lg:px-8" aria-label="Main">
        <Link to="/" className="focus-ring flex items-center gap-2 rounded-md py-2 font-display text-xl font-semibold text-white">
          <span className="text-accent-cyan">LearnX</span> Pro
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ to, label }) => (
            <Link
              key={label}
              to={to}
              className="focus-ring text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="focus-ring hidden rounded-md px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary sm:block">
                Dashboard
              </Link>
              <span className="hidden text-sm text-text-muted sm:block">{user.email}</span>
              <button
                type="button"
                onClick={handleSignOut}
                className="focus-ring rounded-md px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              to="/sign-in"
              className="focus-ring hidden rounded-md px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary sm:block"
            >
              Sign in
            </Link>
          )}
          <Link
            to="/explore"
            className="focus-ring inline-flex items-center justify-center rounded-md bg-accent-cyan px-5 py-2.5 text-sm font-semibold text-canvas transition-all duration-small ease-smooth hover:shadow-glow-sm hover:brightness-110"
          >
            Start Learning
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
