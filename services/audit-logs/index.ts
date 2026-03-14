import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function listAuditLogs(limit = 100) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('audit_logs')
    .select('id, action, entity, created_at, user:users(full_name)')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data ?? [];
}
