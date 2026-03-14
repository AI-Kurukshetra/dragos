import { Sidebar } from '@/components/ui/Sidebar';
import { signOut } from '../auth/actions';

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-white/10 px-8 py-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-inkMuted">Operations</p>
            <h1 className="text-2xl font-semibold">Dinos Command Center</h1>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-inkMuted hover:text-ink"
            >
              Sign out
            </button>
          </form>
        </header>
        <main className="space-y-8 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
