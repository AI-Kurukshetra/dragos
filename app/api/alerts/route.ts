import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';
import { prioritizeAlert } from '@/services/alert-engine';
import { logAuditEvent } from '@/lib/security/audit';

const alertSchema = z.object({
  type: z.string().min(3),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  status: z.enum(['open', 'acknowledged', 'closed']).default('open'),
  priority: z.number().int().min(1).max(4).optional(),
  source_id: z.string().uuid().nullable().optional()
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from('alerts').select('*').order('created_at', {
    ascending: false
  });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Security Analyst');
  if (authError) return authError;
  const parsed = await parseBody(request, alertSchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const priority = parsed.data.priority ?? prioritizeAlert(parsed.data.severity);

  const { data, error } = await supabase
    .from('alerts')
    .insert({ ...parsed.data, priority })
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  await logAuditEvent({
    action: 'alert_created',
    entity: 'alerts',
    entity_id: data.id
  });
  return ok(data);
}
