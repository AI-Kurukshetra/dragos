import Link from 'next/link';

const columns = [
  {
    title: 'Platform',
    links: [
      { label: 'Platform Overview', href: '/platform' },
      { label: 'Cybersecurity Platform', href: '/cybersecurity-platform' },
      { label: 'Asset Visibility', href: '/cybersecurity-platform/asset-visibility' },
      { label: 'Vulnerability Management', href: '/cybersecurity-platform/vulnerability-management' }
    ]
  },
  {
    title: 'Operations',
    links: [
      { label: 'Threat Detection', href: '/cybersecurity-platform/threat-detection' },
      { label: 'Response Playbooks', href: '/cybersecurity-platform/ot-incident-response' },
      { label: 'Network Monitoring', href: '/cybersecurity-platform/network-monitoring' },
      { label: 'Neighborhood Keeper', href: '/cybersecurity-platform/neighborhood-keeper' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Dinos Intelligence', href: '/intel' },
      { label: 'Compliance Toolkit', href: '/insights' },
      { label: 'Analyst Playbooks', href: '/cybersecurity-platform/ot-incident-response' },
      { label: 'Vulnerability Briefings', href: '/cybersecurity-platform/vulnerability-management' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Dinos', href: '/company' },
      { label: 'Security Team', href: '/company' },
      { label: 'Contact', href: '/request-demo' },
      { label: 'Request Demo', href: '/request-demo' }
    ]
  }
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/10 bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">DINOS</p>
          <p className="text-sm text-inkMuted">
            Industrial cybersecurity intelligence platform for OT environments.
          </p>
          <p className="text-xs text-inkMuted">Austin · Raleigh · Global Operations</p>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-inkMuted">
              {column.title}
            </p>
            <ul className="space-y-2 text-inkMuted">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 px-6 py-6 text-xs text-inkMuted">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Dinos. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-ink">Privacy</Link>
            <Link href="/" className="hover:text-ink">Terms</Link>
            <Link href="/" className="hover:text-ink">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
