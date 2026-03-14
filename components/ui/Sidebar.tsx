import Link from 'next/link';
import { Badge } from './Badge';

const links = [
  { href: '/dashboard', label: 'Security Ops' },
  { href: '/assets', label: 'Asset Inventory' },
  { href: '/networks', label: 'Network Map' },
  { href: '/threats', label: 'Threat Monitoring' },
  { href: '/vulnerabilities', label: 'Vulnerabilities' },
  { href: '/incidents', label: 'Incidents' },
  { href: '/alerts', label: 'Alerts' },
  { href: '/monitoring', label: 'Monitoring' },
  { href: '/baselines', label: 'Baselines' },
  { href: '/intelligence', label: 'Threat Intel' },
  { href: '/compliance', label: 'Compliance' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/advanced', label: 'Advanced' },
  { href: '/integrations', label: 'Integrations' },
  { href: '/audit-logs', label: 'Audit Logs' },
  { href: '/settings', label: 'Settings' },
  { href: '/mobile', label: 'Mobile Ops' }
];

export function Sidebar() {
  return (
    <aside className="flex h-full w-64 flex-col gap-6 border-r border-white/10 bg-surface/80 px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Dinos</p>
        <h2 className="mt-2 text-xl font-semibold">Intel Console</h2>
      </div>
      <Badge tone="success">Live Monitoring</Badge>
      <nav className="flex flex-col gap-2 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border border-transparent px-3 py-2 text-inkMuted transition hover:border-white/10 hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto text-xs text-inkMuted">
        Multi-facility scope enabled
      </div>
    </aside>
  );
}
