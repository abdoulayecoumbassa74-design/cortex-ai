'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export function SignOutButton() {
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Sign-out error:', error)
      return
    }
    router.push('/auth/login')
    router.refresh()
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleSignOut}
      className="h-10 border-border bg-transparent text-foreground hover:bg-muted"
    >
      Se déconnecter
    </Button>
  )
}
