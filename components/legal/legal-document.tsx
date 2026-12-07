import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export type LegalSection = {
  title: string
  paragraphs: string[]
}

type LegalDocumentProps = {
  title: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
}

export function LegalDocument({ title, lastUpdated, intro, sections }: LegalDocumentProps) {
  return (
    <main className="min-h-svh bg-background px-6 py-16 text-foreground">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-10">
        <Link
          href="/auth/login"
          className="inline-flex w-fit items-center gap-2 rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Retour à la connexion
        </Link>

        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
          <p className="text-sm text-muted-foreground">Dernière mise à jour : {lastUpdated}</p>
          <p className="text-base leading-relaxed text-muted-foreground text-pretty">{intro}</p>
        </header>

        {sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted-foreground text-pretty">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  )
}
