import { Card } from '@/components/ui/Card';
import { DataTable } from '@/components/tables/DataTable';
import { getBaselineSummaries } from '@/services/baselines';

export default async function BaselinesPage() {
  const baselines = await getBaselineSummaries();

  const rows = baselines.map((baseline) => ({
    id: baseline.id,
    asset: baseline.asset,
    avgPackets: baseline.avgPackets,
    avgBytes: baseline.avgBytes,
    lastSeen: baseline.lastSeen,
    status: baseline.status
  }));

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Baseline Behavior Modeling</h2>
        <p className="text-sm text-inkMuted">
          Behavioral baselines derived from OT traffic history to detect deviations.
        </p>
      </Card>
      <DataTable
        columns={[
          { key: 'asset', label: 'Asset' },
          { key: 'avgPackets', label: 'Avg Packets' },
          { key: 'avgBytes', label: 'Avg Bytes' },
          { key: 'lastSeen', label: 'Last Seen' },
          { key: 'status', label: 'Status' }
        ]}
        rows={rows}
      />
    </div>
  );
}
