import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const modules = [
  {
    title: 'Asset Visibility',
    description: 'Discover and inventory every OT device with passive fingerprinting.',
    href: '/cybersecurity-platform/asset-visibility'
  },
  {
    title: 'Vulnerability Management',
    description: 'Prioritize OT vulnerabilities with exploitability and impact context.',
    href: '/cybersecurity-platform/vulnerability-management'
  },
  {
    title: 'Threat Detection',
    description: 'Detect suspicious commands, malware, and anomalous protocol behavior.',
    href: '/cybersecurity-platform/threat-detection'
  },
  {
    title: 'Response Playbooks',
    description: 'Operationally safe response workflows for OT incidents.',
    href: '/cybersecurity-platform/ot-incident-response'
  },
  {
    title: 'Network Monitoring',
    description: 'Real-time telemetry and performance monitoring for OT networks.',
    href: '/cybersecurity-platform/network-monitoring'
  },
  {
    title: 'Neighborhood Keeper',
    description: 'Collective defense insights across plants and partner ecosystems.',
    href: '/cybersecurity-platform/neighborhood-keeper'
  }
];

const outcomes = [
  {
    title: 'Industrial Context',
    description: 'Purpose-built for manufacturing operations and critical infrastructure.'
  },
  {
    title: 'Real-Time Intelligence',
    description: 'Correlate OT data with threat intel in seconds.'
  },
  {
    title: 'Operational Safety',
    description: 'Response workflows designed to protect uptime and safety.'
  }
];

export default function CybersecurityPlatformPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Dinos Cybersecurity Platform</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Full-spectrum OT defense from discovery to response.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos unifies asset visibility, threat detection, vulnerability management, and response
          workflows so OT teams can protect manufacturing operations without disrupting production.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Request a demo</Button>
          <Button href="/platform" variant="secondary">
            Platform overview
          </Button>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {outcomes.map((outcome) => (
            <Card key={outcome.title}>
              <h3 className="text-lg font-semibold">{outcome.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{outcome.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Platform Modules</p>
            <h2 className="mt-3 text-3xl font-semibold">Capabilities built for OT environments.</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {modules.map((module) => (
            <Card key={module.title} className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold">{module.title}</h3>
              <p className="text-sm text-inkMuted">{module.description}</p>
              <Button href={module.href} variant="ghost">
                Learn more
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Meet your OT security team with Dinos.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Align engineering, security, and operations with a shared view of risk.
            </p>
          </div>
          <Button href="/request-demo">Schedule a demo</Button>
        </Card>
      </section>
    </main>
  );
}
