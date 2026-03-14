import { Card } from '@/components/ui/Card';
import { NetworkTopology } from '@/components/network-visualization/NetworkTopology';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { buildSegmentationInsights, buildTopology } from '@/lib/utils/network';

export default async function NetworksPage() {
  const supabase = await createSupabaseServerClient();
  const [{ data: assets }, { data: traffic }] = await Promise.all([
    supabase.from('assets').select('id, name, risk_score, ip_address').limit(120),
    supabase
      .from('network_traffic')
      .select('asset_id, destination_ip')
      .order('captured_at', { ascending: false })
      .limit(200)
  ]);

  const topology = buildTopology(assets ?? [], traffic ?? []);
  const segmentation = buildSegmentationInsights(assets ?? [], traffic ?? []);
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Network Map</h2>
        <p className="text-sm text-inkMuted">
          Visualize OT communication flows and segmentation boundaries.
        </p>
      </Card>
      <NetworkTopology nodes={topology.nodes} links={topology.links} />
      <Card>
        <h3 className="text-lg font-semibold">Network Segmentation Analysis</h3>
        <p className="text-sm text-inkMuted">
          Segment-level flow analysis and recommended isolation actions.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        {segmentation.length ? (
          segmentation.slice(0, 6).map((segment) => (
            <Card key={segment.segment}>
              <p className="text-xs uppercase tracking-wide text-inkMuted">{segment.segment}</p>
              <p className="mt-2 text-sm text-inkMuted">
                Assets: {segment.assets.slice(0, 3).join(', ')}
                {segment.assets.length > 3 ? ` +${segment.assets.length - 3} more` : ''}
              </p>
              <p className="mt-3 text-sm">
                Cross-Segment Flows: <span className="font-semibold">{segment.crossSegmentFlows}</span>
              </p>
              <p className="mt-3 text-sm text-inkMuted">{segment.recommendation}</p>
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-sm text-inkMuted">No segmentation data available yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
