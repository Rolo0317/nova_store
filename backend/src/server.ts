import express from 'express'
import { corsMiddleware } from './middleware/cors.js'
import productsRouter from './routes/products.js'
import categoriesRouter from './routes/categories.js'

const app = express()

app.use(corsMiddleware)
app.use(express.json())

// Ruta raíz — muestra info de la API
app.get('/', (_req, res) => {
  res.json({
    name: 'Nova Store API',
    version: '1.0.0',
    status: 'running',
    endpoints: ['/api/health', '/api/products', '/api/categories'],
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/products', productsRouter)
app.use('/api/categories', categoriesRouter)

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Solo arranca el servidor HTTP en desarrollo local.
// En Vercel el runtime serverless importa `app` directamente.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT ?? 3001
  app.listen(PORT, () => {
    console.log(`Nova Store API running on http://localhost:${PORT}`)
  })
}

export default app
