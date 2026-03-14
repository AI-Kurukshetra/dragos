import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconCard } from '@/components/marketing/IconCard';

const intelPillars = [
  {
    title: 'OT Threat Intelligence',
    description: 'Industrial threat feeds curated for critical infrastructure.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l9 4-9 4-9-4 9-4z" />
        <path d="M3 10l9 4 9-4v6l-9 4-9-4v-6z" />
      </svg>
    )
  },
  {
    title: 'Campaign Tracking',
    description: 'Track activity across facilities and sectors.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h16v4H4z" />
        <path d="M4 10h10v10H4z" />
      </svg>
    )
  },
  {
    title: 'Indicators of Compromise',
    description: 'IOC enrichment mapped to OT assets and protocols.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
      </svg>
    )
  }
];

const intelReports = [
  {
    title: 'Weekly OT Threat Briefing',
    description: 'Top campaigns targeting manufacturing and energy sectors.'
  },
  {
    title: 'ICS Vulnerability Digest',
    description: 'New CVEs with OT exploitability and mitigation guidance.'
  },
  {
    title: 'Sector Watchlist',
    description: 'Emerging adversary groups targeting industrial operations.'
  }
];

export default function IntelPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Dinos Intelligence</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Industrial threat intelligence tailored to OT.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos Intelligence aggregates OT-specific threat data, alerts, and campaign insights to
          help defenders stay ahead of adversaries.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Request Intel briefing</Button>
          <Button href="/cybersecurity-platform" variant="secondary">
            Explore platform
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src="/marketing/control-panel.jpg"
            alt="Control panel details"
            className="h-[260px] w-full object-cover md:h-[320px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {intelPillars.map((pillar) => (
            <IconCard
              key={pillar.title}
              title={pillar.title}
              description={pillar.description}
              icon={pillar.icon}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Neighborhood Keeper</p>
            <h2 className="mt-3 text-3xl font-semibold">Collective defense insights.</h2>
            <p className="mt-3 text-sm text-inkMuted">
              Share anonymized signals across plants to accelerate early warning and response.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-inkMuted">
            <ul className="space-y-3">
              <li>• Cross-site attack correlation</li>
              <li>• Sector-based risk alerts</li>
              <li>• Anonymized intelligence exchange</li>
              <li>• Weekly threat briefings</li>
            </ul>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {intelReports.map((report) => (
            <Card key={report.title}>
              <h3 className="text-lg font-semibold">{report.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{report.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
