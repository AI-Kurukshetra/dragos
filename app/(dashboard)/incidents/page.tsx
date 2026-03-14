import { DataTable } from '@/components/tables/DataTable';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function IncidentsPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('incidents')
    .select('id, title, priority, status')
    .order('created_at', { ascending: false });

  const rows =
    data?.map((incident) => ({
      id: incident.id,
      title: incident.title,
      priority: incident.priority.toUpperCase(),
      status: incident.status.replace('_', ' ')
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Incident Response</h2>
        <p className="text-sm text-inkMuted">Track response workflows and ownership.</p>
      </Card>
      <DataTable
        columns={[
          { key: 'title', label: 'Incident' },
          {
            key: 'priority',
            label: 'Priority',
            render: (value) => (
              <Badge tone={value === 'P1' ? 'danger' : 'warning'}>{String(value)}</Badge>
            )
          },
          { key: 'status', label: 'Status' }
        ]}
        rows={rows}
      />
    </div>
  );
}
