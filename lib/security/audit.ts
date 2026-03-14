import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function logAuditEvent(payload: {
  action: string;
  entity: string;
  entity_id?: string | null;
  metadata?: Record<string, unknown>;
}) {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id ?? null;

  let auditUserId: string | null = userId;
  if (userId) {
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('id', userId)
      .maybeSingle();
    if (!existingUser) {
      auditUserId = null;
    }
  }

  const { data, error } = await supabase
    .from('audit_logs')
    .insert({
      user_id: auditUserId,
      action: payload.action,
      entity: payload.entity,
      entity_id: payload.entity_id ?? null,
      metadata: payload.metadata ?? {}
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
