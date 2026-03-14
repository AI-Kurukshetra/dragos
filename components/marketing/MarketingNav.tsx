import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const platformLinks = [
  { href: '/cybersecurity-platform', label: 'Platform Overview' },
  { href: '/cybersecurity-platform/asset-visibility', label: 'Asset Visibility' },
  { href: '/cybersecurity-platform/vulnerability-management', label: 'Vulnerability Management' },
  { href: '/cybersecurity-platform/threat-detection', label: 'Threat Detection' },
  { href: '/cybersecurity-platform/ot-incident-response', label: 'Response Playbooks' },
  { href: '/cybersecurity-platform/network-monitoring', label: 'Network Monitoring' },
  { href: '/cybersecurity-platform/neighborhood-keeper', label: 'Neighborhood Keeper' }
];

export function MarketingNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-canvas/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-10">
          <Link href="/" className="text-lg font-semibold tracking-wide">
            DINOS
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-inkMuted lg:flex">
            <Link href="/platform" className="hover:text-ink">
              Platform
            </Link>
            <Link href="/services" className="hover:text-ink">
              Services
            </Link>
            <Link href="/intel" className="hover:text-ink">
              Intel
            </Link>
            <Link href="/insights" className="hover:text-ink">
              Insights
            </Link>
            <Link href="/company" className="hover:text-ink">
              Company
            </Link>
            <Link href="/cybersecurity-platform" className="hover:text-ink">
              Cybersecurity Platform
            </Link>
            <Link href="/cybersecurity-platform/vulnerability-management" className="hover:text-ink">
              Vulnerability Management
            </Link>
            <Link href="/cybersecurity-platform/threat-detection" className="hover:text-ink">
              Threat Detection
            </Link>
          </nav>
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/login" variant="ghost">
            Sign in
          </Button>
          <Button href="/request-demo">Request demo</Button>
        </div>
      </div>
      <div className="border-t border-white/5 bg-surface/40">
        <div className="mx-auto grid max-w-6xl gap-3 px-6 py-4 text-xs text-inkMuted md:grid-cols-2 lg:grid-cols-4">
          {platformLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
