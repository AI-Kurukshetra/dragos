import { Card } from '@/components/ui/Card';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function MonitoringPage() {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('network_traffic')
    .select('id, packets, asset:assets(name)')
    .order('captured_at', { ascending: false })
    .limit(6);

  const { data: perfData } = await supabase
    .from('network_traffic')
    .select('packets, bytes')
    .order('captured_at', { ascending: false })
    .limit(200);

  const streams =
    data?.map((item) => ({
      id: item.id,
      source: item.asset?.name ?? 'Unknown Sensor',
      status: item.packets > 1000 ? 'Healthy' : 'Degraded',
      throughput: `${item.packets} packets`
    })) ?? [];

  const perfTotals = perfData?.reduce(
    (acc, row) => {
      acc.packets += row.packets ?? 0;
      acc.bytes += Number(row.bytes ?? 0);
      return acc;
    },
    { packets: 0, bytes: 0 }
  ) ?? { packets: 0, bytes: 0 };

  const avgPackets = perfData?.length ? Math.round(perfTotals.packets / perfData.length) : 0;
  const avgBytes = perfData?.length ? Math.round(perfTotals.bytes / perfData.length) : 0;
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Real-Time Monitoring</h2>
        <p className="text-sm text-inkMuted">
          Live packet inspection and protocol telemetry streams.
        </p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <p className="text-sm text-inkMuted">Average Packets</p>
          <p className="mt-3 text-2xl font-semibold">{avgPackets}</p>
          <p className="mt-2 text-xs text-inkMuted">Network performance baseline</p>
        </Card>
        <Card>
          <p className="text-sm text-inkMuted">Average Bytes</p>
          <p className="mt-3 text-2xl font-semibold">{avgBytes}</p>
          <p className="mt-2 text-xs text-inkMuted">Traffic volume per interval</p>
        </Card>
        <Card>
          <p className="text-sm text-inkMuted">Transport Security</p>
          <p className="mt-3 text-2xl font-semibold">TLS 1.3</p>
          <p className="mt-2 text-xs text-inkMuted">Encrypted sensor uplinks</p>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {streams.length ? (
          streams.map((stream) => (
            <Card key={stream.id}>
              <p className="text-sm text-inkMuted">{stream.source}</p>
              <p className="mt-3 text-2xl font-semibold">{stream.throughput}</p>
              <p className="mt-2 text-sm text-inkMuted">Status: {stream.status}</p>
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-sm text-inkMuted">No telemetry received yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
