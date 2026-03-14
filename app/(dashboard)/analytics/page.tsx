import { Card } from '@/components/ui/Card';
import { RiskTrend } from '@/components/charts/RiskTrend';
import { IncidentCounts } from '@/components/charts/IncidentCounts';
import { AlertFrequency } from '@/components/charts/AlertFrequency';
import { AssetRiskDistribution } from '@/components/charts/AssetRiskDistribution';
import { formatRiskScore } from '@/lib/utils/format';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function AnalyticsPage() {
  const supabase = await createSupabaseServerClient();
  const [
    { count: threatCount },
    { count: vulnCount },
    { count: facilityCount },
    { data: riskAssessments },
    { data: incidents },
    { data: alerts },
    { data: assets }
  ] = await Promise.all([
    supabase.from('threats').select('*', { count: 'exact', head: true }),
    supabase.from('vulnerabilities').select('*', { count: 'exact', head: true }),
    supabase.from('facilities').select('*', { count: 'exact', head: true }),
    supabase
      .from('risk_assessments')
      .select('score, created_at')
      .order('created_at', { ascending: false })
      .limit(14),
    supabase
      .from('incidents')
      .select('status, created_at')
      .order('created_at', { ascending: false })
      .limit(100),
    supabase
      .from('alerts')
      .select('created_at')
      .order('created_at', { ascending: false })
      .limit(100),
    supabase
      .from('assets')
      .select('risk_score')
      .order('created_at', { ascending: false })
      .limit(200)
  ]);

  const riskTrend = (riskAssessments ?? [])
    .map((item) => ({
      day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(
        new Date(item.created_at)
      ),
      score: item.score
    }))
    .reverse();
  const incidentCounts = (incidents ?? []).reduce(
    (acc, incident) => {
      const label = incident.status.replace('_', ' ');
      acc[label] = (acc[label] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const incidentCountData = Object.entries(incidentCounts).map(([label, count]) => ({
    label,
    count
  }));
  const alertFrequencyMap = (alerts ?? []).reduce(
    (acc, alert) => {
      const label = new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit' }).format(
        new Date(alert.created_at)
      );
      acc[label] = (acc[label] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const alertFrequencyData = Object.entries(alertFrequencyMap).map(([label, count]) => ({
    label,
    count
  }));
  const riskDistribution = (assets ?? []).reduce(
    (acc, asset) => {
      const label = formatRiskScore(asset.risk_score).toUpperCase();
      acc[label] = (acc[label] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const riskDistributionData = Object.entries(riskDistribution).map(([label, value]) => ({
    label,
    value
  }));
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Historical Security Analytics</h2>
        <p className="text-sm text-inkMuted">
          Trend analysis for threat patterns and risk evolution.
        </p>
      </Card>
      <Card>
        <h3 className="text-lg font-semibold">Risk Trend</h3>
        <RiskTrend data={riskTrend} />
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="text-lg font-semibold">Incident Counts</h3>
          <IncidentCounts data={incidentCountData} />
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Alert Frequency</h3>
          <AlertFrequency data={alertFrequencyData} />
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Asset Risk Distribution</h3>
          <AssetRiskDistribution data={riskDistributionData} />
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { label: 'Active Threats', value: String(threatCount ?? 0) },
          { label: 'Open Vulnerabilities', value: String(vulnCount ?? 0) },
          { label: 'Facilities Monitored', value: String(facilityCount ?? 0) }
        ].map((item) => (
          <Card key={item.label}>
            <p className="text-sm text-inkMuted">{item.label}</p>
            <p className="mt-4 text-2xl font-semibold">{item.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
