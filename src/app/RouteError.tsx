import { useEffect } from 'react'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function RouteError() {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  useEffect(() => {
    console.error('Błąd to: ', error)
  }, [error])
  return (
    <div>
      <h1>{isNotFound ? 'Nie znaleziono strony' : 'Coś poszło nie tak'}</h1>
      <Link to="/">Powrót do strony głównej</Link>
    </div>
  )
}
