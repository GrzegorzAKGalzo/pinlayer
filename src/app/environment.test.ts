import { describe, expect, it } from 'vitest'
import { checkEnvironment } from './environment'

describe('checkEnvironment', () => {
  it.each([
    [true, {}, null],
    [false, {}, 'insecure-context'],
    [undefined, {}, 'insecure-context'],
    [true, undefined, 'no-indexeddb'],
    [false, undefined, 'insecure-context'],
  ])('secure=%s, indexedDB=%o → %s', (isSecureContext, indexedDB, expected) => {
    expect(checkEnvironment({ isSecureContext, indexedDB })).toBe(expected)
  })
})
