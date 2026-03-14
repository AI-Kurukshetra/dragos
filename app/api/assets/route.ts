import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';
import { logAuditEvent } from '@/lib/security/audit';
import { calculateRiskScore, criticalityFromType } from '@/lib/security/risk';

const assetSchema = z.object({
  name: z.string().min(2),
  type: z.string().min(2),
  facility_id: z.string().uuid().nullable().optional(),
  network_id: z.string().uuid().nullable().optional(),
  protocol_id: z.string().uuid().nullable().optional(),
  ip_address: z.string().ip().nullable().optional(),
  mac_address: z.string().min(8).nullable().optional()
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from('assets').select('*').order('created_at', {
    ascending: false
  });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Security Analyst');
  if (authError) return authError;
  const parsed = await parseBody(request, assetSchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const fingerprint = Buffer.from(`${parsed.data.name}-${parsed.data.type}`).toString('base64');

  const riskScore = calculateRiskScore({
    vulnerabilityCount: 0,
    threatCount: 0,
    assetCriticality: criticalityFromType(parsed.data.type)
  });

  const { data, error } = await supabase
    .from('assets')
    .insert({
      ...parsed.data,
      fingerprint,
      risk_score: riskScore
    })
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  await logAuditEvent({
    action: 'asset_created',
    entity: 'assets',
    entity_id: data.id,
    metadata: { name: data.name }
  });
  return ok(data);
}
