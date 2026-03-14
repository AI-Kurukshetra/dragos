import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const pillars = [
  {
    title: 'Signature + Behavioral Detection',
    description: 'Catch known threats and suspicious deviations in OT traffic.'
  },
  {
    title: 'Threat Intel Correlation',
    description: 'Match OT events with industrial threat intelligence feeds.'
  },
  {
    title: 'Contextual Alerting',
    description: 'Prioritize alerts using asset criticality and operational impact.'
  }
];

const difference = [
  {
    title: 'Protocol-Aware Analytics',
    description: 'Decode Modbus, DNP3, OPC-UA, and more to detect unsafe commands.'
  },
  {
    title: 'AI-Driven Anomalies',
    description: 'Model baseline behavior to detect subtle deviations.'
  },
  {
    title: 'Edge-to-Cloud Correlation',
    description: 'Combine sensor telemetry with centralized intelligence.'
  },
  {
    title: 'Response-Ready Insights',
    description: 'Alerts include playbook recommendations and affected assets.'
  }
];

const reasons = [
  {
    title: 'Fewer False Positives',
    description: 'OT context reduces noise and highlights real threats.'
  },
  {
    title: 'Faster Investigation',
    description: 'Evidence-rich alerts accelerate triage.'
  },
  {
    title: 'Operational Safety',
    description: 'Threat detection that respects uptime and safety constraints.'
  }
];

export default function ThreatDetectionPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Threat Detection</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Detect OT threats before they disrupt production.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos combines protocol analytics, AI anomaly detection, and threat intelligence to
          identify suspicious activity in real time.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Request a demo</Button>
          <Button href="/cybersecurity-platform" variant="secondary">
            Back to platform
          </Button>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">The Dinos Difference</p>
          <h2 className="mt-3 text-3xl font-semibold">Detection built for OT reality.</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {difference.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <VideoBlock
          eyebrow="Platform Walkthrough"
          title="See Dinos threat detection live."
          description="Follow a detection from initial alert to response in minutes."
          ctaLabel="Watch demo"
          ctaHref="/request-demo"
          videoSrc="/marketing/industrial-factory.mp4"
          creditLabel="Video: Dareful (Industrial Factory Building)"
          creditHref="https://dareful.com/industrial-factory-building/"
        />
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <p className="text-xs uppercase text-inkMuted">Customer Insight</p>
          <p className="mt-4 text-lg">
            “We detected a rogue Modbus write within minutes and isolated the asset before any
            downtime. Dinos made the difference.”
          </p>
          <p className="mt-4 text-sm text-inkMuted">SOC Lead, Energy Operations</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Why Dinos</p>
          <h2 className="mt-3 text-3xl font-semibold">Confidence in every alert.</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reasons.map((item) => (
            <Card key={item.title}>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-inkMuted">{item.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Detect threats with OT precision.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a Dinos threat detection briefing.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
