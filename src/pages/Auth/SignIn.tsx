import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { AuthScene } from '../../components/auth/AuthScene';

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const signIn = useAuthStore((s) => s.signIn);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    signIn(email.trim(), password, undefined);
    navigate('/dashboard');
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-canvas px-6 py-24" id="main-content">
      <AuthScene />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md rounded-2xl border border-glass-border bg-glass-fill p-8 shadow-soft backdrop-blur-glass"
      >
        <Link to="/" className="font-display text-xl font-semibold text-white">
          <span className="text-accent-cyan">LearnX</span> Pro
        </Link>
        <h1 className="mt-8 font-display text-2xl font-bold text-white">Welcome back</h1>
        <p className="mt-2 text-text-secondary">Sign in to continue learning.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              className="mt-2 w-full rounded-xl border border-glass-border bg-surface px-4 py-3 text-white placeholder:text-text-muted focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/30"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="mt-2 w-full rounded-xl border border-glass-border bg-surface px-4 py-3 text-white placeholder:text-text-muted focus:border-accent-cyan/50 focus:outline-none focus:ring-1 focus:ring-accent-cyan/30"
            />
          </div>
          <Link to="#" className="block text-sm text-accent-cyan hover:underline">
            Forgot password?
          </Link>
          <button
            type="submit"
            className="w-full rounded-xl bg-accent-cyan py-3 font-semibold text-canvas transition-colors hover:brightness-110"
          >
            Sign in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-text-muted">
          Don&apos;t have an account?{' '}
          <Link to="/sign-up" className="font-medium text-accent-cyan hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
