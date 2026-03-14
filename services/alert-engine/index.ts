import { createSupabaseServerClient } from '@/lib/supabase/server';

export function prioritizeAlert(severity: string) {
  switch (severity) {
    case 'critical':
      return 1;
    case 'high':
      return 2;
    case 'medium':
      return 3;
    default:
      return 4;
  }
}

export async function createAlert(payload: {
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  source_id?: string | null;
}) {
  const supabase = await createSupabaseServerClient();
  const priority = prioritizeAlert(payload.severity);

  const { data, error } = await supabase
    .from('alerts')
    .insert({
      type: payload.type,
      severity: payload.severity,
      status: 'open',
      priority,
      source_id: payload.source_id ?? null
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
