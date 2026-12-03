import { AlertCircle, CheckCircle2, X } from 'lucide-react';

interface AlertBannerProps {
  tone?: 'error' | 'success';
  message: string;
  onDismiss?: () => void;
}

export function AlertBanner({ tone = 'error', message, onDismiss }: AlertBannerProps) {
  const Icon = tone === 'error' ? AlertCircle : CheckCircle2;

  return (
    <div className={`alert alert-${tone}`} role="alert">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon size={16} aria-hidden="true" />
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}

