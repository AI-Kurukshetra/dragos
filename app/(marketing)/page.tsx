import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const highlights = [
  {
    title: 'Unified OT Intelligence',
    description: 'Normalize OT telemetry, asset context, and threat intel into a single view.'
  },
  {
    title: 'Operationally Safe Response',
    description: 'Contain incidents with playbooks tuned for plant safety and uptime.'
  },
  {
    title: 'Compliance-Ready Analytics',
    description: 'Report against NERC CIP, IEC 62443, and NIST CSF in minutes.'
  }
];

const platformPillars = [
  {
    title: 'Asset Visibility',
    description: 'Passive discovery, fingerprinting, and protocol context for every OT device.',
    href: '/cybersecurity-platform/asset-visibility'
  },
  {
    title: 'Vulnerability Management',
    description: 'Prioritize remediation with exploitability and operational impact scoring.',
    href: '/cybersecurity-platform/vulnerability-management'
  },
  {
    title: 'Threat Detection',
    description: 'Detect protocol anomalies, suspicious commands, and threat intelligence hits.',
    href: '/cybersecurity-platform/threat-detection'
  },
  {
    title: 'Response Playbooks',
    description: 'Guide analysts with OT-specific workflows and escalation paths.',
    href: '/cybersecurity-platform/ot-incident-response'
  }
];

export default function HomePage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.12),_transparent_50%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Dinos Platform</p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
              The industrial cybersecurity platform built for operational technology.
            </h1>
            <p className="mt-4 max-w-xl text-base text-inkMuted">
              Dinos delivers continuous asset discovery, threat detection, and response workflows
              designed for manufacturing operations. Gain real-time visibility without disrupting
              production.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/platform">Explore the platform</Button>
              <Button href="/request-demo" variant="secondary">
                Request a demo
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            <Card className="animate-float">
              <p className="text-xs uppercase text-inkMuted">Live Threats</p>
              <p className="mt-2 text-3xl font-semibold">24</p>
              <p className="mt-4 text-sm text-inkMuted">6 critical alerts across 4 facilities.</p>
            </Card>
            <Card className="animate-pulseSoft">
              <p className="text-xs uppercase text-inkMuted">Coverage</p>
              <p className="mt-2 text-3xl font-semibold">97%</p>
              <p className="mt-4 text-sm text-inkMuted">312 OT assets mapped with context.</p>
            </Card>
            <Card>
              <p className="text-xs uppercase text-inkMuted">Risk Score</p>
              <p className="mt-2 text-3xl font-semibold">71</p>
              <p className="mt-4 text-sm text-inkMuted">Legacy PLC firmware under review.</p>
            </Card>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src="/marketing/industrial-plant.jpg"
            alt="Industrial facility at night"
            className="h-[280px] w-full object-cover md:h-[360px]"
          />
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Platform Modules</p>
            <h2 className="mt-3 text-3xl font-semibold">Designed for OT defenders.</h2>
          </div>
          <Button href="/cybersecurity-platform" variant="ghost">
            View all capabilities
          </Button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {platformPillars.map((pillar) => (
            <Card key={pillar.title} className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="text-sm text-inkMuted">{pillar.description}</p>
              <Button href={pillar.href} variant="ghost">
                Learn more
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
