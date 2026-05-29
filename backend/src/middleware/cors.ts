import cors from 'cors'

export const corsMiddleware = cors({
  origin: [
    'http://localhost:5173',
    'http://frontend:5173',
    process.env.FRONTEND_URL ?? '',
  ].filter(Boolean),
  methods: ['GET'],
  optionsSuccessStatus: 200,
})
