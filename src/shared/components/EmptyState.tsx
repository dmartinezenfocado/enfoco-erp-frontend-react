import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  action?: ReactNode;
}

export function EmptyState({ title, action }: EmptyStateProps) {
  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        padding: '48px 24px',
        textAlign: 'center',
      }}
    >
      <Inbox size={32} color="var(--ink-muted)" aria-hidden="true" />
      <p style={{ color: 'var(--ink-secondary)', fontWeight: 500 }}>{title}</p>
      {action}
    </div>
  );
}

