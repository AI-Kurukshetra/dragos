import { signUp } from '../auth/actions';
import { Button } from '@/components/ui/Button';

export default async function SignupPage({
  searchParams
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  return (
    <div className="min-h-screen bg-canvas">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(244,184,96,0.18),_transparent_55%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-md items-center px-6">
        <div className="w-full rounded-3xl border border-white/10 bg-surface/90 p-8 shadow-2xl">
          <h1 className="text-3xl font-semibold">Create your account</h1>
          <p className="mt-2 text-sm text-inkMuted">
            Join Dinos to secure industrial operations.
          </p>
          <form action={signUp} className="mt-6 space-y-4">
            <input
              name="full_name"
              type="text"
              placeholder="Full name"
              className="w-full rounded-xl border border-white/10 bg-surfaceMuted px-4 py-3 text-sm"
              required
            />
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
            <Button type="submit" className="w-full justify-center">
              Create account
            </Button>
          </form>
          {resolvedSearchParams?.error ? (
            <p className="mt-4 text-sm text-danger">{resolvedSearchParams.error}</p>
          ) : null}
          <p className="mt-6 text-sm text-inkMuted">
            Already have access? <a href="/login" className="text-accent">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  );
}
