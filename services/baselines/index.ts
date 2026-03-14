import { createSupabaseServerClient } from '@/lib/supabase/server';

export type BaselineSummary = {
  id: string;
  asset: string;
  avgPackets: number;
  avgBytes: number;
  lastSeen: string;
  status: 'stable' | 'drifting';
};

export async function getBaselineSummaries(): Promise<BaselineSummary[]> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from('network_traffic')
    .select('asset_id, packets, bytes, captured_at, asset:assets(name)')
    .order('captured_at', { ascending: false })
    .limit(500);

  if (!data) return [];

  const grouped = new Map<
    string,
    {
      asset: string;
      packets: number[];
      bytes: number[];
      lastSeen: string;
    }
  >();

  data.forEach((row) => {
    if (!row.asset_id) return;
    const existing = grouped.get(row.asset_id) ?? {
      asset: row.asset?.name ?? 'Unknown Asset',
      packets: [],
      bytes: [],
      lastSeen: row.captured_at
    };
    existing.packets.push(row.packets ?? 0);
    existing.bytes.push(Number(row.bytes ?? 0));
    if (row.captured_at > existing.lastSeen) existing.lastSeen = row.captured_at;
    grouped.set(row.asset_id, existing);
  });

  return Array.from(grouped.entries()).map(([id, entry]) => {
    const avgPackets = Math.round(
      entry.packets.reduce((sum, value) => sum + value, 0) / Math.max(entry.packets.length, 1)
    );
    const avgBytes = Math.round(
      entry.bytes.reduce((sum, value) => sum + value, 0) / Math.max(entry.bytes.length, 1)
    );
    const deviation = entry.packets.some((value) => Math.abs(value - avgPackets) > avgPackets * 0.6);
    return {
      id,
      asset: entry.asset,
      avgPackets,
      avgBytes,
      lastSeen: new Date(entry.lastSeen).toLocaleString(),
      status: deviation ? 'drifting' : 'stable'
    };
  });
}
