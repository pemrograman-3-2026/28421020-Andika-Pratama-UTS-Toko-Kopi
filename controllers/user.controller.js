import { prisma } from '../lib/prisma.js'
import bcrypt from 'bcrypt'

// Register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        // cek user sudah ada atau belum
        const isUserExist = await prisma.user.findUnique({
            where: { email: email }
        })

        if (isUserExist) {
            return res.status(400).json({
                message: 'User already exists'
            })
        }

        // hash password
        const hashPassword = bcrypt.hashSync(password, 12)

        // simpan ke database
        const data = await prisma.user.create({
            data: {
                name: name,
                email: email,
                password: hashPassword
            }
        })

        return res.json({
            message: 'User registered successfully',
            data: {
                id: data.id,
                name: data.name,
                email: data.email
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: 'Internal server error'
        })
    }
}

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await prisma.user.findUnique({
            where: { email: email }
        })

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        if (!bcrypt.compareSync(password, user.password)) {
            return res.status(400).json({
                message: 'Incorrect password'
            })
        }

        res.json({
            message: 'Login successful',
            data: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: 'Internal server error'
        })
    }
}
