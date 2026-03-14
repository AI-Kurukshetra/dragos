import Link from 'next/link';
import clsx from 'clsx';

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60';

const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'border-transparent bg-accent text-canvas shadow-glow',
  secondary: 'border-accent/50 text-ink hover:border-accent',
  ghost: 'border-transparent text-inkMuted hover:text-ink'
};

export function Button({
  href,
  children,
  variant = 'primary',
  className,
  onClick,
  type = 'button'
}: ButtonProps) {
  const classes = clsx(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
