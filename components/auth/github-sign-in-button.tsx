'use client'

import { useState } from 'react'
import { Github, LoaderCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export function GitHubSignInButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSignIn = async () => {
    setIsLoading(true)
    setError(null)

    const supabase = createClient()
    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
          `${window.location.origin}/auth/callback`,
      },
    })

    if (signInError) {
      console.error('GitHub sign-in error:', signInError)
      setError('Impossible de vous connecter avec GitHub. Réessayez dans un instant.')
      setIsLoading(false)
    }
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <Button
        type="button"
        onClick={handleSignIn}
        disabled={isLoading}
        aria-busy={isLoading}
        className="h-11 w-full gap-3 bg-secondary text-secondary-foreground hover:bg-secondary/90"
      >
        {isLoading ? (
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <Github className="size-5" aria-hidden="true" />
        )}
        {isLoading ? 'Redirection vers GitHub...' : 'Continuer avec GitHub'}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
