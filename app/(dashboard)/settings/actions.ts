'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getCurrentUserRole } from '@/lib/security/rbac';
import { logAuditEvent } from '@/lib/security/audit';
import { redirect } from 'next/navigation';

export async function updateProfile(formData: FormData) {
  const fullName = String(formData.get('full_name') || '');
  const role = String(formData.get('role') || 'Viewer');

  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    redirect('/login?error=Please%20sign%20in%20again');
  }

  const currentRole = await getCurrentUserRole();
  const updatePayload: { full_name: string; role?: string } = { full_name: fullName };
  if (currentRole === 'Admin') {
    updatePayload.role = role;
  }

  const { error } = await supabase.from('users').update(updatePayload).eq('id', userData.user.id);

  if (error) {
    redirect(`/settings?error=${encodeURIComponent(error.message)}`);
  }

  await logAuditEvent({
    action: 'profile_updated',
    entity: 'users',
    entity_id: userData.user.id
  });

  redirect('/settings?success=Profile%20updated');
}
