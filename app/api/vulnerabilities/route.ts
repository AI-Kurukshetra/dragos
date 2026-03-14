import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';
import { logAuditEvent } from '@/lib/security/audit';

const vulnerabilitySchema = z.object({
  asset_id: z.string().uuid().nullable().optional(),
  cve_id: z.string().nullable().optional(),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  status: z.enum(['open', 'mitigated', 'accepted']).default('open'),
  description: z.string().min(4)
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('vulnerabilities')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Security Analyst');
  if (authError) return authError;
  const parsed = await parseBody(request, vulnerabilitySchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('vulnerabilities')
    .insert(parsed.data)
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  await logAuditEvent({
    action: 'vulnerability_logged',
    entity: 'vulnerabilities',
    entity_id: data.id
  });
  return ok(data);
}
