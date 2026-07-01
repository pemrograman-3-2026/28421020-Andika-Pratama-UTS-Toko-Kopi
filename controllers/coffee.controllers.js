import { existsSync, unlinkSync } from "fs"
import { prisma } from "../lib/prisma.js"

const removefilefromstatic = async (filename) => {
    existsSync(`./uploads/${filename}`) && unlinkSync(`./uploads/${filename}`);
}

export const createCoffee = async (req, res) => {
    const filename = req.file.filename
    const body = req.body

    await prisma.coffeeBean.create({
        data: {
            title: body.title,
            category_id: Number(body.category_id),
            deskripsi: body.deskripsi,
            image: filename,
            price: Number(body.price),
            stock: Number(body.stock)
        }
    })

    res.json({
        message: 'COFFEE CREATED SUCCESSFULLY'
    })
}

export const updateCoffee = async (req, res) => {
 const body = req.body

const oldImage = await prisma.coffeeBean.findUnique({
    where: {
        id: Number(req.params.id)
    },
    select:{
        image:true
    }
})

 let data = {
    title: body.title,
    category_id: Number(body.category_id),
    deskripsi: body.deskripsi,
    price: Number(body.price),
    stock: Number(body.stock)
}

if(req.file){
    data ={
        ...data,
        image: req.file.filename
    }
}

const updateData = await prisma.coffeeBean.update({
    where: {
        id: Number(req.params.id)
    },
    data
})

if (req.file && updateData) {
    await removefilefromstatic(oldImage.image)
}

res.json({
    message:'COFFEE UPDATED SUCCESSFULLY'
})

}

export const getAllCoffee = async (req, res) => {
    const data = await prisma.coffeeBean.findMany({
        include:{
            category: true
        }
    })

    res.json(data)
}

export const getCoffeeById = async (req, res) => {
    const id = Number(req.params.id)
    const data = await prisma.coffeeBean.findUnique({
        where: { id }
    })
    res.json(data)
}

export const deleteCoffee = async (req, res) => {
    const id = Number(req.params.id)
    const oldImage = await prisma.coffeeBean.findUnique({
        where: { id },
        select: { image: true }
    })

    await prisma.coffeeBean.delete({
        where: { id }
    })

    if (oldImage && oldImage.image) {
        await removefilefromstatic(oldImage.image)
    }

    res.json({
        message: 'COFFEE DELETED SUCCESSFULLY'
    })
}
