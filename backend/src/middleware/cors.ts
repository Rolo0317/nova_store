import cors from 'cors'

const allowedOrigins = [
  'http://localhost:5173',
  'http://frontend:5173',
  process.env.FRONTEND_URL ?? '',
]

export const corsMiddleware = cors({
  // In production allow any Vercel domain and the configured frontend URL.
  // In development restrict to the known origins list.
  origin: (origin, callback) => {
    if (!origin) return callback(null, true) // same-origin or server-to-server

    const isVercel = origin.endsWith('.vercel.app')
    const isAllowed = allowedOrigins.includes(origin)

    if (isVercel || isAllowed) {
      callback(null, true)
    } else {
      callback(new Error(`CORS: origin ${origin} not allowed`))
    }
  },
  methods: ['GET', 'OPTIONS'],
  optionsSuccessStatus: 200,
})
