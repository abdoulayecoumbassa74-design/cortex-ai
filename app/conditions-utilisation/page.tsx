import type { Metadata } from 'next'
import { LegalDocument, type LegalSection } from '@/components/legal/legal-document'

export const metadata: Metadata = {
  title: "Conditions d'utilisation | Cortex AI",
  description: "Les conditions d'utilisation de Cortex AI, un projet de Frankenstein Labs.",
}

const sections: LegalSection[] = [
  {
    title: "Éditeur et objet du service",
    paragraphs: [
      "Cortex AI est un projet édité par Frankenstein Labs, créé et porté par Abdoulaye Coumbassa. Cortex AI est un espace de travail propulsé par l'intelligence artificielle.",
    ],
  },
  {
    title: "Utilisation par les développeurs",
    paragraphs: [
      "Cortex AI peut être utilisé par les développeurs pour concevoir, développer, tester et déployer leurs propres applications, sites et agents.",
      "Vous restez seul responsable des applications que vous créez, publiez ou exploitez avec le service, ainsi que des données qu'elles traitent.",
    ],
  },
  {
    title: "Création et sécurité du compte",
    paragraphs: [
      "Vous accédez à Cortex AI avec votre compte GitHub ou avec une adresse e-mail et un mot de passe. Vous vous engagez à fournir des informations exactes et à protéger vos identifiants.",
      "Vous devez nous signaler sans délai toute utilisation non autorisée de votre compte.",
    ],
  },
  {
    title: "Utilisation acceptable",
    paragraphs: [
      "Vous vous engagez à ne pas utiliser Cortex AI pour une activité illégale, pour porter atteinte aux droits de tiers, pour diffuser des logiciels malveillants ou pour tenter d'accéder aux comptes et aux données d'autrui.",
      "Vous ne devez pas contourner les mécanismes de sécurité ou de limitation d'usage de la plateforme.",
    ],
  },
  {
    title: "Vos contenus",
    paragraphs: [
      "Vous conservez l'ensemble des droits sur les contenus que vous créez ou importez. Vous autorisez Frankenstein Labs à les traiter uniquement dans la mesure nécessaire à la fourniture du service.",
    ],
  },
  {
    title: "Propriété intellectuelle",
    paragraphs: [
      "Frankenstein Labs détient les droits sur la plateforme Cortex AI, son interface, son code et sa marque. Toute reproduction ou exploitation non autorisée est interdite.",
    ],
  },
  {
    title: "Disponibilité et évolutions",
    paragraphs: [
      "Nous nous efforçons d'assurer la disponibilité de Cortex AI sans garantir un fonctionnement ininterrompu. Le service peut évoluer, être suspendu pour maintenance ou être modifié. Nous vous informons raisonnablement à l'avance des changements importants.",
    ],
  },
  {
    title: "Limitation de responsabilité",
    paragraphs: [
      "Dans la limite permise par la loi, Frankenstein Labs ne saurait être tenu responsable des dommages indirects résultant de l'utilisation du service ou de l'impossibilité de l'utiliser.",
    ],
  },
  {
    title: "Résiliation",
    paragraphs: [
      "Vous pouvez cesser d'utiliser Cortex AI à tout moment et demander la suppression de votre compte. Nous pouvons suspendre ou résilier un compte en cas de violation des présentes conditions.",
    ],
  },
  {
    title: "Droit applicable et contact",
    paragraphs: [
      "Les présentes conditions sont soumises au droit applicable dans le pays où Frankenstein Labs est établi. Pour toute question, contactez Abdoulaye Coumbassa, responsable du projet, à l'adresse [adresse e-mail de contact à renseigner].",
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalDocument
      title="Conditions d'utilisation"
      lastUpdated="7 décembre 2026"
      intro="Ces conditions régissent votre accès à Cortex AI, un projet de Frankenstein Labs, et son utilisation. En vous connectant, vous les acceptez."
      sections={sections}
    />
  )
}
