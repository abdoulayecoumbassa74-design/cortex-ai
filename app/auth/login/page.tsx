import { redirect } from 'next/navigation'
import { AuthPanel } from '@/components/auth/auth-panel'
import { createClient } from '@/lib/supabase/server'

export default async function LoginPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) redirect('/protected')

  return <AuthPanel />
}
