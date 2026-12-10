// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import type { MapRecord, NewMapInput, Pin } from './types'
import {
  changeMapName,
  createMap,
  deleteMap,
  getMap,
  getMapImage,
  getMaps,
  getPins,
} from './mapsRepo'
import { openDb } from './db'
function makeInput(overrides: Partial<NewMapInput> = {}): NewMapInput {
  return {
    name: 'Las',
    image: new Blob(['fake'], { type: 'image/png' }),
    imageWidth: 100,
    imageHeight: 50,
    ...overrides,
  }
}

function makePin(mapId: string, overrides: Partial<Pin> = {}): Pin {
  return {
    id: crypto.randomUUID(),
    mapId,
    x: 0.5,
    y: 0.5,
    title: 'Pin',
    description: '',
    icon: 'marker',
    color: '#e11d48',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

describe('createMap', () => {
  it('saves the map and its image', async () => {
    const input = makeInput()
    const created = await createMap(makeInput())

    expect(created.id).toEqual(expect.any(String))
    expect(created.name).toBe('Las')
    expect(created.createdAt).toBe(created.updatedAt)

    await expect(getMap(created.id)).resolves.toEqual(created)
    const image = await getMapImage(created.id)
    expect(image?.size).toBe(input.image.size)
    expect(image?.type).toBe(input.image.type)
  })
})
describe('listMaps', () => {
  it('returns list of maps in descending order', async () => {
    let list = [await createMap(makeInput({ name: 'A' }))]
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-01T10:00:00Z'))
    list = [...list, await createMap(makeInput({ name: 'B' }))]
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-10-01T10:00:00Z'))
    list = [...list, await createMap(makeInput({ name: 'C' }))]

    const order = ['A', 'B', 'C']
    const dbList = await getMaps()
    expect(dbList?.length).toEqual(3)
    expect(dbList?.map((map: MapRecord) => map.name)).toEqual(order)
  })
  it('includes the number of pins for each map', async () => {
    const mapWithPins = await createMap(makeInput({ name: 'A' }))
    const emptyMap = await createMap(makeInput({ name: 'B' }))
    const db = await openDb()
    await db.put('pins', makePin(mapWithPins.id))
    await db.put('pins', makePin(mapWithPins.id))

    const maps = await getMaps()

    expect(maps.find((map) => map.id === mapWithPins.id)?.pinCount).toBe(2)
    expect(maps.find((map) => map.id === emptyMap.id)?.pinCount).toBe(0)
  })
})
describe('renameMap', () => {
  it('changes name and updated date', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-10-01T10:00:00Z'))
    const created = await createMap(makeInput())
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-01T10:00:00Z'))
    await changeMapName(created.id, 'Pole')
    const dbMap = await getMap(created.id)
    expect(dbMap).toMatchObject({
      name: 'Pole',
      createdAt: '2026-10-01T10:00:00.000Z',
      updatedAt: '2026-12-01T10:00:00.000Z',
    })
  })
  it('throws error on not existing map', async () => {
    await expect(changeMapName('xD', 'xD')).rejects.toThrow('Not Found')
  })
})
describe('deleteMap', () => {
  it('removes map with pins', async () => {
    const mapA = await createMap(makeInput({ name: 'A' }))
    const mapB = await createMap(makeInput({ name: 'B' }))
    const db = await openDb()
    await db.put('pins', makePin(mapA.id))
    await db.put('pins', makePin(mapA.id))
    await db.put('pins', makePin(mapB.id))
    await db.put('pins', makePin(mapB.id))
    await deleteMap(mapA.id)
    await expect(getMap(mapA.id)).resolves.toBeUndefined()
    expect((await getMaps()).length).toEqual(1)
    expect((await getPins()).map((pin: Pin) => pin.mapId)).toEqual([mapB.id, mapB.id])
    await expect(getMapImage(mapA.id)).resolves.toBeUndefined()

    expect(await getMapImage(mapB.id)).toEqual(makeInput().image)
  })
})
