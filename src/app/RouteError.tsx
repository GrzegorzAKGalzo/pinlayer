import { useEffect } from 'react'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function RouteError() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  useEffect(() => {
    console.error('Błąd to: ', error)
  }, [error])
  return (
    <div className="flex flex-col">
      <h1 className="text-center text-6xl">
        {isNotFound ? 'Nie znaleziono strony' : 'Coś poszło nie tak'}
      </h1>
      <Link
        className="mx-auto mt-5 w-100 rounded-xl bg-surface-raised px-1 py-2 text-center"
        to="/"
      >
        Powrót do strony głównej
      </Link>
    </div>
  )
}
