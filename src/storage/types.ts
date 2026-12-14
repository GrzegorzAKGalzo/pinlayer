export type MapRecord = {
  id: string
  name: string
  imageWidth: number
  imageHeight: number
  createdAt: string
  updatedAt: string
}
export type Pin = {
  id: string
  mapId: string
  x: number
  y: number
  title: string
  description: string
  icon: string
  color: string
  createdAt: string
  updatedAt: string
}

export type NewMapInput = Omit<MapRecord, 'id' | 'createdAt' | 'updatedAt'> & { image: Blob }
export type MapSummary = MapRecord & { pinCount: number }
