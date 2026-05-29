import { useParams } from 'react-router-dom'

export default function ProductDetailPage() {
  const { slug } = useParams()

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-primary-500">Producto: {slug}</h1>
      <p className="text-slate-500 mt-2">En construcción...</p>
    </main>
  )
}
