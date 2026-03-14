import clsx from 'clsx';

export function Badge({
  children,
  tone = 'neutral'
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'warning' | 'danger' | 'success';
}) {
  const tones: Record<string, string> = {
    neutral: 'border-white/15 text-inkMuted',
    warning: 'border-warning/40 text-warning',
    danger: 'border-danger/50 text-danger',
    success: 'border-accent/40 text-accent'
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}
