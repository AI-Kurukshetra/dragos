import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';
import { parseBody } from '@/lib/api/validation';
import { requireRole } from '@/lib/security/requireRole';

const networkSchema = z.object({
  name: z.string().min(2),
  facility_id: z.string().uuid().nullable().optional(),
  cidr_block: z.string().min(3).nullable().optional(),
  description: z.string().nullable().optional()
});

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.from('networks').select('*').order('created_at', {
    ascending: false
  });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}

export async function POST(request: Request) {
  const authError = await requireRole('Admin');
  if (authError) return authError;
  const parsed = await parseBody(request, networkSchema);
  if ('error' in parsed) return parsed.error;

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('networks')
    .insert(parsed.data)
    .select('*')
    .single();

  if (error) return fail(error.message, 500);
  return ok(data);
}
