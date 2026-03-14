import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';
import { logAuditEvent } from '@/lib/security/audit';

const incidentSchema = z.object({
  title: z.string().min(4),
  priority: z.enum(['p1', 'p2', 'p3', 'p4']).default('p3'),
  status: z.enum(['open', 'in_response', 'resolved']).default('open'),
  description: z.string().nullable().optional()
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from('incidents').select('*').order('created_at', {
    ascending: false
  });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Incident Responder');
  if (authError) return authError;
  const parsed = await parseBody(request, incidentSchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('incidents')
    .insert(parsed.data)
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  await logAuditEvent({
    action: 'incident_created',
    entity: 'incidents',
    entity_id: data.id
  });
  return ok(data);
}
