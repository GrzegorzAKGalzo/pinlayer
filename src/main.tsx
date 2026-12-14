import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { routes } from './app/router'
import EnvironmentGate from './app/EnvironmentGate'

const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EnvironmentGate>
      <RouterProvider router={router} />
    </EnvironmentGate>
  </StrictMode>,
)
