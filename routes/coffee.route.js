import multer from "multer"
import { Router } from "express"
import { createCoffee, getAllCoffee, updateCoffee, getCoffeeById, deleteCoffee } from "../controllers/coffee.controllers.js"
import path from "path"

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const ext =path.extname(file.originalname)
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + ext)
  }
})

const upload = multer({ storage: storage })

const router = Router()
router.post('/create', upload.single('image'), createCoffee)
router.put('/update/:id', upload.single('image'), updateCoffee)
router.get('/get-all', getAllCoffee)
router.get('/:id', getCoffeeById)
router.delete('/delete/:id', deleteCoffee)

export default router
