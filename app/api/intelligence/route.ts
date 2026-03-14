import { createSupabaseServerClient } from '@/lib/supabase/server';
import { ok, fail } from '@/lib/api/response';

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('threat_intelligence')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return fail(error.message, 500);
  return ok(data ?? []);
}
