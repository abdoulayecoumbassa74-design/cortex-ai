'use client'

import { useId, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { LoaderCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export type AuthMode = 'sign-in' | 'sign-up'

type FormMessage = { tone: 'error' | 'info'; text: string }

function getSignInErrorText(code: string | undefined) {
  if (code === 'email_not_confirmed') {
    return 'Confirmez votre adresse e-mail avant de vous connecter.'
  }
  return 'E-mail ou mot de passe incorrect.'
}

function getSignUpErrorText(code: string | undefined) {
  if (code === 'weak_password') {
    return 'Ce mot de passe est trop faible. Utilisez au moins 8 caractères.'
  }
  return 'Impossible de créer le compte. Vérifiez les informations saisies.'
}

export function AuthForm({ mode, submitLabel }: { mode: AuthMode; submitLabel: string }) {
  const router = useRouter()
  const emailId = useId()
  const passwordId = useId()
  const passwordHintId = useId()
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<FormMessage | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    setIsLoading(true)
    setMessage(null)
    const supabase = createClient()

    if (mode === 'sign-in') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        console.error('Password sign-in error:', error)
        setMessage({ tone: 'error', text: getSignInErrorText(error.code) })
        setIsLoading(false)
        return
      }
      router.replace('/')
      router.refresh()
      return
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
          `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      console.error('Password sign-up error:', error)
      setMessage({ tone: 'error', text: getSignUpErrorText(error.code) })
      setIsLoading(false)
      return
    }

    if (data.session) {
      router.replace('/')
      router.refresh()
      return
    }

    setMessage({
      tone: 'info',
      text: 'Un e-mail de confirmation vous a été envoyé. Ouvrez-le pour activer votre compte.',
    })
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <Label htmlFor={emailId}>E-mail</Label>
        <Input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="nom@exemple.com"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={passwordId}>Mot de passe</Label>
        <Input
          id={passwordId}
          name="password"
          type="password"
          autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
          minLength={8}
          required
          aria-describedby={mode === 'sign-up' ? passwordHintId : undefined}
        />
        {mode === 'sign-up' && (
          <p id={passwordHintId} className="text-xs text-muted-foreground">
            8 caractères minimum.
          </p>
        )}
      </div>

      {message && (
        <p
          role="alert"
          className={message.tone === 'error' ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
        >
          {message.text}
        </p>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        aria-busy={isLoading}
        className="h-11 w-full gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
      >
        {isLoading && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
        {submitLabel}
      </Button>
    </form>
  )
}
