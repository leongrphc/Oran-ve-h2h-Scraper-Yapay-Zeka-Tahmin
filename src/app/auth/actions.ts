'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/login?error=' + encodeURIComponent(error.message))
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  // Get the origin from the request headers if possible, or fallback to a default
  // Since this is a server action, we don't have direct access to the request object here
  // But we can assume the callback route is at /auth/callback
  // For now, we'll rely on Supabase's default site URL or configured redirect URLs
  // Ideally, we should pass the origin or construct it. 
  // In Server Actions, `headers()` can be used.
  
  const headersList = await import('next/headers').then(mod => mod.headers())
  const origin = headersList.get('origin') || 'http://localhost:3000'

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    full_name: formData.get('full_name') as string,
  }

  const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
          data: {
              full_name: data.full_name
          },
          emailRedirectTo: `${origin}/auth/callback`
      }
  })

  if (error) {
    redirect('/signup?error=' + encodeURIComponent(error.message))
  }

  // Redirect to verification page instead of home
  redirect('/auth/verify-email')
}

export async function signout() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/', 'layout')
    redirect('/login')
}
