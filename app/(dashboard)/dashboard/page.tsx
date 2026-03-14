import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ThreatsBySeverity } from '@/components/charts/ThreatsBySeverity';
import { RiskTrend } from '@/components/charts/RiskTrend';
import { NetworkTopology } from '@/components/network-visualization/NetworkTopology';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { buildTopology } from '@/lib/utils/network';

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();
  const [
    { count: threatCount },
    { count: assetCount },
    { count: incidentCount },
    { data: compliance },
    { data: recentIncidents },
    { data: threatSamples },
    { data: riskAssessments },
    { data: assets },
    { data: traffic }
  ] = await Promise.all([
    supabase.from('threats').select('*', { count: 'exact', head: true }),
    supabase.from('assets').select('*', { count: 'exact', head: true }),
    supabase.from('incidents').select('*', { count: 'exact', head: true }),
    supabase
      .from('compliance_reports')
      .select('score')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from('incidents')
      .select('id, title, priority')
      .order('created_at', { ascending: false })
      .limit(3),
    supabase
      .from('threats')
      .select('severity, created_at')
      .order('created_at', { ascending: false })
      .limit(200),
    supabase
      .from('risk_assessments')
      .select('score, created_at')
      .order('created_at', { ascending: false })
      .limit(7),
    supabase
      .from('assets')
      .select('id, name, risk_score, ip_address')
      .order('created_at', { ascending: false })
      .limit(80),
    supabase
      .from('network_traffic')
      .select('asset_id, destination_ip')
      .order('captured_at', { ascending: false })
      .limit(120)
  ]);

  const complianceScore = compliance?.score ? `${compliance.score}%` : '—';
  const severityCounts = (threatSamples ?? []).reduce(
    (acc, threat) => {
      const key = threat.severity.toLowerCase();
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const threatsBySeverity = [
    { severity: 'Critical', count: severityCounts.critical ?? 0 },
    { severity: 'High', count: severityCounts.high ?? 0 },
    { severity: 'Medium', count: severityCounts.medium ?? 0 },
    { severity: 'Low', count: severityCounts.low ?? 0 }
  ];
  const riskTrend = (riskAssessments ?? [])
    .map((item) => ({
      day: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(
        new Date(item.created_at)
      ),
      score: item.score
    }))
    .reverse();
  const topology = buildTopology(assets ?? [], traffic ?? []);
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-4">
        {[
          { label: 'Active Threats', value: String(threatCount ?? 0), tone: 'danger' as const },
          { label: 'Monitored Assets', value: String(assetCount ?? 0), tone: 'success' as const },
          { label: 'Open Incidents', value: String(incidentCount ?? 0), tone: 'warning' as const },
          { label: 'Compliance Score', value: complianceScore, tone: 'success' as const }
        ].map((item) => (
          <Card key={item.label}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-inkMuted">{item.label}</p>
              <Badge tone={item.tone}>{item.tone}</Badge>
            </div>
            <p className="mt-4 text-3xl font-semibold">{item.value}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Threats by Severity</h2>
          <p className="text-sm text-inkMuted">Last 7 days across all facilities.</p>
          <ThreatsBySeverity data={threatsBySeverity} />
        </Card>
        <Card>
          <h2 className="text-lg font-semibold">Risk Trend</h2>
          <p className="text-sm text-inkMuted">Operational risk score movement.</p>
          <RiskTrend data={riskTrend} />
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <h2 className="text-lg font-semibold">Network Topology</h2>
          <p className="text-sm text-inkMuted">Active communication paths and risk indicators.</p>
          <NetworkTopology nodes={topology.nodes} links={topology.links} />
        </div>
        <Card>
          <h2 className="text-lg font-semibold">Response Queue</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {recentIncidents?.length ? (
              recentIncidents.map((incident) => (
                <li key={incident.id}>
                  <p className="font-semibold">{incident.title}</p>
                  <p className="text-inkMuted">
                    Priority {incident.priority.toUpperCase()} · Incident #
                    {incident.id.slice(0, 6)}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-inkMuted">No incidents in queue.</li>
            )}
          </ul>
        </Card>
      </section>
    </div>
  );
}
