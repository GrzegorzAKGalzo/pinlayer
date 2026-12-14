import type { ReactNode } from 'react'
import { checkEnvironment, type EnvironmentProblem } from './environment'

interface EnvironmentGateProps {
  children: ReactNode | ReactNode[]
}
const messages: Record<EnvironmentProblem, { title: string; description: string }> = {
  'insecure-context': {
    title: 'Otwórz aplikację przez localhost lub HTTPS',
    description:
      'Ta strona została otwarta przez niezabezpieczony adres. Przeglądarka blokuje wtedy funkcje potrzebne do zapisu map.',
  },
  'no-indexeddb': {
    title: 'Twoja przeglądarka blokuje zapis danych',
    description:
      'PinLayer przechowuje mapy w przeglądarce. Wyłącz tryb prywatny lub zezwól stronie na zapisywanie danych.',
  },
}

export default function EnvironmentGate({ children }: EnvironmentGateProps) {
  const problem = checkEnvironment({
    isSecureContext: window.isSecureContext,
    indexedDB: window.indexedDB,
  })
  if (problem === null) return children
  const { title, description } = messages[problem]

  return (
    <main className="...">
      <h1>{title}</h1>
      <p>{description}</p>
    </main>
  )
}
