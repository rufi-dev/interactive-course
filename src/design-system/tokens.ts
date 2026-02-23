export const tokens = {
  color: {
    canvas: '#0D0D0F',
    surface: '#141418',
    elevated: '#1A1A1F',
    accentCyan: '#00D4FF',
    accentBlue: '#3B82F6',
    accentPurple: '#8B5CF6',
    textPrimary: '#F4F4F5',
    textSecondary: '#A1A1AA',
    textMuted: '#71717A',
    glassFill: 'rgba(255,255,255,0.04)',
    glassBorder: 'rgba(255,255,255,0.08)',
  },
  spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128] as const,
  radius: { sm: 8, md: 12, lg: 16, xl: 20 },
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  duration: { micro: 150, small: 250, medium: 400 },
} as const;
