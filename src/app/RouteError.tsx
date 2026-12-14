import { Link } from 'react-router'

export default function RouteError() {
  return (
    <div>
      <h1>Nie znaleziono strony</h1>
      <Link to="/">Powrót do strony głównej</Link>
    </div>
  )
}
