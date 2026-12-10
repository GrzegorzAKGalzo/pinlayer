import { openDb } from './db'
import type { MapRecord, MapSummary, NewMapInput, Pin } from './types'

export async function createMap(input: NewMapInput): Promise<MapRecord> {
  const now = new Date().toISOString()
  const { image, ...fields } = input
  const mapId = crypto.randomUUID()
  const db = await openDb()
  const record: MapRecord = {
    ...fields,
    id: mapId,
    createdAt: now,
    updatedAt: now,
  }

  const tx = db.transaction(['maps', 'images'], 'readwrite')
  await Promise.all([
    tx.objectStore('maps').put(record),
    tx.objectStore('images').put(image, mapId),
    tx.done,
  ])

  return record
}
export async function getMap(id: string): Promise<MapRecord | undefined> {
  const db = await openDb()
  const query = await db.get('maps', id)
  return query
}
export async function getMaps(): Promise<MapSummary[]> {
  const db = await openDb()
  const mapList = (await db.getAll('maps')).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const summary: MapSummary[] = await Promise.all(
    mapList.map(async (record): Promise<MapSummary> => ({
      ...record,
      pinCount: await db.countFromIndex('pins', 'mapId', record.id),
    })),
  )
  return summary
}

export async function getMapImage(id: string): Promise<Blob | undefined> {
  const db = await openDb()
  const query = await db.get('images', id)
  return query
}

export async function changeMapName(id: string, newName: string): Promise<MapRecord> {
  const db = await openDb()
  const tx = db.transaction('maps', 'readwrite')

  const map = await tx.store.get(id)
  if (!map) {
    tx.abort()
    await tx.done.catch(() => {}) // Prevents unhandled AbortError in Vitest
    throw new Error('Not Found')
  }

  map.name = newName
  map.updatedAt = new Date().toISOString()

  await tx.store.put(map)
  await tx.done
  return map
}

export async function deleteMap(id: string): Promise<void> {
  const db = await openDb()
  const tx = db.transaction(['maps', 'images', 'pins'], 'readwrite')

  await tx.objectStore('images').delete(id)
  await tx.objectStore('maps').delete(id)
  ;(await tx.objectStore('pins').index('mapId').getAllKeys(id)).map((key) =>
    tx.objectStore('pins').delete(key),
  )

  await tx.done
}
export async function getPins(): Promise<Pin[]> {
  const db = await openDb()
  return await db.getAll('pins')
}
