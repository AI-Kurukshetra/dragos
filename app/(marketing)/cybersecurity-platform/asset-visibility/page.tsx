import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const pillars = [
  {
    title: 'Passive Discovery',
    description: 'Identify OT assets without active scanning or production impact.'
  },
  {
    title: 'Device Fingerprinting',
    description: 'Track unique device signatures to detect unauthorized changes.'
  },
  {
    title: 'Protocol Context',
    description: 'Map every device to its industrial protocol and role.'
  }
];

const difference = [
  {
    title: 'Edge Sensors Built for OT',
    description: 'Deploy lightweight sensors that speak OT protocols safely.'
  },
  {
    title: 'Real-Time Asset Map',
    description: 'Visualize assets by facility, network segment, and risk level.'
  },
  {
    title: 'Multi-Facility Inventory',
    description: 'Centralize asset visibility across plants and remote sites.'
  },
  {
    title: 'Always-Current Profiles',
    description: 'Continuously update asset details and firmware context.'
  }
];

const reasons = [
  {
    title: 'Safety First',
    description: 'Passive discovery prevents operational disruption.'
  },
  {
    title: 'Accuracy at Scale',
    description: 'Fingerprints + protocol context reduce false assets.'
  },
  {
    title: 'Faster Response',
    description: 'Know what is on the network before incidents escalate.'
  }
];

export default function AssetVisibilityPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Asset Visibility</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          See every OT asset and how it behaves.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos builds an always-current inventory of PLCs, HMIs, SCADA servers, and sensors using
          passive discovery and protocol-aware fingerprinting.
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
          <h2 className="mt-3 text-3xl font-semibold">Visibility designed for OT realities.</h2>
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
          title="Asset visibility in under 5 minutes."
          description="Watch how Dinos inventories OT networks with zero disruption."
          ctaLabel="Watch demo"
          ctaHref="/request-demo"
          imageSrc="/marketing/control-panel.jpg"
        />
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <p className="text-xs uppercase text-inkMuted">Customer Insight</p>
          <p className="mt-4 text-lg">
            “Dinos revealed unmanaged PLCs within the first hour and gave us the confidence to
            harden our segmentation plan without downtime.”
          </p>
          <p className="mt-4 text-sm text-inkMuted">Plant Security Lead, Automotive Manufacturing</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Why Dinos</p>
          <h2 className="mt-3 text-3xl font-semibold">Asset visibility teams can trust.</h2>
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
            <h3 className="text-2xl font-semibold">Start with complete visibility.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a Dinos walkthrough tailored to your OT environment.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
