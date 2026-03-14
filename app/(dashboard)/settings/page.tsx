import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { updateProfile } from './actions';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function SettingsPage() {
  const supabase = await createSupabaseServerClient();
  const { data: userData } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from('users')
    .select('full_name, role, created_at, email')
    .eq('id', userData.user?.id ?? '')
    .maybeSingle();

  const displayName = profile?.full_name || userData.user?.user_metadata?.full_name || 'User';
  const displayEmail = profile?.email || userData.user?.email || 'Unknown';
  const displayRole = profile?.role || 'Viewer';
  const displayCreatedAt = profile?.created_at
    ? new Date(profile.created_at).toLocaleString()
    : 'Unknown';

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-lg font-semibold">Settings</h2>
        <p className="text-sm text-inkMuted">Role-based access and integrations.</p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="text-lg font-semibold">Current User</h3>
          <p className="text-sm text-inkMuted">Signed-in identity and role.</p>
          <div className="mt-4 space-y-2 text-sm text-inkMuted">
            <p>
              <span className="text-ink">Name:</span> {displayName}
            </p>
            <p>
              <span className="text-ink">Email:</span> {displayEmail}
            </p>
            <p>
              <span className="text-ink">Role:</span> {displayRole}
            </p>
            <p>
              <span className="text-ink">Member since:</span> {displayCreatedAt}
            </p>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Access Control</h3>
          <p className="text-sm text-inkMuted">
            Roles: Admin, Security Analyst, Incident Responder, Compliance Officer, Viewer.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="success">Admin</Badge>
            <Badge tone="warning">Security Analyst</Badge>
            <Badge tone="neutral">Incident Responder</Badge>
            <Badge tone="neutral">Compliance Officer</Badge>
            <Badge tone="neutral">Viewer</Badge>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Multi-Factor Authentication</h3>
          <p className="text-sm text-inkMuted">
            Enforce MFA for privileged roles and remote responders.
          </p>
          <div className="mt-4 flex items-center gap-3 text-xs text-inkMuted">
            <span className="rounded-full border border-white/10 px-3 py-1">TOTP</span>
            <span className="rounded-full border border-white/10 px-3 py-1">WebAuthn</span>
            <span className="rounded-full border border-white/10 px-3 py-1">SMS Backup</span>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">User Profile</h3>
          <form action={updateProfile} className="mt-4 space-y-3 text-sm">
            <input
              name="full_name"
              placeholder="Full name"
              className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3"
              defaultValue={profile?.full_name ?? ''}
            />
            <select
              name="role"
              className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3"
              defaultValue={displayRole}
            >
              {['Admin', 'Security Analyst', 'Incident Responder', 'Compliance Officer', 'Viewer'].map(
                (role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                )
              )}
            </select>
            <button
              type="submit"
              className="rounded-full border border-accent/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent"
            >
              Update profile
            </button>
          </form>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Integrations</h3>
          <p className="text-sm text-inkMuted">
            SIEM, SOAR, and threat intelligence feeds ready to connect.
          </p>
        </Card>
        <Card>
          <h3 className="text-lg font-semibold">Backup &amp; Recovery</h3>
          <p className="text-sm text-inkMuted">
            Automated configuration snapshots and recovery checkpoints.
          </p>
          <div className="mt-4 text-sm">
            <p className="text-inkMuted">Last backup: 2 hours ago</p>
            <p className="text-inkMuted">Retention: 30 days</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
