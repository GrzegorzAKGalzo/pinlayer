import '@testing-library/jest-dom/vitest'
import 'fake-indexeddb/auto'
import { beforeEach } from 'vitest'
import { closeDb } from '../storage/db'

beforeEach(async () => {
  await closeDb()
  globalThis.indexedDB = new IDBFactory()
})
