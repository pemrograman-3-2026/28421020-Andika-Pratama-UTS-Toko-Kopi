import { prisma } from '../lib/prisma.js'

export const createCoffee = async (req, res) => {
    const { name, price, stock } = req.body

    const data = await prisma.coffee.create({
        data: { name, price: parseInt(price), stock: parseInt(stock) }
    })

    res.json({ message: 'Coffee berhasil ditambahkan', data })
}

export const getCoffee = async (req, res) => {
    const data = await prisma.coffee.findMany()
    res.json({ message: 'Berhasil', data })
}
