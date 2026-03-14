import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const capabilities = [
  {
    title: 'Asset Discovery & Fingerprinting',
    description: 'Passive discovery across PLCs, HMIs, SCADA, and edge gateways.'
  },
  {
    title: 'Protocol Analytics',
    description: 'Deep packet inspection for Modbus, DNP3, OPC-UA, EtherNet/IP, PROFINET.'
  },
  {
    title: 'Threat Detection',
    description: 'Signature, behavioral, and AI-driven detection tuned for OT traffic.'
  },
  {
    title: 'Vulnerability Management',
    description: 'Exploit-aware prioritization and remediation guidance.'
  },
  {
    title: 'Incident Response',
    description: 'Playbooks that align with plant safety and uptime requirements.'
  },
  {
    title: 'Compliance Reporting',
    description: 'NERC CIP, IEC 62443, and NIST CSF reporting with audit trails.'
  }
];

const outcomes = [
  {
    label: 'Detection latency',
    value: '< 5s',
    description: 'Edge analytics + centralized correlation.'
  },
  {
    label: 'Mean time to respond',
    value: '45 min',
    description: 'Playbook automation for OT responders.'
  },
  {
    label: 'Asset coverage',
    value: '97%',
    description: 'Passive monitoring with safe deployment.'
  }
];

export default function PlatformPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Dinos Platform</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Protect OT operations with a purpose-built cybersecurity platform.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos delivers continuous visibility, contextual detection, and operationally safe
          response workflows. Built for manufacturing teams that need speed, accuracy, and uptime.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/cybersecurity-platform">Explore platform modules</Button>
          <Button href="/request-demo" variant="secondary">
            Request a demo
          </Button>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {outcomes.map((outcome) => (
            <Card key={outcome.label}>
              <p className="text-xs uppercase text-inkMuted">{outcome.label}</p>
              <p className="mt-3 text-3xl font-semibold">{outcome.value}</p>
              <p className="mt-3 text-sm text-inkMuted">{outcome.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <VideoBlock
          eyebrow="Platform Walkthrough"
          title="Tour the Dinos command center."
          description="Explore the workflows OT teams use to detect, prioritize, and respond."
          ctaLabel="Watch demo"
          ctaHref="/request-demo"
          videoSrc="/marketing/industrial-factory.mp4"
          creditLabel="Video: Dareful (Industrial Factory Building)"
          creditHref="https://dareful.com/industrial-factory-building/"
        />
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Core Capabilities</p>
          <h2 className="mt-3 text-3xl font-semibold">Every feature OT teams need.</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {capabilities.map((capability) => (
            <Card key={capability.title}>
              <h3 className="text-lg font-semibold">{capability.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{capability.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">See Dinos in action.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a guided walkthrough tailored to your OT environment.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
