import { DataTable } from '@/components/tables/DataTable';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { formatRiskScore } from '@/lib/utils/format';

export default async function AssetsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('assets')
    .select('id, name, type, protocol:protocols(name), risk_score, facility:facilities(name)')
    .order('created_at', { ascending: false });

  const rows =
    data?.map((asset) => ({
      id: asset.id,
      name: asset.name,
      type: asset.type,
      protocol: asset.protocol?.name ?? 'Unknown',
      risk: formatRiskScore(asset.risk_score ?? 0),
      facility: asset.facility?.name ?? 'Unassigned'
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Asset Inventory</h2>
        <p className="text-sm text-inkMuted">Device fingerprinting and protocol metadata.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'name', label: 'Asset' },
          { key: 'type', label: 'Type' },
          { key: 'protocol', label: 'Protocol' },
          {
            key: 'risk',
            label: 'Risk',
            render: (value) => (
              <Badge tone={value === 'Critical' ? 'danger' : value === 'High' ? 'warning' : 'success'}>
                {String(value)}
              </Badge>
            )
          },
          { key: 'facility', label: 'Facility' }
        ]}
        rows={rows}
      />
    </div>
  );
}
