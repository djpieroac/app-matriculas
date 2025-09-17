import * as studentUsecase from './student.usecase.js';

export const getStudent = async (req, res ) => {
    const student = await studentUsecase.getStudent();
    res.status(200).json(student);
}

export const getStudentById = async (req, res ) => {
    const { id } = req.params;
    const student = await studentUsecase.getStudentById(id);
    res.status(200).json(student);
}

export const updateStudentById = async (req, res ) => {
    const { id } = req.params;
    const data = req.body;
    const updatedId = await studentUsecase.updateStudentById(id, data);
    res.status(200).json({ id: updatedId });
}

export const createStudent = async (req, res ) => {
    const data = req.body;
    try {
        const newStudent = await studentUsecase.createStudent(data);
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const deleteStudent = async (req, res ) => {
    const { id } = req.params;
    const deletedStudent = await studentUsecase.deleteStudent(id);
    res.status(200).json(deletedStudent);
}

