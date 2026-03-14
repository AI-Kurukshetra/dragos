import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function MobileConsolePage() {
  return (
    <div className="min-h-screen bg-canvas px-4 py-6">
      <div className="mx-auto max-w-sm space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Mobile Ops</p>
          <h1 className="text-2xl font-semibold">Dinos</h1>
        </div>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-inkMuted">Active Incidents</p>
              <p className="mt-2 text-2xl font-semibold">3</p>
            </div>
            <Badge tone="danger">Critical</Badge>
          </div>
        </Card>
        <Card>
          <p className="text-sm text-inkMuted">Latest Alert</p>
          <p className="mt-2 text-base font-semibold">Unauthorized DNP3 Command</p>
          <p className="mt-2 text-xs text-inkMuted">Facility: Line 4 • 2 min ago</p>
        </Card>
        <Card>
          <p className="text-sm text-inkMuted">On-Call Actions</p>
          <div className="mt-3 grid gap-2 text-xs text-inkMuted">
            <div className="rounded-xl border border-white/10 px-3 py-2">Escalate Incident</div>
            <div className="rounded-xl border border-white/10 px-3 py-2">Notify Plant Ops</div>
            <div className="rounded-xl border border-white/10 px-3 py-2">Open Playbook</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
