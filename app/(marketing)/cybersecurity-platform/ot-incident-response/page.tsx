import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { VideoBlock } from '@/components/marketing/VideoBlock';

const pillars = [
  {
    title: 'Guided Response Playbooks',
    description: 'OT-specific steps for containment, investigation, and recovery.'
  },
  {
    title: 'Role-Based Workflow',
    description: 'Coordinate engineers, responders, and compliance teams.'
  },
  {
    title: 'Evidence Capture',
    description: 'Preserve artifacts and audit trails for reporting.'
  }
];

const difference = [
  {
    title: 'Operationally Safe Actions',
    description: 'Recommended actions protect uptime and safety constraints.'
  },
  {
    title: 'Integrated Telemetry',
    description: 'Surface asset context, alerts, and vulnerabilities in one view.'
  },
  {
    title: 'Multi-Facility Coordination',
    description: 'Coordinate response across plants and remote sites.'
  },
  {
    title: 'Compliance-Ready Reporting',
    description: 'Generate incident reports aligned with regulatory frameworks.'
  }
];

const reasons = [
  {
    title: 'Faster Containment',
    description: 'Playbooks reduce decision time during critical incidents.'
  },
  {
    title: 'Better Collaboration',
    description: 'Shared workflows for OT, IT, and safety teams.'
  },
  {
    title: 'Audit Confidence',
    description: 'Maintain defensible records and evidence.'
  }
];

export default function IncidentResponsePage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.10),_transparent_55%)]" />
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Response Playbooks</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          OT incident response built for operations.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos response playbooks guide teams through containment and recovery with workflows
          aligned to industrial safety and uptime requirements.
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
          <h2 className="mt-3 text-3xl font-semibold">Response workflows for OT teams.</h2>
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
          title="Experience the Dinos response workflow."
          description="Follow a playbook from detection through resolution."
          ctaLabel="Watch demo"
          ctaHref="/request-demo"
          imageSrc="/marketing/control-room.jpg"
        />
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <p className="text-xs uppercase text-inkMuted">Customer Insight</p>
          <p className="mt-4 text-lg">
            “The playbooks aligned security, engineering, and safety teams in one workflow. We
            resolved an incident without halting production.”
          </p>
          <p className="mt-4 text-sm text-inkMuted">Operations Manager, Chemical Processing</p>
        </Card>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Why Dinos</p>
          <h2 className="mt-3 text-3xl font-semibold">Response playbooks that respect uptime.</h2>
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
            <h3 className="text-2xl font-semibold">Be ready for the next OT incident.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Schedule a Dinos response playbook briefing.
            </p>
          </div>
          <Button href="/request-demo">Request a demo</Button>
        </Card>
      </section>
    </main>
  );
}
