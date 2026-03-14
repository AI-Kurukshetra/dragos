import { createSupabaseBrowserClient } from './client';

export function subscribeToAlerts(onChange: () => void) {
  const supabase = createSupabaseBrowserClient();
  return supabase
    .channel('alerts-changes')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'alerts' },
      () => onChange()
    )
    .subscribe();
}
