import { NavLink, Outlet } from 'react-router'

export default function RootLayout() {
  return (
    <>
      <header>
        <nav className="">
          <NavLink to="/">PinLayer</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
