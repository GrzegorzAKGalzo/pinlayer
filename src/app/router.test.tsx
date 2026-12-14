import { render, screen } from '@testing-library/react'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { routes } from './router'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('routing', () => {
  it('shows the layout with a home link', async () => {
    renderAt('/')

    expect(await screen.findByRole('link', { name: 'PinLayer' })).toHaveAttribute('href', '/')
  })

  it('shows the maps list on the start page', async () => {
    renderAt('/')

    expect(await screen.findByRole('heading', { name: 'Moje mapy' })).toBeInTheDocument()
  })

  it('shows the map page for /maps/:id', async () => {
    renderAt('/maps/some-id')

    expect(await screen.findByRole('heading', { name: 'Mapa' })).toBeInTheDocument()
  })

  it('shows a not found message inside the layout for an unknown path', async () => {
    renderAt('/this/does/not/exist')

    expect(
      await screen.findByRole('heading', { name: 'Nie znaleziono strony' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'PinLayer' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Powrót do strony głównej' })).toHaveAttribute(
      'href',
      '/',
    )
  })
})
