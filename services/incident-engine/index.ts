import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function createIncident(payload: {
  title: string;
  priority: 'p1' | 'p2' | 'p3' | 'p4';
  description?: string;
}) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('incidents')
    .insert({
      title: payload.title,
      priority: payload.priority,
      status: 'open',
      description: payload.description ?? null
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function transitionIncident(
  incidentId: string,
  status: 'open' | 'in_response' | 'resolved'
) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from('incidents')
    .update({ status })
    .eq('id', incidentId)
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data;
}
