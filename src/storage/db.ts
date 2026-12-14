import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { MapRecord, Pin } from './types'

const DB_NAME = 'pinlayer'
const DB_VERSION = 1

export interface PinLayerDb extends DBSchema {
  maps: {
    key: string
    value: MapRecord
  }
  images: {
    key: string
    value: Blob
  }
  pins: {
    key: string
    value: Pin
    indexes: { mapId: string }
  }
}

let dbPromise: Promise<IDBPDatabase<PinLayerDb>> | null = null

async function connect(): Promise<IDBPDatabase<PinLayerDb>> {
  const db = await openDB<PinLayerDb>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore('maps', { keyPath: 'id' })
        db.createObjectStore('images')
        const pins = db.createObjectStore('pins', { keyPath: 'id' })
        pins.createIndex('mapId', 'mapId')
      }
    },
    blocking() {
      db.close()
      dbPromise = null
    },
  })
  return db
}

export function openDb(): Promise<IDBPDatabase<PinLayerDb>> {
  if (!dbPromise) {
    dbPromise = connect().catch((error) => {
      dbPromise = null
      throw error
    })
  }
  return dbPromise
}

export async function closeDb(): Promise<void> {
  const pending = dbPromise
  dbPromise = null
  if (pending) {
    const db = await pending
    db.close()
  }
}
