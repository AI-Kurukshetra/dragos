import { DataTable } from '@/components/tables/DataTable';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function ThreatsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('threats')
    .select('id, description, severity, status, asset:assets(name)')
    .order('created_at', { ascending: false });

  const rows =
    data?.map((threat) => ({
      id: threat.id,
      description: threat.description,
      severity: threat.severity,
      asset: threat.asset?.name ?? 'Unknown',
      status: threat.status
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Threat Monitoring</h2>
        <p className="text-sm text-inkMuted">Signature and anomaly detection signals.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'description', label: 'Threat' },
          { key: 'asset', label: 'Asset' },
          {
            key: 'severity',
            label: 'Severity',
            render: (value) => (
              <Badge tone={value === 'Critical' ? 'danger' : value === 'High' ? 'warning' : 'neutral'}>
                {String(value)}
              </Badge>
            )
          },
          { key: 'status', label: 'Status' }
        ]}
        rows={rows}
      />
    </div>
  );
}
