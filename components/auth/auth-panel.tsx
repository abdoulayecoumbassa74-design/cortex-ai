'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Layers } from 'lucide-react'
import { AuthForm, type AuthMode } from '@/components/auth/auth-form'
import { GitHubSignInButton } from '@/components/auth/github-sign-in-button'

const modeCopy: Record<
  AuthMode,
  { title: string; switchPrompt: string; switchLabel: string; submitLabel: string }
> = {
  'sign-in': {
    title: 'Bienvenue sur Cortex AI',
    switchPrompt: 'Pas encore de compte ?',
    switchLabel: 'Créer un compte',
    submitLabel: 'Se connecter',
  },
  'sign-up': {
    title: 'Créez votre compte Cortex AI',
    switchPrompt: 'Vous avez déjà un compte ?',
    switchLabel: 'Se connecter',
    submitLabel: 'Créer mon compte',
  },
}

export function AuthPanel() {
  const [mode, setMode] = useState<AuthMode>('sign-in')
  const copy = modeCopy[mode]
  const switchMode = () => setMode((current) => (current === 'sign-in' ? 'sign-up' : 'sign-in'))

  return (
    <main className="flex min-h-svh w-full items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <header className="flex flex-col items-center gap-4 text-center">
          <span className="flex size-10 items-center justify-center rounded-lg border border-border">
            <Layers className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight text-balance">{copy.title}</h1>
            <p className="text-sm text-muted-foreground">
              {copy.switchPrompt}{' '}
              <button
                type="button"
                onClick={switchMode}
                className="rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copy.switchLabel}
              </button>
            </p>
          </div>
        </header>

        <AuthForm key={mode} mode={mode} submitLabel={copy.submitLabel} />

        <div className="flex items-center gap-4">
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
          <span className="text-sm text-muted-foreground">Ou</span>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>

        <GitHubSignInButton />

        <p className="text-center text-xs leading-relaxed text-muted-foreground text-pretty">
          En continuant, vous acceptez les{' '}
          <Link href="/conditions-utilisation" className="text-foreground underline underline-offset-4 hover:text-primary">
            conditions d&apos;utilisation
          </Link>{' '}
          et la{' '}
          <Link href="/confidentialite" className="text-foreground underline underline-offset-4 hover:text-primary">
            politique de confidentialité
          </Link>{' '}
          de Cortex AI.
        </p>
      </div>
    </main>
  )
}
