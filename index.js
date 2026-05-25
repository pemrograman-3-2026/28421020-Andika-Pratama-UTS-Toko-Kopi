import express from 'express'
import coffeeRoute from './routes/coffee.route.js'
import userRoute from './routes/user.route.js'

const app = express()
app.use(express.json())

app.use('/api/coffee', coffeeRoute)
app.use('/api/users', userRoute)

app.listen(3000, () => {
    console.log('Server jalan di http://localhost:3000')
})
