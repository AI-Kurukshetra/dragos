import { createSupabaseServerClient } from '@/lib/supabase/server';

const knownSignatures = [
  { pattern: 'modbus_write_multiple', severity: 'high', description: 'Modbus write burst' },
  { pattern: 'unauthorized_dnp3', severity: 'critical', description: 'Unauthorized DNP3 command' },
  { pattern: 'opcua_browse_flood', severity: 'medium', description: 'OPC-UA browse flood' }
];

export async function analyzeTraffic(payload: {
  asset_id: string;
  protocol: string;
  event: string;
}) {
  const signature = knownSignatures.find((sig) => payload.event.includes(sig.pattern));

  if (!signature) {
    return { matched: false } as const;
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('threats')
    .insert({
      asset_id: payload.asset_id,
      severity: signature.severity,
      description: signature.description,
      status: 'open'
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return { matched: true, threat: data } as const;
}
