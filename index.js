import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const newPerson = await prisma.person.create({
        data:{
            name: "Piero",
            lastname: "Arteaga"
        }
    })
    console.log(newPerson);
    
}
main()

