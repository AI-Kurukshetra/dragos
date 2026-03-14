import { signIn } from '../auth/actions';
import { Button } from '@/components/ui/Button';

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  return (
    <div className="min-h-screen bg-canvas">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(73,220,177,0.16),_transparent_55%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-md items-center px-6">
        <div className="w-full rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl">
          <h1 className="text-3xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-inkMuted">
            Sign in to monitor OT networks with Dinos.
          </p>
          <form action={signIn} className="mt-6 space-y-4">
            <input
              name="email"
              type="email"
              placeholder="Email address"
              className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
              required
            />
            {resolvedSearchParams?.error ? (
              <p className="text-sm text-danger">{resolvedSearchParams.error}</p>
            ) : null}
            <Button type="submit" className="w-full justify-center">
              Sign in
            </Button>
          </form>
          <p className="mt-6 text-sm text-inkMuted">
            New here? <a href="/signup" className="text-accent">Create a Dinos account</a>
          </p>
        </div>
      </div>
    </div>
  );
}
