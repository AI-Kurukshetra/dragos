import { DataTable } from '@/components/tables/DataTable';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { listAlertRules } from '@/services/alert-rules';

export default async function AlertsPage() {
  const supabase = await createSupabaseServerClient();
  const rules = listAlertRules();
  const { data } = await supabase
    .from('alerts')
    .select('id, type, severity, status')
    .order('created_at', { ascending: false });

  const rows =
    data?.map((alert) => ({
      id: alert.id,
      type: alert.type,
      severity: alert.severity,
      status: alert.status
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Alert Management</h2>
        <p className="text-sm text-inkMuted">Prioritize, filter, and escalate alerts.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'type', label: 'Alert' },
          {
            key: 'severity',
            label: 'Severity',
            render: (value) => (
              <Badge tone={value === 'Critical' ? 'danger' : 'warning'}>
                {String(value)}
              </Badge>
            )
          },
          { key: 'status', label: 'Status' }
        ]}
        rows={rows}
      />
      <Card>
        <h3 className="text-lg font-semibold">Custom Alert Rules</h3>
        <p className="text-sm text-inkMuted">
          Create detection logic tailored to facility operations.
        </p>
      </Card>
      <DataTable
        columns={[
          { key: 'name', label: 'Rule' },
          { key: 'condition', label: 'Condition' },
          { key: 'severity', label: 'Severity' },
          { key: 'status', label: 'Status' }
        ]}
        rows={rules}
      />
    </div>
  );
}
