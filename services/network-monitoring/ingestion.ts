import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function ingestTraffic(payload: {
  asset_id: string;
  protocol_id?: string | null;
  source_ip?: string | null;
  destination_ip?: string | null;
  bytes: number;
  packets: number;
}) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('network_traffic')
    .insert({
      asset_id: payload.asset_id,
      protocol_id: payload.protocol_id ?? null,
      source_ip: payload.source_ip ?? null,
      destination_ip: payload.destination_ip ?? null,
      bytes: payload.bytes,
      packets: payload.packets
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
