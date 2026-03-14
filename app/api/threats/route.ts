import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';
import { logAuditEvent } from '@/lib/security/audit';

const threatSchema = z.object({
  asset_id: z.string().uuid().nullable().optional(),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  description: z.string().min(4),
  status: z.enum(['open', 'investigating', 'contained', 'resolved']).default('open')
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from('threats').select('*').order('created_at', {
    ascending: false
  });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Security Analyst');
  if (authError) return authError;
  const parsed = await parseBody(request, threatSchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('threats')
    .insert(parsed.data)
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  await logAuditEvent({
    action: 'threat_logged',
    entity: 'threats',
    entity_id: data.id
  });
  return ok(data);
}
