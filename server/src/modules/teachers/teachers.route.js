import express from "express";

import * as teachersController from './teachers.controller.js'
const router = express.Router();


router.get('/', teachersController.getTeachers.bind(teachersController))
router.get('/:id', teachersController.getTeachersById.bind(teachersController))
router.post('/', teachersController.createdTeachers.bind(teachersController))
router.put('/:id', teachersController.updateTeachers.bind(teachersController))
router.delete('/:id', teachersController.deleteTeachers.bind(teachersController))

export default router

