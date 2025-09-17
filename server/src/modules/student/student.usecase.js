import prisma from '../../prisma/context.js'


const getStudent = async () => {
    return await prisma.student.findMany({
        where: {
            status: 'active',
        },
        include: {
            user: true,
            profiles: true,
            courses: true,
            teachers: true,
        },
    });
};

const getStudentById = async (id) => {
    return await prisma.student.findUnique({
        where: {
            id_student: Number.parseInt(id),
        },
        include: {
            user: true,
            profiles: true,
            courses: true,
            teachers: true,
        },
    });
}

const updateStudentById = async (id, data) => {
    const student = await prisma.student.update({
        where: {
            id_student: Number.parseInt(id),
        },
        data: data,
    });
    return student.id_student;
}

const createStudent = async (data) => {
    if (data.date_birthday) {
        data.date_birthday = new Date(data.date_birthday);
    }
    return await prisma.student.create({
        data,
        include: {
            user: true,
            profiles: true,
            courses: true,
            teachers: true,
        },
    });
}

const deleteStudent = async (id) => {
    return await prisma.student.update({
        where: {
            id_student: Number.parseInt(id),
        },
        data: {
            status: 'inactive',
        },
    });
}

export { getStudent, getStudentById, updateStudentById, createStudent, deleteStudent }