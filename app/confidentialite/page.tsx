import type { Metadata } from 'next'
import { LegalDocument, type LegalSection } from '@/components/legal/legal-document'

export const metadata: Metadata = {
  title: "Politique de confidentialité | Cortex AI",
  description: "La politique de confidentialité de Cortex AI, un projet de Frankenstein Labs.",
}

const sections: LegalSection[] = [
  {
    title: "Responsable du traitement",
    paragraphs: [
      "Le responsable du traitement de vos données est Frankenstein Labs, représenté par Abdoulaye Coumbassa, responsable du projet Cortex AI.",
    ],
  },
  {
    title: "Données collectées",
    paragraphs: [
      "À l'inscription par e-mail, nous collectons votre adresse e-mail et le mot de passe que vous choisissez. Le mot de passe est haché et n'est jamais conservé en clair.",
      "Lorsque vous vous connectez avec GitHub, nous recevons les informations de profil nécessaires à votre connexion, comme votre nom d'utilisateur et votre adresse e-mail GitHub.",
    ],
  },
  {
    title: "Finalités",
    paragraphs: [
      "Vos données servent à créer et sécuriser votre compte, à vous authentifier et à fournir le service Cortex AI.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "Cortex AI utilise des cookies de session strictement nécessaires pour maintenir votre connexion. Nous n'utilisons pas de cookies publicitaires.",
    ],
  },
  {
    title: "Sous-traitants",
    paragraphs: [
      "Vos données sont hébergées et traitées par Supabase (authentification et base de données) et Vercel (hébergement de l'application). Lorsque vous vous connectez avec GitHub, GitHub intervient comme fournisseur d'identité.",
    ],
  },
  {
    title: "Durée de conservation",
    paragraphs: [
      "Vos données sont conservées tant que votre compte est actif. Elles sont supprimées après votre demande de suppression du compte, sous réserve des obligations légales.",
    ],
  },
  {
    title: "Sécurité",
    paragraphs: [
      "Nous appliquons des mesures raisonnables de protection : mots de passe hachés, connexions chiffrées (HTTPS) et accès aux données restreint aux personnes qui en ont besoin.",
    ],
  },
  {
    title: "Vos droits",
    paragraphs: [
      "Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression, et vous opposer à leur traitement. Adressez votre demande à Abdoulaye Coumbassa à l'adresse [adresse e-mail de contact à renseigner].",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Politique de confidentialité"
      lastUpdated="7 décembre 2026"
      intro="Cette politique explique quelles données Cortex AI, un projet de Frankenstein Labs, collecte lorsque vous utilisez le service, et comment elles sont protégées."
      sections={sections}
    />
  )
}
