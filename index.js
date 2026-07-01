import express from 'express'
import UserRoute from './routes/user.route.js'
import CategoryRoute from './routes/category.route.js'
import CoffeeRoute from './routes/coffee.route.js'
import OrderRoute from './routes/order.route.js'
import path from 'path'    
import cors from 'cors'


const app = express()
app.use(express.json())
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}))

const imagepath = express.static(path.join(process.cwd(), 'uploads'))
app.use('/image', imagepath)

app.get('/',(req,res) => {
    res.send("Helloworld!")
})

app.use('/user', UserRoute)
app.use('/category', CategoryRoute)
app.use('/coffee', CoffeeRoute)
app.use('/order', OrderRoute)

app.listen(3100, () => {
    console.log('server started')
})



