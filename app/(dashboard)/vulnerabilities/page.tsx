import { DataTable } from '@/components/tables/DataTable';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function VulnerabilitiesPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('vulnerabilities')
    .select('id, cve_id, severity, status, asset:assets(name)')
    .order('created_at', { ascending: false });

  const rows =
    data?.map((item) => ({
      id: item.id,
      cve: item.cve_id ?? 'Unassigned',
      asset: item.asset?.name ?? 'Unknown',
      severity: item.severity,
      status: item.status
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Vulnerability Management</h2>
        <p className="text-sm text-inkMuted">Firmware and configuration exposures.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'cve', label: 'CVE' },
          { key: 'asset', label: 'Asset' },
          {
            key: 'severity',
            label: 'Severity',
            render: (value) => (
              <Badge tone={value === 'High' ? 'warning' : 'neutral'}>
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
