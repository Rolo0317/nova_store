import express from 'express'
import { corsMiddleware } from './middleware/cors.js'
import productsRouter from './routes/products.js'
import categoriesRouter from './routes/categories.js'

const app = express()
const PORT = process.env.PORT ?? 3001

app.use(corsMiddleware)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use('/api/products', productsRouter)
app.use('/api/categories', categoriesRouter)

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

app.listen(PORT, () => {
  console.log(`Nova Store API running on http://localhost:${PORT}`)
})
