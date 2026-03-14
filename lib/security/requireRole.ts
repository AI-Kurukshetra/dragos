import { fail } from '@/lib/api/response';
import { getCurrentUserRole, hasRequiredRole } from '@/lib/security/rbac';
import type { UserRole } from '@/types';

export async function requireRole(required: UserRole) {
  const role = await getCurrentUserRole();
  if (!role || !hasRequiredRole(role, required)) {
    return fail('Forbidden', 403);
  }
  return null;
}
