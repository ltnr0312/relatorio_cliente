interface LoadingStateProps {
  /** Number of skeleton lines to render */
  lines?: number;
  /** Additional CSS classes */
  className?: string;
}

export function LoadingState({ lines = 3, className = '' }: LoadingStateProps) {
  return (
    <div className={`animate-pulse space-y-4 ${className}`} role="status" aria-label="Loading">
      {Array.from({ length: lines }).map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 rounded bg-muted" style={{ width: `${85 - index * 15}%` }} />
        </div>
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  );
}
