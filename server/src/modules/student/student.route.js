import express from 'express'

import * as studentController from './student.controller.js'
const router = express.Router();

router.get('/', studentController.getStudents.bind(studentController))
router.get('/:id', studentController.getStudentsById.bind(studentController))
router.post('/', studentController.createdStudents.bind(studentController))
router.put('/:id', studentController.updateStudents.bind(studentController))
router.delete('/:id', studentController.deleteStudents.bind(studentController))

export default router
