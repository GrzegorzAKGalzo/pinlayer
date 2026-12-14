import { Link, useLoaderData } from 'react-router'
import type { MapRecord, MapSummary } from '../../storage/types'
import { getMaps } from '../../storage/mapsRepo'

export async function MapsListPageLoader() {
  return getMaps()
}

export default function MapsListPage() {
  const maps = useLoaderData<typeof MapsListPageLoader>()
  return (
    <>
      <aside className="w-full bg-surface-raised px-2 py-4 shadow-md md:w-1/4">
        <h1 className="title">Moje mapy</h1>
        {maps.length === 0 && (
          <>
            <p className="text-text-muted">Nie masz jeszcze map</p>
            <button className="mt-5 rounded-xl bg-accent px-1 py-2 font-bold text-bg transition-all hover:cursor-pointer hover:bg-on-accent hover:text-white">
              Dodaj mapę
            </button>
          </>
        )}
        <div className="mt-5 flex flex-col gap-2">
          {maps.map((map: MapSummary) => {
            return (
              <Link
                key={map.id}
                to={`/maps/${map.id}`}
                className="rounded-t-2xl border border-border px-2 py-5"
              >
                <figure>
                  <img src="" alt="" />
                  <figcaption>{map.name}</figcaption>
                  <div className="flex justify-between gap-1 text-sm">
                    <p>{map.pinCount} pinezek</p>
                    <p>{map.createdAt}</p>
                  </div>
                </figure>
              </Link>
            )
          })}
        </div>
      </aside>
    </>
  )
}
