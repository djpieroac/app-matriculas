import prisma from '../../prisma/context.js'


const getTeachers = async () => {
    return await prisma.teacher.findMany({
        where: {
            status: 'active',
        },
        include: {
            user: true,
            profiles: true,
            courses: true,
        },
    });
};

const getTeachersById = async (id) => {
    return await prisma.teacher.findUnique({
        where: {
            id_teachers: Number.parseInt(id),
        },
        include: {
            user: true,
            profiles: true,
            courses: true,
        },
    });
}

const updateTeachersById = async (id, data) => {
    const teacher = await prisma.teacher.update({
        where: {
            id_teachers: Number.parseInt(id),
        },
        data: data,
    });
    return teacher.id_teachers;
}

const createTeachers = async (data) => {
    if (data.date_birthday) {
        data.date_birthday = new Date(data.date_birthday);
    }
    return await prisma.teacher.create({
        data,
        include: {
            user: true,
            profiles: true,
            courses: true,
        },
    });
}

const deleteTeachers = async (id) => {
    return await prisma.teacher.update({
        where: {
            id_teachers: Number.parseInt(id),
        },
        data: {
            status: 'inactive',
        },
    });
}

export { getTeachers, getTeachersById, updateTeachersById, createTeachers, deleteTeachers }