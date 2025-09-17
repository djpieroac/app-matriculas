import bcrypt from 'bcrypt'
import { omit } from 'es-toolkit'


import prisma from '../../prisma/context.js'

const saltRounds = 10
const omitFields = ['password', 'validateEmail']

const ROLE = {
    ADMIN: 'admin',
    USER: 'user',
}


const getUser = async () => {
    const users = await prisma.user.findMany({
    where: {
        deleted: false
    }
})

    const newUsers = users.map(user => omit(user, omitFields))
    return newUsers
}


const getUserById = async (id) => {
    const user = await prisma.user.findUnique({
        where: {
            id: Number.parseInt(id),
        },
        data: data,
    })
    return omit(user, omitFields)
}

const createdUser = async (data) => {
    const {name, email, password, role} = data

    if (!Object.values(ROLE).includes(role)) throw new Error('Role not found')

    const passwordHash = await bcrypt.hash(password, saltRounds)

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: passwordHash,
            role,
        },
    })
    return omit(user, omitFields)
}


const deleteUser = async (id) => {
    const user = await prisma.user.update({
        where: {
            id: Number.parseInt(id),
        },
        data: {
            deleted: true,
        },
    })
    return omit(user, omitFields)
}


const updateUserById = async (id, data) => {
  const user = await prisma.user.update({
    where: {
      id: Number.parseInt(id),
    },
    data: data,
  })

  return omit(user, omitFields)
}

export { getUser, getUserById, createdUser, deleteUser, updateUserById }

