import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export function VideoBlock({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  imageSrc,
  videoSrc,
  creditLabel,
  creditHref
}: {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc?: string;
  videoSrc?: string;
  creditLabel?: string;
  creditHref?: string;
}) {
  return (
    <Card className="grid gap-6 p-6 md:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">{eyebrow}</p>
        <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
        <p className="mt-3 text-sm text-inkMuted">{description}</p>
        <div className="mt-6">
          <Button href={ctaHref}>{ctaLabel}</Button>
        </div>
      </div>
      <div className="relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.18),_transparent_55%)]">
        {videoSrc ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-80"
            src={videoSrc}
            muted
            playsInline
            loop
            autoPlay
          />
        ) : null}
        {!videoSrc && imageSrc ? (
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/35" />
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10 text-ink">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <div className="absolute bottom-4 left-4 text-xs text-inkMuted">
          {creditLabel && creditHref ? (
            <a href={creditHref} className="underline decoration-white/30 underline-offset-4">
              {creditLabel}
            </a>
          ) : (
            'Dinos platform overview video'
          )}
        </div>
      </div>
    </Card>
  );
}
