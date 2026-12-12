export function CinderMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M26.8 16a10.8 10.8 0 1 1-4.1-8.45"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        className="mark-arc"
      />
      <circle cx="16" cy="16" r="3.1" fill="#C65332" className="mark-dot" />
    </svg>
  )
}
