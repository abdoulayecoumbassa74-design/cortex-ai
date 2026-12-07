import Link from 'next/link'

export default function AuthErrorPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 text-center text-foreground">
      <div className="flex max-w-sm flex-col gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">La connexion a échoué</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          La session GitHub n&apos;a pas pu être vérifiée. Veuillez réessayer.
        </p>
      </div>
      <Link
        href="/auth/login"
        className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        Retour à la connexion
      </Link>
    </main>
  )
}
