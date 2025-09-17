import * as teachersUsecase from './teachers.usecase.js';

export const getTeachers = async (req, res ) => {
    const teachers = await teachersUsecase.getTeachers();
    res.status(200).json(teachers);
}

export const getTeachersById = async (req, res ) => {
    const { id } = req.params;
    const teachers = await teachersUsecase.getTeachersById(id);
    res.status(200).json(teachers);
}

export const updateTeachersById = async (req, res ) => {
    const { id } = req.params;
    const data = req.body;
    const updatedId = await teachersUsecase.updateTeachersById(id, data);
    res.status(200).json({ id: updatedId });
}

export const createTeachers = async (req, res ) => {
    const data = req.body;
    try {
        const newTeacher = await teachersUsecase.createTeachers(data);
        res.status(201).json(newTeacher);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const deleteTeachers = async (req, res ) => {
    const { id } = req.params;
    const deletedTeacher = await teachersUsecase.deleteTeachers(id);
    res.status(200).json(deletedTeacher);
}
