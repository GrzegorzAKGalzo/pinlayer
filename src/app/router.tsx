import { data, type RouteObject } from 'react-router'
import RootLayout from './RootLayout'
import RouteError from './RouteError'
import MapsListPage from '../features/maps/MapsListPage'
import MapPage from '../features/viewer/MapPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          { index: true, Component: MapsListPage },
          { path: 'maps/:id', Component: MapPage },
          {
            path: '*',
            loader: () => {
              throw data('Not Found', { status: 404 })
            },
          },
        ],
      },
    ],
  },
]
