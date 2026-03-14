import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function getAnalyticsSnapshot() {
  const supabase = await createSupabaseServerClient();
  const [{ count: assets }, { count: threats }, { count: incidents }, { count: alerts }] =
    await Promise.all([
      supabase.from('assets').select('*', { count: 'exact', head: true }),
      supabase.from('threats').select('*', { count: 'exact', head: true }),
      supabase.from('incidents').select('*', { count: 'exact', head: true }),
      supabase.from('alerts').select('*', { count: 'exact', head: true })
    ]);

  return {
    assets: assets ?? 0,
    threats: threats ?? 0,
    incidents: incidents ?? 0,
    alerts: alerts ?? 0
  };
}
