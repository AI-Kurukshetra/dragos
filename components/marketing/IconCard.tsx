import { ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

export function IconCard({
  title,
  description,
  icon
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <Card className="flex h-full flex-col gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-accent">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-inkMuted">{description}</p>
    </Card>
  );
}
