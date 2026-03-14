import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const pillars = [
  {
    title: 'Real-Time Telemetry',
    description: 'Capture OT packets, flows, and performance metrics in real time.'
  },
  {
    title: 'Performance Baselines',
    description: 'Monitor latency and throughput deviations that signal risk.'
  },
  {
    title: 'Secure Data Transport',
    description: 'Encrypted uplinks from edge sensors to the Dinos platform.'
  }
];

const difference = [
  {
    title: 'Protocol-Aware Visibility',
    description: 'Decode OT protocols to see what is happening on the wire.'
  },
  {
    title: 'Segment Health Views',
    description: 'Track network segmentation boundaries and cross-segment flows.'
  },
  {
    title: 'Always-On Monitoring',
    description: '24/7 monitoring across facilities with centralized oversight.'
  },
  {
    title: 'Operational Metrics',
    description: 'Security + performance in a single monitoring layer.'
  }
];

const reasons = [
  {
    title: 'Spot Anomalies Early',
    description: 'Performance shifts often signal attacks or failures.'
  },
  {
    title: 'Protect Uptime',
    description: 'Telemetry confirms healthy operations in real time.'
  },
  {
    title: 'Unified Monitoring',
    description: 'Security and performance metrics in one dashboard.'
  }
];

export default function NetworkMonitoringPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Network Monitoring</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Monitor OT networks in real time.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos provides continuous monitoring of OT traffic, performance, and protocol activity so
          teams can detect issues before they impact production.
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
          <h2 className="mt-3 text-3xl font-semibold">OT-grade monitoring at scale.</h2>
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
          title="See OT monitoring in action."
          description="Follow telemetry from edge sensors to the command center."
          ctaLabel="Watch demo"
          ctaHref="/request-demo"
          videoSrc="/marketing/night-industrial.mp4"
          creditLabel="Video: Dareful (Night Industrial Buildings)"
          creditHref="https://dareful.com/night-industrial-buildings/"
        />
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <p className="text-xs uppercase text-inkMuted">Customer Insight</p>
          <p className="mt-4 text-lg">
            “Dinos monitoring highlighted a latency spike tied to a misconfigured PLC before the
            line went down.”
          </p>
          <p className="mt-4 text-sm text-inkMuted">Network Engineer, Heavy Manufacturing</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Why Dinos</p>
          <h2 className="mt-3 text-3xl font-semibold">A unified monitoring layer for OT.</h2>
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
            <h3 className="text-2xl font-semibold">Monitor OT networks with confidence.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a Dinos monitoring briefing.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
