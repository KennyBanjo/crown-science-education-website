export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="1.15em" height="1.15em" className={className}>
      <path d="M3 10h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
