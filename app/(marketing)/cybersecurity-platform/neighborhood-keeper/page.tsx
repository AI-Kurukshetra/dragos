import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const pillars = [
  {
    title: 'Collective Defense',
    description: 'Share anonymized OT insights across facilities and partners.'
  },
  {
    title: 'Early Warning Signals',
    description: 'Detect industry-wide attack campaigns faster.'
  },
  {
    title: 'Cross-Site Correlation',
    description: 'Identify coordinated activity across plants.'
  }
];

const difference = [
  {
    title: 'Industry-Tuned Intelligence',
    description: 'Threat intel curated for manufacturing and critical infrastructure.'
  },
  {
    title: 'Secure Sharing',
    description: 'Anonymized data exchange keeps sensitive details protected.'
  },
  {
    title: 'Regional Insights',
    description: 'Identify localized campaigns affecting OT environments.'
  },
  {
    title: 'Actionable Alerts',
    description: 'Translate collective intelligence into response-ready alerts.'
  }
];

const reasons = [
  {
    title: 'Outpace Adversaries',
    description: 'Learn from peer environments before attacks spread.'
  },
  {
    title: 'Reduce Blind Spots',
    description: 'Shared intelligence fills visibility gaps across sites.'
  },
  {
    title: 'Stronger Community',
    description: 'A shared defense posture for industrial operators.'
  }
];

export default function NeighborhoodKeeperPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Neighborhood Keeper</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Collective defense for industrial operations.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos Neighborhood Keeper connects intelligence across facilities to provide early
          warning signals and coordinated defense against OT threats.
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
          <h2 className="mt-3 text-3xl font-semibold">Collective intelligence, OT precision.</h2>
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
          title="Explore shared OT intelligence."
          description="See how Dinos surfaces early indicators from peer environments."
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
            “Neighborhood Keeper warned us of a campaign targeting our sector weeks before the
            first attempt hit our plant.”
          </p>
          <p className="mt-4 text-sm text-inkMuted">CISO, Utilities Operator</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Why Dinos</p>
          <h2 className="mt-3 text-3xl font-semibold">Defend together, respond faster.</h2>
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
            <h3 className="text-2xl font-semibold">Join the Dinos defense network.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a Neighborhood Keeper briefing.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
