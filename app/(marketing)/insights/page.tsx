import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const insights = [
  {
    title: 'OT Threat Trends 2026',
    category: 'Report',
    description: 'Key adversary tactics targeting industrial operations.'
  },
  {
    title: 'Reducing OT Vulnerability Backlog',
    category: 'Briefing',
    description: 'Prioritize remediation without impacting uptime.'
  },
  {
    title: 'Building an OT Incident Response Plan',
    category: 'Guide',
    description: 'Playbook steps for safety-first response.'
  },
  {
    title: 'Modbus and DNP3 Risk Watch',
    category: 'Intel',
    description: 'Protocol-specific attack patterns to watch.'
  },
  {
    title: 'Network Segmentation in Manufacturing',
    category: 'Webinar',
    description: 'Design segmentation that supports production.'
  },
  {
    title: 'Operationalizing Threat Detection',
    category: 'Case Study',
    description: 'How multi-site operators reduced alert fatigue.'
  }
];

export default function InsightsPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Insights</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Insights for OT defenders.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Research, guides, and briefings from the Dinos intelligence team.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Subscribe for updates</Button>
          <Button href="/intel" variant="secondary">
            Threat intelligence
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src="/marketing/control-room.jpg"
            alt="Operations monitoring wall"
            className="h-[260px] w-full object-cover md:h-[320px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {insights.map((item) => (
            <Card key={item.title} className="flex h-full flex-col gap-3">
              <p className="text-xs uppercase tracking-[0.25em] text-inkMuted">{item.category}</p>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-inkMuted">{item.description}</p>
              <Button href="/request-demo" variant="ghost">
                Read more
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
