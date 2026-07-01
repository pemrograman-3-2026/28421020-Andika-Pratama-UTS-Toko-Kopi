import { Router } from "express"
import { createOrder, getAllOrders, getOrderByUserId } from "../controllers/order.controllers.js"

const router = Router()
router.get('/get-all', getAllOrders)
router.post('/create', createOrder)
router.get('/user/:id', getOrderByUserId)

export default router
