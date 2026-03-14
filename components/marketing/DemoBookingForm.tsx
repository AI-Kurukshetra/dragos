'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/ToastProvider';

export function DemoBookingForm() {
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [meetLink, setMeetLink] = useState<string | null>(null);
  const [emailId, setEmailId] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      company: String(formData.get('company') || ''),
      datetime: String(formData.get('datetime') || ''),
      notes: String(formData.get('notes') || '')
    };

    if (!payload.name || !payload.email || !payload.datetime) {
      push({ tone: 'error', message: 'Name, email, and date/time are required.' });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/demo-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to book demo');
      }
      setMeetLink(data.meetLink || null);
      setEmailId(data.emailId || null);
      if (data.warning) {
        push({ tone: 'warning', message: `Booked, but email failed: ${data.warning}` });
      } else {
        push({ tone: 'success', message: 'Demo booked! Check your inbox for details.' });
      }
      form.reset();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to book demo';
      push({ tone: 'error', message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <input
          name="name"
          placeholder="Full name"
          className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Work email"
          className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
          required
        />
      </div>
      <input
        name="company"
        placeholder="Company"
        className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
      />
      <input
        name="datetime"
        type="datetime-local"
        className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
        required
      />
      <textarea
        name="notes"
        placeholder="Notes (optional)"
        className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
        rows={4}
      />
      <Button type="submit" className="w-full justify-center" variant="primary">
        {loading ? 'Booking...' : 'Book demo'}
      </Button>
      {meetLink ? (
        <div className="rounded-xl border border-white/10 bg-surfaceMuted/60 p-4 text-sm">
          <p className="font-semibold">Your demo is booked.</p>
          <p className="mt-2">
            Meet link: <a className="text-lime-200 underline" href={meetLink}>{meetLink}</a>
          </p>
          {emailId ? <p className="mt-2 text-xs text-inkMuted">Email id: {emailId}</p> : null}
        </div>
      ) : null}
    </form>
  );
}
