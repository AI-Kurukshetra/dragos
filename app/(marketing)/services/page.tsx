import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconCard } from '@/components/marketing/IconCard';
import { DemoBookingForm } from '@/components/marketing/DemoBookingForm';

const services = [
  {
    title: 'OT Security Assessment',
    description: 'Baseline asset visibility, exposure, and segmentation health.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l8 4v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4z" />
      </svg>
    )
  },
  {
    title: 'Deployment & Sensor Rollout',
    description: 'Design OT-safe rollout plans across plants and zones.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3 7h18v10H3z" />
        <path d="M7 3h10v4H7z" />
      </svg>
    )
  },
  {
    title: 'Incident Response Readiness',
    description: 'Playbook design, tabletop exercises, and response training.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6l6 12H6z" />
      </svg>
    )
  },
  {
    title: 'Managed Threat Monitoring',
    description: '24/7 OT alert triage with escalation workflows.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
      </svg>
    )
  },
  {
    title: 'Compliance Enablement',
    description: 'Align reporting with NERC CIP, IEC 62443, and NIST CSF.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6 2h12v20H6z" />
      </svg>
    )
  },
  {
    title: 'OT Security Training',
    description: 'Hands-on training for engineers, SOC, and leadership.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 6h16v4H4z" />
        <path d="M4 12h10v6H4z" />
      </svg>
    )
  }
];

export default function ServicesPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Services</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Expert services for OT security outcomes.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          Dinos services teams partner with industrial operators to deploy, operationalize, and
          mature OT cybersecurity programs.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Request a consultation</Button>
          <Button href="/platform" variant="secondary">
            Explore platform
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src="/marketing/control-room.jpg"
            alt="Industrial control room"
            className="h-[260px] w-full object-cover md:h-[320px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <IconCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Delivery Model</p>
            <h2 className="mt-3 text-3xl font-semibold">Engagements tailored to your operations.</h2>
            <p className="mt-3 text-sm text-inkMuted">
              Combine advisory services, deployment support, and managed detection to match your
              OT maturity goals.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-inkMuted">
            <ul className="space-y-3">
              <li>• 2–4 week OT visibility assessment</li>
              <li>• 90-day deployment + training sprint</li>
              <li>• Continuous threat monitoring SLAs</li>
              <li>• Quarterly compliance reviews</li>
            </ul>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Build OT security momentum.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              Talk to a Dinos services advisor about your timeline and scope.
            </p>
          </div>
          <Button href="#book-demo">Talk to services</Button>
        </Card>
      </section>

      <section id="book-demo" className="mx-auto max-w-6xl px-6 pb-24">
        <Card className="grid gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Book a demo</p>
            <h2 className="mt-3 text-3xl font-semibold">Schedule a 30-minute virtual demo.</h2>
            <p className="mt-3 text-sm text-inkMuted">
              Pick a time that works for you and we’ll send a Google Meet invite with
              Dinos specialists.
            </p>
            <p className="mt-3 text-xs text-inkMuted">
              Calendar invites are sent to you and dharak.patel@bacancy.com.
            </p>
          </div>
          <DemoBookingForm />
        </Card>
      </section>
    </main>
  );
}
