import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function CompliancePage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('compliance_reports')
    .select('id, framework, score')
    .order('created_at', { ascending: false });

  const reports =
    data?.map((report) => ({
      id: report.id,
      framework: report.framework,
      status: 'Generated',
      score: report.score
    })) ?? [];
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Compliance Reports</h2>
        <p className="text-sm text-inkMuted">
          NERC CIP, IEC 62443, and NIST CSF reporting.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {reports.length ? (
          reports.map((report) => (
            <Card key={report.id}>
              <div className="flex items-center justify-between">
                <p className="text-sm text-inkMuted">{report.framework}</p>
                <Badge tone={report.status === 'Generated' ? 'success' : 'warning'}>
                  {report.status}
                </Badge>
              </div>
              <p className="mt-4 text-3xl font-semibold">{report.score}%</p>
              <p className="text-sm text-inkMuted">Compliance score</p>
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-sm text-inkMuted">No compliance reports generated yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
