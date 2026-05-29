import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-primary-500">404</h1>
      <p className="text-xl text-slate-600">Página no encontrada</p>
      <Link
        to="/"
        className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
