import { Card } from '@/components/ui/Card';
import { DataTable } from '@/components/tables/DataTable';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const fallbackFeed = [
  {
    id: 'feed-1',
    title: 'DNP3 replay attempts detected',
    source: 'Dragos Intel',
    severity: 'High',
    created_at: 'Recent'
  },
  {
    id: 'feed-2',
    title: 'Modbus write anomalies in energy sector',
    source: 'ICS-CERT',
    severity: 'Medium',
    created_at: 'Recent'
  }
];

export default async function IntelligencePage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('threat_intelligence')
    .select('id, indicator, severity, description, created_at')
    .order('created_at', { ascending: false })
    .limit(20);

  const rows =
    data && data.length
      ? data.map((item) => ({
          id: item.id,
          title: item.indicator,
          source: item.description ?? 'External feed correlation',
          severity: item.severity ?? 'Medium',
          created_at: new Date(item.created_at).toLocaleString()
        }))
      : fallbackFeed;

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Threat Intelligence Integration</h2>
        <p className="text-sm text-inkMuted">
          External threat feeds correlated with OT detections.
        </p>
      </Card>
      <DataTable
        columns={[
          { key: 'title', label: 'Headline' },
          { key: 'source', label: 'Source' },
          { key: 'severity', label: 'Severity' },
          { key: 'created_at', label: 'Received' }
        ]}
        rows={rows}
      />
    </div>
  );
}
