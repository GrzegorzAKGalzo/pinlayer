import { openDB, type DBSchema } from 'idb'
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

export async function openDb() {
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
    },
  })
  return db
}
