export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent-cyan focus:px-4 focus:py-2 focus:text-canvas focus:outline-none focus:ring-2 focus:ring-accent-cyan"
    >
      Skip to main content
    </a>
  );
}
