import '@testing-library/jest-dom/vitest'
import 'fake-indexeddb/auto'
import { afterEach, beforeEach, vi } from 'vitest'
import { closeDb } from '../storage/db'

beforeEach(async () => {
  await closeDb()
  globalThis.indexedDB = new IDBFactory()
})
afterEach(() => vi.useRealTimers())
