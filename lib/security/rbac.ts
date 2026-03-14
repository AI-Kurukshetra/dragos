import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { UserRole } from '@/types';

export const rolePriority: UserRole[] = [
  'Viewer',
  'Compliance Officer',
  'Incident Responder',
  'Security Analyst',
  'Admin'
];

export async function getCurrentUserRole() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return null;

  const { data } = await supabase
    .from('users')
    .select('role')
    .eq('id', userData.user.id)
    .single();

  return (data?.role as UserRole) ?? null;
}

export function hasRequiredRole(current: UserRole | null, required: UserRole) {
  if (!current) return false;
  return rolePriority.indexOf(current) >= rolePriority.indexOf(required);
}
