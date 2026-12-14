export type EnvironmentProblem = 'insecure-context' | 'no-indexeddb'

export function checkEnvironment(env: {
  isSecureContext: boolean | undefined
  indexedDB: unknown
}): EnvironmentProblem | null {
  if (!env.isSecureContext === true) return 'insecure-context'
  if (!env.indexedDB || env.indexedDB == undefined) return 'no-indexeddb'
  return null
}
