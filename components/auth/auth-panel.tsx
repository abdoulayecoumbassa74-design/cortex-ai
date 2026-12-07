import { GitHubSignInButton } from '@/components/auth/github-sign-in-button'

export function AuthPanel() {
  return (
    <main className="flex min-h-svh w-full flex-col bg-background text-foreground lg:flex-row">
      <section className="flex flex-col justify-between gap-12 border-b border-border p-6 sm:p-10 lg:w-1/2 lg:border-b-0 lg:border-r lg:p-16">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          <span className="text-lg font-semibold tracking-tight">Cortex AI</span>
        </div>
        <div className="flex max-w-xl flex-col gap-5">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl">
            Votre espace de travail IA, prêt en quelques secondes.
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">
            Connectez-vous avec votre compte GitHub pour retrouver vos projets, vos déploiements et
            vos équipes.
          </p>
        </div>
        <p className="text-sm text-muted-foreground">
          Cortex AI n&apos;accède qu&apos;aux informations de profil nécessaires à votre connexion.
        </p>
      </section>

      <section className="flex flex-1 items-center justify-center p-6 sm:p-10 lg:p-16">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tight">Connexion</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Utilisez votre compte GitHub pour continuer.
            </p>
          </div>
          <GitHubSignInButton />
          <p className="text-xs leading-relaxed text-muted-foreground">
            En continuant, vous acceptez que votre compte GitHub soit utilisé pour créer votre profil
            Cortex AI.
          </p>
        </div>
      </section>
    </main>
  )
}
