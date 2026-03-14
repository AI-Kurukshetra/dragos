import clsx from 'clsx';

export function Card({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        'rounded-2xl border border-white/10 bg-surface/80 p-6 shadow-lg backdrop-blur',
        className
      )}
    >
      {children}
    </div>
  );
}
