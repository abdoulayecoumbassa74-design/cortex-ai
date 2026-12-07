import { redirect } from 'next/navigation'
import { SignOutButton } from '@/components/auth/sign-out-button'
import { createClient } from '@/lib/supabase/server'

export default async function ProtectedPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  const displayName: string =
    user.user_metadata?.user_name ?? user.user_metadata?.full_name ?? user.email ?? 'there'

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 text-center text-foreground">
      <div className="flex max-w-md flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Bienvenue, {displayName}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Votre session GitHub est active. Cette page n&apos;est accessible qu&apos;aux utilisateurs connectés.
        </p>
      </div>
      <SignOutButton />
    </main>
  )
}
