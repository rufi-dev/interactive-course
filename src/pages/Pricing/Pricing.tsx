import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const tiers = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Get started with limited access.',
    features: ['3 courses', 'Community support', 'Basic quizzes'],
    cta: 'Get started',
    href: '/sign-up',
    highlighted: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For serious learners and professionals.',
    features: ['All courses', 'Learning paths', 'Certificates', 'Offline access', 'Priority support'],
    cta: 'Start free trial',
    href: '/sign-up?plan=pro',
    highlighted: true,
  },
  {
    id: 'teams',
    name: 'Teams',
    price: 'Custom',
    period: '',
    description: 'For teams and organizations.',
    features: ['Everything in Pro', 'Team dashboard', 'SSO', 'Usage analytics', 'Dedicated support'],
    cta: 'Contact sales',
    href: '#contact',
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <div className="pt-24 pb-16" id="main-content">
      <div className="mx-auto max-w-content px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-display text-display-lg font-bold text-white">Simple, transparent pricing</h1>
          <p className="mt-3 text-lg text-text-secondary">
            Choose the plan that fits you. Upgrade or cancel anytime.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.article
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                tier.highlighted
                  ? 'border-accent-cyan/40 bg-elevated/80 shadow-glow-sm'
                  : 'border-glass-border bg-surface/50'
              }`}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent-cyan px-3 py-1 text-xs font-semibold text-canvas">
                  Most popular
                </span>
              )}
              <h2 className="font-display text-xl font-semibold text-white">{tier.name}</h2>
              <p className="mt-2 text-text-secondary">{tier.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-white">{tier.price}</span>
                <span className="text-text-muted">{tier.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="text-accent-cyan">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={tier.href}
                className={`mt-8 block w-full rounded-md py-3 text-center font-semibold transition-all ${
                  tier.highlighted
                    ? 'bg-accent-cyan text-canvas hover:shadow-glow-sm'
                    : 'border border-glass-border bg-glass-fill text-white hover:border-accent-cyan/30'
                }`}
              >
                {tier.cta}
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
