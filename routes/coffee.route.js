import { Router } from 'express'
import { createCoffee, getCoffee, getCoffeeById, updateCoffee, deleteCoffee } from '../controllers/coffee.controller.js'

const router = Router()

router.get('/', getCoffee)
router.get('/:id', getCoffeeById)
router.post('/', createCoffee)
router.put('/:id', updateCoffee)
router.delete('/:id', deleteCoffee)

export default router
