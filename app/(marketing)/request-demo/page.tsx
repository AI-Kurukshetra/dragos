import { Card } from '@/components/ui/Card';
import { DemoBookingForm } from '@/components/marketing/DemoBookingForm';

export default function RequestDemoPage() {
  return (
    <main className="relative">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Request a Demo</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
              Book a 30-minute virtual demo with Dinos.
            </h1>
            <p className="mt-4 max-w-xl text-base text-inkMuted">
              Choose a time that works for you. We’ll send a Google Meet invite and a confirmation
              email right away.
            </p>
            <div className="mt-6 space-y-3 text-sm text-inkMuted">
              <p>• Meet link included in the calendar invite</p>
              <p>• Internal attendee: dharak.patel@bacancy.com</p>
              <p>• 30-minute session length</p>
            </div>
          </div>
          <Card>
            <DemoBookingForm />
          </Card>
        </div>
      </section>
    </main>
  );
}
