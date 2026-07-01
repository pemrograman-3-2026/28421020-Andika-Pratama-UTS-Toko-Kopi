import { prisma } from "../lib/prisma.js"

export const getAllOrders = async (req, res) => {
    try {
        const data = await prisma.order.findMany({
            include: {
                user: {
                    select: {
                        username: true
                    }
                },
                coffee_bean: true
            },
            orderBy: {
                created_at: 'desc'
            }
        })
        res.json(data)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Internal server error' })
    }
}

export const createOrder = async (req, res) => {
    try {
        const { user_id, coffee_id, quantity } = req.body

        const coffee = await prisma.coffeeBean.findUnique({
            where: { id: Number(coffee_id) }
        })

        if (!coffee) {
            return res.status(404).json({ message: 'Coffee not found' })
        }

        if (coffee.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient stock' })
        }

        const total_price = coffee.price * quantity

        const order = await prisma.order.create({
            data: {
                user_id: Number(user_id),
                coffee_id: Number(coffee_id),
                quantity: Number(quantity),
                total_price: total_price
            }
        })

        await prisma.coffeeBean.update({
            where: { id: Number(coffee_id) },
            data: { stock: coffee.stock - quantity }
        })

        res.json({ message: 'Order created successfully', data: order })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Internal server error' })
    }
}

export const getOrderByUserId = async (req, res) => {
    try {
        const id = Number(req.params.id)
        const data = await prisma.order.findMany({
            where: { user_id: id },
            include: {
                coffee_bean: true
            },
            orderBy: {
                created_at: 'desc'
            }
        })
        res.json(data)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'Internal server error' })
    }
}
