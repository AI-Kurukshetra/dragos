import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { ingestTraffic } from '@/services/network-monitoring/ingestion';
import { requireRole } from '@/lib/security/requireRole';
import { incrementMetric } from '@/lib/utils/metrics';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('network_traffic')
    .select('*')
    .order('captured_at', { ascending: false })
    .limit(50);

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

const trafficSchema = z.object({
  asset_id: z.string().uuid(),
  protocol_id: z.string().uuid().nullable().optional(),
  source_ip: z.string().ip().nullable().optional(),
  destination_ip: z.string().ip().nullable().optional(),
  bytes: z.number().int().nonnegative(),
  packets: z.number().int().nonnegative()
});

export async function POST(request: Request) {
  const authError = await requireRole('Security Analyst');
  if (authError) return authError;

  const parsed = await parseBody(request, trafficSchema);
  if ('error' in parsed) return parsed.error;

  const record = await ingestTraffic(parsed.data);
  incrementMetric('traffic_ingested');
  return ok(record);
}
