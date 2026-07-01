import { Router } from "express"
import { create, deleteCategory, getAllCategories, getCategoryById, updateCategory } from "../controllers/category.controllers.js"


const router = Router()
router.post('/create', create)
router.get('/get-all', getAllCategories)
router.get('/:id', getCategoryById)
router.put('/update/:id', updateCategory)
router.delete('/delete/:id', deleteCategory)


export default router
