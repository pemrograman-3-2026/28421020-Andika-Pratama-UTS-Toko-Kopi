import { prisma } from "../lib/prisma.js"

export const create = async (req, res) => {
 
    const body = req.body

    await prisma.category.create({
        data: {
            name:body.name,
            description:body.description
        }
    })

    return res.json({
        message: 'category created successfully'
    })
}
export const getAllCategories  = async (req, res) => {
    const data = await prisma.category.findMany({})
    res.json(data)

}

export const getCategoryById = async (req, res) => {

    const idCategory = req.params.id

    const data = await prisma.category.findUnique({
        where: {    
            id: Number(idCategory)

        }

    })
    res.json(data)
}

export const updateCategory = async (req, res) => {

    const idCategory = Number(req.params.id)
    
    await prisma.category.update({
        where: {
            id: idCategory

        },
        data: req.body
    })

    res.json({
        message: 'Category updated successfully'
    })
}

export const deleteCategory = async (req, res) => {
    const idCategory = Number(req.params.id)

    await prisma.category.delete({
        where: {
            id: idCategory
        }
    })

    res.json({
        message: 'Category deleted successfully'
    })
}
