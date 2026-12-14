import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, vi } from 'vitest'
import { closeDb } from '../storage/db'

// Without `globals: true` Testing Library cannot register its own cleanup,
// so components rendered in one test would stay in the DOM for the next one.
afterEach(() => cleanup())

beforeEach(async () => {
  await closeDb()
  globalThis.indexedDB = new IDBFactory()
})
afterEach(() => vi.useRealTimers())
