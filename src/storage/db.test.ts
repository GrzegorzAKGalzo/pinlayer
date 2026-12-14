import { describe, expect, it } from 'vitest'
import { openDb } from './db'
import type { MapRecord } from './types'

describe('openDb', () => {
  it('memoizes connection to database and returns same object each call', async () => {
    const firstConnection = await openDb()

    const secondConnection = await openDb()

    expect(firstConnection.name).toBe('pinlayer')
    expect(firstConnection).toBe(secondConnection)
  })
})

describe('test isolation', () => {
  it('first test writes a map', async () => {
    const db = await openDb()
    const randomMap: MapRecord = {
      id: '1',
      name: '1',
      imageWidth: 1,
      imageHeight: 1,
      createdAt: '2',
      updatedAt: '2',
    }

    await db.put('maps', randomMap)

    await expect(db.count('maps')).resolves.toEqual(1)
  })
  it('next test starts with an empty database', async () => {
    const db = await openDb()

    await expect(db.count('maps')).resolves.toEqual(0)
  })
})
