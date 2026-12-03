export function Spinner({ label }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 }}
    >
      <span className="spinner" aria-hidden="true" />
      {label && <span style={{ color: 'var(--ink-secondary)' }}>{label}</span>}
    </div>
  );
}

