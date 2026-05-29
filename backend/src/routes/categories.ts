import { Router } from 'express'
import { categories } from '../data/categories.js'

const router = Router()

router.get('/', (_req, res) => {
  res.json(categories)
})

export default router
