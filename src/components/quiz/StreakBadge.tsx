export function StreakBadge({ streak }: { streak: number }) {
  if (streak < 2) return null;
  return (
    <div className="flex items-center gap-2 rounded-lg bg-amber-500/15 px-3 py-1.5 text-sm font-medium text-amber-400">
      <span aria-hidden>🔥</span>
      {streak} in a row
    </div>
  );
}
