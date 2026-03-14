'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { redirect } from 'next/navigation';

export async function signIn(formData: FormData) {
  const email = String(formData.get('email') || '');
  const password = String(formData.get('password') || '');

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect('/dashboard?success=Welcome%20back');
}

export async function signUp(formData: FormData) {
  const email = String(formData.get('email') || '');
  const password = String(formData.get('password') || '');
  const fullName = String(formData.get('full_name') || '');

  const supabase = await createSupabaseServerClient();
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName }
      }
    });

    if (error) {
      redirect(`/signup?error=${encodeURIComponent(error.message)}`);
    }

    if (data.user) {
      const admin = createSupabaseAdminClient();
      if (admin) {
        const { error: insertError } = await admin.from('users').insert({
          id: data.user.id,
          full_name: fullName,
          role: 'Viewer'
        });
        if (insertError) {
          redirect(`/signup?error=${encodeURIComponent(insertError.message)}`);
        }
      } else {
        const { error: fallbackError } = await supabase.from('users').insert({
          id: data.user.id,
          full_name: fullName,
          role: 'Viewer'
        });
        if (fallbackError) {
          redirect(
            '/login?info=Account%20created.%20Profile%20pending%20admin%20setup.'
          );
        }
      }
    }

    if (!data.session) {
      redirect('/login?info=Please%20confirm%20your%20email%20to%20sign%20in');
    }

    redirect('/dashboard?success=Account%20created');
  } catch (err) {
    const digest = (err as { digest?: string } | null)?.digest;
    if (digest && digest.includes('NEXT_REDIRECT')) {
      throw err;
    }
    const message = err instanceof Error ? err.message : 'Signup failed';
    redirect(`/signup?error=${encodeURIComponent(message)}`);
  }
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect('/login?success=Signed%20out');
}
