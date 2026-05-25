import { prisma } from '../lib/prisma.js'

// Create
export const createCoffee = async (req, res) => {
    const { name, price, stock } = req.body

    const data = await prisma.coffee.create({
        data: { name, price: parseInt(price), stock: parseInt(stock) }
    })

    res.json({ message: 'Coffee berhasil ditambahkan', data })
}

// Read All
export const getCoffee = async (req, res) => {
    const data = await prisma.coffee.findMany()
    res.json({ message: 'Berhasil', data })
}

// Read By Id
export const getCoffeeById = async (req, res) => {
    const { id } = req.params

    const data = await prisma.coffee.findUnique({
        where: { id: parseInt(id) }
    })

    if (!data) {
        return res.status(404).json({ message: 'Coffee tidak ditemukan' })
    }

    res.json({ message: 'Berhasil', data })
}

// Update
export const updateCoffee = async (req, res) => {
    const { id } = req.params
    const { name, price, stock } = req.body

    const existing = await prisma.coffee.findUnique({
        where: { id: parseInt(id) }
    })

    if (!existing) {
        return res.status(404).json({ message: 'Coffee tidak ditemukan' })
    }

    const data = await prisma.coffee.update({
        where: { id: parseInt(id) },
        data: {
            name: name ?? existing.name,
            price: price ? parseInt(price) : existing.price,
            stock: stock ? parseInt(stock) : existing.stock
        }
    })

    res.json({ message: 'Coffee berhasil diupdate', data })
}

// Delete
export const deleteCoffee = async (req, res) => {
    const { id } = req.params

    const existing = await prisma.coffee.findUnique({
        where: { id: parseInt(id) }
    })

    if (!existing) {
        return res.status(404).json({ message: 'Coffee tidak ditemukan' })
    }

    await prisma.coffee.delete({
        where: { id: parseInt(id) }
    })

    res.json({ message: 'Coffee berhasil dihapus' })
}
