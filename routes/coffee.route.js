import { Router } from 'express'
import { createCoffee, getCoffee } from '../controllers/coffee.controller.js'

const router = Router()

router.get('/', getCoffee)
router.post('/', createCoffee)

export default router
