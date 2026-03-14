import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconCard } from '@/components/marketing/IconCard';

const values = [
  {
    title: 'Safety First',
    description: 'Every workflow prioritizes operational safety and uptime.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />
      </svg>
    )
  },
  {
    title: 'Industrial Expertise',
    description: 'Built by OT engineers and security practitioners.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 4h6v6H4z" />
        <path d="M14 4h6v6h-6z" />
        <path d="M9 14h6v6H9z" />
      </svg>
    )
  },
  {
    title: 'Collaborative Defense',
    description: 'We help teams work together across engineering and security.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="8" cy="10" r="3" />
        <circle cx="16" cy="10" r="3" />
        <path d="M4 20c0-3 2-5 4-5h8c2 0 4 2 4 5" />
      </svg>
    )
  }
];

const locations = [
  'Austin, TX — Global HQ',
  'Raleigh, NC — OT Research Hub',
  'Chicago, IL — Customer Success',
  'Frankfurt, DE — EMEA Operations'
];

export default function CompanyPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-16">
        <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Company</p>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
          Dinos exists to protect industrial operations.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-inkMuted">
          We build operationally safe cybersecurity tools for manufacturing, energy, and critical
          infrastructure teams.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/request-demo">Talk to Dinos</Button>
          <Button href="/platform" variant="secondary">
            Platform overview
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <img
            src="/marketing/industrial-plant.jpg"
            alt="Industrial facility operations"
            className="h-[260px] w-full object-cover md:h-[320px]"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <IconCard
              key={value.title}
              title={value.title}
              description={value.description}
              icon={value.icon}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Mission</p>
            <h2 className="mt-3 text-3xl font-semibold">Protecting uptime and safety.</h2>
            <p className="mt-3 text-sm text-inkMuted">
              Dinos aligns security, engineering, and operations teams with a single platform for
              detecting, prioritizing, and responding to OT threats.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-inkMuted">
            <ul className="space-y-3">
              <li>• OT-first design principles</li>
              <li>• Industry-specific threat intelligence</li>
              <li>• Safety and compliance alignment</li>
              <li>• Global response coverage</li>
            </ul>
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Global Presence</p>
          <div className="mt-4 grid gap-3 text-sm text-inkMuted md:grid-cols-2">
            {locations.map((location) => (
              <p key={location}>{location}</p>
            ))}
          </div>
        </Card>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-semibold">Join the Dinos team.</h3>
            <p className="mt-2 text-sm text-inkMuted">
              We are hiring OT security experts, analysts, and engineers.
            </p>
          </div>
          <Button href="/request-demo">View opportunities</Button>
        </Card>
      </section>
    </main>
  );
}
