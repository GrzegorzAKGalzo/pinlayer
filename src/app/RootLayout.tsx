import { NavLink, Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <>
      <header className="border-b-2 border-surface-raised bg-surface p-4">
        <nav className="">
          <NavLink to="/">PinLayer</NavLink>
        </nav>
      </header>
      <main className="mt-5">
        <Outlet />
      </main>
    </>
  )
}
