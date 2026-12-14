import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { routes } from '../../app/router'
import { createMap } from '../../storage/mapsRepo'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

function addMap(name: string) {
  return createMap({
    name,
    imageWidth: 100,
    imageHeight: 100,
    image: new Blob(['x'], { type: 'image/png' }),
  })
}

describe('MapsListPage', () => {
  it('shows the empty state when there are no maps', async () => {
    renderAt('/')

    expect(await screen.findByText('Nie masz jeszcze map')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dodaj mapę' })).toBeInTheDocument()
  })

  it('links each map card to its map page', async () => {
    // Data must exist before rendering: the loader reads the DB on navigation.
    const map = await addMap('Wyspa')

    renderAt('/')

    // A link's accessible name is all of its text (name, pin count, date),
    // so match the map name with a regex instead of an exact string.
    expect(await screen.findByRole('link', { name: /Wyspa/ })).toHaveAttribute(
      'href',
      `/maps/${map.id}`,
    )
    expect(screen.queryByText('Nie masz jeszcze map')).not.toBeInTheDocument()
  })
})
